import { CameraIcon, CloseIcon } from '../Icons';

export function StoryModal({ story, onClose, onScanNow }) {
  if (!story) return null;

  return (
    <div
      className="story-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${story.user}'s story`}
    >
      <div
        className="story-viewer"
        style={{ background: story.gradient }}
        onClick={(e) => e.stopPropagation()}
      >
        {story.imageUrl && (
          <img className="story-bg-img" src={story.imageUrl} alt={story.headline} />
        )}
        <div className="story-bg-scrim" aria-hidden="true" />

        <div>
          <div className="story-progress-bar">
            <div className="story-progress-fill" />
          </div>

          <div className="story-viewer-head">
            <div className="story-viewer-user">
              <div className="story-viewer-avatar">{story.avatar}</div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>@{story.user}</div>
                <div style={{ fontSize: '11.5px', color: 'rgba(255, 255, 255, 0.72)' }}>
                  Active now
                </div>
              </div>
            </div>

            <button
              type="button"
              className="story-close-btn"
              onClick={onClose}
              aria-label="Close story"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        </div>

        <div className="story-viewer-body">
          <span className="story-badge">{story.badge}</span>
          <h2 className="story-headline">{story.headline}</h2>
          <p className="story-note">{story.note}</p>
        </div>

        <button type="button" className="story-cta-btn" onClick={onScanNow}>
          <CameraIcon size={17} />
          <span>Scan Your Meal</span>
        </button>
      </div>
    </div>
  );
}
