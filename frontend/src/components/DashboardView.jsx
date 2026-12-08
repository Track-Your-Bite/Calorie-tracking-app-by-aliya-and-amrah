import { useEffect, useRef, useState } from 'react';
import { computeRingMetrics } from '../utils/nutrition';
import { HologramFigure } from './HologramFigure';
import {
  BodyIcon,
  CarbsIcon,
  ChevronRightIcon,
  CoffeeCupIcon,
  FatIcon,
  FlameSvg,
  MinusIcon,
  PlusIcon,
  ProteinIcon,
  SparkleIcon,
  TeaCupIcon,
  UtensilsIcon,
  WaterDropIcon,
} from './Icons';

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const DRINKS = [
  {
    id: 'water',
    label: 'Water',
    addLabel: '250 ml',
    color: 'var(--accent-water)',
    soft: 'var(--accent-water-soft)',
    glow: 'var(--accent-water-glow)',
    Icon: WaterDropIcon,
  },
  {
    id: 'tea',
    label: 'Tea',
    addLabel: '1 Tea',
    color: 'var(--accent-tea)',
    soft: 'var(--accent-tea-soft)',
    glow: 'var(--accent-tea-glow)',
    Icon: TeaCupIcon,
  },
  {
    id: 'coffee',
    label: 'Coffee',
    addLabel: '1 Coffee',
    color: 'var(--accent-coffee)',
    soft: 'var(--accent-coffee-soft)',
    glow: 'var(--accent-coffee-glow)',
    Icon: CoffeeCupIcon,
  },
];

function formatCompactSelectedDate(dateKey, todayStr, compactDateLabel, activeDay) {
  if (dateKey === todayStr) return compactDateLabel;
  const parts = String(dateKey || '').split('-');
  if (parts.length === 3) {
    const monthIdx = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
      const prefix = activeDay?.dayLabel ? `${activeDay.dayLabel}, ` : '';
      return `${prefix}${SHORT_MONTHS[monthIdx]} ${day}`;
    }
  }
  return compactDateLabel;
}

function useAnimatedNumber(target, disabled = false) {
  const numTarget = Math.round(Number(target) || 0);
  const [displayVal, setDisplayVal] = useState(numTarget);
  const currentRef = useRef(numTarget);

  useEffect(() => {
    const end = numTarget;
    if (disabled || typeof window === 'undefined') {
      currentRef.current = end;
      return undefined;
    }
    const start = currentRef.current;
    if (start === end) return undefined;
    let rafId = 0;
    const duration = 380;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + (end - start) * eased);
      currentRef.current = next;
      setDisplayVal(next);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [numTarget, disabled]);

  return disabled ? numTarget : displayVal;
}

