"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

class HalfLemniscateCurve extends THREE.Curve<THREE.Vector3> {
  scale: number;
  isRight: boolean;

  constructor(scale = 1, isRight = true) {
    super();
    this.scale = scale;
    this.isRight = isRight;
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    // Left loop corresponds to angle pi/2 to 3pi/2
    // Right loop corresponds to angle -pi/2 to pi/2
    const start = this.isRight ? -Math.PI / 2 : Math.PI / 2;
    const end = this.isRight ? Math.PI / 2 : (3 * Math.PI) / 2;
    const theta = start + t * (end - start);

    const a = this.scale;
    const denominator = 1 + Math.pow(Math.sin(theta), 2);
    const x = (a * Math.cos(theta)) / denominator;
    const y = (a * Math.cos(theta) * Math.sin(theta)) / denominator;

    return optionalTarget.set(x, y, 0);
  }
}

export function Hero3DCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    // Track mouse for parallax
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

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
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xF81020, 3, 20);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // MATERIALS
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xF4F2EE,
      metalness: 0.8,
      roughness: 0.2,
    });

    const redMat = new THREE.MeshStandardMaterial({
      color: 0xF81020,
      metalness: 0.8,
      roughness: 0.2,
    });

    // GEOMETRIES for "Infinity + T" (Mathematical approach)
    const lemniscateScale = 2.5;
    const tubeRadius = 0.35;
    const leftCurve = new HalfLemniscateCurve(lemniscateScale, false);
    const rightCurve = new HalfLemniscateCurve(lemniscateScale, true);

    const leftLoopGeo = new THREE.TubeGeometry(leftCurve, 64, tubeRadius, 16, false);
    const rightLoopGeo = new THREE.TubeGeometry(rightCurve, 64, tubeRadius, 16, false);
    const tPillarGeo = new THREE.BoxGeometry(tubeRadius * 2, lemniscateScale, tubeRadius * 2);

    const leftLoop = new THREE.Mesh(leftLoopGeo, silverMat);
    const rightLoop = new THREE.Mesh(rightLoopGeo, redMat);
    const tPillar = new THREE.Mesh(tPillarGeo, redMat);

    // Final positions to form the logo:
    const finalLeft = { x: 0, y: 0, z: 0 };
    const finalRight = { x: 0, y: 0, z: 0 };
    const finalPillar = { x: 0, y: -lemniscateScale * 0.4, z: 0 };

    const meshes = [
      { mesh: leftLoop, target: finalLeft },
      { mesh: rightLoop, target: finalRight },
      { mesh: tPillar, target: finalPillar },
    ];

    const group = new THREE.Group();
    scene.add(group);

    // PARTICLES (Energy Sparks)
    const particleCount = 150;
    const particlesGeo = new THREE.BufferGeometry();
    const particlesPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      particlesPos[i] = (Math.random() - 0.5) * 15;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlesPos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xF81020,
      size: 0.08,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particlesGeo, particleMat);
    group.add(particles);

    meshes.forEach((item, index) => {
      // Random scattered starting pos
      item.mesh.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20 + 5
      );
      item.mesh.rotation.set(
        Math.random() * Math.PI * 4,
        Math.random() * Math.PI * 4,
        Math.random() * Math.PI * 4
      );
      group.add(item.mesh);

      // GSAP Animation to final position
      gsap.to(item.mesh.position, {
        x: item.target.x,
        y: item.target.y,
        z: item.target.z,
        duration: 2.5,
        ease: "power3.out",
        delay: index * 0.2
      });

      gsap.to(item.mesh.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.5,
        ease: "power3.out",
        delay: index * 0.2
      });
    });

    // Animate energy particles
    gsap.to(particleMat, {
      opacity: 0.8,
      duration: 1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(particleMat, { opacity: 0, duration: 1.5 });
      }
    });

    // RENDER LOOP & INTERSECTION OBSERVER
    let animationFrameId = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      const time = Date.now() * 0.001;

      // Floating effect
      group.position.y = Math.sin(time) * 0.2;

      // Rotate particles slightly
      particles.rotation.y = time * 0.5;
      particles.rotation.z = time * 0.2;

      // Mouse parallax
      const targetRotX = mouseRef.current.y * 0.2;
      const targetRotY = mouseRef.current.x * 0.2;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.1;
      group.rotation.y += (targetRotY - group.rotation.y) * 0.1;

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
      window.removeEventListener("mousemove", onMouseMove);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      observer.disconnect();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      leftLoopGeo.dispose();
      rightLoopGeo.dispose();
      tPillarGeo.dispose();
      particlesGeo.dispose();
      silverMat.dispose();
      redMat.dispose();
      particleMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-[400px] h-[200px] flex items-center justify-center pointer-events-none drop-shadow-[0_0_25px_rgba(248,16,32,0.8)]"
    />
  );
}
