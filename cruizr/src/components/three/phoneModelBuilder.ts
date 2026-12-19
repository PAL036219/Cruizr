import * as THREE from "three";
import { createPhoneScreenRenderer } from "./phoneScreenRenderer";
import { CRUIZR_PALETTE, type ConvoyChapterId } from "./types";

export interface PhoneModelHandle {
  group: THREE.Group;
  update: (args: {
    time: number;
    chapterId: ConvoyChapterId;
    reducedMotion: boolean;
  }) => void;
  dispose: () => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Builds the sleek floating 3D titanium smartphone with beveled chassis,
 * side hardware buttons, rear triple camera island, accent rim halo, and
 * a live CanvasTexture screen updated per chapter.
 */
export function buildPhoneModel(): PhoneModelHandle {
  const group = new THREE.Group();
  const disposables = {
    geometries: [] as THREE.BufferGeometry[],
    materials: [] as THREE.Material[],
  };

  const phoneW = 2.68;
  const phoneH = 5.56;
  const phoneDepth = 0.19;
  const cornerR = 0.36;

  // 1. Titanium Chassis Body
  const bodyShape = createRoundedRectShape(phoneW, phoneH, cornerR);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: phoneDepth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.045,
    bevelThickness: 0.045,
  });
  bodyGeo.center();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: "#1B1E2A",
    metalness: 0.88,
    roughness: 0.24,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  group.add(bodyMesh);

  // 2. Subtle Glowing Accent Rim Outline
  const rimShape = createRoundedRectShape(phoneW + 0.06, phoneH + 0.06, cornerR + 0.03);
  const rimPts = rimShape.getPoints(64).map((p) => new THREE.Vector3(p.x, p.y, 0));
  rimPts.push(rimPts[0].clone());
  const rimGeo = new THREE.BufferGeometry().setFromPoints(rimPts);
  const rimMat = new THREE.LineBasicMaterial({
    color: CRUIZR_PALETTE.orange,
    transparent: true,
    opacity: 0.65,
  });
  const rimFront = new THREE.Line(rimGeo, rimMat);
  rimFront.position.z = phoneDepth / 2 + 0.05;
  group.add(rimFront);

  // 3. Hardware Side Buttons
  const btnMat = new THREE.MeshStandardMaterial({
    color: "#3F455A",
    metalness: 0.9,
    roughness: 0.22,
  });
  const powerBtnGeo = new THREE.BoxGeometry(0.05, 0.72, 0.08);
  const powerBtn = new THREE.Mesh(powerBtnGeo, btnMat);
  powerBtn.position.set(phoneW / 2 + 0.06, 0.55, 0);

  const volUpGeo = new THREE.BoxGeometry(0.05, 0.48, 0.08);
  const volUp = new THREE.Mesh(volUpGeo, btnMat);
  volUp.position.set(-phoneW / 2 - 0.06, 0.92, 0);

  const volDown = new THREE.Mesh(volUpGeo, btnMat);
  volDown.position.set(-phoneW / 2 - 0.06, 0.3, 0);
  group.add(powerBtn, volUp, volDown);

  // 4. Rear Camera Island (visible during angled orbits)
  const camIslandShape = createRoundedRectShape(0.95, 1.05, 0.2);
  const camIslandGeo = new THREE.ExtrudeGeometry(camIslandShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 2,
  });
  camIslandGeo.center();
  const camIslandMat = new THREE.MeshStandardMaterial({
    color: "#11131C",
    metalness: 0.8,
    roughness: 0.2,
  });
  const camIsland = new THREE.Mesh(camIslandGeo, camIslandMat);
  camIsland.position.set(-0.62, 1.85, -phoneDepth / 2 - 0.06);
  group.add(camIsland);

  const lensGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20);
  lensGeo.rotateX(Math.PI / 2);
  const lensMat = new THREE.MeshStandardMaterial({
    color: "#0A0F1D",
    metalness: 0.95,
    roughness: 0.08,
  });
  const lensPositions = [
    [-0.82, 2.08],
    [-0.82, 1.62],
    [-0.42, 1.85],
  ];
  lensPositions.forEach(([lx, ly]) => {
    const lens = new THREE.Mesh(lensGeo, lensMat);
    lens.position.set(lx, ly, -phoneDepth / 2 - 0.1);
    group.add(lens);
  });

  // 5. High-DPI Dynamic Canvas Screen Plane
  const screenRenderer = createPhoneScreenRenderer();
  const screenGeo = new THREE.PlaneGeometry(phoneW - 0.12, phoneH - 0.12);
  const screenMat = new THREE.MeshBasicMaterial({
    map: screenRenderer.texture,
    transparent: true,
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = phoneDepth / 2 + 0.048;
  group.add(screenMesh);

  // 6. Soft Glowing Aura Halo Behind Phone (chapter-tinted depth separation)
  const haloCanvas = document.createElement("canvas");
  haloCanvas.width = 256;
  haloCanvas.height = 512;
  const hctx = haloCanvas.getContext("2d")!;
  const hGrad = hctx.createRadialGradient(128, 256, 20, 128, 256, 220);
  hGrad.addColorStop(0, "rgba(255,255,255,0.42)");
  hGrad.addColorStop(0.5, "rgba(255,255,255,0.14)");
  hGrad.addColorStop(1, "rgba(255,255,255,0)");
  hctx.fillStyle = hGrad;
  hctx.fillRect(0, 0, 256, 512);
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  const haloGeo = new THREE.PlaneGeometry(phoneW * 2.15, phoneH * 1.55);
  const haloMat = new THREE.MeshBasicMaterial({
    map: haloTex,
    color: CRUIZR_PALETTE.orange,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  haloMesh.position.z = -phoneDepth / 2 - 0.35;
  group.add(haloMesh);

  // Initial screen render so first frame is never blank
  screenRenderer.render("hero", 0);

  disposables.geometries.push(bodyGeo, rimGeo, powerBtnGeo, volUpGeo, camIslandGeo, lensGeo, screenGeo, haloGeo);
  disposables.materials.push(bodyMat, rimMat, btnMat, camIslandMat, lensMat, screenMat, haloMat);

  const update = ({
    time,
    chapterId,
    reducedMotion,
  }: {
    time: number;
    chapterId: ConvoyChapterId;
    reducedMotion: boolean;
  }) => {
    const targetRim =
      chapterId === "safety"
        ? CRUIZR_PALETTE.rose
        : chapterId === "radar"
          ? CRUIZR_PALETTE.cyan
          : chapterId === "garage"
            ? CRUIZR_PALETTE.emerald
            : chapterId === "heatmap"
              ? CRUIZR_PALETTE.amber
              : CRUIZR_PALETTE.orange;
    const targetColor = new THREE.Color(targetRim);
    rimMat.color.lerp(targetColor, 0.08);
    haloMat.color.lerp(targetColor, 0.06);
    haloMat.opacity = reducedMotion ? 0.38 : 0.34 + Math.sin(time * 2.2) * 0.08;
    screenRenderer.render(chapterId, reducedMotion ? 0 : time);
  };

  const dispose = () => {
    screenRenderer.dispose();
    haloTex.dispose();
    disposables.geometries.forEach((g) => g.dispose());
    disposables.materials.forEach((m) => m.dispose());
  };

  return { group, update, dispose };
}
