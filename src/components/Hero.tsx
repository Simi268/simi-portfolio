export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-wallpaper" aria-hidden="true">
        {/* Living research-lab atmosphere — decorative layers behind the hero content */}
        <div className="hero-living-light">
          <span className="hero-light-orb hero-light-orb-one" />
          <span className="hero-light-orb hero-light-orb-two" />
          <span className="hero-light-orb hero-light-orb-three" />
          <span className="hero-light-orb hero-light-orb-four" />
        </div>

        <div className="hero-field-grid" />
        <div className="hero-field-orbit hero-field-orbit-one" />
        <div className="hero-field-orbit hero-field-orbit-two" />
        <div className="hero-field-orbit hero-field-orbit-three" />

        <svg className="hero-energy-wave" viewBox="0 0 1600 900" preserveAspectRatio="none">
          <path className="hero-wave hero-wave-one" d="M-80 610 C180 420 330 760 590 560 S970 300 1190 470 S1450 650 1690 390" />
          <path className="hero-wave hero-wave-two" d="M-100 690 C160 500 350 820 610 650 S960 390 1190 560 S1460 730 1700 500" />
          <path className="hero-wave hero-wave-three" d="M-60 360 C190 520 360 220 620 390 S990 620 1220 390 S1470 220 1680 370" />
        </svg>

        <div className="hero-drift-particles">
          <i className="hero-particle particle-a" />
          <i className="hero-particle particle-b" />
          <i className="hero-particle particle-c" />
          <i className="hero-particle particle-d" />
          <i className="hero-particle particle-e" />
          <i className="hero-particle particle-f" />
          <i className="hero-particle particle-g" />
          <i className="hero-particle particle-h" />
          <i className="hero-particle particle-i" />
        </div>

        <div className="atelier-contours" />
        <div className="atelier-crosshair atelier-crosshair-one" />
        <div className="atelier-crosshair atelier-crosshair-two" />
        <span className="atelier-coordinate atelier-coordinate-one">31°19&apos; N / 75°34&apos; E</span>
        <span className="atelier-coordinate atelier-coordinate-two">FIG. 01 — AUTONOMOUS SYSTEMS</span>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-intro">The Intelligence Atelier</span>
            <span className="hero-title-name">Simi <em>Kumari.</em></span>
          </h1>

          <h2 className="hero-headline">
            Building intelligence <span>beyond the interface.</span>
          </h2>

          <p className="hero-description">
            I explore intelligent systems, agentic architectures and applied AI —
            combining research curiosity with hands-on software engineering to
            build systems that are useful, reliable and thoughtfully designed.
          </p>

          <div className="hero-role">
            <span>AI ENGINEERING</span><i /><span>AGENTIC SYSTEMS</span><i /><span>APPLIED ML</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary"><span>Explore selected work</span><b>↗</b></a>
            <a href="/Simi%20Kumari%20Resume.pdf" target="_blank" rel="noreferrer" className="hero-secondary"><span>Read my resume</span><b>↗</b></a>
          </div>

          <div className="hero-socials">
            <span className="social-intro">ELSEWHERE</span>
            <a href="https://github.com/Simi268" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a href="https://www.linkedin.com/in/simi-kumari-46865b37b/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          </div>
        </div>

        <div className="hero-lab-visual agent-lab-visual agentic-lab-panel" aria-label="A miniature autonomous AI research lab with three agents collaborating around a central intelligence core">
          <div className="agent-lab-header">
            <span><i /> AGENT ORCHESTRATION / 001</span>
            <span>3 AGENTS · 1 SHARED GOAL</span>
          </div>

          <div className="agent-lab-scene agentic-lab-scene">
            <div className="agent-lab-grid" />
            <div className="agent-lab-orbit agent-lab-orbit-outer" />
            <div className="agent-lab-orbit agent-lab-orbit-inner" />

            <svg className="agent-lab-connections" viewBox="0 0 620 500" aria-hidden="true">
              <defs>
                <linearGradient id="agentLineGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#168b79" />
                  <stop offset="55%" stopColor="#416bc4" />
                  <stop offset="100%" stopColor="#e98b62" />
                </linearGradient>
              </defs>
              <path className="agent-link agent-link-one" d="M142 118 C210 110 226 176 294 218" />
              <path className="agent-link agent-link-two" d="M480 128 C414 126 397 180 326 218" />
              <path className="agent-link agent-link-three" d="M310 408 C310 344 310 310 310 270" />
              <path className="agent-link agent-link-loop" d="M142 118 C60 260 132 390 310 408 C488 390 560 260 480 128" />
              <circle className="agent-data-packet packet-one" r="5">
                <animateMotion dur="4.2s" repeatCount="indefinite" path="M142 118 C210 110 226 176 294 218" />
              </circle>
              <circle className="agent-data-packet packet-two" r="5">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M480 128 C414 126 397 180 326 218" />
              </circle>
              <circle className="agent-data-packet packet-three" r="5">
                <animateMotion dur="3.8s" repeatCount="indefinite" path="M310 408 C310 344 310 310 310 270" />
              </circle>
            </svg>

            <div className="agent-core">
              <div className="agent-core-halo" />
              <div className="agent-core-ring agent-core-ring-one" />
              <div className="agent-core-ring agent-core-ring-two" />
              <div className="agent-core-glass">
                <svg viewBox="0 0 100 100" className="agent-core-symbol" aria-hidden="true">
                  <path d="M50 18 73 31 73 58 50 72 27 58 27 31Z" />
                  <path d="M50 18V45M27 31 50 45 73 31M50 45V72" />
                  <circle cx="50" cy="45" r="6" />
                  <circle cx="27" cy="31" r="3" />
                  <circle cx="73" cy="31" r="3" />
                  <circle cx="50" cy="72" r="3" />
                </svg>
              </div>
              <span className="agent-core-caption">SHARED INTELLIGENCE</span>
            </div>

            <div className="mini-agent mini-agent-planner">
              <div className="mini-agent-shadow" />
              <div className="mini-robot">
                <div className="robot-antenna"><i /></div>
                <div className="robot-ear robot-ear-left" />
                <div className="robot-ear robot-ear-right" />
                <div className="robot-head">
                  <div className="robot-eye robot-eye-left" />
                  <div className="robot-eye robot-eye-right" />
                  <div className="robot-mouth" />
                  <div className="robot-cheek robot-cheek-left" />
                  <div className="robot-cheek robot-cheek-right" />
                </div>
                <div className="robot-neck" />
                <div className="robot-body">
                  <span className="robot-body-mark">P</span>
                  <i className="robot-body-light" />
                </div>
                <div className="robot-arm robot-arm-left" />
                <div className="robot-arm robot-arm-right" />
                <div className="robot-foot robot-foot-left" />
                <div className="robot-foot robot-foot-right" />
              </div>
              <div className="agent-task-card">
                <span>01 / PLANNER</span>
                <b>Mapping steps</b>
                <i><em /></i>
              </div>
            </div>

            <div className="mini-agent mini-agent-researcher">
              <div className="mini-agent-shadow" />
              <div className="mini-robot robot-variant-blue">
                <div className="robot-antenna"><i /></div>
                <div className="robot-ear robot-ear-left" />
                <div className="robot-ear robot-ear-right" />
                <div className="robot-head">
                  <div className="robot-eye robot-eye-left" />
                  <div className="robot-eye robot-eye-right" />
                  <div className="robot-mouth" />
                  <div className="robot-cheek robot-cheek-left" />
                  <div className="robot-cheek robot-cheek-right" />
                </div>
                <div className="robot-neck" />
                <div className="robot-body">
                  <span className="robot-body-mark">R</span>
                  <i className="robot-body-light" />
                </div>
                <div className="robot-arm robot-arm-left" />
                <div className="robot-arm robot-arm-right" />
                <div className="robot-foot robot-foot-left" />
                <div className="robot-foot robot-foot-right" />
              </div>
              <div className="agent-task-card">
                <span>02 / RESEARCHER</span>
                <b>Retrieving context</b>
                <i><em /></i>
              </div>
            </div>

            <div className="mini-agent mini-agent-executor">
              <div className="mini-agent-shadow" />
              <div className="mini-robot robot-variant-orange">
                <div className="robot-antenna"><i /></div>
                <div className="robot-ear robot-ear-left" />
                <div className="robot-ear robot-ear-right" />
                <div className="robot-head">
                  <div className="robot-eye robot-eye-left" />
                  <div className="robot-eye robot-eye-right" />
                  <div className="robot-mouth" />
                  <div className="robot-cheek robot-cheek-left" />
                  <div className="robot-cheek robot-cheek-right" />
                </div>
                <div className="robot-neck" />
                <div className="robot-body">
                  <span className="robot-body-mark">E</span>
                  <i className="robot-body-light" />
                </div>
                <div className="robot-arm robot-arm-left" />
                <div className="robot-arm robot-arm-right" />
                <div className="robot-foot robot-foot-left" />
                <div className="robot-foot robot-foot-right" />
              </div>
              <div className="agent-task-card">
                <span>03 / EXECUTOR</span>
                <b>Taking action</b>
                <i><em /></i>
              </div>
            </div>

            <div className="agent-lab-floating agent-lab-floating-top">TOOL CALL <b>↗</b></div>
            <div className="agent-lab-floating agent-lab-floating-side">MEMORY <b>•••</b></div>
            <div className="agent-lab-floating agent-lab-floating-bottom">EVALUATION <b>✓</b></div>
          </div>

          <div className="agent-lab-footer">
            <span>OBSERVE</span><i /><span>REASON</span><i /><span>ACT</span><i /><span>EVALUATE</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-bottom-title">CURRENT TOOLKIT</div>
        <span>Python</span><span>FastAPI</span><span>Machine Learning</span>
        <span>LLMs &amp; RAG</span><span>React / TypeScript</span><span>PostgreSQL</span>
        <span className="hero-bottom-note">A PRACTICE OF CONTINUOUS INQUIRY</span>
      </div>
    </section>
  );
}
