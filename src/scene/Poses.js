import * as THREE from 'three';

/**
 * Pose definitions for the Hanafi Male 4-Rakat Fard Salah.
 * All Euler angles are in radians [rx, ry, rz] (XYZ order).
 * Calibrated for realistic human anatomy and accurate prayer-mat contact.
 */
export const POSES = {
  standing_calm: {
    hipsPos: [0, 0.91, 0.24],
    hipsRot: [0, 0, 0],
    kurtaFront: [0.02, 0, 0],
    kurtaBack: [-0.02, 0, 0],
    spineLower: [0.02, 0, 0],
    spineUpper: [0.02, 0, 0],
    neck: [0.04, 0, 0],
    head: [-0.24, 0, 0],
    rightShoulder: [0.05, 0, 0.08],
    rightElbow: [0.16, 0, 0],
    rightWrist: [0, 0, 0],
    rightThumb: [0, 0, 0.2],
    rightIndex: [0, 0, 0.15],
    rightOthers: [0, 0, 0.2],
    leftShoulder: [0.05, 0, -0.08],
    leftElbow: [0.16, 0, 0],
    leftWrist: [0, 0, 0],
    leftThumb: [0, 0, -0.2],
    leftIndex: [0, 0, -0.15],
    leftOthers: [0, 0, -0.2],
    rightHip: [0, 0, 0.02],
    rightKnee: [0, 0, 0],
    rightAnkle: [0, 0, 0],
    rightToes: [0, 0, 0],
    leftHip: [0, 0, -0.02],
    leftKnee: [0, 0, 0],
    leftAnkle: [0, 0, 0],
    leftToes: [0, 0, 0],
  },

  takbeer: {
    hipsPos: [0, 0.91, 0.24],
    hipsRot: [0, 0, 0],
    kurtaFront: [0.02, 0, 0],
    kurtaBack: [-0.02, 0, 0],
    spineLower: [0.02, 0, 0],
    spineUpper: [0.0, 0, 0],
    neck: [0.03, 0, 0],
    head: [-0.14, 0, 0],
    // Elbows out to sides, forearms upright beside ears, thumbs near earlobes, palms facing Qibla (-Z)
    rightShoulder: [0.98, 0.04, 0.56],
    rightElbow: [1.88, 0, -0.6],
    rightWrist: [0.08, 1.46, 0.04],
    rightThumb: [0.15, 0, 0.1],
    rightIndex: [0, 0, 0],
    rightOthers: [0, 0, 0],
    leftShoulder: [0.98, -0.04, -0.56],
    leftElbow: [1.88, 0, 0.6],
    leftWrist: [0.08, -1.46, -0.04],
    leftThumb: [0.15, 0, -0.1],
    leftIndex: [0, 0, 0],
    leftOthers: [0, 0, 0],
    rightHip: [0, 0, 0.02],
    rightKnee: [0, 0, 0],
    rightAnkle: [0, 0, 0],
    rightToes: [0, 0, 0],
    leftHip: [0, 0, -0.02],
    leftKnee: [0, 0, 0],
    leftAnkle: [0, 0, 0],
    leftToes: [0, 0, 0],
  },

  qiyam: {
    hipsPos: [0, 0.91, 0.24],
    hipsRot: [0, 0, 0],
    kurtaFront: [0.02, 0, 0],
    kurtaBack: [-0.02, 0, 0],
    spineLower: [0.02, 0, 0],
    spineUpper: [0.02, 0, 0],
    neck: [0.04, 0, 0],
    head: [-0.25, 0, 0],
    // Hanafi male: first left palm flat below navel, then right palm stacked directly over left hand/wrist
    rightShoulder: [0.21, -0.2, -0.15],
    rightElbow: [0.1, 0, -0.4],
    rightWrist: [1.2, 0.6, -1.5],
    rightThumb: [0.15, 0, 0.45],
    rightIndex: [0, 0, 0.2],
    rightOthers: [0, 0, 0.48],
    leftShoulder: [0.15, 0.2, 0.15],
    leftElbow: [0.1, 0, 0.4],
    leftWrist: [1.2, -0.6, 1.5],
    leftThumb: [0, 0, -0.18],
    leftIndex: [0, 0, -0.15],
    leftOthers: [0, 0, -0.18],
    rightHip: [0, 0, 0.02],
    rightKnee: [0, 0, 0],
    rightAnkle: [0, 0, 0],
    rightToes: [0, 0, 0],
    leftHip: [0, 0, -0.02],
    leftKnee: [0, 0, 0],
    leftAnkle: [0, 0, 0],
    leftToes: [0, 0, 0],
  },

  rising_to_qiyam: {
    hipsPos: [0, 0.86, 0.26],
    hipsRot: [-0.24, 0, 0],
    kurtaFront: [0.16, 0, 0],
    kurtaBack: [-0.04, 0, 0],
    spineLower: [-0.1, 0, 0],
    spineUpper: [-0.08, 0, 0],
    neck: [0.08, 0, 0],
    head: [-0.15, 0, 0],
    rightShoulder: [0.24, -0.16, -0.15],
    rightElbow: [0.2, 0, -0.35],
    rightWrist: [0.9, 0.45, -1.2],
    rightThumb: [0.15, 0, 0.4],
    rightIndex: [0, 0, 0.2],
    rightOthers: [0, 0, 0.4],
    leftShoulder: [0.18, 0.16, 0.15],
    leftElbow: [0.2, 0, 0.35],
    leftWrist: [0.9, -0.45, 1.2],
    leftThumb: [0, 0, -0.18],
    leftIndex: [0, 0, -0.15],
    leftOthers: [0, 0, -0.18],
    rightHip: [0.36, 0, 0.02],
    rightKnee: [-0.22, 0, 0],
    rightAnkle: [0.1, 0, 0],
    rightToes: [0, 0, 0],
    leftHip: [0.36, 0, -0.02],
    leftKnee: [-0.22, 0, 0],
    leftAnkle: [0.1, 0, 0],
    leftToes: [0, 0, 0],
  },

  ruku: {
    // Hinge at hips: flat horizontal back, head aligned with spine, straight legs, palms gripping knees
    hipsPos: [0, 0.9, 0.34],
    hipsRot: [-1.42, 0, 0],
    kurtaFront: [1.32, 0, 0],
    kurtaBack: [0.24, 0, 0],
    spineLower: [-0.08, 0, 0],
    spineUpper: [-0.06, 0, 0],
    neck: [0.04, 0, 0],
    head: [-0.04, 0, 0],
    // Arms reach straight down onto the kneecaps
    rightShoulder: [0.78, 0, -0.1],
    rightElbow: [0.02, 0, 0],
    rightWrist: [-0.22, 1.35, 0],
    rightThumb: [0, 0, 0.45],
    rightIndex: [0, 0, 0.55],
    rightOthers: [0, 0, 0.6],
    leftShoulder: [0.78, 0, 0.1],
    leftElbow: [0.02, 0, 0],
    leftWrist: [-0.22, -1.35, 0],
    leftThumb: [0, 0, -0.45],
    leftIndex: [0, 0, -0.55],
    leftOthers: [0, 0, -0.6],
    rightHip: [1.46, 0, 0.02],
    rightKnee: [-0.04, 0, 0],
    rightAnkle: [0.0, 0, 0],
    rightToes: [0, 0, 0],
    leftHip: [1.46, 0, -0.02],
    leftKnee: [-0.04, 0, 0],
    leftAnkle: [0.0, 0, 0],
    leftToes: [0, 0, 0],
  },

  sajdah: {
    // Forehead & nose touch mat, palms flat beside head pointing Qibla, elbows LIFTED, knees & toes on mat
    hipsPos: [0, 0.44, 0.32],
    hipsRot: [-1.98, 0, 0],
    kurtaFront: [1.65, 0, 0],
    kurtaBack: [0.32, 0, 0],
    spineLower: [-0.14, 0, 0],
    spineUpper: [-0.14, 0, 0],
    neck: [-0.08, 0, 0],
    head: [-0.02, 0, 0],
    // Elbows lifted outward & upward beside ribs; forearms reach forward & down to palms flat beside head
    rightShoulder: [2.15, 0.1, 1.2],
    rightElbow: [2.4, 0, -0.8],
    rightWrist: [-1.3, -0.1, 0.5],
    rightThumb: [0, 0, 0.12],
    rightIndex: [0, 0, 0],
    rightOthers: [0, 0, 0],
    leftShoulder: [2.15, -0.1, -1.2],
    leftElbow: [2.4, 0, 0.8],
    leftWrist: [-1.3, 0.1, -0.5],
    leftThumb: [0, 0, -0.12],
    leftIndex: [0, 0, 0],
    leftOthers: [0, 0, 0],
    // Knees grounded, shins horizontal back, toes bent toward Qibla
    rightHip: [2.26, 0, 0.05],
    rightKnee: [-1.84, 0, 0],
    rightAnkle: [1.54, 0, 0],
    rightToes: [-1.48, 0, 0],
    leftHip: [2.26, 0, -0.05],
    leftKnee: [-1.84, 0, 0],
    leftAnkle: [1.54, 0, 0],
    leftToes: [-1.48, 0, 0],
  },

  jalsa: {
    // Knees resting ON mat, shins flat/horizontal back, left foot flat under seat, right foot upright on bent toes
    hipsPos: [0, 0.16, 0.36],
    hipsRot: [-0.02, 0, 0],
    kurtaFront: [1.36, 0, 0],
    kurtaBack: [0.08, 0, 0],
    spineLower: [-0.02, 0, 0],
    spineUpper: [0.02, 0, 0],
    neck: [0.02, 0, 0],
    head: [-0.24, 0, 0],
    // Arms drape naturally down onto the thighs near the knees
    rightShoulder: [0.22, -0.04, 0.04],
    rightElbow: [0.32, 0, -0.08],
    rightWrist: [0.65, 1.48, 0.04],
    rightThumb: [0, 0, 0.15],
    rightIndex: [0, 0, 0.12],
    rightOthers: [0, 0, 0.15],
    leftShoulder: [0.22, 0.04, -0.04],
    leftElbow: [0.32, 0, 0.08],
    leftWrist: [0.65, -1.48, -0.04],
    leftThumb: [0, 0, -0.15],
    leftIndex: [0, 0, -0.12],
    leftOthers: [0, 0, -0.15],
    // Right leg: knee on mat, shin horizontal, foot upright on bent toes
    rightHip: [1.46, -0.06, 0.06],
    rightKnee: [-2.96, 0, 0.02],
    rightAnkle: [1.48, 0, 0],
    rightToes: [-1.42, 0, 0],
    // Left leg: knee on mat, shin tucked inward along mat, left foot laid FLAT sideways under seat
    leftHip: [1.46, 0.08, -0.08],
    leftKnee: [-2.72, 0, -0.16],
    leftAnkle: [-1.62, 0, 0.18],
    leftToes: [0.1, 0, 0],
  },

  qadah_rest: {
    hipsPos: [0, 0.16, 0.36],
    hipsRot: [-0.02, 0, 0],
    kurtaFront: [1.36, 0, 0],
    kurtaBack: [0.08, 0, 0],
    spineLower: [-0.02, 0, 0],
    spineUpper: [0.02, 0, 0],
    neck: [0.02, 0, 0],
    head: [-0.24, 0, 0],
    rightShoulder: [0.22, -0.04, 0.04],
    rightElbow: [0.32, 0, -0.08],
    rightWrist: [0.65, 1.48, 0.04],
    rightThumb: [0, 0, 0.15],
    rightIndex: [0, 0, 0.12],
    rightOthers: [0, 0, 0.15],
    leftShoulder: [0.22, 0.04, -0.04],
    leftElbow: [0.32, 0, 0.08],
    leftWrist: [0.65, -1.48, -0.04],
    leftThumb: [0, 0, -0.15],
    leftIndex: [0, 0, -0.12],
    leftOthers: [0, 0, -0.15],
    rightHip: [1.46, -0.06, 0.06],
    rightKnee: [-2.96, 0, 0.02],
    rightAnkle: [1.48, 0, 0],
    rightToes: [-1.42, 0, 0],
    leftHip: [1.46, 0.08, -0.08],
    leftKnee: [-2.72, 0, -0.16],
    leftAnkle: [-1.62, 0, 0.18],
    leftToes: [0.1, 0, 0],
  },

  qadah_tashahhud: {
    hipsPos: [0, 0.16, 0.36],
    hipsRot: [-0.02, 0, 0],
    kurtaFront: [1.36, 0, 0],
    kurtaBack: [0.08, 0, 0],
    spineLower: [-0.02, 0, 0],
    spineUpper: [0.02, 0, 0],
    neck: [0.02, 0, 0],
    head: [-0.26, 0, 0],
    rightShoulder: [0.22, -0.04, 0.04],
    rightElbow: [0.36, 0, -0.08],
    rightWrist: [0.62, 1.48, 0.06],
    rightThumb: [0.22, 0, 0.85],
    rightIndex: [0, 0, 0.3], // animated dynamically!
    rightOthers: [0, 0, 1.35],
    leftShoulder: [0.22, 0.04, -0.04],
    leftElbow: [0.32, 0, 0.08],
    leftWrist: [0.65, -1.48, -0.04],
    leftThumb: [0, 0, -0.15],
    leftIndex: [0, 0, -0.12],
    leftOthers: [0, 0, -0.15],
    rightHip: [1.46, -0.06, 0.06],
    rightKnee: [-2.96, 0, 0.02],
    rightAnkle: [1.48, 0, 0],
    rightToes: [-1.42, 0, 0],
    leftHip: [1.46, 0.08, -0.08],
    leftKnee: [-2.72, 0, -0.16],
    leftAnkle: [-1.62, 0, 0.18],
    leftToes: [0.1, 0, 0],
  },

  salam_right: {
    hipsPos: [0, 0.16, 0.36],
    hipsRot: [-0.02, 0, 0],
    kurtaFront: [1.36, 0, 0],
    kurtaBack: [0.08, 0, 0],
    spineLower: [-0.02, 0, 0],
    spineUpper: [0.02, -0.12, 0],
    neck: [0.02, -0.22, 0],
    head: [-0.14, -0.78, 0],
    rightShoulder: [0.22, -0.04, 0.04],
    rightElbow: [0.32, 0, -0.08],
    rightWrist: [0.65, 1.48, 0.04],
    rightThumb: [0, 0, 0.15],
    rightIndex: [0, 0, 0.12],
    rightOthers: [0, 0, 0.15],
    leftShoulder: [0.22, 0.04, -0.04],
    leftElbow: [0.32, 0, 0.08],
    leftWrist: [0.65, -1.48, -0.04],
    leftThumb: [0, 0, -0.15],
    leftIndex: [0, 0, -0.12],
    leftOthers: [0, 0, -0.15],
    rightHip: [1.46, -0.06, 0.06],
    rightKnee: [-2.96, 0, 0.02],
    rightAnkle: [1.48, 0, 0],
    rightToes: [-1.42, 0, 0],
    leftHip: [1.46, 0.08, -0.08],
    leftKnee: [-2.72, 0, -0.16],
    leftAnkle: [-1.62, 0, 0.18],
    leftToes: [0.1, 0, 0],
  },

  salam_left: {
    hipsPos: [0, 0.16, 0.36],
    hipsRot: [-0.02, 0, 0],
    kurtaFront: [1.36, 0, 0],
    kurtaBack: [0.08, 0, 0],
    spineLower: [-0.02, 0, 0],
    spineUpper: [0.02, 0.12, 0],
    neck: [0.02, 0.22, 0],
    head: [-0.14, 0.78, 0],
    rightShoulder: [0.22, -0.04, 0.04],
    rightElbow: [0.32, 0, -0.08],
    rightWrist: [0.65, 1.48, 0.04],
    rightThumb: [0, 0, 0.15],
    rightIndex: [0, 0, 0.12],
    rightOthers: [0, 0, 0.15],
    leftShoulder: [0.22, 0.04, -0.04],
    leftElbow: [0.32, 0, 0.08],
    leftWrist: [0.65, -1.48, -0.04],
    leftThumb: [0, 0, -0.15],
    leftIndex: [0, 0, -0.12],
    leftOthers: [0, 0, -0.15],
    rightHip: [1.46, -0.06, 0.06],
    rightKnee: [-2.96, 0, 0.02],
    rightAnkle: [1.48, 0, 0],
    rightToes: [-1.42, 0, 0],
    leftHip: [1.46, 0.08, -0.08],
    leftKnee: [-2.72, 0, -0.16],
    leftAnkle: [-1.62, 0, 0.18],
    leftToes: [0.1, 0, 0],
  },
};

