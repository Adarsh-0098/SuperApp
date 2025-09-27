"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ThreeScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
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

    // Mouse tracking
    const mouse = new THREE.Vector2();
    const handleMouseMove = (event: MouseEvent) => {
        // Normalize mouse position to range [-1, 1]
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);


    // Galaxy Generation
    const particlesCount = 50000;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);
    
    const colorInside = new THREE.Color('#3078d0'); // Blueish
    const colorOutside = new THREE.Color('#ffffff'); // White

    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 20;
      
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 40;
      positions[i3 + 2] = (Math.random() - 0.5) * 40;
      
      const mixedColor = colorInside.clone();
      mixedColor.lerp(colorOutside, radius / 20);

      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Cube Generation
    const cubeCount = 200;
    const cubeGroup = new THREE.Group();
    const cubeGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
    const cubeMaterial = new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
    });

    for (let i = 0; i < cubeCount; i++) {
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

        const scale = Math.random() * 0.5 + 0.5;
        cube.scale.set(scale, scale, scale);

        cube.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30
        );
        
        cube.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            0
        );
        
        cubeGroup.add(cube);
    }
    scene.add(cubeGroup);


    // Scroll-based camera animation
    gsap.to(camera.position, {
        z: -15,
        scrollTrigger: {
            trigger: ".info-sections-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
        }
    });

    // Animation loop
    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
      // Twinkle/rotate
      particles.rotation.y = elapsedTime * 0.02;
      cubeGroup.rotation.y = elapsedTime * 0.03;

      // Mouse Parallax Effect
      const parallaxX = mouse.x * 0.2;
      const parallaxY = -mouse.y * 0.2;
      
      particles.rotation.y += (parallaxX - particles.rotation.y) * 0.02;
      particles.rotation.x += (parallaxY - particles.rotation.x) * 0.02;

      cubeGroup.rotation.y += (parallaxX - cubeGroup.rotation.y) * 0.03;
      cubeGroup.rotation.x += (parallaxY - cubeGroup.rotation.x) * 0.03;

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

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      cubeGeometry.dispose();
      cubeMaterial.dispose();
      scene.remove(particles, cubeGroup);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
