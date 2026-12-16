"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { useTheme } from "@/lib/preferences";

function cssColorToHex(value: string, fallback: number): number {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return parseInt(trimmed.slice(1), 16);
  }
  return fallback;
}

export function GlassDonut() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    const reducedMotion = (() => {
      try {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch {
        return false;
      }
    })();

    const rootStyles = getComputedStyle(document.documentElement);
    const backgroundColor = cssColorToHex(
      rootStyles.getPropertyValue("--background"),
      theme === "dark" ? 0x070b14 : 0xf8fafc
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(backgroundColor);
    scene.fog = new THREE.Fog(backgroundColor, 12, 28);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.4);
    dirLight.position.set(-5, 5, 5);
    scene.add(dirLight);

    const backLight = new THREE.SpotLight(0x3b82f6, 8);
    backLight.position.set(5, 5, -5);
    backLight.lookAt(0, 0, 0);
    scene.add(backLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnvironment, 0.04).texture;
    scene.environment = envTexture;
    roomEnvironment.dispose?.();
    pmremGenerator.dispose();

    const geometry = new THREE.TorusGeometry(3.0, 1.2, 64, 128);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.1,
      transmission: 0.94,
      thickness: 3.5,
      ior: 1.5,
      attenuationColor: new THREE.Color(
        theme === "dark" ? 0x60a5fa : 0x2563eb
      ),
      attenuationDistance: 4.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      side: THREE.DoubleSide,
    });

    const donut = new THREE.Mesh(geometry, material);
    scene.add(donut);

    const applyLayout = () => {
      const containerWidth = container.clientWidth || 1;
      const containerHeight = container.clientHeight || 1;
      camera.aspect = containerWidth / containerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerWidth, containerHeight);

      if (containerWidth < 1024) {
        donut.position.set(0, 0.4, -3);
        donut.scale.setScalar(0.62);
      } else {
        donut.position.set(3.7, 0, 0);
        donut.scale.setScalar(0.9);
      }
      renderer.render(scene, camera);
    };

    const clock = new THREE.Clock();
    let animationId = 0;

    const renderFrame = () => {
      if (!document.hidden) {
        const time = clock.getElapsedTime();
        donut.rotation.x = time * 0.1;
        donut.rotation.y = time * 0.15;
        const scale = 1 + Math.sin(time * 2) * 0.02;
        const baseScale = donut.position.x === 3.7 ? 0.9 : 0.62;
        donut.scale.setScalar(baseScale * scale);
        renderer.render(scene, camera);
      }
    };

    const animate = () => {
      renderFrame();
      animationId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      applyLayout();
    };
    const handleVisibility = () => {
      clock.getDelta();
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    applyLayout();
    if (!reducedMotion) {
      animate();
    } else {
      renderer.render(scene, camera);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(animationId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-chart-5/10 blur-3xl" />
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}
