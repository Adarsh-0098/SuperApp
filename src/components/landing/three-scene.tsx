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

    // Products
    const productTypes = [
        {
            geometry: new THREE.BoxGeometry(1, 1.5, 0.75),
            material: new THREE.MeshStandardMaterial({ color: '#f9a825', metalness: 0.3, roughness: 0.7 }),
            scale: 1,
            yOffset: 1.5 / 2,
        },
        {
            geometry: new THREE.CylinderGeometry(0.4, 0.4, 1.8, 32),
            material: new THREE.MeshStandardMaterial({ color: '#2ecc71', metalness: 0.2, roughness: 0.5 }),
            scale: 1,
            yOffset: 1.8 / 2,
        },
        {
            geometry: new THREE.CylinderGeometry(0.6, 0.6, 1.2, 32),
            material: new THREE.MeshStandardMaterial({ color: '#e74c3c', metalness: 0.8, roughness: 0.2 }),
            scale: 1,
            yOffset: 1.2 / 2,
        },
        {
            geometry: new THREE.CylinderGeometry(0.7, 0.7, 0.8, 32),
            material: new THREE.MeshStandardMaterial({ color: '#3498db', metalness: 0.7, roughness: 0.3 }),
            scale: 1,
            yOffset: 0.8 / 2,
        }
    ];
    
    const products: THREE.Mesh[] = [];
    const productCount = 8;
    const beltWidth = 20;

    for (let i = 0; i < productCount; i++) {
      const productType = productTypes[Math.floor(Math.random() * productTypes.length)];
      const product = new THREE.Mesh(productType.geometry, productType.material);
      
      product.position.y = 0.1 + productType.yOffset;
      product.position.x = (i * (beltWidth / productCount)) - beltWidth / 2 + (Math.random() * 2 - 1);
      product.position.z = (Math.random() - 0.5) * 3;

      scene.add(product);
      products.push(product);
    }
    
    // Animation
    const clock = new THREE.Clock();
    const tick = () => {
      const speed = 1.5;

      // Animate products
      products.forEach(product => {
        product.position.x += speed * 0.01;
        product.rotation.y += 0.02;

        if (product.position.x > beltWidth / 2) {
          product.position.x = -beltWidth / 2;
          product.position.z = (Math.random() - 0.5) * 3;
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
      productTypes.forEach(p => {
          p.geometry.dispose();
          p.material.dispose();
      });
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;
