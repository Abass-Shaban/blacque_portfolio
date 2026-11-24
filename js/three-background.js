/**
 * ====================================================================
 * ABASS SHABAN - THREE.JS CYBERTECH BACKGROUND WITH CUSTOM GLSL SHADERS
 * ====================================================================
 * Features advanced custom WebGL shaders:
 * 1. CyberGridShader: Procedural anti-aliased Tron highway with traveling laser waves & mouse ripple
 * 2. QuantumCoreShader: Holographic 3D sphere with vertex noise displacement, Fresnel glow & scanlines
 * 3. PhotonStreamShader: Procedural glowing data packet particle shader with distance attenuation
 * 4. Neural Network Plexus: Interconnected glowing purple/lavender node network
 * 5. Floating Wireframe Geometries: Toruses, octahedrons, and cyber cubes
 * ====================================================================
 */

class CyberBackground {
  constructor(containerId = "cyber-canvas-container") {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    // Detect mobile and reduced motion preference
    this.isMobile = window.innerWidth < 768;
    this.prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Performance parameters based on device
    this.particleCount = this.isMobile ? 45 : 105;
    this.maxConnectDistance = this.isMobile ? 12 : 16;
    this.dataStreamCount = this.isMobile ? 140 : 350;

    // Mouse tracking & parallax
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0, normalizedX: 0, normalizedY: 0 };
    this.windowHalfX = window.innerWidth / 2;
    this.windowHalfY = window.innerHeight / 2;

    // Animation & visibility state
    this.animationFrameId = null;
    this.isVisible = true;
    this.clock = null;

