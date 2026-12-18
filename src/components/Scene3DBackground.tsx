import { useEffect, useRef } from "react";
import * as THREE from "three";
import { portfolioConfig } from "../config/portfolio.config";
import type { HeroMode, ThemeId } from "../types/portfolio";

interface Scene3DBackgroundProps {
  theme: ThemeId;
  heroMode: HeroMode;
}

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(255, 255, 255, 0.7)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function Scene3DBackground({ theme, heroMode }: Scene3DBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<ThemeId>(theme);
  const heroModeRef = useRef<HeroMode>(heroMode);

  const refs = useRef<{
    scene?: THREE.Scene;
    primaryLight?: THREE.PointLight;
    rimLight?: THREE.PointLight;
    wireMat?: THREE.MeshBasicMaterial;
    ringMatA?: THREE.MeshBasicMaterial;
    ringMatB?: THREE.MeshBasicMaterial;
    particleMat?: THREE.PointsMaterial;
    shardMat?: THREE.MeshStandardMaterial;
  }>({});

  useEffect(() => {
    themeRef.current = theme;
    const tokens = portfolioConfig.themes[theme];
    const r = refs.current;
    if (!r.scene) return;

    const primaryColor = new THREE.Color(tokens.threePrimary);
    const secondaryColor = new THREE.Color(tokens.threeSecondary);
    const fogColor = new THREE.Color(tokens.threeFog);

    r.scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.048);
    if (r.primaryLight) r.primaryLight.color.copy(primaryColor);
    if (r.rimLight) r.rimLight.color.copy(secondaryColor);
    if (r.wireMat) r.wireMat.color.copy(primaryColor);
    if (r.ringMatA) r.ringMatA.color.copy(primaryColor);
    if (r.ringMatB) r.ringMatB.color.copy(secondaryColor);
    if (r.particleMat) r.particleMat.color.copy(secondaryColor);
    if (r.shardMat) r.shardMat.emissive.copy(primaryColor);
  }, [theme]);

  useEffect(() => {
    heroModeRef.current = heroMode;
  }, [heroMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }

    const tokens = portfolioConfig.themes[themeRef.current];
    const primaryColor = new THREE.Color(tokens.threePrimary);
    const secondaryColor = new THREE.Color(tokens.threeSecondary);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(new THREE.Color(tokens.threeFog).getHex(), 0.048);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 8.6);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const primaryLight = new THREE.PointLight(primaryColor, 38, 28, 1.5);
    primaryLight.position.set(4.5, 3.6, 5.2);
    scene.add(primaryLight);

    const rimLight = new THREE.PointLight(secondaryColor, 26, 26, 1.6);
    rimLight.position.set(-5.2, -3.2, 3.8);
    scene.add(rimLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(0, 6, 4);
    scene.add(dirLight);

    // Architectural Sculpted Core Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111118,
      metalness: 0.9,
      roughness: 0.22,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: primaryColor,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Dual Orbital Telemetry Rings
    const ringGeoA = new THREE.TorusGeometry(2.65, 0.015, 12, 120);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.48
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    coreGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.35, 0.01, 10, 140);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: 0.26
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    coreGroup.add(ringB);

    // Orbiting Precision Shards
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x191922,
      emissive: primaryColor,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.2
    });
    const shards: Array<{
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      yAmp: number;
    }> = [];
    for (let i = 0; i < 12; i++) {
      const shard = new THREE.Mesh(shardGeo, shardMat);
      const radius = 2.45 + (i % 4) * 0.52;
      const phase = (i / 12) * Math.PI * 2;
      shards.push({
        mesh: shard,
        radius,
        speed: 0.16 + (i % 3) * 0.08,
        phase,
        yAmp: 0.5 + (i % 4) * 0.28
      });
      coreGroup.add(shard);
    }

    // Layered Depth Particle Field
    const particleCount = 1350;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const rDist = 4 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = rDist * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = rDist * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i3 + 2] = rDist * Math.cos(phi) - 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.095,
      map: particleTex,
      color: secondaryColor,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    refs.current = {
      scene,
      primaryLight,
      rimLight,
      wireMat,
      ringMatA,
      ringMatB,
      particleMat,
      shardMat
    };

    // Mouse & Scroll tracking (zero React re-renders)
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollProgress = 0;
    let lerpedScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;
      lerpedScroll += (scrollProgress - lerpedScroll) * 0.07;

      const is3DOnly = heroModeRef.current === "3d-only";
      const timeScale = prefersReducedMotion ? 0.15 : 1;

      coreMesh.rotation.y = elapsed * 0.14 * timeScale + lerpedScroll * Math.PI * 2.2;
      coreMesh.rotation.x = elapsed * 0.09 * timeScale + lerpedScroll * 1.3;

      wireMesh.rotation.y = -elapsed * 0.1 * timeScale + lerpedScroll * 1.6;
      wireMesh.rotation.z = elapsed * 0.06 * timeScale;

      ringA.rotation.z = elapsed * 0.18 * timeScale + lerpedScroll * 2.0;
      ringB.rotation.z = -elapsed * 0.12 * timeScale - lerpedScroll * 1.4;

      shards.forEach((s) => {
        const angle = s.phase + elapsed * s.speed * timeScale + lerpedScroll * 3.1;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.5) * s.yAmp,
          Math.sin(angle) * s.radius
        );
        s.mesh.rotation.x += 0.01 * timeScale;
        s.mesh.rotation.y += 0.015 * timeScale;
      });

      particles.rotation.y = elapsed * 0.025 * timeScale + lerpedScroll * 0.85;
      particles.rotation.x = currentPointer.y * 0.08;

      // Subtle architectural fly-around so the core frames cards gracefully
      const waveX = Math.sin(lerpedScroll * Math.PI * 3.2) * 1.85;
      const targetCamX = waveX + currentPointer.x * 0.55;
      const targetCamY = 0.2 + currentPointer.y * 0.42 - lerpedScroll * 0.9;
      const baseZ = is3DOnly ? 6.8 : 8.8;
      const targetCamZ = baseZ - Math.sin(lerpedScroll * Math.PI * 2) * 1.4;

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(waveX * 0.25, -lerpedScroll * 0.5, 0);

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();

      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      refs.current = {};
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="scene-3d-canvas-wrap"
        aria-hidden="true"
      />
      <div className="scene-3d-vignette" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}
