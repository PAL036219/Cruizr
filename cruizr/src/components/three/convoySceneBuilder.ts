import * as THREE from "three";
import { CRUIZR_PALETTE, type ConvoyChapterId } from "./types";

export interface ConvoySceneUpdateArgs {
  time: number;
  progress: number;
  chapterId: ConvoyChapterId;
  localProgress: number;
  reducedMotion: boolean;
}

export interface ConvoyWorldHandle {
  group: THREE.Group;
  roadCurve: THREE.CatmullRomCurve3;
  leadPosition: THREE.Vector3;
  sosPosition: THREE.Vector3;
  update: (args: ConvoySceneUpdateArgs) => void;
  dispose: () => void;
}

interface RiderNode {
  mesh: THREE.Group;
  ring: THREE.Mesh;
  role: "lead" | "marshal" | "pack";
  baseOffset: number;
  lateralOffset: number;
  speedFactor: number;
  position: THREE.Vector3;
}

const ROAD_POINTS = [
  new THREE.Vector3(-28, 0.2, 52),
  new THREE.Vector3(-12, 0.35, 34),
  new THREE.Vector3(6, 0.5, 18),
  new THREE.Vector3(14, 0.7, 2),
  new THREE.Vector3(2, 0.9, -14),
  new THREE.Vector3(-14, 1.05, -28),
  new THREE.Vector3(-6, 1.2, -46),
  new THREE.Vector3(16, 1.35, -62),
];

function createRoadRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  halfWidth: number,
  yOffset = 0.06
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();

    const leftPt = pt.clone().addScaledVector(right, -halfWidth);
    const rightPt = pt.clone().addScaledVector(right, halfWidth);

    positions.push(leftPt.x, leftPt.y + yOffset, leftPt.z);
    positions.push(rightPt.x, rightPt.y + yOffset, rightPt.z);

    uvs.push(0, t * 20);
    uvs.push(1, t * 20);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createRoadRailGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  lateralOffset: number,
  yOffset = 0.14
): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
    pts.push(pt.clone().addScaledVector(right, lateralOffset).add(new THREE.Vector3(0, yOffset, 0)));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

function createMotorcycleMesh(
  role: "lead" | "marshal" | "pack",
  disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] }
): { mesh: THREE.Group; ring: THREE.Mesh } {
  const colorHex =
    role === "lead"
      ? CRUIZR_PALETTE.orange
      : role === "marshal"
        ? CRUIZR_PALETTE.cyan
        : "#E2E8F0";
  const accentColor = new THREE.Color(colorHex);

  const riderGroup = new THREE.Group();

  // Chassis body (sleek futuristic motorcycle silhouette)
  const bodyGeo = new THREE.BoxGeometry(0.42, 0.5, 1.45);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: "#111827",
    metalness: 0.75,
    roughness: 0.28,
    emissive: accentColor,
    emissiveIntensity: role === "pack" ? 0.22 : 0.45,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.48;
  riderGroup.add(body);

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.14, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: "#090D16",
    roughness: 0.6,
    metalness: 0.3,
  });
  const frontWheel = new THREE.Mesh(wheelGeo, wheelMat);
  frontWheel.position.set(0, 0.28, 0.58);
  const rearWheel = new THREE.Mesh(wheelGeo, wheelMat);
  rearWheel.position.set(0, 0.28, -0.58);
  riderGroup.add(frontWheel, rearWheel);

  // Rider silhouette + glowing helmet visor beacon
  const torsoGeo = new THREE.CapsuleGeometry(0.19, 0.38, 6, 10);
  const torsoMat = new THREE.MeshStandardMaterial({
    color: "#1E293B",
    roughness: 0.5,
  });
  const torso = new THREE.Mesh(torsoGeo, torsoMat);
  torso.position.set(0, 0.96, -0.08);
  torso.rotation.x = 0.28;
  riderGroup.add(torso);

  const beaconGeo = new THREE.SphereGeometry(role === "lead" ? 0.2 : 0.15, 14, 14);
  const beaconMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.95,
  });
  const beacon = new THREE.Mesh(beaconGeo, beaconMat);
  beacon.position.set(0, 1.38, 0.08);
  riderGroup.add(beacon);

  // Tail light glow bar
  const tailGeo = new THREE.BoxGeometry(0.32, 0.08, 0.06);
  const tailMat = new THREE.MeshBasicMaterial({
    color: role === "lead" ? CRUIZR_PALETTE.orange : CRUIZR_PALETTE.rose,
  });
  const tail = new THREE.Mesh(tailGeo, tailMat);
  tail.position.set(0, 0.62, -0.74);
  riderGroup.add(tail);

  // Volumetric headlight cone beam for Lead & Marshal
  if (role === "lead" || role === "marshal") {
    const coneGeo = new THREE.ConeGeometry(1.6, 5.5, 18, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, 2.75);
    const coneMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: role === "lead" ? 0.18 : 0.11,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(0, 0.55, 0.72);
    riderGroup.add(cone);
    disposables.geometries.push(coneGeo);
    disposables.materials.push(coneMat);
  }

  // Ground radar halo ring
  const ringGeo = new THREE.RingGeometry(0.95, 1.15, 32);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: role === "lead" ? 0.65 : 0.4,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.08;
  riderGroup.add(ring);

  disposables.geometries.push(bodyGeo, wheelGeo, torsoGeo, beaconGeo, tailGeo, ringGeo);
  disposables.materials.push(bodyMat, wheelMat, torsoMat, beaconMat, tailMat, ringMat);

  return { mesh: riderGroup, ring };
}

