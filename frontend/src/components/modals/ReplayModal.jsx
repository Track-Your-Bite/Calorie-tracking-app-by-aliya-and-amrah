import { useRef, useState } from 'react';
import { calculateNutritionMetrics } from '../../utils/nutrition';
import { buildSculptedHologram } from '../../utils/hologram';
import { ChevronRightIcon, CloseIcon, FlameSvg, UtensilsIcon } from '../Icons';

function ReplayDeck({ onClose, replayStats, profile, metrics, mask, hideNumbers }) {
  const [slide, setSlide] = useState(0);
  const swipeStartRef = useRef(null);

  const futureMetrics12w = calculateNutritionMetrics(profile, [], 'current', {
    futureWeeks: 12,
    activeBurnKcal: 0,
  });
  const futureHolo = buildSculptedHologram({
    gender: profile.gender,
    currentBmi: futureMetrics12w.currentBmi,
    physique: futureMetrics12w.physique,
  });
  const futureScale = Math.max(
    0.9,
    Math.min(1.08, futureMetrics12w.physique?.heightScale ?? 1)
  );
  const futureSpread = futureMetrics12w.physique?.fatSpread ?? 0.4;
  const futureFatAlpha = Math.min(
    0.88,
    Math.max(0.28, (futureMetrics12w.physique?.fatOpacity ?? 0.4) * 1.08)
  );

  const kickers = [
    '01 · Weekly Energy Rhythm',
    '02 · Macro Signature',
    '03 · Hydration & Streak',
    '04 · 12-Week Future Hologram',
  ];

  const handleNext = () => {
    if (slide < 3) {
      setSlide((s) => s + 1);
    } else {
      onClose();
    }
  };

  return (
    <div
      className="replay-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Weekly Replay"
    >
      <div
        className="replay-viewer"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => {
          if (e.target.closest('button')) return;
          swipeStartRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStartRef.current === null) return;
          const dx = e.clientX - swipeStartRef.current;
          swipeStartRef.current = null;
          if (dx <= -48) handleNext();
          else if (dx >= 48 && slide > 0) setSlide((s) => Math.max(0, s - 1));
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="replay-bars" role="tablist" aria-label="Replay slides">
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={slide === idx}
                aria-label={`Slide ${idx + 1}`}
                className="replay-bar"
                onClick={() => setSlide(idx)}
              >
                <div
                  className={`replay-bar-fill ${
                    idx < slide ? 'done' : idx === slide ? 'active' : ''
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="replay-head">
            <span className="replay-kicker">{kickers[slide]}</span>
            <button
              type="button"
              className="story-close-btn"
              onClick={onClose}
              aria-label="Close Weekly Replay"
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        {slide === 0 && (
          <div className="replay-slide">
            <div className="replay-big-num">
              {mask(replayStats.avgKcal.toLocaleString())}
            </div>
            <h2 className="replay-title">Avg daily kcal this week</h2>
            <p className="replay-sub">
              You stayed right on pace for {replayStats.onPaceDays} of the last 7 days while keeping your daily energy balanced.
            </p>
            <div className="replay-grid">
              <div className="replay-stat-card">
                <span className="replay-kicker">On-Pace Days</span>
                <strong style={{ fontSize: '20px' }}>{replayStats.onPaceDays} / 7</strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Meals Logged</span>
                <strong style={{ fontSize: '20px' }}>{replayStats.totalMeals}</strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Active Burn</span>
                <strong style={{ fontSize: '20px' }}>
                  +{mask(`${replayStats.totalBurnKcal} kcal`)}
                </strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Daily Target</span>
                <strong style={{ fontSize: '20px' }}>
                  {mask(`${metrics.effectiveTarget.toLocaleString()} kcal`)}
                </strong>
              </div>
            </div>
          </div>
        )}

        {slide === 1 && (
          <div className="replay-slide">
            <div className="replay-big-num">
              {mask(`${replayStats.totalProtein}g`)}
            </div>
            <h2 className="replay-title">Total weekly protein</h2>
            <p className="replay-sub">
              Consistent protein intake fuels lean muscle retention and keeps daily hunger steady.
            </p>
            {replayStats.topMeal ? (
              <div className="replay-meal-feature">
                {replayStats.topMeal.imageUrl ? (
                  <img
                    src={replayStats.topMeal.imageUrl}
                    alt={replayStats.topMeal.name}
                  />
                ) : (
                  <div
                    className="meal-thumb-fallback"
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '13px',
                      background: replayStats.topMeal.fallbackGradient,
                    }}
                  >
                    <UtensilsIcon size={22} />
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
                  <span className="replay-kicker">Favorite Plate</span>
                  <strong style={{ fontSize: '15px', color: '#ffffff' }}>
                    {replayStats.topMeal.name}
                  </strong>
                  <span style={{ fontSize: '12px', color: 'rgba(224, 236, 255, 0.78)' }}>
                    Logged {replayStats.topMeal.count}× · {mask(`${replayStats.topMeal.kcal} kcal`)} ·{' '}
                    {mask(`${replayStats.topMeal.protein}g`)} P
                  </span>
                </div>
              </div>
            ) : (
              <div className="replay-stat-card">
                <span className="replay-kicker">Favorite Plate</span>
                <strong>Log meals to unlock your top plate</strong>
              </div>
            )}
          </div>
        )}

        {slide === 2 && (
          <div className="replay-slide">
            <div className="replay-big-num">
              {mask(`${replayStats.totalHydrationLiters} L`)}
            </div>
            <h2 className="replay-title">Effective weekly hydration</h2>
            <p className="replay-sub">
              Water, tea, and coffee tracked together alongside your active daily streak flame.
            </p>
            <div className="replay-grid">
              <div className="replay-stat-card">
                <span className="replay-kicker">Water</span>
                <strong style={{ fontSize: '19px' }}>
                  {mask(`${replayStats.totalWaterCups}`)} glasses
                </strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Tea</span>
                <strong style={{ fontSize: '19px' }}>
                  {mask(`${replayStats.totalTeaCups}`)} cups
                </strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Coffee</span>
                <strong style={{ fontSize: '19px' }}>
                  {mask(`${replayStats.totalCoffeeCups}`)} cups
                </strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Active Streak</span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FlameSvg size={22} />
                  <strong style={{ fontSize: '19px' }}>{replayStats.streakDays} days</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {slide === 3 && (
          <div className="replay-slide">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
              }}
            >
              <svg
                width="96"
                height="168"
                viewBox="0 0 180 308"
                className="hologram-svg"
                role="img"
                aria-label="12-week projected hologram preview"
              >
                <defs>
                  <clipPath id="replayHoloClip">
                    <path d={futureHolo.figurePath} />
                  </clipPath>
                  <filter id="replayFatBlur" x="-35%" y="-35%" width="170%" height="170%">
                    <feGaussianBlur stdDeviation="4.2" />
                  </filter>
                  <linearGradient id="replayRim3D" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#94e2ff" stopOpacity="0.46" />
                    <stop offset="25%" stopColor="#5cc9ff" stopOpacity="0.22" />
                    <stop offset="50%" stopColor="#5cc9ff" stopOpacity="0.08" />
                    <stop offset="75%" stopColor="#5cc9ff" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#94e2ff" stopOpacity="0.46" />
                  </linearGradient>
                  <radialGradient id="replayFatCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFE87C" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#FFD84D" stopOpacity="0.68" />
                    <stop offset="100%" stopColor="#FFC72C" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <g
                  transform={`translate(90 156) scale(1 ${futureScale.toFixed(3)}) translate(-90 -156)`}
                >
                  <path d={futureHolo.figurePath} fill="url(#replayRim3D)" />
                  <g clipPath="url(#replayHoloClip)">
                    {!hideNumbers && (
                      <g opacity={futureFatAlpha} filter="url(#replayFatBlur)">
                        {futureHolo.isFemale ? (
                          <>
                            <ellipse
                              cx="90"
                              cy="152"
                              rx={+(10 + futureSpread * 9).toFixed(1)}
                              ry={+(10.5 + futureSpread * 9).toFixed(1)}
                              fill="url(#replayFatCore)"
                            />
                            <ellipse
                              cx={+(90 - (futureHolo.hip - 3.5)).toFixed(1)}
                              cy="167"
                              rx={+(7.5 + futureSpread * 8).toFixed(1)}
                              ry={+(13 + futureSpread * 9).toFixed(1)}
                              fill="url(#replayFatCore)"
                            />
                            <ellipse
                              cx={+(90 + (futureHolo.hip - 3.5)).toFixed(1)}
                              cy="167"
                              rx={+(7.5 + futureSpread * 8).toFixed(1)}
                              ry={+(13 + futureSpread * 9).toFixed(1)}
                              fill="url(#replayFatCore)"
                            />
                          </>
                        ) : (
                          <ellipse
                            cx="90"
                            cy="141"
                            rx={+(11 + futureSpread * 11).toFixed(1)}
                            ry={+(12 + futureSpread * 11).toFixed(1)}
                            fill="url(#replayFatCore)"
                          />
                        )}
                      </g>
                    )}
                    <circle cx="90" cy="95" r="2.4" fill="#94e2ff" fillOpacity="0.92" />
                  </g>
                  <path
                    d={futureHolo.figurePath}
                    fill="none"
                    stroke="#8fdcff"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <span className="replay-kicker">+12 Weeks Ahead</span>
                <h2 className="replay-title">Your Future Silhouette</h2>
                <p className="replay-sub">
                  Projected change of{' '}
                  <strong>
                    {replayStats.future12w.deltaKg > 0 ? '+' : ''}
                    {mask(`${replayStats.future12w.deltaKg} kg`)}
                  </strong>{' '}
                  at your current pace.
                </p>
              </div>
            </div>

            <div className="replay-grid">
              <div className="replay-stat-card">
                <span className="replay-kicker">Projected Weight</span>
                <strong style={{ fontSize: '20px' }}>
                  {mask(`${replayStats.future12w.weight} kg`)}
                </strong>
              </div>
              <div className="replay-stat-card">
                <span className="replay-kicker">Est. Body Fat</span>
                <strong style={{ fontSize: '20px', color: '#ffd84d' }}>
                  {mask(`${replayStats.future12w.fat}%`)}
                </strong>
              </div>
            </div>
          </div>
        )}

        <div className="replay-nav-row">
          {slide > 0 && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
            >
              Back
            </button>
          )}
          <button type="button" className="story-cta-btn" onClick={handleNext}>
            <span>{slide < 3 ? 'Next Slide' : 'Keep Momentum'}</span>
            {slide < 3 && <ChevronRightIcon size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ReplayModal({
  isOpen,
  onClose,
  replayStats,
  profile,
  metrics,
  mask = (val) => val,
  hideNumbers = false,
}) {
  if (!isOpen || !replayStats) return null;
  return (
    <ReplayDeck
      onClose={onClose}
      replayStats={replayStats}
      profile={profile}
      metrics={metrics}
      mask={mask}
      hideNumbers={hideNumbers}
    />
  );
}
