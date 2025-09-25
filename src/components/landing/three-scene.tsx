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

    // Stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 10000;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 100;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);


    const canGroup = new THREE.Group();
    const geometry = new THREE.CylinderGeometry(0.8, 0.8, 4, 32);

    const material = new THREE.MeshStandardMaterial({
      color: '#7DF9FF',
      metalness: 0.9,
      roughness: 0.1,
      emissive: '#7DF9FF',
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.8
    });
    const can = new THREE.Mesh(geometry, material);
    canGroup.add(can);
    
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: '#7DF9FF',
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
    wireframe.scale.set(1.001, 1.001, 1.001);
    canGroup.add(wireframe);

    scene.add(canGroup);
    canGroup.position.x = -5; // Start can on the left
    canGroup.rotation.x = 0.2;
    canGroup.rotation.z = -0.1;
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(getComputedStyle(document.documentElement).getPropertyValue('--primary'), 100, 100);
    pointLight.position.set(2, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(getComputedStyle(document.documentElement).getPropertyValue('--accent'), 50, 100);
    pointLight2.position.set(-5, -3, 3);
    scene.add(pointLight2);

    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const newPrimaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
                const newAccentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent');
                pointLight.color = new THREE.Color(newPrimaryColor);
                pointLight2.color = new THREE.Color(newAccentColor);
                material.color = new THREE.Color(newPrimaryColor);
                material.emissive = new THREE.Color(newPrimaryColor);
                wireframeMaterial.color = new THREE.Color(newPrimaryColor);
            }
        });
    });

    themeObserver.observe(document.documentElement, { attributes: true });
    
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

    tl.to(canGroup.position, { x: 5 }) // Move can from left to right
      .to(canGroup.rotation, { x: -0.5, z: 0.2 }, 0);

    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
      canGroup.position.y += Math.sin(elapsedTime * 0.5) * 0.001;
      stars.rotation.y = elapsedTime * 0.01;
      stars.rotation.x = elapsedTime * 0.005;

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
      themeObserver.disconnect();
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      wireframeMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
