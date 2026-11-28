/**
 * Xiaomi Smart AI Mirror - Real-Time WebGL 3D Carousel Engine
 * Refined radial wing spread, low-angle worm's-eye perspective,
 * clear back-to-back chassis visibility on left & right wings,
 * and smooth interactive 3D rotation.
 */

(function () {
  'use strict';

  let scene, camera, renderer, carouselGroup;
  let isDragging = false;
  let startX = 0;
  let targetRotationY = 0;

  // Material specifications for the 3 distinct metallic editions
  const EDITION_MATERIALS = [
    {
      id: 0,
      name: "Glacial Silver",
      metalColor: 0xEEF2F6,
      metalness: 0.98,
      roughness: 0.12,
      emissive: 0x111620
    },
    {
      id: 1,
      name: "Luxury Rose Gold",
      metalColor: 0xE69D8F,
      metalness: 0.94,
      roughness: 0.18,
      emissive: 0x2A1512
    },
    {
      id: 2,
      name: "Obsidian Titanium",
      metalColor: 0x252529,
      metalness: 0.92,
      roughness: 0.22,
      emissive: 0x08080A
    }
  ];

  function createRoundedRectShape(width, height, radius) {
    const shape = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;
    shape.moveTo(x, y + radius);
    shape.lineTo(x, y + height - radius);
    shape.quadraticCurveTo(x, y + height, x + radius, y + height);
    shape.lineTo(x + width - radius, y + height);
    shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
    shape.lineTo(x + width, y + radius);
    shape.quadraticCurveTo(x + width, y, x + width - radius, y);
    shape.lineTo(x + radius, y);
    shape.quadraticCurveTo(x, y, x, y + radius);
    return shape;
  }

  function createMirrorUnit(editionConfig) {
    const mirrorGroup = new THREE.Group();

    // Mirror dimensions: Wide, substantial vanity mirror
    const mirrorWidth = 2.85;
    const mirrorHeight = 2.20;
    const cornerRadius = 0.40;

    // 1. High-Gloss Specular Metallic Material
    const metalMat = new THREE.MeshStandardMaterial({
      color: editionConfig.metalColor,
      metalness: editionConfig.metalness,
      roughness: editionConfig.roughness,
      emissive: editionConfig.emissive,
      emissiveIntensity: 0.15
    });

    // 2. Beveled Metallic Outer Frame
    const frameShape = createRoundedRectShape(mirrorWidth, mirrorHeight, cornerRadius);
    const extrudeSettings = {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05
    };
    const frameGeo = new THREE.ExtrudeGeometry(frameShape, extrudeSettings);
    frameGeo.center();
    const frameMesh = new THREE.Mesh(frameGeo, metalMat);
    mirrorGroup.add(frameMesh);

    // 3. Sleek Unibody Back Casing (Prominent when mirror faces backward)
    const backShape = createRoundedRectShape(mirrorWidth * 0.98, mirrorHeight * 0.98, cornerRadius * 0.96);
    const backExtrudeSettings = {
      depth: 0.12,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06
    };
    const backGeo = new THREE.ExtrudeGeometry(backShape, backExtrudeSettings);
    backGeo.center();
    const backMesh = new THREE.Mesh(backGeo, metalMat);
    backMesh.position.z = -0.11;
    mirrorGroup.add(backMesh);

    // Subtle rear circular branding badge
    const badgeGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.02, 32);
    const badgeMat = new THREE.MeshStandardMaterial({
      color: editionConfig.metalColor,
      metalness: 1.0,
      roughness: 0.08
    });
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.rotation.x = Math.PI / 2;
    badgeMesh.position.set(0, 0, -0.23);
    mirrorGroup.add(badgeMesh);

    // 4. Warm CRI 95+ LED Halo Light Strip
    const haloShape = createRoundedRectShape(mirrorWidth * 0.95, mirrorHeight * 0.94, cornerRadius * 0.92);
    const haloHole = createRoundedRectShape(mirrorWidth * 0.88, mirrorHeight * 0.86, cornerRadius * 0.84);
    haloShape.holes.push(haloHole);

    const haloGeo = new THREE.ShapeGeometry(haloShape);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xFFF3DB,
      toneMapped: false
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.z = 0.125;
    mirrorGroup.add(haloMesh);

    // 5. Dark Reflective Glass Screen
    const glassShape = createRoundedRectShape(mirrorWidth * 0.88, mirrorHeight * 0.86, cornerRadius * 0.84);
    const glassGeo = new THREE.ShapeGeometry(glassShape);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0A0A0F,
      metalness: 0.92,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 0.98
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.z = 0.128;
    mirrorGroup.add(glassMesh);

    // 6. Sculpted Tabletop Stem & Pedestal Base
    const stemGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.82, 32);
    const stemMesh = new THREE.Mesh(stemGeo, metalMat);
    stemMesh.position.set(0, -(mirrorHeight / 2 + 0.32), -0.02);
    mirrorGroup.add(stemMesh);

    // Flared tabletop base disk
    const baseGeo = new THREE.CylinderGeometry(0.12, 0.74, 0.10, 48);
    const baseMesh = new THREE.Mesh(baseGeo, metalMat);
    baseMesh.position.set(0, -(mirrorHeight / 2 + 0.72), -0.02);
    mirrorGroup.add(baseMesh);

    return mirrorGroup;
  }

  function createSoftShadowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(256, 256, 30, 256, 256, 240);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0.38)');
    gradient.addColorStop(0.35, 'rgba(0, 0, 0, 0.18)');
    gradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.05)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    return new THREE.CanvasTexture(canvas);
  }

  function createStudioEnvironment(renderer) {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.4, '#F4F5F7');
    grad.addColorStop(0.7, '#DCE1E8');
    grad.addColorStop(1, '#FFFFFF');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(80, 20, 120, 60);
    ctx.fillRect(310, 20, 120, 60);

    const texture = new THREE.CanvasTexture(canvas);
    const envMap = pmremGenerator.fromEquirectangular(texture).texture;
    pmremGenerator.dispose();
    return envMap;
  }

  function initThreeStage() {
    const container = document.getElementById('hero-3d-stage');
    if (!container) return;

    if (typeof THREE === 'undefined') {
      setTimeout(initThreeStage, 100);
      return;
    }

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 424;

    // 1. Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xFFFFFF); // Seamless pure white

    // 2. Camera: Extreme low-angle worm's-eye perspective looking steeply UP from tabletop level
    camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, -0.62, 5.75);
    camera.lookAt(0, 0.35, 0);

    // 3. Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.id = 'three-canvas';

    const envMap = createStudioEnvironment(renderer);
    scene.environment = envMap;

    const wrapper = container.querySelector('.stage-render-wrapper');
    if (wrapper) {
      const fallbackImg = document.getElementById('stage-bg-image');
      if (fallbackImg) fallbackImg.style.display = 'none';
      const oldCanvas = wrapper.querySelector('#three-canvas');
      if (oldCanvas) oldCanvas.remove();
      wrapper.appendChild(renderer.domElement);
    }

    // 4. Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.35);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xFDFBF7, 0.85);
    fillLight.position.set(-3, 3, 3);
    scene.add(fillLight);

    const groundBounce = new THREE.DirectionalLight(0xFFFFFF, 0.65);
    groundBounce.position.set(0, -3, 2);
    scene.add(groundBounce);

    // 5. Carousel Group (Triangular Back-to-Back Turntable)
    carouselGroup = new THREE.Group();
    carouselGroup.position.set(0, 0.42, 0);
    scene.add(carouselGroup);

    // Soft Tabletop Contact Shadow
    const shadowGeo = new THREE.PlaneGeometry(7.5, 7.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: createSoftShadowTexture(),
      transparent: true,
      depthWrite: false
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.40;
    scene.add(shadowMesh);

    // Radial spread so the left & right mirrors spread outward gracefully
    // and show their metallic backs angled away (as in user sketch)
    const radialOffset = 1.82;

    EDITION_MATERIALS.forEach((config, i) => {
      const angle = (i * 2 * Math.PI) / 3;
      const unit = createMirrorUnit(config);

      unit.position.set(
        Math.sin(angle) * radialOffset,
        0,
        Math.cos(angle) * radialOffset
      );
      unit.rotation.y = angle; // Faces outward, backs meet in center

      carouselGroup.add(unit);
    });

    // 6. Interactive Drag / Swipe
    const dom = renderer.domElement;
    dom.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      startX = e.clientX;
      carouselGroup.rotation.y += deltaX * 0.006;
      targetRotationY = carouselGroup.rotation.y;
      syncActiveColorFromRotation();
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      snapToNearestEdition();
    });

    dom.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - startX;
      startX = e.touches[0].clientX;
      carouselGroup.rotation.y += deltaX * 0.007;
      targetRotationY = carouselGroup.rotation.y;
      syncActiveColorFromRotation();
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      snapToNearestEdition();
    });

    window.addEventListener('resize', onWindowResize);
    animate();
  }

  function onWindowResize() {
    const container = document.getElementById('hero-3d-stage');
    if (!container || !renderer || !camera) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function snapToNearestEdition() {
    const step = (2 * Math.PI) / 3;
    let norm = -carouselGroup.rotation.y % (2 * Math.PI);
    if (norm < 0) norm += 2 * Math.PI;
    let closestIdx = Math.round(norm / step) % 3;
    window.rotateMirrorToEdition(closestIdx);
  }

  function syncActiveColorFromRotation() {
    const step = (2 * Math.PI) / 3;
    let norm = -carouselGroup.rotation.y % (2 * Math.PI);
    if (norm < 0) norm += 2 * Math.PI;
    let idx = Math.round(norm / step) % 3;
    if (window.onMirrorRotated) {
      window.onMirrorRotated(idx, false);
    }
  }

  window.rotateMirrorToEdition = function (editionIndex) {
    const step = (2 * Math.PI) / 3;
    const desired = -editionIndex * step;
    const current = carouselGroup.rotation.y;
    const diff = ((desired - current) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
    targetRotationY = current + diff;

    if (window.onMirrorRotated) {
      window.onMirrorRotated(editionIndex, true);
    }
  };

  function animate() {
    requestAnimationFrame(animate);

    if (carouselGroup && !isDragging) {
      carouselGroup.rotation.y += (targetRotationY - carouselGroup.rotation.y) * 0.14;
    }

    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeStage);
  } else {
    initThreeStage();
  }
})();
