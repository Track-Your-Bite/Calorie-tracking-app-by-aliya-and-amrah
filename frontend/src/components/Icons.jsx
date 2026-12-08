import { useId } from 'react';

export function HomeTabIcon({ active = false, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.75 10.65L11.15 4.1a1.3 1.3 0 0 1 1.7 0l7.4 6.55c.47.42.75 1.02.75 1.65v6.45A2.25 2.25 0 0 1 18.75 21h-3.5a1 1 0 0 1-1-1v-4.25a2.25 2.25 0 0 0-4.5 0V20a1 1 0 0 1-1 1h-3.5A2.25 2.25 0 0 1 3 18.75V12.3c0-.63.28-1.23.75-1.65z"
        fill="currentColor"
        fillOpacity={active ? 1 : 0.16}
        stroke="currentColor"
        strokeWidth={active ? '1.2' : '1.75'}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HistoryTabIcon({ active = false, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="8.75"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0.1}
        stroke="currentColor"
        strokeWidth={active ? '2' : '1.75'}
      />
      <path
        d="M12 7.5V12l3.2 1.85"
        stroke="currentColor"
        strokeWidth={active ? '2.15' : '1.8'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeedTabIcon({ active = false, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0.1}
        stroke="currentColor"
        strokeWidth={active ? '2' : '1.75'}
      />
      <circle cx="9.1" cy="9.1" r="1.65" fill="currentColor" />
      <path
        d="M5.5 18.25l4.4-4.75a1.25 1.25 0 0 1 1.78-.04l1.75 1.7a1.25 1.25 0 0 0 1.72.02l3.85-3.68"
        stroke="currentColor"
        strokeWidth={active ? '2' : '1.75'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MagazineTabIcon({ active = false, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.25 4.25A2.25 2.25 0 0 1 7.5 2h10.25A1.75 1.75 0 0 1 19.5 3.75v15.5a1.75 1.75 0 0 1-1.75 1.75H7.25A2.75 2.75 0 0 1 4.5 18.25V5a.75.75 0 0 1 .75-.75z"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0.1}
        stroke="currentColor"
        strokeWidth={active ? '2' : '1.75'}
        strokeLinejoin="round"
      />
      <path
        d="M4.5 17.5a2.25 2.25 0 0 1 2.25-2.25H19.5"
        stroke="currentColor"
        strokeWidth={active ? '1.9' : '1.65'}
        strokeLinecap="round"
      />
      <path
        d="M9 7.25h6.5M9 10.75h4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SlidersIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <circle cx="9.5" cy="7" r="2.1" fill="currentColor" />
      <line x1="4" y1="17" x2="20" y2="17" />
      <circle cx="15" cy="17" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function PaletteIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9.5" cy="10" r="5" fill="currentColor" fillOpacity="0.16" />
      <circle cx="14.5" cy="14" r="5" fill="currentColor" fillOpacity="0.08" />
    </svg>
  );
}

export function BodyIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="5.5" r="2.25" />
      <path d="M7.5 10.5c1.5-.8 3-1.2 4.5-1.2s3 .4 4.5 1.2" />
      <path d="M12 9.5v5.5" />
      <path d="M12 15l-2.6 5.5M12 15l2.6 5.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function PlusIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function MinusIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="5.5" y1="12" x2="18.5" y2="12" />
    </svg>
  );
}

export function WaterDropIcon({ size = 18, filled = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      fillOpacity={filled ? 0.24 : 0}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.6C12 2.6 5.5 9.8 5.5 14.3a6.5 6.5 0 0 0 13 0C18.5 9.8 12 2.6 12 2.6z" />
      <path d="M9.4 14.7a2.6 2.6 0 0 0 2.6 2.6" fill="none" />
    </svg>
  );
}

export function TeaCupIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10h12v4.5a5.5 5.5 0 0 1-5.5 5.5H10a5.5 5.5 0 0 1-5.5-5.5V10z" fill="currentColor" fillOpacity="0.18" />
      <path d="M16.5 11.5h1.75a2.25 2.25 0 0 1 0 4.5H16.5" />
      <path d="M9.5 6.5c0-1.2 1-1.8 1-3M13 6.5c0-1.2 1-1.8 1-3" />
    </svg>
  );
}

export function CoffeeCupIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 9h11.5v5.25a5.25 5.25 0 0 1-5.25 5.25h-1A5.25 5.25 0 0 1 4.5 14.25V9z" fill="currentColor" fillOpacity="0.2" />
      <path d="M16 10.5h2a2.25 2.25 0 0 1 0 4.5h-2" />
      <path d="M8.5 5.5c0-1 .8-1.5.8-2.5M12 5.5c0-1 .8-1.5.8-2.5" />
    </svg>
  );
}

export function CloseIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function SettingsIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

export function FlameIcon({ size = 15, filled = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

export function ProteinIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2.5L4.5 13h6.5l-1 8.5L19.5 11H13l0-8.5z" />
    </svg>
  );
}

export function CarbsIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21V7" />
      <path d="M12 11c-3 0-5.5-2.2-5.5-5.2C9.5 5.8 12 8 12 11z" />
      <path d="M12 15c3 0 5.5-2.2 5.5-5.2-3 0-5.5 2.2-5.5 5.2z" />
      <path d="M12 7c2.4-1.5 3.6-3.3 3.6-5-2.2.4-3.6 2.1-3.6 5z" />
    </svg>
  );
}

