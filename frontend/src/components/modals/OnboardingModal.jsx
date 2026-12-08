import { useState } from 'react';
import { ACTIVITY_OPTIONS, GOAL_OPTIONS, TRAINING_OPTIONS } from '../../data/mockData';
import { calculateNutritionMetrics } from '../../utils/nutrition';
import { buildSculptedHologram } from '../../utils/hologram';

function OnboardingFlow({ profile, onComplete, onSkip }) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(() => ({
    gender: profile.gender || 'male',
    age: profile.age || 22,
    height: profile.height || 178,
    weight: profile.weight || 78,
    targetWeight: profile.targetWeight || 73,
    trainingHistory: profile.trainingHistory || 'intermediate',
    activity: profile.activity || 1.55,
    goal: profile.goal || 'lose',
  }));

  const updateDraft = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const w = Number(draft.weight) || 78;
  const h = Number(draft.height) || 178;
  const age = Number(draft.age) || 22;
  const act = Number(draft.activity) || 1.55;
  const s = draft.gender === 'male' ? 5 : -161;
  const bmr = 10 * w + 6.25 * h - 5 * age + s;
  const tdee = bmr * act;
  const calculatedTarget = Math.round(
    draft.goal === 'lose' ? tdee - 400 : draft.goal === 'gain' ? tdee + 300 : tdee
  );

  const previewMetrics = calculateNutritionMetrics(
    { ...profile, ...draft, baseTarget: calculatedTarget },
    [],
    'current'
  );
  const previewHolo = buildSculptedHologram({
    gender: draft.gender,
    currentBmi: previewMetrics.currentBmi,
    physique: previewMetrics.physique,
  });
  const previewScale = Math.max(0.9, Math.min(1.08, previewMetrics.physique?.heightScale ?? 1));
  const previewSpread = previewMetrics.physique?.fatSpread ?? 0.45;
  const previewFatAlpha = Math.min(
    0.9,
    Math.max(0.32, (previewMetrics.physique?.fatOpacity ?? 0.45) * 1.1)
  );

  return (
    <div
      className="onboarding-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Biometric setup"
    >
      <div className="onboarding-card">
        <div className="onboarding-top">
          <div className="onboarding-dots" aria-label={`Step ${step} of 3`}>
            {[1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`onboarding-dot ${
                  step === idx ? 'active' : step > idx ? 'done' : ''
                }`}
              />
            ))}
          </div>

          <button type="button" className="onboarding-skip-btn" onClick={onSkip}>
            Skip
          </button>
        </div>

        {step === 1 && (
          <>
            <h2 className="onboarding-title">Personalize your hologram</h2>
            <p className="onboarding-sub">
              Add your baseline metrics to sculpt your biometric silhouette and calorie pace.
            </p>

            <div className="inset-list">
              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-gender">
                  Gender
                </label>
                <select
                  id="onb-gender"
                  className="ios-select"
                  value={draft.gender}
                  onChange={(e) => updateDraft('gender', e.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-age">
                  Age
                </label>
                <input
                  id="onb-age"
                  type="number"
                  min="14"
                  max="99"
                  className="ios-input"
                  value={draft.age}
                  onChange={(e) => updateDraft('age', +e.target.value)}
                />
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-height">
                  Height (cm)
                </label>
                <input
                  id="onb-height"
                  type="number"
                  min="120"
                  max="230"
                  className="ios-input"
                  value={draft.height}
                  onChange={(e) => updateDraft('height', +e.target.value)}
                />
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-weight">
                  Current Weight (kg)
                </label>
                <input
                  id="onb-weight"
                  type="number"
                  min="35"
                  max="220"
                  step="0.1"
                  className="ios-input"
                  value={draft.weight}
                  onChange={(e) => updateDraft('weight', +e.target.value)}
                />
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-target">
                  Target Weight (kg)
                </label>
                <input
                  id="onb-target"
                  type="number"
                  min="35"
                  max="220"
                  step="0.1"
                  className="ios-input"
                  value={draft.targetWeight}
                  onChange={(e) => updateDraft('targetWeight', +e.target.value)}
                />
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="onboarding-title">Lifestyle &amp; training</h2>
            <p className="onboarding-sub">
              Your training background and weekly activity fine-tune muscle tone and body-fat estimates.
            </p>

            <div className="inset-list">
              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-training">
                  Training
                </label>
                <select
                  id="onb-training"
                  className="ios-select"
                  value={draft.trainingHistory}
                  onChange={(e) => updateDraft('trainingHistory', e.target.value)}
                >
                  {TRAINING_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-activity">
                  Activity
                </label>
                <select
                  id="onb-activity"
                  className="ios-select"
                  value={draft.activity}
                  onChange={(e) => updateDraft('activity', +e.target.value)}
                >
                  {ACTIVITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ios-field-row">
                <label className="ios-field-label" htmlFor="onb-goal">
                  Primary Goal
                </label>
                <select
                  id="onb-goal"
                  className="ios-select"
                  value={draft.goal}
                  onChange={(e) => updateDraft('goal', e.target.value)}
                >
                  {GOAL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="onboarding-title">Your Biometric Hologram</h2>
            <p className="onboarding-sub">
              Personalized to your {previewMetrics.physique?.trainingLabel?.toLowerCase()} physique — ready to track.
            </p>

            <div className="onboarding-preview-stage">
              <svg
                width="108"
                height="186"
                viewBox="0 0 180 308"
                className="hologram-svg"
                role="img"
                aria-label="Personalized biometric hologram preview"
              >
                <defs>
                  <clipPath id="onbHoloClip">
                    <path d={previewHolo.figurePath} />
                  </clipPath>
                  <filter id="onbFatBlur" x="-35%" y="-35%" width="170%" height="170%">
                    <feGaussianBlur stdDeviation="4.2" />
                  </filter>
                  <linearGradient id="onbRim3D" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--holo-core)" stopOpacity="0.42" />
                    <stop offset="22%" stopColor="var(--holo-fill)" stopOpacity="0.24" />
                    <stop offset="50%" stopColor="var(--holo-fill)" stopOpacity="0.07" />
                    <stop offset="78%" stopColor="var(--holo-fill)" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="var(--holo-core)" stopOpacity="0.42" />
                  </linearGradient>
                  <radialGradient id="onbFatCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFE87C" stopOpacity="0.95" />
                    <stop offset="42%" stopColor="#FFD84D" stopOpacity="0.72" />
                    <stop offset="74%" stopColor="#FFC72C" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#FFC72C" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <g
                  transform={`translate(90 156) scale(1 ${previewScale.toFixed(3)}) translate(-90 -156)`}
                >
                  <path d={previewHolo.figurePath} fill="url(#onbRim3D)" />
                  <g clipPath="url(#onbHoloClip)">
                    <g opacity={previewFatAlpha} filter="url(#onbFatBlur)">
                      {previewHolo.isFemale ? (
                        <>
                          <ellipse
                            cx="90"
                            cy="152"
                            rx={+(10.5 + previewSpread * 9.5).toFixed(1)}
                            ry={+(11 + previewSpread * 9.5).toFixed(1)}
                            fill="url(#onbFatCore)"
                          />
                          <ellipse
                            cx={+(90 - (previewHolo.hip - 3.5)).toFixed(1)}
                            cy="167"
                            rx={+(8 + previewSpread * 8.5).toFixed(1)}
                            ry={+(14 + previewSpread * 10).toFixed(1)}
                            fill="url(#onbFatCore)"
                          />
                          <ellipse
                            cx={+(90 + (previewHolo.hip - 3.5)).toFixed(1)}
                            cy="167"
                            rx={+(8 + previewSpread * 8.5).toFixed(1)}
                            ry={+(14 + previewSpread * 10).toFixed(1)}
                            fill="url(#onbFatCore)"
                          />
                        </>
                      ) : (
                        <ellipse
                          cx="90"
                          cy="141"
                          rx={+(12 + previewSpread * 12).toFixed(1)}
                          ry={+(13 + previewSpread * 12).toFixed(1)}
                          fill="url(#onbFatCore)"
                        />
                      )}
                    </g>
                    <circle cx="90" cy="95" r="2.4" fill="var(--holo-core)" fillOpacity="0.9" />
                  </g>
                  <path
                    d={previewHolo.figurePath}
                    fill="none"
                    stroke="var(--holo-stroke)"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>

              <div className="onboarding-preview-metrics">
                <div className="bio-stat">
                  <span className="bio-stat-label">Daily Target</span>
                  <span className="bio-stat-val">
                    {calculatedTarget.toLocaleString()}
                    <span className="bio-stat-unit">kcal</span>
                  </span>
                </div>
                <div className="bio-stat">
                  <span className="bio-stat-label">Est. Body Fat</span>
                  <span className="bio-stat-val" style={{ color: 'var(--accent-fat-zone)' }}>
                    {previewMetrics.displayedFat}
                    <span className="bio-stat-unit">%</span>
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="onboarding-footer">
          {step > 1 && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setStep((sVal) => Math.max(1, sVal - 1))}
            >
              Back
            </button>
          )}
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              if (step < 3) {
                setStep((sVal) => sVal + 1);
              } else {
                onComplete(draft);
              }
            }}
          >
            {step < 3 ? 'Continue' : 'Start Tracking'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function OnboardingModal({ isOpen, profile, onComplete, onSkip }) {
  if (!isOpen) return null;
  return <OnboardingFlow profile={profile} onComplete={onComplete} onSkip={onSkip} />;
}
