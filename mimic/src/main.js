// MIMIC Entry Point
import { MimicGame } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  try {
    window.__MIMIC__ = new MimicGame();
  } catch (err) {
    console.error('MIMIC fatal initialization error:', err);
    const el = document.getElementById('error-banner');
    if (el) {
      el.classList.remove('hidden');
      el.textContent = `WebGL initialization error: ${err.message}`;
    }
  }
});
