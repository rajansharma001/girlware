import * as THREE from './vendor/three.module.min.js';
import {
  FABRIC_PROFILES,
  KURTHAS,
  wrapIndex,
  shortestSignedOffset,
  buildTailoredBackCanvas,
  openQuickViewModal,
  closeQuickViewModal,
  closeBagPanel,
  createProductCard,
  mountReelCarousel,
  initGlobalShell,
} from './shared.js';

/* ============================================================================
   GIRLWARE — Spotlight Infinite-Loop 3D Soft-Cloth Atelier (Homepage)
   - Cinematic wind-gust entrance on page load -> settles cleanly to stillness
   - Larger, brightly highlighted centerpiece inside Creative Couture Arch
   - Infinite 360° circular hanger loop + pinch-stretch + UV optical loupe
   - Shared persistent Bag & Wishlist across all 5 pages via shared.js
   ============================================================================ */

initGlobalShell();

// ============================================================================
// DOM References
// ============================================================================
const heroSection = document.getElementById('interactive-rack');
const webglStage = document.getElementById('webglStage');
const canvas = document.getElementById('atelierCanvas');
const pinchRing = document.getElementById('pinchRing');
const coutureArch = document.getElementById('coutureArch');
const archEditionSpine = document.getElementById('archEditionSpine');
const archPlinthPlaque = document.getElementById('archPlinthPlaque');
const heroStageLoader = document.getElementById('heroStageLoader');

const sheetFabric = document.getElementById('sheetFabric');
const sheetTitle = document.getElementById('sheetTitle');
const sheetPrice = document.getElementById('sheetPrice');
const swatchContainer = document.getElementById('swatchContainer');
const btnQuickView = document.getElementById('btnQuickView');
const btnToggleLoupe = document.getElementById('btnToggleLoupe');
const btnToggle360 = document.getElementById('btnToggle360');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const spinBar = document.getElementById('spinBar');
const spinDegReadout = document.getElementById('spinDegReadout');
const spinAutoBtn = document.getElementById('spinAutoBtn');
const spinExitBtn = document.getElementById('spinExitBtn');

const fabricLoupe = document.getElementById('fabricLoupe');
const loupeLens = document.getElementById('loupeLens');
const loupeReadout = document.getElementById('loupeReadout');
const loupeBar = document.getElementById('loupeBar');
const loupeExitBtn = document.getElementById('loupeExitBtn');

const catalogGrid = document.getElementById('catalogGrid');
const catalogEmpty = document.getElementById('catalogEmpty');
const catalogFilterTabs = document.getElementById('catalogFilterTabs');
const catalogSearchInput = document.getElementById('catalogSearchInput');
const weightFilterSelect = document.getElementById('weightFilterSelect');
const sortSelect = document.getElementById('sortSelect');
const resultsCountLabel = document.getElementById('resultsCountLabel');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const paginationBar = document.getElementById('paginationBar');
const catShowcase = document.getElementById('catShowcase');

// Mount the shared Infinite Circular 9:16 Reels Carousel
const reelCtrl = mountReelCarousel();

// ============================================================================
// Three.js Scene, Centerpiece Spotlight & Rose-Gold Rail
// ============================================================================
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(33, 16 / 9, 0.1, 40);

function createGirlwareEnvMap() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#f7edf5');

  const panelGeo = new THREE.PlaneGeometry(8, 5);
  const whitePanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }));
  whitePanel.position.set(-5, 4, 4);
  whitePanel.lookAt(0, 0, 0);
  envScene.add(whitePanel);

  const rosePanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: '#f7d5e6', side: THREE.DoubleSide }));
  rosePanel.position.set(5, 2, 3);
  rosePanel.lookAt(0, 0, 0);
  envScene.add(rosePanel);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}
scene.environment = createGirlwareEnvMap();

const hemiLight = new THREE.HemisphereLight('#ffffff', '#dfd0e8', 1.38);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight('#fffafe', 1.32);
keyLight.position.set(-4.2, 5.8, 6.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1.5;
keyLight.shadow.camera.far = 16;
keyLight.shadow.camera.left = -8.4;
keyLight.shadow.camera.right = 8.4;
keyLight.shadow.camera.top = 4.8;
keyLight.shadow.camera.bottom = -4.8;
keyLight.shadow.bias = -0.0005;
keyLight.shadow.radius = 4.4;
scene.add(keyLight);

// Dedicated soft front spotlight illuminating the centerpiece kurtha
const centerSpot = new THREE.PointLight('#fff6fc', 2.45, 7.5, 1.5);
centerSpot.position.set(0, 0.35, 3.2);
scene.add(centerSpot);

const rimLight = new THREE.DirectionalLight('#f8d2e6', 0.45);
rimLight.position.set(5.2, 2.2, 3.8);
scene.add(rimLight);

const WALL_Z = -1.35;
const shadowWall = new THREE.Mesh(
  new THREE.PlaneGeometry(28, 14),
  new THREE.ShadowMaterial({ color: '#3b1c4a', opacity: 0.14 })
);
shadowWall.position.set(0, 0, WALL_Z);
shadowWall.receiveShadow = true;
scene.add(shadowWall);

// 3D Brushed Champagne Rose-Gold Rail
const RAIL_Y = 1.72;
const railGroup = new THREE.Group();
scene.add(railGroup);

const roseGoldMat = new THREE.MeshStandardMaterial({
  color: '#dfb2be',
  metalness: 0.88,
  roughness: 0.22,
  envMapIntensity: 1.3,
});
const roseGoldCollarMat = new THREE.MeshStandardMaterial({
  color: '#b47c90',
  metalness: 0.84,
  roughness: 0.32,
});

const railBar = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 24, 28), roseGoldMat);
railBar.rotation.z = Math.PI / 2;
railBar.position.set(0, RAIL_Y, 0);
railBar.castShadow = true;
railGroup.add(railBar);

[-4.3, 4.3].forEach((rx) => {
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.6, 18), roseGoldMat);
  rod.position.set(rx, RAIL_Y + 1.3, 0);
  rod.castShadow = true;
  railGroup.add(rod);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.09, 20), roseGoldCollarMat);
  collar.rotation.z = Math.PI / 2;
  collar.position.set(rx, RAIL_Y, 0);
  railGroup.add(collar);
});

// ============================================================================
// Verlet Soft-Cloth Garment Class (Wind-Gust Entrance -> Calm Stillness)
// ============================================================================
const COLS = 22;
const ROWS = 30;
const GARMENT_W = 2.48;
const GARMENT_H = 3.31;
const HOOK_PIVOT_FROM_TOP = 0.045;

