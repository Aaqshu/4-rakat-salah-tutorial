import * as THREE from 'three';

/**
 * Generates a high-resolution procedural prayer mat (Janamaz) texture pointing toward -Z (Qibla).
 */
function createPrayerMatTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep peaceful emerald green base
  ctx.fillStyle = '#134e3a';
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle woven fabric grain
  for (let y = 0; y < 1024; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect(0, y, 512, 2);
  }

  // Outer gold & cream borders
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 28, 464, 968);

  ctx.strokeStyle = '#f3ebd3';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 46, 428, 932);

  // Inner subtle darker field
  ctx.fillStyle = '#0e3c2c';
  ctx.fillRect(58, 62, 396, 900);

  // Mihrab arch motif near top (top of canvas maps to -Z, Qibla direction)
  ctx.save();
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(92, 890);
  ctx.lineTo(92, 310);
  ctx.quadraticCurveTo(92, 165, 256, 105);
  ctx.quadraticCurveTo(420, 165, 420, 310);
  ctx.lineTo(420, 890);
  ctx.closePath();
  ctx.stroke();

  // Inner arch accent
  ctx.strokeStyle = 'rgba(243, 235, 211, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(112, 872);
  ctx.lineTo(112, 318);
  ctx.quadraticCurveTo(112, 188, 256, 134);
  ctx.quadraticCurveTo(400, 188, 400, 318);
  ctx.lineTo(400, 872);
  ctx.closePath();
  ctx.stroke();

  // Subtle geometric medallion in center
  ctx.translate(256, 520);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-48, -48, 96, 96);
  }
  ctx.restore();

  // Subtle foot-placement / Sajdah zone markers (very delicate)
  ctx.strokeStyle = 'rgba(243, 235, 211, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 255, 44, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates a subtle warm limestone/marble tile texture for the mosque floor.
 */
function createFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ece6da';
  ctx.fillRect(0, 0, 512, 512);

  // Faint marble veining
  ctx.strokeStyle = 'rgba(180, 168, 148, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    const y = (i * 31) % 512;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + 18, 340, y - 18, 512, y + 6);
    ctx.stroke();
  }

  // Tile grout lines
  ctx.strokeStyle = 'rgba(155, 145, 128, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 0, 256, 256);
  ctx.strokeRect(0, 256, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  return texture;
}

/**
 * Builds the peaceful, minimal mosque interior facing Qibla (-Z).
 */
