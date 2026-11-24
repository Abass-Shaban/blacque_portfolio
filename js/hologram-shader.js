/**
 * ====================================================================
 * ABASS SHABAN - AVATAR HOLOGRAPHIC HUD GLSL SHADER
 * ====================================================================
 * Standalone high-performance WebGL shader creating an interactive
 * futuristic holographic HUD behind the profile photograph / metallic logo.
 * Features:
 * - Concentric rotating cyber radar rings & angular tick markers
 * - Digital vertical scanlines with chromatic lavender/purple energy
 * - Dynamic mouse tracking & electromagnetic energy ripples
 * - Auto-pausing on scroll to save battery & GPU
 * ====================================================================
 */

class AvatarHologramShader {
  constructor(canvasId = "holo-shader-canvas") {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    this.isHovered = false;
    this.animationId = null;
    this.isVisible = true;

    try {
      this.initGL();
      this.bindEvents();
      this.setupObserver();
      this.render();
    } catch (e) {
      console.warn("AvatarHologramShader: GL initialization skipped.", e);
    }
  }

  initGL() {
    this.gl = this.canvas.getContext("webgl", { alpha: true, antialias: true }) ||
              this.canvas.getContext("experimental-webgl", { alpha: true, antialias: true });

    if (!this.gl) return;

    const gl = this.gl;

    // Vertex Shader: Fullscreen quad
    const vsSource = `
      attribute vec2 aPosition;
      varying vec2 vUv;
      void main() {
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    // Fragment Shader: CyberTech holographic radar & energy vortex
    const fsSource = `
      precision highp float;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uHover;
      varying vec2 vUv;

      #define PI 3.14159265359

      // Rotation matrix
      mat2 rotate2d(float angle) {
        return mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
      }

      void main() {
        vec2 st = (gl_FragCoord.xy * 2.0 - uResolution.xy) / min(uResolution.x, uResolution.y);
        
        // Slight mouse displacement (parallax)
        st -= (uMouse - 0.5) * 0.25;

        float dist = length(st);
        float angle = atan(st.y, st.x);

        // Core colors
        vec3 deepPurple = vec3(0.294, 0.0, 0.510);   // #4b0082
        vec3 neonViolet  = vec3(0.615, 0.306, 0.867); // #9d4edd
        vec3 lavender    = vec3(0.902, 0.902, 0.980); // #e6e6fa
        vec3 brightCyan  = vec3(0.753, 0.518, 0.988); // #c084fc

        // 1. Concentric Cyber Rings with varied rotational velocities
        float ring1 = smoothstep(0.015, 0.0, abs(dist - 0.65));
        float ring2 = smoothstep(0.012, 0.0, abs(dist - 0.48));
        float ring3 = smoothstep(0.008, 0.0, abs(dist - 0.32));
        float ring4 = smoothstep(0.006, 0.0, abs(dist - 0.80));

        // 2. Angular Cyber Ticks on Ring 1 (16 ticks rotating clockwise)
        vec2 rotSt1 = rotate2d(uTime * 0.3) * st;
        float rotAngle1 = atan(rotSt1.y, rotSt1.x);
        float ticks1 = smoothstep(0.85, 0.92, cos(rotAngle1 * 16.0)) * smoothstep(0.03, 0.0, abs(dist - 0.65));

        // 3. Counter-rotating segmented arcs on Ring 2
        vec2 rotSt2 = rotate2d(-uTime * 0.45) * st;
        float rotAngle2 = atan(rotSt2.y, rotSt2.x);
        float arcs2 = step(0.3, sin(rotAngle2 * 6.0)) * smoothstep(0.018, 0.0, abs(dist - 0.48));

        // 4. Radar Sweep Pulse Beam
        vec2 sweepSt = rotate2d(-uTime * 1.2) * st;
        float sweepAngle = fract(atan(sweepSt.y, sweepSt.x) / (2.0 * PI) + 0.5);
        float sweep = pow(sweepAngle, 7.0) * smoothstep(0.85, 0.0, dist);

        // 5. Digital Vertical Scanlines
        float scanline = sin(st.y * 65.0 - uTime * 4.0) * 0.5 + 0.5;
        scanline = pow(scanline, 2.5) * 0.3;

        // 6. Interactive Electromagnetic Ripple (Mouse proximity)
        float ripple = sin(dist * 20.0 - uTime * 6.0) * 0.5 + 0.5;
        ripple *= smoothstep(0.8, 0.0, dist) * uHover * 0.4;

        // 7. Ambient Plasma Core Glow
        float coreGlow = exp(-dist * 2.8) * 0.65;
        float outerGlow = exp(-abs(dist - 0.55) * 4.0) * 0.35;

        // Composite Final Color Layers (Soft ambient HUD intensity)
        vec3 col = deepPurple * coreGlow * 0.45;
        col += neonViolet * (ring1 * 0.42 + ring2 * 0.35 + ring3 * 0.45 + outerGlow * 0.35);
        col += lavender * (ticks1 * 0.55 + arcs2 * 0.5 + ring4 * 0.25);
        col += brightCyan * (sweep * 0.45 + ripple * 0.35);
        col += lavender * scanline * 0.12;

        // Soft circular vignette mask
        float mask = smoothstep(0.98, 0.6, dist);
        float alpha = (coreGlow * 0.35 + ring1 * 0.5 + ring2 * 0.4 + ring3 * 0.5 + ring4 * 0.25 + sweep * 0.3 + ticks1 * 0.4 + arcs2 * 0.35 + ripple * 0.3) * mask;
        alpha = clamp(alpha * 0.55, 0.0, 0.55);

        gl_FragColor = vec4(col, alpha);
      }
    `;

    // Compile Shaders
    const vertexShader = this.compileShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = this.compileShader(gl, gl.FRAGMENT_SHADER, fsSource);

    this.program = gl.createProgram();
    gl.attachShader(this.program, vertexShader);
    gl.attachShader(this.program, fragmentShader);
    gl.linkProgram(this.program);

    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
      console.warn("AvatarHologramShader link error:", gl.getProgramInfoLog(this.program));
      return;
    }

    gl.useProgram(this.program);

    // Quad Buffer
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(this.program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    this.uResolution = gl.getUniformLocation(this.program, "uResolution");
    this.uTime = gl.getUniformLocation(this.program, "uTime");
    this.uMouse = gl.getUniformLocation(this.program, "uMouse");
    this.uHover = gl.getUniformLocation(this.program, "uHover");

    this.resize();
    this.startTime = performance.now();
    this.hoverValue = 0.0;
  }

  compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn("AvatarHologramShader compile error:", gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  resize() {
    if (!this.canvas || !this.gl) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = (rect.width || 360) * dpr;
    this.canvas.height = (rect.height || 360) * dpr;
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resize(), { passive: true });

    const parentFrame = this.canvas.closest(".cyber-avatar-frame");
    if (parentFrame) {
      parentFrame.addEventListener("mousemove", (e) => {
        const rect = parentFrame.getBoundingClientRect();
        this.mouse.targetX = (e.clientX - rect.left) / rect.width;
        this.mouse.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
        this.isHovered = true;
      });

      parentFrame.addEventListener("mouseleave", () => {
        this.mouse.targetX = 0.5;
        this.mouse.targetY = 0.5;
        this.isHovered = false;
      });
    }
  }

  setupObserver() {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !this.animationId) {
            this.render();
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(this.canvas);
  }

  render() {
    if (!this.isVisible) {
      this.animationId = null;
      return;
    }

    this.animationId = requestAnimationFrame(() => this.render());

    const gl = this.gl;
    if (!gl) return;

    const time = (performance.now() - this.startTime) * 0.001;

    // Smooth mouse lerping
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    // Smooth hover transition
    const targetHover = this.isHovered ? 1.0 : 0.0;
    this.hoverValue += (targetHover - this.hoverValue) * 0.1;

    gl.useProgram(this.program);
    gl.uniform2f(this.uResolution, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.uTime, time);
    gl.uniform2f(this.uMouse, this.mouse.x, this.mouse.y);
    gl.uniform1f(this.uHover, this.hoverValue);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
}

// Auto-initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.avatarHologramShaderInstance = new AvatarHologramShader("holo-shader-canvas");
});
