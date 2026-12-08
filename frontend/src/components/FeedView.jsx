import { useState } from 'react';
import { FEED_STORIES } from '../data/mockData';
import { BookmarkIcon, CommentIcon, HeartIcon, PlusIcon } from './Icons';

export function FeedView({
  feedPosts,
  seenStories,
  heartBurstPostId,
  onOpenStory,
  onShareScan,
  onToggleLike,
  onDoubleTapLike,
  onToggleBookmark,
  onLogFeedPost,
  onOpenComments,
}) {
  const [brokenPostImages, setBrokenPostImages] = useState({});
  const [brokenStoryImages, setBrokenStoryImages] = useState({});
  const [feedFilter, setFeedFilter] = useState('all');

  const savedPostsCount = feedPosts.filter((p) => p.bookmarked).length;
  const visiblePosts =
    feedFilter === 'saved' ? feedPosts.filter((p) => p.bookmarked) : feedPosts;

  return (
    <div className="screen">
      <div className="screen-header">
        <div className="screen-header-row">
          <div>
            <span className="screen-eyebrow">Community</span>
            <h1 className="screen-title-serif">Feed</h1>
          </div>
          <button type="button" className="btn-pill-sm" onClick={onShareScan}>
            <PlusIcon size={14} />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="stories-strip" aria-label="Stories">
        <button type="button" className="story-item" onClick={onShareScan}>
          <span className="story-ring seen">
            <span className="story-avatar" aria-hidden="true">
              <PlusIcon size={20} />
            </span>
          </span>
          <span className="story-name">Your story</span>
        </button>

        {FEED_STORIES.map((story) => {
          const isSeen = Boolean(seenStories[story.id]);
          const showStoryImg =
            Boolean(story.imageUrl) && !brokenStoryImages[story.id];
          return (
            <button
              key={story.id}
              type="button"
              className="story-item"
              onClick={() => onOpenStory(story)}
            >
              <span
                className={`story-ring ${isSeen ? 'seen' : ''}`}
                style={isSeen ? undefined : { '--story-accent': story.accent }}
              >
                <span className="story-avatar">
                  {showStoryImg ? (
                    <img
                      className="story-avatar-img"
                      src={story.imageUrl}
                      alt={story.user}
                      onError={() =>
                        setBrokenStoryImages((prev) => ({
                          ...prev,
                          [story.id]: true,
                        }))
                      }
                    />
                  ) : (
                    story.avatar
                  )}
                </span>
              </span>
              <span className="story-name">{story.user}</span>
            </button>
          );
        })}
      </div>

      <div className="segmented" role="tablist" aria-label="Feed filter">
        <button
          type="button"
          role="tab"
          aria-selected={feedFilter === 'all'}
          className={`seg-btn ${feedFilter === 'all' ? 'active' : ''}`}
          onClick={() => setFeedFilter('all')}
        >
          All Posts ({feedPosts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={feedFilter === 'saved'}
          className={`seg-btn ${feedFilter === 'saved' ? 'active' : ''}`}
          onClick={() => setFeedFilter('saved')}
        >
          Saved ({savedPostsCount})
        </button>
      </div>

      {visiblePosts.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-title">
            {feedFilter === 'saved' ? 'No saved posts yet' : 'No posts yet'}
          </div>
          <p className="empty-state-sub">
            {feedFilter === 'saved'
              ? 'Tap the bookmark icon on any community meal to save it here for quick logging.'
              : 'Scan a meal and share it to inspire the community.'}
          </p>
          <div className="empty-state-actions">
            {feedFilter === 'saved' ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setFeedFilter('all')}
              >
                Browse All Posts
              </button>
            ) : (
              <button type="button" className="btn-secondary" onClick={onShareScan}>
                <PlusIcon size={15} />
                <span>Share a Meal</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="feed-list">
          {visiblePosts.map((post) => {
            const showPhoto =
              Boolean(post.imageUrl) && !brokenPostImages[post.id];
            const commentCount = post.commentsList?.length ?? post.comments ?? 0;
            return (
              <article key={post.id} className="feed-card">
                <header className="feed-card-head">
                  <div className="feed-user">
                    <div className="feed-avatar" aria-hidden="true">
                      {post.avatar}
                    </div>
                    <div className="feed-user-meta">
                      <span className="feed-handle">@{post.user}</span>
                      <span className="feed-time">{post.time}</span>
                    </div>
                  </div>
                  <span className="feed-grams-pill">{post.grams}g</span>
                </header>

                <div
                  className="feed-media"
                  style={showPhoto ? undefined : { background: post.bgGradient }}
                  onDoubleClick={() => onDoubleTapLike(post.id)}
                >
                  {showPhoto && (
                    <img
                      className="feed-img"
                      src={post.imageUrl}
                      alt={post.foodName}
                      onError={() =>
                        setBrokenPostImages((prev) => ({
                          ...prev,
                          [post.id]: true,
                        }))
                      }
                    />
                  )}

                  {heartBurstPostId === post.id && (
                    <div className="heart-burst" aria-hidden="true">
                      <HeartIcon filled size={72} />
                    </div>
                  )}

                  <div className="feed-media-scrim">
                    <div className="feed-glass-bar">
                      <div className="feed-media-info">
                        <div className="feed-food-title">{post.foodName}</div>
                        <div className="feed-macros-mini">
                          P {post.protein}g · C {post.carbs}g · F {post.fat}g
                        </div>
                      </div>
                      <span className="feed-kcal-pill">{post.kcal} kcal</span>
                    </div>
                  </div>
                </div>

                <div className="feed-footer">
                  <div className="feed-actions">
                    <div className="feed-actions-left">
                      <button
                        type="button"
                        className={`feed-action-btn ${post.liked ? 'liked' : ''}`}
                        onClick={() => onToggleLike(post.id)}
                        aria-label={post.liked ? 'Unlike post' : 'Like post'}
                        aria-pressed={post.liked}
                      >
                        <HeartIcon filled={post.liked} size={20} />
                        <span>{post.likes}</span>
                      </button>

                      <button
                        type="button"
                        className="feed-action-btn"
                        onClick={() => onOpenComments?.(post.id)}
                        aria-label={`Open ${commentCount} comments`}
                      >
                        <CommentIcon size={19} />
                        <span>{commentCount}</span>
                      </button>
                    </div>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        type="button"
                        className="feed-log-btn"
                        onClick={() => onLogFeedPost?.(post)}
                        aria-label={`Log ${post.foodName} to today`}
                      >
                        <PlusIcon size={11} />
                        <span>Log</span>
                      </button>

                      <button
                        type="button"
                        className="feed-action-btn"
                        onClick={() => onToggleBookmark(post.id)}
                        aria-label={
                          post.bookmarked ? 'Remove bookmark' : 'Bookmark post'
                        }
                        aria-pressed={post.bookmarked}
                      >
                        <BookmarkIcon filled={post.bookmarked} size={19} />
                      </button>
                    </div>
                  </div>

                  <p className="feed-caption">
                    <span className="feed-caption-user">{post.user}</span>
                    {post.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