class ClothGarment {
  constructor(item, index) {
    this.item = item;
    this.index = index;
    this.profile = FABRIC_PROFILES[item.weight] || FABRIC_PROFILES.medium;

    this.anchorX = 0;
    this.anchorZ = 0;
    this.scale = 1;
    this.focus = 0;
    this.prevAnchorX = 0;
    this.prevAnchorZ = 0;

    this.hangerAngle = 0;
    this.hangerAngVel = 0;
    this.awake = true;
    this.settleTimer = 0;

    this.nx = COLS + 1;
    this.ny = ROWS + 1;
    this.count = this.nx * this.ny;

    this.geometry = new THREE.PlaneGeometry(GARMENT_W, GARMENT_H, COLS, ROWS);
    const topY = GARMENT_H * HOOK_PIVOT_FROM_TOP;
    this.geometry.translate(0, -GARMENT_H / 2 + topY, 0);

    const posAttr = this.geometry.attributes.position;
    this.restX = new Float32Array(this.count);
    this.restY = new Float32Array(this.count);
    this.posX = new Float32Array(this.count);
    this.posY = new Float32Array(this.count);
    this.posZ = new Float32Array(this.count);
    this.oldX = new Float32Array(this.count);
    this.oldY = new Float32Array(this.count);
    this.oldZ = new Float32Array(this.count);
    this.pinWeight = new Float32Array(this.count);

    for (let r = 0; r < this.ny; r++) {
      const vFrac = r / ROWS;
      for (let c = 0; c < this.nx; c++) {
        const idx = r * this.nx + c;
        const uFrac = c / COLS;
        const x = posAttr.getX(idx);
        const y = posAttr.getY(idx);

        this.restX[idx] = x;
        this.restY[idx] = y;
        this.posX[idx] = x;
        this.posY[idx] = y;
        this.posZ[idx] = 0;
        this.oldX[idx] = x;
        this.oldY[idx] = y;
        this.oldZ[idx] = 0;

        const distCenter = Math.abs(uFrac - 0.5) * 2.0;
        if (vFrac <= 0.145) {
          this.pinWeight[idx] = 1.0;
        } else if (vFrac <= 0.215 && distCenter < 0.44) {
          const shoulderFade = 1.0 - (vFrac - 0.145) / 0.07;
          const edgeFade = 1.0 - distCenter / 0.44;
          this.pinWeight[idx] = Math.min(1.0, shoulderFade * 1.15 * Math.min(1, edgeFade * 2.2));
        } else {
          this.pinWeight[idx] = 0.0;
        }
      }
    }

    this.constraints = [];
    const addConstraint = (a, b, kind) => {
      const dx = this.restX[b] - this.restX[a];
      const dy = this.restY[b] - this.restY[a];
      this.constraints.push({ a, b, restLen: Math.hypot(dx, dy), kind });
    };

    for (let r = 0; r < this.ny; r++) {
      for (let c = 0; c < this.nx; c++) {
        const i = r * this.nx + c;
        if (c < COLS) addConstraint(i, i + 1, 'struct');
        if (r < ROWS) addConstraint(i, i + this.nx, 'struct');
        if (c < COLS && r < ROWS) {
          addConstraint(i, i + this.nx + 1, 'shear');
          addConstraint(i + 1, i + this.nx, 'shear');
        }
        if (c < COLS - 1) addConstraint(i, i + 2, 'bend');
        if (r < ROWS - 1) addConstraint(i, i + this.nx * 2, 'bend');
      }
    }

    this.alphaGrid = null;
    this.alphaW = 96;
    this.alphaH = 128;

    this.material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      transparent: true,
      opacity: 0,
      alphaTest: 0.05,
      side: THREE.FrontSide,
      roughness: this.profile.roughness,
      metalness: 0.05,
      sheen: this.profile.sheen,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#fff0f7'),
    });

    // Tailored Back-of-Kurtha Material (Visible cleanly during 360° Turntable Spin!)
    this.backMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      transparent: true,
      opacity: 0,
      alphaTest: 0.05,
      side: THREE.BackSide,
      roughness: Math.min(0.88, this.profile.roughness + 0.06),
      metalness: 0.04,
      sheen: this.profile.sheen * 0.9,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color('#f7d5e6'),
    });

    this.depthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      alphaTest: 0.35,
    });

    this.group = new THREE.Group();
    this.group.position.set(0, RAIL_Y, 0);
    this.group.visible = false; // Never show untextured gray rectangle!

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.castShadow = false;
    this.mesh.customDepthMaterial = this.depthMaterial;
    this.mesh.userData.garment = this;
    this.group.add(this.mesh);

    // Subtle offset back shell gives sculptural fabric thickness during 360° spin
    this.backMesh = new THREE.Mesh(this.geometry, this.backMaterial);
    this.backMesh.position.z = -0.022;
    this.backMesh.userData.garment = this;
    this.group.add(this.backMesh);

    this.textureReady = false;
    this.fadeAlpha = 0;

    this.loadTexture(item.image);
    scene.add(this.group);
  }

  wake() {
    this.awake = true;
    this.settleTimer = 0;
  }

  resetRestPose() {
    for (let i = 0; i < this.count; i++) {
      this.posX[i] = this.restX[i];
      this.posY[i] = this.restY[i];
      this.posZ[i] = 0;
      this.oldX[i] = this.restX[i];
      this.oldY[i] = this.restY[i];
      this.oldZ[i] = 0;
    }
    this.hangerAngle = 0;
    this.hangerAngVel = 0;
    this.awake = false;

    const posAttr = this.geometry.attributes.position;
    const arr = posAttr.array;
    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      arr[i3] = this.restX[i];
      arr[i3 + 1] = this.restY[i];
      arr[i3 + 2] = 0;
    }
    posAttr.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }

  loadTexture(url) {
    const loader = new THREE.TextureLoader();
    loader.load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;

      this.material.map = tex;
      this.material.needsUpdate = true;
      this.depthMaterial.map = tex;
      this.depthMaterial.needsUpdate = true;

      if (tex.image) {
        // Generate tailored back-of-kurtha canvas texture for realistic 360° spin
        try {
          const backCanvas = buildTailoredBackCanvas(tex.image, this.item.color);
          const backTex = new THREE.CanvasTexture(backCanvas);
          backTex.colorSpace = THREE.SRGBColorSpace;
          backTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          backTex.needsUpdate = true;
          this.backMaterial.map = backTex;
          this.backMaterial.needsUpdate = true;
        } catch {
          this.backMaterial.map = tex;
          this.backMaterial.needsUpdate = true;
        }

        const c = document.createElement('canvas');
        c.width = this.alphaW;
        c.height = this.alphaH;
        const ctx = c.getContext('2d');
        ctx.drawImage(tex.image, 0, 0, this.alphaW, this.alphaH);
        const px = ctx.getImageData(0, 0, this.alphaW, this.alphaH).data;
        this.alphaGrid = new Uint8Array(this.alphaW * this.alphaH);
        for (let i = 0; i < this.alphaGrid.length; i++) {
          this.alphaGrid[i] = px[i * 4 + 3];
        }
      }

      this.textureReady = true;
      this.group.visible = true;
      this.mesh.castShadow = true;
      this.wake();
      onGarmentTextureLoaded(this.index);
    });
  }

  isOpaqueAtUV(u, v) {
    if (!this.alphaGrid) return true;
    const gx = Math.max(0, Math.min(this.alphaW - 1, Math.floor(u * this.alphaW)));
    const gy = Math.max(0, Math.min(this.alphaH - 1, Math.floor((1 - v) * this.alphaH)));
    return this.alphaGrid[gy * this.alphaW + gx] > 20;
  }

  applyBrushImpulse(u, v, vxWorld, vyWorld, strength = 1.0) {
    this.wake();
    const targetX = (u - 0.5) * GARMENT_W;
    const targetY = (v - 1.0) * GARMENT_H + GARMENT_H * HOOK_PIVOT_FROM_TOP;
    const radius = 0.58;
    const r2 = radius * radius;

    for (let i = 0; i < this.count; i++) {
      if (this.pinWeight[i] > 0.85) continue;
      const dx = this.posX[i] - targetX;
      const dy = this.posY[i] - targetY;
      const d2 = dx * dx + dy * dy;
      if (d2 >= r2) continue;
      const falloff = Math.pow(1 - d2 / r2, 1.8) * (1 - this.pinWeight[i]);
      this.oldX[i] -= vxWorld * 0.008 * falloff * strength;
      this.oldY[i] -= vyWorld * 0.0055 * falloff * strength;
      this.oldZ[i] -= (Math.abs(vxWorld) * 0.004 + 0.002) * falloff * strength;
    }
  }

  applyPinchStretch(pinchState, dt) {
    if (!pinchState.active || pinchState.garment !== this) return;
    this.wake();

    const invScale = 1 / this.scale;
    const localTargetX = (pinchState.worldTarget.x - this.anchorX) * invScale;
    const localTargetY = (pinchState.worldTarget.y - RAIL_Y) * invScale;
    const localTargetZ = (pinchState.worldTarget.z - this.anchorZ) * invScale;

    const restOriginX = pinchState.restLocalX;
    const restOriginY = pinchState.restLocalY;
    let pullDx = localTargetX - restOriginX;
    let pullDy = localTargetY - restOriginY;
    let pullDz = localTargetZ;

    const maxStretch = pinchState.isTouch ? 1.32 : 1.18;
    const pullMag = Math.hypot(pullDx, pullDy, pullDz);
    if (pullMag > maxStretch) {
      const eased = maxStretch + (pullMag - maxStretch) * 0.18;
      const k = Math.min(1.52, eased) / pullMag;
      pullDx *= k;
      pullDy *= k;
      pullDz *= k;
    }

    const goalX = restOriginX + pullDx;
    const goalY = restOriginY + pullDy;
    const goalZ = pullDz + Math.min(0.24, pullMag * 0.18);

    const radius = pinchState.isTouch ? 0.88 : 0.76;
    const r2 = radius * radius;
    const sigma = pinchState.isTouch ? 0.25 : 0.20;
    const follow = Math.min(1, dt * 28);

    for (let i = 0; i < this.count; i++) {
      const free = 1 - this.pinWeight[i];
      if (free <= 0.02) continue;

      const rx = this.restX[i] - restOriginX;
      const ry = this.restY[i] - restOriginY;
      const d2 = rx * rx + ry * ry;
      if (d2 >= r2) continue;

      const w = Math.exp(-d2 / sigma) * free;
      const desiredX = goalX + rx * 0.9;
      const desiredY = goalY + ry * 0.9;
      const gatherZ = goalZ + Math.sin(rx * 5.4) * Math.min(0.11, pullMag * 0.085);

      const blend = w * follow;
      this.posX[i] += (desiredX - this.posX[i]) * blend;
      this.posY[i] += (desiredY - this.posY[i]) * blend;
      this.posZ[i] += (gatherZ - this.posZ[i]) * blend;

      this.oldX[i] += (this.posX[i] - this.oldX[i]) * w * 0.38;
      this.oldY[i] += (this.posY[i] - this.oldY[i]) * w * 0.38;
      this.oldZ[i] += (this.posZ[i] - this.oldZ[i]) * w * 0.38;
    }

    this.hangerAngVel += pullDx * 14.5 * dt;
  }

  step(dt, timeSec, loadElapsed, railVelX, railAccelX, pinchState, spacing) {
    const isPinchedGarment = pinchState.active && pinchState.garment === this;
    let rawDx = (this.anchorX - this.prevAnchorX) / this.scale;
    const rawDz = (this.anchorZ - this.prevAnchorZ) / this.scale;
    this.prevAnchorX = this.anchorX;
    this.prevAnchorZ = this.anchorZ;

    if (Math.abs(rawDx) > spacing * 1.4) {
      rawDx = 0;
      this.resetRestPose();
    }

    this.group.position.set(this.anchorX, RAIL_Y, this.anchorZ);
    this.group.scale.setScalar(this.scale);
    const lum = 0.68 + this.focus * 0.40;
    this.material.color.setRGB(lum, lum * 0.996, lum);
    this.backMaterial.color.setRGB(lum * 0.96, lum * 0.95, lum * 0.97);

    if (!this.textureReady) return;
    if (this.fadeAlpha < 1) {
      this.fadeAlpha = Math.min(1, this.fadeAlpha + dt * 3.0);
      this.material.opacity = this.fadeAlpha;
      this.backMaterial.opacity = this.fadeAlpha;
    }

    // Opening wind gust (1.75s) -> decays smoothly to 0 so garments rest still!
    const gustDelay = Math.max(0, (this.anchorX + 3.2) * 0.09);
    const gustT = loadElapsed - gustDelay;
    let windForce = 0;
    if (gustT > 0 && gustT < 1.75) {
      const env = Math.sin((gustT / 1.75) * Math.PI);
      windForce = env * env * 13.5;
    }

    if (windForce > 0.02 || isPinchedGarment || Math.abs(railVelX) > 0.015 || Math.abs(rawDx) > 0.0005) {
      this.wake();
    }

    if (!this.awake) return;

    const p = this.profile;
    const dt2 = dt * dt;

    const restoring = -p.swayStiff * this.hangerAngle - p.swayDamp * this.hangerAngVel;
    const clampedAccel = Math.max(-14, Math.min(14, railAccelX));
    const clampedVel = Math.max(-4.5, Math.min(4.5, railVelX));
    const drive = (-clampedAccel * 0.05 - clampedVel * 0.58 + windForce * 0.085) * p.dragAir;
    this.hangerAngVel += (restoring + drive) * dt;
    this.hangerAngle += this.hangerAngVel * dt;
    this.hangerAngle = Math.max(-0.15, Math.min(0.15, this.hangerAngle));

    const cosA = Math.cos(this.hangerAngle);
    const sinA = Math.sin(this.hangerAngle);

    const dxAnchor = Math.max(-0.07, Math.min(0.07, rawDx));
    const dzAnchor = Math.max(-0.035, Math.min(0.035, rawDz));

    let maxEnergy = Math.abs(this.hangerAngle) + Math.abs(this.hangerAngVel) * 0.1 + windForce;

    for (let i = 0; i < this.count; i++) {
      const pin = this.pinWeight[i];
      const rx = this.restX[i];
      const ry = this.restY[i];
      const pinnedX = rx * cosA - ry * sinA;
      const pinnedY = rx * sinA + ry * cosA;

      if (pin >= 0.999) {
        this.posX[i] = pinnedX;
        this.posY[i] = pinnedY;
        this.posZ[i] = 0;
        this.oldX[i] = pinnedX;
        this.oldY[i] = pinnedY;
        this.oldZ[i] = 0;
        continue;
      }

      const lagFactor = 0.22 * (1 - pin) * p.dragAir;
      this.posX[i] -= dxAnchor * lagFactor;
      this.oldX[i] -= dxAnchor * lagFactor * 0.84;
      this.posZ[i] -= dzAnchor * lagFactor * 0.45;
      this.oldZ[i] -= dzAnchor * lagFactor * 0.36;

      const vx = Math.max(-0.09, Math.min(0.09, (this.posX[i] - this.oldX[i]) * p.damping));
      const vy = Math.max(-0.09, Math.min(0.09, (this.posY[i] - this.oldY[i]) * p.damping));
      const vz = Math.max(-0.075, Math.min(0.075, (this.posZ[i] - this.oldZ[i]) * p.damping));

      this.oldX[i] = this.posX[i];
      this.oldY[i] = this.posY[i];
      this.oldZ[i] = this.posZ[i];

      const vDepth = Math.min(1, Math.abs(ry) / GARMENT_H);
      const gustX = windForce * (0.45 + 0.55 * vDepth) * p.dragAir;
      const gustZ = windForce * Math.sin(rx * 2.4 + ry * 2.2 - timeSec * 5.2) * 0.42 * vDepth * p.dragAir;

      const motionBillowZ =
        Math.abs(railVelX) > 0.08
          ? Math.sin(rx * 2.6 + ry * 1.8 + timeSec * 3.8) * Math.min(1.1, Math.abs(railVelX) * 0.28) * vDepth * p.dragAir
          : 0;

      const restPullX = (pinnedX - this.posX[i]) * (isPinchedGarment ? 0.65 : 3.8);
      const restPullY = (pinnedY - this.posY[i]) * (isPinchedGarment ? 0.15 : 2.1);
      const restPullZ = -this.posZ[i] * (isPinchedGarment ? 0.85 : 4.8);

      this.posX[i] += vx + (gustX + restPullX) * dt2;
      this.posY[i] += vy + (p.gravity * 0.22 + restPullY) * dt2;
      this.posZ[i] += vz + (gustZ + motionBillowZ + restPullZ) * dt2;

      if (pin > 0) {
        this.posX[i] += (pinnedX - this.posX[i]) * pin;
        this.posY[i] += (pinnedY - this.posY[i]) * pin;
        this.posZ[i] *= 1 - pin;
      }

      const disp = Math.abs(this.posX[i] - rx) + Math.abs(this.posY[i] - ry) + Math.abs(this.posZ[i]);
      const spd = Math.abs(vx) + Math.abs(vy) + Math.abs(vz);
      if (disp + spd * 8 > maxEnergy) maxEnergy = disp + spd * 8;
    }

    this.applyPinchStretch(pinchState, dt);

    const iterations = this.focus > 0.35 ? 6 : 4;
    for (let iter = 0; iter < iterations; iter++) {
      for (let k = 0; k < this.constraints.length; k++) {
        const c = this.constraints[k];
        const a = c.a;
        const b = c.b;
        const wa = 1 - this.pinWeight[a];
        const wb = 1 - this.pinWeight[b];
        const wSum = wa + wb;
        if (wSum <= 0.0001) continue;

        const dx = this.posX[b] - this.posX[a];
        const dy = this.posY[b] - this.posY[a];
        const dz = this.posZ[b] - this.posZ[a];
        const dist = Math.hypot(dx, dy, dz) || 0.0001;

        let stiff = p.stretchStiff;
        if (c.kind === 'shear') stiff = p.shearStiff;
        else if (c.kind === 'bend') stiff = p.bendStiff;
        if (isPinchedGarment && c.kind === 'struct') stiff *= 0.9;

        const diff = ((dist - c.restLen) / dist) * stiff;
        const ox = dx * diff;
        const oy = dy * diff;
        const oz = dz * diff;

        const fa = wa / wSum;
        const fb = wb / wSum;

        this.posX[a] += ox * fa;
        this.posY[a] += oy * fa;
        this.posZ[a] += oz * fa;
        this.posX[b] -= ox * fb;
        this.posY[b] -= oy * fb;
        this.posZ[b] -= oz * fb;
      }

      const minLocalZ = (WALL_Z + 0.14 - this.anchorZ) / this.scale;
      for (let i = 0; i < this.count; i++) {
        if (this.posZ[i] < minLocalZ) this.posZ[i] = minLocalZ;
      }
    }

    if (windForce === 0 && !isPinchedGarment && Math.abs(railVelX) < 0.01 && maxEnergy < 0.005) {
      this.settleTimer += dt;
      if (this.settleTimer > 0.25) {
        this.resetRestPose();
        return;
      }
    } else {
      this.settleTimer = 0;
    }

    const posAttr = this.geometry.attributes.position;
    const arr = posAttr.array;
    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      arr[i3] = this.posX[i];
      arr[i3 + 1] = this.posY[i];
      arr[i3 + 2] = this.posZ[i];
    }
    posAttr.needsUpdate = true;
    this.geometry.computeVertexNormals();
    this.geometry.computeBoundingSphere();
  }
}

