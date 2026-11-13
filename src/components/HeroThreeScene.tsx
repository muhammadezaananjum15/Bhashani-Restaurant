'use client';

import { useEffect, useRef } from 'react';
import type { Mesh } from 'three';

export default function HeroThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;
    void import('three').then((THREE) => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, canvas.clientWidth / canvas.clientHeight, 0.1, 30);
        camera.position.set(0, 0, 8);

        const group = new THREE.Group();
        scene.add(group);
        const mainRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.9, 0.012, 6, 112),
          new THREE.MeshBasicMaterial({ color: 0xa61926, transparent: true, opacity: 0.34 }),
        );
        mainRing.rotation.set(0.1, -0.18, 0.08);
        group.add(mainRing);
        const tiltedOrbit = new THREE.Mesh(
          new THREE.TorusGeometry(2.05, 0.009, 6, 112),
          new THREE.MeshBasicMaterial({ color: 0x4f8bc9, transparent: true, opacity: 0.22 }),
        );
        tiltedOrbit.rotation.set(0.72, 0.12, -0.2);
        group.add(tiltedOrbit);

        const orbiters = new THREE.Group();
        group.add(orbiters);
        group.scale.setScalar(0.42);
        group.position.set(1.55, 1.45, 0);
        [
          { x: 1.93, y: 0.12, z: 0.15, color: 0xa61926 },
          { x: -1.62, y: -0.72, z: 0.24, color: 0xb8d8f5 },
        ].forEach(({ x, y, z, color }) => {
          const bead = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.055, 1),
            new THREE.MeshBasicMaterial({ color }),
          );
          bead.position.set(x, y, z);
          orbiters.add(bead);
        });

        let frame = 0;
        let width = 0;
        let height = 0;
        const resize = () => {
          if (!canvas.clientWidth || !canvas.clientHeight) return;
          if (width === canvas.clientWidth && height === canvas.clientHeight) return;
          width = canvas.clientWidth;
          height = canvas.clientHeight;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.position.z = width < 440 ? 8.5 : 8;
          camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();
        const animate = (time: number) => {
          resize();
          group.rotation.y = Math.sin(time * 0.00022) * 0.08;
          group.rotation.z = Math.sin(time * 0.00016) * 0.025;
          orbiters.rotation.z = Math.sin(time * 0.0003) * 0.04;
          renderer.render(scene, camera);
          frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        dispose = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          scene.traverse((object) => {
            const mesh = object as Mesh;
            mesh.geometry?.dispose();
            if (Array.isArray(mesh.material)) mesh.material.forEach((material) => material.dispose());
            else mesh.material?.dispose();
          });
          renderer.dispose();
        };
      } catch {
        // The static optimized food image remains as the WebGL fallback.
      }
    });
    return () => { cancelled = true; dispose(); };
  }, []);

  return <canvas ref={canvasRef} className="hero-scene-canvas" />;
}
