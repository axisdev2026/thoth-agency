"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

export function Hero3DCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();

    // Canvas dimensions
    const width = 400;
    const height = 200;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 10;

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xF81020, 4, 20);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);

    // MATERIALS
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe0e0e0,
      metalness: 0.9,
      roughness: 0.1,
    });

    const redMat = new THREE.MeshStandardMaterial({
      color: 0xF81020,
      metalness: 0.8,
      roughness: 0.15,
    });

    // GEOMETRIES for "Infinity + T"
    const torusGeo = new THREE.TorusGeometry(1, 0.35, 32, 64);
    const pillarGeo = new THREE.BoxGeometry(0.6, 2.5, 0.6);
    const barGeo = new THREE.BoxGeometry(2.5, 0.6, 0.6);

    const leftLoop = new THREE.Mesh(torusGeo, chromeMat);
    const rightLoop = new THREE.Mesh(torusGeo, redMat);
    const tPillar = new THREE.Mesh(pillarGeo, chromeMat);
    const tCrossbar = new THREE.Mesh(barGeo, redMat);

    // Final positions to form the logo:
    const finalLeft = { x: -1.4, y: 0, z: 0 };
    const finalRight = { x: 1.4, y: 0, z: 0 };
    const finalPillar = { x: 0, y: -0.4, z: 0.5 };
    const finalCrossbar = { x: 0, y: 1.1, z: 0.5 };

    const meshes = [
      { mesh: leftLoop, target: finalLeft },
      { mesh: rightLoop, target: finalRight },
      { mesh: tPillar, target: finalPillar },
      { mesh: tCrossbar, target: finalCrossbar },
    ];

    meshes.forEach((item, index) => {
      // Random scattered starting pos
      item.mesh.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20 - 15
      );
      item.mesh.rotation.set(
        Math.random() * Math.PI * 4,
        Math.random() * Math.PI * 4,
        Math.random() * Math.PI * 4
      );
      scene.add(item.mesh);

      // GSAP Animation to final position
      gsap.to(item.mesh.position, {
        x: item.target.x,
        y: item.target.y,
        z: item.target.z,
        duration: 2.5,
        ease: "power4.out",
        delay: index * 0.15
      });

      gsap.to(item.mesh.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.5,
        ease: "power4.out",
        delay: index * 0.15
      });
    });

    // Slight continuous group animation
    const group = new THREE.Group();
    meshes.forEach(item => group.add(item.mesh));
    scene.add(group);

    // RENDER LOOP & INTERSECTION OBSERVER
    let animationFrameId = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      // Optional subtle floating effect
      group.position.y = Math.sin(Date.now() * 0.002) * 0.1;
      group.rotation.y = Math.sin(Date.now() * 0.001) * 0.05;

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!animationFrameId) {
            render();
          }
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        }
      },
      { threshold: 0 }
    );
    observer.observe(renderer.domElement);

    // Cleanup
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      observer.disconnect();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      torusGeo.dispose();
      pillarGeo.dispose();
      barGeo.dispose();
      chromeMat.dispose();
      redMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-[400px] h-[200px] flex items-center justify-center pointer-events-none drop-shadow-[0_0_25px_rgba(248,16,32,0.8)]"
    />
  );
}