// ============================================================================
// Application State (Supports ?piece=<id> URL param from shop.html)
// ============================================================================
const urlParams = new URLSearchParams(window.location.search);
const requestedPiece = urlParams.get('piece');
const requestedIdx = requestedPiece ? KURTHAS.findIndex((k) => k.id === requestedPiece) : -1;
const initialIndex = requestedIdx !== -1 ? requestedIdx : 1; // Default: Amethyst Zari Silk

let garments = [];
let activeIndex = initialIndex;
let heroInView = true;
let loadStartTime = performance.now();
let heroLoaderDismissed = false;
const loadedTextureIndices = new Set();

function dismissHeroLoader() {
  if (heroLoaderDismissed) return;
  heroLoaderDismissed = true;
  loadStartTime = performance.now(); // Start the opening wind gust right as the garments fade in!
  if (heroStageLoader) heroStageLoader.classList.add('is-loaded');
}

function onGarmentTextureLoaded(idx) {
  loadedTextureIndices.add(idx);
  const n = KURTHAS.length;
  const centerReady = loadedTextureIndices.has(activeIndex);
  const leftReady = loadedTextureIndices.has(wrapIndex(activeIndex - 1, n));
  const rightReady = loadedTextureIndices.has(wrapIndex(activeIndex + 1, n));
  if (centerReady && (leftReady || rightReady || loadedTextureIndices.size >= 2)) {
    dismissHeroLoader();
  }
}

