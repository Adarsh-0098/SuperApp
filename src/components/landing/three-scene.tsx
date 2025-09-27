"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ThreeScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Product Can
    const canGeometry = new THREE.CylinderGeometry(0.4, 0.4, 2.8, 32);
    const canMaterial = new THREE.MeshStandardMaterial({ 
        color: '#00BFFF',
        metalness: 0.7,
        roughness: 0.3,
        emissive: '#003366',
        emissiveIntensity: 0.5
    });
    const can = new THREE.Mesh(canGeometry, canMaterial);
    scene.add(can);

    // Galaxy Particle System
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 50;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.025,
        color: '#ffffff'
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);


    // GSAP Scroll-triggered Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    tl.to(can.rotation, { y: Math.PI * 2, x: Math.PI * 0.5 }, 0);
    tl.to(camera.position, { z: 15 }, 0);

    // Section 1: Problem
    tl.to(can.position, { x: 0, y: 0, z: 0 }, 'problem');
    tl.to(can.rotation, { y: Math.PI * 2.5, x: 0 }, 'problem');
    tl.to(camera.position, { x: 0, y: 0, z: 8 }, 'problem');
    tl.to(can.scale, { x: 1, y: 1, z: 1 }, 'problem');

    // Section 2: Solution
    tl.to(can.position, { x: -3, y: -0.5, z: 2 }, 'solution');
    tl.to(can.rotation, { y: Math.PI * 3, x: -Math.PI * 0.2 }, 'solution');
    tl.to(camera.position, { x: -2, y: 0, z: 12 }, 'solution');
    tl.to(can.scale, { x: 1.2, y: 1.2, z: 1.2 }, 'solution');
    
    // Section 3: Features
    tl.to(can.position, { x: 4, y: 0, z: -2 }, 'features');
    tl.to(can.rotation, { y: Math.PI * 4, x: Math.PI * 0.1 }, 'features');
    tl.to(camera.position, { x: 2, y: 0.5, z: 10 }, 'features');
    tl.to(can.scale, { x: 1.5, y: 1.5, z: 1.5 }, 'features');


    // Animation
    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
      // Animate particles
      particlesMesh.rotation.y = elapsedTime * 0.05;
      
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
      if (renderer) {
        renderer.dispose();
      }
      canGeometry.dispose();
      canMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
