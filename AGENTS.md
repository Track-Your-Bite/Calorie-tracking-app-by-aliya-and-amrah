# Track Your Bite — Project Guide (`AGENTS.md`)

Read this file first in every new session to skip broad exploration.

## Scope & Language Rules
- **Active phase:** Frontend-only inside `frontend/`. Do **not** modify `backend/` or add paywall/premium upsell copy unless the user explicitly asks.
- **UI copy:** 100% crisp **English**.
- **User replies:** Concise **Azerbaijani** with clickable `file://` links.

## Fast Commands (Windows PowerShell)
- Single-call lint + build: `npm --prefix frontend run check` (`oxlint` 0 warnings/errors + `vite build`, ~350ms).
- Dev server: `npm --prefix frontend run dev -- --port 5173` (`http://localhost:5173/`).

## Modular Architecture (`frontend/src/`)
- `App.jsx`: Core state, Dynamic Island toast (`showToast`), draggable spring-back `+` FAB, view router, overlays.
- `utils/nutrition.js`: TDEE/macros, `physique` & DEXA fat math, `inferMealType`, `getSmartMealSuggestions`, `computeWeeklyReplayStats`, CSV/JSON export.
- `utils/hologram.js`: `buildSculptedHologram` (front anatomy) & `buildSideProfileHologram` (side anatomy).
- `utils/appHelpers.js`: `buildInitialWeekDays` (local TZ), `normalizeHydrationEntry`, `computeBmrTarget`, palette/PWA helpers.
- `data/mockData.js`: `DEFAULT_PROFILE`, `DARK_PALETTES`, `LIGHT_PALETTES`, `MANUAL_FOODS`, `MAGAZINE_ARTICLES`, `WHEEL_PRIZES`, seed helpers.
- `components/`: `TopBar.jsx`, `DashboardView.jsx`, `HologramFigure.jsx`, `BodyProgressView.jsx`, `HistoryView.jsx`, `FeedView.jsx`, `MagazinesView.jsx`, `ProfileView.jsx`, `SettingsView.jsx`, `Icons.jsx`.
- `components/modals/`: `ScanModal.jsx`, `MetricDetailModal.jsx`, `CommentsModal.jsx`, `OnboardingModal.jsx`, `WheelModal.jsx`, `StoryModal.jsx`, `ReplayModal.jsx`, `ArticleReaderModal.jsx`, `useSheetSwipeDismiss.js` (re-exported via `components/Modals.jsx`).
- `styles/` (imported in order via `App.css`): `tokens.css`, `shell.css`, `home.css`, `views.css`, `modals.css`, `features.css`.

## `localStorage` Keys (Keep Backwards-Compatible)
`tyb_profile`, `tyb_meals`, `tyb_feed`, `tyb_streak`, `tyb_prizes`, `tyb_scans`, `tyb_settings`, `tyb_water`, `tyb_favorites`, `tyb_weight_log`, `tyb_burn`, `tyb_saved_articles`, `tyb_onboarded`, `tyb_ios_guide_dismissed`.

## Visual & UX Invariants
- **Mobile `390×844` Home:** Zero-scroll single viewport; `.body-progress-cta` stays cleanly above `.spring-fab` (`>= 24px` gap).
- **Desktop (`>= 580px`):** `.spring-fab` sits outside the right edge of the `440px` app column (`@media (min-width: 580px)`).
- **Themes:** Dark (`Midnight`, `Obsidian` unchanged, `Abyss`) and Light Coffee (`Espresso`, `Cappuccino`, `Latte`).
- **Chrome:** Quiet top bar (palette dot left; Settings + Profile icons right), icon-only floating bottom dock (no text labels, no `+`), draggable spring-back `+` FAB, zero `<select>` elements in `ProfileView`.
- **Fonts:** `Plus Jakarta Sans` + `Inter`.

## Token & Speed Hygiene
- Use `quick_outline` before reading large files; fetch exact line ranges via parallel `read_file`.
- Keep changes targeted; verify once with `npm --prefix frontend run check`.
- Delegate Chrome screenshot/layout QA to `browser` (`Model: "flash"`) returning concise text metrics instead of loading many screenshots into main context.
- Avoid Swarm for 1–3 file tasks; prefer a single agent when edits are localized.
