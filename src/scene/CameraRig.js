import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Computes camera position and lookAt target for each preset & current posture height.
 */
function getCameraSpec(preset, poseKey) {
  const isStanding =
    poseKey === 'standing_calm' ||
    poseKey === 'takbeer' ||
    poseKey === 'qiyam' ||
    poseKey === 'rising_to_qiyam';
  const isRuku = poseKey === 'ruku';
  const isSajdah = poseKey === 'sajdah';
  const isSitting =
    poseKey === 'jalsa' ||
    poseKey === 'qadah_tashahhud' ||
    poseKey === 'qadah_rest' ||
    poseKey === 'salam_right' ||
    poseKey === 'salam_left';

  if (preset === 'overhead') {
    return {
      pos: new THREE.Vector3(0.0, 2.75, 0.28),
      target: new THREE.Vector3(0.0, 0.1, -0.05),
    };
  }

  if (preset === 'side') {
    if (isSajdah) {
      return {
        pos: new THREE.Vector3(1.55, 0.55, 0.05),
        target: new THREE.Vector3(0.0, 0.24, 0.05),
      };
    }
    if (isSitting) {
      return {
        pos: new THREE.Vector3(1.55, 0.65, 0.28),
        target: new THREE.Vector3(0.0, 0.36, 0.22),
      };
    }
    if (isRuku) {
      return {
        pos: new THREE.Vector3(1.85, 0.85, 0.08),
        target: new THREE.Vector3(0.0, 0.66, 0.08),
      };
    }
    return {
      pos: new THREE.Vector3(2.05, 1.08, 0.16),
      target: new THREE.Vector3(0.0, 0.92, 0.16),
    };
  }

  if (preset === 'hands') {
    if (poseKey === 'takbeer') {
      return {
        pos: new THREE.Vector3(0.75, 1.48, -0.95),
        target: new THREE.Vector3(0.0, 1.44, 0.14),
      };
    }
    if (isSitting) {
      return {
        pos: new THREE.Vector3(0.68, 0.72, -0.68),
        target: new THREE.Vector3(0.04, 0.36, 0.08),
      };
    }
    if (isRuku) {
      return {
        pos: new THREE.Vector3(0.98, 0.74, -0.78),
        target: new THREE.Vector3(0.0, 0.52, 0.12),
      };
    }
    if (isSajdah) {
      return {
        pos: new THREE.Vector3(0.85, 0.48, -0.92),
        target: new THREE.Vector3(0.0, 0.14, -0.25),
      };
    }
    // Qiyam hands below navel close-up
    return {
      pos: new THREE.Vector3(0.62, 1.05, -0.82),
      target: new THREE.Vector3(0.0, 0.96, 0.1),
    };
  }

  if (preset === 'full') {
    if (isSajdah || isSitting) {
      return {
        pos: new THREE.Vector3(1.65, 1.18, -1.9),
        target: new THREE.Vector3(0.0, 0.38, 0.08),
      };
    }
    return {
      pos: new THREE.Vector3(1.95, 1.32, -2.65),
      target: new THREE.Vector3(0.0, 0.88, 0.14),
    };
  }

  // Default: 'front34'
  if (isSajdah) {
    return {
      pos: new THREE.Vector3(1.25, 0.84, -1.28),
      target: new THREE.Vector3(0.0, 0.24, -0.02),
    };
  }
  if (isSitting) {
    return {
      pos: new THREE.Vector3(1.12, 0.92, -1.32),
      target: new THREE.Vector3(0.0, 0.48, 0.2),
    };
  }
  if (isRuku) {
    return {
      pos: new THREE.Vector3(1.42, 1.04, -1.45),
      target: new THREE.Vector3(0.0, 0.68, 0.08),
    };
  }
  if (isStanding) {
    return {
      pos: new THREE.Vector3(1.38, 1.34, -1.92),
      target: new THREE.Vector3(0.0, 1.0, 0.16),
    };
  }

  return {
    pos: new THREE.Vector3(1.38, 1.32, -1.92),
    target: new THREE.Vector3(0.0, 0.9, 0.14),
  };
}

export function createCameraController(camera, domElement) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 0.55;
  controls.maxDistance = 5.5;
  controls.maxPolarAngle = Math.PI * 0.49;

  let userDragging = false;
  let manualOverride = false;

  controls.addEventListener('start', () => {
    userDragging = true;
    manualOverride = true;
  });
  controls.addEventListener('end', () => {
    userDragging = false;
  });

  const desiredPos = new THREE.Vector3(1.55, 1.28, -2.05);
  const desiredTarget = new THREE.Vector3(0.0, 0.88, 0.14);

  function snapToPreset(preset, poseKey) {
    manualOverride = false;
    const spec = getCameraSpec(preset, poseKey);
    desiredPos.copy(spec.pos);
    desiredTarget.copy(spec.target);
  }

  function update(preset, poseKey, dt) {
    if (!manualOverride && !userDragging) {
      const spec = getCameraSpec(preset, poseKey);
      desiredPos.copy(spec.pos);
      desiredTarget.copy(spec.target);

      const alpha = 1 - Math.exp(-3.8 * Math.min(dt, 0.1));
      camera.position.lerp(desiredPos, alpha);
      controls.target.lerp(desiredTarget, alpha);
    }
    controls.update();
  }

  return {
    controls,
    snapToPreset,
    update,
    isManuallyOverridden: () => manualOverride,
  };
}
