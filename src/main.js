import * as THREE from 'three';
import { SALAH_STEPS, RAKAT_GROUPS, CAMERA_PRESETS } from './data/salahSteps.js';
import { buildMosqueEnvironment } from './scene/MosqueScene.js';
import { createCharacterRig } from './scene/CharacterRig.js';
import { updateRigPose } from './scene/Poses.js';
import { createCameraController } from './scene/CameraRig.js';
import { AudioManager } from './audio/AudioManager.js';

// ---------------- THREE.JS SETUP ----------------
const canvas = document.getElementById('scene-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
camera.position.set(1.95, 1.32, -2.65);

const { qiblaGuide } = buildMosqueEnvironment(scene);
const rig = createCharacterRig();
scene.add(rig.root);

const cameraRig = createCameraController(camera, canvas);
const audioManager = new AudioManager();

function resizeRenderer() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resizeRenderer).observe(canvas.parentElement);
resizeRenderer();

// ---------------- TUTORIAL STATE ----------------
const state = {
  stepIndex: 0,
  playing: false,
  stepElapsed: 0,
  speed: 1.0,
  cameraMode: 'auto', // 'auto' | 'front34' | 'side' | 'hands' | 'full' | 'overhead'
  showRomanUrdu: true,
  showQiblaGuide: false,
};

// ---------------- DOM ELEMENTS ----------------
const elRakatNav = document.getElementById('rakat-nav');
const elCameraStrip = document.getElementById('camera-strip');
const elCueBanner = document.getElementById('cue-banner');
const elStepLabel = document.getElementById('step-label');
const elStepTitle = document.getElementById('step-title');
const elStepSubtitle = document.getElementById('step-subtitle');
const elStepInstruction = document.getElementById('step-instruction');
const elStepUrdu = document.getElementById('step-urdu');
const elChecklistCard = document.getElementById('checklist-card');
const elChecklistHeading = document.getElementById('checklist-heading');
const elChecklistList = document.getElementById('checklist-list');
const elRecitationCard = document.getElementById('recitation-card');
const elRecitationList = document.getElementById('recitation-list');
const elStepCounter = document.getElementById('step-counter');
const elTimerLabel = document.getElementById('timer-label');
const elScrubber = document.getElementById('step-scrubber');
const elBtnPlay = document.getElementById('btn-play');
const elBtnPrev = document.getElementById('btn-prev');
const elBtnNext = document.getElementById('btn-next');
const elSpeedSelect = document.getElementById('speed-select');
const elBtnQiblaGuide = document.getElementById('btn-qibla-guide');
const elBtnToggleUrdu = document.getElementById('btn-toggle-urdu');
const elAudioInput = document.getElementById('audio-file-input');
const elAudioStatus = document.getElementById('audio-status');
const elBtnEnglishTTS = document.getElementById('btn-english-tts');

elScrubber.max = String(SALAH_STEPS.length - 1);

// Build Rakat Navigation Pills
for (const grp of RAKAT_GROUPS) {
  const btn = document.createElement('button');
  btn.className = 'rakat-btn';
  btn.dataset.group = grp.id;
  btn.textContent = grp.label;
  btn.title = grp.title;
  btn.addEventListener('click', () => {
    const idx = SALAH_STEPS.findIndex((s) => s.group === grp.id);
    if (idx !== -1) goToStep(idx, state.playing);
  });
  elRakatNav.appendChild(btn);
}

// Build Camera Preset Buttons
const camLabel = document.createElement('span');
camLabel.className = 'camera-label';
camLabel.textContent = 'Camera:';
elCameraStrip.appendChild(camLabel);

for (const [key, info] of Object.entries(CAMERA_PRESETS)) {
  const btn = document.createElement('button');
  btn.className = 'cam-btn';
  btn.dataset.cam = key;
  btn.textContent = info.label;
  btn.title = info.description;
  btn.addEventListener('click', () => {
    state.cameraMode = key;
    const step = SALAH_STEPS[state.stepIndex];
    const resolved = key === 'auto' ? step.camera : key;
    cameraRig.snapToPreset(resolved, step.pose);
    updateCameraButtons();
  });
  elCameraStrip.appendChild(btn);
}

function updateCameraButtons() {
  for (const btn of elCameraStrip.querySelectorAll('.cam-btn')) {
    btn.classList.toggle('active', btn.dataset.cam === state.cameraMode);
  }
  const activeCam = getActiveCameraPreset();
  qiblaGuide.visible = state.showQiblaGuide || activeCam === 'overhead';
}

