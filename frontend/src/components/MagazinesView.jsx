import { useState } from 'react';
import { MAGAZINE_ARTICLES, MAGAZINE_CATEGORIES } from '../data/mockData';
import { BookmarkIcon, ChevronRightIcon } from './Icons';

export function MagazinesView({
  category,
  setCategory,
  savedArticleIds = [],
  onToggleSaveArticle,
  onOpenArticle,
}) {
  const [brokenImages, setBrokenImages] = useState({});

  const filterCats = ['All', 'Saved', ...MAGAZINE_CATEGORIES.filter((c) => c !== 'All')];

  const filtered =
    category === 'Saved'
      ? MAGAZINE_ARTICLES.filter((article) => savedArticleIds.includes(article.id))
      : category === 'All'
      ? MAGAZINE_ARTICLES
      : MAGAZINE_ARTICLES.filter((article) => article.category === category);

  const [heroArticle, ...restArticles] = filtered;

  const markImageBroken = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleCardKey = (e, article) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenArticle?.(article);
    }
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="screen-header-row">
          <div>
            <span className="screen-eyebrow">Discover</span>
            <h1 className="screen-title-serif">Journal</h1>
          </div>
          <span className="screen-eyebrow">
            {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
          </span>
        </div>
      </div>

      <div className="filter-strip" role="tablist" aria-label="Article categories">
        {filterCats.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`filter-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'Saved' && savedArticleIds.length > 0
              ? `Saved (${savedArticleIds.length})`
              : cat}
          </button>
        ))}
      </div>

      {!heroArticle ? (
        <div className="card empty-state">
          <div className="empty-state-title">
            {category === 'Saved' ? 'No saved stories yet' : 'No stories in this category'}
          </div>
          <p className="empty-state-sub">
            {category === 'Saved'
              ? 'Tap the bookmark icon on any nutrition guide to keep it in your reading list.'
              : 'Switch back to All to browse every nutrition guide.'}
          </p>
          {category === 'Saved' && (
            <div className="empty-state-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCategory('All')}
              >
                Browse All Stories
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <article
            role="button"
            tabIndex={0}
            className="journal-hero-card"
            onClick={() => onOpenArticle?.(heroArticle)}
            onKeyDown={(e) => handleCardKey(e, heroArticle)}
          >
            <div
              className="journal-hero-media"
              style={{ background: heroArticle.fallbackGradient }}
            >
              {heroArticle.imageUrl && !brokenImages[heroArticle.id] && (
                <img
                  className="journal-hero-img"
                  src={heroArticle.imageUrl}
                  alt={heroArticle.title}
                  onError={() => markImageBroken(heroArticle.id)}
                />
              )}
              <div className="journal-hero-scrim" aria-hidden="true" />

              <div className="journal-hero-top">
                <span className="glass-pill">
                  <span
                    className="article-cat-dot"
                    style={{ backgroundColor: heroArticle.accent }}
                  />
                  <span>{heroArticle.category}</span>
                </span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span className="glass-pill">{heroArticle.readTime}</span>
                  <button
                    type="button"
                    className={`journal-bookmark-pill ${
                      savedArticleIds.includes(heroArticle.id) ? 'saved' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSaveArticle?.(heroArticle.id);
                    }}
                    aria-label={
                      savedArticleIds.includes(heroArticle.id)
                        ? 'Remove story from saved'
                        : 'Save story'
                    }
                    aria-pressed={savedArticleIds.includes(heroArticle.id)}
                  >
                    <BookmarkIcon
                      filled={savedArticleIds.includes(heroArticle.id)}
                      size={13}
                    />
                  </button>
                </div>
              </div>

              <div className="journal-hero-content">
                <span className="journal-hero-title">{heroArticle.title}</span>
                <span className="journal-hero-summary">{heroArticle.summary}</span>
                <span
                  className="article-expand-cue"
                  style={{ color: 'rgba(255, 255, 255, 0.94)', marginTop: 4 }}
                >
                  <span>Read full story</span>
                  <ChevronRightIcon size={14} />
                </span>
              </div>
            </div>
          </article>

          {restArticles.length > 0 && (
            <section className="section-block">
              <div className="section-head">
                <h2 className="section-title">More to Read</h2>
              </div>

              <div className="journal-list">
                {restArticles.map((article) => {
                  const isSaved = savedArticleIds.includes(article.id);
                  const showThumb =
                    Boolean(article.imageUrl) && !brokenImages[article.id];
                  return (
                    <article
                      key={article.id}
                      role="button"
                      tabIndex={0}
                      className="article-card"
                      onClick={() => onOpenArticle?.(article)}
                      onKeyDown={(e) => handleCardKey(e, article)}
                    >
                      <div className="article-row">
                        <div
                          className="article-thumb-wrap"
                          style={{ background: article.fallbackGradient }}
                        >
                          {showThumb && (
                            <img
                              className="article-thumb-img"
                              src={article.imageUrl}
                              alt={article.title}
                              onError={() => markImageBroken(article.id)}
                            />
                          )}
                        </div>

                        <div className="article-row-body">
                          <div className="article-meta">
                            <span className="article-cat-wrap">
                              <span
                                className="article-cat-dot"
                                style={{ backgroundColor: article.accent }}
                              />
                              <span>{article.category}</span>
                            </span>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                              <span
                                className="article-read-time"
                                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                              >
                                {article.readTime}
                              </span>
                              <button
                                type="button"
                                className={`article-bookmark-btn ${isSaved ? 'saved' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleSaveArticle?.(article.id);
                                }}
                                aria-label={isSaved ? 'Remove from saved' : 'Save story'}
                                aria-pressed={isSaved}
                              >
                                <BookmarkIcon filled={isSaved} size={14} />
                              </button>
                            </div>
                          </div>

                          <span className="article-title">{article.title}</span>
                          <span className="article-summary">{article.summary}</span>
                        </div>
                      </div>

                      <div className="article-footer">
                        <span className="article-expand-cue">
                          <span>Open reader</span>
                          <ChevronRightIcon size={14} />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