export function FatIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.75C12 2.75 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.25-6-11.25z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function UtensilsIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 3v7a3 3 0 0 0 6 0V3" />
      <path d="M10 3v18" />
      <path d="M17 3v18" />
      <path d="M17 3a3.5 3.5 0 0 1 3.5 3.5V12H17" />
    </svg>
  );
}

export function CameraIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h3.4l1.7-2.5h5.8l1.7 2.5H20a2 2 0 0 1 2 2V19z" />
      <circle cx="12" cy="13.5" r="3.75" />
    </svg>
  );
}

export function SunIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M5.28 18.72l1.42-1.42M17.3 6.7l1.42-1.42" />
    </svg>
  );
}

export function MoonIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 13.1A8.5 8.5 0 1 1 10.9 3.5a6.75 6.75 0 0 0 9.6 9.6z" />
    </svg>
  );
}

export function EyeIcon({ hidden = false, size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {hidden ? (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10.5-8-10.5-8a18.5 18.5 0 0 1 4.6-5.5" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10.5 8 10.5 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </>
      ) : (
        <>
          <path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export function HeartIcon({ filled = false, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? '#FF375F' : 'none'}
      stroke={filled ? '#FF375F' : 'currentColor'}
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 4.8a5.3 5.3 0 0 0-7.5 0L12 5.8l-1-1a5.3 5.3 0 0 0-7.5 7.5l1 1L12 20.8l7.5-7.5 1-1a5.3 5.3 0 0 0 0-7.5z" />
    </svg>
  );
}

export function CommentIcon({ size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function BookmarkIcon({ filled = false, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function SparkleIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3-2.3 6.2-2.3-6.2-6.2-2.3 6.2-2.3z" />
    </svg>
  );
}

export function CheckIcon({ size = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function TrashIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function EditIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}

export function SendIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="6 11 12 5 18 11" />
    </svg>
  );
}

export function StarIcon({ filled = false, size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className || undefined}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2.75 14.95 8.7 21.5 9.65 16.75 14.25 17.85 20.8 12 17.7 6.15 20.8 7.25 14.25 2.5 9.65 9.05 8.7 12 2.75" />
    </svg>
  );
}

export function RepeatIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

export function RunIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2.5L4.5 13h6.5l-1 8.5L19.5 11H13l0-8.5z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function PlayIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="7 4.75 19.5 12 7 19.25 7 4.75" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12.2 10.9 14.6 15.8 9.6" />
    </svg>
  );
}

export function ScaleIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <path d="M7.5 12a4.5 4.5 0 0 1 9 0" />
      <line x1="12" y1="12" x2="14.2" y2="9.2" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function DownloadIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function SearchIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function AwardIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14.2L7 21.5l5-2.5 5 2.5-1.5-7.3" />
    </svg>
  );
}

export function UserIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8.25" r="3.75" fill="currentColor" fillOpacity="0.14" />
      <path d="M5 19.75c1.1-3.3 3.7-5 7-5s5.9 1.7 7 5" />
    </svg>
  );
}

export function FlameSvg({ size = 28, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const outerId = `tybFlameOuter_${uid}`;
  const midId = `tybFlameMid_${uid}`;
  const coreId = `tybFlameCore_${uid}`;

  return (
    <svg
      width={size}
      height={Math.round(size * 1.18)}
      className={`flame-svg ${className}`.trim()}
      viewBox="0 0 64 76"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerId} x1="32" y1="4" x2="32" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="35%" stopColor="#FF9F38" />
          <stop offset="78%" stopColor="#FF5E4D" />
          <stop offset="100%" stopColor="#E63B57" />
        </linearGradient>
        <linearGradient id={midId} x1="32" y1="18" x2="32" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="55%" stopColor="#FFB84D" />
          <stop offset="100%" stopColor="#FF6B4A" />
        </linearGradient>
        <linearGradient id={coreId} x1="32" y1="34" x2="32" y2="67" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FFF4C2" />
          <stop offset="100%" stopColor="#FFC95C" />
        </linearGradient>
      </defs>
      <path
        className="flame-layer-outer"
        d="M33.5 4C34.8 14.2 27.6 20.6 22.4 26.8C16.1 34.3 13 41.2 13 49.4C13 61.8 21.8 71 33 71C44.6 71 53 61.5 53 48.8C53 39.2 48.1 30.8 41.4 25.2C41.1 30.6 38.2 34.1 34.4 35.3C36.6 26.4 35.4 14.5 33.5 4Z"
        fill={`url(#${outerId})`}
      />
      <path
        className="flame-layer-mid"
        d="M32.6 18C33.3 25.4 28.2 30.2 24.4 34.9C19.8 40.5 18 45.4 18 51.3C18 60.2 24.4 67 32.6 67C41.1 67 47.4 60 47.4 50.8C47.4 43.7 43.8 37.6 38.8 33.6C38.5 37.5 36.4 40 33.5 40.9C35.1 34.4 34.1 25.6 32.6 18Z"
        fill={`url(#${midId})`}
      />
      <path
        className="flame-layer-core"
        d="M32.2 35C32.5 39.8 29.3 43.1 26.9 46.2C24.2 49.7 23.2 52.9 23.2 56.6C23.2 62.2 27.3 66.5 32.5 66.5C37.9 66.5 41.8 62.1 41.8 56.3C41.8 51.7 39.5 47.8 36.3 45.2C36 47.7 34.7 49.3 32.9 49.9C33.8 45.7 33.2 39.9 32.2 35Z"
        fill={`url(#${coreId})`}
      />
    </svg>
  );
}
