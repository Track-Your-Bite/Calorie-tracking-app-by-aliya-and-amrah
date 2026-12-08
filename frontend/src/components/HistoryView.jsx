import { useState } from 'react';
import {
  CameraIcon,
  CloseIcon,
  EditIcon,
  FlameIcon,
  PlayIcon,
  PlusIcon,
  RepeatIcon,
  SearchIcon,
  StarIcon,
  UtensilsIcon,
} from './Icons';

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snack', label: 'Snack' },
  { id: 'ai', label: 'AI Scan' },
  { id: 'favorites', label: 'Favorites' },
];

function formatDateHeading(dateKey, todayStr) {
  if (dateKey === todayStr) return 'Today';
  const parts = String(dateKey).split('-');
  if (parts.length === 3) {
    const year = parts[0];
    const monthIdx = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
      return `${SHORT_MONTHS[monthIdx]} ${day}, ${year}`;
    }
  }
  return dateKey;
}

export function HistoryView({
  meals,
  todayStr,
  favorites = [],
  mask,
  onDeleteMeal,
  onEditMeal,
  onToggleFavorite,
  onQuickAddMeal,
  onOpenReplay,
  onOpenManual,
  onOpenScan,
}) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const favoriteNames = new Set(
    favorites.map((item) => String(item.name || '').toLowerCase())
  );

  const trimmedQuery = query.trim().toLowerCase();
  const filteredMeals = meals.filter((m) => {
    const mealKey = String(m.name || '').toLowerCase();
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'ai'
        ? m.source === 'ai'
        : filter === 'favorites'
        ? favoriteNames.has(mealKey)
        : (m.mealType || 'lunch') === filter;

    if (!matchesFilter) return false;
    if (!trimmedQuery) return true;
    const haystack = `${m.name || ''} ${m.source || ''} ${m.mealType || ''} ${m.date || ''}`.toLowerCase();
    return haystack.includes(trimmedQuery);
  });

  const totalKcal = filteredMeals.reduce((sum, m) => sum + (Number(m.kcal) || 0), 0);
  const totalProtein = filteredMeals.reduce((sum, m) => sum + (Number(m.protein) || 0), 0);

  const groupedByDate = filteredMeals.reduce((acc, meal) => {
    const key = meal.date || 'Other';
    if (!acc[key]) acc[key] = [];
    acc[key].push(meal);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => (a < b ? 1 : -1));

  return (
    <div className="screen">
      <div className="screen-header-row">
        <div className="screen-header">
          <span className="screen-eyebrow">Meal Archive</span>
          <h1 className="screen-title-serif">History</h1>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <button type="button" className="btn-pill-sm" onClick={onOpenReplay}>
            <PlayIcon size={11} />
            <span>Replay</span>
          </button>
          <button type="button" className="btn-pill-sm" onClick={onOpenManual}>
            <PlusIcon size={13} />
            <span>Log</span>
          </button>
        </div>
      </div>

      {/* FROSTED SEARCH BAR */}
      <div className="history-search-wrap">
        <SearchIcon size={15} />
        <input
          type="search"
          className="history-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search meals or categories..."
          aria-label="Search meals"
        />
        {query && (
          <button
            type="button"
            className="history-search-clear"
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <CloseIcon size={12} />
          </button>
        )}
      </div>

      {/* GLASS FILTER PILLS */}
      <div className="filter-strip" role="tablist" aria-label="Filter meals by category">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`filter-pill ${filter === item.id ? 'active' : ''}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 3-STAT GLASS STRIP */}
      <section className="stats-strip" aria-label="Archive summary">
        <div className="stat-cell">
          <span className="stat-cell-val">{filteredMeals.length}</span>
          <span className="stat-cell-label">Meals</span>
        </div>
        <div className="stat-cell">
          <span className="stat-cell-val">{mask(Math.round(totalKcal).toLocaleString())}</span>
          <span className="stat-cell-label">Total kcal</span>
        </div>
        <div className="stat-cell">
          <span className="stat-cell-val">{mask(`${Math.round(totalProtein)}g`)}</span>
          <span className="stat-cell-label">Protein</span>
        </div>
      </section>

      {/* DATE-GROUPED PHOTO MEAL CARDS */}
      {sortedDates.length === 0 ? (
        <div className="inset-list">
          <div className="empty-state">
            <p className="empty-state-title">
              {trimmedQuery ? 'No matching meals' : 'No meals logged'}
            </p>
            <p className="empty-state-sub">
              {trimmedQuery
                ? `No logged entries matched "${query.trim()}". Try another search term.`
                : filter === 'all'
                ? 'Meals you scan or log manually will be organized here by date.'
                : filter === 'favorites'
                ? 'Star any meal card to save it to your quick-access Favorites.'
                : `No ${filter === 'ai' ? 'AI scanned' : filter} meals found yet.`}
            </p>
            <div className="empty-state-actions">
              {trimmedQuery ? (
                <button
                  type="button"
                  className="btn-pill-sm"
                  onClick={() => setQuery('')}
                >
                  Clear Search
                </button>
              ) : (
                <>
                  <button type="button" className="btn-pill-sm" onClick={onOpenScan}>
                    <CameraIcon size={13} />
                    <span>AI Scan</span>
                  </button>
                  <button type="button" className="btn-pill-sm" onClick={onOpenManual}>
                    <PlusIcon size={13} />
                    <span>Log Manually</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        sortedDates.map((dateKey) => {
          const dayItems = groupedByDate[dateKey];
          const dayKcal = dayItems.reduce((sum, item) => sum + (Number(item.kcal) || 0), 0);

          return (
            <section key={dateKey} className="date-group">
              <div className="date-group-header">
                <h2 className="date-group-title">{formatDateHeading(dateKey, todayStr)}</h2>
                <span className="date-group-kcal">
                  {mask(`${Math.round(dayKcal).toLocaleString()} kcal`)}
                </span>
              </div>

              <div className="meal-photo-list">
                {dayItems.map((m) => {
                  const isStarred = favoriteNames.has(String(m.name || '').toLowerCase());
                  return (
                    <article key={m.id} className="meal-photo-card">
                      <div
                        className="meal-thumb-wrap"
                        style={{
                          background:
                            m.fallbackGradient ||
                            'linear-gradient(135deg, #1d3147 0%, #101b29 100%)',
                        }}
                      >
                        {m.imageUrl ? (
                          <img className="meal-thumb-img" src={m.imageUrl} alt={m.name} />
                        ) : (
                          <div className="meal-thumb-fallback">
                            <UtensilsIcon size={22} />
                          </div>
                        )}
                      </div>

                      <div className="meal-photo-body">
                        <div className="meal-photo-top">
                          <h3 className="meal-name">{m.name}</h3>
                          <div className="meal-photo-trailing">
                            <button
                              type="button"
                              className={`meal-star-btn ${isStarred ? 'starred' : ''}`}
                              onClick={() => onToggleFavorite?.(m)}
                              title={isStarred ? 'Remove from Favorites' : 'Save to Favorites'}
                              aria-label={
                                isStarred
                                  ? `Remove ${m.name} from favorites`
                                  : `Save ${m.name} to favorites`
                              }
                            >
                              <StarIcon filled={isStarred} size={13} />
                            </button>
                            <button
                              type="button"
                              className="meal-relog-btn"
                              onClick={() => onQuickAddMeal?.(m)}
                              title="Log again today"
                              aria-label={`Log ${m.name} again`}
                            >
                              <RepeatIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className="meal-edit-btn"
                              onClick={() => onEditMeal?.(m)}
                              title="Edit meal"
                              aria-label={`Edit ${m.name}`}
                            >
                              <EditIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className="meal-del-btn"
                              onClick={() => onDeleteMeal(m.id)}
                              title="Delete meal"
                              aria-label={`Delete ${m.name}`}
                            >
                              <CloseIcon size={13} />
                            </button>
                          </div>
                        </div>

                        <div className="meal-kcal-line">
                          <FlameIcon size={13} className="meal-kcal-flame" />
                          <span>{mask(Math.round(m.kcal))}</span>
                          <span className="meal-kcal-unit">kcal</span>
                          {m.mealType && <span className="meal-type-badge">{m.mealType}</span>}
                          <span className={`tag ${m.source === 'ai' ? 'tag-ai' : 'tag-manual'}`}>
                            {m.source === 'ai' ? 'AI' : `${m.grams}g`}
                          </span>
                          {m.time && <span className="meal-time-pill">{m.time}</span>}
                        </div>

                        <div className="meal-macro-chips">
                          <span className="meal-macro-chip">
                            <span
                              className="macro-dot"
                              style={{ background: 'var(--accent-protein)' }}
                            />
                            {mask(`${Math.round(m.protein)}g`)} P
                          </span>
                          <span className="meal-macro-chip">
                            <span
                              className="macro-dot"
                              style={{ background: 'var(--accent-carbs)' }}
                            />
                            {mask(`${Math.round(m.carbs)}g`)} C
                          </span>
                          <span className="meal-macro-chip">
                            <span
                              className="macro-dot"
                              style={{ background: 'var(--accent-fat)' }}
                            />
                            {mask(`${Math.round(m.fat)}g`)} F
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
