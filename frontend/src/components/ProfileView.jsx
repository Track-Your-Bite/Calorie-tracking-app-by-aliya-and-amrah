import { ACTIVITY_OPTIONS, GOAL_OPTIONS, TRAINING_OPTIONS } from '../data/mockData';
import { CheckIcon, ChevronRightIcon, SparkleIcon, UserIcon } from './Icons';

const GOAL_SUMMARY_LABELS = {
  lose: 'Weight Loss',
  maintain: 'Maintenance',
  gain: 'Muscle Gain',
};

const HYDRATION_GOAL_PRESETS = [2000, 2500, 3000, 3500];

export function ProfileView({
  profile,
  setProfile,
  currentBmi,
  mask,
  onSubmit,
  onOpenOnboarding,
}) {
  const goalLabel = GOAL_SUMMARY_LABELS[profile.goal] || 'Daily Balance';
  const formattedTarget = Number(profile.baseTarget || 0).toLocaleString();
  const waterGoalMl = Number(profile.waterTargetMl) || 2500;

  const updateNumberField = (field) => (event) => {
    const raw = event.target.value;
    setProfile((prev) => ({
      ...prev,
      [field]: raw === '' ? '' : Number(raw),
    }));
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <span className="screen-eyebrow">Biometrics</span>
        <h1 className="screen-title-serif">Profile</h1>
      </div>

      <section className="card profile-summary-card">
        <div className="profile-identity">
          <div className="profile-avatar-lg" aria-hidden="true">
            <UserIcon size={24} />
          </div>
          <div className="setting-row-text">
            <span className="section-title">{profile.name || 'Member'}</span>
            <span className="setting-sub">Personal Profile · {goalLabel}</span>
          </div>
        </div>
      </section>

      <div className="profile-metrics-row">
        <div className="profile-metric">
          <span className="profile-metric-val">{mask(formattedTarget)}</span>
          <span className="profile-metric-label">Daily Target (kcal)</span>
        </div>
        <div className="profile-metric">
          <span className="profile-metric-val">{mask(currentBmi)}</span>
          <span className="profile-metric-label">Current BMI</span>
        </div>
      </div>

      {onOpenOnboarding && (
        <button
          type="button"
          className="onboarding-replay-btn"
          onClick={onOpenOnboarding}
        >
          <span className="body-progress-cta-left">
            <span className="body-progress-cta-icon" aria-hidden="true">
              <SparkleIcon size={17} />
            </span>
            <span className="setting-row-text">
              <span className="setting-title">Guided Biometric Setup</span>
              <span className="setting-sub">
                Replay the 3-step hologram &amp; calorie calibration
              </span>
            </span>
          </span>
          <span className="setting-action-trailing" aria-hidden="true">
            <ChevronRightIcon size={15} />
          </span>
        </button>
      )}

      <form onSubmit={onSubmit} className="ios-form-stack">
        <div className="settings-group">
          <span className="settings-group-label">Identity &amp; Body Metrics</span>
          <div className="inset-list">
            <label className="ios-field-row">
              <span className="ios-field-label">Display Name</span>
              <input
                className="ios-input ios-input-text"
                type="text"
                maxLength={28}
                placeholder="Your name"
                value={profile.name}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </label>

            <div className="ios-field-row">
              <span className="ios-field-label">Gender</span>
              <div className="ios-seg-control" role="tablist" aria-label="Gender">
                {[
                  { id: 'male', label: 'Male' },
                  { id: 'female', label: 'Female' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={profile.gender === g.id}
                    className={`ios-seg-btn ${profile.gender === g.id ? 'active' : ''}`}
                    onClick={() =>
                      setProfile((prev) => ({ ...prev, gender: g.id }))
                    }
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="ios-field-row">
              <span className="ios-field-label">Age</span>
              <input
                className="ios-input"
                type="number"
                min="12"
                max="100"
                required
                value={profile.age}
                onChange={updateNumberField('age')}
              />
            </label>

            <label className="ios-field-row">
              <span className="ios-field-label">Height (cm)</span>
              <input
                className="ios-input"
                type="number"
                min="120"
                max="230"
                required
                value={profile.height}
                onChange={updateNumberField('height')}
              />
            </label>

            <label className="ios-field-row">
              <span className="ios-field-label">Start Weight (kg)</span>
              <input
                className="ios-input"
                type="number"
                step="0.1"
                min="30"
                max="250"
                required
                value={profile.startWeight}
                onChange={updateNumberField('startWeight')}
              />
            </label>

            <label className="ios-field-row">
              <span className="ios-field-label">Current Weight (kg)</span>
              <input
                className="ios-input"
                type="number"
                step="0.1"
                min="30"
                max="250"
                required
                value={profile.weight}
                onChange={updateNumberField('weight')}
              />
            </label>

            <label className="ios-field-row">
              <span className="ios-field-label">Target Weight (kg)</span>
              <input
                className="ios-input"
                type="number"
                step="0.1"
                min="30"
                max="250"
                required
                value={profile.targetWeight}
                onChange={updateNumberField('targetWeight')}
              />
            </label>
          </div>
        </div>

        <div className="settings-group">
          <div className="section-head">
            <span className="settings-group-label" style={{ paddingLeft: 0 }}>
              Daily Hydration Goal
            </span>
            <span className="setting-sub" style={{ fontWeight: 600 }}>
              {mask(`${(waterGoalMl / 1000).toFixed(1)} L`)} / day
            </span>
          </div>
          <div className="water-goal-chips" role="tablist" aria-label="Daily hydration goal">
            {HYDRATION_GOAL_PRESETS.map((ml) => {
              const isSelected = waterGoalMl === ml;
              return (
                <button
                  key={ml}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`water-goal-chip ${isSelected ? 'active' : ''}`}
                  onClick={() =>
                    setProfile((prev) => ({ ...prev, waterTargetMl: ml }))
                  }
                >
                  {(ml / 1000).toFixed(1)} L
                </button>
              );
            })}
          </div>
        </div>

        <div className="settings-group">
          <span className="settings-group-label">Training Background</span>
          <div className="ios-choice-grid" role="tablist" aria-label="Training background">
            {TRAINING_OPTIONS.map((opt) => {
              const isSelected = (profile.trainingHistory || 'intermediate') === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ios-choice-pill ${isSelected ? 'active' : ''}`}
                  onClick={() =>
                    setProfile((prev) => ({ ...prev, trainingHistory: opt.value }))
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="settings-group">
          <span className="settings-group-label">Activity Level</span>
          <div className="inset-list" role="radiogroup" aria-label="Activity level">
            {ACTIVITY_OPTIONS.map((opt) => {
              const isSelected = Number(profile.activity) === Number(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`inset-row inset-row-interactive ios-choice-row ${
                    isSelected ? 'active' : ''
                  }`}
                  onClick={() =>
                    setProfile((prev) => ({ ...prev, activity: Number(opt.value) }))
                  }
                >
                  <span className="setting-title">{opt.label}</span>
                  <span className={`ios-radio-check ${isSelected ? 'checked' : ''}`}>
                    {isSelected && <CheckIcon size={12} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="settings-group">
          <span className="settings-group-label">Primary Goal</span>
          <div className="inset-list" role="radiogroup" aria-label="Primary goal">
            {GOAL_OPTIONS.map((opt) => {
              const isSelected = profile.goal === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`inset-row inset-row-interactive ios-choice-row ${
                    isSelected ? 'active' : ''
                  }`}
                  onClick={() =>
                    setProfile((prev) => ({ ...prev, goal: opt.value }))
                  }
                >
                  <span className="setting-title">{opt.label}</span>
                  <span className={`ios-radio-check ${isSelected ? 'checked' : ''}`}>
                    {isSelected && <CheckIcon size={12} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Update Target
        </button>
      </form>
    </div>
  );
}
