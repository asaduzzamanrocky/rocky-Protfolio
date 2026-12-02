import React, { useEffect, useRef } from 'react';

/**
 * A rolling field of mint particles under an emerald haze, drawn with raw WebGL.
 * Pauses when off screen; draws one still frame for reduced-motion visitors.
 */

const VERT = `
attribute vec2 aGrid;
uniform float uTime;
uniform float uAspect;
uniform float uDpr;
uniform vec2 uMouse;
varying float vDepth;
varying float vLift;

void main() {
  float x = aGrid.x * 16.0;
  float z = aGrid.y * 34.0 + 3.0;

  float t = uTime;
  float y = sin(x * 0.32 + t * 0.55) * 0.55
          + sin(z * 0.22 - t * 0.75) * 0.85
          + sin((x * 0.6 + z) * 0.14 + t * 0.35) * 0.6;
  // a soft bulge that follows the mouse
  float d = distance(vec2(x, z), vec2(uMouse.x * 10.0, 6.0 + uMouse.y * 6.0));
  y += exp(-d * d * 0.03) * 1.1;

  // camera above the field, tilted down
  vec3 p = vec3(x, y - 2.2, -z);
  float a = 0.12;
  float cy = p.y * cos(a) - p.z * sin(a);
  float cz = p.y * sin(a) + p.z * cos(a);
  p.y = cy; p.z = cz;

  float f = 1.0 / tan(radians(55.0) * 0.5);
  gl_Position = vec4(p.x * f / uAspect, p.y * f, -p.z * 0.02, -p.z);
  gl_PointSize = clamp(7.0 * uDpr * (9.0 / -p.z), 1.6, 9.0 * uDpr);

  vDepth = clamp(z / 36.0, 0.0, 1.0);
  vLift = clamp((y + 1.2) / 3.0, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying float vDepth;
varying float vLift;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.0, r);
  vec3 mint = vec3(0.49, 0.98, 0.70);
  vec3 emerald = vec3(0.0, 0.42, 0.22);
  vec3 col = mix(mint, emerald, vDepth * 0.85);
  col += vLift * 0.18;
  float fade = pow(1.0 - vDepth, 0.9);
  gl_FragColor = vec4(col, min(1.0, soft * fade * (0.75 + vLift * 0.9)));
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
  }
  return s;
}

export function ParticleWave({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const small = window.innerWidth < 768;
    const COLS = small ? 110 : 190;
    const ROWS = small ? 70 : 120;
    const grid = new Float32Array(COLS * ROWS * 2);
    let k = 0;
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        grid[k++] = (i / (COLS - 1)) * 2 - 1;
        grid[k++] = j / (ROWS - 1);
      }
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aGrid');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uAspect = gl.getUniformLocation(prog, 'uAspect');
    const uDpr = gl.getUniformLocation(prog, 'uDpr');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, w / Math.max(h, 1));
      gl.uniform1f(uDpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.ty = 1 - ((e.clientY - r.top) / r.height) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let t = 8;

    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, COLS * ROWS);
    };
    const loop = (now: number) => {
      t += Math.min(now - last, 50) / 1000;
      last = now;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (reduce) {
        draw();
        return;
      }
      if (visible) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} className={`particle-wave ${className}`} aria-hidden="true" />;
}
