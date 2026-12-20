// Basira delight v1: optional sound and gentle motion.
// Self-contained enhancement. It never touches attempts, scoring or schedules.
// Sound is off by default. Nothing plays without a real user click.

import {L} from './i18n.js';

const PREF_KEY = 'basira-pref:sound';
const CHIME_SRC = './soft-chime-v1.mp3';
const WELCOME_SRC = './welcome-v1.mp3';
// Chime only when the user starts training: the "start" button or a skill card on the home screen.
const CHIME_TARGETS = '#start, #screen .grid > button.card';

function readPref() {
  try { return localStorage.getItem(PREF_KEY) === 'on'; } catch { return false; }
}
function writePref(on) {
  try { localStorage.setItem(PREF_KEY, on ? 'on' : 'off'); } catch { /* sound still follows the button for this visit */ }
}

let soundOn = readPref();
const players = {};

// One reusable element per sound, created only when first needed.
function player(name, src, volume) {
  if (!players[name]) {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = volume;
    audio.src = src;
    // Keep the welcome button label true to what is actually playing.
    if (name === 'welcome') for (const type of ['ended', 'pause', 'error']) audio.addEventListener(type, () => setWelcomeLabel(false));
    players[name] = audio;
  }
  return players[name];
}

function stopAll() {
  for (const audio of Object.values(players)) {
    audio.pause();
    try { audio.currentTime = 0; } catch { /* not loaded yet */ }
  }
  setWelcomeLabel(false);
}

// Resolves to 'ok' or the error name. 'AbortError' means a stop interrupted a pending play.
async function play(audio) {
  try {
    audio.currentTime = 0;
    await audio.play();
    return 'ok';
  } catch (error) {
    return error?.name || 'error'; // missing file or blocked playback: stay silent
  }
}

function chime() {
  if (soundOn) play(player('chime', CHIME_SRC, 0.35));
}

// ---- Controls inside the install and share dialog ----
let toggle, listen, status;

function setWelcomeLabel(playing) {
  if (!listen) return;
  listen.textContent = playing ? L('إيقاف الترحيب', 'Stop the welcome') : L('استمع للترحيب', 'Play the welcome (in Arabic)');
  listen.setAttribute('aria-pressed', String(playing));
}

function renderToggle() {
  toggle.textContent = soundOn ? L('إيقاف الصوت', 'Sound off') : L('تشغيل الصوت', 'Sound on');
  toggle.setAttribute('aria-pressed', String(soundOn));
}

function buildControls() {
  const dialog = document.getElementById('app-dialog');
  if (!dialog || dialog.querySelector('.delight-sound')) return;

  const box = document.createElement('section');
  box.className = 'delight-sound install-note';
  box.setAttribute('aria-labelledby', 'delight-sound-title');

  const title = document.createElement('h3');
  title.id = 'delight-sound-title';
  title.textContent = L('الصوت', 'Sound');

  const text = document.createElement('p');
  text.textContent = L('نغمة هادئة عند بدء التدريب. الصوت مقفول لحد ما تشغّله بنفسك.', 'A soft chime when you start training. Sound stays off until you turn it on yourself.');

  const row = document.createElement('div');
  row.className = 'delight-row';

  toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'sound-toggle';
  toggle.addEventListener('click', event => {
    if (!event.isTrusted) return;
    soundOn = !soundOn;
    writePref(soundOn);
    renderToggle();
    status.textContent = soundOn ? L('الصوت شغّال.', 'Sound is on.') : L('الصوت مقفول.', 'Sound is off.');
    // Confirm with the chime, unless the welcome message is already speaking.
    if (!soundOn) stopAll();
    else if (!players.welcome || players.welcome.paused) chime();
  });

  listen = document.createElement('button');
  listen.type = 'button';
  listen.id = 'welcome-listen';
  listen.addEventListener('click', async event => {
    if (!event.isTrusted) return;
    const welcome = player('welcome', WELCOME_SRC, 0.9);
    if (!welcome.paused) { stopAll(); return; }
    stopAll();
    setWelcomeLabel(true);
    status.textContent = '';
    const result = await play(welcome);
    if (result !== 'ok') {
      setWelcomeLabel(false);
      // A mute, close or hidden page while loading is a stop, not a failure.
      if (result !== 'AbortError') status.textContent = L('الترحيب مش متاح دلوقتي.', 'The welcome isn\'t available right now.');
    }
  });

  status = document.createElement('p');
  status.className = 'delight-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  row.append(toggle, listen);
  box.append(title, text, row, status);
  const actions = dialog.querySelector('.row');
  if (actions) actions.before(box); else dialog.append(box);

  renderToggle();
  setWelcomeLabel(false);
  // Closing the dialog ends the welcome message.
  dialog.addEventListener('close', () => { if (players.welcome && !players.welcome.paused) stopAll(); });
}

// ---- Wiring ----
function init() {
  buildControls();

  document.addEventListener('click', event => {
    if (!event.isTrusted || !soundOn) return;
    const target = event.target instanceof Element ? event.target.closest(CHIME_TARGETS) : null;
    if (target && !target.disabled) chime();
  }, true);

  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('delight-hidden', document.hidden);
    if (document.hidden) stopAll();
  });
  window.addEventListener('pagehide', stopAll);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
else init();
