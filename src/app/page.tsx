import { AudioGallery } from "@/components/AudioGallery";
import { TRACKS } from "@/data/tracks";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#works">
        Skip to Selected Works
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand" aria-label="Resonance Studio home">
            <svg
              className="brand-mark"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="16"
                cy="16"
                r="13"
                stroke="#C8A26A"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <circle
                cx="16"
                cy="16"
                r="8"
                stroke="#C8A26A"
                strokeOpacity="0.72"
                strokeWidth="1.2"
              />
              <circle cx="16" cy="16" r="3" fill="#C8A26A" />
            </svg>
            <span>Resonance Studio</span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#works">Works</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <svg
            className="hero-rings"
            viewBox="0 0 560 560"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="280"
              cy="280"
              r="260"
              stroke="#C8A26A"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <circle
              cx="280"
              cy="280"
              r="195"
              stroke="#C8A26A"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <circle
              cx="280"
              cy="280"
              r="132"
              stroke="#8EA688"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle
              cx="280"
              cy="280"
              r="68"
              stroke="#C8A26A"
              strokeOpacity="0.26"
              strokeWidth="1"
            />
          </svg>

          <div className="container">
            <div className="hero-content">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Independent Music Studio
              </p>
              <h1>Resonance Studio</h1>
              <p className="hero-tagline">
                Warm, immersive sound for moving visuals, games, and quiet rooms.
              </p>
              <a href="#works" className="hero-cta">
                <span>Listen to Selected Works</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <p className="section-label">About</p>
            <h2 className="section-title" style={{ marginBottom: "1.75rem" }}>
              Crafted for atmosphere, depth, and calm momentum
            </h2>
            <p className="about-body">
              Resonance Studio is an independent music studio. We compose and
              produce original ambient, downtempo, soft psytrance, felt piano,
              and organic electronic music — built to breathe alongside visual
              worlds and stand on its own. Every piece is crafted from scratch
              with a focus on warmth, harmonic depth, and calm momentum.
            </p>

            <div className="pillars">
              <div>
                <h3 className="pillar-title">Original Composition</h3>
                <p className="pillar-text">
                  Acoustic instruments, felt piano, bowed and plucked strings,
                  and tailored harmonic worlds written from first note to final
                  mix.
                </p>
              </div>
              <div>
                <h3 className="pillar-title">Visual &amp; Game Scoring</h3>
                <p className="pillar-text">
                  Adaptive atmospheres, nocturnal themes, and melodic battle
                  pieces shaped to sit naturally under film, animation, and
                  interactive worlds.
                </p>
              </div>
              <div>
                <h3 className="pillar-title">Organic Electronic Texture</h3>
                <p className="pillar-text">
                  Restrained rhythm, warm low end, and unhurried movement across
                  ambient, downtempo, and soft psytrance forms.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="works" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">Selected Works</p>
                <h2 className="section-title">Listening Room</h2>
              </div>
              <p className="section-note">
                {TRACKS.length} streaming previews · click to listen
              </p>
            </div>

            <AudioGallery tracks={TRACKS} />

            <p className="works-footnote">
              Low-bitrate streaming previews (96 kbps). All compositions and
              audio previews are protected by copyright.
            </p>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-box">
              <div>
                <p className="contact-label">Contact</p>
                <p className="contact-lead">Inquiries &amp; collaborations</p>
              </div>
              <a
                className="contact-email"
                href="mailto:adrian@chojnicki.pl"
              >
                adrian@chojnicki.pl
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="container">
        <div className="site-footer">
          <p>
            © 2026 Adrian Chojnicki &amp; Resonance Studio. All rights reserved.
          </p>
          <p>
            All compositions and audio previews are protected by copyright.
          </p>
        </div>
      </footer>
    </>
  );
}
