import { BookmarkIcon, CloseIcon } from '../Icons';
import { useSheetSwipeDismiss } from './useSheetSwipeDismiss';

export function ArticleReaderModal({ article, isSaved, onToggleSave, onClose }) {
  const sheetSwipe = useSheetSwipeDismiss(onClose);
  if (!article) return null;

  const paragraphs = Array.isArray(article.body) && article.body.length > 0
    ? article.body
    : [article.summary, article.fullText].filter(Boolean);

  return (
    <div
      className="sheet-backdrop"
      style={sheetSwipe.backdropStyle}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="sheet-panel article-reader-panel"
        style={sheetSwipe.panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-drag-handle" onPointerDown={sheetSwipe.handlePointerDown}>
          <div className="sheet-grabber" />

          <div className="sheet-header">
            <span className="screen-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span className="article-cat-dot" style={{ backgroundColor: article.accent }} />
              <span>{article.category} · {article.readTime}</span>
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className={`sheet-close-btn ${isSaved ? 'active' : ''}`}
                onClick={() => onToggleSave?.(article.id)}
                aria-label={isSaved ? 'Remove story from saved' : 'Save story'}
                aria-pressed={isSaved}
                style={isSaved ? { color: 'var(--accent-amber)', borderColor: 'var(--accent-amber)' } : undefined}
              >
                <BookmarkIcon filled={isSaved} size={14} />
              </button>
              <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="Close reader">
                <CloseIcon size={15} />
              </button>
            </div>
          </div>
        </div>

        {article.imageUrl && (
          <div className="article-reader-hero" style={{ background: article.fallbackGradient }}>
            <img src={article.imageUrl} alt={article.title} />
          </div>
        )}

        <h2 className="article-reader-title">{article.title}</h2>
        <p className="article-reader-lead">{article.summary}</p>

        <div className="article-reader-body">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {Array.isArray(article.takeaways) && article.takeaways.length > 0 && (
          <div className="article-takeaways-card">
            <span className="sheet-logged-title">Key Takeaways</span>
            <ul className="article-takeaways-list">
              {article.takeaways.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}

        <button type="button" className="btn-primary" onClick={onClose}>
          Done Reading
        </button>
      </div>
    </div>
  );
}
