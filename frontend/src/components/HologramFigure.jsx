import { useEffect, useRef, useState } from 'react';
import { buildSculptedHologram, buildSideProfileHologram } from '../utils/hologram';

const FUTURE_OPTIONS = [
  { weeks: 0, label: 'Now' },
  { weeks: 4, label: '4w' },
  { weeks: 8, label: '8w' },
  { weeks: 12, label: '12w' },
];

export function HologramFigure({
  gender,
  currentBmi,
  physique,
  displayedWeight,
  displayedFat,
  kcalDiff,
  kcalPct,
  hideNumbers,
  mask,
  futureWeeks = 0,
  setFutureWeeks,
}) {
  const [holoAngle, setHoloAngle] = useState('front');
  const [holoTilt, setHoloTilt] = useState({ rx: 0, ry: 0, dragging: false });
  const holoDragRef = useRef({ active: false, startX: 0, startY: 0, moved: false });
  const holoCleanupRef = useRef(null);

  useEffect(() => () => holoCleanupRef.current?.(), []);

  const hologram =
    holoAngle === 'side'
      ? buildSideProfileHologram({
          gender,
          currentBmi,
          physique,
        })
      : buildSculptedHologram({
          gender,
          currentBmi,
          physique,
        });

  const handleHoloPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    holoCleanupRef.current?.();
    const el = e.currentTarget;
    const pointerId = e.pointerId;
    holoDragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    try {
      el.setPointerCapture(pointerId);
    } catch {
      // Ignore synthetic pointer capture error
    }

    const handleMove = (mv) => {
      const drag = holoDragRef.current;
      if (!drag.active) return;
      const dx = mv.clientX - drag.startX;
      const dy = mv.clientY - drag.startY;
      if (Math.hypot(dx, dy) >= 7) drag.moved = true;
      const ry = Math.max(-18, Math.min(18, dx * 0.28));
      const rx = Math.max(-10, Math.min(10, -dy * 0.18));
      setHoloTilt({ rx, ry, dragging: true });
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleEnd);
      window.removeEventListener('blur', handleEnd);
      holoCleanupRef.current = null;
      try {
        el.releasePointerCapture(pointerId);
      } catch {
        // Ignore if released
      }
    };

    const handleEnd = (endEvt) => {
      const drag = holoDragRef.current;
      if (!drag.active) return;
      const wasDragged = drag.moved;
      drag.active = false;
      cleanup();
      setHoloTilt({ rx: 0, ry: 0, dragging: false });
      if (endEvt.type === 'pointerup' && !wasDragged) {
        setHoloAngle((curr) => (curr === 'front' ? 'side' : 'front'));
      }
    };

    holoCleanupRef.current = cleanup;
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    window.addEventListener('pointercancel', handleEnd);
    window.addEventListener('blur', handleEnd);
  };

  const heightScale = Math.max(0.89, Math.min(1.09, physique?.heightScale ?? 1));
  const fatSpread = physique?.fatSpread ?? 0.45;
  const fatZoneAlpha = Math.min(0.92, Math.max(0.32, (physique?.fatOpacity ?? 0.45) * 1.12));
  const floorArcPct = hideNumbers ? 50 : Math.max(4, Math.min(100, kcalPct));

  return (
<div className="hologram-center">
          <div className="hologram-aura" aria-hidden="true" />

          <div
            className={`hologram-figure-wrap ${holoTilt.dragging ? 'dragging' : ''}`}
            onPointerDown={handleHoloPointerDown}
            role="button"
            tabIndex={0}
            aria-label={`Anatomical ${holoAngle} hologram (${displayedWeight} kg, ${displayedFat}% body fat). Tap to switch Front or Side view, or drag to tilt in 3D.`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setHoloAngle((curr) => (curr === 'front' ? 'side' : 'front'));
              }
            }}
          >
            <div
              className={`hologram-tilt-stage ${holoTilt.dragging ? 'dragging' : ''}`}
              style={{
                transform: `rotateX(${holoTilt.rx.toFixed(1)}deg) rotateY(${holoTilt.ry.toFixed(1)}deg)`,
              }}
            >
            <svg
              viewBox="0 0 180 308"
              className="hologram-svg"
              role="img"
              aria-label={`Biometric hologram for ${gender}, ${holoAngle} view, ${displayedWeight} kg, ${displayedFat}% body fat`}
            >
              <defs>
                <clipPath id="holoBodyClip">
                  <path d={hologram.figurePath} />
                </clipPath>

                <filter id="holoFatBlur" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="4.4" />
                </filter>

                {/* Upward Volumetric Projection Beam */}
                <linearGradient id="holoBeamGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--holo-core)" stopOpacity="0.22" />
                  <stop offset="40%" stopColor="var(--holo-core)" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="var(--holo-core)" stopOpacity="0" />
                </linearGradient>

                {/* 3D Fresnel Rim-Lit Horizontal Glass Shell */}
                <linearGradient id="holoRim3D" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--holo-core)" stopOpacity="0.44" />
                  <stop offset="22%" stopColor="var(--holo-fill)" stopOpacity="0.24" />
                  <stop offset="50%" stopColor="var(--holo-fill)" stopOpacity="0.07" />
                  <stop offset="78%" stopColor="var(--holo-fill)" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="var(--holo-core)" stopOpacity="0.44" />
                </linearGradient>

                {/* Golden-Amber DEXA Holographic Body-Fat Gradients (Adaptive Dark/Light Contrast) */}
                <radialGradient id="holoFatCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--holo-fat-core)" stopOpacity="0.96" />
                  <stop offset="44%" stopColor="var(--holo-fat-edge)" stopOpacity="0.72" />
                  <stop offset="76%" stopColor="var(--holo-fat-edge)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--holo-fat-edge)" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="holoFatEdge" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--holo-fat-edge)" stopOpacity="0.86" />
                  <stop offset="54%" stopColor="var(--holo-fat-edge)" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="var(--holo-fat-edge)" stopOpacity="0" />
                </radialGradient>

                {/* Subtle Vertical Specular Silhouette Rim */}
                <linearGradient id="holoStrokeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--holo-core)" stopOpacity="0.96" />
                  <stop offset="52%" stopColor="var(--holo-stroke)" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="var(--holo-stroke)" stopOpacity="0.34" />
                </linearGradient>

                {/* Feathered Luminous Scan Veil */}
                <linearGradient id="holoVeilGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--holo-core)" stopOpacity="0" />
                  <stop offset="50%" stopColor="var(--holo-core)" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="var(--holo-core)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft Upward Projection Light Cone Behind Ankles */}
              <path
                d="M 44 294 L 68 128 L 112 128 L 136 294 Z"
                fill="url(#holoBeamGrad)"
              />

              {/* Delicate Outer Atmospheric Orbital Ring */}
              <ellipse
                cx="90"
                cy="152"
                rx="74"
                ry="20"
                fill="none"
                stroke="var(--holo-stroke-soft)"
                strokeWidth="0.85"
                strokeDasharray="2 5"
              />

              <g
                transform={`translate(90 156) scale(1 ${heightScale.toFixed(3)}) translate(-90 -156)`}
              >
                {/* Pure 3D Rim-Lit Translucent Glass Body */}
                <path d={hologram.figurePath} fill="url(#holoRim3D)" />

                {/* Clipped Pure DEXA Yellow Fat Zones, Anatomical Muscle Contours & Vertical Bio-Scan Veil */}
                <g clipPath="url(#holoBodyClip)">
                  {!hideNumbers && (
                    <g
                      className="holo-fat-zones"
                      opacity={fatZoneAlpha}
                      filter="url(#holoFatBlur)"
                    >
                      {hologram.viewMode === 'side' ? (
                        <>
                          <ellipse
                            cx={hologram.bellyX}
                            cy="134"
                            rx={+(9.5 + fatSpread * 9.5).toFixed(1)}
                            ry={+(14 + fatSpread * 11).toFixed(1)}
                            fill="url(#holoFatCore)"
                          />
                          <ellipse
                            cx={hologram.gluteX}
                            cy="156"
                            rx={+(7 + fatSpread * 6.5).toFixed(1)}
                            ry={+(12 + fatSpread * 8).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          {fatSpread > 0.34 && (
                            <ellipse
                              cx={+(88 + hologram.chestFwd * 0.45).toFixed(1)}
                              cy="96"
                              rx={+(7 + fatSpread * 6).toFixed(1)}
                              ry={+(6 + fatSpread * 5).toFixed(1)}
                              fill="url(#holoFatEdge)"
                              opacity={Math.min(0.65, (fatSpread - 0.3) * 1.1)}
                            />
                          )}
                        </>
                      ) : hologram.isFemale ? (
                        <>
                          <ellipse
                            cx="90"
                            cy="152"
                            rx={+(10.5 + fatSpread * 9.5).toFixed(1)}
                            ry={+(11 + fatSpread * 9.5).toFixed(1)}
                            fill="url(#holoFatCore)"
                          />
                          <ellipse
                            cx={+(90 - (hologram.hip - 3.5)).toFixed(1)}
                            cy="167"
                            rx={+(8 + fatSpread * 8.5).toFixed(1)}
                            ry={+(14 + fatSpread * 10).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          <ellipse
                            cx={+(90 + (hologram.hip - 3.5)).toFixed(1)}
                            cy="167"
                            rx={+(8 + fatSpread * 8.5).toFixed(1)}
                            ry={+(14 + fatSpread * 10).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          <ellipse
                            cx={+(90 - (hologram.thighOut - 4.2)).toFixed(1)}
                            cy="195"
                            rx={+(6.5 + fatSpread * 6.5).toFixed(1)}
                            ry={+(14 + fatSpread * 9).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          <ellipse
                            cx={+(90 + (hologram.thighOut - 4.2)).toFixed(1)}
                            cy="195"
                            rx={+(6.5 + fatSpread * 6.5).toFixed(1)}
                            ry={+(14 + fatSpread * 9).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                        </>
                      ) : (
                        <>
                          <ellipse
                            cx="90"
                            cy="141"
                            rx={+(11.5 + fatSpread * 11.5).toFixed(1)}
                            ry={+(13 + fatSpread * 12).toFixed(1)}
                            fill="url(#holoFatCore)"
                          />
                          <ellipse
                            cx={+(90 - (hologram.waist - 2.4)).toFixed(1)}
                            cy="145"
                            rx={+(6.5 + fatSpread * 7.5).toFixed(1)}
                            ry={+(11 + fatSpread * 10).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          <ellipse
                            cx={+(90 + (hologram.waist - 2.4)).toFixed(1)}
                            cy="145"
                            rx={+(6.5 + fatSpread * 7.5).toFixed(1)}
                            ry={+(11 + fatSpread * 10).toFixed(1)}
                            fill="url(#holoFatEdge)"
                          />
                          {fatSpread > 0.34 && (
                            <ellipse
                              cx="90"
                              cy="107"
                              rx={+(12 + fatSpread * 9.5).toFixed(1)}
                              ry={+(5.5 + fatSpread * 5).toFixed(1)}
                              fill="url(#holoFatEdge)"
                              opacity={Math.min(0.65, (fatSpread - 0.3) * 1.1)}
                            />
                          )}
                        </>
                      )}
                    </g>
                  )}

                  {hologram.viewMode === 'side' ? (
                    <>
                      <path
                        d={hologram.sideSpinePath}
                        fill="none"
                        stroke="var(--holo-muscle)"
                        strokeOpacity={hologram.mShow}
                        strokeWidth="1"
                        strokeDasharray="2 3.5"
                      />
                      <path
                        d={hologram.sideArmPath}
                        fill="none"
                        stroke="var(--holo-muscle)"
                        strokeOpacity={hologram.mShow * 0.9}
                        strokeWidth="1.05"
                        strokeLinecap="round"
                      />
                      {hologram.contours.map((arc) => (
                        <path
                          key={arc.y}
                          d={`M ${arc.x1} ${arc.y} Q ${(arc.x1 + arc.x2) / 2} ${arc.y + arc.sag} ${arc.x2} ${arc.y}`}
                          fill="none"
                          stroke="var(--holo-stroke)"
                          strokeOpacity={arc.opacity}
                          strokeWidth="0.75"
                        />
                      ))}
                    </>
                  ) : (
                    <>
                      {/* Anatomical Muscle Relief Lines (Pecs, Delts, Obliques, Abs, Quads) */}
                      <g
                        stroke="var(--holo-muscle)"
                        strokeOpacity={hologram.mShow}
                        strokeWidth="0.95"
                        strokeLinecap="round"
                        fill="none"
                      >
                        {hologram.anatomyPaths.map((d, idx) => (
                          <path key={idx} d={d} />
                        ))}
                      </g>

                      {/* Subtle Central Meridian Hairline */}
                      <line
                        x1="90"
                        y1="52"
                        x2="90"
                        y2="178"
                        stroke="var(--holo-stroke)"
                        strokeOpacity="0.18"
                        strokeWidth="0.8"
                        strokeDasharray="1.5 4.5"
                      />

                      {/* 7 Delicate 3D Topographic Latitude Contours */}
                      {hologram.contours.map((arc) => (
                        <path
                          key={arc.y}
                          d={`M ${90 - arc.half} ${arc.y} Q 90 ${arc.y + arc.sag} ${90 + arc.half} ${arc.y}`}
                          fill="none"
                          stroke="var(--holo-stroke)"
                          strokeOpacity={arc.opacity}
                          strokeWidth="0.75"
                        />
                      ))}
                    </>
                  )}

                  {/* Feathered Luminous Vertical Scan Veil + Crisp Laser Ring */}
                  <rect
                    x="10"
                    y="14"
                    width="160"
                    height="32"
                    fill="url(#holoVeilGrad)"
                    className="hologram-veil"
                  />
                  <line
                    x1="28"
                    y1="30"
                    x2="152"
                    y2="30"
                    stroke="var(--holo-scan-line)"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                    className="holo-scan-ring"
                  />

                  {/* Calm Pulsing Biometric Core Node */}
                  <circle
                    cx={hologram.viewMode === 'side' ? 92 : 90}
                    cy="95"
                    r="8.5"
                    fill="none"
                    stroke="var(--holo-core)"
                    strokeWidth="0.95"
                    className="holo-core-pulse"
                  />
                  <circle
                    cx={hologram.viewMode === 'side' ? 92 : 90}
                    cy="95"
                    r="6.5"
                    fill="var(--holo-core)"
                    fillOpacity="0.16"
                  />
                  <circle
                    cx={hologram.viewMode === 'side' ? 92 : 90}
                    cy="95"
                    r="2.2"
                    fill="var(--holo-core)"
                    fillOpacity="0.95"
                  />
                </g>

                {/* Sculpted Luminous Outer Rim */}
                <path
                  d={hologram.figurePath}
                  fill="none"
                  stroke="url(#holoStrokeGrad)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
            </div>
          </div>

          {/* GLOWING PERSPECTIVE FLOOR PROJECTION CALORIE ARC */}
          <svg
            viewBox="0 0 156 32"
            className="hologram-floor-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="floorDiscGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--holo-floor)" stopOpacity="0.75" />
                <stop offset="72%" stopColor="var(--holo-floor)" stopOpacity="0.12" />
                <stop offset="100%" stopColor="var(--holo-floor)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="floorCalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent-water)" />
                <stop offset="100%" stopColor="var(--accent-carbs)" />
              </linearGradient>
            </defs>

            <ellipse cx="78" cy="16" rx="68" ry="13" fill="url(#floorDiscGlow)" />
            <ellipse
              cx="78"
              cy="16"
              rx="36"
              ry="6"
              fill="none"
              stroke="var(--holo-stroke-soft)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="78"
              cy="16"
              rx="62"
              ry="10.5"
              fill="none"
              stroke="var(--holo-stroke-soft)"
              strokeWidth="2.2"
            />
            <ellipse
              cx="78"
              cy="16"
              rx="62"
              ry="10.5"
              pathLength="100"
              fill="none"
              stroke={kcalDiff < 0 ? 'var(--accent-protein)' : 'url(#floorCalGrad)'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="100"
              strokeDashoffset={100 - floorArcPct}
              className="glow-ring"
              style={{
                '--glow-color':
                  kcalDiff < 0 ? 'var(--accent-protein-glow)' : 'var(--accent-carbs-glow)',
                transition: 'stroke-dashoffset 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </svg>

          <button
            type="button"
            className="hologram-meta-pill"
            onClick={() => setHoloAngle((curr) => (curr === 'front' ? 'side' : 'front'))}
            aria-label={`Switch hologram view (currently ${holoAngle})`}
          >
            {futureWeeks > 0 && (
              <>
                <span>+{futureWeeks}w</span>
                <span>·</span>
              </>
            )}
            <span>{mask(`${displayedWeight} kg`)}</span>
            <span>·</span>
            <span className="holo-meta-fat">{mask(`${displayedFat}%`)}</span>
            <span className="holo-angle-pill">{holoAngle === 'front' ? 'Front' : 'Side'}</span>
          </button>

          <div className="future-scrubber" role="tablist" aria-label="Future physique timeline">
            {FUTURE_OPTIONS.map((opt) => (
              <button
                key={opt.weeks}
                type="button"
                role="tab"
                aria-selected={futureWeeks === opt.weeks}
                className={`future-pill ${futureWeeks === opt.weeks ? 'active' : ''}`}
                onClick={() => setFutureWeeks?.(opt.weeks)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
  );
}
