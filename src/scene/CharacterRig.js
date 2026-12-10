import * as THREE from 'three';

/**
 * Creates a clean capsule/cylinder limb mesh between (0, 0, 0) and (0, -length, 0).
 */
function makeLimbMesh(radiusTop, radiusBottom, length, material, radialSegments = 16) {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, radialSegments);
  geo.translate(0, -length / 2, 0);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds an articulated adult Muslim male 3D character wearing:
 * - Clean white kurta-pajama
 * - Simple white prayer cap (topi)
 * - Bare feet with articulated toes
 * - Articulated hands with independent right index finger for Tashahhud
 */
export function createCharacterRig() {
  const root = new THREE.Group();
  root.name = 'MuslimMaleCharacter';

  // Materials: natural warm South Asian skin, crisp off-white cotton kurta-pajama, woven white topi
  const skinMat = new THREE.MeshStandardMaterial({
    color: '#c98e6b',
    roughness: 0.68,
    metalness: 0.02,
  });
  const kurtaMat = new THREE.MeshStandardMaterial({
    color: '#f7f7f4',
    roughness: 0.82,
    metalness: 0.01,
  });
  const pajamaMat = new THREE.MeshStandardMaterial({
    color: '#f2f2ee',
    roughness: 0.85,
    metalness: 0.01,
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.78,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#1e1b18',
    roughness: 0.88,
  });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8f8f8', roughness: 0.3 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#241812', roughness: 0.2 });

  // Hierarchy root -> hips
  const hips = new THREE.Group();
  hips.position.set(0, 0.91, 0);
  root.add(hips);

  // Pelvis / Kurta lower waist block
  const pelvisGeo = new THREE.CylinderGeometry(0.145, 0.16, 0.18, 22);
  const pelvisMesh = new THREE.Mesh(pelvisGeo, kurtaMat);
  pelvisMesh.scale.set(1.12, 1, 0.78);
  pelvisMesh.position.set(0, 0.04, 0);
  pelvisMesh.castShadow = true;
  pelvisMesh.receiveShadow = true;
  hips.add(pelvisMesh);

  // Articulated Tailored Kurta Skirt Halves (smooth half-cylinders, reaching mid-thigh without boxy edges)
  const kurtaFrontSkirt = new THREE.Group();
  kurtaFrontSkirt.position.set(0, -0.03, 0);
  hips.add(kurtaFrontSkirt);
  const frontSkirtGeo = new THREE.CylinderGeometry(
    0.16,
    0.185,
    0.34,
    22,
    1,
    false,
    Math.PI * 0.52,
    Math.PI * 0.96
  );
  frontSkirtGeo.translate(0, -0.17, 0);
  const frontSkirtMesh = new THREE.Mesh(frontSkirtGeo, kurtaMat);
  frontSkirtMesh.scale.set(1.12, 1, 0.8);
  frontSkirtMesh.castShadow = true;
  frontSkirtMesh.receiveShadow = true;
  kurtaFrontSkirt.add(frontSkirtMesh);

  const kurtaBackSkirt = new THREE.Group();
  kurtaBackSkirt.position.set(0, -0.03, 0);
  hips.add(kurtaBackSkirt);
  const backSkirtGeo = new THREE.CylinderGeometry(
    0.16,
    0.185,
    0.34,
    22,
    1,
    false,
    -Math.PI * 0.48,
    Math.PI * 0.96
  );
  backSkirtGeo.translate(0, -0.17, 0);
  const backSkirtMesh = new THREE.Mesh(backSkirtGeo, kurtaMat);
  backSkirtMesh.scale.set(1.12, 1, 0.8);
  backSkirtMesh.castShadow = true;
  backSkirtMesh.receiveShadow = true;
  kurtaBackSkirt.add(backSkirtMesh);

  // ---------------- SPINE, CHEST & HEAD ----------------
  const spineLower = new THREE.Group();
  spineLower.position.set(0, 0.12, 0);
  hips.add(spineLower);

  const abdomenMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.142, 0.144, 0.19, 18),
    kurtaMat
  );
  abdomenMesh.scale.set(1.08, 1, 0.74);
  abdomenMesh.position.set(0, 0.095, 0);
  abdomenMesh.castShadow = true;
  abdomenMesh.receiveShadow = true;
  spineLower.add(abdomenMesh);

  const spineUpper = new THREE.Group();
  spineUpper.position.set(0, 0.18, 0);
  spineLower.add(spineUpper);

  const chestMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.172, 0.144, 0.24, 18),
    kurtaMat
  );
  chestMesh.scale.set(1.14, 1, 0.76);
  chestMesh.position.set(0, 0.12, 0);
  chestMesh.castShadow = true;
  chestMesh.receiveShadow = true;
  spineUpper.add(chestMesh);

  // Kurta stand collar & placket
  const collarMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.072, 0.04, 16),
    kurtaMat
  );
  collarMesh.position.set(0, 0.255, 0.004);
  collarMesh.castShadow = true;
  spineUpper.add(collarMesh);

  const placketMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.16, 0.012),
    new THREE.MeshStandardMaterial({ color: '#ecece6', roughness: 0.75 })
  );
  placketMesh.position.set(0, 0.155, -0.118);
  spineUpper.add(placketMesh);

  // Neck & Head
  const neck = new THREE.Group();
  neck.position.set(0, 0.25, 0);
  spineUpper.add(neck);

  const neckMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.058, 0.09, 14),
    skinMat
  );
  neckMesh.position.set(0, 0.045, 0);
  neckMesh.castShadow = true;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.set(0, 0.09, 0);
  neck.add(head);

  // Cranium + Jaw
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.104, 22, 18), skinMat);
  headMesh.scale.set(0.88, 1.08, 0.96);
  headMesh.position.set(0, 0.105, -0.006);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  head.add(headMesh);

  // Nose (clearly visible in profile & Sajdah)
  const noseMesh = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.048, 10), skinMat);
  noseMesh.rotation.x = -Math.PI / 2.2;
  noseMesh.position.set(0, 0.098, -0.106);
  noseMesh.castShadow = true;
  head.add(noseMesh);

  // Contact markers on forehead and nose tip for Sajdah grounding
  const foreheadContact = new THREE.Object3D();
  foreheadContact.position.set(0, 0.145, -0.103);
  head.add(foreheadContact);

  const noseContact = new THREE.Object3D();
  noseContact.position.set(0, 0.088, -0.128);
  head.add(noseContact);

  // Ears (important reference for Takbeer-e-Tahreema thumbs near earlobes!)
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), skinMat);
    ear.scale.set(0.45, 1.05, 0.72);
    ear.position.set(side * 0.092, 0.1, 0.0);
    ear.castShadow = true;
    head.add(ear);
  }

  // Eyes & eyebrows (calm, humble downward gaze)
  for (const side of [-1, 1]) {
    const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), eyeWhiteMat);
    eyeWhite.scale.set(1.1, 0.65, 0.6);
    eyeWhite.position.set(side * 0.032, 0.115, -0.088);
    head.add(eyeWhite);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.007, 10, 10), irisMat);
    iris.position.set(side * 0.032, 0.112, -0.094);
    head.add(iris);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.005, 0.007), hairMat);
    brow.position.set(side * 0.032, 0.132, -0.092);
    head.add(brow);
  }

  // Neat trimmed beard
  const beard = new THREE.Mesh(
    new THREE.SphereGeometry(0.092, 16, 14, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48),
    hairMat
  );
  beard.scale.set(0.89, 1.06, 0.97);
  beard.position.set(0, 0.092, -0.008);
  head.add(beard);

  // Simple white prayer cap (Topi)
  const capCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.106, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
    capMat
  );
  capCrown.scale.set(0.91, 0.92, 0.99);
  capCrown.position.set(0, 0.122, -0.002);
  capCrown.castShadow = true;
  head.add(capCrown);

  const capBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.098, 0.098, 0.035, 22, 1, true),
    capMat
  );
  capBand.scale.set(0.91, 1, 0.99);
  capBand.position.set(0, 0.145, -0.002);
  capBand.castShadow = true;
  head.add(capBand);

  // ---------------- ARMS & ARTICULATED HANDS ----------------
  function buildArm(side) {
    // side: +1 = Right (+X), -1 = Left (-X)
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.195, 0.215, 0);
    spineUpper.add(shoulder);

    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 12), kurtaMat);
    shoulderCap.castShadow = true;
    shoulder.add(shoulderCap);

    const upperArmMesh = makeLimbMesh(0.054, 0.047, 0.285, kurtaMat);
    shoulder.add(upperArmMesh);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.285, 0);
    shoulder.add(elbow);

    const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), kurtaMat);
    elbowCap.castShadow = true;
    elbow.add(elbowCap);

    // Kurta sleeve ends slightly before wrist
    const sleeveMesh = makeLimbMesh(0.046, 0.041, 0.21, kurtaMat);
    elbow.add(sleeveMesh);

    const bareWristMesh = makeLimbMesh(0.031, 0.026, 0.045, skinMat);
    bareWristMesh.position.set(0, -0.205, 0);
    elbow.add(bareWristMesh);

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.25, 0);
    elbow.add(wrist);

    // Palm block (palm faces inward toward -side*X by default; length 0.085m along -Y)
    const palmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.085, 0.074), skinMat);
    palmMesh.position.set(0, -0.042, 0);
    palmMesh.castShadow = true;
    wrist.add(palmMesh);

    const palmContact = new THREE.Object3D();
    palmContact.position.set(side * -0.013, -0.045, 0);
    wrist.add(palmContact);

    // Thumb (pivots near wrist edge on -Z side)
    const thumb = new THREE.Group();
    thumb.position.set(0, -0.028, -0.036);
    wrist.add(thumb);
    const thumbMesh = makeLimbMesh(0.0095, 0.0075, 0.048, skinMat, 8);
    thumbMesh.rotation.x = 0.55;
    thumb.add(thumbMesh);

    // Index finger (independent!)
    const indexFinger = new THREE.Group();
    indexFinger.position.set(0, -0.084, -0.026);
    wrist.add(indexFinger);
    const indexProx = makeLimbMesh(0.0085, 0.007, 0.042, skinMat, 8);
    indexFinger.add(indexProx);
    const indexTip = new THREE.Group();
    indexTip.position.set(0, -0.04, 0);
    indexFinger.add(indexTip);
    indexTip.add(makeLimbMesh(0.007, 0.0055, 0.032, skinMat, 8));

    // Middle, Ring, Pinky cluster
    const otherFingers = new THREE.Group();
    otherFingers.position.set(0, -0.084, 0.008);
    wrist.add(otherFingers);
    for (const [zOff, len] of [[-0.015, 0.075], [0.003, 0.07], [0.02, 0.058]]) {
      const fMesh = makeLimbMesh(0.008, 0.0058, len, skinMat, 8);
      fMesh.position.set(0, 0, zOff);
      otherFingers.add(fMesh);
    }

    return {
      shoulder,
      elbow,
      wrist,
      thumb,
      indexFinger,
      indexTip,
      otherFingers,
      palmContact,
    };
  }

  const rightArm = buildArm(1);
  const leftArm = buildArm(-1);

  // ---------------- LEGS & BARE FEET WITH ARTICULATED TOES ----------------
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.098, -0.01, 0);
    hips.add(hip);

    const thighMesh = makeLimbMesh(0.084, 0.064, 0.42, pajamaMat);
    hip.add(thighMesh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.42, 0);
    hip.add(knee);

    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 12), pajamaMat);
    kneeCap.castShadow = true;
    knee.add(kneeCap);

    const kneeContact = new THREE.Object3D();
    kneeContact.position.set(0, -0.01, -0.058);
    knee.add(kneeContact);

    // Pajama shin stops ~5cm above ankle (Sunnah modest trouser length above ankles)
    const shinPajama = makeLimbMesh(0.061, 0.048, 0.36, pajamaMat);
    knee.add(shinPajama);

    const bareAnkleShaft = makeLimbMesh(0.038, 0.035, 0.058, skinMat);
    bareAnkleShaft.position.set(0, -0.355, 0);
    knee.add(bareAnkleShaft);

    const ankle = new THREE.Group();
    ankle.position.set(0, -0.41, 0);
    knee.add(ankle);

    // Bare foot body (heel at +Z, midfoot toward -Z)
    const footMesh = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.048, 0.165), skinMat);
    footMesh.position.set(0, -0.042, -0.042);
    footMesh.castShadow = true;
    footMesh.receiveShadow = true;
    ankle.add(footMesh);

    // Heel rounding
    const heelMesh = new THREE.Mesh(new THREE.SphereGeometry(0.039, 12, 10), skinMat);
    heelMesh.scale.set(1, 0.72, 1.0);
    heelMesh.position.set(0, -0.042, 0.025);
    heelMesh.castShadow = true;
    ankle.add(heelMesh);

    // Articulated Toe Box at ball of foot (z = -0.125)
    const toes = new THREE.Group();
    toes.position.set(0, -0.054, -0.122);
    ankle.add(toes);

    const toeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.026, 0.058), skinMat);
    toeBlock.position.set(0, 0.002, -0.028);
    toeBlock.castShadow = true;
    toes.add(toeBlock);

    const heelContact = new THREE.Object3D();
    heelContact.position.set(0, -0.068, 0.032);
    ankle.add(heelContact);

    const toeContact = new THREE.Object3D();
    toeContact.position.set(0, -0.012, -0.056);
    toes.add(toeContact);

    return {
      hip,
      knee,
      ankle,
      toes,
      kneeContact,
      heelContact,
      toeContact,
    };
  }

  const rightLeg = buildLeg(1);
  const leftLeg = buildLeg(-1);

  // Subtle Qibla gaze line (optional helper, off by default)
  const groundMarkers = [
    leftLeg.heelContact,
    leftLeg.toeContact,
    rightLeg.heelContact,
    rightLeg.toeContact,
    leftLeg.kneeContact,
    rightLeg.kneeContact,
    foreheadContact,
    noseContact,
  ];

  /**
   * Ensures the lowest active contact point sits cleanly on the prayer mat (y = 0.012).
   */
  function snapToPrayerMat() {
    root.position.y = 0;
    root.updateMatrixWorld(true);
    let minY = Infinity;
    const tmp = new THREE.Vector3();
    for (const marker of groundMarkers) {
      marker.getWorldPosition(tmp);
      if (tmp.y < minY) minY = tmp.y;
    }
    const matTopY = 0.012;
    root.position.y = matTopY - minY;
    root.updateMatrixWorld(true);
  }

  return {
    root,
    hips,
    kurtaFrontSkirt,
    kurtaBackSkirt,
    spineLower,
    spineUpper,
    neck,
    head,
    foreheadContact,
    noseContact,
    rightArm,
    leftArm,
    rightLeg,
    leftLeg,
    snapToPrayerMat,
  };
}
