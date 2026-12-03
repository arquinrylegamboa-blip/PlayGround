#!/usr/bin/env bash
# Capture desktop and mobile proof shots for the running preview.
set -euo pipefail

CAPTURE_URL="${CAPTURE_URL:-}"
CAPTURE_DIR="${CAPTURE_DIR:-}"
[[ -n "$CAPTURE_URL" ]] || { echo "CAPTURE_URL is required." >&2; exit 1; }
[[ -n "$CAPTURE_DIR" ]] || { echo "CAPTURE_DIR is required." >&2; exit 1; }
[[ "$CAPTURE_URL" =~ ^https?:// ]] || { echo "CAPTURE_URL must be an http(s) URL." >&2; exit 1; }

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

measure "prepare capture directory" mkdir -p "$CAPTURE_DIR"
CAPTURE_DIR="$(cd "$CAPTURE_DIR" && pwd)"

measure "capture desktop and mobile screenshots" node --input-type=module - "$CAPTURE_URL" "$CAPTURE_DIR" <<'NODE'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const url = process.argv[2]
const output = process.argv[3]
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux' && !process.env.DISPLAY) {
  process.env.DISPLAY = ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

class CaptureError extends Error {
  constructor(message, exitCode) {
    super(message)
    this.exitCode = exitCode
  }
}

let last = Date.now()
function mark(label) {
  const now = Date.now()
  console.error(`[timing] capture ${label}: ${now - last} ms`)
  last = now
}

const transientStatus = (status) => [408, 425, 429, 500, 502, 503, 504].includes(status)
const transientError = (error) => /net::ERR_|ECONNREFUSED|ECONNRESET|ETIMEDOUT|timeout .*exceeded|browser has been closed|target closed/i.test(String(error?.message || error))

let browser
try {
  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch((error) => {
    throw new CaptureError(`Browser launch failed: ${error.message}`, 75)
  })
  mark('launch browser')

  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 }).catch((error) => {
      throw new CaptureError(`Could not open ${name} page: ${error.message}`, 75)
    })
    page.setDefaultTimeout(45000)
    page.setDefaultNavigationTimeout(60000)

    const failures = []
    page.on('pageerror', (error) => failures.push(error.message))
    page.on('response', (response) => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === new URL(url).origin) {
          failures.push(`HTTP ${response.status()}: ${response.url()}`)
        }
      } catch { /* Ignore malformed or data URLs. */ }
    })

    let response
    try {
      response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    } catch (error) {
      throw new CaptureError(`Navigation failed for ${name}: ${error.message}`, 75)
    }
    if (!response) throw new CaptureError(`No HTTP response for ${name}.`, 75)
    if (!response.ok()) {
      throw new CaptureError(`HTTP ${response.status()} loading ${url}`, transientStatus(response.status()) ? 75 : 1)
    }

    try {
      await page.waitForFunction(
        () => window.__memeticReady === true && !document.getElementById('boot'),
        null,
        { timeout: 90000 }
      )
    } catch {
      throw new CaptureError(
        `Game did not render for ${name} within 90s. Diagnostics: ${failures.slice(-5).join(' | ') || 'none'}`,
        1
      )
    }
    mark(`${name} rendered`)

    // Let transient startup toasts fade so the evidence shows the settled HUD.
    await page.waitForFunction(
      () => !document.querySelector('#toastStack .toast'),
      null,
      { timeout: 6000 }
    ).catch(() => {})
    await page.waitForTimeout(350)
    await page.screenshot({
      path: join(output, `final-${name}.png`),
      type: 'png',
      scale: 'css',
      timeout: 30000
    }).catch((error) => {
      throw new CaptureError(`Screenshot failed for ${name}: ${error.message}`, 75)
    })
    mark(`${name} screenshot`)
    console.error(`[capture] ${name} rendered successfully${failures.length ? ` (page diagnostics: ${failures.slice(-3).join(' | ')})` : ''}`)
    await page.close()
  }
} catch (error) {
  console.error(error?.stack || error)
  process.exitCode = error?.exitCode || (transientError(error) ? 75 : 1)
} finally {
  if (browser) {
    await browser.close().catch((error) => {
      console.error(`Browser close failed: ${error.message}`)
      process.exitCode ||= 75
    })
  }
  mark('close browser')
}
NODE

measure "verify screenshots" node -e '
  const fs = require("node:fs");
  const path = require("node:path");
  const dir = process.argv[1];
  let ok = true;
  for (const name of ["final-desktop.png", "final-mobile.png"]) {
    const file = path.join(dir, name);
    try {
      const bytes = fs.readFileSync(file);
      if (bytes.length < 10000) throw new Error(`only ${bytes.length} bytes`);
      if (bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("not a PNG");
      console.log(`[capture] ${name}: ${bytes.length} bytes`);
    } catch (error) {
      console.error(`[capture] invalid ${file}: ${error.message}`);
      ok = false;
    }
  }
  process.exit(ok ? 0 : 1);
' "$CAPTURE_DIR"
