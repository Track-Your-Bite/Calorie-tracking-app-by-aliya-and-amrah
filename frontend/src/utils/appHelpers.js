import { LIGHT_PALETTES } from '../data/mockData';

export function readInitialAction() {
  if (typeof window === 'undefined') return null;
  const action = new URLSearchParams(window.location.search).get('action');
  return action === 'scan' || action === 'manual' ? action : null;
}

export function readInitialIosGuide() {
  if (typeof window === 'undefined') return false;
  const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  const isStandalone =
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches;
  return isIos && !isStandalone && !localStorage.getItem('tyb_ios_guide_dismissed');
}

export function getInitialCompactDate() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  return `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

export function getInitialGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export function formatLocalIso(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildInitialWeekDays() {
  const now = new Date();
  const todayKey = formatLocalIso(now);
  const jsDay = now.getDay();
  const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
  const monday = new Date(now);
  monday.setDate(now.getDate() + mondayOffset);

  const letters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const shortNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = formatLocalIso(d);
    return {
      key,
      letter: letters[i],
      dayLabel: shortNames[i],
      dayNum: d.getDate(),
      isToday: key === todayKey,
    };
  });
}

export function normalizeHydrationEntry(entry, isToday) {
  if (typeof entry === 'number') {
    return {
      waterMl: Math.max(0, Math.min(5000, entry)),
      teaCups: isToday ? 1 : 0,
      coffeeCups: isToday ? 1 : 0,
    };
  }
  if (entry && typeof entry === 'object') {
    return {
      waterMl: Math.max(0, Math.min(5000, Number(entry.waterMl) || 0)),
      teaCups: Math.max(0, Math.min(12, Number(entry.teaCups) || 0)),
      coffeeCups: Math.max(0, Math.min(10, Number(entry.coffeeCups) || 0)),
    };
  }
  return isToday
    ? { waterMl: 1500, teaCups: 1, coffeeCups: 1 }
    : { waterMl: 0, teaCups: 0, coffeeCups: 0 };
}

export function migrateLightPalette(savedPalette) {
  if (savedPalette === 'sand') return 'cappuccino';
  if (savedPalette === 'linen') return 'latte';
  return LIGHT_PALETTES.some((p) => p.id === savedPalette) ? savedPalette : 'cappuccino';
}

export function computeBmrTarget(p) {
  const s = p.gender === 'male' ? 5 : -161;
  const bmr = 10 * Number(p.weight) + 6.25 * Number(p.height) - 5 * Number(p.age) + s;
  const tdee = bmr * Number(p.activity);
  return Math.round(
    p.goal === 'lose' ? tdee - 400 : p.goal === 'gain' ? tdee + 300 : tdee
  );
}