function getActiveCameraPreset() {
  const step = SALAH_STEPS[state.stepIndex];
  if (state.cameraMode !== 'auto') return state.cameraMode;
  // Support secondary camera split halfway through steps like Takbeer (front -> side) or Sajdah (side -> overhead)
  if (step.secondaryCamera && state.stepElapsed >= step.durationSec * 0.55) {
    return step.secondaryCamera;
  }
  return step.camera || 'front34';
}

function renderStepUI() {
  const step = SALAH_STEPS[state.stepIndex];

  // Rakat active pill
  for (const btn of elRakatNav.querySelectorAll('.rakat-btn')) {
    btn.classList.toggle('active', btn.dataset.group === step.group);
  }

  elStepLabel.textContent = step.stepLabel;
  elStepTitle.textContent = step.title;
  elStepSubtitle.textContent = step.subtitle;
  elStepInstruction.textContent = step.instruction;

  elStepUrdu.textContent = step.romanUrdu || '';
  elStepUrdu.classList.toggle('hidden', !state.showRomanUrdu || !step.romanUrdu);

  // Checklist
  if (step.checklist && step.checklist.length > 0) {
    elChecklistCard.classList.remove('hidden');
    elChecklistHeading.textContent =
      step.group === 'intro' ? 'Prerequisites Before Salah' : '4-Rakat Fard Quick Recap';
    elChecklistList.innerHTML = '';
    for (const item of step.checklist) {
      const li = document.createElement('li');
      li.textContent = item;
      elChecklistList.appendChild(li);
    }
  } else {
    elChecklistCard.classList.add('hidden');
  }

  // Recitation Cards
  if (step.recitation && step.recitation.length > 0) {
    elRecitationCard.classList.remove('hidden');
    elRecitationList.innerHTML = '';
    for (const rec of step.recitation) {
      const item = document.createElement('div');
      item.className = 'recitation-item';

      const head = document.createElement('div');
      head.className = 'recitation-label';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = rec.label;
      head.appendChild(titleSpan);
      if (rec.repeat) {
        const rep = document.createElement('span');
        rep.className = 'repeat-badge';
        rep.textContent = `Repeat ${rec.repeat}x`;
        head.appendChild(rep);
      }
      item.appendChild(head);

      const ar = document.createElement('div');
      ar.className = 'arabic-text';
      ar.textContent = rec.arabic;
      item.appendChild(ar);

      const tr = document.createElement('div');
      tr.className = 'translit-text';
      tr.textContent = rec.transliteration;
      item.appendChild(tr);

      const mn = document.createElement('div');
      mn.className = 'meaning-text';
      mn.textContent = rec.meaning;
      item.appendChild(mn);

      elRecitationList.appendChild(item);
    }
  } else {
    elRecitationCard.classList.add('hidden');
  }

  // Audio status
  const track = audioManager.getVerifiedTrack(step.id);
  elAudioStatus.textContent = track ? `Attached: ${track.name}` : 'No audio attached';

  elStepCounter.textContent = `Step ${state.stepIndex + 1} / ${SALAH_STEPS.length}`;
  elScrubber.value = String(state.stepIndex);
  updateTimerAndCue();
  updateCameraButtons();
}

function updateTimerAndCue() {
  const step = SALAH_STEPS[state.stepIndex];
  const cur = Math.min(step.durationSec, Math.floor(state.stepElapsed));
  elTimerLabel.textContent = `${cur}s / ${step.durationSec}s`;

  // Dynamic Cue Banner (Tasbih 1/3..3/3 or Tashahhud Index Finger Cue)
  if (step.counterMax) {
    const portion = Math.min(
      step.counterMax,
      Math.floor((state.stepElapsed / step.durationSec) * step.counterMax) + 1
    );
    const phrase = step.pose === 'ruku' ? 'Subhana Rabbiyal Azeem' : "Subhana Rabbiyal A'la";
    elCueBanner.textContent = `${phrase}  •  ${portion} / ${step.counterMax}`;
    elCueBanner.classList.remove('hidden', 'highlight');
  } else if (step.pose === 'qadah_tashahhud') {
    const progress = (state.stepElapsed % step.durationSec) / step.durationSec;
    if (progress >= 0.42 && progress <= 0.72) {
      elCueBanner.textContent = 'Ash-hadu an La ilaha — Raise Right Index Finger';
      elCueBanner.classList.add('highlight');
    } else if (progress > 0.72) {
      elCueBanner.textContent = 'Illallah — Lower Right Index Finger';
      elCueBanner.classList.remove('highlight');
    } else {
      elCueBanner.textContent = 'Tashahhud — Form Ring with Right Thumb & Middle Finger';
      elCueBanner.classList.remove('highlight');
    }
    elCueBanner.classList.remove('hidden');
  } else {
    elCueBanner.classList.add('hidden');
  }
}

