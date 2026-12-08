import { useState } from 'react';
import { WORKOUT_PRESETS } from '../data/mockData';
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlayIcon,
  PlusIcon,
  RunIcon,
  ScaleIcon,
} from './Icons';

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function formatShortLogDate(dateKey) {
  const parts = String(dateKey || '').split('-');
  if (parts.length === 3) {
    const monthIdx = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
      return `${SHORT_MONTHS[monthIdx]} ${day}`;
    }
  }
  return String(dateKey || '');
}

export function BodyProgressView({
  metrics,
  profile,
  bodyViewMode,
  setBodyViewMode,
  weightLog = [],
  dailyCalories = [],
  activeBurnKcal = 0,
  onLogWeight,
  onAdjustBurn,
  onOpenReplay,
  mask,
  onBack,
}) {
  const [draftWeight, setDraftWeight] = useState(null);

  const {
    effectiveTarget,
    totals,
    currentBmi,
    projectedWeightChange,
    displayedWeight,
    displayedFat,
    physique,
    bodyTheme,
    startW,
    currW,
    targW,
    goalCompletionPct,
    weightRemaining,
    estimatedCaloriesSaved,
  } = metrics;

  const shownDraftWeight = draftWeight ?? currW;

  const stepDraftWeight = (delta) => {
    setDraftWeight((prev) => {
      const base = prev ?? currW;
      return +Math.max(30, Math.min(250, base + delta)).toFixed(1);
    });
  };

  const handleSaveWeight = () => {
    onLogWeight?.(shownDraftWeight);
    setDraftWeight(null);
  };

  const micros = [
    { label: 'Fiber', val: totals.fiber, max: 30, unit: 'g', color: 'var(--accent-carbs)' },
    { label: 'Iron', val: totals.iron, max: 18, unit: 'mg', color: 'var(--accent-amber)' },
    { label: 'Vitamin C', val: totals.vitC, max: 90, unit: 'mg', color: 'var(--accent-fat)' },
  ];

  const bmiStatus =
    currentBmi < 18.5 ? 'Underweight' : currentBmi < 25 ? 'Healthy' : 'Elevated';

  // 7-day weight line chart geometry
  const weightSeries = (weightLog.length > 0
    ? weightLog.slice(-7)
    : [{ date: 'Now', weight: currW }]
  ).map((item) => ({
    date: item.date,
    label: formatShortLogDate(item.date),
    weight: Number(item.weight) || currW,
  }));

  const weightValues = weightSeries.map((p) => p.weight);
  const rawMinW = Math.min(...weightValues);
  const rawMaxW = Math.max(...weightValues);
  const wPad = Math.max(0.4, (rawMaxW - rawMinW) * 0.28);
  const minW = rawMinW - wPad;
  const maxW = rawMaxW + wPad;
  const wRange = Math.max(0.5, maxW - minW);

  const wChartLeft = 18;
  const wChartRight = 282;
  const wChartTop = 20;
  const wChartBottom = 86;
  const wChartH = wChartBottom - wChartTop;

  const weightPoints = weightSeries.map((pt, idx) => {
    const x =
      weightSeries.length === 1
        ? (wChartLeft + wChartRight) / 2
        : wChartLeft + (idx / (weightSeries.length - 1)) * (wChartRight - wChartLeft);
    const y = wChartBottom - ((pt.weight - minW) / wRange) * wChartH;
    return { ...pt, x: +x.toFixed(1), y: +y.toFixed(1) };
  });

  const weightLinePath = weightPoints
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const weightAreaPath =
    weightPoints.length > 1
      ? `${weightLinePath} L ${weightPoints[weightPoints.length - 1].x} ${wChartBottom} L ${weightPoints[0].x} ${wChartBottom} Z`
      : '';
  const weightDelta7d =
    weightSeries.length > 1
      ? +(weightSeries[weightSeries.length - 1].weight - weightSeries[0].weight).toFixed(1)
      : 0;

  // 7-day calorie intake bar chart geometry
  const calSeries = dailyCalories.length > 0 ? dailyCalories : [];
  const calMax = Math.max(
    effectiveTarget * 1.15,
    ...calSeries.map((d) => Number(d.kcal) || 0),
    1200
  );
  const cChartTop = 16;
  const cChartBottom = 94;
  const cChartH = cChartBottom - cChartTop;
  const targetLineY = +(cChartBottom - (effectiveTarget / calMax) * cChartH).toFixed(1);

  return (
    <div className="screen">
      <header className="subpage-header">
        <button
          type="button"
          className="back-icon-btn"
          onClick={onBack}
          aria-label="Back to Home"
          title="Back"
        >
          <ArrowLeftIcon size={18} />
        </button>
        <div>
          <span className="screen-eyebrow">Analytics Studio</span>
          <h1 className="screen-title-serif">Body Progress</h1>
        </div>
      </header>

      {/* WEEKLY REPLAY BANNER */}
      <button
        type="button"
        className="replay-banner-btn"
        onClick={onOpenReplay}
      >
        <div className="body-progress-cta-left">
          <span className="replay-play-badge" aria-hidden="true">
            <PlayIcon size={14} />
          </span>
          <div className="body-progress-cta-text">
            <span className="body-progress-cta-title">Weekly Replay</span>
            <span className="body-progress-cta-sub">
              4-slide energy &amp; 12-week forecast
            </span>
          </div>
        </div>
        <ChevronRightIcon size={16} />
      </button>

      {/* QUICK WEIGHT CHECK-IN */}
      <section className="card" aria-label="Quick weight check-in">
        <div className="chart-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <ScaleIcon size={16} />
            <h2 className="section-title">Quick Weight Check-in</h2>
          </div>
          <span className="setting-sub">Now {mask(`${currW} kg`)}</span>
        </div>

        <div className="weight-checkin-row">
          <div className="weight-stepper" aria-label="Adjust weight in 0.1 kg steps">
            <button
              type="button"
              className="weight-step-btn"
              onClick={() => stepDraftWeight(-0.1)}
              aria-label="Decrease weight by 0.1 kg"
            >
              <MinusIcon size={14} />
            </button>
            <span className="weight-step-val">{mask(`${shownDraftWeight.toFixed(1)} kg`)}</span>
            <button
              type="button"
              className="weight-step-btn"
              onClick={() => stepDraftWeight(0.1)}
              aria-label="Increase weight by 0.1 kg"
            >
              <PlusIcon size={14} />
            </button>
          </div>

          <button
            type="button"
            className="btn-pill-sm weight-log-btn"
            onClick={handleSaveWeight}
          >
            Log Weight
          </button>
        </div>
      </section>

      {/* 7-DAY WEIGHT TREND LINE CHART */}
      <section className="card chart-card" aria-label="7-day weight trend chart">
        <div className="chart-head">
          <div>
            <span className="screen-eyebrow">Check-in History</span>
            <h2 className="section-title">7-Day Weight Trend</h2>
          </div>
          <span
            className="biometrics-status-pill"
            style={{
              backgroundColor:
                weightDelta7d <= 0 ? 'var(--accent-carbs-soft)' : 'var(--accent-amber-soft)',
              color: weightDelta7d <= 0 ? 'var(--accent-carbs)' : 'var(--accent-amber)',
            }}
          >
            {weightDelta7d > 0 ? '+' : ''}
            {mask(`${weightDelta7d.toFixed(1)} kg`)}
          </span>
        </div>

        <svg
          viewBox="0 0 300 112"
          className="chart-svg"
          role="img"
          aria-label="7-day weight line chart"
        >
          <defs>
            <linearGradient id="weightAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-water)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--accent-water)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <line
            x1={wChartLeft}
            y1={wChartBottom}
            x2={wChartRight}
            y2={wChartBottom}
            stroke="var(--hairline)"
            strokeWidth="1"
          />

          {weightAreaPath && <path d={weightAreaPath} fill="url(#weightAreaFill)" />}

          {weightLinePath && (
            <path
              d={weightLinePath}
              fill="none"
              stroke="var(--accent-water)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {weightPoints.map((pt, idx) => {
            const isLast = idx === weightPoints.length - 1;
            const showValue = idx === 0 || isLast;
            const showDate =
              weightPoints.length <= 5 ||
              idx === 0 ||
              idx === Math.floor(weightPoints.length / 2) ||
              isLast;
            return (
              <g key={`${pt.date}_${idx}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isLast ? 4.4 : 3}
                  fill={isLast ? 'var(--accent-water)' : 'var(--surface-1)'}
                  stroke="var(--accent-water)"
                  strokeWidth="2"
                />
                {showValue && (
                  <text
                    x={pt.x}
                    y={Math.max(11, pt.y - 9)}
                    textAnchor={idx === 0 ? 'start' : 'end'}
                    fill="var(--ink-1)"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {mask(`${pt.weight.toFixed(1)}`)}
                  </text>
                )}
                {showDate && (
                  <text
                    x={pt.x}
                    y="104"
                    textAnchor={idx === 0 ? 'start' : isLast ? 'end' : 'middle'}
                    fill="var(--ink-3)"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {pt.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </section>

      {/* 7-DAY CALORIE INTAKE BAR CHART */}
      {calSeries.length > 0 && (
        <section className="card chart-card" aria-label="7-day calorie intake chart">
          <div className="chart-head">
            <div>
              <span className="screen-eyebrow">Daily Energy</span>
              <h2 className="section-title">7-Day Calorie Intake</h2>
            </div>
            <span className="setting-sub">
              Goal {mask(`${effectiveTarget.toLocaleString()} kcal`)}
            </span>
          </div>

          <svg
            viewBox="0 0 300 120"
            className="chart-svg"
            role="img"
            aria-label="7-day calorie bar chart"
          >
            <line
              x1="10"
              y1={targetLineY}
              x2="290"
              y2={targetLineY}
              stroke="var(--accent-carbs)"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text
              x="290"
              y={Math.max(10, targetLineY - 4)}
              textAnchor="end"
              fill="var(--accent-carbs)"
              fontSize="9"
              fontWeight="700"
            >
              Goal
            </text>

            {calSeries.map((day, idx) => {
              const slotW = 280 / calSeries.length;
              const barW = Math.min(22, slotW * 0.54);
              const cx = 10 + slotW * idx + slotW / 2;
              const val = Number(day.kcal) || 0;
              const barH = Math.max(val > 0 ? 6 : 3, (val / calMax) * cChartH);
              const y = +(cChartBottom - barH).toFixed(1);
              const isOver = val > (day.target || effectiveTarget);
              const fillColor =
                val === 0
                  ? 'var(--surface-3)'
                  : isOver
                  ? 'var(--accent-protein)'
                  : day.isToday
                  ? 'var(--accent-water)'
                  : 'var(--accent-carbs)';

              return (
                <g key={day.date}>
                  <rect
                    x={+(cx - barW / 2).toFixed(1)}
                    y={y}
                    width={+barW.toFixed(1)}
                    height={+barH.toFixed(1)}
                    rx="5"
                    fill={fillColor}
                    fillOpacity={day.isToday ? 0.96 : 0.72}
                  />
                  {val > 0 && day.isToday && (
                    <text
                      x={+cx.toFixed(1)}
                      y={Math.max(10, y - 5)}
                      textAnchor="middle"
                      fill="var(--ink-1)"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      {mask(Math.round(val).toLocaleString())}
                    </text>
                  )}
                  <text
                    x={+cx.toFixed(1)}
                    y="112"
                    textAnchor="middle"
                    fill={day.isToday ? 'var(--ink-1)' : 'var(--ink-3)'}
                    fontSize="9.5"
                    fontWeight={day.isToday ? '700' : '600'}
                  >
                    {day.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>
      )}

      {/* ACTIVE BURN / WORKOUT PRESETS */}
      <section className="card" aria-label="Active burn and workouts">
        <div className="chart-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <RunIcon size={16} />
            <h2 className="section-title">Active Burn</h2>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span
              className="biometrics-status-pill"
              style={{
                backgroundColor: 'var(--accent-amber-soft)',
                color: 'var(--accent-amber)',
              }}
            >
              +{mask(`${activeBurnKcal} kcal`)}
            </span>
            {activeBurnKcal > 0 && (
              <button
                type="button"
                className="section-action"
                onClick={() => onAdjustBurn?.(0)}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <p className="setting-sub">
          Workout calories expand today&apos;s daily target ({mask(`${effectiveTarget.toLocaleString()} kcal`)}).
        </p>

        <div className="burn-presets">
          {WORKOUT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="burn-pill"
              onClick={() => onAdjustBurn?.(preset.kcal)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* BIOMETRICS & GOAL TRAJECTORY */}
      <section className="card biometrics-card" aria-label="Biometrics and weight trajectory">
        <div className="biometrics-top">
          <div>
            <span className="screen-eyebrow">
              {bodyViewMode === 'forecast' ? '14-Day Projection' : 'Current State'}
            </span>
            <h2 className="biometrics-headline">{bodyTheme.label}</h2>
          </div>
          <span
            className="biometrics-status-pill"
            style={{ backgroundColor: bodyTheme.bgTint, color: bodyTheme.color }}
          >
            BMI {mask(currentBmi)}
          </span>
        </div>

        <div className="segmented" role="tablist" aria-label="Biometrics view mode">
          <button
            type="button"
            role="tab"
            aria-selected={bodyViewMode === 'current'}
            className={`seg-btn ${bodyViewMode === 'current' ? 'active' : ''}`}
            onClick={() => setBodyViewMode('current')}
          >
            Current
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={bodyViewMode === 'forecast'}
            className={`seg-btn ${bodyViewMode === 'forecast' ? 'active' : ''}`}
            onClick={() => setBodyViewMode('forecast')}
          >
            2-Week Forecast
          </button>
        </div>

        <div className="biometrics-grid">
          <div className="bio-stat">
            <span className="bio-stat-label">
              {bodyViewMode === 'forecast' ? 'Projected Weight' : 'Weight'}
            </span>
            <span className="bio-stat-val">
              {mask(displayedWeight)}
              <span className="bio-stat-unit">kg</span>
            </span>
            {bodyViewMode === 'forecast' ? (
              <span
                className="bio-stat-delta"
                style={{
                  color:
                    projectedWeightChange <= 0 ? 'var(--accent-carbs)' : 'var(--accent-amber)',
                }}
              >
                {projectedWeightChange > 0 ? '+' : ''}
                {mask(`${projectedWeightChange} kg`)}
              </span>
            ) : (
              <span className="bio-stat-label">Start {mask(`${startW} kg`)}</span>
            )}
          </div>

          <div className="bio-stat">
            <span className="bio-stat-label">Target</span>
            <span className="bio-stat-val">
              {mask(targW)}
              <span className="bio-stat-unit">kg</span>
            </span>
            <span className="bio-stat-label">{mask(`${weightRemaining} kg`)} to go</span>
          </div>

          <div className="bio-stat">
            <span className="bio-stat-label">Body Fat</span>
            <span className="bio-stat-val">
              {mask(displayedFat)}
              <span className="bio-stat-unit">%</span>
            </span>
            <span className="bio-stat-label">
              {physique?.trainingLabel ? `${physique.trainingLabel} · ` : ''}
              {bodyTheme.label}
            </span>
          </div>

          <div className="bio-stat">
            <span className="bio-stat-label">BMI</span>
            <span className="bio-stat-val">{mask(currentBmi)}</span>
            <span className="bio-stat-label">
              {bmiStatus} · {mask(`${profile.height} cm`)}
            </span>
          </div>
        </div>

        <div className="weight-track-wrap">
          <div className="weight-track-head">
            <span>Weight goal</span>
            <strong>{mask(`${goalCompletionPct}%`)}</strong>
          </div>
          <div className="weight-track-bar">
            <div
              className="weight-track-fill"
              style={{ width: `${goalCompletionPct}%` }}
            />
          </div>
          <div className="weight-track-labels">
            <span>{mask(`${startW} kg`)}</span>
            <span>{mask(`${currW} kg`)} now</span>
            <span>{mask(`${targW} kg`)}</span>
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="Micronutrients and cumulative energy saved">
        <div className="section-head">
          <h2 className="section-title">Micronutrients &amp; Energy</h2>
        </div>

        <div className="card">
          <div className="micro-drawer">
            {micros.map((micro) => {
              const pct = Math.min(100, Math.round((micro.val / micro.max) * 100));
              return (
                <div key={micro.label} className="micro-row">
                  <div className="micro-row-head">
                    <span>{micro.label}</span>
                    <strong>
                      {mask(`${Math.round(micro.val)}`)} / {mask(`${micro.max}${micro.unit}`)}
                    </strong>
                  </div>
                  <div className="micro-bar-track">
                    <div
                      className="micro-bar-fill"
                      style={{ width: `${pct}%`, background: micro.color }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="energy-saved-row">
              <span>Cumulative energy saved</span>
              <strong>-{mask(`${estimatedCaloriesSaved.toLocaleString()} kcal`)}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
