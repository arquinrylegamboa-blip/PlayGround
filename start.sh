#!/usr/bin/env bash
# Build the static game and serve it on PORT for the OMGithub controller.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"
cd "$PROJECT_DIR"
PROJECT_DIR="$(pwd)"

PORT="${PORT:-3000}"
[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be a number, got '$PORT'." >&2; exit 1; }
export PORT

WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
mkdir -p "$WEB_DIR"
DIST_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_FILE="$WEB_DIR/deployment-output.json"
DEP_STAMP="$WEB_DIR/dependency-stamp"
BUILD_STAMP="$WEB_DIR/build-stamp"

measure() {
  local label="$1"
  local started ended status
  shift
  started="$(date +%s%N)"
  echo "[timing] start: $label" >&2
  if "$@"; then status=0; else status=$?; fi
  ended="$(date +%s%N)"
  echo "[timing] $label: $(( (ended - started) / 1000000 )) ms" >&2
  return "$status"
}

# Install dependencies only when the manifests change or Vite is missing.
dep_digest="$({ sha256sum package.json 2>/dev/null; [[ -f package-lock.json ]] && sha256sum package-lock.json; } | sha256sum | awk '{print $1}')"
if [[ ! -x node_modules/.bin/vite || "$(cat "$DEP_STAMP" 2>/dev/null || true)" != "$dep_digest" ]]; then
  if [[ -f package-lock.json ]]; then
    measure "install dependencies (npm ci)" npm ci --no-audit --no-fund
  else
    measure "install dependencies (npm install)" npm install --no-audit --no-fund
  fi
  printf '%s\n' "$dep_digest" > "$DEP_STAMP"
fi

# Build into PROJECT_DIR/dist when sources or manifests changed.
source_digest="$({ find src -type f -print0 | sort -z | xargs -0 sha256sum; sha256sum index.html package.json 2>/dev/null; [[ -f package-lock.json ]] && sha256sum package-lock.json; } | sha256sum | awk '{print $1}')"
if [[ ! -f "$DIST_DIR/index.html" || "$(cat "$BUILD_STAMP" 2>/dev/null || true)" != "$source_digest" ]]; then
  measure "build static game (vite build)" node node_modules/vite/bin/vite.js build --base ./ --outDir "$DIST_DIR" --emptyOutDir
  printf '%s\n' "$source_digest" > "$BUILD_STAMP"
fi

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "Build output is missing: $DIST_DIR/index.html" >&2
  exit 1
fi

measure "write deployment-output.json" node -e '
  const fs = require("node:fs");
  const [file, project, directory] = process.argv.slice(1);
  fs.writeFileSync(file, JSON.stringify({ project, directory }) + "\n");
' "$DEPLOYMENT_FILE" "$PROJECT_DIR" "$DIST_DIR"

echo "Serving $DIST_DIR on 0.0.0.0:$PORT" >&2
measure "serve dist on port $PORT" node --input-type=module - "$DIST_DIR" "$PORT" <<'NODE'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'

const root = resolve(process.argv[2])
const port = Number(process.argv[3])
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.ico': 'image/x-icon'
}

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    let file = resolve(root, '.' + pathname)
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(403)
      response.end('Forbidden')
      return
    }
    let info = null
    try { info = await stat(file) } catch { /* Missing path, try the SPA entry below. */ }
    if (info?.isDirectory()) {
      file = join(file, 'index.html')
      try { info = await stat(file) } catch { info = null }
    }
    if (!info?.isFile()) {
      if (pathname.startsWith('/assets/') || extname(pathname)) {
        response.writeHead(404)
        response.end('Not found')
        return
      }
      file = join(root, 'index.html')
      info = await stat(file)
    }
    const body = await readFile(file)
    response.writeHead(200, {
      'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-cache'
    })
    if (request.method === 'HEAD') response.end()
    else response.end(body)
  } catch (error) {
    console.error(error)
    response.writeHead(404)
    response.end('Not found')
  }
})

server.listen(port, '0.0.0.0', () => console.error(`Static server listening on http://0.0.0.0:${port}`))
const shutdown = () => server.close(() => process.exit(0))
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
NODE
