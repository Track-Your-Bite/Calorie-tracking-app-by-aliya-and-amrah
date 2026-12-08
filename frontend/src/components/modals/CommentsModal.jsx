import { useState } from 'react';
import { CloseIcon, SendIcon } from '../Icons';
import { useSheetSwipeDismiss } from './useSheetSwipeDismiss';

export function CommentsModal({ post, onClose, onAddComment }) {
  const [draft, setDraft] = useState('');
  const sheetSwipe = useSheetSwipeDismiss(onClose);

  if (!post) return null;

  const comments = post.commentsList || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onAddComment(post.id, cleaned);
    setDraft('');
  };

  return (
    <div
      className="sheet-backdrop"
      style={sheetSwipe.backdropStyle}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Comments on ${post.foodName}`}
    >
      <div
        className="sheet-panel"
        style={sheetSwipe.panelStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-drag-handle" onPointerDown={sheetSwipe.handlePointerDown}>
          <div className="sheet-grabber" />

          <div className="sheet-header">
            <h2 className="sheet-title">Comments ({comments.length})</h2>
            <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="Close">
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div className="comments-post-preview">
          {post.imageUrl && (
            <img className="comments-post-thumb" src={post.imageUrl} alt={post.foodName} />
          )}
          <div className="sheet-logged-info">
            <span className="sheet-logged-name">{post.foodName}</span>
            <span className="sheet-logged-meta">
              @{post.user} · {post.kcal} kcal · {post.grams}g
            </span>
          </div>
        </div>

        <div className="comments-list">
          {comments.length === 0 ? (
            <div className="sheet-logged-empty">
              No comments yet. Be the first to cheer this meal on.
            </div>
          ) : (
            comments.map((item) => (
              <div key={item.id} className="comment-item">
                <span className="comment-avatar" aria-hidden="true">
                  {(item.user?.[0] || 'U').toUpperCase()}
                </span>
                <div className="comment-body">
                  <div className="comment-head">
                    <span className="comment-author">@{item.user}</span>
                    <span className="comment-time">{item.time}</span>
                  </div>
                  <p className="comment-text">{item.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="comment-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a comment..."
            aria-label="Add a comment"
          />
          <button
            type="submit"
            className="comment-send-btn"
            disabled={!draft.trim()}
            aria-label="Post comment"
          >
            <SendIcon size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
