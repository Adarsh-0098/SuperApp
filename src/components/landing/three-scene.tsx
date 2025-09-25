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
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const canGroup = new THREE.Group();
    const geometry = new THREE.CylinderGeometry(1, 1, 3, 32);

    const material = new THREE.MeshStandardMaterial({
      color: '#0a2f3c',
      metalness: 0.8,
      roughness: 0.2,
      emissive: '#7DF9FF',
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.7
    });
    const can = new THREE.Mesh(geometry, material);
    canGroup.add(can);
    
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: '#7DF9FF',
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
    wireframe.scale.set(1.001, 1.001, 1.001);
    canGroup.add(wireframe);

    scene.add(canGroup);
    canGroup.rotation.x = 0.2;
    canGroup.rotation.z = -0.1;
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight('#7DF9FF', 100, 100);
    pointLight.position.set(2, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight('#39FF14', 50, 100);
    pointLight2.position.set(-5, -3, 3);
    scene.add(pointLight2);
    
    gsap.to(canGroup.rotation, {
      y: Math.PI * 2,
      duration: 30,
      repeat: -1,
      ease: 'none',
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    tl.to(canGroup.position, { y: -12 })
      .to(canGroup.rotation, { x: -0.5, z: 0.2 }, 0);

    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
      canGroup.position.y += Math.sin(elapsedTime * 0.5) * 0.001;

      renderer.render(scene, camera);
      window.requestAnimationFrame(tick);
    };
    tick();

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
      geometry.dispose();
      material.dispose();
      wireframeMaterial.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
