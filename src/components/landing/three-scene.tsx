"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 4, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Conveyor Belt
    const beltGroup = new THREE.Group();
    scene.add(beltGroup);

    const beltGeometry = new THREE.BoxGeometry(20, 0.2, 4);
    const beltMaterial = new THREE.MeshStandardMaterial({ color: '#333333', metalness: 0.5, roughness: 0.6 });
    const belt = new THREE.Mesh(beltGeometry, beltMaterial);
    beltGroup.add(belt);

    const railHeight = 0.5;
    const railGeometry = new THREE.BoxGeometry(20, railHeight, 0.2);
    const railMaterial = new THREE.MeshStandardMaterial({ color: '#aaaaaa', metalness: 1.0, roughness: 0.4 });
    
    const leftRail = new THREE.Mesh(railGeometry, railMaterial);
    leftRail.position.set(0, railHeight / 2 + 0.1, -2.1);
    beltGroup.add(leftRail);

    const rightRail = new THREE.Mesh(railGeometry, railMaterial);
    rightRail.position.set(0, railHeight / 2 + 0.1, 2.1);
    beltGroup.add(rightRail);

    // Products (Cans)
    const cans: THREE.Mesh[] = [];
    const canCount = 5;
    const canGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32);
    const canMaterial = new THREE.MeshStandardMaterial({ color: '#ff4136', metalness: 0.7, roughness: 0.3 });
    const beltWidth = 20;

    for (let i = 0; i < canCount; i++) {
      const can = new THREE.Mesh(canGeometry, canMaterial);
      can.position.y = 0.1 + 1.5 / 2;
      can.position.x = (i * (beltWidth / canCount)) - beltWidth / 2 + 2;
      can.position.z = (Math.random() - 0.5) * 2;
      scene.add(can);
      cans.push(can);
    }
    
    // Animation
    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      const speed = 1.5;

      // Animate cans
      cans.forEach(can => {
        can.position.x += speed * 0.01;
        can.rotation.y += 0.02;

        if (can.position.x > beltWidth / 2) {
          can.position.x = -beltWidth / 2;
          can.position.z = (Math.random() - 0.5) * 2;
        }
      });

      renderer.render(scene, camera);
      window.requestAnimationFrame(tick);
    };
    tick();

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      beltGeometry.dispose();
      beltMaterial.dispose();
      railGeometry.dispose();
      railMaterial.dispose();
      canGeometry.dispose();
      canMaterial.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
