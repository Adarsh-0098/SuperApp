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
    const geometry = new THREE.CylinderGeometry(0.5, 0.5, 4, 32);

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

    const sections = document.querySelectorAll('.info-section');
    if (sections.length > 0) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.info-sections-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(canGroup.position, { x: 0, y: 0, z: 0 }, 0)
        .to(canGroup.rotation, { x: 0, y: 0, z: 0 }, 0)

      // Section 1: Problem
      .to(canGroup.position, { x: 3.5, y: 0, z: 2 }, 'problem')
      .to(canGroup.rotation, { x: Math.PI / 4, y: -Math.PI / 6 }, 'problem')

      // Section 2: Solution
      .to(canGroup.position, { x: -3.5, y: -1, z: 1 }, 'solution')
      .to(canGroup.rotation, { x: -Math.PI / 8, y: Math.PI / 4 }, 'solution')

      // Section 3: Features
      .to(canGroup.position, { x: 0, y: 1, z: 3 }, 'features_start')
      .to(canGroup.rotation, { x: 0, y: 0, z: 0 }, 'features_start')

      // Feature 1
      .to(canGroup.position, { x: 4, y: 0, z: 0 }, 'feature1')
      .to(canGroup.rotation, { y: -Math.PI / 2.2 }, 'feature1')
      
      // Feature 2
      .to(canGroup.position, { x: -4, y: 0, z: 0 }, 'feature2')
      .to(canGroup.rotation, { y: Math.PI / 2.2 }, 'feature2')
      
      // Feature 3
      .to(canGroup.position, { x: 4, y: -2, z: 1 }, 'feature3')
      .to(canGroup.rotation, { y: -Math.PI / 1.8 }, 'feature3')
      
      // Feature 4
      .to(canGroup.position, { x: -4, y: -2, z: 1 }, 'feature4')
      .to(canGroup.rotation, { y: Math.PI / 1.8 }, 'feature4')
      
      .to({}, { duration: 0.1 }); // Empty tween to ensure the timeline completes
    }


    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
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
      if(ScrollTrigger.getById('scroll-timeline')) {
        ScrollTrigger.getById('scroll-timeline')?.kill();
      }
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
