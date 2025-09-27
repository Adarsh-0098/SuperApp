
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { useAnimation } from '@/context/animation-context';

class ShootingStar {
  mesh: THREE.Mesh;
  trail: THREE.Mesh[];
  velocity: THREE.Vector3;
  lifespan: number;
  maxLifespan: number;
  scene: THREE.Scene;
  isExploded: boolean;
  explosionParticles: THREE.Points | null;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    const starColor = [0xffffff, 0xaaaaff, 0xffaaff, 0xffffaa][Math.floor(Math.random() * 4)];
    const geometry = new THREE.SphereGeometry(0.05, 16, 16);
    const material = new THREE.MeshBasicMaterial({ color: starColor });
    this.mesh = new THREE.Mesh(geometry, material);

    this.trail = [];
    for (let i = 0; i < 15; i++) {
      const trailMaterial = new THREE.MeshBasicMaterial({
        color: starColor,
        transparent: true,
        opacity: 0.5 - i * 0.03,
      });
      const trailSegment = new THREE.Mesh(new THREE.SphereGeometry(0.04 - i * 0.002, 8, 8), trailMaterial);
      this.trail.push(trailSegment);
      this.scene.add(trailSegment);
    }
    
    const startX = Math.random() * 20 - 10;
    const startY = Math.random() * 10 + 5; // Start from top
    this.mesh.position.set(startX, startY, Math.random() * -20);
    this.trail.forEach(seg => seg.position.copy(this.mesh.position));

    const speed = Math.random() * 0.1 + 0.05;
    this.velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 0.5,
      -1,
      0
    ).normalize().multiplyScalar(speed);

    this.maxLifespan = 300;
    this.lifespan = this.maxLifespan;
    this.isExploded = false;
    this.explosionParticles = null;

    scene.add(this.mesh);
  }

  update() {
    if (this.isExploded) {
      this.updateExplosion();
      return;
    }
    
    this.lifespan--;

    for (let i = this.trail.length - 1; i > 0; i--) {
      this.trail[i].position.copy(this.trail[i - 1].position);
    }
    this.trail[0].position.copy(this.mesh.position);

    this.mesh.position.add(this.velocity);

    const opacity = this.lifespan / this.maxLifespan;
    (this.mesh.material as THREE.MeshBasicMaterial).opacity = opacity;
    this.trail.forEach((seg, i) => {
      (seg.material as THREE.MeshBasicMaterial).opacity = (0.5 - i * 0.03) * opacity;
    });
  }

  isDead() {
    return this.lifespan <= 0;
  }

  explode() {
    if (this.isExploded) return;
    this.isExploded = true;
    this.lifespan = 60; // Explosion duration

    // Hide original mesh and trail
    this.mesh.visible = false;
    this.trail.forEach(seg => seg.visible = false);
    
    // Create explosion particles
    const particleCount = 100;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleMaterial = new THREE.PointsMaterial({
        color: (this.mesh.material as THREE.MeshBasicMaterial).color,
        size: 0.08,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = this.mesh.position.x;
        positions[i3 + 1] = this.mesh.position.y;
        positions[i3 + 2] = this.mesh.position.z;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const velocities = [];
    for (let i = 0; i < particleCount; i++) {
        velocities.push(
            new THREE.Vector3(
                (Math.random() - 0.5) * 0.2,
                (Math.random() - 0.5) * 0.2,
                (Math.random() - 0.5) * 0.2
            )
        );
    }
    (particlesGeometry as any).velocities = velocities;

    this.explosionParticles = new THREE.Points(particlesGeometry, particleMaterial);
    this.scene.add(this.explosionParticles);
  }

  updateExplosion() {
    if (!this.explosionParticles) return;
    this.lifespan--;
    const positions = this.explosionParticles.geometry.attributes.position.array as Float32Array;
    const velocities = (this.explosionParticles.geometry as any).velocities;
    
    for (let i = 0; i < positions.length / 3; i++) {
      const i3 = i * 3;
      positions[i3] += velocities[i].x;
      positions[i3+1] += velocities[i].y;
      positions[i3+2] += velocities[i].z;
    }
    this.explosionParticles.geometry.attributes.position.needsUpdate = true;
    (this.explosionParticles.material as THREE.PointsMaterial).opacity = this.lifespan / 60;
  }

  destroy() {
    this.scene.remove(this.mesh);
    this.trail.forEach(seg => this.scene.remove(seg));
    if (this.explosionParticles) {
      this.scene.remove(this.explosionParticles);
      this.explosionParticles.geometry.dispose();
      (this.explosionParticles.material as THREE.Material).dispose();
    }
    (this.mesh.geometry as THREE.SphereGeometry).dispose();
    (this.mesh.material as THREE.MeshBasicMaterial).dispose();
    this.trail.forEach(seg => {
      (seg.geometry as THREE.SphereGeometry).dispose();
      (seg.material as THREE.MeshBasicMaterial).dispose();
    });
  }
}


const ThreeScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isAnimating, stopAnimation } = useAnimation();
  const animationRef = useRef<gsap.core.Timeline>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const shootingStars = useRef<ShootingStar[]>([]);
  const lastSpawnTime = useRef(0);
  const raycaster = useRef(new THREE.Raycaster());
  const mouse = useRef(new THREE.Vector2());
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Galaxy Generation
    const particlesCount = 7000;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);
    const sizes = new Float32Array(particlesCount);
    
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

      sizes[i] = Math.random() * 1.5 + 0.5;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // GSAP Animation Timeline
    const tl = gsap.timeline({ paused: true, onComplete: stopAnimation });
    tl.to(camera.position, { z: -15, duration: 3, ease: 'power2.inOut' });
    animationRef.current = tl;

    // Mouse listeners for interaction
    const handleMouseDown = (event: MouseEvent) => {
        if (!isAnimating) return;

        mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.current.setFromCamera(mouse.current, camera);
        const intersects = raycaster.current.intersectObjects(shootingStars.current.map(s => s.mesh));

        if (intersects.length > 0) {
            const intersectedMesh = intersects[0].object as THREE.Mesh;
            const star = shootingStars.current.find(s => s.mesh === intersectedMesh);
            if (star) {
                star.explode();
            }
        }
    };
    window.addEventListener('mousedown', handleMouseDown);

    // Animation loop
    const clock = new THREE.Clock();
    const tick = () => {
      const elapsedTime = clock.getElapsedTime();
      
      // Twinkle/rotate
      particles.rotation.y = elapsedTime * 0.02;

      // Shooting stars logic
      if (isAnimating) {
        if (elapsedTime - lastSpawnTime.current > Math.random() * 2 + 3) {
          shootingStars.current.push(new ShootingStar(scene));
          lastSpawnTime.current = elapsedTime;
        }
      }

      for (let i = shootingStars.current.length - 1; i >= 0; i--) {
        const star = shootingStars.current[i];
        star.update();
        if (star.isDead()) {
          star.destroy();
          shootingStars.current.splice(i, 1);
        }
      }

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
      window.removeEventListener('mousedown', handleMouseDown);
      shootingStars.current.forEach(star => star.destroy());
      shootingStars.current = [];
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      sceneRef.current?.clear();
    };
  }, [isAnimating, stopAnimation]); // Add dependencies

  useEffect(() => {
    if (isAnimating) {
      animationRef.current?.play();
      lastSpawnTime.current = performance.now() / 1000;
    } else {
      // Don't reverse the zoom, just stop spawning stars
      shootingStars.current.forEach(star => star.destroy());
      shootingStars.current = [];
    }
  }, [isAnimating]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

export default ThreeScene;

    