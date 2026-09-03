/**
 * Custom medical SVG icons for OncoSein tool cards.
 * All icons use a 24×24 viewBox, stroke-based style (fill="none" + accents).
 */
import React from "react";
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  G,
  Polyline,
} from "react-native-svg";

type P = { color: string; size?: number };
const W = 2; // default strokeWidth

// ─── Syringe (Dose Calculator) ───────────────────────────────────────────────
export function IconSyringe({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Plunger rod */}
      <Line x1="2" y1="12" x2="5" y2="12" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Barrel */}
      <Rect x="5" y="9" width="13" height="6" rx="1.5" stroke={color} strokeWidth={W} />
      {/* Calibration marks inside barrel */}
      <Line x1="10" y1="9" x2="10" y2="15" stroke={color} strokeWidth={1} opacity={0.6} />
      <Line x1="13.5" y1="9" x2="13.5" y2="15" stroke={color} strokeWidth={1} opacity={0.6} />
      {/* Needle hub */}
      <Path d="M18,10.5 L18,13.5 L20,13 L20,11 Z" fill={color} opacity={0.8} />
      {/* Needle */}
      <Line x1="20" y1="12" x2="23" y2="12" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      {/* Plunger handle */}
      <Path d="M2,10 L2,14" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      {/* Liquid fill hint */}
      <Path d="M6,10 L6,14 L10,14 L10,10 Z" fill={color} opacity={0.15} />
    </Svg>
  );
}

// ─── Cell Cycle (CDK4/6 Adjuvant) ────────────────────────────────────────────
export function IconCellCycle({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Main cell */}
      <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={W} />
      {/* Chromosomes (X shape) */}
      <Path d="M9,9 L12,12 L9,15" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M15,9 L12,12 L15,15" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      {/* Centrosome dots */}
      <Circle cx="12" cy="12" r="1.5" fill={color} />
      {/* Mitotic spindle dots at poles */}
      <Circle cx="12" cy="4" r="1.2" fill={color} opacity={0.7} />
      <Circle cx="12" cy="20" r="1.2" fill={color} opacity={0.7} />
    </Svg>
  );
}

// ─── Spreading Metastasis (CDK4/6 Metastatic) ────────────────────────────────
export function IconSpreadingCell({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Central cell */}
      <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.15} />
      <Circle cx="12" cy="12" r="1.8" fill={color} />
      {/* Satellite cells */}
      <Circle cx="4" cy="5" r="2.5" stroke={color} strokeWidth={1.5} />
      <Circle cx="20" cy="5" r="2.5" stroke={color} strokeWidth={1.5} />
      <Circle cx="4" cy="19" r="2.5" stroke={color} strokeWidth={1.5} />
      <Circle cx="20" cy="19" r="2.5" stroke={color} strokeWidth={1.5} />
      {/* Migration arrows */}
      <Line x1="8.5" y1="8.5" x2="6" y2="6.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1.5 1" />
      <Line x1="15.5" y1="8.5" x2="18" y2="6.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1.5 1" />
      <Line x1="8.5" y1="15.5" x2="6" y2="17.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1.5 1" />
      <Line x1="15.5" y1="15.5" x2="18" y2="17.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1.5 1" />
    </Svg>
  );
}

// ─── Antibody (HER2) ─────────────────────────────────────────────────────────
export function IconAntibody({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Trunk */}
      <Path d="M12,14 L12,22" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Hinge */}
      <Path d="M8,13 L12,14 L16,13" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Fab arms */}
      <Path d="M8,13 L5,8 L5,4" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16,13 L19,8 L19,4" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Binding domains (Fab tips) */}
      <Circle cx="5" cy="3.5" r="2" fill={color} opacity={0.9} />
      <Circle cx="19" cy="3.5" r="2" fill={color} opacity={0.9} />
      {/* Receptor docking site */}
      <Path d="M9,22 L15,22" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M10,20 L10,22 M14,20 L14,22" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      {/* Complement receptor (Fc) knobs */}
      <Circle cx="10" cy="19" r="1.2" fill={color} opacity={0.6} />
      <Circle cx="14" cy="19" r="1.2" fill={color} opacity={0.6} />
    </Svg>
  );
}

