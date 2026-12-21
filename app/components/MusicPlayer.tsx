"use client";

import { useState } from "react";

// Placeholder player: no audio file is wired up yet.
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="player">
      <div className="player-screen">
        <div className="player-track">[track title]</div>
        <div className="player-artist">Andreas Lorgen</div>
        <div className="player-bar">
          <div className={playing ? "player-fill playing" : "player-fill"} />
        </div>
        <div className="player-time">0:00 / [3:30]</div>
      </div>
      <div className="player-controls">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <button type="button" onClick={() => setPlaying(false)} aria-label="Stop">
          ■
        </button>
        <span className="player-note">placeholder: no audio yet</span>
      </div>
    </div>
  );
}