const JOINT_MAP = [
  ['hipsRot', (rig) => rig.hips],
  ['kurtaFront', (rig) => rig.kurtaFrontSkirt],
  ['kurtaBack', (rig) => rig.kurtaBackSkirt],
  ['spineLower', (rig) => rig.spineLower],
  ['spineUpper', (rig) => rig.spineUpper],
  ['neck', (rig) => rig.neck],
  ['head', (rig) => rig.head],
  ['rightShoulder', (rig) => rig.rightArm.shoulder],
  ['rightElbow', (rig) => rig.rightArm.elbow],
  ['rightWrist', (rig) => rig.rightArm.wrist],
  ['rightThumb', (rig) => rig.rightArm.thumb],
  ['rightIndex', (rig) => rig.rightArm.indexFinger],
  ['rightOthers', (rig) => rig.rightArm.otherFingers],
  ['leftShoulder', (rig) => rig.leftArm.shoulder],
  ['leftElbow', (rig) => rig.leftArm.elbow],
  ['leftWrist', (rig) => rig.leftArm.wrist],
  ['leftThumb', (rig) => rig.leftArm.thumb],
  ['leftIndex', (rig) => rig.leftArm.indexFinger],
  ['leftOthers', (rig) => rig.leftArm.otherFingers],
  ['rightHip', (rig) => rig.rightLeg.hip],
  ['rightKnee', (rig) => rig.rightLeg.knee],
  ['rightAnkle', (rig) => rig.rightLeg.ankle],
  ['rightToes', (rig) => rig.rightLeg.toes],
  ['leftHip', (rig) => rig.leftLeg.hip],
  ['leftKnee', (rig) => rig.leftLeg.knee],
  ['leftAnkle', (rig) => rig.leftLeg.ankle],
  ['leftToes', (rig) => rig.leftLeg.toes],
];