// ─── Triple Negative Target ───────────────────────────────────────────────────
export function IconTripleNeg({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Three overlapping circles */}
      <Circle cx="9" cy="9.5" r="6" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.1} />
      <Circle cx="15" cy="9.5" r="6" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.1} />
      <Circle cx="12" cy="15" r="6" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.1} />
      {/* Triple negative X */}
      <Path d="M10.5,11.5 L13.5,14.5 M13.5,11.5 L10.5,14.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Checklist G8 ────────────────────────────────────────────────────────────
export function IconChecklist({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Clipboard board */}
      <Rect x="4" y="5" width="16" height="18" rx="2" stroke={color} strokeWidth={W} />
      {/* Clipboard clip */}
      <Path d="M9,5 L9,3 Q9,2 10,2 L14,2 Q15,2 15,3 L15,5" stroke={color} strokeWidth={W} strokeLinejoin="round" />
      {/* Check items */}
      <Path d="M8,10 L9.5,11.5 L12,9" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Line x1="14" y1="10.5" x2="18" y2="10.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M8,15 L9.5,16.5 L12,14" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Line x1="14" y1="15.5" x2="18" y2="15.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      {/* G8 score badge */}
      <Rect x="7" y="18" width="5" height="3.5" rx="1" fill={color} opacity={0.2} />
      <Line x1="14" y1="19.5" x2="17" y2="19.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Elderly Person with Cane (Geriatric) ────────────────────────────────────
export function IconElderly({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Head */}
      <Circle cx="12" cy="4" r="2.5" stroke={color} strokeWidth={W} />
      {/* Bent body */}
      <Path d="M12,6.5 L12,12 L9,16" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Arm reaching forward to cane */}
      <Path d="M12,9 L16,11 L17,15" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Cane */}
      <Path d="M17,15 L17,21" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Cane hook */}
      <Path d="M17,15 Q19,13 18,12" stroke={color} strokeWidth={W} strokeLinecap="round" fill="none" />
      {/* Legs */}
      <Path d="M9,16 L7.5,21" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M9,16 L11,21" stroke={color} strokeWidth={W} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Pregnancy ────────────────────────────────────────────────────────────────
