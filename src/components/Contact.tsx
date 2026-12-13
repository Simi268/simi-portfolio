export default function Contact() {
  return (
    <section className="contact-section contact-lab contact-immersive" id="contact">
      {/* Animated atmospheric background */}
      <div className="contact-scene" aria-hidden="true">
        <div className="contact-scene-grid" />
        <div className="contact-scene-glow contact-scene-glow-a" />
        <div className="contact-scene-glow contact-scene-glow-b" />
        <div className="contact-particle-field">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <svg className="contact-wave contact-wave-back" viewBox="0 0 1600 460" preserveAspectRatio="none">
          {Array.from({ length: 17 }, (_, i) => (
            <path
              key={i}
              d={`M-40 ${210 + i * 12} C 230 ${70 + i * 11}, 410 ${360 + i * 5}, 690 ${220 + i * 8} S 1110 ${80 + i * 10}, 1640 ${240 + i * 8}`}
              pathLength="1"
            />
          ))}
        </svg>
        <svg className="contact-wave contact-wave-front" viewBox="0 0 1600 460" preserveAspectRatio="none">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={`M-30 ${300 + i * 8} C 250 ${150 + i * 5}, 460 ${440 - i * 4}, 760 ${280 + i * 7} S 1220 ${150 + i * 6}, 1640 ${310 + i * 4}`}
              pathLength="1"
            />
          ))}
        </svg>
      </div>

      <div className="section-container contact-immersive-container">
        <div className="contact-immersive-top">
          <div className="contact-live-label"><i /> AVAILABLE FOR MEANINGFUL BUILDS</div>
          <span>FIG. 06 — HUMAN × MACHINE</span>
        </div>

        <div className="contact-immersive-layout">
          <div className="contact-immersive-copy">
            <p className="contact-immersive-kicker">LET&apos;S CONNECT / OPEN CHANNEL</p>
            <h2>
              Have a good
              <br />
              problem<span className="contact-question">?</span>
              <br />
              <em>Let&apos;s solve it.</em>
            </h2>
            <p className="contact-immersive-description">
              I&apos;m interested in building intelligent products, agentic systems
              and thoughtful AI experiences. If you&apos;re working on something
              ambitious, I&apos;d love to hear about it.
            </p>

            <a href="mailto:simikumar571@gmail.com" className="contact-immersive-email">
              <span className="contact-mail-icon" aria-hidden="true">✉</span>
              <span className="contact-email-copy">
                <small>START A CONVERSATION</small>
                <strong>simikumar571@gmail.com</strong>
              </span>
              <span className="contact-email-cta" aria-hidden="true">↗</span>
            </a>

            <div className="contact-immersive-links">
              <a href="https://github.com/Simi268" target="_blank" rel="noreferrer"><b>⌘</b> GitHub <span>↗</span></a>
              <a href="https://www.linkedin.com/in/simi-kumari-46865b37b/" target="_blank" rel="noreferrer"><b>in</b> LinkedIn <span>↗</span></a>
              <a href="/Simi kumari resume.pdf" target="_blank" rel="noreferrer"><b>▤</b> Resume <span>↗</span></a>
            </div>
          </div>

          <div className="contact-visual-stage" aria-label="Animated AI core with connected agent workflows">
            <div className="contact-visual-meta">
              <span>AGENT ORCHESTRATION / 001</span>
              <span><i /> SYSTEM ONLINE</span>
            </div>

            <div className="contact-orbit orbit-one"><i /><i /><i /></div>
            <div className="contact-orbit orbit-two"><i /><i /></div>
            <div className="contact-orbit orbit-three"><i /></div>

            <div className="contact-float-card contact-float-card-left">
              <span className="float-card-icon">▱</span>
              <span><b>Build</b><small>AI Systems</small></span>
            </div>
            <div className="contact-float-card contact-float-card-right">
              <span className="float-card-icon orange">✳</span>
              <span><b>Design</b><small>Agentic Workflows</small></span>
            </div>
            <div className="contact-float-card contact-float-card-bottom">
              <span className="float-card-icon">▥</span>
              <span><b>Turn Ideas</b><small>into Products</small></span>
            </div>

            <div className="contact-ai-platform">
              <div className="contact-platform-ring" />
              <div className="contact-glass-cube">
                <div className="cube-face cube-front">
                  <svg viewBox="0 0 180 180" role="img" aria-label="Stylized neural network brain">
                    <path className="brain-outline" d="M89 31 C69 17 48 32 49 52 C28 56 25 81 39 94 C25 111 38 135 57 136 C65 157 87 154 91 139 C105 155 129 145 128 126 C150 117 150 91 133 82 C143 59 124 39 105 44 C102 35 96 31 89 31Z" />
                    <path className="brain-fold" d="M89 33 V140 M50 53 C70 54 72 75 60 83 M39 94 C58 91 69 104 65 121 M105 45 C94 61 104 77 121 79 M91 85 C76 91 78 111 91 119 M128 126 C111 116 104 126 105 143 M65 64 C83 62 89 73 85 87 M112 91 C99 96 99 109 111 116" />
                    <g className="brain-nodes">
                      <circle cx="89" cy="33" r="3" /><circle cx="49" cy="53" r="3" /><circle cx="39" cy="94" r="3" />
                      <circle cx="57" cy="136" r="3" /><circle cx="91" cy="139" r="3" /><circle cx="128" cy="126" r="3" />
                      <circle cx="133" cy="82" r="3" /><circle cx="105" cy="45" r="3" />
                    </g>
                  </svg>
                </div>
                <div className="cube-edge cube-edge-top" />
                <div className="cube-edge cube-edge-side" />
                <div className="cube-edge cube-edge-bottom" />
              </div>
              <div className="contact-platform-base"><span /><span /><span /></div>
              <div className="contact-platform-light" />
            </div>

            <div className="contact-visual-caption">
              <span>CORE / 01</span>
              <strong>Intelligence in motion.</strong>
              <small>Observe → Reason → Build</small>
            </div>
          </div>
        </div>

        <footer className="contact-immersive-footer">
          <span>SIMI KUMARI / AI ENGINEERING</span>
          <span>BUILD <i>•</i> LEARN <i>•</i> CREATE</span>
          <span>END OF TRANSMISSION / 06</span>
        </footer>
      </div>
    </section>
  );
}