// Safety fallback so loader never lingers if a slow network delays a side image
setTimeout(dismissHeroLoader, 3500);

const catalogState = {
  category: 'All',
  weight: 'all',
  search: '',
  sort: 'featured',
  page: 1,
  perPage: 4,
};

const rail = {
  pos: initialIndex,
  vel: 0,
  prevVel: 0,
  target: initialIndex,
  isCoasting: false,
  spacing: 2.08,
  isDragging: false,
  dragStartX: 0,
  dragStartPos: 0,
  dragMoved: false,
  lastPointerX: 0,
  lastPointerTime: 0,
  clickedNeighbor: -1,
};

const pinch = {
  active: false,
  isTouch: false,
  pointerId: null,
  garment: null,
  restLocalX: 0,
  restLocalY: 0,
  grabPlane: new THREE.Plane(),
  worldTarget: new THREE.Vector3(),
};

const loupe = {
  pinned: false,
  shiftHeld: false,
  zoom: 3.4,
  pointerX: 0,
  pointerY: 0,
  insideCanvas: false,
};

const spin360 = {
  active: false,
  angle: 0,        // radians
  targetAngle: 0,  // radians
  vel: 0,          // rad/s
  autoSpin: true,
  isDragging: false,
  dragStartX: 0,
  dragStartAngle: 0,
  lastPointerX: 0,
  lastPointerTime: 0,
};

const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let lastHoverX = null;
let lastHoverY = null;
let lastHoverTime = 0;

function stepRail(delta) {
  rail.target = Math.round(rail.target) + delta;
  rail.isDragging = false;
  rail.isCoasting = false;
}

function goToIndex(targetIdx) {
  const n = KURTHAS.length;
  const normalizedTarget = wrapIndex(targetIdx, n);
  const delta = shortestSignedOffset(normalizedTarget, rail.pos, n);
  rail.target = Math.round(rail.pos + delta);
  rail.isDragging = false;
  rail.isCoasting = false;
}