export function IconPregnancy({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Head */}
      <Circle cx="12" cy="3.5" r="2.5" stroke={color} strokeWidth={W} />
      {/* Pregnant belly + body silhouette */}
      <Path
        d="M12,6 C10,6 8,7 7,9 C6,11 6,13 7,15 C8,17 9,18 10,19 L14,19 C15,18 16,17 17,15 C18.5,12 17.5,9 16,7.5 C15,6.5 13.5,6 12,6 Z"
        stroke={color}
        strokeWidth={W}
        fill={color}
        fillOpacity={0.12}
      />
      {/* Baby inside belly */}
      <Circle cx="12" cy="13" r="3" stroke={color} strokeWidth={1.2} fill={color} fillOpacity={0.08} />
      <Path d="M11,12.5 Q12,11 13,12.5" stroke={color} strokeWidth={1.2} strokeLinecap="round" fill="none" />
      {/* Legs */}
      <Path d="M10,19 L9,23" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M14,19 L15,23" stroke={color} strokeWidth={W} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Bone with Metastatic Lesion ──────────────────────────────────────────────
export function IconBone({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Bone outline — horizontal */}
      <Path
        d="M8,11 C8,9.3 6.5,8.5 6.5,7 C6.5,5.5 7.7,4.5 9,6 L15,6 C16.3,4.5 17.5,5.5 17.5,7 C17.5,8.5 16,9.3 16,11 C16,12.7 17.5,13.5 17.5,15 C17.5,16.5 16.3,17.5 15,16 L9,16 C7.7,17.5 6.5,16.5 6.5,15 C6.5,13.5 8,12.7 8,11 Z"
        stroke={color}
        strokeWidth={W}
        fill={color}
        fillOpacity={0.12}
        strokeLinejoin="round"
      />
      {/* Metastatic lesion (destructive lesion spot) */}
      <Circle cx="12" cy="11" r="2.2" fill={color} opacity={0.85} />
      <Path d="M11,10 L13,12 M13,10 L11,12" stroke="white" strokeWidth={1.2} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Brain with Lesions ───────────────────────────────────────────────────────
export function IconBrain({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Left hemisphere */}
      <Path
        d="M12,20 C12,20 8,20 6,18 C4,16 3,14 3,11 C3,8 5,5.5 8,4.5 C9,4.2 10,4 11,4.5 L12,5"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill={color}
        fillOpacity={0.1}
      />
      {/* Right hemisphere */}
      <Path
        d="M12,20 C12,20 16,20 18,18 C20,16 21,14 21,11 C21,8 19,5.5 16,4.5 C15,4.2 14,4 13,4.5 L12,5"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill={color}
        fillOpacity={0.1}
      />
      {/* Midline fissure */}
      <Path d="M12,5 L12,20" stroke={color} strokeWidth={1} strokeDasharray="2 1.5" />
      {/* Gyri/sulci wrinkles left */}
      <Path d="M5.5,10 C6.5,9 7.5,10 8.5,9" stroke={color} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      <Path d="M5,14 C6,13 7,14 8,13" stroke={color} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      {/* Gyri right */}
      <Path d="M15.5,10 C16.5,9 17.5,10 18.5,9" stroke={color} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      <Path d="M16,14 C17,13 18,14 18.5,13.5" stroke={color} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      {/* Metastatic lesions (glowing dots) */}
      <Circle cx="7.5" cy="12" r="1.8" fill={color} opacity={0.9} />
      <Circle cx="16.5" cy="8" r="1.8" fill={color} opacity={0.9} />
    </Svg>
  );
}

// ─── DNA Double Helix (BRCA) ──────────────────────────────────────────────────
export function IconDNA({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Left strand */}
      <Path
        d="M8,3 C11,5.5 9,8.5 12,11 C15,13.5 13,16.5 16,19 L16,21"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill="none"
      />
      {/* Right strand */}
      <Path
        d="M16,3 C13,5.5 15,8.5 12,11 C9,13.5 11,16.5 8,19 L8,21"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill="none"
      />
      {/* Base pairs (rungs) */}
      <Line x1="9.5" y1="5.5" x2="14.5" y2="5.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />
      <Line x1="10" y1="9" x2="14" y2="9" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />
      <Line x1="10" y1="13" x2="14" y2="13" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />
      <Line x1="9.5" y1="16.5" x2="14.5" y2="16.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />
      {/* Terminal dots */}
      <Circle cx="8" cy="3" r="1.2" fill={color} />
      <Circle cx="16" cy="3" r="1.2" fill={color} />
      <Circle cx="8" cy="21" r="1.2" fill={color} />
      <Circle cx="16" cy="21" r="1.2" fill={color} />
    </Svg>
  );
}

// ─── PARP Target / Olaparib ───────────────────────────────────────────────────
export function IconPARPTarget({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Bullseye */}
      <Circle cx="12" cy="11" r="9" stroke={color} strokeWidth={W} />
      <Circle cx="12" cy="11" r="5.5" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.07} />
      <Circle cx="12" cy="11" r="2" fill={color} opacity={0.9} />
      {/* DNA strand cutting (PARP repair) */}
      <Path d="M5,20 L8,17" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeDasharray="1.5 1" />
      <Path d="M8,17 L11,19" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeDasharray="1.5 1" />
      {/* Scissors / cut symbol */}
      <Path d="M15,18 L19,21" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M19,18 L15,21" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Capsule Pill ─────────────────────────────────────────────────────────────
