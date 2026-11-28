/**
 * Handcrafted, fully compliant Lottie JSON animation specifications
 * for Dr. Vikas Allwani's Popular Treatments.
 *
 * Each animation strictly conforms to Bodymovin v5+ specification:
 * - 240x180 canvas, 30fps, 90-frame (3-second) seamless loop
 * - Full temporal (i, o) and spatial (to, ti) tangents to prevent NaN matrices
 * - High-contrast luxury clinical palette:
 *   Amber Gold (#C66E23), Deep Olive (#475133), Sand/Ivory (#FAF5EE, #EFE6DA),
 *   Espresso (#2E1E14), Titanium (#3F444E), and Pristine Pearl (#FFFFFF)
 */

interface LottieAnimation {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  ddd: number;
  assets: unknown[];
  layers: unknown[];
}

// 1D Keyframe (Opacity, Rotation, Radius)
function kf1(t: number, s: number[]) {
  return {
    t,
    s,
    i: { x: [0.6], y: [1] },
    o: { x: [0.4], y: [0] },
  };
}

// Multi-dimensional Keyframe (Scale [sx, sy, sz])
function kfS(t: number, s: number[]) {
  return {
    t,
    s,
    i: { x: [0.6, 0.6, 0.6], y: [1, 1, 1] },
    o: { x: [0.4, 0.4, 0.4], y: [0, 0, 0] },
  };
}

// Spatial Position Keyframe (with to, ti vectors for straight paths)
function kfP(t: number, s: number[]) {
  return {
    t,
    s,
    i: { x: 0.6, y: 1 },
    o: { x: 0.4, y: 0 },
    to: [0, 0, 0],
    ti: [0, 0, 0],
  };
}

