import * as THREE from "three";
import { CRUIZR_PALETTE, type ConvoyChapterId } from "./types";

const W = 512;
const H = 1080;
const DPR = 2; // 1024x2160 Retina texture for razor-sharp 3D close-ups
const PAD = 28;
const INNER_W = W - PAD * 2;

const FONT_DISPLAY = '"SF Pro Display", Poppins, Inter, -apple-system, sans-serif';
const FONT_UI = '"SF Pro Text", Inter, -apple-system, system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", "SF Mono", ui-monospace, monospace';

const SURFACE = {
  bgTop: "#090B10",
  bgBottom: "#040508",
  card: "rgba(18, 21, 29, 0.86)",
  cardElevated: "rgba(25, 29, 40, 0.92)",
  hairline: "rgba(255, 255, 255, 0.08)",
  hairlineTop: "rgba(255, 255, 255, 0.16)",
  textPrimary: "#F8FAFC",
  textSecondary: "rgba(226, 232, 240, 0.62)",
  textMuted: "rgba(148, 163, 184, 0.48)",
};

/* -------------------------------------------------------------------------- */
/*  Color & Geometry Primitives                                               */
/* -------------------------------------------------------------------------- */

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking = 1.4,
  align: CanvasTextAlign = "left"
) {
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalW =
    widths.reduce((sum, w) => sum + w, 0) + Math.max(0, chars.length - 1) * tracking;

  let cursor = x;
  if (align === "center") cursor = x - totalW / 2;
  else if (align === "right") cursor = x - totalW;

  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + tracking;
  }
  ctx.textAlign = prevAlign;
}

/**
 * Tactile anodized glass card with top-lit 1px specular edge.
 */
function drawGlassCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  options?: {
    radius?: number;
    fill?: string;
    accent?: string;
    accentStrength?: number;
  }
) {
  const radius = options?.radius ?? 22;
  const fill = options?.fill ?? SURFACE.card;
  const accent = options?.accent;
  const strength = options?.accentStrength ?? 0.25;

  roundRect(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();

  // Subtle top-down metallic rim stroke
  const borderGrad = ctx.createLinearGradient(x, y, x, y + h);
  borderGrad.addColorStop(
    0,
    accent ? withAlpha(accent, Math.min(0.65, strength + 0.2)) : SURFACE.hairlineTop
  );
  borderGrad.addColorStop(0.45, accent ? withAlpha(accent, strength * 0.5) : SURFACE.hairline);
  borderGrad.addColorStop(1, "rgba(255, 255, 255, 0.03)");

  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Optional soft internal top sheen
  if (accent) {
    ctx.save();
    roundRect(ctx, x, y, w, h, radius);
    ctx.clip();
    const topWash = ctx.createLinearGradient(x, y, x, y + h * 0.65);
    topWash.addColorStop(0, withAlpha(accent, strength * 0.35));
    topWash.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = topWash;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }
}

function drawMicroPill(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  accent: string,
  dot = true
) {
  ctx.font = `700 12px ${FONT_UI}`;
  const textW = ctx.measureText(text).width + text.length * 1.1;
  const pillW = textW + (dot ? 36 : 24);
  const pillH = 28;

  roundRect(ctx, x, y, pillW, pillH, 14);
  ctx.fillStyle = withAlpha(accent, 0.12);
  ctx.fill();
  ctx.strokeStyle = withAlpha(accent, 0.32);
  ctx.lineWidth = 1;
  ctx.stroke();

  if (dot) {
    ctx.beginPath();
    ctx.arc(x + 14, y + pillH / 2, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
  }

  ctx.fillStyle = accent;
  drawTrackedText(ctx, text, x + (dot ? 25 : 12), y + 18, 1.1, "left");
  return pillW;
}

function drawChevron(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size = 6,
  color = "rgba(255,255,255,0.3)"
) {
  ctx.beginPath();
  ctx.moveTo(x - size * 0.45, y - size);
  ctx.lineTo(x + size * 0.55, y);
  ctx.lineTo(x - size * 0.45, y + size);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function getAccentForChapter(chapterId: ConvoyChapterId): string {
  switch (chapterId) {
    case "intercom":
      return CRUIZR_PALETTE.orange;
    case "radar":
      return CRUIZR_PALETTE.cyan;
    case "safety":
      return CRUIZR_PALETTE.rose;
    case "garage":
      return CRUIZR_PALETTE.emerald;
    case "heatmap":
      return CRUIZR_PALETTE.amber;
    default:
      return CRUIZR_PALETTE.orange;
  }
}

/* -------------------------------------------------------------------------- */
/*  System Chrome (Status Bar + Dynamic Island)                               */
/* -------------------------------------------------------------------------- */

function drawStatusBar(
  ctx: CanvasRenderingContext2D,
  accent: string,
  chapterId: ConvoyChapterId,
  time: number
) {
  // Time
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `600 17px ${FONT_UI}`;
  ctx.textAlign = "left";
  ctx.fillText("06:42", 34, 46);

  // Dynamic Island
  const islandW = 148;
  const islandH = 34;
  const ix = W / 2 - islandW / 2;
  const iy = 22;

  roundRect(ctx, ix, iy, islandW, islandH, 17);
  ctx.fillStyle = "#000000";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Subtle camera lens reflection inside island
  ctx.beginPath();
  ctx.arc(ix + 24, iy + islandH / 2, 6, 0, Math.PI * 2);
  ctx.fillStyle = "#0B0E17";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(ix + 25.5, iy + islandH / 2 - 1.5, 2, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(96, 165, 250, 0.35)";
  ctx.fill();

  // Live micro-waveform or pulsing indicator on right of island
  if (chapterId === "intercom" || chapterId === "hero") {
    for (let i = 0; i < 4; i++) {
      const h = 4 + Math.abs(Math.sin(time * 6 + i * 1.1)) * 9;
      roundRect(ctx, ix + islandW - 34 + i * 5.5, iy + islandH / 2 - h / 2, 2.6, h, 1.3);
      ctx.fillStyle = accent;
      ctx.fill();
    }
  } else {
    const pulse = 0.55 + Math.sin(time * 4) * 0.45;
    ctx.beginPath();
    ctx.arc(ix + islandW - 20, iy + islandH / 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(accent, pulse);
    ctx.fill();
  }

  // Cellular signal bars
  const sigX = W - 116;
  const sigBaseY = 47;
  for (let i = 0; i < 4; i++) {
    const bh = 4 + i * 3;
    roundRect(ctx, sigX + i * 5, sigBaseY - bh, 3, bh, 1);
    ctx.fillStyle = i < 3 ? SURFACE.textPrimary : "rgba(255,255,255,0.28)";
    ctx.fill();
  }

  // 5G label
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 13px ${FONT_UI}`;
  ctx.textAlign = "left";
  ctx.fillText("5G", W - 92, 46);

  // Battery outline + terminal nub
  const bx = W - 64;
  const by = 34;
  roundRect(ctx, bx, by, 28, 14, 4);
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  roundRect(ctx, bx + 2.5, by + 2.5, 20, 9, 2);
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.fill();

  roundRect(ctx, bx + 29.5, by + 4.5, 2.5, 5, 1);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fill();
}

/* -------------------------------------------------------------------------- */
/*  1. HERO — Motorsport Cockpit HUD                                          */
/* -------------------------------------------------------------------------- */

function drawHeroScreen(ctx: CanvasRenderingContext2D, time: number) {
  // Top telemetry bar
  drawMicroPill(ctx, "LIVE RIDE · 0G MESH", PAD, 88, CRUIZR_PALETTE.orange, true);

  ctx.textAlign = "right";
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 13px ${FONT_MONO}`;
  ctx.fillText("ALT 1,478M", W - PAD, 106);

  // Route Header
  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 28px ${FONT_DISPLAY}`;
  ctx.fillText("Nandi Hills Run", PAD, 156);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 15px ${FONT_UI}`;
  ctx.fillText("Western Ghats · 7 Riders in Formation", PAD, 182);

  // Precision Radial Speedometer
  const cx = W / 2;
  const cy = 374;
  const outerR = 148;
  const arcR = 132;
  const startAngle = Math.PI * 0.76;
  const endAngle = Math.PI * 2.24;
  const totalSweep = endAngle - startAngle;

  // Fine radial tick marks (40 divisions)
  const ticks = 40;
  for (let i = 0; i <= ticks; i++) {
    const t = i / ticks;
    const angle = startAngle + t * totalSweep;
    const isMajor = i % 5 === 0;
    const inner = outerR - (isMajor ? 10 : 5);
    const x1 = cx + Math.cos(angle) * inner;
    const y1 = cy + Math.sin(angle) * inner;
    const x2 = cx + Math.cos(angle) * outerR;
    const y2 = cy + Math.sin(angle) * outerR;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = isMajor ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.1)";
    ctx.lineWidth = isMajor ? 1.6 : 1;
    ctx.stroke();
  }

  // Base recessed track
  ctx.beginPath();
  ctx.arc(cx, cy, arcR, startAngle, endAngle);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.stroke();

  // Animated speed value (organic acceleration curve)
  const rawSpeed = 82 + Math.sin(time * 0.85) * 8 + Math.sin(time * 2.1) * 2.2;
  const speedVal = Math.round(rawSpeed);
  const progress = Math.min(1, Math.max(0.05, rawSpeed / 160));
  const activeEnd = startAngle + progress * totalSweep;

  const arcGrad = ctx.createLinearGradient(cx - arcR, cy + 40, cx + arcR, cy - 60);
  arcGrad.addColorStop(0, withAlpha(CRUIZR_PALETTE.orange, 0.45));
  arcGrad.addColorStop(0.65, CRUIZR_PALETTE.orange);
  arcGrad.addColorStop(1, "#FBBF24");

  ctx.beginPath();
  ctx.arc(cx, cy, arcR, startAngle, activeEnd);
  ctx.strokeStyle = arcGrad;
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.stroke();

  // Glowing needle tip dot
  const tipX = cx + Math.cos(activeEnd) * arcR;
  const tipY = cy + Math.sin(activeEnd) * arcR;
  ctx.beginPath();
  ctx.arc(tipX, tipY, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(tipX, tipY, 15, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.25);
  ctx.fill();

  // Speed Readout
  ctx.textAlign = "center";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 94px ${FONT_DISPLAY}`;
  ctx.fillText(`${speedVal}`, cx, cy + 20);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 13px ${FONT_MONO}`;
  drawTrackedText(ctx, "KM/H", cx, cy + 48, 3, "center");

  // Gear pill inside bottom of ring
  roundRect(ctx, cx - 26, cy + 72, 52, 26, 13);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.font = `700 13px ${FONT_MONO}`;
  ctx.fillText("G4", cx, cy + 90);

  // Live Lean-Angle Inclinometer
  const leanDeg = Math.round(Math.sin(time * 0.7) * 24);
  const leanCardY = 540;
  drawGlassCard(ctx, PAD, leanCardY, INNER_W, 74, { radius: 18 });

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_UI}`;
  drawTrackedText(ctx, "LEAN ANGLE", PAD + 20, leanCardY + 26, 1.5, "left");

  const leanDir = leanDeg < 0 ? "L" : leanDeg > 0 ? "R" : "";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 18px ${FONT_MONO}`;
  ctx.textAlign = "right";
  ctx.fillText(`${Math.abs(leanDeg)}° ${leanDir}`, W - PAD - 20, leanCardY + 28);

  // Horizontal lean bar
  const barX = PAD + 20;
  const barW = INNER_W - 40;
  const barY = leanCardY + 48;
  roundRect(ctx, barX, barY, barW, 6, 3);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fill();

  // Center zero tick
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fillRect(cx - 0.75, barY - 3, 1.5, 12);

  // Active lean fill from center
  const leanRatio = leanDeg / 45;
  const fillW = leanRatio * (barW / 2);
  roundRect(ctx, fillW >= 0 ? cx : cx + fillW, barY, Math.abs(fillW), 6, 3);
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.fill();

  // 3 Minimal Telemetry Tiles
  const tileY = 632;
  const tileGap = 12;
  const tileW = (INNER_W - tileGap * 2) / 3;
  const metrics = [
    { label: "CONVOY", val: "07", unit: "BIKES", dot: CRUIZR_PALETTE.orange },
    { label: "MESH", val: "0G", unit: "800M", dot: CRUIZR_PALETTE.cyan },
    { label: "CRASH SOS", val: "ON", unit: "ARMED", dot: CRUIZR_PALETTE.emerald },
  ];

  metrics.forEach((m, i) => {
    const tx = PAD + i * (tileW + tileGap);
    drawGlassCard(ctx, tx, tileY, tileW, 102, { radius: 18 });

    ctx.beginPath();
    ctx.arc(tx + 18, tileY + 22, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = m.dot;
    ctx.fill();

    ctx.fillStyle = SURFACE.textMuted;
    ctx.font = `700 10.5px ${FONT_UI}`;
    drawTrackedText(ctx, m.label, tx + 28, tileY + 26, 1.1, "left");

    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `700 28px ${FONT_DISPLAY}`;
    ctx.fillText(m.val, tx + 16, tileY + 68);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText(m.unit, tx + 16, tileY + 88);
  });

  // Road Captain & Next Hairpin Card
  const navY = 754;
  drawGlassCard(ctx, PAD, navY, INNER_W, 118, {
    radius: 22,
    accent: CRUIZR_PALETTE.orange,
    accentStrength: 0.22,
  });

  // Avatar monogram
  ctx.beginPath();
  ctx.arc(PAD + 42, navY + 59, 24, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.16);
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.orange, 0.55);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.font = `700 16px ${FONT_DISPLAY}`;
  ctx.fillText("AR", PAD + 42, navY + 65);

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_UI}`;
  drawTrackedText(ctx, "ROAD CAPTAIN · LEAD", PAD + 82, navY + 42, 1.3, "left");

  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 20px ${FONT_DISPLAY}`;
  ctx.fillText("Arjun Mehta", PAD + 82, navY + 68);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 14px ${FONT_UI}`;
  ctx.fillText("240m ahead · Hairpin 04 approaching", PAD + 82, navY + 92);

  drawChevron(ctx, W - PAD - 22, navY + 59, 6);

  // Bottom Cockpit Navigation Dock
  const dockY = 898;
  drawGlassCard(ctx, PAD, dockY, INNER_W, 92, {
    radius: 26,
    fill: "rgba(12, 14, 20, 0.92)",
  });

  const tabs = [
    { label: "HUD", active: true },
    { label: "MESH", active: false },
    { label: "RADAR", active: false },
    { label: "GARAGE", active: false },
  ];
  const tabW = INNER_W / tabs.length;
  tabs.forEach((tab, i) => {
    const centerX = PAD + tabW * i + tabW / 2;
    if (tab.active) {
      roundRect(ctx, centerX - 38, dockY + 14, 76, 64, 18);
      ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.14);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(centerX, dockY + 38, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = tab.active ? CRUIZR_PALETTE.orange : "rgba(255,255,255,0.22)";
    ctx.fill();

    ctx.fillStyle = tab.active ? SURFACE.textPrimary : SURFACE.textMuted;
    ctx.font = `700 11px ${FONT_UI}`;
    drawTrackedText(ctx, tab.label, centerX, dockY + 66, 1.2, "center");
  });
}

/* -------------------------------------------------------------------------- */
/*  2. INTERCOM — Studio 0G Mesh Voice Console                                */
/* -------------------------------------------------------------------------- */

function drawIntercomScreen(ctx: CanvasRenderingContext2D, time: number) {
  drawMicroPill(ctx, "0G CRUIZRMESH™", PAD, 88, CRUIZR_PALETTE.orange, true);

  ctx.textAlign = "right";
  ctx.fillStyle = CRUIZR_PALETTE.emerald;
  ctx.font = `600 12px ${FONT_MONO}`;
  ctx.fillText("-38 dB WIND GATE", W - PAD, 106);

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 28px ${FONT_DISPLAY}`;
  ctx.fillText("Convoy Intercom", PAD, 156);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 15px ${FONT_UI}`;
  ctx.fillText("BT + Wi-Fi Direct · Agora 50+ km Relay", PAD, 182);

  // Studio Voice Oscilloscope Card
  const waveY = 208;
  const waveH = 232;
  drawGlassCard(ctx, PAD, waveY, INNER_W, waveH, {
    radius: 24,
    accent: CRUIZR_PALETTE.orange,
    accentStrength: 0.2,
  });

  // Top metadata row inside oscilloscope
  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_MONO}`;
  drawTrackedText(ctx, "TX ACTIVE · 800M P2P", PAD + 22, waveY + 32, 1.3, "left");

  ctx.textAlign = "right";
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.font = `700 12px ${FONT_MONO}`;
  ctx.fillText("48 KHZ · DSP", W - PAD - 22, waveY + 32);

  // Subtle center baseline
  const midY = waveY + 124;
  ctx.beginPath();
  ctx.moveTo(PAD + 20, midY);
  ctx.lineTo(W - PAD - 20, midY);
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Organic multi-harmonic ribbon waveform (2 layered curves)
  const plotLeft = PAD + 24;
  const plotW = INNER_W - 48;
  const samples = 48;

  for (let layer = 0; layer < 2; layer++) {
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      // Hann window envelope so edges taper smoothly to zero
      const envelope = Math.sin(u * Math.PI);
      const env2 = envelope * envelope;
      const freq = layer === 0 ? 11 : 17;
      const speed = layer === 0 ? 5.2 : -3.8;
      const amp =
        (Math.sin(u * freq + time * speed) * 0.55 +
          Math.sin(u * (freq * 1.9) - time * 7.1) * 0.45) *
        (layer === 0 ? 48 : 28) *
        env2;
      const x = plotLeft + u * plotW;
      const y = midY + amp;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    const strokeGrad = ctx.createLinearGradient(plotLeft, midY, plotLeft + plotW, midY);
    strokeGrad.addColorStop(0, "rgba(255,107,53,0)");
    strokeGrad.addColorStop(0.25, layer === 0 ? CRUIZR_PALETTE.orange : CRUIZR_PALETTE.cyan);
    strokeGrad.addColorStop(0.75, layer === 0 ? "#FBBF24" : CRUIZR_PALETTE.orange);
    strokeGrad.addColorStop(1, "rgba(255,107,53,0)");

    ctx.strokeStyle = strokeGrad;
    ctx.lineWidth = layer === 0 ? 2.6 : 1.4;
    ctx.globalAlpha = layer === 0 ? 0.95 : 0.45;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Fine vertical studio level bars underneath
  const barCount = 32;
  const step = plotW / barCount;
  for (let i = 0; i < barCount; i++) {
    const u = i / (barCount - 1);
    const env = Math.sin(u * Math.PI);
    const level = (0.15 + Math.abs(Math.sin(time * 4.8 + i * 0.45)) * 0.85) * env;
    const bh = Math.max(4, level * 42);
    const bx = plotLeft + i * step + step * 0.3;
    roundRect(ctx, bx, midY - bh / 2, 2.5, bh, 1.25);
    ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.22 + level * 0.45);
    ctx.fill();
  }

  // Footer inside oscilloscope
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 12px ${FONT_UI}`;
  drawTrackedText(ctx, "ARJUN IS SPEAKING · 120 KM/H TUNED", W / 2, waveY + waveH - 22, 1.2, "center");

  // Speaker Hierarchy List
  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_UI}`;
  drawTrackedText(ctx, "PRIORITY CHANNEL · 3 ACTIVE", PAD + 4, 474, 1.5, "left");

  const speakers = [
    { initials: "AR", name: "Arjun", role: "LEAD · RANK 90", active: true, col: CRUIZR_PALETTE.orange, ping: "12ms" },
    { initials: "KB", name: "Kabir", role: "MARSHAL · RANK 80", active: false, col: CRUIZR_PALETTE.cyan, ping: "18ms" },
    { initials: "RH", name: "Rhea", role: "TAIL · RANK 10", active: false, col: "#94A3B8", ping: "24ms" },
  ];

  speakers.forEach((sp, i) => {
    const sy = 492 + i * 96;
    drawGlassCard(ctx, PAD, sy, INNER_W, 84, {
      radius: 20,
      accent: sp.active ? sp.col : undefined,
      accentStrength: sp.active ? 0.3 : 0,
    });

    // Avatar ring
    const ax = PAD + 40;
    const ay = sy + 42;
    if (sp.active) {
      const ringPulse = 22 + Math.sin(time * 5) * 3;
      ctx.beginPath();
      ctx.arc(ax, ay, ringPulse, 0, Math.PI * 2);
      ctx.strokeStyle = withAlpha(sp.col, 0.45);
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(ax, ay, 19, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(sp.col, sp.active ? 0.22 : 0.12);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = sp.active ? sp.col : SURFACE.textSecondary;
    ctx.font = `700 14px ${FONT_DISPLAY}`;
    ctx.fillText(sp.initials, ax, ay + 5);

    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `700 18px ${FONT_DISPLAY}`;
    ctx.fillText(sp.name, PAD + 74, sy + 38);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `600 11.5px ${FONT_MONO}`;
    ctx.fillText(sp.role, PAD + 74, sy + 59);

    // Right status badge
    ctx.textAlign = "right";
    if (sp.active) {
      roundRect(ctx, W - PAD - 92, sy + 28, 74, 28, 14);
      ctx.fillStyle = withAlpha(sp.col, 0.18);
      ctx.fill();
      ctx.fillStyle = sp.col;
      ctx.font = `700 11px ${FONT_MONO}`;
      ctx.textAlign = "center";
      ctx.fillText("LIVE TX", W - PAD - 55, sy + 46);
    } else {
      ctx.fillStyle = SURFACE.textMuted;
      ctx.font = `600 12px ${FONT_MONO}`;
      ctx.fillText(sp.ping, W - PAD - 22, sy + 46);
    }
  });

  // Hardware-style Tactile PTT Dock
  const dockY = 804;
  drawGlassCard(ctx, PAD, dockY, INNER_W, 186, {
    radius: 26,
    fill: "rgba(12, 14, 20, 0.94)",
  });

  // Left: Mute toggle
  ctx.beginPath();
  ctx.arc(PAD + 76, dockY + 86, 30, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `700 11px ${FONT_UI}`;
  ctx.fillText("MUTE", PAD + 76, dockY + 90);

  // Center: Prominent Push-To-Talk tactile button
  const pttX = W / 2;
  const pttY = dockY + 86;
  ctx.beginPath();
  ctx.arc(pttX, pttY, 52, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.14);
  ctx.fill();

  const pttGrad = ctx.createLinearGradient(pttX, pttY - 40, pttX, pttY + 40);
  pttGrad.addColorStop(0, CRUIZR_PALETTE.orange);
  pttGrad.addColorStop(1, "#EA580C");
  ctx.beginPath();
  ctx.arc(pttX, pttY, 40, 0, Math.PI * 2);
  ctx.fillStyle = pttGrad;
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 14px ${FONT_DISPLAY}`;
  ctx.fillText("PTT", pttX, pttY + 5);

  // Right: Wind DSP toggle
  ctx.beginPath();
  ctx.arc(W - PAD - 76, dockY + 86, 30, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.emerald, 0.14);
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.emerald, 0.35);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = CRUIZR_PALETTE.emerald;
  ctx.font = `700 11px ${FONT_UI}`;
  ctx.fillText("DSP", W - PAD - 76, dockY + 90);

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `600 11px ${FONT_UI}`;
  drawTrackedText(ctx, "HOLD TO BROADCAST · VOX ENABLED", W / 2, dockY + 162, 1.3, "center");
}

/* -------------------------------------------------------------------------- */
/*  3. RADAR — Dark Tactical Vector Peloton Map                               */
/* -------------------------------------------------------------------------- */

function drawRadarScreen(ctx: CanvasRenderingContext2D, time: number) {
  // Full upper tactical map viewport
  const mapX = PAD;
  const mapY = 86;
  const mapW = INNER_W;
  const mapH = 528;

  ctx.save();
  roundRect(ctx, mapX, mapY, mapW, mapH, 26);
  ctx.clip();

  // Deep slate cartographic base
  const mapBg = ctx.createLinearGradient(mapX, mapY, mapX, mapY + mapH);
  mapBg.addColorStop(0, "#0A101A");
  mapBg.addColorStop(1, "#060910");
  ctx.fillStyle = mapBg;
  ctx.fillRect(mapX, mapY, mapW, mapH);

  // Topographic contour lines
  ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    const offset = i * 44;
    ctx.moveTo(mapX - 20, mapY + 110 + offset);
    ctx.bezierCurveTo(
      mapX + 140,
      mapY + 40 + offset,
      mapX + 290,
      mapY + 210 + offset,
      mapX + mapW + 20,
      mapY + 90 + offset
    );
    ctx.stroke();
  }

  // Subtle secondary road network
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(mapX + 40, mapY + 210);
  ctx.lineTo(mapX + 240, mapY + 340);
  ctx.lineTo(mapX + mapW, mapY + 420);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(mapX + 180, mapY + 80);
  ctx.lineTo(mapX + 260, mapY + 560);
  ctx.stroke();

  // Main Ghat Highway Casing
  ctx.beginPath();
  ctx.moveTo(mapX + 58, mapY + 470);
  ctx.bezierCurveTo(
    mapX + 140,
    mapY + 320,
    mapX + 310,
    mapY + 370,
    mapX + 382,
    mapY + 150
  );
  ctx.strokeStyle = "rgba(0, 210, 255, 0.14)";
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.stroke();

  // Active Glowing Route Spline
  const routeGrad = ctx.createLinearGradient(mapX + 58, mapY + 470, mapX + 382, mapY + 150);
  routeGrad.addColorStop(0, withAlpha(CRUIZR_PALETTE.cyan, 0.4));
  routeGrad.addColorStop(0.55, CRUIZR_PALETTE.cyan);
  routeGrad.addColorStop(1, CRUIZR_PALETTE.orange);

  ctx.beginPath();
  ctx.moveTo(mapX + 58, mapY + 470);
  ctx.bezierCurveTo(
    mapX + 140,
    mapY + 320,
    mapX + 310,
    mapY + 370,
    mapX + 382,
    mapY + 150
  );
  ctx.strokeStyle = routeGrad;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.stroke();

  // Helper to sample cubic bezier for live moving markers
  const bezierPoint = (t: number) => {
    const mt = 1 - t;
    const p0 = { x: mapX + 58, y: mapY + 470 };
    const p1 = { x: mapX + 140, y: mapY + 320 };
    const p2 = { x: mapX + 310, y: mapY + 370 };
    const p3 = { x: mapX + 382, y: mapY + 150 };
    return {
      x:
        mt * mt * mt * p0.x +
        3 * mt * mt * t * p1.x +
        3 * mt * t * t * p2.x +
        t * t * t * p3.x,
      y:
        mt * mt * mt * p0.y +
        3 * mt * mt * t * p1.y +
        3 * mt * t * t * p2.y +
        t * t * t * p3.y,
    };
  };

  const leadT = 0.78 + Math.sin(time * 0.45) * 0.05;
  const packT = leadT - 0.34;
  const tailT = leadT - 0.56;

  const leadPos = bezierPoint(leadT);
  const packPos = bezierPoint(packT);
  const tailPos = bezierPoint(tailT);

  // Expanding radar ping on Lead
  const pulse = (time * 0.5) % 1;
  ctx.beginPath();
  ctx.arc(leadPos.x, leadPos.y, 12 + pulse * 72, 0, Math.PI * 2);
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.cyan, (1 - pulse) * 0.5);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Directional heading cone on Lead
  ctx.beginPath();
  ctx.moveTo(leadPos.x, leadPos.y);
  ctx.arc(leadPos.x, leadPos.y, 38, -Math.PI * 0.52, -Math.PI * 0.22);
  ctx.closePath();
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, 0.22);
  ctx.fill();

  // Lead Pin
  ctx.beginPath();
  ctx.arc(leadPos.x, leadPos.y, 9, 0, Math.PI * 2);
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.fill();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Lead floating callout
  roundRect(ctx, leadPos.x - 36, leadPos.y - 38, 72, 24, 12);
  ctx.fillStyle = "rgba(9, 11, 16, 0.9)";
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.orange, 0.65);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 11px ${FONT_MONO}`;
  ctx.fillText("LEAD", leadPos.x, leadPos.y - 22);

  // Pack Cluster Pin
  roundRect(ctx, packPos.x - 42, packPos.y - 14, 84, 28, 14);
  ctx.fillStyle = CRUIZR_PALETTE.cyan;
  ctx.fill();
  ctx.fillStyle = "#04101A";
  ctx.font = `800 12px ${FONT_MONO}`;
  ctx.fillText("+14 BIKES", packPos.x, packPos.y + 4);

  // Tail dot
  ctx.beginPath();
  ctx.arc(tailPos.x, tailPos.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = "#94A3B8";
  ctx.fill();
  ctx.strokeStyle = "#0A101A";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Floating Top Map Overlay Pill
  roundRect(ctx, mapX + 16, mapY + 16, mapW - 32, 46, 16);
  ctx.fillStyle = "rgba(9, 11, 16, 0.82)";
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(mapX + 36, mapY + 39, 4, 0, Math.PI * 2);
  ctx.fillStyle = CRUIZR_PALETTE.cyan;
  ctx.fill();

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `600 14px ${FONT_UI}`;
  ctx.fillText("Tamhini Ghat", mapX + 50, mapY + 44);

  ctx.textAlign = "right";
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 11px ${FONT_MONO}`;
  ctx.fillText("OFFLINE VECTOR", mapX + mapW - 32, mapY + 43);

  ctx.restore();

  // Subtle map frame rim
  roundRect(ctx, mapX, mapY, mapW, mapH, 26);
  ctx.strokeStyle = SURFACE.hairlineTop;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Telemetry 3-Tile Strip
  const tileY = 636;
  const gap = 12;
  const tileW = (INNER_W - gap * 2) / 3;
  const tiles = [
    { k: "PACK AVG", v: "84", u: "KM/H", c: SURFACE.textPrimary },
    { k: "MAX LEAN", v: "28°", u: "LEFT", c: CRUIZR_PALETTE.cyan },
    { k: "SPREAD", v: "1.4", u: "KM", c: CRUIZR_PALETTE.emerald },
  ];

  tiles.forEach((t, i) => {
    const tx = PAD + i * (tileW + gap);
    drawGlassCard(ctx, tx, tileY, tileW, 100, { radius: 18 });
    ctx.fillStyle = SURFACE.textMuted;
    ctx.font = `700 10.5px ${FONT_UI}`;
    drawTrackedText(ctx, t.k, tx + 16, tileY + 26, 1.1, "left");

    ctx.textAlign = "left";
    ctx.fillStyle = t.c;
    ctx.font = `700 28px ${FONT_DISPLAY}`;
    ctx.fillText(t.v, tx + 16, tileY + 66);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillText(t.u, tx + 16, tileY + 86);
  });

  // Private Convoy Security Card
  const secY = 756;
  drawGlassCard(ctx, PAD, secY, INNER_W, 114, {
    radius: 22,
    accent: CRUIZR_PALETTE.cyan,
    accentStrength: 0.16,
  });

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_UI}`;
  drawTrackedText(ctx, "999-RIDER PELOTON · ENCRYPTED", PAD + 20, secY + 32, 1.3, "left");

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 20px ${FONT_DISPLAY}`;
  ctx.fillText("Private Convoy Active", PAD + 20, secY + 62);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 14px ${FONT_UI}`;
  ctx.fillText("Physical OTP Verified · Zero public leak", PAD + 20, secY + 88);

  // PIN pill on right
  roundRect(ctx, W - PAD - 118, secY + 38, 98, 38, 12);
  ctx.fillStyle = "rgba(0, 210, 255, 0.12)";
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.cyan, 0.35);
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = CRUIZR_PALETTE.cyan;
  ctx.font = `700 15px ${FONT_MONO}`;
  ctx.fillText("492 817", W - PAD - 69, secY + 62);

  // Bottom quick status bar
  drawGlassCard(ctx, PAD, 892, INNER_W, 92, { radius: 22 });
  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `600 15px ${FONT_UI}`;
  ctx.fillText("Next Regroup: Mulshi Dam", PAD + 22, 932);
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 13px ${FONT_UI}`;
  ctx.fillText("ETA 18 min · All 15 bikes online", PAD + 22, 956);

  ctx.textAlign = "right";
  ctx.fillStyle = CRUIZR_PALETTE.cyan;
  ctx.font = `700 14px ${FONT_MONO}`;
  ctx.fillText("16.4 KM", W - PAD - 22, 944);
}

/* -------------------------------------------------------------------------- */
/*  4. SAFETY — Surgical High-G Crash SOS                                     */
/* -------------------------------------------------------------------------- */

function drawSafetyScreen(ctx: CanvasRenderingContext2D, time: number) {
  drawMicroPill(ctx, "HIGH-G CRASH DETECTION", PAD, 88, CRUIZR_PALETTE.rose, true);

  ctx.textAlign = "right";
  ctx.fillStyle = CRUIZR_PALETTE.rose;
  ctx.font = `700 13px ${FONT_MONO}`;
  ctx.fillText("4.8G PEAK", W - PAD, 106);

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 28px ${FONT_DISPLAY}`;
  ctx.fillText("Impact Detected", PAD, 156);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 15px ${FONT_UI}`;
  ctx.fillText("Auto-dispatching emergency telemetry", PAD, 182);

  // Segmented Precision Countdown Ring
  const cx = W / 2;
  const cy = 340;
  const sec = 10 - (Math.floor(time) % 10);
  const frac = 1 - (time % 1);
  const smoothProgress = (sec - 1 + frac) / 10;

  // Expanding shockwave
  const pulse = (time * 0.9) % 1;
  ctx.beginPath();
  ctx.arc(cx, cy, 108 + pulse * 46, 0, Math.PI * 2);
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.rose, (1 - pulse) * 0.42);
  ctx.lineWidth = 2;
  ctx.stroke();

  // Track ring
  ctx.beginPath();
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(244, 63, 94, 0.14)";
  ctx.lineWidth = 10;
  ctx.stroke();

  // Active countdown arc
  ctx.beginPath();
  ctx.arc(
    cx,
    cy,
    108,
    -Math.PI / 2,
    -Math.PI / 2 + smoothProgress * Math.PI * 2
  );
  ctx.strokeStyle = CRUIZR_PALETTE.rose;
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.stroke();

  // Inner dark crimson core
  const coreGrad = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy, 90);
  coreGrad.addColorStop(0, "rgba(244, 63, 94, 0.24)");
  coreGrad.addColorStop(1, "rgba(244, 63, 94, 0.06)");
  ctx.beginPath();
  ctx.arc(cx, cy, 88, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.rose, 0.35);
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 68px ${FONT_DISPLAY}`;
  ctx.fillText(`${sec}`, cx, cy + 16);

  ctx.fillStyle = CRUIZR_PALETTE.rose;
  ctx.font = `700 11px ${FONT_MONO}`;
  drawTrackedText(ctx, "SEC TO DISPATCH", cx, cy + 44, 1.6, "center");

  // Accelerometer G-Force Sparkline Card
  const graphY = 482;
  drawGlassCard(ctx, PAD, graphY, INNER_W, 96, {
    radius: 20,
    accent: CRUIZR_PALETTE.rose,
    accentStrength: 0.18,
  });

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 10.5px ${FONT_MONO}`;
  drawTrackedText(ctx, "3-AXIS IMU TELEMETRY", PAD + 20, graphY + 26, 1.3, "left");

  ctx.textAlign = "right";
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 11px ${FONT_MONO}`;
  ctx.fillText("18.4521° N, 73.4419° E", W - PAD - 20, graphY + 26);

  // Sparkline with impact spike
  ctx.beginPath();
  const gx0 = PAD + 20;
  const gw = INNER_W - 40;
  const gBase = graphY + 72;
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const x = gx0 + u * gw;
    let y = gBase + Math.sin(u * 26 + time * 2) * 3;
    if (u > 0.45 && u < 0.62) {
      const spike = Math.sin(((u - 0.45) / 0.17) * Math.PI);
      y -= spike * 36;
    }
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = CRUIZR_PALETTE.rose;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dispatch Checklist
  const rows = [
    { label: "WhatsApp Live GPS Pin", sub: "3 Emergency Contacts", status: "QUEUED", col: CRUIZR_PALETTE.emerald },
    { label: "AWS SMS Fallback", sub: "Low-signal cellular burst", status: "READY", col: CRUIZR_PALETTE.cyan },
    { label: "Convoy Red HUD Beacon", sub: "Alerting 7 nearby riders", status: "ACTIVE", col: CRUIZR_PALETTE.rose },
  ];

  rows.forEach((r, i) => {
    const ry = 598 + i * 86;
    drawGlassCard(ctx, PAD, ry, INNER_W, 74, { radius: 18 });

    ctx.beginPath();
    ctx.arc(PAD + 24, ry + 37, 4, 0, Math.PI * 2);
    ctx.fillStyle = r.col;
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `600 16px ${FONT_UI}`;
    ctx.fillText(r.label, PAD + 40, ry + 33);

    ctx.fillStyle = SURFACE.textMuted;
    ctx.font = `500 12.5px ${FONT_UI}`;
    ctx.fillText(r.sub, PAD + 40, ry + 54);

    ctx.textAlign = "right";
    ctx.fillStyle = r.col;
    ctx.font = `700 11.5px ${FONT_MONO}`;
    ctx.fillText(r.status, W - PAD - 20, ry + 41);
  });

  // Authentic "Slide to Cancel" Control
  const slideY = 892;
  roundRect(ctx, PAD, slideY, INNER_W, 76, 38);
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairlineTop;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Animated shimmer chevron label
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  ctx.font = `600 15px ${FONT_UI}`;
  drawTrackedText(ctx, "SLIDE TO CANCEL SOS", W / 2 + 24, slideY + 43, 1.4, "center");

  // Circular thumb
  const thumbX = PAD + 38 + Math.sin(time * 2.2) * 4;
  ctx.beginPath();
  ctx.arc(thumbX, slideY + 38, 30, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#090B10";
  ctx.font = `800 18px ${FONT_UI}`;
  ctx.fillText("×", thumbX, slideY + 44);
}

/* -------------------------------------------------------------------------- */
/*  5. GARAGE — Rivian / Porsche Style Machine Health & Clubs                 */
/* -------------------------------------------------------------------------- */

function drawGarageScreen(ctx: CanvasRenderingContext2D, time: number) {
  drawMicroPill(ctx, "VIRTUAL GARAGE", PAD, 88, CRUIZR_PALETTE.emerald, true);

  ctx.textAlign = "right";
  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `600 12px ${FONT_MONO}`;
  ctx.fillText("OBD SYNCED", W - PAD, 106);

  // Vehicle Hero Card
  const heroY = 140;
  drawGlassCard(ctx, PAD, heroY, INNER_W, 224, {
    radius: 26,
    accent: CRUIZR_PALETTE.emerald,
    accentStrength: 0.2,
  });

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_MONO}`;
  drawTrackedText(ctx, "PRIMARY MACHINE · KA-01-MX", PAD + 24, heroY + 36, 1.4, "left");

  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 30px ${FONT_DISPLAY}`;
  ctx.fillText("Himalayan 450", PAD + 24, heroY + 74);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 15px ${FONT_UI}`;
  ctx.fillText("ODO 14,280 km · Sherpa 452", PAD + 24, heroY + 100);

  // Readiness Circular Gauge on Right
  const gx = W - PAD - 68;
  const gy = heroY + 74;
  ctx.beginPath();
  ctx.arc(gx, gy, 36, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 6;
  ctx.stroke();

  const healthSweep = 0.96 * Math.PI * 2;
  ctx.beginPath();
  ctx.arc(gx, gy, 36, -Math.PI / 2, -Math.PI / 2 + healthSweep);
  ctx.strokeStyle = CRUIZR_PALETTE.emerald;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 19px ${FONT_DISPLAY}`;
  ctx.fillText("96%", gx, gy + 6);

  // Divider inside hero card
  ctx.fillStyle = SURFACE.hairline;
  ctx.fillRect(PAD + 24, heroY + 132, INNER_W - 48, 1);

  // Sub-specs row
  const specs = [
    { k: "NEXT OIL", v: "420 km" },
    { k: "TIRE PSI", v: "32 / 36" },
    { k: "BATTERY", v: "13.1 V" },
  ];
  const spW = (INNER_W - 48) / 3;
  specs.forEach((s, i) => {
    const sx = PAD + 24 + i * spW;
    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textMuted;
    ctx.font = `700 10px ${FONT_UI}`;
    drawTrackedText(ctx, s.k, sx, heroY + 162, 1.2, "left");

    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `700 17px ${FONT_MONO}`;
    ctx.fillText(s.v, sx, heroY + 188);
  });

  // Grouped iOS-style Systems & Club List
  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11px ${FONT_UI}`;
  drawTrackedText(ctx, "MAINTENANCE & CLUBS", PAD + 6, 398, 1.5, "left");

  const listY = 416;
  const rowH = 104;
  const items = [
    { t: "Service & Oil Alert", s: "Due in 420 km · Chain lubed", tag: "SYNCED", c: CRUIZR_PALETTE.amber },
    { t: "PUC & Insurance Vault", s: "Zero-Dep valid till Nov 2027", tag: "ACTIVE", c: CRUIZR_PALETTE.emerald },
    { t: "Weekly Leaderboard", s: "#1 Distance · @cruizrapp", tag: "CROWN", c: CRUIZR_PALETTE.orange },
    { t: "GoPro Telemetry Studio", s: ".gpmf Speed & Lean HUD Export", tag: "9:16", c: CRUIZR_PALETTE.cyan },
  ];

  drawGlassCard(ctx, PAD, listY, INNER_W, rowH * items.length, { radius: 24 });

  items.forEach((it, i) => {
    const iy = listY + i * rowH;

    if (i > 0) {
      ctx.fillStyle = SURFACE.hairline;
      ctx.fillRect(PAD + 22, iy, INNER_W - 44, 1);
    }

    // Left accent bar indicator
    roundRect(ctx, PAD + 18, iy + 32, 3.5, 40, 2);
    ctx.fillStyle = it.c;
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `600 18px ${FONT_DISPLAY}`;
    ctx.fillText(it.t, PAD + 36, iy + 45);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `500 14px ${FONT_UI}`;
    ctx.fillText(it.s, PAD + 36, iy + 70);

    // Subtle status pill + chevron
    roundRect(ctx, W - PAD - 114, iy + 36, 74, 28, 9);
    ctx.fillStyle = withAlpha(it.c, 0.14);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = it.c;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.fillText(it.tag, W - PAD - 77, iy + 54);

    drawChevron(ctx, W - PAD - 22, iy + 50, 5.5);
  });

  // Subtle Live Export Ready Card
  const footY = 860;
  drawGlassCard(ctx, PAD, footY, INNER_W, 114, { radius: 22 });

  const exportPulse = 0.6 + Math.sin(time * 3) * 0.4;
  ctx.beginPath();
  ctx.arc(PAD + 32, footY + 40, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.cyan, exportPulse);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 17px ${FONT_DISPLAY}`;
  ctx.fillText("Nandi_Run_0642.gpmf", PAD + 48, footY + 45);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 13.5px ${FONT_UI}`;
  ctx.fillText("60 FPS telemetry overlay ready to render", PAD + 48, footY + 72);

  // Mini progress bar
  roundRect(ctx, PAD + 22, footY + 90, INNER_W - 44, 5, 2.5);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fill();
  const barProgress = 0.72 + Math.sin(time * 0.6) * 0.08;
  roundRect(ctx, PAD + 22, footY + 90, (INNER_W - 44) * barProgress, 5, 2.5);
  ctx.fillStyle = CRUIZR_PALETTE.cyan;
  ctx.fill();
}

/* -------------------------------------------------------------------------- */
/*  7. RIDING MAP — Personal Route Coverage & India Heatmap                   */
/* -------------------------------------------------------------------------- */

function drawRidingMapScreen(ctx: CanvasRenderingContext2D, time: number) {
  // Top App Bar: Back button, "MY RIDING MAP" pill, Export button
  const topY = 82;

  // Back button
  ctx.beginPath();
  ctx.arc(PAD + 22, topY + 20, 20, 0, Math.PI * 2);
  ctx.fillStyle = SURFACE.card;
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(PAD + 26, topY + 13);
  ctx.lineTo(PAD + 18, topY + 20);
  ctx.lineTo(PAD + 26, topY + 27);
  ctx.strokeStyle = SURFACE.textPrimary;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();

  // Center Title Pill
  const pillW = 204;
  const pillX = W / 2 - pillW / 2;
  roundRect(ctx, pillX, topY, pillW, 40, 20);
  ctx.fillStyle = SURFACE.card;
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairlineTop;
  ctx.lineWidth = 1;
  ctx.stroke();

  const dotPulse = 0.65 + Math.sin(time * 3.5) * 0.35;
  ctx.beginPath();
  ctx.arc(pillX + 24, topY + 20, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = withAlpha(CRUIZR_PALETTE.orange, dotPulse);
  ctx.fill();

  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 12.5px ${FONT_UI}`;
  drawTrackedText(ctx, "MY RIDING MAP", pillX + 38, topY + 24.5, 1.5, "left");

  // Export / Share button
  const expX = W - PAD - 22;
  ctx.beginPath();
  ctx.arc(expX, topY + 20, 20, 0, Math.PI * 2);
  ctx.fillStyle = SURFACE.card;
  ctx.fill();
  ctx.strokeStyle = SURFACE.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Minimal download glyph
  ctx.beginPath();
  ctx.moveTo(expX, topY + 13);
  ctx.lineTo(expX, topY + 23);
  ctx.moveTo(expX - 4.5, topY + 19);
  ctx.lineTo(expX, topY + 23.5);
  ctx.lineTo(expX + 4.5, topY + 19);
  ctx.moveTo(expX - 6, topY + 27);
  ctx.lineTo(expX + 6, topY + 27);
  ctx.strokeStyle = SURFACE.textPrimary;
  ctx.lineWidth = 1.7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();

  // Time Range Filter Pills
  const filterY = 138;
  const filterGap = 10;
  const filterW = (INNER_W - filterGap * 2) / 3;
  const filters = [
    { label: "This Week", active: false },
    { label: "This Month", active: true },
    { label: "All Time", active: false },
  ];

  filters.forEach((f, i) => {
    const fx = PAD + i * (filterW + filterGap);
    roundRect(ctx, fx, filterY, filterW, 42, 21);
    if (f.active) {
      const grad = ctx.createLinearGradient(fx, filterY, fx + filterW, filterY + 42);
      grad.addColorStop(0, CRUIZR_PALETTE.orange);
      grad.addColorStop(1, "#EA580C");
      ctx.fillStyle = grad;
      ctx.fill();
    } else {
      ctx.fillStyle = SURFACE.card;
      ctx.fill();
      ctx.strokeStyle = SURFACE.hairline;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = f.active ? "#FFFFFF" : SURFACE.textSecondary;
    ctx.font = `${f.active ? "700" : "600"} 13.5px ${FONT_UI}`;
    ctx.fillText(f.label, fx + filterW / 2, filterY + 26);
  });

  // Dark Cartographic India Map Viewport
  const mapX = PAD;
  const mapY = 198;
  const mapW = INNER_W;
  const mapH = 528;

  ctx.save();
  roundRect(ctx, mapX, mapY, mapW, mapH, 26);
  ctx.clip();

  // Deep midnight ocean background
  const oceanGrad = ctx.createLinearGradient(mapX, mapY, mapX, mapY + mapH);
  oceanGrad.addColorStop(0, "#0A1322");
  oceanGrad.addColorStop(1, "#060B14");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(mapX, mapY, mapW, mapH);

  // Subtle lat/lon cartographic grid
  ctx.strokeStyle = "rgba(148, 163, 184, 0.045)";
  ctx.lineWidth = 1;
  for (let gx = mapX + 56; gx < mapX + mapW; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, mapY);
    ctx.lineTo(gx, mapY + mapH);
    ctx.stroke();
  }
  for (let gy = mapY + 56; gy < mapY + mapH; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(mapX, gy);
    ctx.lineTo(mapX + mapW, gy);
    ctx.stroke();
  }

  // Stylized India Landmass Silhouette (higher contrast for instant readability)
  const indiaPts: [number, number][] = [
    [226, 224], // Ladakh / J&K North
    [264, 240],
    [278, 272], // Himachal / Uttarakhand
    [318, 310], // UP / Nepal border
    [388, 332], // Bihar / Northeast entry
    [442, 322], // Arunachal
    [448, 366],
    [400, 392], // West Bengal
    [368, 446], // Odisha
    [332, 498], // Andhra coast
    [296, 568], // Tamil Nadu
    [254, 666], // Kanyakumari
    [218, 626], // Kerala
    [190, 548], // Karnataka / Goa
    [160, 476], // Maharashtra / Mumbai
    [114, 434], // Gujarat Saurashtra
    [98, 392], // Kutch
    [144, 362], // Rajasthan West
    [184, 300], // Punjab
    [196, 252], // J&K West
  ];

  ctx.beginPath();
  indiaPts.forEach(([px, py], idx) => {
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  const landGrad = ctx.createLinearGradient(120, 224, 360, 666);
  landGrad.addColorStop(0, "#1C2F4E");
  landGrad.addColorStop(1, "#122036");
  ctx.fillStyle = landGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(226, 232, 240, 0.48)";
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Crisp internal state borders
  ctx.strokeStyle = "rgba(203, 213, 225, 0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(192, 332);
  ctx.lineTo(296, 332);
  ctx.moveTo(150, 404);
  ctx.lineTo(366, 412);
  ctx.moveTo(170, 486);
  ctx.lineTo(332, 496);
  ctx.moveTo(202, 560);
  ctx.lineTo(296, 566);
  ctx.moveTo(248, 332);
  ctx.lineTo(248, 560);
  ctx.moveTo(318, 332);
  ctx.lineTo(348, 466);
  ctx.stroke();

  // State Codes & Major Cities
  const stateLabels = [
    { t: "LA", x: 244, y: 250 },
    { t: "JK", x: 210, y: 270 },
    { t: "HP", x: 242, y: 296 },
    { t: "PB", x: 202, y: 314 },
    { t: "UK", x: 276, y: 322 },
    { t: "HR", x: 222, y: 342 },
    { t: "UP", x: 294, y: 366 },
    { t: "RJ", x: 170, y: 382 },
    { t: "MP", x: 246, y: 422 },
    { t: "GJ", x: 128, y: 418 },
    { t: "MH", x: 204, y: 486 },
    { t: "KA", x: 220, y: 572 },
    { t: "WB", x: 378, y: 400 },
    { t: "TN", x: 266, y: 616 },
  ];

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(226, 232, 240, 0.56)";
  ctx.font = `700 10.5px ${FONT_MONO}`;
  stateLabels.forEach((s) => ctx.fillText(s.t, s.x, s.y));

  // Major City Dots + Crisp Labels
  const cities = [
    { name: "Leh", x: 248, y: 264, dx: 8 },
    { name: "Delhi", x: 238, y: 356, dx: 8 },
    { name: "Jaipur", x: 212, y: 378, dx: -44 },
    { name: "Mumbai", x: 168, y: 484, dx: -48 },
    { name: "Goa", x: 192, y: 544, dx: -32 },
    { name: "Hyderabad", x: 268, y: 520, dx: 8 },
    { name: "Bengaluru", x: 242, y: 594, dx: -64 },
    { name: "Chennai", x: 286, y: 592, dx: 8 },
    { name: "Kolkata", x: 388, y: 392, dx: -48 },
  ];
  cities.forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(241, 245, 249, 0.82)";
    ctx.font = `600 11px ${FONT_UI}`;
    ctx.fillText(c.name, c.x + c.dx, c.y + 3.5);
  });

  // Helper to draw glowing layered heatmap route lines
  const drawCoveredRoute = (
    pts: [number, number][],
    primary = true,
    color: string = CRUIZR_PALETTE.orange
  ) => {
    const trace = () => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => {
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
    };

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Outer ambient bloom
    trace();
    ctx.strokeStyle = withAlpha(color, primary ? 0.3 : 0.2);
    ctx.lineWidth = primary ? 16 : 10;
    ctx.stroke();

    // Mid saturated stroke
    trace();
    ctx.strokeStyle = primary ? color : withAlpha(color, 0.9);
    ctx.lineWidth = primary ? 6.2 : 3.8;
    ctx.stroke();

    // Hot bright core
    trace();
    ctx.strokeStyle = primary ? "#FEF3C7" : "rgba(255, 251, 235, 0.8)";
    ctx.lineWidth = primary ? 2.1 : 1.3;
    ctx.stroke();
  };

  // Primary Covered Corridor: Delhi -> Chandigarh -> Manali -> Leh spine
  const northRoute: [number, number][] = [
    [238, 356],
    [236, 336],
    [232, 316],
    [239, 298],
    [244, 282],
    [248, 264],
  ];
  // Secondary Covered Corridors across India
  const ukRoute: [number, number][] = [
    [238, 356],
    [254, 342],
    [270, 324],
    [282, 316],
  ];
  const rjGujaratRoute: [number, number][] = [
    [238, 356],
    [212, 378],
    [176, 396],
    [146, 416],
    [168, 484],
  ];
  const westCoastRoute: [number, number][] = [
    [168, 484],
    [186, 496],
    [184, 520],
    [192, 544],
    [214, 574],
    [242, 594],
  ];
  const deccanRoute: [number, number][] = [
    [186, 496],
    [228, 506],
    [268, 520],
    [256, 558],
    [242, 594],
  ];
  const southLoopRoute: [number, number][] = [
    [242, 594],
    [264, 598],
    [286, 592],
    [268, 632],
    [254, 656],
    [232, 622],
    [242, 594],
  ];
  const centralRoute: [number, number][] = [
    [168, 484],
    [214, 456],
    [246, 424],
    [238, 356],
  ];
  const eastRoute: [number, number][] = [
    [238, 356],
    [274, 374],
    [320, 386],
    [358, 392],
    [388, 392],
  ];

  drawCoveredRoute(eastRoute, false, CRUIZR_PALETTE.cyan);
  drawCoveredRoute(centralRoute, false, CRUIZR_PALETTE.orange);
  drawCoveredRoute(ukRoute, false, CRUIZR_PALETTE.amber);
  drawCoveredRoute(rjGujaratRoute, false, CRUIZR_PALETTE.orange);
  drawCoveredRoute(deccanRoute, false, CRUIZR_PALETTE.cyan);
  drawCoveredRoute(southLoopRoute, false, CRUIZR_PALETTE.emerald);
  drawCoveredRoute(westCoastRoute, true, CRUIZR_PALETTE.orange);
  drawCoveredRoute(northRoute, true, CRUIZR_PALETTE.orange);

  // Pulsing origin & summit hub nodes
  const pulseR = 6 + Math.sin(time * 3.2) * 2.5;
  [
    { x: 238, y: 356, col: CRUIZR_PALETTE.orange },
    { x: 248, y: 264, col: CRUIZR_PALETTE.amber },
    { x: 168, y: 484, col: CRUIZR_PALETTE.orange },
    { x: 242, y: 594, col: CRUIZR_PALETTE.cyan },
    { x: 388, y: 392, col: CRUIZR_PALETTE.cyan },
  ].forEach((node) => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, pulseR + 4, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(node.col, 0.3);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFBEB";
    ctx.fill();
  });

  // Top-right subtle coverage badge inside map
  roundRect(ctx, mapX + mapW - 156, mapY + 16, 140, 30, 15);
  ctx.fillStyle = "rgba(9, 11, 16, 0.85)";
  ctx.fill();
  ctx.strokeStyle = withAlpha(CRUIZR_PALETTE.orange, 0.45);
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = CRUIZR_PALETTE.orange;
  ctx.font = `700 10.5px ${FONT_MONO}`;
  ctx.fillText("14 STATES COVERED", mapX + mapW - 86, mapY + 35);

  ctx.restore();

  // Map frame hairline
  roundRect(ctx, mapX, mapY, mapW, mapH, 26);
  ctx.strokeStyle = SURFACE.hairlineTop;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Mode Switcher Bar: My Map | #1 Rider | Compare
  const segY = 744;
  drawGlassCard(ctx, PAD, segY, INNER_W, 54, {
    radius: 27,
    fill: "rgba(13, 17, 26, 0.92)",
  });

  const segs = [
    { label: "My Map", active: true },
    { label: "#1 Rider", active: false },
    { label: "Compare", active: false },
  ];
  const segW = (INNER_W - 12) / 3;
  segs.forEach((s, i) => {
    const sx = PAD + 6 + i * segW;
    if (s.active) {
      const cyanGrad = ctx.createLinearGradient(sx, segY + 6, sx + segW, segY + 48);
      cyanGrad.addColorStop(0, CRUIZR_PALETTE.cyan);
      cyanGrad.addColorStop(1, "#0284C7");
      roundRect(ctx, sx, segY + 6, segW, 42, 21);
      ctx.fillStyle = cyanGrad;
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = s.active ? "#FFFFFF" : SURFACE.textSecondary;
    ctx.font = `${s.active ? "700" : "600"} 13.5px ${FONT_UI}`;
    ctx.fillText(s.label, sx + segW / 2, segY + 32);
  });

  // Bottom Ride Coverage Summary Card
  const sumY = 816;
  drawGlassCard(ctx, PAD, sumY, INNER_W, 162, {
    radius: 24,
    fill: SURFACE.cardElevated,
  });

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `700 11.5px ${FONT_UI}`;
  drawTrackedText(ctx, "RIDE COVERAGE SUMMARY", W / 2, sumY + 34, 2, "center");

  const stats = [
    { val: "14,280", label: "Total km", col: CRUIZR_PALETTE.cyan },
    { val: "192h", label: "Ride Time", col: CRUIZR_PALETTE.orange },
    { val: "74", label: "Avg km/h", col: CRUIZR_PALETTE.amber },
    { val: "38", label: "Rides", col: CRUIZR_PALETTE.emerald },
  ];

  const colW = INNER_W / stats.length;
  stats.forEach((st, i) => {
    const cx = PAD + i * colW + colW / 2;

    // Subtle vertical divider between columns
    if (i > 0) {
      ctx.fillStyle = SURFACE.hairline;
      ctx.fillRect(PAD + i * colW, sumY + 56, 1, 82);
    }

    // Minimal color-coded telemetry dot/ring above metric
    ctx.beginPath();
    ctx.arc(cx, sumY + 66, 9, 0, Math.PI * 2);
    ctx.fillStyle = withAlpha(st.col, 0.14);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, sumY + 66, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = st.col;
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `700 23px ${FONT_DISPLAY}`;
    ctx.fillText(st.val, cx, sumY + 108);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `500 12px ${FONT_UI}`;
    ctx.fillText(st.label, cx, sumY + 132);
  });
}

/* -------------------------------------------------------------------------- */
/*  6. OUTRO — Flagship Subscription Sheet                                    */
/* -------------------------------------------------------------------------- */

function drawOutroScreen(ctx: CanvasRenderingContext2D) {
  drawMicroPill(ctx, "MEMBERSHIP", PAD, 88, CRUIZR_PALETTE.orange, false);

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `700 32px ${FONT_DISPLAY}`;
  ctx.fillText("Ride Unlimited.", PAD, 162);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 15px ${FONT_UI}`;
  ctx.fillText("Start free on Android · Upgrade anytime", PAD, 190);

  const plans = [
    {
      name: "Free Starter",
      price: "₹0",
      period: "forever",
      desc: "Cockpit HUD · 7 Bikes · Crash SOS",
      accent: "#94A3B8",
      featured: false,
    },
    {
      name: "24H Day Pass",
      price: "₹49",
      period: "/ ride",
      desc: "Unlimited 0G Mesh · Wind Gate DSP",
      accent: CRUIZR_PALETTE.amber,
      featured: false,
    },
    {
      name: "CRUIZR PRO",
      price: "₹159",
      period: "/ month",
      desc: "999 Bikes · Marshal Rank 80 · GoPro HUD",
      accent: CRUIZR_PALETTE.orange,
      featured: true,
    },
    {
      name: "EXPEDITION",
      price: "₹379",
      period: "/ month",
      desc: "Sponsors Entire Convoy Free",
      accent: CRUIZR_PALETTE.purple,
      featured: false,
    },
  ];

  let cursorY = 222;
  plans.forEach((p) => {
    const h = p.featured ? 132 : 104;
    drawGlassCard(ctx, PAD, cursorY, INNER_W, h, {
      radius: 22,
      fill: p.featured ? SURFACE.cardElevated : SURFACE.card,
      accent: p.featured ? p.accent : undefined,
      accentStrength: p.featured ? 0.36 : 0,
    });

    const contentOffset = p.featured ? 22 : 0;

    if (p.featured) {
      roundRect(ctx, PAD + 22, cursorY + 16, 108, 22, 11);
      ctx.fillStyle = withAlpha(p.accent, 0.2);
      ctx.fill();
      ctx.fillStyle = p.accent;
      ctx.font = `700 10px ${FONT_MONO}`;
      drawTrackedText(ctx, "MOST POPULAR", PAD + 76, cursorY + 30.5, 1, "center");
    }

    ctx.textAlign = "left";
    ctx.fillStyle = SURFACE.textPrimary;
    ctx.font = `700 20px ${FONT_DISPLAY}`;
    ctx.fillText(p.name, PAD + 22, cursorY + 42 + contentOffset);

    ctx.fillStyle = SURFACE.textSecondary;
    ctx.font = `500 14px ${FONT_UI}`;
    ctx.fillText(p.desc, PAD + 22, cursorY + 70 + contentOffset);

    ctx.textAlign = "right";
    ctx.fillStyle = p.featured ? p.accent : SURFACE.textPrimary;
    ctx.font = `700 24px ${FONT_DISPLAY}`;
    ctx.fillText(p.price, W - PAD - 22, cursorY + 46 + contentOffset);

    ctx.fillStyle = SURFACE.textMuted;
    ctx.font = `500 12px ${FONT_UI}`;
    ctx.fillText(p.period, W - PAD - 22, cursorY + 66 + contentOffset);

    cursorY += h + 14;
  });

  // Free Trial Perk Row
  const refY = cursorY + 8;
  drawGlassCard(ctx, PAD, refY, INNER_W, 84, { radius: 20 });

  ctx.textAlign = "left";
  ctx.fillStyle = SURFACE.textPrimary;
  ctx.font = `600 16px ${FONT_UI}`;
  ctx.fillText("FREE 7-Day CRUIZR PRO Pass", PAD + 22, refY + 38);

  ctx.fillStyle = SURFACE.textSecondary;
  ctx.font = `500 13px ${FONT_UI}`;
  ctx.fillText("Included for every new download", PAD + 22, refY + 62);

  drawChevron(ctx, W - PAD - 22, refY + 42, 5.5, CRUIZR_PALETTE.emerald);

  // Solid Crisp Primary CTA Button
  const ctaY = refY + 104;
  const ctaGrad = ctx.createLinearGradient(PAD, ctaY, W - PAD, ctaY + 66);
  ctaGrad.addColorStop(0, CRUIZR_PALETTE.orange);
  ctaGrad.addColorStop(1, "#EA580C");

  roundRect(ctx, PAD, ctaY, INNER_W, 66, 20);
  ctx.fillStyle = ctaGrad;
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 17px ${FONT_DISPLAY}`;
  ctx.fillText("Get CRUIZR on Google Play", W / 2, ctaY + 39);

  ctx.fillStyle = SURFACE.textMuted;
  ctx.font = `500 12px ${FONT_UI}`;
  ctx.fillText("Android 10+ · No hardware intercom required", W / 2, ctaY + 90);
}

/* -------------------------------------------------------------------------- */
/*  Renderer Handle                                                           */
/* -------------------------------------------------------------------------- */

export interface PhoneScreenHandle {
  texture: THREE.CanvasTexture;
  render: (chapterId: ConvoyChapterId, time: number) => void;
  dispose: () => void;
}

/**
 * Renders live, 2x Retina animated CRUIZR UI screens onto a Three.js CanvasTexture
 * for the floating 3D titanium smartphone.
 */
export function createPhoneScreenRenderer(): PhoneScreenHandle {
  const canvas = document.createElement("canvas");
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
  const renderDpr = isMobile ? 1 : DPR;
  canvas.width = W * renderDpr;
  canvas.height = H * renderDpr;
  const ctx = canvas.getContext("2d")!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 8;

  let lastDraw = -1;
  let lastChapter: ConvoyChapterId | null = null;
  let chapterChangedAt = 0;

  const drawChapter = (chapterId: ConvoyChapterId, time: number) => {
    switch (chapterId) {
      case "hero":
        drawHeroScreen(ctx, time);
        break;
      case "intercom":
        drawIntercomScreen(ctx, time);
        break;
      case "radar":
        drawRadarScreen(ctx, time);
        break;
      case "safety":
        drawSafetyScreen(ctx, time);
        break;
      case "garage":
        drawGarageScreen(ctx, time);
        break;
      case "heatmap":
        drawRidingMapScreen(ctx, time);
        break;
      case "outro":
        drawOutroScreen(ctx);
        break;
    }
  };

  const render = (chapterId: ConvoyChapterId, time: number) => {
    const chapterSwitched = chapterId !== lastChapter;
    // Throttle canvas texture uploads (10 fps on mobile, 24 fps on desktop) to avoid GPU stalls
    const minInterval = isMobile ? 0.1 : 0.042;
    if (!chapterSwitched && time - lastDraw < minInterval) {
      return;
    }

    if (chapterSwitched) {
      chapterChangedAt = time;
      lastChapter = chapterId;
    }
    lastDraw = time;

    const accent = getAccentForChapter(chapterId);
    const enterT = Math.min(1, Math.max(0, (time - chapterChangedAt) / 0.28));
    // Smooth cubic ease-out entrance
    const eased = 1 - Math.pow(1 - enterT, 3);

    ctx.save();
    ctx.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Clip to OLED screen bezel radius
    roundRect(ctx, 0, 0, W, H, 64);
    ctx.clip();

    // Deep OLED obsidian background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, SURFACE.bgTop);
    bg.addColorStop(1, SURFACE.bgBottom);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Restrained atmospheric top glow (14% peak opacity — subtle, not neon)
    const glow = ctx.createRadialGradient(W * 0.5, 60, 10, W * 0.5, 60, 420);
    glow.addColorStop(0, withAlpha(accent, 0.14));
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H * 0.55);

    // Chapter content with subtle native slide-fade transition
    ctx.save();
    ctx.globalAlpha = 0.25 + eased * 0.75;
    ctx.translate(0, (1 - eased) * 14);
    drawChapter(chapterId, time);
    ctx.restore();

    // Persistent system chrome
    drawStatusBar(ctx, accent, chapterId, time);

    // Home indicator
    roundRect(ctx, W / 2 - 72, H - 24, 144, 5, 2.5);
    ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
    ctx.fill();

    // Subtle glass specular reflection across upper corner
    const sheen = ctx.createLinearGradient(0, 0, W * 0.9, H * 0.38);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0.055)");
    sheen.addColorStop(0.45, "rgba(255, 255, 255, 0.015)");
    sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H * 0.42);

    // Inner glass bezel hairline
    roundRect(ctx, 1, 1, W - 2, H - 2, 63);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
    texture.needsUpdate = true;
  };

  const dispose = () => {
    texture.dispose();
  };

  return { texture, render, dispose };
}
