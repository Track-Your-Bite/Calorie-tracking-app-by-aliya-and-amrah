import { DARK_PALETTES, LIGHT_PALETTES } from '../data/mockData';
import { ChevronRightIcon, DownloadIcon } from './Icons';

export function SettingsView({ settings, setSettings, wonPrizes, onExport }) {
  const currentPalettes = settings.darkMode ? DARK_PALETTES : LIGHT_PALETTES;
  const activePaletteId = settings.darkMode
    ? settings.darkPalette || 'midnight'
    : settings.lightPalette || 'cappuccino';
  const activePalette =
    currentPalettes.find((palette) => palette.id === activePaletteId) ||
    currentPalettes[0];

  const handleSelectPalette = (paletteId) => {
    setSettings((prev) =>
      prev.darkMode
        ? { ...prev, darkPalette: paletteId }
        : { ...prev, lightPalette: paletteId }
    );
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <span className="screen-eyebrow">Preferences</span>
        <h1 className="screen-title-serif">Settings</h1>
      </div>

      <section className="settings-group">
        <span className="settings-group-label">Live Ambience</span>
        <div className="inset-list">
          <div className="inset-row">
            <div className="setting-row-text">
              <span className="setting-title" id="setting-dark-ambience">
                Dark Ambience
              </span>
              <span className="setting-sub">
                {settings.darkMode
                  ? 'Midnight navy, obsidian & deep abyss live canvas'
                  : 'Espresso, cappuccino & steamed latte live canvas'}
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.darkMode}
              aria-labelledby="setting-dark-ambience"
              className={`ios-switch ${settings.darkMode ? 'on' : ''}`}
              onClick={() =>
                setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }))
              }
            >
              <span className="ios-switch-thumb" />
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--hairline)' }}>
            <div className="inset-row" style={{ paddingBottom: 4 }}>
              <div className="setting-row-text">
                <span className="setting-title">Color Mood</span>
                <span className="setting-sub">{activePalette.desc}</span>
              </div>
              <span className="setting-action-trailing">
                {settings.darkMode ? 'Dark' : 'Light'}
              </span>
            </div>

            <div
              className="palette-grid"
              role="radiogroup"
              aria-label={
                settings.darkMode ? 'Dark color palettes' : 'Light color palettes'
              }
            >
              {currentPalettes.map((palette) => {
                const isSelected = palette.id === activePalette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`palette-card ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectPalette(palette.id)}
                  >
                    <span className="palette-swatches" aria-hidden="true">
                      {palette.swatches.map((color) => (
                        <span
                          key={color}
                          className="palette-swatch-dot"
                          style={{
                            background: color,
                            borderColor: settings.darkMode
                              ? 'rgba(255, 255, 255, 0.32)'
                              : 'rgba(92, 74, 52, 0.24)',
                          }}
                        />
                      ))}
                    </span>
                    <span className="palette-card-name">{palette.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="settings-group">
        <span className="settings-group-label">Mindfulness &amp; Privacy</span>
        <div className="inset-list">
          <div className="inset-row">
            <div className="setting-row-text">
              <span className="setting-title" id="setting-mindful-mode">
                Mindful Mode — Hide Numbers
              </span>
              <span className="setting-sub">
                Let the hologram and ambient colors guide you without number stress
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.hideNumbers}
              aria-labelledby="setting-mindful-mode"
              className={`ios-switch ${settings.hideNumbers ? 'on' : ''}`}
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  hideNumbers: !prev.hideNumbers,
                }))
              }
            >
              <span className="ios-switch-thumb" />
            </button>
          </div>
        </div>
      </section>

      <section className="settings-group">
        <span className="settings-group-label">Export Data</span>
        <div className="inset-list">
          <button
            type="button"
            className="inset-row inset-row-interactive"
            onClick={() => onExport('csv')}
          >
            <div className="setting-row-text">
              <span className="setting-title">Export as CSV</span>
              <span className="setting-sub">
                Spreadsheet-ready meal history and macros
              </span>
            </div>
            <span className="setting-action-trailing">
              <DownloadIcon size={15} />
              <span>CSV</span>
              <ChevronRightIcon size={14} />
            </span>
          </button>

          <button
            type="button"
            className="inset-row inset-row-interactive"
            onClick={() => onExport('json')}
          >
            <div className="setting-row-text">
              <span className="setting-title">Export as JSON</span>
              <span className="setting-sub">
                Complete backup of profile, meals, and rewards
              </span>
            </div>
            <span className="setting-action-trailing">
              <DownloadIcon size={15} />
              <span>JSON</span>
              <ChevronRightIcon size={14} />
            </span>
          </button>
        </div>
      </section>

      {wonPrizes.length > 0 && (
        <section className="settings-group">
          <span className="settings-group-label">Unlocked Streak Rewards</span>
          <div className="inset-list">
            {wonPrizes.slice(0, 5).map((item) => (
              <div key={item.id} className="inset-row">
                <div className="setting-row-text">
                  <span className="setting-title">{item.prize}</span>
                  <span className="setting-sub">Streak Wheel reward</span>
                </div>
                <span className="prize-badge">{item.day}-day streak</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