// 1. ROOT CANALS LOTTIE ANIMATION
export const rootCanalsLottie: LottieAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 90,
  w: 240,
  h: 180,
  nm: 'Root Canals Treatment',
  ddd: 0,
  assets: [],
  layers: [
    // Layer 1: Sparkle Star Top Right
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Sparkle Star Top Right',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(25, [100]),
            kf1(55, [0]),
            { t: 90, s: [0] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(55, [180]),
            { t: 90, s: [180] },
          ],
        },
        p: { a: 0, k: [168, 44, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [0, 0, 100]),
            kfS(25, [130, 130, 100]),
            kfS(55, [0, 0, 100]),
            { t: 90, s: [0, 0, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Cross Star',
          it: [
            {
              ty: 'rc',
              nm: 'VBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [4.5, 20] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'HBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [20, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Amber',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 2: Therapeutic Laser Beam descending through Left Canal
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Left Canal Laser Flow',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [30]),
            kf1(45, [100]),
            { t: 90, s: [30] },
          ],
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            kfP(0, [105, 84, 0]),
            kfP(45, [105, 126, 0]),
            { t: 90, s: [105, 84, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [90, 90, 100]),
            kfS(45, [140, 140, 100]),
            { t: 90, s: [90, 90, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Beam Orb',
          it: [
            {
              ty: 'el',
              nm: 'Circle',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [14, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Glow',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 3: Therapeutic Laser Beam descending through Right Canal
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Right Canal Laser Flow',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [100]),
            kf1(45, [30]),
            { t: 90, s: [100] },
          ],
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            kfP(0, [135, 126, 0]),
            kfP(45, [135, 84, 0]),
            { t: 90, s: [135, 126, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [140, 140, 100]),
            kfS(45, [90, 90, 100]),
            { t: 90, s: [140, 140, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Beam Orb',
          it: [
            {
              ty: 'el',
              nm: 'Circle',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [14, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Glow Olive',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 4: Concentric Therapeutic Waves (Radiating outward from crown)
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Healing Pulsing Rings',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [85]),
            kf1(60, [0]),
            { t: 90, s: [85] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 68, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [50, 50, 100]),
            kfS(60, [150, 150, 100]),
            { t: 90, s: [50, 50, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Ring Group',
          it: [
            {
              ty: 'el',
              nm: 'Ring Ellipse',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [60, 60] },
            },
            {
              ty: 'st',
              nm: 'Stroke Ring',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.2 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 5: Main Tooth Body (Crown + Dual Root Channels)
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Tooth Structure',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 90, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [100, 100, 100]),
            kfS(45, [103, 103, 100]),
            { t: 90, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        // Left Root Outer
        {
          ty: 'gr',
          nm: 'Left Root Outer',
          it: [
            {
              ty: 'rc',
              nm: 'LRoot',
              p: { a: 0, k: [-15, 24] },
              s: { a: 0, k: [20, 52] },
              r: { a: 0, k: 9 },
            },
            {
              ty: 'fl',
              nm: 'Fill Ivory',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: -3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Right Root Outer
        {
          ty: 'gr',
          nm: 'Right Root Outer',
          it: [
            {
              ty: 'rc',
              nm: 'RRoot',
              p: { a: 0, k: [15, 24] },
              s: { a: 0, k: [20, 52] },
              r: { a: 0, k: 9 },
            },
            {
              ty: 'fl',
              nm: 'Fill Ivory',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Main Crown Body
        {
          ty: 'gr',
          nm: 'Crown Body',
          it: [
            {
              ty: 'rc',
              nm: 'Crown Rect',
              p: { a: 0, k: [0, -20] },
              s: { a: 0, k: [78, 52] },
              r: { a: 0, k: 20 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pure White',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Left Root Channel (On top of crown fill)
        {
          ty: 'gr',
          nm: 'Left Channel',
          it: [
            {
              ty: 'rc',
              nm: 'Left Canal Path',
              p: { a: 0, k: [-15, 22] },
              s: { a: 0, k: [6, 44] },
              r: { a: 0, k: 3 },
            },
            {
              ty: 'fl',
              nm: 'Channel Fill',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: -3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Right Root Channel (On top of crown fill)
        {
          ty: 'gr',
          nm: 'Right Channel',
          it: [
            {
              ty: 'rc',
              nm: 'Right Canal Path',
              p: { a: 0, k: [15, 22] },
              s: { a: 0, k: [6, 44] },
              r: { a: 0, k: 3 },
            },
            {
              ty: 'fl',
              nm: 'Channel Fill',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 6: Optical Reticle (Precision Microscope Target)
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Microscope Reticle',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [50]),
            kf1(45, [100]),
            { t: 90, s: [50] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(45, [180]),
            { t: 90, s: [360] },
          ],
        },
        p: { a: 0, k: [120, 70, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Reticle Group',
          it: [
            {
              ty: 'el',
              nm: 'Circle',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [40, 40] },
            },
            {
              ty: 'rc',
              nm: 'CrossHair H',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [50, 2] },
              r: { a: 0, k: 0 },
            },
            {
              ty: 'rc',
              nm: 'CrossHair V',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [2, 50] },
              r: { a: 0, k: 0 },
            },
            {
              ty: 'st',
              nm: 'Reticle Stroke',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 7: Ground Shadow Pedestal
    {
      ddd: 0,
      ind: 7,
      ty: 4,
      nm: 'Pedestal Shadow',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 154, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [95, 95, 100]),
            kfS(45, [105, 105, 100]),
            { t: 90, s: [95, 95, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Shadow Group',
          it: [
            {
              ty: 'el',
              nm: 'Shadow Ellipse',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [88, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Shadow',
              c: { a: 0, k: [0.835, 0.773, 0.698, 0.75] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

// 2. DENTAL IMPLANTS LOTTIE ANIMATION
export const dentalImplantsLottie: LottieAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 90,
  w: 240,
  h: 180,
  nm: 'Dental Implants Treatment',
  ddd: 0,
  assets: [],
  layers: [
    // Layer 1: Radiant Sparkle upon locking
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Locking Radiance Sparkle',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(36, [100]),
            kf1(60, [0]),
            { t: 90, s: [0] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(36, [0]),
            kf1(60, [90]),
            { t: 90, s: [90] },
          ],
        },
        p: { a: 0, k: [154, 46, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [0, 0, 100]),
            kfS(36, [130, 130, 100]),
            kfS(60, [0, 0, 100]),
            { t: 90, s: [0, 0, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Cross Star',
          it: [
            {
              ty: 'rc',
              nm: 'VBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [4.5, 22] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'HBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [22, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Amber',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 2: Lock Pulse Ring
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Lock Pulse Ring',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(36, [95]),
            kf1(65, [0]),
            { t: 90, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 92, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [35, 35, 100]),
            kfS(36, [40, 40, 100]),
            kfS(65, [135, 135, 100]),
            { t: 90, s: [135, 135, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Ring',
          it: [
            {
              ty: 'el',
              nm: 'Circle',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [50, 50] },
            },
            {
              ty: 'st',
              nm: 'Ring Stroke',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 3: Guided Ceramic Crown (Descending from top and locking)
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Descending Ceramic Crown',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            kfP(0, [120, 46, 0]),
            kfP(36, [120, 68, 0]),
            kfP(42, [120, 66, 0]),
            kfP(70, [120, 68, 0]),
            { t: 90, s: [120, 46, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [100, 100, 100]),
            kfS(36, [104, 96, 100]),
            kfS(42, [100, 100, 100]),
            { t: 90, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Crown Shell',
          it: [
            {
              ty: 'rc',
              nm: 'Crown Main',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [68, 46] },
              r: { a: 0, k: 16 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pearl',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 4: Titanium Abutment Collar & Fixture Screw Threads
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Implant Fixture & Abutment',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 116, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        // Golden Abutment Collar
        {
          ty: 'gr',
          nm: 'Abutment Collar',
          it: [
            {
              ty: 'rc',
              nm: 'Collar Rect',
              p: { a: 0, k: [0, -22] },
              s: { a: 0, k: [38, 12] },
              r: { a: 0, k: 4 },
            },
            {
              ty: 'fl',
              nm: 'Fill Gold',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Titanium Main Body
        {
          ty: 'gr',
          nm: 'Titanium Column',
          it: [
            {
              ty: 'rc',
              nm: 'Column Rect',
              p: { a: 0, k: [0, 6] },
              s: { a: 0, k: [24, 44] },
              r: { a: 0, k: 4 },
            },
            {
              ty: 'fl',
              nm: 'Fill Olive Titanium',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Screw Threads
        {
          ty: 'gr',
          nm: 'Threads',
          it: [
            {
              ty: 'rc',
              nm: 'Thread Top',
              p: { a: 0, k: [0, -6] },
              s: { a: 0, k: [34, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'Thread Mid',
              p: { a: 0, k: [0, 4] },
              s: { a: 0, k: [32, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'Thread Low',
              p: { a: 0, k: [0, 14] },
              s: { a: 0, k: [28, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Threads',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 5: 3D CBCT Guided Axis Laser Lines
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Guided Alignment Laser',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [40]),
            kf1(45, [100]),
            { t: 90, s: [40] },
          ],
        },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            kfP(0, [120, 50, 0]),
            kfP(45, [120, 140, 0]),
            { t: 90, s: [120, 50, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Scanning Beam',
          it: [
            {
              ty: 'rc',
              nm: 'HLine',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [90, 2] },
              r: { a: 0, k: 1 },
            },
            {
              ty: 'fl',
              nm: 'Beam Fill',
              c: { a: 0, k: [0.776, 0.431, 0.137, 0.85] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 6: Pedestal Shadow
    {
      ddd: 0,
      ind: 6,
      ty: 4,
      nm: 'Pedestal Shadow',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 154, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Shadow Group',
          it: [
            {
              ty: 'el',
              nm: 'Shadow Ellipse',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [80, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Shadow',
              c: { a: 0, k: [0.835, 0.773, 0.698, 0.75] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

// 3. TEETH WHITENING LOTTIE ANIMATION
export const teethWhiteningLottie: LottieAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 90,
  w: 240,
  h: 180,
  nm: 'Teeth Whitening Treatment',
  ddd: 0,
  assets: [],
  layers: [
    // Layer 1: Big Golden Sparkle Star
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Big Sparkle Star',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(25, [100]),
            kf1(50, [0]),
            kf1(75, [100]),
            { t: 90, s: [0] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(45, [180]),
            { t: 90, s: [360] },
          ],
        },
        p: { a: 0, k: [165, 46, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [0, 0, 100]),
            kfS(25, [140, 140, 100]),
            kfS(50, [0, 0, 100]),
            kfS(75, [130, 130, 100]),
            { t: 90, s: [0, 0, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Star',
          it: [
            {
              ty: 'rc',
              nm: 'VBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [5, 24] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'HBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [24, 5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Star Gold',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 2: Secondary Olive Sparkle Star
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Secondary Sparkle Star',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [100]),
            kf1(40, [0]),
            kf1(70, [100]),
            { t: 90, s: [100] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(0, [45]),
            kf1(45, [225]),
            { t: 90, s: [405] },
          ],
        },
        p: { a: 0, k: [72, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [110, 110, 100]),
            kfS(40, [0, 0, 100]),
            kfS(70, [120, 120, 100]),
            { t: 90, s: [110, 110, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Star',
          it: [
            {
              ty: 'rc',
              nm: 'VBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [4, 18] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'HBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [18, 4] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Star Olive',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 3: Diagonal Luster Shine Sweep
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Diagonal Luster Sweep',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [20]),
            kf1(45, [90]),
            { t: 90, s: [20] },
          ],
        },
        r: { a: 0, k: 30 },
        p: {
          a: 1,
          k: [
            kfP(0, [70, 75, 0]),
            kfP(45, [170, 75, 0]),
            { t: 90, s: [70, 75, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Luster Bar',
          it: [
            {
              ty: 'rc',
              nm: 'Shine Rect',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [18, 90] },
              r: { a: 0, k: 9 },
            },
            {
              ty: 'fl',
              nm: 'Fill Glow',
              c: { a: 0, k: [0.776, 0.431, 0.137, 0.6] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 4: Pristine White Tooth Silhouette
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'White Molar Tooth',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 90, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [100, 100, 100]),
            kfS(45, [103, 103, 100]),
            { t: 90, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        // Left Root
        {
          ty: 'gr',
          nm: 'Left Root',
          it: [
            {
              ty: 'rc',
              nm: 'Root Rect',
              p: { a: 0, k: [-15, 24] },
              s: { a: 0, k: [20, 52] },
              r: { a: 0, k: 9 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pure White',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: -3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Right Root
        {
          ty: 'gr',
          nm: 'Right Root',
          it: [
            {
              ty: 'rc',
              nm: 'Root Rect',
              p: { a: 0, k: [15, 24] },
              s: { a: 0, k: [20, 52] },
              r: { a: 0, k: 9 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pure White',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 3 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Crown Body
        {
          ty: 'gr',
          nm: 'Crown Body',
          it: [
            {
              ty: 'rc',
              nm: 'Crown Rect',
              p: { a: 0, k: [0, -20] },
              s: { a: 0, k: [78, 52] },
              r: { a: 0, k: 20 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pure White',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 5: Pedestal Shadow
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Pedestal Shadow',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 154, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [95, 95, 100]),
            kfS(45, [105, 105, 100]),
            { t: 90, s: [95, 95, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Shadow Group',
          it: [
            {
              ty: 'el',
              nm: 'Shadow Ellipse',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [88, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Shadow',
              c: { a: 0, k: [0.835, 0.773, 0.698, 0.75] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

// 4. TEETH RESHAPING / VENEERS LOTTIE ANIMATION
export const teethReshapingLottie: LottieAnimation = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 90,
  w: 240,
  h: 180,
  nm: 'Teeth Reshaping Treatment',
  ddd: 0,
  assets: [],
  layers: [
    // Layer 1: Golden Ratio Contour Sparkles
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Symmetry Sparkle Cluster',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [0]),
            kf1(40, [100]),
            kf1(65, [0]),
            { t: 90, s: [0] },
          ],
        },
        r: {
          a: 1,
          k: [
            kf1(40, [0]),
            kf1(65, [180]),
            { t: 90, s: [180] },
          ],
        },
        p: { a: 0, k: [156, 48, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [0, 0, 100]),
            kfS(40, [130, 130, 100]),
            kfS(65, [0, 0, 100]),
            { t: 90, s: [0, 0, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Cross Star',
          it: [
            {
              ty: 'rc',
              nm: 'VBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [4.5, 20] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'rc',
              nm: 'HBar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [20, 4.5] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Gold',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 2: Precision Caliper Guide Brackets (Gliding Inward to measure symmetry)
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Symmetry Caliper Guides',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [50]),
            kf1(45, [100]),
            { t: 90, s: [50] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 84, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        // Left Guide Bracket
        {
          ty: 'gr',
          nm: 'Left Caliper',
          it: [
            {
              ty: 'rc',
              nm: 'LGuide',
              p: { a: 0, k: [-52, 0] },
              s: { a: 0, k: [4, 52] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Olive',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Right Guide Bracket
        {
          ty: 'gr',
          nm: 'Right Caliper',
          it: [
            {
              ty: 'rc',
              nm: 'RGuide',
              p: { a: 0, k: [52, 0] },
              s: { a: 0, k: [4, 52] },
              r: { a: 0, k: 2 },
            },
            {
              ty: 'fl',
              nm: 'Fill Olive',
              c: { a: 0, k: [0.278, 0.318, 0.2, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 3: Contoured Ultra-Thin Porcelain Facades (3 Harmonized Teeth)
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Porcelain Veneer Teeth Group',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 84, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [100, 100, 100]),
            kfS(45, [103, 103, 100]),
            { t: 90, s: [100, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        // Left Lateral Incisor
        {
          ty: 'gr',
          nm: 'Left Lateral',
          it: [
            {
              ty: 'rc',
              nm: 'Left Tooth',
              p: { a: 0, k: [-32, 4] },
              s: { a: 0, k: [24, 46] },
              r: { a: 0, k: 8 },
            },
            {
              ty: 'fl',
              nm: 'Fill Ivory',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Right Lateral Incisor
        {
          ty: 'gr',
          nm: 'Right Lateral',
          it: [
            {
              ty: 'rc',
              nm: 'Right Tooth',
              p: { a: 0, k: [32, 4] },
              s: { a: 0, k: [24, 46] },
              r: { a: 0, k: 8 },
            },
            {
              ty: 'fl',
              nm: 'Fill Ivory',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Espresso',
              c: { a: 0, k: [0.18, 0.118, 0.078, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2.5 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        // Center Master Reshaped Veneer (Highlighted in Pearl White + Gold Margin)
        {
          ty: 'gr',
          nm: 'Center Veneer',
          it: [
            {
              ty: 'rc',
              nm: 'Center Veneer Main',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [30, 54] },
              r: { a: 0, k: 10 },
            },
            {
              ty: 'fl',
              nm: 'Fill Pearl',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'st',
              nm: 'Stroke Gold',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 4: Smile Curve Alignment Arc
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: 'Smile Curve Arc',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            kf1(0, [40]),
            kf1(45, [100]),
            { t: 90, s: [40] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 120, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [90, 100, 100]),
            kfS(45, [110, 100, 100]),
            { t: 90, s: [90, 100, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Arc Line',
          it: [
            {
              ty: 'rc',
              nm: 'Arc Bar',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [80, 3] },
              r: { a: 0, k: 1.5 },
            },
            {
              ty: 'fl',
              nm: 'Fill Arc',
              c: { a: 0, k: [0.776, 0.431, 0.137, 1] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    // Layer 5: Pedestal Shadow
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: 'Pedestal Shadow',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [120, 154, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            kfS(0, [95, 95, 100]),
            kfS(45, [105, 105, 100]),
            { t: 90, s: [95, 95, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          nm: 'Shadow Group',
          it: [
            {
              ty: 'el',
              nm: 'Shadow Ellipse',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [92, 14] },
            },
            {
              ty: 'fl',
              nm: 'Fill Shadow',
              c: { a: 0, k: [0.835, 0.773, 0.698, 0.75] },
              o: { a: 0, k: 100 },
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

/**
 * Returns the matching Lottie animation JSON for a service by ID or visual variant.
 */
export function getTreatmentLottie(serviceId: string, visualVariant?: string): LottieAnimation {
  if (serviceId === 'painless-endodontics' || visualVariant === 'rootcanal') {
    return rootCanalsLottie;
  }
  if (serviceId === 'ceramic-implants' || visualVariant === 'implant') {
    return dentalImplantsLottie;
  }
  if (serviceId === 'enamel-whitening' || visualVariant === 'whitening') {
    return teethWhiteningLottie;
  }
  if (serviceId === 'porcelain-veneers' || visualVariant === 'veneer') {
    return teethReshapingLottie;
  }
  if (visualVariant === 'aligner') return teethReshapingLottie;
  return rootCanalsLottie;
}