function goToStep(index, autoPlayAudio = false) {
  state.stepIndex = Math.max(0, Math.min(SALAH_STEPS.length - 1, index));
  state.stepElapsed = 0;
  const step = SALAH_STEPS[state.stepIndex];
  if (state.cameraMode === 'auto') {
    cameraRig.snapToPreset(step.camera || 'front34', step.pose);
  }
  renderStepUI();
  if (autoPlayAudio) {
    audioManager.playForStep(step, state.speed);
  } else {
    audioManager.stopAll();
  }
}

function togglePlay() {
  state.playing = !state.playing;
  elBtnPlay.textContent = state.playing ? '⏸ Pause' : '▶ Play';
  const step = SALAH_STEPS[state.stepIndex];
  if (state.playing) {
    if (state.stepIndex === SALAH_STEPS.length - 1 && state.stepElapsed >= step.durationSec - 0.1) {
      goToStep(0, true);
    } else {
      audioManager.playForStep(step, state.speed);
    }
  } else {
    audioManager.stopAll();
  }
}

// ---------------- EVENT LISTENERS ----------------
elBtnPlay.addEventListener('click', togglePlay);
elBtnPrev.addEventListener('click', () => goToStep(state.stepIndex - 1, state.playing));
elBtnNext.addEventListener('click', () => goToStep(state.stepIndex + 1, state.playing));

elScrubber.addEventListener('input', (e) => {
  goToStep(Number(e.target.value), state.playing);
});

elSpeedSelect.addEventListener('change', (e) => {
  state.speed = Number(e.target.value) || 1.0;
});

elBtnQiblaGuide.addEventListener('click', () => {
  state.showQiblaGuide = !state.showQiblaGuide;
  elBtnQiblaGuide.classList.toggle('active', state.showQiblaGuide);
  updateCameraButtons();
});

elBtnToggleUrdu.addEventListener('click', () => {
  state.showRomanUrdu = !state.showRomanUrdu;
  elBtnToggleUrdu.classList.toggle('active', state.showRomanUrdu);
  elBtnToggleUrdu.textContent = `Roman Urdu: ${state.showRomanUrdu ? 'ON' : 'OFF'}`;
  renderStepUI();
});

elAudioInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const step = SALAH_STEPS[state.stepIndex];
  audioManager.attachVerifiedAudio(step.id, file);
  elAudioStatus.textContent = `Attached: ${file.name}`;
  if (state.playing) {
    audioManager.playForStep(step, state.speed);
  }
  e.target.value = '';
});

elBtnEnglishTTS.addEventListener('click', () => {
  const next = !audioManager.englishNarrationEnabled;
  audioManager.setEnglishNarration(next);
  elBtnEnglishTTS.classList.toggle('active', next);
  elBtnEnglishTTS.textContent = `English Voiceover: ${next ? 'ON' : 'OFF'}`;
  if (next && state.playing) {
    audioManager.playForStep(SALAH_STEPS[state.stepIndex], state.speed);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.code === 'ArrowRight') {
    goToStep(state.stepIndex + 1, state.playing);
  } else if (e.code === 'ArrowLeft') {
    goToStep(state.stepIndex - 1, state.playing);
  }
});

// ---------------- ANIMATION LOOP ----------------
let lastTime = performance.now();
let lastSecondaryCam = null;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;

  const step = SALAH_STEPS[state.stepIndex];

  if (state.playing) {
    state.stepElapsed += dt * state.speed;
    if (state.stepElapsed >= step.durationSec) {
      if (state.stepIndex < SALAH_STEPS.length - 1) {
        goToStep(state.stepIndex + 1, true);
      } else {
        state.stepElapsed = step.durationSec;
        state.playing = false;
        elBtnPlay.textContent = '▶ Play';
      }
    }
    updateTimerAndCue();
  } else {
    // Allow subtle looping animation of Tashahhud finger movement even when paused on Tashahhud step
    if (step.pose === 'qadah_tashahhud') {
      state.stepElapsed += dt * 0.65;
      updateTimerAndCue();
    }
  }

  const currentStep = SALAH_STEPS[state.stepIndex];
  const activeCam = getActiveCameraPreset();
  if (state.cameraMode === 'auto' && activeCam !== lastSecondaryCam) {
    lastSecondaryCam = activeCam;
    cameraRig.snapToPreset(activeCam, currentStep.pose);
    updateCameraButtons();
  }

  updateRigPose(
    rig,
    currentStep.pose,
    dt,
    state.stepElapsed,
    currentStep.durationSec
  );
  cameraRig.update(activeCam, currentStep.pose, dt);
  renderer.render(scene, camera);
}

// Initialize
goToStep(0, false);
requestAnimationFrame(animate);