export function IconCapsule({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Main capsule */}
      <Path
        d="M4,12 C4,8.7 6.7,6 10,6 L14,6 C17.3,6 20,8.7 20,12 C20,15.3 17.3,18 14,18 L10,18 C6.7,18 4,15.3 4,12 Z"
        stroke={color}
        strokeWidth={W}
      />
      {/* Left half (filled) */}
      <Path
        d="M4,12 C4,8.7 6.7,6 10,6 L12,6 L12,18 L10,18 C6.7,18 4,15.3 4,12 Z"
        fill={color}
        opacity={0.8}
      />
      {/* Dividing line */}
      <Line x1="12" y1="6" x2="12" y2="18" stroke={color} strokeWidth={1.5} />
      {/* Shine on right half */}
      <Path d="M14,8 C16,8 17.5,9.5 17.5,11" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.4} />
      {/* Small formula marks on left half */}
      <Line x1="7.5" y1="11" x2="9.5" y2="11" stroke="white" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
      <Line x1="8.5" y1="9.5" x2="8.5" y2="12.5" stroke="white" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
    </Svg>
  );
}

// ─── ADC / T-DM1 (Antibody-Drug Conjugate) ────────────────────────────────────
export function IconADC({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Mini antibody Y */}
      <Path d="M12,13 L12,18" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M7,12 L12,13 L17,12" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M7,12 L5,7 L5,4" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M17,12 L19,7 L19,4" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="5" cy="3.5" r="1.8" fill={color} opacity={0.9} />
      <Circle cx="19" cy="3.5" r="1.8" fill={color} opacity={0.9} />
      {/* Drug payload hexagons attached to arms */}
      <Path d="M3,9 L5,7.5 L7,9 L7,11 L5,12 L3,11 Z" fill={color} opacity={0.7} />
      <Path d="M17,9 L19,7.5 L21,9 L21,11 L19,12 L17,11 Z" fill={color} opacity={0.7} />
      {/* Linker dots */}
      <Circle cx="5" cy="7" r="0.8" fill="white" opacity={0.9} />
      <Circle cx="19" cy="7" r="0.8" fill="white" opacity={0.9} />
    </Svg>
  );
}

// ─── Immune Checkpoint / Pembrolizumab ────────────────────────────────────────
export function IconImmunotherapy({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* T-cell body */}
      <Circle cx="12" cy="12" r="7" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.1} />
      {/* Surface receptors (PD-1) */}
      <Path d="M5.5,9 L3,8 M5.5,12 L3,12 M5.5,15 L3,16" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M18.5,9 L21,8 M18.5,12 L21,12 M18.5,15 L21,16" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      {/* PD-1/PD-L1 block (lock symbol in center) */}
      <Rect x="9.5" y="11" width="5" height="4.5" rx="1" stroke={color} strokeWidth={1.5} fill={color} fillOpacity={0.2} />
      <Path d="M10.5,11 C10.5,9.3 13.5,9.3 13.5,11" stroke={color} strokeWidth={1.5} strokeLinecap="round" fill="none" />
      <Circle cx="12" cy="13" r="0.7" fill={color} />
    </Svg>
  );
}

