"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

    // 3. Renderer setup with performance optimization (60 FPS target)
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(1); // Force pixel ratio to 1 for max performance

    // 4. Lighting (Optimized: 1 ambient, 1 directional, 1 point light)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    const redPointLight = new THREE.PointLight(0xF81020, 4, 30);
    redPointLight.position.set(0, 0, 3);
    scene.add(redPointLight);

    // 5. THOTH Symbol Construction (Optimized geometry & reduced segment count for 60 FPS)
    const thothGroup = new THREE.Group();
    scene.add(thothGroup);

    interface SegmentData {
      mesh: THREE.Mesh;
      finalPos: THREE.Vector3;
      startPos: THREE.Vector3;
      finalRot: THREE.Euler;
      startRot: THREE.Euler;
    }

    const segments: SegmentData[] = [];

    // Lightweight MeshStandardMaterials
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0x181820,
      metalness: 0.95,
      roughness: 0.15,
    });

    const thothRedMaterial = new THREE.MeshStandardMaterial({
      color: 0xF81020,
      emissive: new THREE.Color("#F81020"),
      emissiveIntensity: 0.6,
      metalness: 0.7,
      roughness: 0.2,
    });

    const whiteDetailMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.4,
    });

    // Reusable Geometries
    const plateGeo = new THREE.BoxGeometry(0.5, 0.2, 0.2);
    const tStemGeo = new THREE.BoxGeometry(0.35, 2.0, 0.35);
    const tTopGeo = new THREE.BoxGeometry(1.4, 0.3, 0.3);

    // A. Build Infinity Loop Segments (reduced for perf)
    const numLoopSegments = 12;
    for (let i = 0; i < numLoopSegments; i++) {
      const t = (i / numLoopSegments) * Math.PI * 2;
      const scale = 2.2;
      const x = (scale * Math.cos(t)) / (1 + Math.sin(t) * Math.sin(t));
      const y = (scale * Math.sin(t) * Math.cos(t)) / (1 + Math.sin(t) * Math.sin(t));
      const z = Math.sin(t * 2) * 0.3;

      const mat = i % 3 === 0 ? thothRedMaterial : chromeMaterial;
      const mesh = new THREE.Mesh(plateGeo, mat);

      const finalPos = new THREE.Vector3(x, y, z);
      const startPos = new THREE.Vector3(
        x + (Math.random() - 0.5) * 6,
        y + (Math.random() - 0.5) * 6,
        z + (Math.random() - 0.5) * 6 - 3
      );

      const finalRot = new THREE.Euler(t, t * 0.5, 0);
      const startRot = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      mesh.position.copy(startPos);
      mesh.rotation.copy(startRot);

      thothGroup.add(mesh);
      segments.push({ mesh, finalPos, startPos, finalRot, startRot });
    }

    // B. Build Vertical Letter "T" in center
    for (let i = 0; i < 3; i++) {
      const xOffset = (i - 1) * 0.5;
      const mesh = new THREE.Mesh(tTopGeo, i === 1 ? thothRedMaterial : whiteDetailMaterial);
      mesh.scale.set(0.3, 1, 1);

      const finalPos = new THREE.Vector3(xOffset, 1.1, 0.1);
      const startPos = new THREE.Vector3(xOffset + (Math.random() - 0.5) * 5, 6 + Math.random() * 3, 0);
      const finalRot = new THREE.Euler(0, 0, 0);
      const startRot = new THREE.Euler(Math.random(), Math.random(), 0);

      mesh.position.copy(startPos);
      mesh.rotation.copy(startRot);

      thothGroup.add(mesh);
      segments.push({ mesh, finalPos, startPos, finalRot, startRot });
    }

    for (let i = 0; i < 4; i++) {
      const yOffset = 0.4 - i * 0.45;
      const mesh = new THREE.Mesh(tStemGeo, chromeMaterial);
      mesh.scale.set(1, 0.25, 1);

      const finalPos = new THREE.Vector3(0, yOffset, 0.1);
      const startPos = new THREE.Vector3((Math.random() - 0.5) * 5, yOffset + (Math.random() - 0.5) * 5, -5);
      const finalRot = new THREE.Euler(0, 0, 0);
      const startRot = new THREE.Euler(0, 0, Math.random() * 2);

      mesh.position.copy(startPos);
      mesh.rotation.copy(startRot);

      thothGroup.add(mesh);
      segments.push({ mesh, finalPos, startPos, finalRot, startRot });
    }

    // 6. Glowing Energy Core & Orbiting Rings
    const coreGeometry = new THREE.SphereGeometry(0.5, 8, 8); // Reduced segments
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0xF81020,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    thothGroup.add(coreMesh);

    const ringGeo = new THREE.TorusGeometry(2.6, 0.015, 6, 30); // Reduced segments
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xF81020,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    scene.add(ringMesh);

    // 7. Floating Dust Particles (Optimized to 20)
    const particleCount = 20;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 12;
      particlePos[i + 1] = (Math.random() - 0.5) * 12;
      particlePos[i + 2] = (Math.random() - 0.5) * 12;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xF81020,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Mouse Tracking with smooth lerp
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!containerRef.current) return;
      width = containerRef.current.clientWidth || window.innerWidth;
      height = containerRef.current.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // IntersectionObserver to pause rendering when not visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    // Optimized Animation Loop (60 FPS stable)
    let animationId: number;
    const clock = new THREE.Clock();
    let assemblyProgress = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!isVisibleRef.current) return; // Skip rendering/updating if not visible

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();

      if (assemblyProgress < 1) {
        assemblyProgress += delta * 0.45;
        if (assemblyProgress > 1) assemblyProgress = 1;

        const easeProgress = 1 - Math.pow(2, -8 * assemblyProgress);

        segments.forEach((seg) => {
          seg.mesh.position.lerpVectors(seg.startPos, seg.finalPos, easeProgress);
          seg.mesh.rotation.x = THREE.MathUtils.lerp(seg.startRot.x, seg.finalRot.x, easeProgress);
          seg.mesh.rotation.y = THREE.MathUtils.lerp(seg.startRot.y, seg.finalRot.y, easeProgress);
          seg.mesh.rotation.z = THREE.MathUtils.lerp(seg.startRot.z, seg.finalRot.z, easeProgress);
        });
      }

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      if (assemblyProgress >= 1) {
        thothGroup.rotation.y = elapsedTime * 0.2 + mouseX * 0.4;
        thothGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.1 - mouseY * 0.4;
      }

      ringMesh.rotation.z -= delta * 0.15;
      ringMesh.rotation.x = elapsedTime * 0.08;
      coreMesh.scale.setScalar(1 + Math.sin(elapsedTime * 2.5) * 0.06);

      particleSystem.rotation.y += delta * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);

      // Cleanup Three.js resources
      plateGeo.dispose();
      tStemGeo.dispose();
      tTopGeo.dispose();
      coreGeometry.dispose();
      ringGeo.dispose();
      particleGeo.dispose();

      chromeMaterial.dispose();
      thothRedMaterial.dispose();
      whiteDetailMaterial.dispose();
      coreMaterial.dispose();
      ringMat.dispose();
      particleMat.dispose();

      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-90"
      style={{ willChange: "opacity" }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
