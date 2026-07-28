"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreejsHero() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    
    // Clear previous before appending (for HMR)
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const material = new THREE.MeshNormalMaterial({ 
      flatShading: true,
      transparent: true,
      opacity: 0.9
    });

    const mainGeometry = new THREE.IcosahedronGeometry(1.5, 1);
    const mainMesh = new THREE.Mesh(mainGeometry, material);
    group.add(mainMesh);

    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 12; i++) {
      const geometry = new THREE.TetrahedronGeometry(Math.random() * 0.4 + 0.1, 0);
      const shard = new THREE.Mesh(geometry, material);
      
      const angle = (i / 12) * Math.PI * 2;
      const radius = 2.5 + Math.random();
      shard.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        (Math.random() - 0.5) * 2
      );
      shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      shard.userData = { 
        orbitSpeed: 0.002 + Math.random() * 0.005,
        rotationSpeed: 0.01 + Math.random() * 0.02
      };
      group.add(shard);
      shards.push(shard);
    }

    camera.position.z = 6;

    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 100;
      mouseY = (e.clientY - window.innerHeight / 2) / 100;
    };
    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y += 0.005;
      group.rotation.x += 0.002;
      
      group.rotation.x += targetY * 0.1;
      group.rotation.y += targetX * 0.1;

      shards.forEach((child, i) => {
        child.rotation.x += child.userData.rotationSpeed;
        child.rotation.y += child.userData.rotationSpeed;
        child.position.y += Math.sin(Date.now() * 0.001 + i) * 0.002;
      });

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      material.dispose();
      mainGeometry.dispose();
      shards.forEach(s => s.geometry.dispose());
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