// ─── Heart with ECG (Cardiotoxicity) ─────────────────────────────────────────
export function IconHeartECG({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Heart shape */}
      <Path
        d="M12,20 C12,20 3,14 3,8 C3,5.2 5.2,3 8,3 C9.8,3 11.4,3.9 12,5 C12.6,3.9 14.2,3 16,3 C18.8,3 21,5.2 21,8 C21,14 12,20 12,20 Z"
        stroke={color}
        strokeWidth={W}
        fill={color}
        fillOpacity={0.15}
        strokeLinejoin="round"
      />
      {/* ECG wave crossing through heart */}
      <Polyline
        points="3,12 6,12 7.5,9 9,15 11,10 13,13 14.5,12 18,12 21,12"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

// ─── Drug Interaction (two pills + arrow) ─────────────────────────────────────
export function IconDrugInteraction({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Pill 1 (left, diagonal) */}
      <G transform="rotate(-45, 7, 7)">
        <Rect x="3.5" y="4.5" width="7" height="4" rx="2" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.15} />
        <Line x1="7" y1="4.5" x2="7" y2="8.5" stroke={color} strokeWidth={1.2} />
      </G>
      {/* Pill 2 (right, diagonal opposite) */}
      <G transform="rotate(45, 17, 17)">
        <Rect x="13.5" y="14.5" width="7" height="4" rx="2" stroke={color} strokeWidth={1.8} fill={color} fillOpacity={0.15} />
        <Line x1="17" y1="14.5" x2="17" y2="18.5" stroke={color} strokeWidth={1.2} />
      </G>
      {/* Interaction arrow (lightning bolt) */}
      <Path d="M14,8 L11,12 L13,12 L10,16" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

// ─── Radiation Beams ──────────────────────────────────────────────────────────
export function IconRadiation({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Radiation source (center circle) */}
      <Circle cx="12" cy="12" r="2.5" fill={color} opacity={0.9} />
      {/* Fan beams — wedges */}
      <Path d="M12,12 L5,4 L9,2 Z" fill={color} opacity={0.25} />
      <Path d="M12,12 L9,2 L15,2 Z" fill={color} opacity={0.45} />
      <Path d="M12,12 L15,2 L19,4 Z" fill={color} opacity={0.25} />
      {/* Dashed boundary arcs */}
      <Path
        d="M5,4 Q12,8 19,4"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeDasharray="2 1.5"
        fill="none"
        opacity={0.7}
      />
      {/* Target lines (crosshairs below source) */}
      <Line x1="9" y1="18" x2="15" y2="18" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <Line x1="12" y1="15" x2="12" y2="21" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      {/* Crosshair circles */}
      <Circle cx="12" cy="18" r="3" stroke={color} strokeWidth={1.5} fill="none" />
    </Svg>
  );
}

// ─── Stethoscope ──────────────────────────────────────────────────────────────
export function IconStethoscope({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Chest piece (diaphragm) */}
      <Circle cx="8" cy="19" r="3" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.2} />
      <Circle cx="8" cy="19" r="1.2" fill={color} opacity={0.7} />
      {/* Tubing — main loop */}
      <Path
        d="M8,16 L8,10 Q8,5 13,5 Q18,5 18,10 L18,14"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill="none"
      />
      {/* Right earpiece tube */}
      <Path d="M18,14 Q20,17 19,20" stroke={color} strokeWidth={W} strokeLinecap="round" fill="none" />
      {/* Left earpiece tube */}
      <Path d="M8,10 Q6,7 7,4" stroke={color} strokeWidth={W} strokeLinecap="round" fill="none" />
      {/* Earpieces */}
      <Circle cx="7" cy="3.5" r="1.5" fill={color} opacity={0.8} />
      <Circle cx="19.5" cy="20.5" r="1.5" fill={color} opacity={0.8} />
    </Svg>
  );
}

// ─── Warning Cell (Adverse Effects) ──────────────────────────────────────────
export function IconWarningCell({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Hexagonal cell shape */}
      <Path
        d="M12,2 L20,7 L20,17 L12,22 L4,17 L4,7 Z"
        stroke={color}
        strokeWidth={W}
        strokeLinejoin="round"
        fill={color}
        fillOpacity={0.12}
      />
      {/* Warning triangle inside */}
      <Path
        d="M12,8 L16,16 L8,16 Z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
        fill={color}
        fillOpacity={0.2}
      />
      {/* ! */}
      <Line x1="12" y1="11" x2="12" y2="13.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle cx="12" cy="15" r="0.7" fill={color} />
    </Svg>
  );
}

// ─── Breast Silhouette (Reconstruction) ──────────────────────────────────────
export function IconBreast({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Chest/shoulder line */}
      <Path d="M3,7 Q5,5 8,5" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M16,5 Q19,5 21,7" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Left breast */}
      <Path
        d="M3,7 Q3,14 8,16 Q10,17 12,16 Q14,15 14,13 Q12,11 12,8"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill={color}
        fillOpacity={0.12}
      />
      {/* Right breast */}
      <Path
        d="M21,7 Q21,14 16,16 Q14,17 12,16 Q10,15 10,13 Q12,11 12,8"
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        fill={color}
        fillOpacity={0.12}
      />
      {/* Reconstruction suture line (left) */}
      <Path d="M6,16 Q7,17 8,16" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1 1" opacity={0.8} />
      {/* Implant marker */}
      <Ellipse cx="7.5" cy="13" rx="2.5" ry="1.5" stroke={color} strokeWidth={1} opacity={0.5} />
    </Svg>
  );
}

