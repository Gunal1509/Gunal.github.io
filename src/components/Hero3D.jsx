import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Hero3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Dimensions
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.8);

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true, 
      powerPreference: 'high-performance' 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Master 3D Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0x18181b, 1.2);
    scene.add(ambientLight);

    // Key Specular Light (Pure White)
    const keyLight = new THREE.DirectionalLight(0xffffff, 4.0);
    keyLight.position.set(6, 7, 5);
    scene.add(keyLight);

    // Accent Rim Light 1 (Icy Emerald)
    const rimEmerald = new THREE.PointLight(0x10b981, 5.5, 25);
    rimEmerald.position.set(-5, -3, 3);
    scene.add(rimEmerald);

    // Accent Rim Light 2 (Violet-Cyan Refraction)
    const rimViolet = new THREE.PointLight(0x818cf8, 4.8, 25);
    rimViolet.position.set(4, -4, -3);
    scene.add(rimViolet);

    // Top Fill Light (Subtle Sky Blue)
    const topLight = new THREE.PointLight(0x38bdf8, 3.2, 20);
    topLight.position.set(0, 5, -2);
    scene.add(topLight);

    // 1. Core Obsidian Torus Knot (Liquid Black Chrome with High Specularity)
    const knotGeometry = new THREE.TorusKnotGeometry(1.2, 0.36, 180, 32, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x070709,
      roughness: 0.15,
      metalness: 0.92,
      envMapIntensity: 1.0,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    masterGroup.add(knotMesh);

    // 2. Holographic Technical Wireframe Cage (Engineering CAD Lattice)
    const wireframeGeometry = new THREE.TorusKnotGeometry(1.215, 0.368, 90, 16, 2, 3);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x6ee7b7,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    masterGroup.add(wireframeMesh);

    // 3. Central Quantum Core (Pulsing Octahedron inside the knot voids)
    const coreGeometry = new THREE.OctahedronGeometry(0.72, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    masterGroup.add(coreMesh);

    // 4. Orbital Coordinate Rings (Technical Gyroscope Lines)
    const ring1Geometry = new THREE.TorusGeometry(2.35, 0.007, 16, 120);
    const ring1Material = new THREE.MeshBasicMaterial({
      color: 0x71717a,
      transparent: true,
      opacity: 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
    ring1.rotation.x = Math.PI / 3;
    masterGroup.add(ring1);

    const ring2Geometry = new THREE.TorusGeometry(2.55, 0.007, 16, 120);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    masterGroup.add(ring2);

    // 5. Orbiting Constellation of Data Particles
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i + 1] = radius * Math.sin(phi);
      particlePositions[i + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xe4e4e7,
      size: 0.038,
      transparent: true,
      opacity: 0.65,
    });
    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleField);

    // Interactive Drag & Momentum Physics State
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let autoRotateSpeed = 0.005;

    // Cursor indicator
    container.style.cursor = 'grab';

    const handlePointerDown = (clientX, clientY) => {
      isDragging = true;
      prevMouseX = clientX;
      prevMouseY = clientY;
      container.style.cursor = 'grabbing';
    };

    const handlePointerMove = (clientX, clientY) => {
      if (!isDragging) {
        // Ambient mouse tilt tracking when not dragging
        const rect = container.getBoundingClientRect();
        const normX = (clientX - rect.left) / rect.width - 0.5;
        const normY = (clientY - rect.top) / rect.height - 0.5;
        targetRotationY = normX * 0.45;
        targetRotationX = normY * 0.45;
        return;
      }

      const deltaX = clientX - prevMouseX;
      const deltaY = clientY - prevMouseY;
      prevMouseX = clientX;
      prevMouseY = clientY;

      velocityX = deltaX * 0.008;
      velocityY = deltaY * 0.008;

      masterGroup.rotation.y += velocityX;
      masterGroup.rotation.x += velocityY;
    };

    const handlePointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    // Mouse Event Listeners
    const onMouseDown = (e) => handlePointerDown(e.clientX, e.clientY);
    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();

    // Touch Event Listeners (Mobile Responsive)
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e) => {
      if (e.touches.length === 1) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handlePointerUp();

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Responsive Canvas Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Intersection Observer to suspend animation when out of viewport
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    // Render & Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Apply friction damping when not actively dragging
        if (!isDragging) {
          velocityX *= 0.94;
          velocityY *= 0.94;

          masterGroup.rotation.y += velocityX + autoRotateSpeed;
          masterGroup.rotation.x += velocityY;

          // Subtle ambient tilt toward mouse position
          masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y * 0.1) * 0.02;
          masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x * 0.1) * 0.02;
        }

        // Inner Core Breathing & Harmonic Rotation
        coreMesh.rotation.y -= 0.012;
        coreMesh.rotation.z += 0.008;
        const coreScale = 0.95 + Math.sin(elapsedTime * 2.5) * 0.08;
        coreMesh.scale.set(coreScale, coreScale, coreScale);

        // Gyroscopic Counter-Rotations
        ring1.rotation.z += 0.003;
        ring2.rotation.z -= 0.004;

        // Particle field subtle orbit
        particleField.rotation.y += 0.0008;
        particleField.rotation.x = Math.sin(elapsedTime * 0.3) * 0.06;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup Resources on Component Unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      knotGeometry.dispose();
      knotMaterial.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      ring1Geometry.dispose();
      ring1Material.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-3d-wrapper position-relative">
      {/* 3D Canvas Container */}
      <div 
        ref={mountRef} 
        className="hero-3d-canvas"
        style={{ width: '100%', height: '400px', minHeight: '360px', userSelect: 'none' }}
        aria-label="Interactive 3D Quantum Torus Knot with Physics Momentum - Click and Drag to Rotate"
      />

      {/* Modern Technical Badge */}
      <div 
        className="position-absolute bottom-0 start-50 translate-middle-x px-3 py-1 rounded-pill font-mono d-flex align-items-center gap-2 pointer-events-none"
        style={{ 
          background: 'rgba(9, 9, 11, 0.88)', 
          border: '1px solid rgba(255, 255, 255, 0.12)', 
          fontSize: '0.72rem', 
          color: '#d4d4d8',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
          zIndex: 2,
          whiteSpace: 'nowrap'
        }}
      >
        <span style={{ color: '#10b981', fontSize: '0.65rem' }}>●</span>
        <span>QUANTUM TORUS KNOT // INTERACTIVE DRAG &amp; SPIN</span>
      </div>
    </div>
  );
};
