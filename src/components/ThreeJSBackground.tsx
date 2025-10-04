import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeJSBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const coreGroupRef = useRef<THREE.Group>();
  const fragmentsRef = useRef<THREE.Mesh[]>([]);
  const mouseRef = useRef(new THREE.Vector2());
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // Základné nastavenie Three.js
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    camera.position.z = 5;

    // Uloženie referencií
    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;

    // "Kryštálové Jadro"
    const coreGroup = new THREE.Group();
    const fragments: THREE.Mesh[] = [];
    const fragmentGeometry = new THREE.IcosahedronGeometry(0.3, 0);
    const fragmentMaterial = new THREE.MeshPhysicalMaterial({
      metalness: 0.1,
      roughness: 0,
      transmission: 1,
      thickness: 0.5,
      ior: 2.33
    });

    for (let i = 0; i < 50; i++) {
      const mesh = new THREE.Mesh(fragmentGeometry, fragmentMaterial);
      const dist = 1 + Math.random();
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      mesh.position.setFromSphericalCoords(dist, phi, theta);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      
      // Uloženie pôvodnej pozície
      (mesh.userData as any).originalPosition = mesh.position.clone();
      
      coreGroup.add(mesh);
      fragments.push(mesh);
    }
    
    scene.add(coreGroup);
    coreGroupRef.current = coreGroup;
    fragmentsRef.current = fragments;

    // Osvetlenie
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1.5, 100);
    pointLight.position.set(2, 2, 4);
    scene.add(pointLight);

    // Interakcia myšou
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll observer
    const appContainer = document.getElementById('app-container');
    let observer: IntersectionObserver;

    if (appContainer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            const targetId = entry.target.id;
            if (targetId === 'anatomy-section' && entry.isIntersecting) {
              isTransitioningRef.current = true;
              entry.target.classList.add('visible');
              // "Explózia" jadra
              fragments.forEach(f => {
                const newPos = f.position.clone().multiplyScalar(20);
                gsapLikeTween(f.position, newPos, 1.5);
              });
              gsapLikeTween(coreGroup.rotation, {
                x: coreGroup.rotation.x + 2, 
                y: coreGroup.rotation.y + 2
              }, 1.5);
            } else if (targetId === 'landing-section' && entry.isIntersecting) {
              // Ešte väčšia explózia pre landing sekciu
              isTransitioningRef.current = true;
              entry.target.classList.add('visible');
              fragments.forEach(f => {
                const newPos = f.position.clone().multiplyScalar(40);
                gsapLikeTween(f.position, newPos, 2);
              });
              gsapLikeTween(coreGroup.rotation, {
                x: coreGroup.rotation.x + 4, 
                y: coreGroup.rotation.y + 4
              }, 2);
            } else if (targetId === 'hero-section' && entry.isIntersecting) {
              if (isTransitioningRef.current) {
                // Návrat
                fragments.forEach(f => {
                  const originalPos = (f.userData as any).originalPosition;
                  if (originalPos) gsapLikeTween(f.position, originalPos, 1.5);
                });
              }
              isTransitioningRef.current = false;
              const anatomySection = document.getElementById('anatomy-section');
              const landingSection = document.getElementById('landing-section');
              if (anatomySection) {
                anatomySection.classList.remove('visible');
              }
              if (landingSection) {
                landingSection.classList.remove('visible');
              }
            }
          });
        },
        { root: appContainer, threshold: 0.5 }
      );

      const heroSection = document.getElementById('hero-section');
      const anatomySection = document.getElementById('anatomy-section');
      const landingSection = document.getElementById('landing-section');
      
      if (heroSection) observer.observe(heroSection);
      if (anatomySection) observer.observe(anatomySection);
      if (landingSection) observer.observe(landingSection);
    }

    // Animačná slučka
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!isTransitioningRef.current && coreGroup) {
        coreGroup.rotation.y = elapsedTime * 0.2;
        coreGroup.rotation.x = elapsedTime * 0.1;
        // Jemné nakláňanie podľa myši
        coreGroup.rotation.y += (mouseRef.current.x * 0.5 - coreGroup.rotation.y) * 0.05;
        coreGroup.rotation.x += (-mouseRef.current.y * 0.5 - coreGroup.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Jednoduchá náhrada za GSAP pre plynulé prechody
  const gsapLikeTween = (target: any, endProps: any, duration: number) => {
    const startProps: any = {};
    for (let key in endProps) {
      startProps[key] = target[key];
    }
    let startTime: number | null = null;
    
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      for (let key in endProps) {
        target[key] = startProps[key] + (endProps[key] - startProps[key]) * (1 - Math.pow(1 - progress, 3)); // easeOutCubic
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  return <div id="webgl-canvas" ref={mountRef} />;
};

export default ThreeJSBackground;