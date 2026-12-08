import { computeRingMetrics } from '../../utils/nutrition';
import { CloseIcon, PlusIcon, UtensilsIcon } from '../Icons';
import { useSheetSwipeDismiss } from './useSheetSwipeDismiss';

export function MetricDetailModal({
  metricKey,
  onClose,
  metrics,
  todayMeals = [],
  smartSuggestions = [],
  mask = (val) => val,
  hideNumbers = false,
  onQuickAddMeal,
  onLogMeal,
}) {
  const sheetSwipe = useSheetSwipeDismiss(onClose);
  if (!metricKey) return null;

  const {
    effectiveTarget,
    totals,
    kcalDiff,
    proteinTarget,
    carbsTarget,
    fatTarget,
  } = metrics;

  const eatenKcal = Math.round(totals.kcal);
  const proteinVal = Math.round(totals.protein);
  const carbsVal = Math.round(totals.carbs);
  const fatVal = Math.round(totals.fat);

  const configs = {
    calories: {
      title: 'Daily Calories',
      color: 'var(--accent-water)',
      glow: 'var(--accent-water-glow)',
      current: eatenKcal,
      target: effectiveTarget,
      remaining: kcalDiff,
      unit: 'kcal',
      field: 'kcal',
      insight:
        kcalDiff >= 0
          ? `You have ${mask(`${kcalDiff.toLocaleString()} kcal`)} remaining to stay aligned with your daily energy goal.`
          : `You are ${mask(`${Math.abs(kcalDiff).toLocaleString()} kcal`)} above target today — keep your next meal light and protein-forward.`,
    },
    balance: {
      title: 'Daily Balance',
      color: 'var(--accent-balance)',
      glow: 'var(--accent-balance-glow)',
      current: eatenKcal,
      target: effectiveTarget,
      remaining: kcalDiff,
      unit: 'kcal',
      field: 'kcal',
      insight:
        todayMeals.length === 0
          ? 'Log your first meal to start building today’s energy balance.'
          : kcalDiff >= 0
          ? 'Your calorie pacing is steady and sustainable for your current goal.'
          : 'Energy intake is slightly elevated — hydrating well and balancing tomorrow keeps your weekly average right on track.',
    },
    eaten: {
      title: 'Energy Consumed',
      color: 'var(--ring-hero)',
      glow: 'var(--accent-balance-glow)',
      current: eatenKcal,
      target: effectiveTarget,
      remaining: kcalDiff,
      unit: 'kcal',
      field: 'kcal',
      insight: `Logged across ${todayMeals.length} ${todayMeals.length === 1 ? 'meal' : 'meals'} for this day.`,
    },
    protein: {
      title: 'Protein',
      color: 'var(--accent-protein)',
      glow: 'var(--accent-protein-glow)',
      current: proteinVal,
      target: proteinTarget,
      remaining: proteinTarget - proteinVal,
      unit: 'g',
      field: 'protein',
      insight:
        proteinTarget - proteinVal > 0
          ? `Aim for lean sources like chicken, salmon, eggs, or cottage cheese to close your remaining ${mask(`${proteinTarget - proteinVal}g`)} protein target.`
          : 'Daily protein goal reached — great support for muscle recovery and satiety.',
    },
    carbs: {
      title: 'Carbohydrates',
      color: 'var(--accent-carbs)',
      glow: 'var(--accent-carbs-glow)',
      current: carbsVal,
      target: carbsTarget,
      remaining: carbsTarget - carbsVal,
      unit: 'g',
      field: 'carbs',
      insight:
        carbsTarget - carbsVal >= 0
          ? 'Quality complex carbs like oats, buckwheat, fruit, and rice provide steady energy without crashes.'
          : 'Carb target is topped up for today — prioritize fiber-rich greens and lean protein next.',
    },
    fat: {
      title: 'Healthy Fats',
      color: 'var(--accent-fat)',
      glow: 'var(--accent-fat-glow)',
      current: fatVal,
      target: fatTarget,
      remaining: fatTarget - fatVal,
      unit: 'g',
      field: 'fat',
      insight:
        fatTarget - fatVal >= 0
          ? 'Avocado, salmon, olive oil, and nuts support hormone health and vitamin absorption.'
          : 'Daily fat budget is complete — go lighter on oils and sauces for the rest of the day.',
    },
  };

  const cfg = configs[metricKey] || configs.calories;
  const ring = computeRingMetrics(40, cfg.current, cfg.target);

  const contributors = [...todayMeals]
    .sort((a, b) => (Number(b[cfg.field]) || 0) - (Number(a[cfg.field]) || 0))
    .slice(0, 3);

  return (
    <div
      className="sheet-backdrop"
      style={sheetSwipe.backdropStyle}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${cfg.title} details`}
    >
      <div
        className="sheet-panel"
        style={sheetSwipe.panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-drag-handle" onPointerDown={sheetSwipe.handlePointerDown}>
          <div className="sheet-grabber" />

          <div className="sheet-header">
            <h2 className="sheet-title">{cfg.title}</h2>
            <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="Close">
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div className="metric-hero-row">
          <div className="metric-ring-lg" aria-hidden="true">
            <svg width="96" height="96" viewBox="0 0 96 96" className="ring-svg" overflow="visible">
              <circle className="ring-track" cx="48" cy="48" r="40" strokeWidth="6.5" />
              <circle
                className="ring-progress glow-ring"
                cx="48"
                cy="48"
                r="40"
                strokeWidth="6.5"
                stroke={cfg.color}
                style={{ '--glow-color': cfg.glow }}
                strokeDasharray={ring.strokeDasharray}
                strokeDashoffset={ring.strokeDashoffset}
              />
            </svg>
            <div className="metric-ring-center">
              <span className="metric-ring-pct">{hideNumbers ? '••' : `${ring.pct}%`}</span>
            </div>
          </div>

          <div className="metric-hero-summary">
            <span className="metric-hero-main">
              {mask(`${Math.abs(cfg.remaining).toLocaleString()} ${cfg.unit}`)}
            </span>
            <span className="metric-hero-sub">
              {cfg.remaining >= 0 ? 'remaining today' : 'above daily target'}
            </span>
          </div>
        </div>

        <div className="metric-stats-trio">
          <div className="metric-stat-tile">
            <span className="metric-stat-val">
              {mask(`${cfg.current.toLocaleString()} ${cfg.unit}`)}
            </span>
            <span className="metric-stat-label">Consumed</span>
          </div>
          <div className="metric-stat-tile">
            <span className="metric-stat-val">
              {mask(`${cfg.target.toLocaleString()} ${cfg.unit}`)}
            </span>
            <span className="metric-stat-label">Target</span>
          </div>
          <div className="metric-stat-tile">
            <span className="metric-stat-val">
              {mask(`${Math.abs(cfg.remaining).toLocaleString()} ${cfg.unit}`)}
            </span>
            <span className="metric-stat-label">{cfg.remaining >= 0 ? 'Left' : 'Over'}</span>
          </div>
        </div>

        <div className="metric-insight-box">{cfg.insight}</div>

        {contributors.length > 0 && (
          <div className="section-block" style={{ gap: '8px' }}>
            <span className="sheet-logged-title">Top Contributors</span>
            <div className="metric-contrib-list">
              {contributors.map((meal) => (
                <div key={meal.id} className="metric-contrib-row">
                  <span className="meal-name">{meal.name}</span>
                  <strong style={{ color: cfg.color, flexShrink: 0 }}>
                    {mask(`${Math.round(Number(meal[cfg.field]) || 0)} ${cfg.unit}`)}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {smartSuggestions.length > 0 && (
          <div className="coach-section">
            <span className="sheet-logged-title">What to Eat Next</span>
            <div className="coach-list">
              {smartSuggestions.slice(0, 2).map((item) => (
                <div key={`metric_coach_${item.id || item.name}`} className="coach-card">
                  <div className="coach-left">
                    {item.imageUrl ? (
                      <img className="coach-thumb" src={item.imageUrl} alt={item.name} />
                    ) : (
                      <div
                        className="coach-thumb meal-thumb-fallback"
                        style={{ background: item.fallbackGradient }}
                      >
                        <UtensilsIcon size={18} />
                      </div>
                    )}
                    <div className="coach-info">
                      <span className="coach-name">{item.name}</span>
                      <span className="coach-reason">
                        {mask(`${item.kcal} kcal`)} · {item.reason}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="coach-add-btn"
                    onClick={() => onQuickAddMeal?.(item)}
                  >
                    <PlusIcon size={11} />
                    <span>Add</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button type="button" className="btn-primary" onClick={onLogMeal}>
          Log a Meal
        </button>
      </div>
    </div>
  );
}
