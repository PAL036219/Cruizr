import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildConvoyWorld } from "./convoySceneBuilder";
import { buildPhoneModel } from "./phoneModelBuilder";
import { CRUIZR_PALETTE, getActiveChapter, type ConvoyChapterId } from "./types";
import { getClampedDpr } from "./webglSupport";

interface ConvoyCanvas3DProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onChapterChange?: (chapterId: ConvoyChapterId, index: number) => void;
}

interface CameraKeyframe {
  pos: THREE.Vector3;
  look: THREE.Vector3;
  phoneOffset: THREE.Vector3;
  phoneRot: THREE.Euler;
  phoneScale: number;
  lightColor: string;
}

const KEYFRAMES: Record<ConvoyChapterId, CameraKeyframe> = {
  hero: {
    pos: new THREE.Vector3(24, 15, 42),
    look: new THREE.Vector3(0, 1.5, 4),
    phoneOffset: new THREE.Vector3(2.85, -0.08, -7.2),
    phoneRot: new THREE.Euler(0.04, -0.28, -0.02),
    phoneScale: 0.72,
    lightColor: CRUIZR_PALETTE.orange,
  },
  intercom: {
    pos: new THREE.Vector3(16, 6.2, 22),
    look: new THREE.Vector3(2, 1.6, 2),
    phoneOffset: new THREE.Vector3(2.95, 0.0, -6.9),
    phoneRot: new THREE.Euler(0.03, -0.24, 0.01),
    phoneScale: 0.76,
    lightColor: CRUIZR_PALETTE.orange,
  },
  radar: {
    pos: new THREE.Vector3(-18, 25, 20),
    look: new THREE.Vector3(2, 0.6, -4),
    phoneOffset: new THREE.Vector3(-2.95, 0.0, -6.9),
    phoneRot: new THREE.Euler(0.04, 0.24, -0.01),
    phoneScale: 0.76,
    lightColor: CRUIZR_PALETTE.cyan,
  },
  safety: {
    pos: new THREE.Vector3(19, 9.5, 10),
    look: new THREE.Vector3(-2, 2.2, -10),
    phoneOffset: new THREE.Vector3(2.95, 0.0, -6.9),
    phoneRot: new THREE.Euler(-0.02, -0.22, 0.03),
    phoneScale: 0.76,
    lightColor: CRUIZR_PALETTE.rose,
  },
  garage: {
    pos: new THREE.Vector3(-22, 12, -2),
    look: new THREE.Vector3(2, 1.4, -18),
    phoneOffset: new THREE.Vector3(-2.95, 0.0, -6.9),
    phoneRot: new THREE.Euler(0.03, 0.24, -0.01),
    phoneScale: 0.76,
    lightColor: CRUIZR_PALETTE.emerald,
  },
  heatmap: {
    pos: new THREE.Vector3(14, 28, 22),
    look: new THREE.Vector3(0, 0.6, -6),
    phoneOffset: new THREE.Vector3(2.95, 0.0, -6.9),
    phoneRot: new THREE.Euler(0.05, -0.24, 0.01),
    phoneScale: 0.76,
    lightColor: CRUIZR_PALETTE.amber,
  },
  outro: {
    pos: new THREE.Vector3(0, 22, 40),
    look: new THREE.Vector3(0, 1.5, -14),
    phoneOffset: new THREE.Vector3(0, 0.15, -9.2),
    phoneRot: new THREE.Euler(0.08, 0, 0),
    phoneScale: 0.56,
    lightColor: CRUIZR_PALETTE.orange,
  },
};