/**
 * Creates the full 3D Western Ghats / Himalayan mountain pass, glowing winding
 * highway, animated 7-bike convoy, 0G CruizrMesh P2P arcs, radar pulse waves,
 * and High-G Crash SOS beacon pillar.
 */
export function buildConvoyWorld(): ConvoyWorldHandle {
  const group = new THREE.Group();
  const disposables = {
    geometries: [] as THREE.BufferGeometry[],
    materials: [] as THREE.Material[],
  };

  const roadCurve = new THREE.CatmullRomCurve3(ROAD_POINTS, false, "catmullrom", 0.5);

  // Pre-sample road points for carving the valley floor so terrain never clips road
  const roadSamples = roadCurve.getSpacedPoints(120);

  // 1. PROCEDURAL 3D MOUNTAIN TERRAIN (lighter mesh on mobile for smooth 60fps)
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
  const terrainSegs = isMobile ? 44 : 72;
  const terrainGeo = new THREE.PlaneGeometry(160, 160, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);

    let minDist = Infinity;
    let nearestRoadY = 0;
    for (let s = 0; s < roadSamples.length; s += 2) {
      const rp = roadSamples[s];
      const dx = x - rp.x;
      const dz = z - rp.z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d < minDist) {
        minDist = d;
        nearestRoadY = rp.y;
      }
    }

    // Smooth mountain ridgelines rising outside the road corridor
    const ridge1 = Math.sin(x * 0.085) * Math.cos(z * 0.07) * 5.2;
    const ridge2 = Math.sin(x * 0.19 + z * 0.13) * 2.1;
    const ridge3 = Math.cos(x * 0.04 - z * 0.06) * 4.5;
    const rawHeight = Math.abs(ridge1 + ridge2) + Math.max(0, ridge3);

    // Flat corridor near road (width ~5.5 units), smooth transition up into peaks
    const corridorBlend = THREE.MathUtils.smoothstep(minDist, 4.6, 20);
    const edgeLift = THREE.MathUtils.smoothstep(Math.abs(x), 26, 68) * 6.5;
    const y = THREE.MathUtils.lerp(nearestRoadY - 0.18, rawHeight + edgeLift + 0.8, corridorBlend);
    posAttr.setY(i, y);
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    color: "#0A101E",
    roughness: 0.92,
    metalness: 0.15,
    flatShading: true,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  group.add(terrainMesh);

  // Subtle glowing topographic wireframe overlay
  const wireGeo = new THREE.WireframeGeometry(terrainGeo);
  const wireMat = new THREE.LineBasicMaterial({
    color: CRUIZR_PALETTE.cyan,
    transparent: true,
    opacity: 0.07,
    depthWrite: false,
  });
  const terrainWire = new THREE.LineSegments(wireGeo, wireMat);
  terrainWire.position.y = 0.04;
  group.add(terrainWire);

  disposables.geometries.push(terrainGeo, wireGeo);
  disposables.materials.push(terrainMat, wireMat);

  // 2. GLOWING WINDING HIGHWAY
  const roadGeo = createRoadRibbonGeometry(roadCurve, 180, 2.8, 0.06);
  const roadMat = new THREE.MeshStandardMaterial({
    color: "#111622",
    roughness: 0.72,
    metalness: 0.25,
    side: THREE.DoubleSide,
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  group.add(roadMesh);

  const leftRailGeo = createRoadRailGeometry(roadCurve, 180, -2.75, 0.14);
  const rightRailGeo = createRoadRailGeometry(roadCurve, 180, 2.75, 0.14);
  const railMatOrange = new THREE.LineBasicMaterial({
    color: CRUIZR_PALETTE.orange,
    transparent: true,
    opacity: 0.75,
  });
  const railMatCyan = new THREE.LineBasicMaterial({
    color: CRUIZR_PALETTE.cyan,
    transparent: true,
    opacity: 0.7,
  });
  group.add(new THREE.Line(leftRailGeo, railMatOrange));
  group.add(new THREE.Line(rightRailGeo, railMatCyan));

  // Center dashed line
  const centerLineGeo = createRoadRailGeometry(roadCurve, 160, 0, 0.11);
  const centerLineMat = new THREE.LineDashedMaterial({
    color: "#94A3B8",
    dashSize: 1.6,
    gapSize: 1.8,
    transparent: true,
    opacity: 0.45,
  });
  const centerLine = new THREE.Line(centerLineGeo, centerLineMat);
  centerLine.computeLineDistances();
  group.add(centerLine);

  disposables.geometries.push(roadGeo, leftRailGeo, rightRailGeo, centerLineGeo);
  disposables.materials.push(roadMat, railMatOrange, railMatCyan, centerLineMat);

  // 2B. ROADSIDE GLOWING GUARD POSTS (amplifies depth & speed parallax)
  const postGeo = new THREE.BoxGeometry(0.14, 0.85, 0.14);
  const postMat = new THREE.MeshBasicMaterial({
    color: CRUIZR_PALETTE.orange,
    transparent: true,
    opacity: 0.72,
  });
  const postMatCyan = new THREE.MeshBasicMaterial({
    color: CRUIZR_PALETTE.cyan,
    transparent: true,
    opacity: 0.68,
  });
  const postUp = new THREE.Vector3(0, 1, 0);
  const postCount = 26;
  for (let i = 0; i < postCount; i++) {
    const t = i / (postCount - 1);
    const pt = roadCurve.getPointAt(t);
    const tan = roadCurve.getTangentAt(t).normalize();
    const sideVec = new THREE.Vector3().crossVectors(tan, postUp).normalize();
    const side = i % 2 === 0 ? -3.1 : 3.1;
    const post = new THREE.Mesh(postGeo, i % 2 === 0 ? postMat : postMatCyan);
    post.position.copy(pt).addScaledVector(sideVec, side);
    post.position.y += 0.44;
    group.add(post);
  }
  disposables.geometries.push(postGeo);
  disposables.materials.push(postMat, postMatCyan);

  // 3. ANIMATED 7-BIKE CONVOY
  const riderSpecs: Array<{
    role: "lead" | "marshal" | "pack";
    baseOffset: number;
    lateralOffset: number;
    speedFactor: number;
  }> = [
    { role: "lead", baseOffset: 0.0, lateralOffset: -0.55, speedFactor: 1 },
    { role: "marshal", baseOffset: -0.048, lateralOffset: 0.75, speedFactor: 1 },
    { role: "pack", baseOffset: -0.088, lateralOffset: -0.8, speedFactor: 1 },
    { role: "pack", baseOffset: -0.125, lateralOffset: 0.65, speedFactor: 1 },
    { role: "pack", baseOffset: -0.165, lateralOffset: -0.45, speedFactor: 1 },
    { role: "pack", baseOffset: -0.205, lateralOffset: 0.8, speedFactor: 1 },
    { role: "pack", baseOffset: -0.245, lateralOffset: -0.25, speedFactor: 1 },
  ];

  const riders: RiderNode[] = riderSpecs.map((spec) => {
    const { mesh, ring } = createMotorcycleMesh(spec.role, disposables);
    group.add(mesh);
    return {
      mesh,
      ring,
      role: spec.role,
      baseOffset: spec.baseOffset,
      lateralOffset: spec.lateralOffset,
      speedFactor: spec.speedFactor,
      position: new THREE.Vector3(),
    };
  });

  // 3B. GLOWING LIGHT TRAILS BEHIND EVERY BIKE
  const trailSegments = 16;
  const trails: Array<{ line: THREE.Line; material: THREE.LineBasicMaterial; lateralOffset: number }> = [];
  riderSpecs.forEach((spec) => {
    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((trailSegments + 1) * 3), 3));
    const tColor =
      spec.role === "lead"
        ? CRUIZR_PALETTE.orange
        : spec.role === "marshal"
          ? CRUIZR_PALETTE.cyan
          : "#F43F5E";
    const tMat = new THREE.LineBasicMaterial({
      color: tColor,
      transparent: true,
      opacity: spec.role === "lead" ? 0.78 : spec.role === "marshal" ? 0.65 : 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const tLine = new THREE.Line(tGeo, tMat);
    group.add(tLine);
    trails.push({ line: tLine, material: tMat, lateralOffset: spec.lateralOffset });
    disposables.geometries.push(tGeo);
    disposables.materials.push(tMat);
  });

  // 4. 0G CRUIZRMESH™ P2P ARC LINKS BETWEEN BIKES
  const meshArcs: Array<{ line: THREE.Line; material: THREE.LineBasicMaterial; a: number; b: number }> = [];
  const linkPairs: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [0, 2],
  ];
  linkPairs.forEach(([a, b], idx) => {
    const arcGeo = new THREE.BufferGeometry();
    const initialPts = new Float32Array(25 * 3);
    arcGeo.setAttribute("position", new THREE.BufferAttribute(initialPts, 3));
    const arcMat = new THREE.LineBasicMaterial({
      color: idx % 2 === 0 ? CRUIZR_PALETTE.orange : CRUIZR_PALETTE.cyan,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(arcGeo, arcMat);
    group.add(line);
    meshArcs.push({ line, material: arcMat, a, b });
    disposables.geometries.push(arcGeo);
    disposables.materials.push(arcMat);
  });

  // 5. LIVE CONVOY RADAR EXPANDING RINGS
  const radarRings: Array<{ mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; phase: number }> = [];
  for (let i = 0; i < 3; i++) {
    const rGeo = new THREE.RingGeometry(0.9, 1.15, 64);
    rGeo.rotateX(-Math.PI / 2);
    const rMat = new THREE.MeshBasicMaterial({
      color: CRUIZR_PALETTE.cyan,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const rMesh = new THREE.Mesh(rGeo, rMat);
    rMesh.position.y = 0.28;
    group.add(rMesh);
    radarRings.push({ mesh: rMesh, material: rMat, phase: i / 3 });
    disposables.geometries.push(rGeo);
    disposables.materials.push(rMat);
  }

  // 6. HIGH-G CRASH SOS SHOCKWAVE PILLAR & RINGS
  const sosGroup = new THREE.Group();
  const pillarGeo = new THREE.CylinderGeometry(0.32, 1.1, 18, 20, 1, true);
  pillarGeo.translate(0, 9, 0);
  const pillarMat = new THREE.MeshBasicMaterial({
    color: CRUIZR_PALETTE.rose,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sosPillar = new THREE.Mesh(pillarGeo, pillarMat);
  sosGroup.add(sosPillar);

  const sosRingGeo = new THREE.RingGeometry(0.8, 1.25, 48);
  sosRingGeo.rotateX(-Math.PI / 2);
  const sosRingMat = new THREE.MeshBasicMaterial({
    color: CRUIZR_PALETTE.rose,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sosRing = new THREE.Mesh(sosRingGeo, sosRingMat);
  sosRing.position.y = 0.22;
  sosGroup.add(sosRing);

  group.add(sosGroup);
  disposables.geometries.push(pillarGeo, sosRingGeo);
  disposables.materials.push(pillarMat, sosRingMat);

  // 7. AMBIENT ATMOSPHERIC PARTICLES / STARS
  const particleCount = 280;
  const particlePos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    particlePos[i * 3] = (Math.random() - 0.5) * 140;
    particlePos[i * 3 + 1] = 2 + Math.random() * 34;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 140;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: "#E2E8F0",
    size: 0.22,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  group.add(particles);
  disposables.geometries.push(particleGeo);
  disposables.materials.push(particleMat);

  // Reusable math vectors
  const up = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  const nextTangent = new THREE.Vector3();
  const right = new THREE.Vector3();
  const leadPosition = new THREE.Vector3();
  const sosPosition = new THREE.Vector3();

  const update = ({ time, progress, chapterId, reducedMotion }: ConvoySceneUpdateArgs) => {
    const cruiseLoop = reducedMotion ? 0.48 : (time * 0.022 + progress * 0.42) % 0.72 + 0.26;

    // Update each bike along the highway spline with realistic turn banking
    riders.forEach((rider, idx) => {
      const t = THREE.MathUtils.clamp(cruiseLoop + rider.baseOffset, 0.02, 0.98);
      const pt = roadCurve.getPointAt(t);
      roadCurve.getTangentAt(t, tangent).normalize();
      roadCurve.getTangentAt(Math.min(0.99, t + 0.02), nextTangent).normalize();
      right.crossVectors(tangent, up).normalize();

      rider.position.copy(pt).addScaledVector(right, rider.lateralOffset);
      rider.mesh.position.copy(rider.position);

      const lookTarget = rider.position.clone().add(tangent);
      rider.mesh.lookAt(lookTarget);

      // Subtle lean angle based on road curvature
      const curvature = tangent.x * nextTangent.z - tangent.z * nextTangent.x;
      rider.mesh.rotation.z = THREE.MathUtils.clamp(curvature * 14, -0.32, 0.32);

      // Subtle pulse on each bike's ground radar halo
      const ringPulse = reducedMotion ? 1 : 1 + Math.sin(time * 2.8 + idx) * 0.12;
      rider.ring.scale.set(ringPulse, ringPulse, 1);

      if (idx === 0) leadPosition.copy(rider.position);
      if (idx === 2) sosPosition.copy(rider.position);

      // Update glowing light trail ribbon behind this rider
      const trail = trails[idx];
      const tPos = trail.line.geometry.attributes.position as THREE.BufferAttribute;
      for (let s = 0; s <= trailSegments; s++) {
        const backT = THREE.MathUtils.clamp(t - (s / trailSegments) * 0.055, 0.01, 0.99);
        const bp = roadCurve.getPointAt(backT);
        roadCurve.getTangentAt(backT, nextTangent).normalize();
        const bRight = right.crossVectors(nextTangent, up).normalize();
        bp.addScaledVector(bRight, trail.lateralOffset);
        tPos.setXYZ(s, bp.x, bp.y + 0.56, bp.z);
      }
      tPos.needsUpdate = true;
    });

    // Update 0G CruizrMesh P2P arcs
    const meshTargetOpacity =
      chapterId === "intercom" ? 0.88 : chapterId === "hero" ? 0.32 : chapterId === "radar" ? 0.28 : 0.12;
    meshArcs.forEach((arc, i) => {
      arc.material.opacity = THREE.MathUtils.lerp(arc.material.opacity, meshTargetOpacity, 0.08);
      const pA = riders[arc.a].position;
      const pB = riders[arc.b].position;
      const pos = arc.line.geometry.attributes.position as THREE.BufferAttribute;
      const arcHeight = 1.65 + (reducedMotion ? 0 : Math.sin(time * 4 + i * 1.1) * 0.38);

      for (let s = 0; s <= 24; s++) {
        const u = s / 24;
        const x = THREE.MathUtils.lerp(pA.x, pB.x, u);
        const z = THREE.MathUtils.lerp(pA.z, pB.z, u);
        const y = THREE.MathUtils.lerp(pA.y + 1.25, pB.y + 1.25, u) + Math.sin(u * Math.PI) * arcHeight;
        pos.setXYZ(s, x, y, z);
      }
      pos.needsUpdate = true;
    });

    // Update sweeping cyan radar rings
    const radarActive = chapterId === "radar" ? 1 : chapterId === "outro" ? 0.45 : 0.15;
    radarRings.forEach((r) => {
      const cycle = reducedMotion ? 0.45 : (time * 0.32 + r.phase) % 1;
      const scale = 1.5 + cycle * 24;
      r.mesh.position.set(leadPosition.x, leadPosition.y + 0.18, leadPosition.z);
      r.mesh.scale.set(scale, scale, 1);
      r.material.opacity = (1 - cycle) * 0.52 * radarActive;
    });

    // Update High-G Crash SOS pillar & shockwave
    const sosActive = chapterId === "safety" ? 1 : 0;
    sosGroup.position.copy(sosPosition);
    const sosPulse = reducedMotion ? 0.5 : (time * 1.1) % 1;
    pillarMat.opacity = THREE.MathUtils.lerp(
      pillarMat.opacity,
      sosActive * (0.34 + Math.sin(time * 6) * 0.12),
      0.1
    );
    sosRing.scale.set(1 + sosPulse * 14, 1 + sosPulse * 14, 1);
    sosRingMat.opacity = sosActive * (1 - sosPulse) * 0.85;

    // Gentle terrain wireframe color tint per chapter
    const wireColorTarget =
      chapterId === "safety"
        ? CRUIZR_PALETTE.rose
        : chapterId === "garage"
          ? CRUIZR_PALETTE.emerald
          : chapterId === "heatmap"
            ? CRUIZR_PALETTE.amber
            : chapterId === "intercom"
              ? CRUIZR_PALETTE.orange
              : CRUIZR_PALETTE.cyan;
    wireMat.color.lerp(new THREE.Color(wireColorTarget), 0.05);
    wireMat.opacity = chapterId === "radar" || chapterId === "heatmap" ? 0.14 : 0.075;

    // Slow drift of atmospheric dust/stars
    if (!reducedMotion) {
      particles.rotation.y = time * 0.008;
    }
  };

  const dispose = () => {
    disposables.geometries.forEach((g) => g.dispose());
    disposables.materials.forEach((m) => m.dispose());
  };

  return { group, roadCurve, leadPosition, sosPosition, update, dispose };
}