// ============================================================================
// Build Infinite Rack & Swatches
// ============================================================================
function buildRack() {
  swatchContainer.innerHTML = '';

  KURTHAS.forEach((item, idx) => {
    const g = new ClothGarment(item, idx);
    garments.push(g);

    const sw = document.createElement('button');
    sw.className = 'swatch';
    sw.style.background = item.color;
    sw.title = item.name;
    sw.setAttribute('aria-label', `Select ${item.name}`);
    sw.addEventListener('click', () => goToIndex(idx));
    swatchContainer.appendChild(sw);
  });

  resizeHeroCanvas();
  syncActiveUI(activeIndex, true);

  const n = KURTHAS.length;
  garments.forEach((g, i) => {
    const offset = shortestSignedOffset(i, rail.pos, n);
    const absOff = Math.abs(offset);
    const f = Math.max(0, 1 - absOff / 1.05);
    const smoothFocus = f * f * (3 - 2 * f);
    const partGap = Math.sign(offset) * Math.min(1, absOff) * 0.62;
    g.anchorX = offset * rail.spacing + partGap;
    g.anchorZ = -0.28 + smoothFocus * 0.40;
    g.prevAnchorX = g.anchorX;
    g.prevAnchorZ = g.anchorZ;
    g.scale = 0.76 + smoothFocus * 0.38;
    g.focus = smoothFocus;
    g.group.position.set(g.anchorX, RAIL_Y, g.anchorZ);
    g.group.scale.setScalar(g.scale);
  });

  renderCatalog();
}

function syncActiveUI(idx, force = false) {
  const safeIdx = wrapIndex(idx, KURTHAS.length);
  if (!force && safeIdx === activeIndex) return;
  activeIndex = safeIdx;
  const item = KURTHAS[activeIndex];
  if (!item) return;

  sheetFabric.textContent = item.fabric;
  sheetTitle.textContent = item.name;
  sheetPrice.textContent = item.price;

  const pieceMeta = sheetTitle.closest('.hero-piece-meta');
  if (pieceMeta && !force) {
    pieceMeta.classList.remove('meta-swap');
    void pieceMeta.offsetWidth;
    pieceMeta.classList.add('meta-swap');
  }

  // Live color-reactive Couture Jharokha Alcove highlight!
  if (coutureArch) {
    coutureArch.style.setProperty('--active-swatch', item.color);
    coutureArch.querySelectorAll('.arch-live-jewel, .arch-live-bar').forEach((el) => {
      el.style.fill = item.color;
    });
  }
  const numStr = String(activeIndex + 1).padStart(2, '0');
  const totStr = String(KURTHAS.length).padStart(2, '0');
  if (archEditionSpine) {
    archEditionSpine.textContent = `№ ${numStr} · FEATURED`;
  }
  if (archPlinthPlaque) {
    archPlinthPlaque.textContent = `ATELIER EDIT · ${numStr} / ${totStr}`;
    if (!force) {
      archPlinthPlaque.classList.remove('plaque-swap');
      void archPlinthPlaque.offsetWidth;
      archPlinthPlaque.classList.add('plaque-swap');
    }
  }

  swatchContainer.querySelectorAll('.swatch').forEach((s, i) => {
    s.classList.toggle('active', i === activeIndex);
  });
}