// ─── Microscope (Toxicity) ─────────────────────────────────────────────────────
export function IconMicroscope({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Stage / base */}
      <Line x1="5" y1="21" x2="19" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
      {/* Stage arm */}
      <Line x1="14" y1="21" x2="14" y2="17" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Stage platform */}
      <Line x1="11" y1="17" x2="17" y2="17" stroke={color} strokeWidth={W} strokeLinecap="round" />
      {/* Arm / body */}
      <Path d="M14,17 L14,6 L11,6" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Eyepiece */}
      <Rect x="8" y="3" width="6" height="4" rx="1" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.15} />
      {/* Objective */}
      <Path d="M11,7 L11,12" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      {/* Cell on stage */}
      <Circle cx="14" cy="19.5" r="1.5" stroke={color} strokeWidth={1.2} fill={color} fillOpacity={0.2} />
      <Circle cx="14" cy="19.5" r="0.5" fill={color} opacity={0.7} />
    </Svg>
  );
}

// ─── Staging Pyramid / TNM ─────────────────────────────────────────────────────
export function IconStaging({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* 4-level pyramid (stages I–IV) */}
      {/* Stage I — top */}
      <Path d="M12,3 L16,8 L8,8 Z" fill={color} opacity={0.9} />
      {/* Stage II */}
      <Path d="M8,8 L18,8 L18,12 L6,12 Z" fill={color} opacity={0.65} />
      {/* Stage III */}
      <Path d="M6,12 L19,12 L20,16 L4,16 Z" fill={color} opacity={0.4} />
      {/* Stage IV — base */}
      <Path d="M4,16 L20,16 L22,21 L2,21 Z" fill={color} opacity={0.2} />
      {/* Outline */}
      <Path d="M12,3 L22,21 L2,21 Z" stroke={color} strokeWidth={W} strokeLinejoin="round" fill="none" />
      {/* Level dividers */}
      <Line x1="8" y1="8" x2="16" y2="8" stroke={color} strokeWidth={1} opacity={0.6} />
      <Line x1="6" y1="12" x2="18" y2="12" stroke={color} strokeWidth={1} opacity={0.6} />
      <Line x1="4" y1="16" x2="20" y2="16" stroke={color} strokeWidth={1} opacity={0.6} />
    </Svg>
  );
}

// ─── Survival Chart / PREDICT ─────────────────────────────────────────────────
export function IconSurvivalChart({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Axes */}
      <Line x1="3" y1="21" x2="3" y2="3" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Line x1="3" y1="21" x2="22" y2="21" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      {/* Without treatment (step-down survival curve) */}
      <Path
        d="M3,8 L7,8 L7,11 L11,11 L11,14 L15,14 L15,17 L20,17"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.45}
      />
      {/* With treatment (higher survival curve) */}
      <Path
        d="M3,5 L7,5 L7,7 L11,7 L11,9 L15,9 L15,12 L20,12"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Benefit area shading */}
      <Path
        d="M3,5 L7,5 L7,7 L11,7 L11,9 L15,9 L15,12 L20,12 L20,17 L15,17 L15,14 L11,14 L11,11 L7,11 L7,8 L3,8 Z"
        fill={color}
        opacity={0.12}
      />
      {/* 5-yr and 10-yr markers */}
      <Line x1="11" y1="20" x2="11" y2="22" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
      <Line x1="19" y1="20" x2="19" y2="22" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </Svg>
  );
}

