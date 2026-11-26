import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, Pause, Play, Eye } from 'lucide-react';
import { MoleculeData } from '../types';

interface Molecule3DViewerProps {
  molecule: MoleculeData;
  compact?: boolean;
  darkMode?: boolean;
  className?: string;
}

// Fallback interactive SVG pseudo-3D renderer when WebGL is unavailable
const MoleculeSVGFallback: React.FC<{
  molecule: MoleculeData;
  angleY: number;
  angleX: number;
  zoom: number;
  showLabels: boolean;
}> = ({ molecule, angleY, angleX, zoom, showLabels }) => {
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);
  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);

  const project = (pos: [number, number, number]) => {
    const [x0, y0, z0] = pos;
    const x1 = x0 * cosY - z0 * sinY;
    const z1 = x0 * sinY + z0 * cosY;
    const y2 = y0 * cosX - z1 * sinX;
    const z2 = y0 * sinX + z1 * cosX;
    const scale = (56 * zoom) / (1 + z2 * 0.08);
    return {
      sx: 220 + x1 * scale,
      sy: 165 - y2 * scale,
      z: z2,
    };
  };

  const projectedMap = new Map(
    molecule.atoms.map((a) => [a.id, { atom: a, ...project(a.position) }]),
  );

  // Depth sort bonds & atoms
  const sortedAtoms = Array.from(projectedMap.values()).sort((a, b) => a.z - b.z);

  return (
    <svg viewBox="0 0 440 330" className="w-full h-full select-none">
      <defs>
        <radialGradient id="carbonGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="45%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
        <radialGradient id="hydrogenGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </radialGradient>
      </defs>
      {molecule.bonds.map((b, i) => {
        const a = projectedMap.get(b.from);
        const c = projectedMap.get(b.to);
        if (!a || !c) return null;
        return (
          <line
            key={i}
            x1={a.sx}
            y1={a.sy}
            x2={c.sx}
            y2={c.sy}
            stroke="#94a3b8"
            strokeWidth={7 * zoom}
            strokeLinecap="round"
          />
        );
      })}
      {sortedAtoms.map(({ atom, sx, sy }) => {
        const r = (atom.element === 'C' ? 23 : 14) * zoom;
        return (
          <g key={atom.id}>
            <circle
              cx={sx}
              cy={sy}
              r={r}
              fill={atom.element === 'C' ? 'url(#carbonGrad)' : 'url(#hydrogenGrad)'}
              stroke={atom.element === 'C' ? '#334155' : '#cbd5e1'}
              strokeWidth="1.2"
            />
            {showLabels && (
              <text
                x={sx}
                y={sy + 4}
                textAnchor="middle"
                fontSize={atom.element === 'C' ? 12 : 9.5}
                fontWeight="700"
                fill={atom.element === 'C' ? '#ffffff' : '#0f172a'}
              >
                {atom.element}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Molecule3DViewer: React.FC<Molecule3DViewerProps> = ({
  molecule,
  compact = false,
  darkMode = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);

  const [useFallback, setUseFallback] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [fallbackAngle, setFallbackAngle] = useState({ x: 0.3, y: 0.5 });
  const [fallbackZoom, setFallbackZoom] = useState(1);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  // Update autoRotate on OrbitControls without recreating WebGL context
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      requestRenderRef.current?.();
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || useFallback) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let animFrameId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let disposed = false;

    try {
      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, compact ? 220 : 340);

      // Probe WebGL availability
      const probeCanvas = document.createElement('canvas');
      const gl =
        probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setUseFallback(true);
        return;
      }

      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const rendererName = dbg
        ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
        : '';
      const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(rendererName);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
      );
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const canvasEl = renderer.domElement;
      canvasEl.style.width = '100%';
      canvasEl.style.height = '100%';
      canvasEl.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(canvasEl);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setUseFallback(true);
      };
      canvasEl.addEventListener('webglcontextlost', handleContextLost);

      scene = new THREE.Scene();

      // Environment map for glossy atomic spheres
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      // Studio three-point lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.65);
      const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
      keyLight.position.set(5, 7, 6);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
      rimLight.position.set(-6, -3, -5);
      scene.add(ambient, keyLight, rimLight);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      const dist =
        molecule.carbonCount === 1
          ? 4.6
          : molecule.carbonCount === 2
            ? 5.6
            : molecule.carbonCount === 3
              ? 6.6
              : 7.7;
      camera.position.set(dist * 0.38, dist * 0.28, dist);
      cameraRef.current = camera;

      const controls = new OrbitControls(camera, canvasEl);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.minDistance = 2.6;
      controls.maxDistance = 13;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.6;
      controlsRef.current = controls;

      // Molecule group
      const molGroup = new THREE.Group();
      const sphereGeoC = new THREE.SphereGeometry(0.46, 36, 28);
      const sphereGeoH = new THREE.SphereGeometry(0.28, 28, 22);
      const matC = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.25,
        metalness: 0.25,
      });
      const matH = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.2,
        metalness: 0.1,
      });
      const matBond = new THREE.MeshStandardMaterial({
        color: darkMode ? 0x94a3b8 : 0x64748b,
        roughness: 0.35,
        metalness: 0.45,
      });

      const atomPosMap = new Map<string, THREE.Vector3>();
      molecule.atoms.forEach((atom) => {
        const pos = new THREE.Vector3(...atom.position);
        atomPosMap.set(atom.id, pos);
        const mesh = new THREE.Mesh(
          atom.element === 'C' ? sphereGeoC : sphereGeoH,
          atom.element === 'C' ? matC : matH,
        );
        mesh.position.copy(pos);
        molGroup.add(mesh);
      });

      const up = new THREE.Vector3(0, 1, 0);
      const bondGeos: THREE.BufferGeometry[] = [];
      molecule.bonds.forEach((bond) => {
        const start = atomPosMap.get(bond.from);
        const end = atomPosMap.get(bond.to);
        if (!start || !end) return;
        const dir = new THREE.Vector3().subVectors(end, start);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const geo = new THREE.CylinderGeometry(0.085, 0.085, len, 16);
        bondGeos.push(geo);
        const cyl = new THREE.Mesh(geo, matBond);
        cyl.position.copy(mid);
        cyl.quaternion.setFromUnitVectors(up, dir.clone().normalize());
        molGroup.add(cyl);
      });

      scene.add(molGroup);

      const renderScene = () => {
        if (disposed || !renderer || !scene) return;
        controls.update();
        renderer.render(scene, camera);
      };

      let pendingRaf = false;
      const requestRender = () => {
        if (disposed || pendingRaf) return;
        pendingRaf = true;
        animFrameId = requestAnimationFrame(() => {
          pendingRaf = false;
          renderScene();
          if (controlsRef.current?.autoRotate && !isSoftwareGl) {
            requestRender();
          }
        });
      };
      requestRenderRef.current = requestRender;

      controls.addEventListener('change', requestRender);

      // Continuous loop for smooth damping & autoRotate
      const tick = () => {
        if (disposed) return;
        controls.update();
        if (renderer && scene) {
          renderer.render(scene, camera);
        }
        if (!isSoftwareGl) {
          animFrameId = requestAnimationFrame(tick);
        }
      };

      if (isSoftwareGl) {
        renderScene();
      } else {
        animFrameId = requestAnimationFrame(tick);
      }

      resizeObserver = new ResizeObserver((entries) => {
        if (disposed || !renderer) return;
        for (const entry of entries) {
          const w = Math.max(entry.contentRect.width, 200);
          const h = Math.max(entry.contentRect.height, 200);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          renderScene();
        }
      });
      resizeObserver.observe(container);

      return () => {
        disposed = true;
        cancelAnimationFrame(animFrameId);
        resizeObserver?.disconnect();
        controls.dispose();
        canvasEl.removeEventListener('webglcontextlost', handleContextLost);
        sphereGeoC.dispose();
        sphereGeoH.dispose();
        bondGeos.forEach((g) => g.dispose());
        matC.dispose();
        matH.dispose();
        matBond.dispose();
        envRT?.dispose();
        pmremGenerator?.dispose();
        renderer?.dispose();
        controlsRef.current = null;
        cameraRef.current = null;
        requestRenderRef.current = null;
      };
    } catch {
      setUseFallback(true);
    }
  }, [molecule, compact, darkMode, useFallback]);

  const handleZoom = (factor: number) => {
    if (useFallback) {
      setFallbackZoom((z) => Math.min(1.65, Math.max(0.65, z * (factor < 1 ? 1.15 : 0.87))));
      return;
    }
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;
    const offset = cam.position.clone().sub(controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 2.6, 13);
    offset.setLength(nextLen);
    cam.position.copy(controls.target).add(offset);
    controls.update();
    requestRenderRef.current?.();
  };

  const handleReset = () => {
    if (useFallback) {
      setFallbackAngle({ x: 0.3, y: 0.5 });
      setFallbackZoom(1);
      return;
    }
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;
    const dist =
      molecule.carbonCount === 1
        ? 4.6
        : molecule.carbonCount === 2
          ? 5.6
          : molecule.carbonCount === 3
            ? 6.6
            : 7.7;
    controls.target.set(0, 0, 0);
    cam.position.set(dist * 0.38, dist * 0.28, dist);
    controls.update();
    requestRenderRef.current?.();
  };

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 dark:border-slate-700 ${className}`}
    >
      {/* Top minimal legend strip */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-slate-200">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-3 w-3 rounded-full bg-slate-800 ring-1 ring-slate-400" />
            Karbon (C)
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-100 ring-1 ring-slate-400" />
            Hidrogen (H)
          </span>
        </div>
        <span className="font-mono text-cyan-300 font-semibold">
          {molecule.name} ({molecule.formula})
        </span>
      </div>

      {/* 3D Canvas or Fallback SVG Stage */}
      <div
        className={`relative w-full ${compact ? 'h-56 sm:h-64' : 'h-80 sm:h-[420px]'} cursor-grab active:cursor-grabbing`}
        onPointerDown={(e) => {
          if (!useFallback) return;
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!useFallback || !dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
          setFallbackAngle((prev) => ({
            x: prev.x + dy * 0.01,
            y: prev.y + dx * 0.01,
          }));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        {useFallback ? (
          <MoleculeSVGFallback
            molecule={molecule}
            angleX={fallbackAngle.x}
            angleY={fallbackAngle.y}
            zoom={fallbackZoom}
            showLabels={showLabels}
          />
        ) : (
          <div ref={containerRef} className="h-full w-full" />
        )}
      </div>

      {/* Bottom control dock */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-200">
        <span className="text-slate-300">
          Geser untuk memutar 360° · Gulir untuk memperbesar
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleZoom(0.84)}
            title="Perbesar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-100 transition hover:bg-cyan-500/20 hover:border-cyan-400/50 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.18)}
            title="Perkecil"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-100 transition hover:bg-cyan-500/20 hover:border-cyan-400/50 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          {!useFallback && (
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              title={autoRotate ? 'Jeda Putaran' : 'Putar Otomatis'}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-slate-100 transition hover:bg-cyan-500/20 hover:border-cyan-400/50 cursor-pointer"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{autoRotate ? 'Jeda' : 'Putar'}</span>
            </button>
          )}
          {useFallback && (
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 text-slate-100 transition hover:bg-cyan-500/20 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Label</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            title="Reset Tampilan"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-slate-100 transition hover:bg-cyan-500/20 hover:border-cyan-400/50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