/**
 * Smoothly damps the character rig toward a target pose plus optional dynamic accents
 * (breathing, Tashahhud index finger raise/lower).
 */
export function updateRigPose(rig, poseKey, dt, stepElapsedSec, stepDurationSec) {
  const target = POSES[poseKey] || POSES.standing_calm;
  const alpha = 1 - Math.exp(-5.2 * Math.min(dt, 0.1));

  // Subtle calm breathing motion
  const breath = Math.sin(performance.now() * 0.0018) * 0.012;

  rig.hips.position.x = THREE.MathUtils.lerp(rig.hips.position.x, target.hipsPos[0], alpha);
  rig.hips.position.y = THREE.MathUtils.lerp(rig.hips.position.y, target.hipsPos[1], alpha);
  rig.hips.position.z = THREE.MathUtils.lerp(rig.hips.position.z, target.hipsPos[2], alpha);

  for (const [key, getter] of JOINT_MAP) {
    const obj = getter(rig);
    const [tx, ty, tz] = target[key];
    let finalX = tx;
    let finalZ = tz;

    if (key === 'spineUpper') {
      finalX += breath;
    }

    // Dynamic Tashahhud finger movement:
    // Raise right index finger at "La ilaha" (~42%-72% into Tashahhud) and lower at "Illallah"
    if (poseKey === 'qadah_tashahhud' && key === 'rightIndex') {
      const progress = stepDurationSec > 0 ? (stepElapsedSec % stepDurationSec) / stepDurationSec : 0;
      const isRaised = progress >= 0.42 && progress <= 0.72;
      finalZ = isRaised ? -0.35 : 0.65;
    }

    obj.rotation.x = THREE.MathUtils.lerp(obj.rotation.x, finalX, alpha);
    obj.rotation.y = THREE.MathUtils.lerp(obj.rotation.y, ty, alpha);
    obj.rotation.z = THREE.MathUtils.lerp(obj.rotation.z, finalZ, alpha);
  }

  rig.snapToPrayerMat();
}