// ─── Trending Prognosis Chart ─────────────────────────────────────────────────
export function IconPrognosis({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Axes */}
      <Line x1="3" y1="21" x2="3" y2="4" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Line x1="3" y1="21" x2="21" y2="21" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      {/* Bars */}
      <Rect x="5" y="16" width="3.5" height="5" rx="1" fill={color} opacity={0.4} />
      <Rect x="10" y="12" width="3.5" height="9" rx="1" fill={color} opacity={0.6} />
      <Rect x="15" y="7" width="3.5" height="14" rx="1" fill={color} opacity={0.85} />
      {/* Trend arrow */}
      <Path d="M5,18 L11.5,14 L17,9" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M15,9 L17,9 L17,11" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Male Breast Cancer ────────────────────────────────────────────────────────
export function IconMaleBreast({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Male symbol */}
      <Circle cx="10" cy="10" r="5" stroke={color} strokeWidth={W} />
      <Line x1="14" y1="6" x2="20" y2="2" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M17,2 L20,2 L20,5" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Chest with mass indicator */}
      <Path d="M6,17 Q8,20 12,21 Q16,20 18,17" stroke={color} strokeWidth={W} strokeLinecap="round" fill="none" />
      <Circle cx="9" cy="19" r="2" stroke={color} strokeWidth={1.5} fill={color} fillOpacity={0.2} />
      <Circle cx="9" cy="19" r="0.8" fill={color} opacity={0.8} />
    </Svg>
  );
}

// ─── TNBC Hub (alternative version with cleaner design) ──────────────────────
export function IconTNBC({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Central cell */}
      <Circle cx="12" cy="12" r="4.5" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.15} />
      {/* Triple negative markers (three X's) */}
      <Path d="M10,10 L14,14 M14,10 L10,14" stroke={color} strokeWidth={2} strokeLinecap="round" />
      {/* Three outer treatment sectors */}
      <Path d="M12,12 L4,7" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
      <Path d="M12,12 L20,7" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
      <Path d="M12,12 L12,22" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
      {/* Treatment nodes */}
      <Circle cx="4" cy="6" r="2.5" stroke={color} strokeWidth={1.5} fill={color} fillOpacity={0.2} />
      <Circle cx="20" cy="6" r="2.5" stroke={color} strokeWidth={1.5} fill={color} fillOpacity={0.2} />
      <Circle cx="12" cy="22" r="2.5" stroke={color} strokeWidth={1.5} fill={color} fillOpacity={0.2} />
    </Svg>
  );
}

// ─── Neoadjuvant Response (pCR / Résidu tumoral) ─────────────────────────────
export function IconNeoadjuvantResponse({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Microscope slide (rectangle) */}
      <Rect x="2" y="14" width="14" height="7" rx="1.5" stroke={color} strokeWidth={W} />
      {/* Tissue sample on slide */}
      <Ellipse cx="9" cy="17.5" rx="4" ry="2" fill={color} opacity={0.15} />
      {/* Microscope body */}
      <Path d="M10,14 L10,7" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M7,7 L13,7" stroke={color} strokeWidth={W} strokeLinecap="round" />
      <Path d="M8,4 L12,4 L12,7 L8,7 Z" stroke={color} strokeWidth={W} strokeLinejoin="round" />
      {/* pCR checkmark badge */}
      <Circle cx="18.5" cy="5.5" r="4" fill={color} opacity={0.18} />
      <Circle cx="18.5" cy="5.5" r="4" stroke={color} strokeWidth={1.2} />
      <Path d="M16.5,5.5 L18,7 L20.5,4" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Recurrence / Metastatic Decision (warning arrow) ───────────────────────
export function IconRecurrence({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Cell / organ shape */}
      <Ellipse cx="12" cy="13" rx="8" ry="7" stroke={color} strokeWidth={W} />
      {/* Nucleus */}
      <Circle cx="12" cy="13" r="3" stroke={color} strokeWidth={1.5} />
      {/* Arrow pointing down (recurrence/progression) */}
      <Path d="M18,3 L18,8 L15,5" stroke={color} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
      {/* Warning dots */}
      <Circle cx="7" cy="8" r="1.2" fill={color} />
      <Circle cx="17" cy="10" r="1.2" fill={color} opacity={0.6} />
      <Circle cx="9" cy="18" r="1.2" fill={color} opacity={0.4} />
    </Svg>
  );
}

