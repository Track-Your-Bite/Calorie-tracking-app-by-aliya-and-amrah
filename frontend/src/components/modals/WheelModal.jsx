import { WEEK_DAYS, WHEEL_PRIZES } from '../../data/mockData';
import { CloseIcon, FlameSvg } from '../Icons';
import { useSheetSwipeDismiss } from './useSheetSwipeDismiss';

const WHEEL_GRADIENT = `conic-gradient(from 0deg, ${WHEEL_PRIZES.map((prize, idx) => {
  const step = 360 / WHEEL_PRIZES.length;
  const start = idx * step;
  const end = (idx + 1) * step;
  return `${prize.color} ${start}deg ${end}deg`;
}).join(', ')})`;

export function WheelModal({
  isOpen,
  onClose,
  streakDays,
  isWheelUnlocked,
  wheelRotation,
  isSpinningWheel,
  lastWonPrize,
  onSpinWheel,
}) {
  const sheetSwipe = useSheetSwipeDismiss(onClose);
  if (!isOpen) return null;

  const activeCount =
    streakDays <= 0 ? 0 : streakDays % 7 === 0 ? 7 : streakDays % 7;

  return (
    <div
      className="sheet-backdrop"
      style={sheetSwipe.backdropStyle}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="7-Day Reward Wheel"
    >
      <div
        className="sheet-panel"
        style={sheetSwipe.panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-drag-handle" onPointerDown={sheetSwipe.handlePointerDown}>
          <div className="sheet-grabber" />

          <div className="sheet-header">
            <h2 className="sheet-title">Streak Rewards</h2>
            <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="Close">
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <p className="screen-subtitle">
          Log meals for 7 consecutive days to unlock a spin and earn perks.
        </p>

        <div className="streak-dots-row" aria-label={`${activeCount} of 7 days completed`}>
          {WEEK_DAYS.map((day, idx) => {
            const isFilled = idx < activeCount;
            return (
              <div key={day} className={`streak-dot ${isFilled ? 'filled' : ''}`}>
                {day}
              </div>
            );
          })}
        </div>

        <div className="wheel-stage">
          <div className="wheel-pointer" aria-hidden="true" />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              className="wheel-disc"
              style={{
                background: WHEEL_GRADIENT,
                transform: `rotate(${wheelRotation}deg)`,
              }}
            />
            <div className="wheel-hub" aria-hidden="true">
              <FlameSvg size={22} />
            </div>
          </div>
        </div>

        <div className="wheel-legend">
          {WHEEL_PRIZES.map((prize) => (
            <div key={prize.label} className="wheel-legend-item">
              <span className="wheel-legend-dot" style={{ background: prize.color }} />
              <span>{prize.label}</span>
            </div>
          ))}
        </div>

        {lastWonPrize && (
          <div className="wheel-prize-banner">Unlocked: {lastWonPrize}</div>
        )}

        <button
          type="button"
          className="btn-primary"
          onClick={onSpinWheel}
          disabled={isSpinningWheel}
        >
          {isSpinningWheel
            ? 'Spinning…'
            : isWheelUnlocked
            ? 'Spin & Claim Reward'
            : `Preview Spin (${streakDays}/7 days)`}
        </button>
      </div>
    </div>
  );
}