export function buildMosqueEnvironment(scene) {
  const group = new THREE.Group();
  group.name = 'MosqueEnvironment';

  // Soft natural atmosphere
  scene.background = new THREE.Color('#e8e2d5');
  scene.fog = new THREE.Fog('#e8e2d5', 9, 22);

  // Lighting: soft natural daylight + warm bounce
  const hemiLight = new THREE.HemisphereLight('#fffdf8', '#c8bba4', 1.15);
  hemiLight.position.set(0, 8, 0);
  group.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#fff5e4', 1.65);
  sunLight.position.set(4.5, 6.8, 3.2);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 18;
  sunLight.shadow.camera.left = -3.2;
  sunLight.shadow.camera.right = 3.2;
  sunLight.shadow.camera.top = 3.2;
  sunLight.shadow.camera.bottom = -3.2;
  sunLight.shadow.bias = -0.0004;
  group.add(sunLight);

  const fillLight = new THREE.DirectionalLight('#dce8f5', 0.45);
  fillLight.position.set(-4.0, 3.5, 2.0);
  group.add(fillLight);

  // Warm marble floor
  const floorGeo = new THREE.PlaneGeometry(18, 18);
  const floorMat = new THREE.MeshStandardMaterial({
    map: createFloorTexture(),
    roughness: 0.62,
    metalness: 0.04,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Prayer mat (Janamaz) - standard ~0.72m wide x 1.24m long, facing -Z (Qibla)
  const matGroup = new THREE.Group();
  const matBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.012, 1.28),
    new THREE.MeshStandardMaterial({
      map: createPrayerMatTexture(),
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  matBody.position.set(0, 0.006, -0.06);
  matBody.receiveShadow = true;
  matBody.castShadow = true;
  matGroup.add(matBody);

  // Delicate cream fringe strips at front and back of prayer mat
  const fringeMat = new THREE.MeshStandardMaterial({ color: '#ede4cc', roughness: 0.95 });
  for (const zSign of [-1, 1]) {
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.004, 0.03), fringeMat);
    fringe.position.set(0, 0.002, -0.06 + zSign * 0.655);
    fringe.receiveShadow = true;
    matGroup.add(fringe);
  }
  group.add(matGroup);

  // Minimalist Qibla wall (-Z) with Mihrab niche
  const wallMat = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#cbb994', roughness: 0.65 });
  const mihrabInnerMat = new THREE.MeshStandardMaterial({ color: '#e5dcc8', roughness: 0.8 });

  const qiblaWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5.5, 0.3), wallMat);
  qiblaWall.position.set(0, 2.75, -4.6);
  qiblaWall.receiveShadow = true;
  group.add(qiblaWall);

  // Mihrab pillars & arch frame directly ahead at z = -4.42
  const mihrabGroup = new THREE.Group();
  mihrabGroup.position.set(0, 0, -4.42);

  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.5, 0.22), trimMat);
  leftPillar.position.set(-0.95, 1.25, 0);
  leftPillar.receiveShadow = true;
  mihrabGroup.add(leftPillar);

  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.5, 0.22), trimMat);
  rightPillar.position.set(0.95, 1.25, 0);
  rightPillar.receiveShadow = true;
  mihrabGroup.add(rightPillar);

  const archBacking = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.2, 0.08), mihrabInnerMat);
  archBacking.position.set(0, 1.6, -0.06);
  mihrabGroup.add(archBacking);

  // Pointed arch ring approximation
  const archRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.1, 14, 32, Math.PI),
    trimMat
  );
  archRing.position.set(0, 2.5, 0);
  mihrabGroup.add(archRing);

  // Warm soft glow inside Mihrab
  const mihrabLight = new THREE.PointLight('#ffdfaa', 0.85, 5.5);
  mihrabLight.position.set(0, 2.3, 0.35);
  mihrabGroup.add(mihrabLight);

  group.add(mihrabGroup);

  // Minimalist side walls with soft daylight window panels
  for (const xSide of [-5.2, 5.2]) {
    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.5, 14), wallMat);
    sideWall.position.set(xSide, 2.75, 0.5);
    sideWall.receiveShadow = true;
    group.add(sideWall);

    // Three tall arched daylight panels per side
    const windowMat = new THREE.MeshBasicMaterial({ color: '#fff9ee' });
    for (const zWin of [-2.4, 0.0, 2.4]) {
      const winPane = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.4), windowMat);
      winPane.position.set(xSide - Math.sign(xSide) * 0.16, 2.35, zWin);
      winPane.rotation.y = xSide > 0 ? -Math.PI / 2 : Math.PI / 2;
      group.add(winPane);
    }
  }

  // Subtle Qibla alignment guide (visible when Overhead view or toggle enabled)
  const qiblaGuide = new THREE.Group();
  qiblaGuide.name = 'QiblaGuide';
  qiblaGuide.visible = false;

  const arrowMat = new THREE.MeshBasicMaterial({
    color: '#d4af37',
    transparent: true,
    opacity: 0.78,
  });
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(0.035, 1.75), arrowMat);
  shaft.rotation.x = -Math.PI / 2;
  shaft.position.set(0, 0.016, -0.32);
  qiblaGuide.add(shaft);

  const headGeo = new THREE.ConeGeometry(0.09, 0.22, 3);
  const head = new THREE.Mesh(headGeo, arrowMat);
  head.rotation.x = -Math.PI / 2;
  head.position.set(0, 0.017, -1.25);
  qiblaGuide.add(head);

  group.add(qiblaGuide);
  scene.add(group);

  return { group, qiblaGuide };
}
