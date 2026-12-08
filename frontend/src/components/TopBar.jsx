import { MoonIcon, PaletteIcon, SlidersIcon, SunIcon, UserIcon } from './Icons';

export function TopBar({
  paletteRef,
  isPaletteOpen,
  setIsPaletteOpen,
  settings,
  setSettings,
  currentPalettes,
  activePalette,
  onSelectPalette,
  activeTab,
  setActiveTab,
}) {
  return (
    <header className="top-bar">
      <div className="top-palette-anchor" ref={paletteRef}>
        <button
          type="button"
          className={`top-glass-btn top-palette-btn ${isPaletteOpen ? 'active' : ''}`}
          onClick={() => setIsPaletteOpen((o) => !o)}
          aria-label="Theme and live color ambience"
          aria-expanded={isPaletteOpen}
          title="Theme & Live Ambience"
        >
          <span className="palette-live-dot" aria-hidden="true" />
          <PaletteIcon size={15} />
        </button>

        {isPaletteOpen && (
          <div className="palette-popover" role="dialog" aria-label="Theme and color ambience">
            <div className="palette-mode-seg">
              <button
                type="button"
                className={`palette-mode-btn ${settings.darkMode ? 'active' : ''}`}
                onClick={() => setSettings((s) => ({ ...s, darkMode: true }))}
              >
                <MoonIcon size={13} />
                <span>Dark</span>
              </button>
              <button
                type="button"
                className={`palette-mode-btn ${!settings.darkMode ? 'active' : ''}`}
                onClick={() => setSettings((s) => ({ ...s, darkMode: false }))}
              >
                <SunIcon size={13} />
                <span>Light</span>
              </button>
            </div>

            <div className="palette-popover-list">
              {currentPalettes.map((palette) => {
                const isSelected = palette.id === activePalette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    className={`palette-popover-item ${isSelected ? 'active' : ''}`}
                    onClick={() => onSelectPalette(palette.id)}
                  >
                    <span className="palette-swatches" aria-hidden="true">
                      {palette.swatches.map((color) => (
                        <span
                          key={color}
                          className="palette-swatch-dot"
                          style={{ background: color }}
                        />
                      ))}
                    </span>
                    <span className="palette-popover-name">{palette.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="top-bar-actions">
        <button
          type="button"
          className={`top-glass-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => {
            setIsPaletteOpen(false);
            setActiveTab((curr) => (curr === 'settings' ? 'dashboard' : 'settings'));
          }}
          aria-label="Settings"
          title="Settings"
        >
          <SlidersIcon size={16} />
        </button>

        <button
          type="button"
          className={`top-glass-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => {
            setIsPaletteOpen(false);
            setActiveTab((curr) => (curr === 'profile' ? 'dashboard' : 'profile'));
          }}
          aria-label="Profile"
          title="Profile"
        >
          <UserIcon size={16} />
        </button>
      </div>
    </header>
  );
}