// ─── Drug Reference Book / Rx Database (drug-doses) ──────────────────────────
export function IconDrugDatabase({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Open book */}
      <Path d="M3,5 Q3,3 5,3 L11,3 L11,21 L5,21 Q3,21 3,19 Z" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.1} strokeLinejoin="round" />
      <Path d="M21,5 Q21,3 19,3 L13,3 L13,21 L19,21 Q21,21 21,19 Z" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.1} strokeLinejoin="round" />
      {/* Spine */}
      <Line x1="11" y1="3" x2="13" y2="3" stroke={color} strokeWidth={W} />
      <Line x1="11" y1="21" x2="13" y2="21" stroke={color} strokeWidth={W} />
      {/* Rx symbol on right page */}
      <Path d="M15.5,8 L15.5,14" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M15.5,8 Q18.5,8 18.5,10 Q18.5,12 15.5,12" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none" />
      <Path d="M17,12 L19,14" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      {/* Lines on left page */}
      <Line x1="5" y1="9" x2="9" y2="9" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.6} />
      <Line x1="5" y1="12" x2="9" y2="12" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.6} />
      <Line x1="5" y1="15" x2="8" y2="15" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.6} />
    </Svg>
  );
}

// ─── Toxicity Severity Scale (ctcae-grading) ──────────────────────────────────
export function IconToxicityScale({ color, size = 24 }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Vertical thermometer tube */}
      <Rect x="10" y="3" width="4" height="14" rx="2" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.08} />
      {/* Mercury fill — full to indicate severe grade */}
      <Rect x="11" y="10" width="2" height="7" rx="1" fill={color} opacity={0.75} />
      {/* Bulb */}
      <Circle cx="12" cy="19" r="3" stroke={color} strokeWidth={W} fill={color} fillOpacity={0.85} />
      {/* Grade tick marks */}
      <Line x1="14" y1="6" x2="17" y2="6" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.9} />
      <Line x1="14" y1="9" x2="16" y2="9" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
      <Line x1="14" y1="12" x2="16" y2="12" stroke={color} strokeWidth={1.2} strokeLinecap="round" opacity={0.5} />
      <Line x1="14" y1="15" x2="17" y2="15" stroke={color} strokeWidth={1.5} strokeLinecap="round" opacity={0.3} />
    </Svg>
  );
}

// ─── Master map: tool id → icon component ─────────────────────────────────────
const ICON_MAP: Record<string, (p: P) => React.ReactElement> = {
  "drug-doses": IconDrugDatabase,
  "ctcae-grading": IconToxicityScale,
  "dose-calculator": IconSyringe,
  "cdk46-calculator": IconCellCycle,
  "cdk46-metastatic-calculator": IconSpreadingCell,
  "her2-metastatic-calculator": IconAntibody,
  "tnbc-hub": IconTNBC,
  "g8-calculator": IconChecklist,
  "geriatric-breast-cancer": IconElderly,
  "pregnancy-breast-cancer": IconPregnancy,
  "bone-metastasis": IconBone,
  "brain-metastasis": IconBrain,
  "brca-pathway": IconDNA,
  "olaparib-calculator": IconPARPTarget,
  "capecitabine-calculator": IconCapsule,
  "tdm1-calculator": IconADC,
  "pembrolizumab-calculator": IconImmunotherapy,
  "cardiotoxicity": IconHeartECG,
  "drug-interactions": IconDrugInteraction,
  "radiotherapy": IconRadiation,
  "followup-surveillance": IconStethoscope,
  "adverse-effects": IconWarningCell,
  "breast-reconstruction": IconBreast,
  "toxicity": IconMicroscope,
  "stage-calculator": IconStaging,
  "predict-breast": IconSurvivalChart,
  "prognosis": IconPrognosis,
  "male-breast-cancer": IconMaleBreast,
  "neoadjuvant-response": IconNeoadjuvantResponse,
  "recurrence-decision": IconRecurrence,
  "oncology-emergency": IconWarningCell,
  "quiz": IconChecklist,
  "npi-calculator": IconPrognosis,
  "rt-dose-calculator": IconRadiation,
};

export function MedicalIcon({ id, color, size = 26 }: { id: string; color: string; size?: number }) {
  const Icon = ICON_MAP[id];
  if (!Icon) return null;
  return <Icon color={color} size={size} />;
}
