import { useState } from "react";

type Experience = {
  id: string;
  organization: string;
  role: string;
  category: string;
  period: string;
  summary: string;
  contributions: { title: string; description: string }[];
  technologies: string[];
  visual: "chegg" | "flyrank" | "data";
};

const experiences: Experience[] = [
  {
    id: "01",
    organization: "CHEGG INDIA PVT. LTD.",
    role: "AI Consultant",
    category: "AI EVALUATION / CONSULTING",
    period: "AUG 2026 — PRESENT",
    summary:
      "Working at the point where AI reasoning meets technical accuracy — evaluating model responses, probing their limits, and identifying where reasoning breaks down.",
    contributions: [
      {
        title: "Evaluate model reasoning",
        description:
          "Assess AI-generated answers to challenging Computer Science questions for correctness, reasoning quality, and completeness.",
      },
      {
        title: "Probe failure boundaries",
        description:
          "Create difficult, edge-case, and adversarial prompts to expose weak reasoning, hallucinations, and failure scenarios.",
      },
      {
        title: "Turn findings into feedback",
        description:
          "Validate outputs against technical concepts and expected solutions, then provide structured feedback for model improvement.",
      },
    ],
    technologies: ["LLM Evaluation", "Adversarial Prompting", "Computer Science", "Reasoning Analysis"],
    visual: "chegg",
  },
  {
    id: "02",
    organization: "FLYRANK AI",
    role: "AI Backend Engineering Intern",
    category: "BACKEND / AI INFRASTRUCTURE",
    period: "JUL 2026 — AUG 2026",
    summary:
      "Built the backend engine behind a Social Campaign Publisher — connecting campaign APIs, asynchronous jobs, and platform integrations into a dependable publishing workflow.",
    contributions: [
      {
        title: "Build the API layer",
        description:
          "Developed campaign management, post scheduling, and publishing APIs using FastAPI, PostgreSQL, and SQLAlchemy.",
      },
      {
        title: "Engineer resilient workflows",
        description:
          "Implemented background workers and platform adapters with idempotency, retry handling, and recovery from failed or stale jobs.",
      },
      {
        title: "Strengthen backend security",
        description:
          "Implemented encrypted platform credentials and HMAC-SHA256 webhook signature verification, alongside authentication and Docker-based assignments.",
      },
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Background Workers", "Docker"],
    visual: "flyrank",
  },
  {
    id: "03",
    organization: "INTERNSHALA TRAINING",
    role: "Data Science Trainee",
    category: "DATA SCIENCE / MACHINE LEARNING",
    period: "JUN 2025 — JUL 2025",
    summary:
      "Developed a practical foundation in data science by taking real-world datasets through the machine-learning lifecycle — from exploration and preparation to training and evaluation.",
    contributions: [
      {
        title: "Explore and prepare data",
        description:
          "Performed data preprocessing, exploratory data analysis, and feature engineering on real-world datasets.",
      },
      {
        title: "Build ML workflows",
        description:
          "Worked through end-to-end machine-learning pipelines covering model training and evaluation.",
      },
      {
        title: "Recognized performance",
        description:
          "Recognized as a Top Performer among trainees for high-quality machine-learning solutions and analytical problem-solving.",
      },
    ],
    technologies: ["Python", "Data Preprocessing", "EDA", "Feature Engineering", "Model Training", "Model Evaluation"],
    visual: "data",
  },
];

function CheggScene() {
  return (
    <div className="exp-stage-scene chegg-scene" aria-label="AI model evaluation visual">
      <div className="scene-index">FIG. 01 <span>·</span> REASONING ANALYSIS</div>
      <div className="chegg-grid" />
      <div className="chegg-orbit orbit-outer" />
      <div className="chegg-orbit orbit-middle" />
      <div className="chegg-orbit orbit-inner" />
      <div className="chegg-core">
        <span className="core-spark">✳</span>
        <strong>AI</strong>
        <small>RESPONSE ENGINE</small>
      </div>
      <div className="chegg-satellite satellite-one"><b>01</b><span>Prompt</span></div>
      <div className="chegg-satellite satellite-two"><b>02</b><span>Reason</span></div>
      <div className="chegg-satellite satellite-three"><b>03</b><span>Verify</span></div>
      <div className="chegg-signal signal-one" />
      <div className="chegg-signal signal-two" />
      <div className="chegg-signal signal-three" />
      <div className="chegg-inspection">
        <div className="inspection-head"><span>RESPONSE INSPECTION</span><i>RUNNING</i></div>
        <div className="inspection-row"><span>Logical consistency</span><b>CHECKED <i>✓</i></b></div>
        <div className="inspection-row"><span>Technical accuracy</span><b>VALIDATED <i>✓</i></b></div>
        <div className="inspection-row"><span>Adversarial cases</span><b className="inspection-alert">PROBING <i>↗</i></b></div>
      </div>
      <div className="scene-footnote">TEST THE ANSWER. TRACE THE REASONING.</div>
    </div>
  );
}

function FlyRankScene() {
  return (
    <div className="exp-stage-scene flyrank-scene" aria-label="Asynchronous backend publishing workflow">
      <div className="scene-index">FIG. 02 <span>·</span> DISTRIBUTED WORKFLOW</div>
      <div className="flyrank-grid" />
      <div className="flyrank-flow">
        <div className="flyrank-node node-api"><span className="flyrank-node-icon">01</span><b>API LAYER</b><small>Campaign request</small></div>
        <div className="flyrank-connector"><i /></div>
        <div className="flyrank-node node-worker"><span className="flyrank-node-icon">02</span><b>WORKER</b><small>Background job</small></div>
        <div className="flyrank-connector"><i /></div>
        <div className="flyrank-node node-adapter"><span className="flyrank-node-icon">03</span><b>ADAPTER</b><small>Platform publish</small></div>
      </div>
      <div className="flyrank-queue">
        <div className="queue-heading"><span>JOB QUEUE / WORKER LOG</span><i>● PROCESSING</i></div>
        <div className="queue-line"><b>01</b><span>campaign.created</span><em>ACK</em></div>
        <div className="queue-line"><b>02</b><span>publish.job.queued</span><em>READY</em></div>
        <div className="queue-line"><b>03</b><span>retry_policy.enabled</span><em>SAFE</em></div>
        <div className="queue-progress"><span /></div>
      </div>
      <div className="flyrank-side-note">IDEMPOTENCY <i>·</i> RETRIES <i>·</i> RECOVERY</div>
      <div className="scene-footnote">FROM REQUEST TO RELIABLE DELIVERY.</div>
    </div>
  );
}

function DataScene() {
  return (
    <div className="exp-stage-scene data-scene" aria-label="Machine learning workflow visual">
      <div className="scene-index">FIG. 03 <span>·</span> MACHINE LEARNING PIPELINE</div>
      <div className="data-grid" />
      <div className="data-chart-title"><span>MODEL LEARNING CURVE</span><b>ILLUSTRATIVE WORKFLOW</b></div>
      <svg className="data-large-chart" viewBox="0 0 600 270" role="img" aria-label="Illustrative rising model learning curve">
        <defs>
          <linearGradient id="dataStroke" x1="0" x2="1"><stop offset="0%" stopColor="#168b79"/><stop offset="100%" stopColor="#416bc4"/></linearGradient>
          <linearGradient id="dataFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#168b79" stopOpacity=".22"/><stop offset="100%" stopColor="#168b79" stopOpacity="0"/></linearGradient>
        </defs>
        <path className="data-chart-grid" d="M30 30H570 M30 85H570 M30 140H570 M30 195H570 M30 250H570" />
        <path className="data-chart-fill" d="M30 225 C90 214 102 188 155 185 S225 142 270 135 S345 91 390 90 S470 48 570 25 L570 250 L30 250Z" />
        <path className="data-chart-path" d="M30 225 C90 214 102 188 155 185 S225 142 270 135 S345 91 390 90 S470 48 570 25" />
        <g className="data-chart-dots"><circle cx="155" cy="185" r="6"/><circle cx="270" cy="135" r="6"/><circle cx="390" cy="90" r="6"/><circle cx="490" cy="48" r="6"/></g>
      </svg>
      <div className="data-pipeline">
        <div><span>01</span><b>PREPARE</b><small>Clean & explore</small></div><i>→</i>
        <div><span>02</span><b>ENGINEER</b><small>Shape features</small></div><i>→</i>
        <div><span>03</span><b>TRAIN</b><small>Fit model</small></div><i>→</i>
        <div><span>04</span><b>EVALUATE</b><small>Measure results</small></div>
      </div>
      <div className="scene-footnote">FIND THE SIGNAL INSIDE THE DATA.</div>
    </div>
  );
}

function ExperienceScene({ visual }: { visual: Experience["visual"] }) {
  if (visual === "chegg") return <CheggScene />;
  if (visual === "flyrank") return <FlyRankScene />;
  return <DataScene />;
}

export default function Experience() {
  const [activeId, setActiveId] = useState("01");
  const active = experiences.find((item) => item.id === activeId) ?? experiences[0];

  return (
    <section className="section experience experience-spotlight" id="experience">
      <div className="section-container">
        <header className="section-heading experience-spotlight-heading">
          <div className="section-heading-meta">
            <span className="section-number lavender">02</span>
            <p className="section-kicker">THE WORK SO FAR</p>
          </div>
          <div className="experience-heading-content">
            <div className="spotlight-eyebrow"><span /> THREE CHAPTERS / ONE CONTINUOUS PRACTICE</div>
            <h2>Experience<span className="heading-accent">.</span></h2>
            <p className="section-intro">
              From evaluating intelligent systems to engineering the infrastructure
              behind them — each role has added a different layer to how I build.
            </p>
          </div>
        </header>

        <div className="experience-switcher" role="tablist" aria-label="Select experience">
          {experiences.map((item) => (
            <button
              className={`experience-switch ${active.id === item.id ? "active" : ""}`}
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active.id === item.id}
              onClick={() => setActiveId(item.id)}
            >
              <span className="switch-number">{item.id}</span>
              <span className="switch-copy"><b>{item.organization}</b><small>{item.role}</small></span>
              <span className="switch-arrow">↗</span>
            </button>
          ))}
        </div>

        <article className={`experience-spotlight-card spotlight-${active.visual}`} key={active.id}>
          <div className="spotlight-copy">
            <div className="spotlight-card-top"><span>{active.category}</span><span>{active.period}</span></div>
            <div className="spotlight-company">{active.organization}</div>
            <h3>{active.role}<span>.</span></h3>
            <p className="spotlight-summary">{active.summary}</p>

            <div className="spotlight-contributions">
              {active.contributions.map((item, index) => (
                <div className="spotlight-contribution" key={item.title}>
                  <span className="contribution-number">{String(index + 1).padStart(2, "0")}</span>
                  <div><h4>{item.title}</h4><p>{item.description}</p></div>
                </div>
              ))}
            </div>

            <div className="spotlight-tech-label">TOOLS & AREAS</div>
            <div className="spotlight-technologies">
              {active.technologies.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
          <div className="spotlight-visual-wrap">
            <ExperienceScene visual={active.visual} />
            <div className="spotlight-visual-caption"><span>SIMI KUMARI / EXPERIENCE STUDY</span><b>{active.id} — 03</b></div>
          </div>
        </article>

        <div className="spotlight-pagination">
          <span>SELECT A CHAPTER TO EXPLORE</span>
          <div>{experiences.map((item) => <button key={item.id} type="button" aria-label={`Show ${item.organization}`} className={active.id === item.id ? "current" : ""} onClick={() => setActiveId(item.id)} />)}</div>
          <span>{active.id} / 03</span>
        </div>
      </div>
    </section>
  );
}
