export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="section-container">
        <header className="section-heading">
          <div className="section-heading-meta">
            <span className="section-number coral">01</span>
            <p className="section-kicker">FOUNDATION / ACADEMIC RECORD</p>
          </div>

          <div>
            <h2>
              Education<span className="heading-accent">.</span>
            </h2>
            <p className="section-intro">
              A foundation in computer science, strengthened by a growing focus
              on artificial intelligence, intelligent systems and software engineering.
            </p>
          </div>
        </header>

        <div className="education-record education-record-v2">
          <div className="education-main education-main-v2">
            <div className="education-overline">
              <span className="education-overline-dot" />
              UNDERGRADUATE / COMPUTER SCIENCE
            </div>

            <span className="record-label">BACHELOR OF TECHNOLOGY</span>

            <h3>
              Computer Science
              <br />
              <em>&amp; Engineering.</em>
            </h3>

            <p className="education-description">
              Exploring the foundations behind intelligent software — from
              algorithms and systems to machine learning and applied AI.
            </p>

            <div className="education-focus education-focus-v2" aria-label="Core academic subjects">
              <span>Data Structures &amp; Algorithms</span>
              <span>Object-Oriented Programming</span>
              <span>Computer Networks</span>
              <span>Database Management</span>
            </div>

            <div className="education-bottom-note">
              <span>01 / 04</span>
              <span>COMPUTING FOUNDATIONS</span>
              <i />
            </div>
          </div>

          <aside className="education-profile education-profile-v2">
            <div className="education-profile-top">
              <span className="education-status">
                <i />
                ACADEMIC PROFILE
              </span>
              <span className="education-current-label">IN PROGRESS</span>
            </div>

            <div className="education-university">
              <small>INSTITUTION</small>
              <p>IKG Punjab Technical University</p>
            </div>

            <div className="education-profile-grid">
              <div className="education-detail">
                <span>PROGRAMME DURATION</span>
                <p>July 2023 — June 2027</p>
              </div>

              <div className="education-detail education-cgpa">
                <span>OVERALL CGPA</span>
                <p>
                  <strong>8.6</strong>
                  <span>/ 10</span>
                </p>
              </div>
            </div>

            <div className="academic-momentum">
              <div className="academic-momentum-copy">
                <div>
                  <span className="momentum-kicker">LATEST SEMESTER</span>
                  <strong>9.13</strong>
                  <small>SGPA / 10</small>
                </div>
                <div className="momentum-badge">
                  <span className="momentum-spark">↗</span>
                  <span>RECENT<br />ACADEMIC MOMENTUM</span>
                </div>
              </div>

              <div className="momentum-meter" aria-label="Latest semester SGPA: 9.13 out of 10">
                <span />
              </div>
              <p className="momentum-caption">
                Latest semester performance
                <b>9.13 / 10</b>
              </p>
            </div>

            <div className="education-timeline education-timeline-v2">
              <div className="timeline-heading">
                <span>ACADEMIC TIMELINE</span>
                <span>2023 — 2027</span>
              </div>

              <div className="timeline-labels">
                <span>2023</span>
                <span>2026</span>
                <span>2027</span>
              </div>

              <div className="timeline-track">
                <span className="timeline-progress" />
                <i className="timeline-start" />
                <i className="timeline-current" />
                <i className="timeline-end" />
              </div>

              <div className="timeline-caption">
                <span>START</span>
                <span>CURRENT</span>
                <span>GRADUATION</span>
              </div>
            </div>

            <strong className="education-ghost" aria-hidden="true">27</strong>
            <span className="education-card-index" aria-hidden="true">ACADEMIC RECORD / 001</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
