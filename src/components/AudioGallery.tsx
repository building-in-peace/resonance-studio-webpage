"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Track } from "@/data/tracks";

function formatTime(sec: number): string {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioGallery({ tracks }: { tracks: Track[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTimes, setCurrentTimes] = useState<Record<string, number>>({});
  const [durations, setDurations] = useState<Record<string, number>>({});
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const loadedSet = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      Object.values(audioRefs.current).forEach((el) => {
        if (el) {
          el.pause();
        }
      });
    };
  }, []);

  const ensureLoaded = (track: Track): HTMLAudioElement | null => {
    const el = audioRefs.current[track.id];
    if (!el) return null;
    if (!loadedSet.current.has(track.id)) {
      el.src = track.src;
      loadedSet.current.add(track.id);
    }
    return el;
  };

  const pauseAllExcept = (keepId: string | null) => {
    Object.entries(audioRefs.current).forEach(([id, el]) => {
      if (id !== keepId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const togglePlay = (track: Track) => {
    const el = ensureLoaded(track);
    if (!el) return;

    if (activeId === track.id && !el.paused) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    pauseAllExcept(track.id);
    setActiveId(track.id);
    el.play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  };

  const seekTrack = (track: Track, ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const el = ensureLoaded(track);
    if (!el) return;

    const total = durations[track.id] || track.durationSec;
    const targetTime = clamped * total;

    const applySeek = () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        el.currentTime = clamped * el.duration;
      } else {
        el.currentTime = targetTime;
      }
      setCurrentTimes((prev) => ({ ...prev, [track.id]: targetTime }));
    };

    if (el.readyState >= 1) {
      applySeek();
    } else {
      el.addEventListener("loadedmetadata", applySeek, { once: true });
      el.load();
    }

    if (activeId !== track.id || el.paused) {
      pauseAllExcept(track.id);
      setActiveId(track.id);
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <div className="track-list" onContextMenu={(e) => e.preventDefault()}>
      {tracks.map((track) => {
        const isCurrent = activeId === track.id;
        const playingThis = isCurrent && isPlaying;
        const dur = durations[track.id] || track.durationSec;
        const cur = currentTimes[track.id] || 0;
        const progress = dur > 0 ? Math.min(1, cur / dur) : 0;

        return (
          <article
            key={track.id}
            className={`track-card${isCurrent ? " is-active" : ""}`}
          >
            <div className="track-top">
              <div className="track-heading">
                <span className="track-num">{track.number}</span>
                <div className="track-title-group">
                  <h3 className="track-title">{track.title}</h3>
                  <p className="track-style">{track.style}</p>
                  <p className="track-desc">{track.description}</p>
                </div>
              </div>
              <span className="track-meta">{track.meta}</span>
            </div>

            <div className="player-row">
              <button
                type="button"
                className="play-btn"
                onClick={() => togglePlay(track)}
                aria-label={
                  playingThis
                    ? `Pause ${track.title}`
                    : `Play preview of ${track.title}`
                }
                aria-pressed={playingThis}
              >
                {playingThis ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="2" y="1.5" width="3.5" height="11" rx="1" />
                    <rect x="8.5" y="1.5" width="3.5" height="11" rx="1" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="currentColor"
                    aria-hidden="true"
                    style={{ marginLeft: "2px" }}
                  >
                    <path d="M3 1.8a.6.6 0 0 1 .9-.52l8.4 5.2a.6.6 0 0 1 0 1.04l-8.4 5.2A.6.6 0 0 1 3 12.2V1.8Z" />
                  </svg>
                )}
              </button>

              <div
                className="waveform-wrap"
                role="slider"
                tabIndex={0}
                aria-label={`Seek ${track.title}`}
                aria-valuemin={0}
                aria-valuemax={Math.round(dur)}
                aria-valuenow={Math.round(cur)}
                aria-valuetext={`${formatTime(cur)} of ${formatTime(dur)}`}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = (e.clientX - rect.left) / rect.width;
                  seekTrack(track, ratio);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    seekTrack(track, Math.min(1, (cur + 5) / dur));
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    seekTrack(track, Math.max(0, (cur - 5) / dur));
                  } else if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    togglePlay(track);
                  }
                }}
              >
                <svg
                  className="waveform-svg"
                  viewBox="0 0 256 32"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {track.waveform.map((amp, idx) => {
                    const barRatio = (idx + 0.5) / track.waveform.length;
                    const filled = barRatio <= progress;
                    const h = Math.max(4, Math.round(amp * 28));
                    const y = (32 - h) / 2;
                    return (
                      <rect
                        key={idx}
                        x={idx * 4 + 0.75}
                        y={y}
                        width={2.5}
                        height={h}
                        rx={1.25}
                        fill={
                          filled
                            ? "#C8A26A"
                            : isCurrent
                              ? "rgba(237, 231, 220, 0.28)"
                              : "rgba(237, 231, 220, 0.16)"
                        }
                      />
                    );
                  })}
                </svg>
              </div>

              <span className="time-readout">
                {formatTime(cur)} / {formatTime(dur)}
              </span>
            </div>

            <audio
              ref={(el) => {
                audioRefs.current[track.id] = el;
              }}
              preload="none"
              controlsList="nodownload noplaybackrate"
              onLoadedMetadata={(e) => {
                const d = e.currentTarget?.duration ?? 0;
                if (Number.isFinite(d) && d > 0) {
                  setDurations((prev) => ({ ...prev, [track.id]: d }));
                }
              }}
              onTimeUpdate={(e) => {
                const el = e.currentTarget;
                if (!el) return;
                const t = el.currentTime;
                setCurrentTimes((prev) => ({ ...prev, [track.id]: t }));
              }}
              onEnded={() => {
                setIsPlaying(false);
                setCurrentTimes((prev) => ({ ...prev, [track.id]: 0 }));
              }}
              onPause={() => {
                if (activeId === track.id) {
                  setIsPlaying(false);
                }
              }}
            />
          </article>
        );
      })}
    </div>
  );
}
