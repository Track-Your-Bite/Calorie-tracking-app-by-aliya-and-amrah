import { useState } from 'react';
import { MANUAL_FOODS, MEAL_TYPES } from '../../data/mockData';
import {
  CameraIcon,
  CheckIcon,
  ChevronRightIcon,
  CloseIcon,
  PlusIcon,
  SparkleIcon,
  StarIcon,
  UtensilsIcon,
} from '../Icons';
import { useSheetSwipeDismiss } from './useSheetSwipeDismiss';

export function ScanModal({
  isOpen,
  onClose,
  isEditing = false,
  modalMode,
  setModalMode,
  scansLeft,
  isScanning,
  scanStageData = null,
  previewItem,
  setPreviewItem,
  computedPreview,
  shareToFeed,
  setShareToFeed,
  todayMeals = [],
  favorites = [],
  smartSuggestions = [],
  mask = (val) => val,
  onDeleteMeal,
  onToggleFavorite,
  onQuickAddMeal,
  onPhotoUpload,
  onDemoScan,
  onCreateCustomMeal,
  onConfirmMeal,
}) {
  const sheetSwipe = useSheetSwipeDismiss(onClose);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customDraft, setCustomDraft] = useState({
    name: '',
    mealType: 'lunch',
    grams: 200,
    protein: 24,
    carbs: 32,
    fat: 10,
    kcal: 314,
    kcalEdited: false,
    saveFavorite: true,
  });

  if (!isOpen) return null;

  const updateCustomMacro = (field, rawVal) => {
    const val = Math.max(0, Number(rawVal) || 0);
    setCustomDraft((prev) => {
      const next = { ...prev, [field]: val };
      if (!prev.kcalEdited) {
        next.kcal = Math.round(next.protein * 4 + next.carbs * 4 + next.fat * 9);
      }
      return next;
    });
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customDraft.name.trim()) return;
    onCreateCustomMeal?.(customDraft);
    setShowCustomForm(false);
    setCustomDraft({
      name: '',
      mealType: 'lunch',
      grams: 200,
      protein: 24,
      carbs: 32,
      fat: 10,
      kcal: 314,
      kcalEdited: false,
      saveFavorite: true,
    });
  };

  return (
    <div
      className="sheet-backdrop"
      style={sheetSwipe.backdropStyle}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Edit meal' : 'Add meal'}
    >
      <div
        className="sheet-panel"
        style={sheetSwipe.panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-drag-handle" onPointerDown={sheetSwipe.handlePointerDown}>
          <div className="sheet-grabber" />

          <div className="sheet-header">
            <h2 className="sheet-title">
              {isEditing
                ? 'Edit Meal'
                : previewItem
                ? 'Review Meal'
                : modalMode === 'scan'
                ? 'AI Photo Scan'
                : 'Log Manually'}
            </h2>
            <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="Close">
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        {!isEditing && (
          <div className="segmented" role="tablist" aria-label="Logging mode">
            <button
              type="button"
              role="tab"
              aria-selected={modalMode === 'scan'}
              className={`seg-btn ${modalMode === 'scan' ? 'active' : ''}`}
              onClick={() => {
                setModalMode('scan');
                setPreviewItem(null);
              }}
            >
              AI Photo Scan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modalMode === 'manual'}
              className={`seg-btn ${modalMode === 'manual' ? 'active' : ''}`}
              onClick={() => {
                setModalMode('manual');
                setPreviewItem(null);
              }}
            >
              Manual Entry
            </button>
          </div>
        )}

        {!isEditing && modalMode === 'scan' && !previewItem && (
          isScanning ? (
            scanStageData ? (
              <div className="ai-scan-stage" aria-live="polite">
                <img
                  className="ai-scan-photo"
                  src={scanStageData.imageUrl}
                  alt="Scanning meal photo"
                />
                <div className="ai-scan-brackets" aria-hidden="true">
                  <span className="scan-corner tl" />
                  <span className="scan-corner tr" />
                  <span className="scan-corner bl" />
                  <span className="scan-corner br" />
                </div>
                <div className="ai-scan-laser" aria-hidden="true" />
                <div className="ai-scan-chips">
                  {(scanStageData.detections || []).map((label, idx) => (
                    <span
                      key={label}
                      className="ai-scan-chip"
                      style={{ animationDelay: `${idx * 220}ms` }}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="scanning-state">
                <div className="scan-spinner" />
                <span className="upload-zone-title">Analyzing your plate…</span>
                <span className="upload-zone-sub">
                  Estimating portion size, calories, and macronutrients.
                </span>
              </div>
            )
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label className="upload-zone">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  style={{ display: 'none' }}
                  onChange={onPhotoUpload}
                />
                <span className="upload-zone-icon">
                  <CameraIcon size={22} />
                </span>
                <span className="upload-zone-title">Take a photo or choose from library</span>
                <span className="upload-zone-sub">
                  Calories and macros are estimated automatically from your meal photo.
                </span>
                <span className="scan-limit-pill">
                  <SparkleIcon size={12} />
                  <span>
                    {scansLeft > 0
                      ? `${scansLeft} free scan${scansLeft === 1 ? '' : 's'} left today`
                      : 'Daily scan limit reached — tap for manual'}
                  </span>
                </span>
              </label>

              <button type="button" className="demo-scan-btn" onClick={onDemoScan}>
                <SparkleIcon size={15} />
                <span>Try Demo AI Scan</span>
              </button>
            </div>
          )
        )}

        {!isEditing && modalMode === 'manual' && !previewItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {smartSuggestions.length > 0 && (
              <div className="coach-section">
                <span className="sheet-logged-title">What to Eat Next</span>
                <div className="coach-list">
                  {smartSuggestions.map((item) => (
                    <div key={`coach_${item.id || item.name}`} className="coach-card">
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

            {favorites.length > 0 && (
              <div className="coach-section">
                <span className="sheet-logged-title">Favorites</span>
                <div className="coach-list">
                  {favorites.slice(0, 4).map((fav) => (
                    <div key={`fav_${fav.name}`} className="coach-card">
                      <div className="coach-left">
                        {fav.imageUrl ? (
                          <img className="coach-thumb" src={fav.imageUrl} alt={fav.name} />
                        ) : (
                          <div
                            className="coach-thumb meal-thumb-fallback"
                            style={{ background: fav.fallbackGradient }}
                          >
                            <UtensilsIcon size={18} />
                          </div>
                        )}
                        <div className="coach-info">
                          <span className="coach-name">{fav.name}</span>
                          <span className="coach-reason">
                            {fav.grams}g · {mask(`${Math.round(fav.kcal)} kcal`)} · P{' '}
                            {mask(`${Math.round(fav.protein)}g`)}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <button
                          type="button"
                          className="meal-star-btn starred"
                          onClick={() => onToggleFavorite?.(fav)}
                          aria-label={`Remove ${fav.name} from favorites`}
                        >
                          <StarIcon filled size={13} />
                        </button>
                        <button
                          type="button"
                          className="coach-add-btn"
                          onClick={() => onQuickAddMeal?.(fav)}
                        >
                          <PlusIcon size={11} />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="custom-meal-wrap">
              <button
                type="button"
                className="demo-scan-btn custom-meal-toggle"
                onClick={() => setShowCustomForm((prev) => !prev)}
                aria-expanded={showCustomForm}
              >
                <PlusIcon size={14} />
                <span>{showCustomForm ? 'Hide Custom Meal Builder' : 'Create Custom Meal'}</span>
              </button>

              {showCustomForm && (
                <form className="custom-meal-card" onSubmit={handleCustomSubmit}>
                  <input
                    type="text"
                    className="custom-meal-input"
                    placeholder="Meal name (e.g., Homemade Smoothie)"
                    aria-label="Custom meal name"
                    required
                    value={customDraft.name}
                    onChange={(e) =>
                      setCustomDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />

                  <div className="meal-type-pills" role="tablist" aria-label="Custom meal category">
                    {MEAL_TYPES.map((mt) => (
                      <button
                        key={mt.id}
                        type="button"
                        role="tab"
                        aria-selected={customDraft.mealType === mt.id}
                        className={`meal-type-pill ${customDraft.mealType === mt.id ? 'active' : ''}`}
                        onClick={() =>
                          setCustomDraft((prev) => ({ ...prev, mealType: mt.id }))
                        }
                      >
                        {mt.label}
                      </button>
                    ))}
                  </div>

                  <div className="custom-meal-grid">
                    <label className="custom-meal-field">
                      <span>Calories</span>
                      <input
                        type="number"
                        min="0"
                        max="4000"
                        value={customDraft.kcal}
                        onChange={(e) =>
                          setCustomDraft((prev) => ({
                            ...prev,
                            kcal: Math.max(0, Number(e.target.value) || 0),
                            kcalEdited: true,
                          }))
                        }
                      />
                    </label>
                    <label className="custom-meal-field">
                      <span>Grams</span>
                      <input
                        type="number"
                        min="10"
                        max="2000"
                        value={customDraft.grams}
                        onChange={(e) =>
                          setCustomDraft((prev) => ({
                            ...prev,
                            grams: Math.max(10, Number(e.target.value) || 100),
                          }))
                        }
                      />
                    </label>
                    <label className="custom-meal-field">
                      <span>Protein (g)</span>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        step="0.5"
                        value={customDraft.protein}
                        onChange={(e) => updateCustomMacro('protein', e.target.value)}
                      />
                    </label>
                    <label className="custom-meal-field">
                      <span>Carbs (g)</span>
                      <input
                        type="number"
                        min="0"
                        max="400"
                        step="0.5"
                        value={customDraft.carbs}
                        onChange={(e) => updateCustomMacro('carbs', e.target.value)}
                      />
                    </label>
                    <label className="custom-meal-field">
                      <span>Fat (g)</span>
                      <input
                        type="number"
                        min="0"
                        max="200"
                        step="0.5"
                        value={customDraft.fat}
                        onChange={(e) => updateCustomMacro('fat', e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="share-toggle-row" style={{ padding: '10px 12px' }}>
                    <span className="setting-sub" style={{ fontWeight: 600 }}>
                      Save to Favorites for 1-tap re-log
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={customDraft.saveFavorite}
                      aria-label="Save custom meal to favorites"
                      className={`ios-switch ${customDraft.saveFavorite ? 'on' : ''}`}
                      onClick={() =>
                        setCustomDraft((prev) => ({ ...prev, saveFavorite: !prev.saveFavorite }))
                      }
                    >
                      <span className="ios-switch-thumb" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={!customDraft.name.trim()}
                  >
                    Add Custom Meal · {customDraft.kcal} kcal
                  </button>
                </form>
              )}
            </div>

            <div className="manual-food-list">
              {MANUAL_FOODS.map((food) => (
                <button
                  key={food.id}
                  type="button"
                  className="manual-food-row"
                  onClick={() =>
                    setPreviewItem({
                      name: food.name,
                      source: 'manual',
                      mealType: food.mealType || 'lunch',
                      imageUrl: food.imageUrl,
                      fallbackGradient: food.fallbackGradient,
                      base100: food.base100,
                      grams: 200,
                      extraOil: false,
                      extraSauce: false,
                    })
                  }
                >
                  <div className="manual-food-left">
                    <div
                      className="manual-food-thumb"
                      style={{ background: food.fallbackGradient }}
                    >
                      {food.imageUrl ? (
                        <img src={food.imageUrl} alt={food.name} />
                      ) : (
                        <div className="meal-thumb-fallback">
                          <UtensilsIcon size={18} />
                        </div>
                      )}
                    </div>
                    <div className="meal-photo-body" style={{ gap: '2px' }}>
                      <span className="meal-name">{food.name}</span>
                      <span className="setting-sub">
                        {food.category} · 100g · {food.base100.kcal} kcal · P {food.base100.protein}g
                      </span>
                    </div>
                  </div>
                  <ChevronRightIcon size={15} />
                </button>
              ))}
            </div>
          </div>
        )}

        {!isEditing && !previewItem && (
          <div className="sheet-logged-section">
            <div className="sheet-logged-head">
              <span className="sheet-logged-title">Logged Meals</span>
              <span className="sheet-logged-count">
                {todayMeals.length} {todayMeals.length === 1 ? 'meal' : 'meals'}
              </span>
            </div>

            {todayMeals.length === 0 ? (
              <div className="sheet-logged-empty">
                No meals logged for this day yet.
              </div>
            ) : (
              <div className="sheet-logged-list">
                {todayMeals.map((m) => (
                  <div key={m.id} className="sheet-logged-row">
                    <div className="sheet-logged-left">
                      <div
                        className="sheet-logged-thumb"
                        style={{
                          background:
                            m.fallbackGradient ||
                            'linear-gradient(135deg, #1d3147 0%, #101b29 100%)',
                        }}
                      >
                        {m.imageUrl ? (
                          <img src={m.imageUrl} alt={m.name} />
                        ) : (
                          <div className="meal-thumb-fallback">
                            <UtensilsIcon size={16} />
                          </div>
                        )}
                      </div>
                      <div className="sheet-logged-info">
                        <span className="sheet-logged-name">{m.name}</span>
                        <span className="sheet-logged-meta">
                          {mask(`${Math.round(m.kcal)} kcal`)}
                          {m.time ? ` · ${m.time}` : ''} · P {mask(`${Math.round(m.protein)}g`)} · C{' '}
                          {mask(`${Math.round(m.carbs)}g`)} · F {mask(`${Math.round(m.fat)}g`)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="meal-del-btn"
                      onClick={() => onDeleteMeal?.(m.id)}
                      title="Delete meal"
                      aria-label={`Delete ${m.name}`}
                    >
                      <CloseIcon size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {previewItem && computedPreview && (
          <div className="preview-card">
            {previewItem.imageUrl && (
              <img
                className="preview-photo"
                src={previewItem.imageUrl}
                alt={previewItem.name}
              />
            )}

            <div className="preview-header">
              <input
                type="text"
                className="preview-name"
                value={previewItem.name}
                onChange={(e) => setPreviewItem({ ...previewItem, name: e.target.value })}
                aria-label="Meal name"
                placeholder="Meal name"
                style={{
                  background: 'transparent',
                  border: 0,
                  width: '100%',
                  minWidth: 0,
                  padding: 0,
                }}
              />
              <span className="preview-kcal">{computedPreview.kcal} kcal</span>
            </div>

            <div className="preview-macros">
              <div className="preview-macro-box">
                <span className="preview-macro-val" style={{ color: 'var(--accent-protein)' }}>
                  {computedPreview.protein}g
                </span>
                <span className="preview-macro-label">Protein</span>
              </div>
              <div className="preview-macro-box">
                <span className="preview-macro-val" style={{ color: 'var(--accent-carbs)' }}>
                  {computedPreview.carbs}g
                </span>
                <span className="preview-macro-label">Carbs</span>
              </div>
              <div className="preview-macro-box">
                <span className="preview-macro-val" style={{ color: 'var(--accent-fat)' }}>
                  {computedPreview.fat}g
                </span>
                <span className="preview-macro-label">Fat</span>
              </div>
            </div>

            <div className="meal-type-pills" role="tablist" aria-label="Meal category">
              {MEAL_TYPES.map((mt) => {
                const isSelected = (previewItem.mealType || 'lunch') === mt.id;
                return (
                  <button
                    key={mt.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`meal-type-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => setPreviewItem({ ...previewItem, mealType: mt.id })}
                  >
                    {mt.label}
                  </button>
                );
              })}
            </div>

            <div className="portion-control">
              <div className="portion-header">
                <span>Portion weight</span>
                <strong>{previewItem.grams} g</strong>
              </div>
              <input
                type="range"
                min="50"
                max="600"
                step="10"
                value={previewItem.grams}
                onChange={(e) => setPreviewItem({ ...previewItem, grams: +e.target.value })}
                className="portion-slider"
                aria-label="Portion weight in grams"
              />
            </div>

            <div className="addon-chips">
              <button
                type="button"
                className={`addon-chip ${previewItem.extraOil ? 'active' : ''}`}
                onClick={() =>
                  setPreviewItem({ ...previewItem, extraOil: !previewItem.extraOil })
                }
              >
                {previewItem.extraOil && <CheckIcon size={12} />}
                <span>+1 tsp oil (+45 kcal)</span>
              </button>
              <button
                type="button"
                className={`addon-chip ${previewItem.extraSauce ? 'active' : ''}`}
                onClick={() =>
                  setPreviewItem({ ...previewItem, extraSauce: !previewItem.extraSauce })
                }
              >
                {previewItem.extraSauce && <CheckIcon size={12} />}
                <span>Sauce / Fried (+70 kcal)</span>
              </button>
            </div>

            {!isEditing && (
              <div className="share-toggle-row">
                <div className="setting-row-text">
                  <span className="setting-title">Share to Community Feed</span>
                  <span className="setting-sub">Post this meal with your macros</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={shareToFeed}
                  aria-label="Share to Community Feed"
                  className={`ios-switch ${shareToFeed ? 'on' : ''}`}
                  onClick={() => setShareToFeed(!shareToFeed)}
                >
                  <span className="ios-switch-thumb" />
                </button>
              </div>
            )}

            <div className="preview-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={isEditing ? onClose : () => setPreviewItem(null)}
              >
                {isEditing ? 'Cancel' : 'Back'}
              </button>
              <button type="button" className="btn-primary" onClick={onConfirmMeal}>
                {isEditing ? 'Save Changes' : 'Add to Today'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