export function DashboardView({
  todayStr,
  compactDateLabel,
  weekDays,
  selectedDate,
  setSelectedDate,
  streakDays,
  metrics,
  profile,
  todayMeals,
  hideNumbers,
  mask,
  futureWeeks = 0,
  setFutureWeeks,
  onOpenWheel,
  onOpenMetric,
  onOpenBodyProgress,
  hydration = { waterMl: 1500, teaCups: 1, coffeeCups: 1 },
  effectiveHydrationMl = 1800,
  waterTargetMl = 2500,
  onAdjustDrink,
}) {
  const [selectedDrink, setSelectedDrink] = useState('water');

  const {
    effectiveTarget,
    totals,
    kcalDiff,
    kcalPct,
    currentBmi,
    displayedWeight,
    displayedFat,
    physique,
    bodyTheme,
    proteinTarget,
    carbsTarget,
    fatTarget,
    currW,
    targW,
    goalCompletionPct,
  } = metrics;

  const activeDay = weekDays.find((d) => d.key === selectedDate);
  const displayCompactDate = formatCompactSelectedDate(
    selectedDate,
    todayStr,
    compactDateLabel,
    activeDay
  );

  const insightCopy =
    todayMeals.length === 0
      ? 'Ready for your first meal'
      : kcalDiff < 0
      ? 'Slightly above target'
      : kcalPct >= 80
      ? 'Closing in on balance'
      : 'Right on pace';

  const proteinDiff = proteinTarget - Math.round(totals.protein);
  const carbsDiff = carbsTarget - Math.round(totals.carbs);
  const fatDiff = fatTarget - Math.round(totals.fat);

  const balanceRing = computeRingMetrics(14, totals.kcal, effectiveTarget);
  const proteinRing = computeRingMetrics(14, totals.protein, proteinTarget);
  const eatenRing = computeRingMetrics(14, totals.kcal, effectiveTarget);
  const carbsRing = computeRingMetrics(14, totals.carbs, carbsTarget);
  const fatRing = computeRingMetrics(14, totals.fat, fatTarget);

  const waterGlasses = Math.round((hydration.waterMl || 0) / 250);
  const teaCups = Number(hydration.teaCups) || 0;
  const coffeeCups = Number(hydration.coffeeCups) || 0;
  const caffeineMg = coffeeCups * 95 + teaCups * 40;
  const activeDrinkObj = DRINKS.find((d) => d.id === selectedDrink) || DRINKS[0];
  const hydrationPct = Math.min(
    100,
    Math.round((effectiveHydrationMl / Math.max(1, waterTargetMl)) * 100)
  );
  const hydrationLiters = (effectiveHydrationMl / 1000).toFixed(2);
  const targetLiters = (waterTargetMl / 1000).toFixed(1);

  const canDecrement =
    selectedDrink === 'water'
      ? (hydration.waterMl || 0) > 0
      : selectedDrink === 'tea'
      ? teaCups > 0
      : coffeeCups > 0;

  const canIncrement =
    selectedDrink === 'water'
      ? (hydration.waterMl || 0) < 5000
      : selectedDrink === 'tea'
      ? teaCups < 12
      : coffeeCups < 10;

  const animKcalDiff = useAnimatedNumber(Math.abs(kcalDiff), hideNumbers);
  const animKcalPct = useAnimatedNumber(kcalPct, hideNumbers);
  const animEatenKcal = useAnimatedNumber(Math.round(totals.kcal), hideNumbers);
  const animProteinDiff = useAnimatedNumber(Math.abs(proteinDiff), hideNumbers);
  const animCarbsDiff = useAnimatedNumber(Math.abs(carbsDiff), hideNumbers);
  const animFatDiff = useAnimatedNumber(Math.abs(fatDiff), hideNumbers);


  return (
    <div className="home-screen">
      {/* SOFT COMPACT DATE & GLOWING ACTIVE DAY STRIP */}
      <div className="compact-date-bar">
        <div className="compact-date-row">
          <span className="compact-date-text">{displayCompactDate}</span>
          <span className="compact-date-insight">{insightCopy}</span>
        </div>

        <div className="week-strip-compact" role="tablist" aria-label="Select day of week">
          {weekDays.map((day) => {
            const isSelected = day.key === selectedDate;
            return (
              <button
                key={day.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${day.dayLabel} ${day.dayNum}${day.isToday ? ' (Today)' : ''}`}
                className={`week-day-compact ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedDate(day.key)}
              >
                <span className="week-day-compact-letter">{day.letter}</span>
                <span className="week-day-compact-num">{day.dayNum}</span>
                <span className={`week-day-compact-dot ${day.hasMeals ? 'logged' : ''}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* CLICKABLE FLOATING RADIANT CALORIE PILL ABOVE HOLOGRAM */}
      <button
        type="button"
        className="holo-kcal-pill holo-kcal-pill-btn"
        onClick={() => onOpenMetric?.('calories')}
        aria-label="Inspect daily calorie balance"
      >
        <div className="holo-kcal-top">
          <span className="holo-kcal-num">{mask(animKcalDiff.toLocaleString())}</span>
          <span
            className="holo-kcal-unit"
            style={kcalDiff < 0 ? { color: 'var(--accent-protein)' } : undefined}
          >
            {kcalDiff >= 0 ? 'kcal left' : 'kcal over'}
          </span>
        </div>
        <div className="holo-kcal-bar">
          <div
            className="holo-kcal-bar-fill"
            style={{
              width: `${kcalPct}%`,
              background: kcalDiff < 0 ? 'var(--accent-protein)' : undefined,
            }}
          />
        </div>
      </button>

      {/* PURE 3D VOLUMETRIC HUMAN HOLOGRAM STAGE */}
      <section className="hologram-stage" aria-label="Biometric hologram and daily metrics">
        {/* LEFT CLICKABLE RADIANT MICRO-GAUGES */}
        <div className="holo-col">
          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={() => onOpenMetric?.('balance')}
            aria-label="Inspect daily balance"
          >
            <div className="holo-widget-ring" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" className="ring-svg" overflow="visible">
                <circle className="ring-track" cx="18" cy="18" r="14" strokeWidth="3" />
                <circle
                  className="ring-progress glow-ring"
                  cx="18"
                  cy="18"
                  r="14"
                  strokeWidth="3"
                  stroke="var(--accent-balance)"
                  style={{ '--glow-color': 'var(--accent-balance-glow)' }}
                  strokeDasharray={balanceRing.strokeDasharray}
                  strokeDashoffset={balanceRing.strokeDashoffset}
                />
              </svg>
              <span
                className="holo-widget-ring-icon glow-icon"
                style={{
                  color: 'var(--accent-balance)',
                  '--glow-color': 'var(--accent-balance-glow)',
                }}
              >
                <SparkleIcon size={13} />
              </span>
            </div>
            <span className="holo-widget-val">{mask(`${animKcalPct}%`)}</span>
            <span className="holo-widget-label">Balance</span>
          </button>

          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={() => onOpenMetric?.('protein')}
            aria-label="Inspect protein intake"
          >
            <div className="holo-widget-ring" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" className="ring-svg" overflow="visible">
                <circle className="ring-track" cx="18" cy="18" r="14" strokeWidth="3" />
                <circle
                  className="ring-progress glow-ring"
                  cx="18"
                  cy="18"
                  r="14"
                  strokeWidth="3"
                  stroke="var(--accent-protein)"
                  style={{ '--glow-color': 'var(--accent-protein-glow)' }}
                  strokeDasharray={proteinRing.strokeDasharray}
                  strokeDashoffset={proteinRing.strokeDashoffset}
                />
              </svg>
              <span
                className="holo-widget-ring-icon glow-icon"
                style={{
                  color: 'var(--accent-protein)',
                  '--glow-color': 'var(--accent-protein-glow)',
                }}
              >
                <ProteinIcon size={13} />
              </span>
            </div>
            <span className="holo-widget-val">{mask(`${animProteinDiff}g`)}</span>
            <span className="holo-widget-label">
              {proteinDiff >= 0 ? 'Protein left' : 'Protein over'}
            </span>
          </button>

          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={onOpenWheel}
            aria-label={`${streakDays}-day streak — open reward wheel`}
          >
            <span className="holo-flame-stage" aria-hidden="true">
              <span className="holo-flame-aura" />
              <FlameSvg size={24} />
              <span className="flame-spark spark-1" />
              <span className="flame-spark spark-2" />
            </span>
            <span className="holo-widget-val">{streakDays}d</span>
            <span className="holo-widget-label">Streak</span>
          </button>
        </div>

        {/* CENTER PURE 3D PHYSIQUE HOLOGRAM + FLOOR CALORIE PROGRESS ARC */}
        <HologramFigure
          gender={profile.gender}
          currentBmi={currentBmi}
          physique={physique}
          displayedWeight={displayedWeight}
          displayedFat={displayedFat}
          kcalDiff={kcalDiff}
          kcalPct={kcalPct}
          hideNumbers={hideNumbers}
          mask={mask}
          futureWeeks={futureWeeks}
          setFutureWeeks={setFutureWeeks}
        />

        {/* RIGHT CLICKABLE RADIANT MICRO-GAUGES */}
        <div className="holo-col">
          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={() => onOpenMetric?.('eaten')}
            aria-label="Inspect calories eaten"
          >
            <div className="holo-widget-ring" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" className="ring-svg" overflow="visible">
                <circle className="ring-track" cx="18" cy="18" r="14" strokeWidth="3" />
                <circle
                  className="ring-progress glow-ring"
                  cx="18"
                  cy="18"
                  r="14"
                  strokeWidth="3"
                  stroke="var(--ring-hero)"
                  style={{ '--glow-color': 'var(--accent-balance-glow)' }}
                  strokeDasharray={eatenRing.strokeDasharray}
                  strokeDashoffset={eatenRing.strokeDashoffset}
                />
              </svg>
              <span
                className="holo-widget-ring-icon glow-icon"
                style={{
                  color: 'var(--ink-1)',
                  '--glow-color': 'var(--accent-balance-glow)',
                }}
              >
                <UtensilsIcon size={13} />
              </span>
            </div>
            <span className="holo-widget-val">{mask(animEatenKcal.toLocaleString())}</span>
            <span className="holo-widget-label">Eaten kcal</span>
          </button>

          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={() => onOpenMetric?.('carbs')}
            aria-label="Inspect carbohydrate intake"
          >
            <div className="holo-widget-ring" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" className="ring-svg" overflow="visible">
                <circle className="ring-track" cx="18" cy="18" r="14" strokeWidth="3" />
                <circle
                  className="ring-progress glow-ring"
                  cx="18"
                  cy="18"
                  r="14"
                  strokeWidth="3"
                  stroke="var(--accent-carbs)"
                  style={{ '--glow-color': 'var(--accent-carbs-glow)' }}
                  strokeDasharray={carbsRing.strokeDasharray}
                  strokeDashoffset={carbsRing.strokeDashoffset}
                />
              </svg>
              <span
                className="holo-widget-ring-icon glow-icon"
                style={{
                  color: 'var(--accent-carbs)',
                  '--glow-color': 'var(--accent-carbs-glow)',
                }}
              >
                <CarbsIcon size={13} />
              </span>
            </div>
            <span className="holo-widget-val">{mask(`${animCarbsDiff}g`)}</span>
            <span className="holo-widget-label">
              {carbsDiff >= 0 ? 'Carbs left' : 'Carbs over'}
            </span>
          </button>

          <button
            type="button"
            className="holo-widget holo-widget-btn"
            onClick={() => onOpenMetric?.('fat')}
            aria-label="Inspect fat intake"
          >
            <div className="holo-widget-ring" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" className="ring-svg" overflow="visible">
                <circle className="ring-track" cx="18" cy="18" r="14" strokeWidth="3" />
                <circle
                  className="ring-progress glow-ring"
                  cx="18"
                  cy="18"
                  r="14"
                  strokeWidth="3"
                  stroke="var(--accent-fat)"
                  style={{ '--glow-color': 'var(--accent-fat-glow)' }}
                  strokeDasharray={fatRing.strokeDasharray}
                  strokeDashoffset={fatRing.strokeDashoffset}
                />
              </svg>
              <span
                className="holo-widget-ring-icon glow-icon"
                style={{
                  color: 'var(--accent-fat)',
                  '--glow-color': 'var(--accent-fat-glow)',
                }}
              >
                <FatIcon size={13} />
              </span>
            </div>
            <span className="holo-widget-val">{mask(`${animFatDiff}g`)}</span>
            <span className="holo-widget-label">
              {fatDiff >= 0 ? 'Fat left' : 'Fat over'}
            </span>
          </button>
        </div>
      </section>

      {/* DAILY HYDRATION (WATER / TEA / COFFEE) CARD */}
      <section
        className="hydration-card"
        aria-label="Daily hydration"
        style={{
          '--drink-color': activeDrinkObj.color,
          '--drink-soft': activeDrinkObj.soft,
          '--drink-glow': activeDrinkObj.glow,
        }}
      >
        <div className="hydration-top">
          <div className="drink-switcher" role="tablist" aria-label="Select beverage">
            {DRINKS.map((drink) => {
              const DrinkIcon = drink.Icon;
              const isActive = drink.id === selectedDrink;
              return (
                <button
                  key={drink.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`drink-pill ${isActive ? 'active' : ''}`}
                  style={{
                    '--drink-color': drink.color,
                    '--drink-soft': drink.soft,
                    '--drink-glow': drink.glow,
                  }}
                  onClick={() => setSelectedDrink(drink.id)}
                >
                  <DrinkIcon size={12} className={isActive ? 'glow-icon' : ''} />
                  <span>{drink.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hydration-controls">
            <button
              type="button"
              className="hydration-btn-minus"
              onClick={() => onAdjustDrink?.(selectedDrink, -1)}
              disabled={!canDecrement}
              aria-label={`Remove ${activeDrinkObj.label}`}
              title={`Remove ${activeDrinkObj.label}`}
            >
              <MinusIcon size={13} />
            </button>
            <button
              type="button"
              className="hydration-btn-plus"
              onClick={() => onAdjustDrink?.(selectedDrink, 1)}
              disabled={!canIncrement}
              aria-label={`Add ${activeDrinkObj.addLabel}`}
            >
              <PlusIcon size={11} />
              <span>{activeDrinkObj.addLabel}</span>
            </button>
          </div>
        </div>

        <div className="hydration-bottom">
          <div className="hydration-val-row" style={{ alignItems: 'center' }}>
            <div>
              <span className="hydration-val">{mask(`${hydrationLiters} L`)}</span>
              <span className="hydration-target">/ {mask(`${targetLiters} L`)}</span>
            </div>
            <span className="hydration-breakdown">
              {mask(`${waterGlasses}`)}W · {mask(`${teaCups}`)}T · {mask(`${coffeeCups}`)}C
            </span>
            <span
              className={`caffeine-pill ${caffeineMg >= 300 ? 'high' : ''}`}
              title="Estimated daily caffeine"
            >
              {mask(`${caffeineMg} mg`)} caf
            </span>
            <span className="hydration-pct">{mask(`${hydrationPct}%`)}</span>
          </div>

          <div
            className="hydration-bar"
            role="progressbar"
            aria-label="Daily hydration progress"
            aria-valuenow={hydrationPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="hydration-bar-fill"
              style={{ width: `${hideNumbers ? 50 : hydrationPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* DEDICATED BODY PROGRESS BUTTON */}
      <button
        type="button"
        className="body-progress-cta"
        onClick={onOpenBodyProgress}
      >
        <div className="body-progress-cta-left">
          <span className="body-progress-cta-icon" aria-hidden="true">
            <BodyIcon size={18} />
          </span>
          <div className="body-progress-cta-text">
            <span className="body-progress-cta-title">Body Progress</span>
            <span className="body-progress-cta-sub">
              {mask(`${currW} kg`)} → {mask(`${targW} kg`)} · {bodyTheme.label}
            </span>
          </div>
        </div>
        <span className="body-progress-cta-right">
          <span>{mask(`${goalCompletionPct}%`)}</span>
          <ChevronRightIcon size={15} />
        </span>
      </button>
    </div>
  );
}