// ============================================================================
// Homepage Catalog Filtration, Sorting & Pagination
// ============================================================================
function getFilteredKurthas() {
  const q = catalogState.search.trim().toLowerCase();
  let list = KURTHAS.filter((item) => {
    if (catalogState.category !== 'All' && item.category !== catalogState.category) return false;
    if (catalogState.weight !== 'all' && item.weight !== catalogState.weight) return false;
    if (q) {
      const hay = `${item.name} ${item.fabric} ${item.craft} ${item.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (catalogState.sort === 'price-asc') list = [...list].sort((a, b) => a.priceNum - b.priceNum);
  else if (catalogState.sort === 'price-desc') list = [...list].sort((a, b) => b.priceNum - a.priceNum);
  else if (catalogState.sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderCatalog() {
  const filtered = getFilteredKurthas();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / catalogState.perPage));
  if (catalogState.page > totalPages) catalogState.page = totalPages;

  const startIdx = (catalogState.page - 1) * catalogState.perPage;
  const pageItems = filtered.slice(startIdx, startIdx + catalogState.perPage);

  catalogFilterTabs.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.cat === catalogState.category);
  });

  const isFiltered =
    catalogState.category !== 'All' ||
    catalogState.weight !== 'all' ||
    catalogState.search.trim() !== '' ||
    catalogState.sort !== 'featured';
  resetFiltersBtn.hidden = !isFiltered;

  if (total === 0) {
    resultsCountLabel.textContent = '0 pieces';
    catalogGrid.innerHTML = '';
    catalogEmpty.hidden = false;
    paginationBar.innerHTML = '';
    return;
  }

  catalogEmpty.hidden = true;
  resultsCountLabel.textContent = `Showing ${startIdx + 1}–${Math.min(total, startIdx + pageItems.length)} of ${total}`;

  catalogGrid.innerHTML = '';
  pageItems.forEach((item) => {
    const card = createProductCard(item, {
      onRailClick: (trueIndex) => {
        goToIndex(trueIndex);
        heroSection.scrollIntoView({ behavior: 'smooth' });
      },
      onWishChange: () => renderCatalog(),
    });
    catalogGrid.appendChild(card);
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  paginationBar.innerHTML = '';
  if (totalPages <= 1) return;

  const prev = document.createElement('button');
  prev.className = 'page-btn';
  prev.textContent = '‹ Prev';
  prev.disabled = catalogState.page === 1;
  prev.addEventListener('click', () => {
    catalogState.page -= 1;
    renderCatalog();
    document.getElementById('arrivals').scrollIntoView({ behavior: 'smooth' });
  });
  paginationBar.appendChild(prev);

  for (let p = 1; p <= totalPages; p++) {
    const btn = document.createElement('button');
    btn.className = `page-btn ${p === catalogState.page ? 'active' : ''}`;
    btn.textContent = String(p);
    btn.addEventListener('click', () => {
      catalogState.page = p;
      renderCatalog();
      document.getElementById('arrivals').scrollIntoView({ behavior: 'smooth' });
    });
    paginationBar.appendChild(btn);
  }

  const next = document.createElement('button');
  next.className = 'page-btn';
  next.textContent = 'Next ›';
  next.disabled = catalogState.page === totalPages;
  next.addEventListener('click', () => {
    catalogState.page += 1;
    renderCatalog();
    document.getElementById('arrivals').scrollIntoView({ behavior: 'smooth' });
  });
  paginationBar.appendChild(next);
}

function resetAllFilters() {
  catalogState.category = 'All';
  catalogState.weight = 'all';
  catalogState.search = '';
  catalogState.sort = 'featured';
  catalogState.page = 1;
  catalogSearchInput.value = '';
  weightFilterSelect.value = 'all';
  sortSelect.value = 'featured';
  renderCatalog();
}

catalogFilterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  catalogState.category = btn.dataset.cat;
  catalogState.page = 1;
  renderCatalog();
});
catalogSearchInput.addEventListener('input', () => {
  catalogState.search = catalogSearchInput.value;
  catalogState.page = 1;
  renderCatalog();
});
weightFilterSelect.addEventListener('change', () => {
  catalogState.weight = weightFilterSelect.value;
  catalogState.page = 1;
  renderCatalog();
});
sortSelect.addEventListener('change', () => {
  catalogState.sort = sortSelect.value;
  catalogState.page = 1;
  renderCatalog();
});
resetFiltersBtn.addEventListener('click', resetAllFilters);
emptyResetBtn.addEventListener('click', resetAllFilters);

// ============================================================================
// Responsive Camera (Measures webglStage so 3D Cloth NEVER overlaps Header/Strip!)
// ============================================================================
function resizeHeroCanvas() {
  const rect = webglStage.getBoundingClientRect();
  const w = Math.max(300, rect.width);
  const h = Math.max(340, rect.height);
  camera.aspect = w / h;

  if (w < 680) {
    camera.fov = 38;
    camera.position.set(0, -0.08, 7.6);
    camera.lookAt(0, -0.14, 0);
    rail.spacing = 1.9;
  } else if (w < 1100) {
    camera.fov = 34;
    camera.position.set(0, -0.06, 7.4);
    camera.lookAt(0, -0.14, 0);
    rail.spacing = 1.95;
  } else {
    camera.fov = 32;
    camera.position.set(0, -0.06, 7.45);
    camera.lookAt(0, -0.14, 0);
    rail.spacing = 2.08;
  }

  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function setNDCFromEvent(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function raycastGarments(clientX, clientY, onlyActive = false) {
  setNDCFromEvent(clientX, clientY);
  raycaster.setFromCamera(ndc, camera);

  const targets = onlyActive
    ? garments[activeIndex] ? [garments[activeIndex].mesh] : []
    : garments.map((g) => g.mesh);

  const hits = raycaster.intersectObjects(targets, false);
  for (const hit of hits) {
    const garment = hit.object.userData.garment;
    if (!garment || !hit.uv) continue;
    if (garment.isOpaqueAtUV(hit.uv.x, hit.uv.y)) return { hit, garment };
  }
  return null;
}

// Prevent iOS Safari / Android Chrome from hijacking cloth stretch, rail drag, or loupe pan as scroll
webglStage.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length === 1) e.preventDefault();
  },
  { passive: false }
);
webglStage.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length === 1 && (pinch.active || rail.isDragging || spin360.isDragging || isLoupeActive())) e.preventDefault();
  },
  { passive: false }
);

webglStage.addEventListener('pointerdown', (e) => {
  if (isLoupeActive()) {
    loupe.pointerX = e.clientX;
    loupe.pointerY = e.clientY;
    loupe.insideCanvas = true;
    updateLoupeFromPointer(e.clientX, e.clientY);
    try { webglStage.setPointerCapture(e.pointerId); } catch {}
    return;
  }
  if (e.pointerType === 'mouse' && e.button !== 0) return;

  if (spin360.active) {
    spin360.isDragging = true;
    spin360.autoSpin = false;
    updateSpinUI();
    spin360.dragStartX = e.clientX;
    spin360.dragStartAngle = spin360.angle;
    spin360.lastPointerX = e.clientX;
    spin360.lastPointerTime = performance.now();
    spin360.vel = 0;
    webglStage.classList.add('cursor-rail-drag');
    try { webglStage.setPointerCapture(e.pointerId); } catch {}
    return;
  }

  const isTouch = e.pointerType === 'touch';
  const res = raycastGarments(e.clientX, e.clientY, false);

  if (res && res.garment.index === activeIndex && res.hit.uv.y < 0.86) {
    pinch.active = true;
    pinch.isTouch = isTouch;
    pinch.pointerId = e.pointerId;
    pinch.garment = res.garment;
    pinch.restLocalX = (res.hit.uv.x - 0.5) * GARMENT_W;
    pinch.restLocalY = (res.hit.uv.y - 1.0) * GARMENT_H + GARMENT_H * HOOK_PIVOT_FROM_TOP;

    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    const planePoint = res.hit.point.clone();
    planePoint.z += 0.30;
    pinch.grabPlane.setFromNormalAndCoplanarPoint(camDir.negate(), planePoint);
    pinch.worldTarget.copy(planePoint);

    res.garment.wake();
    webglStage.classList.add('cursor-pinching');
    try { webglStage.setPointerCapture(e.pointerId); } catch {}

    pinchRing.style.left = `${e.clientX}px`;
    pinchRing.style.top = `${e.clientY}px`;
    pinchRing.classList.add('active');
    return;
  }

  rail.isDragging = true;
  rail.dragStartX = e.clientX;
  rail.dragStartPos = rail.pos;
  rail.dragMoved = false;
  rail.lastPointerX = e.clientX;
  rail.lastPointerTime = performance.now();
  rail.vel = 0;
  rail.clickedNeighbor = res ? res.garment.index : -1;

  webglStage.classList.add('cursor-rail-drag');
  try { webglStage.setPointerCapture(e.pointerId); } catch {}
});

webglStage.addEventListener('pointermove', (e) => {
  const now = performance.now();
  loupe.pointerX = e.clientX;
  loupe.pointerY = e.clientY;
  loupe.insideCanvas = true;

  if (isLoupeActive()) {
    updateLoupeFromPointer(e.clientX, e.clientY);
    return;
  }

  if (spin360.active && spin360.isDragging) {
    const dx = e.clientX - spin360.dragStartX;
    const radPerPx = window.innerWidth < 768 ? 0.016 : 0.011;
    spin360.angle = spin360.dragStartAngle + dx * radPerPx;
    spin360.targetAngle = spin360.angle;

    const dt = Math.max(0.008, (now - spin360.lastPointerTime) / 1000);
    const stepDx = e.clientX - spin360.lastPointerX;
    spin360.vel = spin360.vel * 0.5 + ((stepDx * radPerPx) / dt) * 0.5;
    spin360.lastPointerX = e.clientX;
    spin360.lastPointerTime = now;
    if (garments[activeIndex]) garments[activeIndex].wake();
    return;
  }

  if (pinch.active) {
    if (pinch.pointerId !== null && e.pointerId !== pinch.pointerId) return;
    setNDCFromEvent(e.clientX, e.clientY);
    raycaster.setFromCamera(ndc, camera);
    raycaster.ray.intersectPlane(pinch.grabPlane, pinch.worldTarget);
    pinchRing.style.left = `${e.clientX}px`;
    pinchRing.style.top = `${e.clientY}px`;
    return;
  }

  if (rail.isDragging) {
    const dx = e.clientX - rail.dragStartX;
    if (Math.abs(dx) > 6) rail.dragMoved = true;

    const pxPerItem =
      window.innerWidth < 768
        ? Math.max(125, Math.min(210, window.innerWidth * 0.42))
        : Math.max(190, window.innerWidth * 0.19);
    const nextPos = rail.dragStartPos - dx / pxPerItem;

    const dt = Math.max(0.008, (now - rail.lastPointerTime) / 1000);
    const stepDx = e.clientX - rail.lastPointerX;
    const instantVel = -(stepDx / pxPerItem) / dt;

    rail.vel = rail.vel * 0.55 + instantVel * 0.45;
    rail.pos = nextPos;
    rail.lastPointerX = e.clientX;
    rail.lastPointerTime = now;
    return;
  }

  if (e.pointerType === 'touch') return;
  const res = raycastGarments(e.clientX, e.clientY, false);
  if (res && lastHoverX !== null) {
    const dt = Math.max(0.01, (now - lastHoverTime) / 1000);
    const vx = Math.max(-16, Math.min(16, ((e.clientX - lastHoverX) / dt) * 0.0045));
    const vy = Math.max(-10, Math.min(10, -((e.clientY - lastHoverY) / dt) * 0.0045));
    if (Math.hypot(vx, vy) > 0.28) {
      res.garment.applyBrushImpulse(res.hit.uv.x, res.hit.uv.y, vx, vy, 0.65);
    }
  }

  lastHoverX = e.clientX;
  lastHoverY = e.clientY;
  lastHoverTime = now;
});

function releasePointer(e) {
  if (spin360.isDragging) {
    spin360.isDragging = false;
    webglStage.classList.remove('cursor-rail-drag');
    spin360.vel = Math.max(-7.5, Math.min(7.5, spin360.vel));
    if (e) {
      try {
        if (webglStage.hasPointerCapture(e.pointerId)) webglStage.releasePointerCapture(e.pointerId);
      } catch {}
    }
    return;
  }

  if (pinch.active) {
    if (pinch.garment) pinch.garment.wake();
    pinch.active = false;
    pinch.pointerId = null;
    pinch.garment = null;
    webglStage.classList.remove('cursor-pinching');
    pinchRing.classList.remove('active');
    if (e) {
      try {
        if (webglStage.hasPointerCapture(e.pointerId)) webglStage.releasePointerCapture(e.pointerId);
      } catch {}
    }
    return;
  }

  if (!rail.isDragging) return;
  rail.isDragging = false;
  webglStage.classList.remove('cursor-rail-drag');
  if (e) {
    try {
      if (webglStage.hasPointerCapture(e.pointerId)) webglStage.releasePointerCapture(e.pointerId);
    } catch {}
  }

  if (!rail.dragMoved && rail.clickedNeighbor >= 0 && rail.clickedNeighbor !== activeIndex) {
    goToIndex(rail.clickedNeighbor);
    return;
  }

  rail.vel = Math.max(-8.0, Math.min(8.0, rail.vel));
  rail.isCoasting = Math.abs(rail.vel) > 1.3;
  rail.target = Math.round(rail.pos + rail.vel * 0.22);
}

webglStage.addEventListener('pointerup', releasePointer);
webglStage.addEventListener('pointercancel', releasePointer);
webglStage.addEventListener('pointerleave', () => {
  lastHoverX = null;
  loupe.insideCanvas = false;
  fabricLoupe.classList.remove('visible');
});

webglStage.addEventListener(
  'wheel',
  (e) => {
    if (isLoupeActive()) {
      e.preventDefault();
      setLoupeZoom(loupe.zoom + (e.deltaY < 0 ? 0.35 : -0.35));
      return;
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 6) {
      e.preventDefault();
      rail.vel += (e.deltaX / 155) * 1.3;
      rail.isCoasting = true;
      rail.target = Math.round(rail.pos + Math.sign(e.deltaX) * 0.6);
    }
  },
  { passive: false }
);

prevBtn.addEventListener('click', () => stepRail(-1));
nextBtn.addEventListener('click', () => stepRail(1));
btnQuickView.addEventListener('click', () => openQuickViewModal(activeIndex));

// ============================================================================
// UV-Exact Optical Magnifying Fabric Loupe
// ============================================================================
function isLoupeActive() {
  return loupe.pinned || loupe.shiftHeld;
}

function setLoupePinned(enabled) {
  if (enabled && spin360.active) setSpin360Active(false);
  loupe.pinned = enabled;
  updateLoupeUI();
}

// ============================================================================
// Interactive 360° Turntable View Controller (Drag-to-Spin + Auto-Spin + Snap)
// ============================================================================
function updateSpinUI() {
  const on = spin360.active;
  if (btnToggle360) {
    btnToggle360.classList.toggle('active', on);
    btnToggle360.setAttribute('aria-pressed', String(on));
  }
  if (spinBar) {
    spinBar.classList.toggle('visible', on);
    spinBar.setAttribute('aria-hidden', String(!on));
  }
  if (spinAutoBtn) {
    spinAutoBtn.classList.toggle('active', spin360.autoSpin);
    spinAutoBtn.textContent = spin360.autoSpin ? 'Pause' : 'Auto-Spin';
  }
}

function setSpin360Active(enabled) {
  if (enabled && isLoupeActive()) {
    loupe.pinned = false;
    loupe.shiftHeld = false;
    updateLoupeUI();
  }
  spin360.active = enabled;
  spin360.isDragging = false;
  spin360.vel = 0;
  if (enabled) {
    spin360.autoSpin = true;
    if (garments[activeIndex]) garments[activeIndex].wake();
  } else {
    spin360.autoSpin = false;
    // Smoothly return to nearest 0° front facing
    const turns = Math.round(spin360.angle / (Math.PI * 2));
    spin360.targetAngle = turns * Math.PI * 2;
  }
  updateSpinUI();
}

function snapSpinToDeg(deg) {
  if (!spin360.active) setSpin360Active(true);
  spin360.autoSpin = false;
  spin360.vel = 0;
  const twoPi = Math.PI * 2;
  const currentMod = ((spin360.angle % twoPi) + twoPi) % twoPi;
  const targetMod = (deg * Math.PI) / 180;
  let diff = targetMod - currentMod;
  if (diff > Math.PI) diff -= twoPi;
  if (diff < -Math.PI) diff += twoPi;
  spin360.targetAngle = spin360.angle + diff;
  updateSpinUI();
}

if (btnToggle360) btnToggle360.addEventListener('click', () => setSpin360Active(!spin360.active));
if (spinExitBtn) spinExitBtn.addEventListener('click', () => setSpin360Active(false));
if (spinAutoBtn) {
  spinAutoBtn.addEventListener('click', () => {
    spin360.autoSpin = !spin360.autoSpin;
    spin360.vel = 0;
    spin360.targetAngle = spin360.angle;
    updateSpinUI();
  });
}
document.querySelectorAll('.spin-snap-pill').forEach((btn) => {
  btn.addEventListener('click', () => snapSpinToDeg(Number(btn.dataset.deg)));
});

function setLoupeZoom(next) {
  loupe.zoom = Math.max(2.2, Math.min(5.0, next));
  document.querySelectorAll('.zoom-pill').forEach((p) => {
    p.classList.toggle('active', Math.abs(Number(p.dataset.zoom) - loupe.zoom) < 0.28);
  });
  if (isLoupeActive() && loupe.insideCanvas) updateLoupeFromPointer(loupe.pointerX, loupe.pointerY);
}

function updateLoupeUI() {
  const on = isLoupeActive();
  webglStage.classList.toggle('loupe-active', on);
  btnToggleLoupe.classList.toggle('active', on);
  btnToggleLoupe.setAttribute('aria-pressed', String(on));
  loupeBar.classList.toggle('visible', on);
  loupeBar.setAttribute('aria-hidden', String(!on));
  if (!on) fabricLoupe.classList.remove('visible');
  else if (loupe.insideCanvas) updateLoupeFromPointer(loupe.pointerX, loupe.pointerY);
}

function updateLoupeFromPointer(clientX, clientY) {
  const res = raycastGarments(clientX, clientY, true);
  if (!res) {
    fabricLoupe.classList.remove('visible');
    return;
  }

  const item = res.garment.item;
  const u = res.hit.uv.x;
  const v = 1 - res.hit.uv.y;

  const baseH = Math.min(webglStage.clientHeight * 0.92, 680);
  const baseW = baseH * (3 / 4);
  const lensSize = 224;
  const bgW = baseW * loupe.zoom;
  const bgH = baseH * loupe.zoom;
  const posX = -(u * bgW - lensSize / 2);
  const posY = -(v * bgH - lensSize / 2);

  fabricLoupe.style.left = `${clientX}px`;
  fabricLoupe.style.top = `${clientY}px`;
  loupeLens.style.backgroundImage = `url("${item.image}")`;
  loupeLens.style.backgroundSize = `${bgW.toFixed(1)}px ${bgH.toFixed(1)}px`;
  loupeLens.style.backgroundPosition = `${posX.toFixed(1)}px ${posY.toFixed(1)}px`;
  const shortFabric = item.fabric.split(' ').slice(-1)[0].toUpperCase();
  loupeReadout.textContent = `${loupe.zoom.toFixed(1)}× · ${shortFabric}`;
  fabricLoupe.classList.add('visible');
}

btnToggleLoupe.addEventListener('click', () => setLoupePinned(!loupe.pinned));
loupeExitBtn.addEventListener('click', () => {
  loupe.pinned = false;
  loupe.shiftHeld = false;
  updateLoupeUI();
});
document.querySelectorAll('.zoom-pill').forEach((pill) => {
  pill.addEventListener('click', () => setLoupeZoom(Number(pill.dataset.zoom)));
});

window.addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, textarea')) return;
  if (e.key === 'Shift' && !loupe.shiftHeld && heroInView) {
    loupe.shiftHeld = true;
    updateLoupeUI();
  } else if (e.key === 'ArrowRight' && heroInView) stepRail(1);
  else if (e.key === 'ArrowLeft' && heroInView) stepRail(-1);
  else if (e.key.toLowerCase() === 'l' && heroInView) setLoupePinned(!loupe.pinned);
  else if (e.key === 'Escape') {
    loupe.pinned = false;
    loupe.shiftHeld = false;
    updateLoupeUI();
    if (spin360.active) setSpin360Active(false);
    closeQuickViewModal();
    closeBagPanel();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.key === 'Shift' && loupe.shiftHeld) {
    loupe.shiftHeld = false;
    updateLoupeUI();
  }
});

// ============================================================================
// Section Wiring (4-Category Expanding Showcase, Occasions, Hero Observer)
// ============================================================================
if (catShowcase) {
  const panels = Array.from(catShowcase.querySelectorAll('.cat-panel'));
  const activatePanel = (target) => {
    panels.forEach((p) => p.classList.toggle('active', p === target));
  };

  panels.forEach((panel) => {
    panel.addEventListener('pointerenter', () => activatePanel(panel));
    panel.addEventListener('focus', () => activatePanel(panel));
    panel.addEventListener('click', () => {
      if (panel.dataset.jumpFilter) {
        catalogState.category = panel.dataset.jumpFilter;
        catalogState.weight = 'all';
        weightFilterSelect.value = 'all';
      } else if (panel.dataset.jumpWeight) {
        catalogState.category = 'All';
        catalogState.weight = panel.dataset.jumpWeight;
        weightFilterSelect.value = panel.dataset.jumpWeight;
      }
      catalogState.page = 1;
      renderCatalog();
      document.getElementById('arrivals').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

document.querySelectorAll('[data-jump-garment]').forEach((card) => {
  card.addEventListener('click', () => {
    const idx = KURTHAS.findIndex((k) => k.id === card.dataset.jumpGarment);
    if (idx !== -1) goToIndex(idx);
    heroSection.scrollIntoView({ behavior: 'smooth' });
  });
});

const heroObserver = new IntersectionObserver(
  (entries) => {
    heroInView = entries[0]?.isIntersecting ?? true;
    if (!heroInView && isLoupeActive()) fabricLoupe.classList.remove('visible');
  },
  { threshold: 0.05 }
);
heroObserver.observe(heroSection);

// ============================================================================
// Main 60fps Animation Loop
// ============================================================================
let lastFrame = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.025, Math.max(0.004, (now - lastFrame) / 1000));
  lastFrame = now;
  if (reelCtrl) reelCtrl.step(dt);
  if (!heroInView) return;

  const timeSec = now * 0.001;
  const loadElapsed = (now - loadStartTime) * 0.001;
  const n = KURTHAS.length;
  rail.prevVel = rail.vel;

  if (!rail.isDragging) {
    const dist = rail.target - rail.pos;
    if (rail.isCoasting && Math.abs(rail.vel) > 1.35) {
      rail.pos += rail.vel * dt;
      rail.vel *= Math.exp(-3.4 * dt);
      rail.target = Math.round(rail.pos + rail.vel * 0.16);
    } else {
      rail.isCoasting = false;
      const accel = dist * 72 - rail.vel * 15.2;
      rail.vel += accel * dt;
      rail.vel = Math.max(-7.0, Math.min(7.0, rail.vel));
      rail.pos += rail.vel * dt;
      if (Math.abs(dist) < 0.0012 && Math.abs(rail.vel) < 0.004) {
        rail.pos = rail.target;
        rail.vel = 0;
      }
    }
  }

  const railAccelX = (rail.vel - rail.prevVel) / dt;
  const wrappedNearest = wrapIndex(Math.round(rail.pos), n);
  if (wrappedNearest !== activeIndex) syncActiveUI(wrappedNearest);

  // 360° Turntable rotation physics
  if (spin360.active) {
    if (!spin360.isDragging) {
      if (spin360.autoSpin) {
        spin360.angle += dt * 0.68; // Silky ~39°/sec boutique turntable spin
        spin360.targetAngle = spin360.angle;
      } else if (Math.abs(spin360.vel) > 0.04) {
        spin360.angle += spin360.vel * dt;
        spin360.vel *= Math.exp(-3.8 * dt);
        spin360.targetAngle = spin360.angle;
      } else {
        spin360.vel = 0;
        spin360.angle += (spin360.targetAngle - spin360.angle) * Math.min(1, dt * 8.5);
      }
    }
    const deg = (((spin360.angle * 180) / Math.PI) % 360 + 360) % 360;
    const face = deg < 45 || deg >= 315 ? 'FRONT' : deg < 135 ? 'SIDE' : deg < 225 ? 'BACK' : 'SIDE';
    if (spinDegReadout) spinDegReadout.textContent = `${Math.round(deg)}° · ${face}`;
    document.querySelectorAll('.spin-snap-pill').forEach((btn) => {
      const targetD = Number(btn.dataset.deg);
      const dist = Math.min(Math.abs(deg - targetD), 360 - Math.abs(deg - targetD));
      btn.classList.toggle('active', !spin360.autoSpin && dist < 24);
    });
  } else {
    spin360.angle += (spin360.targetAngle - spin360.angle) * Math.min(1, dt * 9.5);
  }

  garments.forEach((g, i) => {
    const offset = shortestSignedOffset(i, rail.pos, n);
    const absOff = Math.abs(offset);
    const f = Math.max(0, 1 - absOff / 1.05);
    const smoothFocus = f * f * (3 - 2 * f);

    // In 360° mode, gently part neighbor garments wider so the spinning centerpiece shines!
    const extraSpread = spin360.active ? Math.sign(offset) * Math.min(1, absOff) * 0.72 : 0;
    const partGap = Math.sign(offset) * Math.min(1, absOff) * 0.62 + extraSpread;
    g.anchorX = offset * rail.spacing + partGap;
    g.anchorZ = -0.28 + smoothFocus * (spin360.active ? 0.52 : 0.40);
    g.scale = 0.76 + smoothFocus * (spin360.active ? 0.41 : 0.38);
    g.focus = smoothFocus;

    // Spin only the active centerpiece garment; smoothly reset non-active garments to 0°
    if (i === activeIndex) {
      g.group.rotation.y = spin360.angle;
    } else {
      g.group.rotation.y += (0 - g.group.rotation.y) * Math.min(1, dt * 8);
    }

    g.step(dt, timeSec, loadElapsed, rail.vel, railAccelX, pinch, rail.spacing);
  });

  if (isLoupeActive() && loupe.insideCanvas) {
    updateLoupeFromPointer(loupe.pointerX, loupe.pointerY);
  }

  renderer.render(scene, camera);
}

new ResizeObserver(resizeHeroCanvas).observe(webglStage);

buildRack();
requestAnimationFrame(animate);