    // Initialize WebGL scene with safety fallback
    try {
      this.init();
      this.createShaderCyberGrid();
      this.createQuantumCoreShader();
      this.createPlexusNetwork();
      this.createFloatingGeometries();
      this.createShaderDataStream();
      this.bindEvents();
      this.setupIntersectionObserver();
      this.animate();
    } catch (error) {
      console.warn("CyberBackground: WebGL initialization failed or unsupported, applying CSS fallback.", error);
      if (this.container) {
        this.container.classList.add("webgl-fallback");
      }
    }
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x080510, 0.0016);

    // 2. Camera
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(55, aspect, 0.1, 1000);
    this.camera.position.set(0, 4, 38);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({
      powerPreference: "high-performance",
      antialias: !this.isMobile,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.setClearColor(0x080510, 0); // Transparent to blend seamlessly with body background

    // Append canvas
    this.renderer.domElement.id = "cyber-three-canvas";
    this.container.appendChild(this.renderer.domElement);

    // 4. Lighting & Clock (Balanced ambient tones)
    this.clock = new THREE.Clock();

    const ambientLight = new THREE.AmbientLight(0x4b0082, 0.9);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xe6e6fa, 0.6);
    dirLight.position.set(20, 40, 20);
    this.scene.add(dirLight);

    this.pointLight1 = new THREE.PointLight(0x9d4edd, 1.4, 70);
    this.pointLight1.position.set(-15, 10, 15);
    this.scene.add(this.pointLight1);

    this.pointLight2 = new THREE.PointLight(0x8a2be2, 1.2, 60);
    this.pointLight2.position.set(15, -10, 10);
    this.scene.add(this.pointLight2);
  }

  /**
   * ====================================================================
   * SHADER 1: CUSTOM GLSL PROCEDURAL CYBER GRID (Digital Highway)
   * ====================================================================
   * Custom vertex & fragment shader rendering procedural anti-aliased grid lines,
   * traveling laser pulse waves, and reactive mouse surface ripples.
   */
  createShaderCyberGrid() {
    // Floor Cyber Grid Plane
    const gridGeo = new THREE.PlaneGeometry(160, 160, 48, 48);
    gridGeo.rotateX(-Math.PI / 2);
    gridGeo.translate(0, -18, 0);

    const gridVertexShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Interactive mouse ripple displacement across the cyber floor
        float distToMouse = length(pos.xz - vec2(uMouse.x * 35.0, -uMouse.y * 35.0));
        float mouseWave = sin(distToMouse * 0.35 - uTime * 2.5) * exp(-distToMouse * 0.055) * 1.8;
        pos.y += mouseWave;

        vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `;

    const gridFragmentShader = `
      precision highp float;
      uniform float uTime;
      uniform vec3 uColorMajor;
      uniform vec3 uColorMinor;
      uniform vec3 uColorPulse;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        // Coordinate space traveling forward
        vec2 coord = vWorldPos.xz * 0.22;
        coord.y -= uTime * 0.65;

        // Anti-aliased procedural grid lines via fwidth
        vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
        float line = min(grid.x, grid.y);
        float minorLine = 1.0 - min(line, 1.0);

        // Major grid lines (every 4 cells)
        vec2 majorCoord = coord / 4.0;
        vec2 majorGrid = abs(fract(majorCoord - 0.5) - 0.5) / fwidth(majorCoord);
        float majorL = min(majorGrid.x, majorGrid.y);
        float majorLine = 1.0 - min(majorL, 1.0);

        // Pulsing laser energy waves streaming across lines (softened)
        float pulse = sin(coord.y * 0.25 + uTime * 2.8);
        pulse = smoothstep(0.90, 1.0, pulse) * 0.75;

        // Distance fog fade into cosmic background
        float dist = length(vWorldPos.xz);
        float fog = smoothstep(20.0, 85.0, dist);

        // Composite grid glow
        vec3 finalColor = mix(uColorMinor * 0.55, uColorMajor * 0.75, majorLine);
        finalColor += uColorPulse * pulse * 0.45;

        float alpha = max(minorLine * 0.16, majorLine * 0.45);
        alpha = mix(alpha, 0.0, fog);

        if (alpha < 0.005) discard;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    this.gridUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorMinor: { value: new THREE.Color(0x4b0082) }, // Primary deep purple
      uColorMajor: { value: new THREE.Color(0x9d4edd) }, // Radiant violet
      uColorPulse: { value: new THREE.Color(0xe6e6fa) }  // Soft lavender
    };

    const gridMaterial = new THREE.ShaderMaterial({
      vertexShader: gridVertexShader,
      fragmentShader: gridFragmentShader,
      uniforms: this.gridUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.shaderGrid = new THREE.Mesh(gridGeo, gridMaterial);
    this.scene.add(this.shaderGrid);

    // Ceiling Cyber Grid (Subtle inverted canopy for deep tunnel perspective)
    const topGridGeo = new THREE.PlaneGeometry(160, 160, 36, 36);
    topGridGeo.rotateX(Math.PI / 2);
    topGridGeo.translate(0, 28, 0);

    const topGridMat = new THREE.ShaderMaterial({
      vertexShader: gridVertexShader,
      fragmentShader: gridFragmentShader,
      uniforms: this.gridUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.16
    });

    this.shaderTopGrid = new THREE.Mesh(topGridGeo, topGridMat);
    this.scene.add(this.shaderTopGrid);
  }

  /**
   * ====================================================================
   * SHADER 2: QUANTUM NEURAL ENERGY CORE (Holographic Sphere)
   * ====================================================================
   * Floating 3D holographic sphere with dynamic vertex noise wave displacement,
   * glowing Fresnel rim lighting, and horizontal cyber matrix scanlines.
   */
  createQuantumCoreShader() {
    const sphereGeo = new THREE.SphereGeometry(3.8, 64, 64);

    const coreVertexShader = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vDisplacement;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        
        // Dynamic multi-frequency wave displacement along normal
        vec3 p = position;
        float wave1 = sin(p.x * 1.8 + uTime * 2.2) * cos(p.y * 1.8 + uTime * 1.7);
        float wave2 = sin(p.z * 2.4 + uTime * 1.5) * 0.5;
        float displacement = (wave1 + wave2) * 0.38;
        vDisplacement = displacement;

        vec3 newPos = position + normal * displacement;
        vec4 mvPosition = modelViewMatrix * vec4(newPos, 1.0);
        vPosition = mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const coreFragmentShader = `
      precision highp float;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vDisplacement;

      void main() {
        vec3 viewDir = normalize(-vPosition);
        
        // Fresnel Rim Glow with steep, elegant falloff
        float NdotV = max(dot(vNormal, viewDir), 0.0);
        float fresnel = pow(1.0 - NdotV, 3.2);

        // Cyber Scanlines (subtle)
        float scanline = sin(vPosition.y * 22.0 + uTime * 4.5) * 0.5 + 0.5;
        scanline = pow(scanline, 2.5) * 0.18;

        // Energy pulse
        float pulse = sin(uTime * 1.8) * 0.1 + 0.9;

        // Muted elegant color tiers
        vec3 deepIndigo = vec3(0.20, 0.0, 0.36);   // #4b0082
        vec3 neonViolet = vec3(0.45, 0.20, 0.65); // #9d4edd
        vec3 lavender   = vec3(0.70, 0.70, 0.82); // #e6e6fa

        vec3 col = mix(deepIndigo, neonViolet, fresnel);
        col += lavender * (fresnel * 0.6 + scanline + vDisplacement * 0.3);
        col *= pulse;

        float alpha = clamp(fresnel * 0.55 + 0.06 + scanline, 0.0, 0.48);
        gl_FragColor = vec4(col, alpha);
      }
    `;

    this.coreUniforms = {
      uTime: { value: 0 }
    };

    const coreMaterial = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: this.coreUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    this.quantumCore = new THREE.Mesh(sphereGeo, coreMaterial);
    this.quantumCore.position.set(-16, 5, -8);
    this.scene.add(this.quantumCore);

    // Outer wireframe cage rotating around the core
    const cageGeo = new THREE.IcosahedronGeometry(4.5, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending
    });
    this.quantumCage = new THREE.Mesh(cageGeo, cageMat);
    this.quantumCore.add(this.quantumCage);
  }

  /**
   * ====================================================================
   * SHADER 3: PROCEDURAL PHOTON DATA STREAM SHADER
   * ====================================================================
   * Renders glowing high-speed data transmission photons with distance
   * attenuation and procedural soft-radial falloff without needing textures.
   */
  createShaderDataStream() {
    const streamGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(this.dataStreamCount * 3);
    const speeds = new Float32Array(this.dataStreamCount);
    const phases = new Float32Array(this.dataStreamCount);
    const sizes = new Float32Array(this.dataStreamCount);

    for (let i = 0; i < this.dataStreamCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;

      speeds[i] = 0.08 + Math.random() * 0.14;
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = this.isMobile ? (8.0 + Math.random() * 5.0) : (11.0 + Math.random() * 8.0);
    }

    streamGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    streamGeo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    streamGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    streamGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const photonVertexShader = `
      uniform float uTime;
      attribute float aPhase;
      attribute float aSize;
      varying float vPhase;

      void main() {
        vPhase = aPhase;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        
        // Distance attenuation + gentle twinkling pulse
        float twinkle = 0.85 + 0.25 * sin(uTime * 2.8 + aPhase);
        gl_PointSize = aSize * twinkle * (260.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const photonFragmentShader = `
      precision highp float;
      uniform float uTime;
      varying float vPhase;

      void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);
        float dist = length(coord);
        if (dist > 0.5) discard;

        // Procedural radial glow falloff (softened)
        float core = smoothstep(0.12, 0.0, dist);
        float aura = exp(-dist * 6.5);

        vec3 deepPurple = vec3(0.38, 0.12, 0.68);  // softer violet
        vec3 lavender   = vec3(0.78, 0.78, 0.90);

        vec3 col = mix(deepPurple, lavender, core * 0.6);
        float alpha = (aura * 0.38 + core * 0.5) * 0.45;

        gl_FragColor = vec4(col, alpha);
      }
    `;

    this.photonUniforms = {
      uTime: { value: 0 }
    };

    const photonMaterial = new THREE.ShaderMaterial({
      vertexShader: photonVertexShader,
      fragmentShader: photonFragmentShader,
      uniforms: this.photonUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.streamParticles = new THREE.Points(streamGeo, photonMaterial);
    this.streamSpeed = speeds;
    this.scene.add(this.streamParticles);
  }

  // Interconnected neural network / Plexus
  createPlexusNetwork() {
    this.particlesData = [];
    this.nodesGroup = new THREE.Group();
    this.scene.add(this.nodesGroup);

    const positions = new Float32Array(this.particleCount * 3);
    const colors = new Float32Array(this.particleCount * 3);

    const color1 = new THREE.Color(0x9d4edd); // Neon purple
    const color2 = new THREE.Color(0xe6e6fa); // Lavender
    const color3 = new THREE.Color(0x8a2be2); // Deep glowing purple

    for (let i = 0; i < this.particleCount; i++) {
      const x = (Math.random() - 0.5) * 55;
      const y = (Math.random() - 0.5) * 35;
      const z = (Math.random() - 0.5) * 45;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const chosenColor = Math.random() > 0.6 ? color2 : Math.random() > 0.3 ? color1 : color3;
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;

      this.particlesData.push({
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.04,
          (Math.random() - 0.5) * 0.03
        ),
        numConnections: 0
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Canvas procedural soft node sprite
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(230, 230, 250, 1)");
    gradient.addColorStop(0.3, "rgba(157, 78, 221, 0.8)");
    gradient.addColorStop(0.7, "rgba(75, 0, 130, 0.3)");
    gradient.addColorStop(1, "rgba(8, 5, 16, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);

    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: this.isMobile ? 1.0 : 1.3,
      map: particleTexture,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    this.nodesGroup.add(this.particleSystem);

    // Plexus connection lines
    const maxLines = this.particleCount * 8;
    this.linePositions = new Float32Array(maxLines * 6);
    this.lineColors = new Float32Array(maxLines * 6);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(this.linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(this.lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.28
    });

    this.linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    this.nodesGroup.add(this.linesMesh);
  }

  // Floating geometric wireframe structures & cubes
  createFloatingGeometries() {
    this.floatingObjects = [];
    const geomGroup = new THREE.Group();
    this.scene.add(geomGroup);
    this.geomGroup = geomGroup;

    const materials = [
      new THREE.MeshStandardMaterial({
        color: 0x9d4edd,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
        emissive: 0x4b0082,
        emissiveIntensity: 0.18
      }),
      new THREE.MeshStandardMaterial({
        color: 0xe6e6fa,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
        emissive: 0x8a2be2,
        emissiveIntensity: 0.15
      })
    ];

    // 1. Wireframe Torus (Cyber Ring)
    const torusGeo = new THREE.TorusGeometry(3.5, 0.6, 12, 32);
    const torus = new THREE.Mesh(torusGeo, materials[1]);
    torus.position.set(20, -4, -8);
    geomGroup.add(torus);
    this.floatingObjects.push({
      mesh: torus,
      rotSpeed: { x: -0.004, y: 0.006, z: 0.003 },
      baseY: -4,
      floatSpeed: 1.1
    });

    // 2. Wireframe Octahedron
    const octaGeo = new THREE.OctahedronGeometry(2.8, 0);
    const octa = new THREE.Mesh(octaGeo, materials[0]);
    octa.position.set(12, 10, -18);
    geomGroup.add(octa);
    this.floatingObjects.push({
      mesh: octa,
      rotSpeed: { x: 0.007, y: -0.005, z: 0.004 },
      baseY: 10,
      floatSpeed: 0.9
    });

    // 3. Floating cyber cubes (small data nodes)
    const cubeCount = this.isMobile ? 4 : 8;
    const boxGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    for (let i = 0; i < cubeCount; i++) {
      const cubeMat = materials[i % 2];
      const cube = new THREE.Mesh(boxGeo, cubeMat);
      const px = (Math.random() - 0.5) * 50;
      const py = (Math.random() - 0.5) * 24;
      const pz = -5 - Math.random() * 25;
      cube.position.set(px, py, pz);
      geomGroup.add(cube);

      this.floatingObjects.push({
        mesh: cube,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.012,
          y: (Math.random() - 0.5) * 0.012,
          z: (Math.random() - 0.5) * 0.012
        },
        baseY: py,
        floatSpeed: 0.5 + Math.random() * 0.8
      });
    }
  }

  bindEvents() {
    // Parallax mouse movement tracking
    window.addEventListener(
      "mousemove",
      (e) => {
        this.mouse.targetX = (e.clientX - this.windowHalfX) * 0.0006;
        this.mouse.targetY = (e.clientY - this.windowHalfY) * 0.0006;
        this.mouse.normalizedX = (e.clientX / window.innerWidth) * 2.0 - 1.0;
        this.mouse.normalizedY = (e.clientY / window.innerHeight) * 2.0 - 1.0;
      },
      { passive: true }
    );

    // Touch device support for gentle parallax tilt
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length > 0) {
          this.mouse.targetX = (e.touches[0].clientX - this.windowHalfX) * 0.0005;
          this.mouse.targetY = (e.touches[0].clientY - this.windowHalfY) * 0.0005;
          this.mouse.normalizedX = (e.touches[0].clientX / window.innerWidth) * 2.0 - 1.0;
          this.mouse.normalizedY = (e.touches[0].clientY / window.innerHeight) * 2.0 - 1.0;
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", () => this.onWindowResize(), { passive: true });

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", (e) => {
      this.prefersReducedMotion = e.matches;
    });

    document.addEventListener("visibilitychange", () => {
      this.isVisible = !document.hidden;
      if (this.isVisible && !this.animationFrameId) {
        this.animate();
      }
    });
  }

  setupIntersectionObserver() {
    const heroSection = document.getElementById("home");
    if (!heroSection || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !this.animationFrameId) {
            this.animate();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(heroSection);
  }

  onWindowResize() {
    this.windowHalfX = window.innerWidth / 2;
    this.windowHalfY = window.innerHeight / 2;
    this.isMobile = window.innerWidth < 768;

    if (this.camera && this.renderer) {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    }
  }

  animate() {
    if (!this.isVisible) {
      this.animationFrameId = null;
      return;
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());

    const delta = this.clock ? this.clock.getDelta() : 0.016;
    const elapsedTime = this.clock ? this.clock.getElapsedTime() : 0;
    const motionMultiplier = this.prefersReducedMotion ? 0.15 : 1.0;

    // 1. Camera Parallax & Damping
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    this.camera.position.x = this.mouse.x * 24;
    this.camera.position.y = 4 - this.mouse.y * 18;
    this.camera.lookAt(0, 0, 0);

    // 2. Update Shader Uniforms
    if (this.gridUniforms) {
      this.gridUniforms.uTime.value = elapsedTime * motionMultiplier;
      this.gridUniforms.uMouse.value.set(this.mouse.x * 30.0, this.mouse.y * 30.0);
    }

    if (this.coreUniforms && this.quantumCore) {
      this.coreUniforms.uTime.value = elapsedTime * motionMultiplier;
      this.quantumCore.rotation.y = elapsedTime * 0.25 * motionMultiplier;
      this.quantumCore.rotation.x = Math.sin(elapsedTime * 0.3) * 0.2;
      this.quantumCore.position.y = 5 + Math.sin(elapsedTime * 0.8) * 0.9;

      if (this.quantumCage) {
        this.quantumCage.rotation.y = -elapsedTime * 0.4 * motionMultiplier;
        this.quantumCage.rotation.z = elapsedTime * 0.25 * motionMultiplier;
      }
    }

    if (this.photonUniforms) {
      this.photonUniforms.uTime.value = elapsedTime * motionMultiplier;
    }

    // 3. Orbit Point Lights
    if (this.pointLight1) {
      this.pointLight1.position.x = Math.sin(elapsedTime * 0.4) * 22;
      this.pointLight1.position.y = Math.cos(elapsedTime * 0.3) * 12;
    }
    if (this.pointLight2) {
      this.pointLight2.position.x = Math.cos(elapsedTime * 0.5) * -20;
      this.pointLight2.position.z = Math.sin(elapsedTime * 0.4) * 18;
    }

    // 4. Update Plexus Particle Network & Lines
    if (this.particleSystem && this.linesMesh) {
      const posAttr = this.particleSystem.geometry.attributes.position;
      const positions = posAttr.array;
      let vertexPos = 0;
      let colorPos = 0;
      let numConnected = 0;

      for (let i = 0; i < this.particleCount; i++) {
        this.particlesData[i].numConnections = 0;
      }

      for (let i = 0; i < this.particleCount; i++) {
        const particleData = this.particlesData[i];

        positions[i * 3] += particleData.velocity.x * motionMultiplier;
        positions[i * 3 + 1] += particleData.velocity.y * motionMultiplier;
        positions[i * 3 + 2] += particleData.velocity.z * motionMultiplier;

        if (positions[i * 3] < -28 || positions[i * 3] > 28) particleData.velocity.x = -particleData.velocity.x;
        if (positions[i * 3 + 1] < -18 || positions[i * 3 + 1] > 18) particleData.velocity.y = -particleData.velocity.y;
        if (positions[i * 3 + 2] < -24 || positions[i * 3 + 2] > 24) particleData.velocity.z = -particleData.velocity.z;

        for (let j = i + 1; j < this.particleCount; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < this.maxConnectDistance * this.maxConnectDistance) {
            const alpha = 1.0 - Math.sqrt(distSq) / this.maxConnectDistance;

            this.linePositions[vertexPos++] = positions[i * 3];
            this.linePositions[vertexPos++] = positions[i * 3 + 1];
            this.linePositions[vertexPos++] = positions[i * 3 + 2];

            this.linePositions[vertexPos++] = positions[j * 3];
            this.linePositions[vertexPos++] = positions[j * 3 + 1];
            this.linePositions[vertexPos++] = positions[j * 3 + 2];

            this.lineColors[colorPos++] = 0.61 * alpha;
            this.lineColors[colorPos++] = 0.3 * alpha;
            this.lineColors[colorPos++] = 0.95 * alpha;

            this.lineColors[colorPos++] = 0.9 * alpha;
            this.lineColors[colorPos++] = 0.85 * alpha;
            this.lineColors[colorPos++] = 1.0 * alpha;

            numConnected++;
          }
        }
      }

      posAttr.needsUpdate = true;
      this.linesMesh.geometry.attributes.position.needsUpdate = true;
      this.linesMesh.geometry.attributes.color.needsUpdate = true;
      this.linesMesh.geometry.setDrawRange(0, numConnected * 2);

      this.nodesGroup.rotation.y = elapsedTime * 0.02 * motionMultiplier;
    }

    // 5. Animate Floating Geometries
    if (this.floatingObjects) {
      this.floatingObjects.forEach((item, index) => {
        item.mesh.rotation.x += item.rotSpeed.x * motionMultiplier;
        item.mesh.rotation.y += item.rotSpeed.y * motionMultiplier;
        item.mesh.rotation.z += item.rotSpeed.z * motionMultiplier;
        item.mesh.position.y = item.baseY + Math.sin(elapsedTime * item.floatSpeed + index) * 0.8;
      });
    }

    // 6. Animate Digital Data Stream Photons
    if (this.streamParticles) {
      const posAttr = this.streamParticles.geometry.attributes.position;
      const pos = posAttr.array;
      for (let i = 0; i < this.dataStreamCount; i++) {
        pos[i * 3 + 2] += this.streamSpeed[i] * motionMultiplier;

        if (pos[i * 3 + 2] > 35) {
          pos[i * 3 + 2] = -45;
          pos[i * 3] = (Math.random() - 0.5) * 60;
          pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
        }
      }
      posAttr.needsUpdate = true;
    }

    // Render Scene
    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.renderer && this.renderer.domElement && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
  }
}

// Auto-initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.cyberBackgroundInstance = new CyberBackground("cyber-canvas-container");
});
