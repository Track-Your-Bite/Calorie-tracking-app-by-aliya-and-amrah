export function buildSideProfileHologram({ gender, currentBmi, physique }) {
  const isFemale = gender === 'female';
  const muscleDelta = (physique?.muscleFactor ?? 1.05) - 1;
  const waistDelta = (physique?.waistFactor ?? 1.0) - 1;
  const bmiDelta = Math.max(-0.35, Math.min(0.65, ((Number(currentBmi) || 22) - 22) / 14));
  const mShow = Math.max(0.24, Math.min(0.74, 0.38 + muscleDelta * 0.65));

  const cx = 88;
  const chestFwd = (isFemale ? 18.2 : 17.5) + muscleDelta * 4.2 + bmiDelta * 2.4;
  const underChestFwd = (isFemale ? 13.4 : 15.2) + muscleDelta * 1.4 + waistDelta * 4.5;
  const bellyFwd = Math.max(
    isFemale ? 11.4 : 12.6,
    (isFemale ? 13.8 : 15.2) + waistDelta * 13.5 + bmiDelta * 4.2 - Math.max(0, muscleDelta) * 2.2
  );
  const lowerAbFwd = Math.max(12.2, bellyFwd - 0.6);
  const upperBackX = cx - ((isFemale ? 11.4 : 13.2) + muscleDelta * 2.2);
  const waistBackX = cx - ((isFemale ? 7.8 : 8.8) + bmiDelta * 1.4);
  const gluteBackX = cx - ((isFemale ? 19.6 : 16.4) + muscleDelta * 2.2 + waistDelta * 4.5);
  const thighFwd = cx + (isFemale ? 13.2 : 13.8) + muscleDelta * 2.6 + waistDelta * 2.2;
  const thighBack = cx - ((isFemale ? 13.4 : 12.2) + muscleDelta * 1.8 + waistDelta * 2.8);
  const calfBack = cx - ((isFemale ? 11.6 : 12.4) + muscleDelta * 2.2);

  const figurePath = `
    M ${cx - 2} 14
    C ${cx + 9} 14, ${cx + 12.5} 19.5, ${cx + 12.4} 26.5
    C ${cx + 14.2} 30, ${cx + 13.8} 32.5, ${cx + 11.8} 34.5
    C ${cx + 11.6} 39, ${cx + 8.8} 41.8, ${cx + 4.8} 43.2
    L ${cx + 4.4} 52.5
    C ${cx + 9.2} 59, ${cx + chestFwd} 68, ${cx + chestFwd} 83
    C ${cx + chestFwd - 0.4} 93, ${cx + underChestFwd} 102, ${cx + underChestFwd} 112
    C ${cx + bellyFwd + 1.2} 123, ${cx + bellyFwd} 135, ${cx + lowerAbFwd} 149
    C ${cx + 14.8} 161, ${thighFwd} 178, ${cx + 11.6} 212
    C ${cx + 10.6} 224, ${cx + 10.4} 240, ${cx + 9.4} 274
    C ${cx + 15.8} 282, ${cx + 21.5} 287.5, ${cx + 21.2} 291.5
    C ${cx + 21} 293.8, ${cx + 4} 293.5, ${cx - 8} 292.4
    C ${cx - 12.5} 291.8, ${cx - 12} 284.5, ${cx - 9.4} 276
    C ${calfBack - 1.5} 254, ${calfBack} 238, ${cx - 7.4} 222
    C ${thighBack} 198, ${gluteBackX - 1.2} 174, ${gluteBackX} 157
    C ${gluteBackX + 1.5} 144, ${waistBackX} 132, ${waistBackX - 1.2} 118
    C ${upperBackX - 1.5} 98, ${upperBackX} 74, ${cx - 8.2} 54.5
    C ${cx - 9.4} 46.5, ${cx - 11.2} 38, ${cx - 12} 30
    C ${cx - 12.4} 21, ${cx - 8.5} 14, ${cx - 2} 14
    Z
  `;

  const sideArmPath = `
    M ${cx - 1.2} 66
    C ${cx + 6.5} 69, ${cx + 6.8} 96, ${cx + 4.8} 122
    C ${cx + 6.6} 142, ${cx + 8.2} 159, ${cx + 6.2} 170
    C ${cx + 2.4} 173, ${cx - 0.6} 164, ${cx - 1.2} 146
    C ${cx - 3.6} 124, ${cx - 5.2} 96, ${cx - 4.8} 72
  `;

  const sideSpinePath = `
    M ${cx - 5.2} 54
    Q ${upperBackX + 4.2} 86 ${waistBackX + 4.4} 124
    Q ${gluteBackX + 8.5} 150 ${cx - 5.2} 166
  `;

  const contours = [
    { x1: upperBackX + 2, x2: cx + chestFwd - 1.5, y: 86, sag: 4.5, opacity: 0.2 },
    { x1: waistBackX + 1.5, x2: cx + underChestFwd - 1, y: 114, sag: 4, opacity: 0.18 },
    { x1: waistBackX + 2, x2: cx + bellyFwd - 1, y: 136, sag: 4.5, opacity: 0.22 },
    { x1: gluteBackX + 2, x2: cx + lowerAbFwd + 1, y: 162, sag: 5, opacity: 0.19 },
    { x1: thighBack + 2, x2: thighFwd - 2, y: 196, sag: 4, opacity: 0.16 },
    { x1: calfBack + 2, x2: cx + 9.2, y: 244, sag: 3.2, opacity: 0.15 },
  ];

  return {
    viewMode: 'side',
    figurePath,
    sideArmPath,
    sideSpinePath,
    bellyX: +(cx + bellyFwd * 0.56).toFixed(1),
    gluteX: +(gluteBackX + 7.5).toFixed(1),
    chestFwd,
    bellyFwd,
    mShow,
    isFemale,
    contours,
  };
}
export function buildSculptedHologram({ gender, currentBmi, physique }) {
  const isFemale = gender === 'female';
  const muscleDelta = (physique?.muscleFactor ?? 1.05) - 1;
  const waistDelta = (physique?.waistFactor ?? 1.0) - 1;
  const bmiDelta = Math.max(-0.35, Math.min(0.65, ((Number(currentBmi) || 22) - 22) / 14));
  const mShow = Math.max(0.24, Math.min(0.84, 0.4 + muscleDelta * 0.85));

  const cx = 90;
  const temple = isFemale ? 11.2 : 12.1;
  const cheek = isFemale ? 10.4 : 11.4;
  const jaw = isFemale ? 5.5 : 6.6;
  const neck = (isFemale ? 4.9 : 6.2) + Math.max(0, muscleDelta) * 1.4;
  const neckBase = (isFemale ? 8.2 : 9.8) + Math.max(0, muscleDelta) * 2.2;

  const shoulder = (isFemale ? 24.4 : 30.8) + muscleDelta * 8.5 + bmiDelta * 2.4;
  const chest = (isFemale ? 19.6 : 24.0) + muscleDelta * 6.5 + bmiDelta * 3.4;
  const rib = (isFemale ? 16.8 : 20.6) + muscleDelta * 2.2 + waistDelta * 6.5;
  const waist = Math.max(
    isFemale ? 12.2 : 15.2,
    (isFemale ? 14.2 : 18.4) - muscleDelta * 2.4 + waistDelta * 12.5
  );
  const hip = (isFemale ? 25.4 : 21.8) + muscleDelta * 1.4 + waistDelta * 9.5;

  const armBicepOut = shoulder + 5.8 + muscleDelta * 3.2 + Math.max(0, waistDelta) * 2.2;
  const armElbowOut = shoulder + 7.2 + muscleDelta * 2.2 + Math.max(0, waistDelta) * 2.0;
  const armWristOut = shoulder + 8.4 + muscleDelta * 1.2 + Math.max(0, waistDelta) * 1.2;
  const armHandTip = shoulder + 5.6 + muscleDelta * 0.8;
  const armWristIn = shoulder + 3.4 + muscleDelta * 0.4;
  const armElbowIn = shoulder + 0.6 + muscleDelta * 0.4;

  const thighOut = hip - 0.3 + muscleDelta * 2.8 + waistDelta * 3.5;
  const kneeOut = (isFemale ? 12.6 : 13.6) + muscleDelta * 1.4 + waistDelta * 2.2;
  const calfOut = (isFemale ? 13.6 : 14.8) + muscleDelta * 2.6 + waistDelta * 1.8;
  const ankleOut = (isFemale ? 8.6 : 9.6) + waistDelta * 1.1;

  const r = (dx) => +(cx + dx).toFixed(1);
  const l = (dx) => +(cx - dx).toFixed(1);

  const figurePath = `
    M ${cx} 14
    C ${r(7.2)} 14, ${r(temple)} 18.6, ${r(temple)} 25.5
    C ${r(temple)} 31.2, ${r(cheek)} 35.8, ${r(jaw)} 42.2
    C ${r(neck)} 45.6, ${r(neck)} 49.4, ${r(neckBase)} 54.6
    C ${r(shoulder * 0.64)} 57.6, ${r(shoulder * 0.92)} 60.0, ${r(shoulder)} 67
    C ${r(armBicepOut)} 76, ${r(armBicepOut + 1.2)} 95, ${r(armElbowOut)} 116
    C ${r(armWristOut)} 135, ${r(armWristOut + 0.4)} 154, ${r(armHandTip)} 169
    C ${r(armWristIn + 1.2)} 172, ${r(armWristIn - 0.6)} 164, ${r(armWristIn)} 150
    C ${r(armElbowIn + 1.2)} 132, ${r(armElbowIn)} 113, ${r(chest + 1.4)} 92
    C ${r(chest - 0.2)} 104, ${r(rib)} 112, ${r(rib - 0.6)} 120
    C ${r(waist + 0.8)} 127, ${r(waist)} 131, ${r(waist)} 136
    C ${r(waist + 1.4)} 146, ${r(hip)} 154, ${r(hip)} 166
    C ${r(thighOut)} 188, ${r(kneeOut + 2.4)} 211, ${r(kneeOut)} 228
    C ${r(calfOut)} 245, ${r(calfOut - 0.8)} 262, ${r(ankleOut)} 282
    C ${r(ankleOut + 0.7)} 289, ${r(8.2)} 293, ${r(5.4)} 292.4
    C ${r(3.4)} 291.8, ${r(3.5)} 286, ${r(4.4)} 278
    C ${r(6.6)} 256, ${r(6.2)} 237, ${r(5.0)} 224
    C ${r(4.4)} 206, ${r(3.0)} 188, ${cx} 182
    C ${l(3.0)} 188, ${l(4.4)} 206, ${l(5.0)} 224
    C ${l(6.2)} 237, ${l(6.6)} 256, ${l(4.4)} 278
    C ${l(3.5)} 286, ${l(3.4)} 291.8, ${l(5.4)} 292.4
    C ${l(8.2)} 293, ${l(ankleOut + 0.7)} 289, ${l(ankleOut)} 282
    C ${l(calfOut - 0.8)} 262, ${l(calfOut)} 245, ${l(kneeOut)} 228
    C ${l(kneeOut + 2.4)} 211, ${l(thighOut)} 188, ${l(hip)} 166
    C ${l(hip)} 154, ${l(waist + 1.4)} 146, ${l(waist)} 136
    C ${l(waist)} 131, ${l(waist + 0.8)} 127, ${l(rib - 0.6)} 120
    C ${l(rib)} 112, ${l(chest - 0.2)} 104, ${l(chest + 1.4)} 92
    C ${l(armElbowIn)} 113, ${l(armElbowIn + 1.2)} 132, ${l(armWristIn)} 150
    C ${l(armWristIn - 0.6)} 164, ${l(armWristIn + 1.2)} 172, ${l(armHandTip)} 169
    C ${l(armWristOut + 0.4)} 154, ${l(armWristOut)} 135, ${l(armElbowOut)} 116
    C ${l(armBicepOut + 1.2)} 95, ${l(armBicepOut)} 76, ${l(shoulder)} 67
    C ${l(shoulder * 0.92)} 60.0, ${l(shoulder * 0.64)} 57.6, ${l(neckBase)} 54.6
    C ${l(neck)} 49.4, ${l(neck)} 45.6, ${l(jaw)} 42.2
    C ${l(cheek)} 35.8, ${l(temple)} 31.2, ${l(temple)} 25.5
    C ${l(temple)} 18.6, ${l(7.2)} 14, ${cx} 14
    Z
  `;

  const contours = [
    { y: 84, half: chest + 1.2, sag: 5.5, opacity: 0.16 },
    { y: 102, half: chest, sag: 5.5, opacity: 0.18 },
    { y: 120, half: rib, sag: 5.0, opacity: 0.16 },
    { y: 136, half: waist + 0.6, sag: 4.5, opacity: 0.18 },
    { y: 162, half: hip, sag: 6.0, opacity: 0.16 },
    { y: 198, half: thighOut, sag: 5.0, opacity: 0.13 },
    { y: 246, half: calfOut + 1, sag: 4.2, opacity: 0.12 },
  ];

  const anatomyPaths = [
    // Trapezius & clavicle line
    `M ${l(neckBase + 1.2)} 55 Q ${l(shoulder * 0.52)} 61 ${l(shoulder * 0.82)} 66`,
    `M ${r(neckBase + 1.2)} 55 Q ${r(shoulder * 0.52)} 61 ${r(shoulder * 0.82)} 66`,
    // Sculpted pectorals / upper torso arcs
    isFemale
      ? `M ${l(chest * 0.82)} 88 Q ${l(chest * 0.44)} 98 ${cx - 3.5} 92`
      : `M ${l(chest * 0.92)} 81 Q ${l(chest * 0.48)} 102 ${cx - 2.2} 95`,
    isFemale
      ? `M ${r(chest * 0.82)} 88 Q ${r(chest * 0.44)} 98 ${cx + 3.5} 92`
      : `M ${r(chest * 0.92)} 81 Q ${r(chest * 0.48)} 102 ${cx + 2.2} 95`,
    // Deltoid shoulder caps
    `M ${l(shoulder * 0.94)} 68 Q ${l(armBicepOut * 0.92)} 78 ${l(chest + 3.5)} 88`,
    `M ${r(shoulder * 0.94)} 68 Q ${r(armBicepOut * 0.92)} 78 ${r(chest + 3.5)} 88`,
    // Core obliques & rectus abdominis curves
    `M ${l(waist * 0.54)} 107 Q ${l(waist * 0.44)} 124 ${l(waist * 0.48)} 146`,
    `M ${r(waist * 0.54)} 107 Q ${r(waist * 0.44)} 124 ${r(waist * 0.48)} 146`,
    `M ${cx - 6.2} 116 Q ${cx} 118.5 ${cx + 6.2} 116`,
    `M ${cx - 5.6} 129 Q ${cx} 131.5 ${cx + 5.6} 129`,
    // Quadriceps sweep
    `M ${l(hip * 0.72)} 166 Q ${l(thighOut * 0.72)} 192 ${l(kneeOut * 0.74)} 214`,
    `M ${r(hip * 0.72)} 166 Q ${r(thighOut * 0.72)} 192 ${r(kneeOut * 0.74)} 214`,
  ];

  return {
    viewMode: 'front',
    figurePath,
    shoulder,
    waist,
    hip,
    thighOut,
    isFemale,
    mShow,
    contours,
    anatomyPaths,
  };
}