export function ConvoyCanvas3D({
  progressRef,
  reducedMotion,
  onChapterChange,
}: ConvoyCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene & atmospheric fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(CRUIZR_PALETTE.bgDeep);
    scene.fog = new THREE.FogExp2(CRUIZR_PALETTE.bgDeep, 0.0145);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 260);
    camera.position.copy(KEYFRAMES.hero.pos);
    scene.add(camera);

    const isInitialMobile = width < 1024;
    const renderer = new THREE.WebGLRenderer({
      antialias: !isInitialMobile,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getClampedDpr(isInitialMobile ? 1.25 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting rig
    const ambient = new THREE.AmbientLight("#64748B", 0.9);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight("#1E293B", "#07080D", 1.1);
    scene.add(hemi);

    const keyDir = new THREE.DirectionalLight("#FFFFFF", 1.65);
    keyDir.position.set(18, 34, 24);
    scene.add(keyDir);

    const accentPoint = new THREE.PointLight(CRUIZR_PALETTE.orange, 3.8, 70);
    accentPoint.position.set(8, 10, 12);
    scene.add(accentPoint);

    const cyanRim = new THREE.PointLight(CRUIZR_PALETTE.cyan, 2.4, 80);
    cyanRim.position.set(-16, 12, -16);
    scene.add(cyanRim);

    // Phone attached to camera rig so it always stays razor-sharp & framed
    const phone = buildPhoneModel();
    camera.add(phone.group);

    // Subtle key light attached to camera for titanium edge reflections
    const phoneFill = new THREE.DirectionalLight("#E2E8F0", 1.2);
    phoneFill.position.set(3, 4, 2);
    camera.add(phoneFill);

    // Build 3D mountain pass + live convoy world
    const world = buildConvoyWorld();
    scene.add(world.group);

    // Pointer parallax state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getClampedDpr(2));
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Smooth interpolated camera & phone state
    const currentLook = KEYFRAMES.hero.look.clone();
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const targetPhoneOffset = new THREE.Vector3();
    const targetColor = new THREE.Color(CRUIZR_PALETTE.orange);

    let lastChapterId: ConvoyChapterId | null = null;
    let smoothedProgress = progressRef.current;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth scroll progress damping
      smoothedProgress = THREE.MathUtils.lerp(smoothedProgress, progressRef.current, 0.085);
      const { chapter, index, localProgress } = getActiveChapter(smoothedProgress);

      if (chapter.id !== lastChapterId) {
        lastChapterId = chapter.id;
        onChapterChange?.(chapter.id, index);
      }

      // Smooth pointer parallax
      pointer.x = THREE.MathUtils.lerp(pointer.x, reducedMotion ? 0 : pointer.tx, 0.06);
      pointer.y = THREE.MathUtils.lerp(pointer.y, reducedMotion ? 0 : pointer.ty, 0.06);

      const kf = KEYFRAMES[chapter.id];
      const isCompact = (container.clientWidth || window.innerWidth) < 1024;

      // Camera glide + subtle mouse parallax
      targetPos.copy(kf.pos);
      targetPos.x += pointer.x * 1.8;
      targetPos.y += -pointer.y * 0.9;
      camera.position.lerp(targetPos, 0.055);

      targetLook.copy(kf.look);
      if (chapter.id === "safety") {
        targetLook.lerp(world.sosPosition, 0.28);
      }
      currentLook.lerp(targetLook, 0.06);
      camera.lookAt(currentLook);

      // Update world convoy + VFX
      world.update({
        time: elapsed,
        progress: smoothedProgress,
        chapterId: chapter.id,
        localProgress,
        reducedMotion,
      });

      // Responsive 3D phone framing (centered hero phone with overlapping editorial text on mobile)
      if (isCompact) {
        targetPhoneOffset.set(
          pointer.x * 0.08,
          -0.06 + (reducedMotion ? 0 : Math.sin(elapsed * 1.5) * 0.06),
          -8.3
        );
      } else {
        targetPhoneOffset.copy(kf.phoneOffset);
        targetPhoneOffset.x += pointer.x * 0.16;
        targetPhoneOffset.y +=
          -pointer.y * 0.12 + (reducedMotion ? 0 : Math.sin(elapsed * 1.6) * 0.08);
      }
      phone.group.position.lerp(targetPhoneOffset, 0.075);

      const targetScale = isCompact ? 0.66 : kf.phoneScale;
      const nextScale = THREE.MathUtils.lerp(phone.group.scale.x, targetScale, 0.08);
      phone.group.scale.setScalar(nextScale);

      const rotY = (isCompact ? -0.18 : kf.phoneRot.y) + pointer.x * 0.12;
      const rotX = (isCompact ? 0.04 : kf.phoneRot.x) + pointer.y * 0.08;
      phone.group.rotation.x = THREE.MathUtils.lerp(phone.group.rotation.x, rotX, 0.07);
      phone.group.rotation.y = THREE.MathUtils.lerp(phone.group.rotation.y, rotY, 0.07);
      phone.group.rotation.z = THREE.MathUtils.lerp(phone.group.rotation.z, kf.phoneRot.z, 0.07);

      phone.update({
        time: elapsed,
        chapterId: chapter.id,
        reducedMotion,
      });

      // Shift accent light color smoothly per chapter
      targetColor.set(kf.lightColor);
      accentPoint.color.lerp(targetColor, 0.05);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      world.dispose();
      phone.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onChapterChange, progressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Interactive 3D motorcycle convoy scene with live CRUIZR smartphone"
    />
  );
}
