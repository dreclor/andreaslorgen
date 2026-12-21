// Disabled player until the music is ready.
export default function MusicPlayer() {
  return (
    <div className="player" aria-disabled="true">
      <div className="player-screen">
        <div className="player-track">coming soon</div>
        <div className="player-bar">
          <div className="player-fill" />
        </div>
      </div>
      <div className="player-controls">
        <button type="button" disabled aria-label="Play">
          ▶
        </button>
        <button type="button" disabled aria-label="Stop">
          ■
        </button>
      </div>
    </div>
  );
}
