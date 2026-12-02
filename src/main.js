import { Game } from './game.js';

const boot = document.getElementById('boot');
const bootProgress = document.getElementById('bootProgress');
const bootStatus = document.getElementById('bootStatus');

function setBoot(progress, label) {
  if (bootProgress) bootProgress.style.width = `${progress}%`;
  if (bootStatus && label) bootStatus.textContent = label;
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function showBootError(error) {
  console.error(error);
  if (!boot) return;
  setBoot(100, 'BOOT FAILURE // CHECK THE CONSOLE');
  boot.classList.add('boot-error');
  const inner = boot.querySelector('.boot-inner');
  if (inner) {
    const message = document.createElement('p');
    message.className = 'boot-error-message';
    message.textContent = error?.message || 'The simulation could not start.';
    inner.appendChild(message);
  }
}

async function bootGame() {
  setBoot(12, 'GENERATING ANATOMY...');
  await nextFrame();
  setBoot(34, 'ASSEMBLING VOXEL FIELD...');
  await nextFrame();

  let game;
  try {
    game = new Game();
  } catch (error) {
    showBootError(error);
    return;
  }

  window.__memeticGame = game;
  setBoot(76, 'CALIBRATING BODY PHYSICS...');
  await nextFrame();
  setBoot(92, 'ARMING GOD TOOLS...');

  // Let the loading panel paint one final time before the first heavy render.
  setTimeout(() => {
    try {
      game.start();
      setBoot(100, 'SIMULATION ONLINE');
      setTimeout(() => {
        boot?.classList.add('done');
        setTimeout(() => boot?.remove(), 900);
      }, 420);
    } catch (error) {
      showBootError(error);
    }
  }, 220);
}

window.addEventListener('error', (event) => {
  if (!boot?.isConnected) return;
  if (window.__memeticReady) return;
  showBootError(event.error || new Error(event.message));
});

window.addEventListener('unhandledrejection', (event) => {
  if (!boot?.isConnected) return;
  if (window.__memeticReady) return;
  showBootError(event.reason instanceof Error ? event.reason : new Error(String(event.reason)));
});

bootGame();
