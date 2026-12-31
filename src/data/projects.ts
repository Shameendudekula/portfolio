import type { ImageMetadata } from 'astro';

import ranDashboard from '../assets/projects/ran-dashboard.png';
import ranResults from '../assets/projects/ran-results.png';
import ranDecisions from '../assets/projects/ran-decisions.png';
import harnessReview from '../assets/projects/harness-review.png';
import harnessInjection from '../assets/projects/harness-injection.png';
import harnessSuccess from '../assets/projects/harness-success-rate.png';
import visionOverview from '../assets/projects/visioniq-overview.png';
import visionDetection from '../assets/projects/visioniq-detection.png';
import visionTracking from '../assets/projects/visioniq-tracking.png';
import wardrobeDashboard from '../assets/projects/wardrobeiq-dashboard.png';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface Link {
  label: string;
  href: string;
}

export interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

/** A verified fact, with the place a reviewer can check it. */
export interface Evidence {
  value: string;
  label: string;
  source: Link;
}

export interface FlowStep {
  title: string;
  detail: string;
}

export interface Decision {
  title: string;
  detail: string;
}

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface ResultTable {
  caption: string;
  head: string[];
  rows: string[][];
}

export interface CaseStudy {
  motivation: string[];
  objectives: string[];
  architecture: {
    intro: string;
    flowTitle: string;
    flow: FlowStep[];
    components: { name: string; role: string }[];
  };
  implementation: string[];
  decisions: Decision[];
  challenges: Challenge[];
  testing: { summary: string; points: string[]; notCovered?: string[] };
  results: { intro: string; tables: ResultTable[]; notes: string[] };
  limitations: string[];
  docs: Link[];
}

export interface FlagshipProject {
  slug: string;
  index: string;
  name: string;
  domain: string;
  tagline: string;
  problem: string;
  solution: string;
  capabilities: string[];
  stack: string[];
  evidence: Evidence[];
  /** Shown on every page that describes the project. */
  scopeNote: string;
  disclosure?: string;
  repo: string;
  demo?: Link;
  /** Label in the screenshot frame: where the screenshot was captured. */
  frameLabel: string;
  cover: Shot;
  gallery: Shot[];
  caseStudy: CaseStudy;
  seoDescription: string;
}

export interface SecondaryProject {
  name: string;
  category: 'Full-stack web' | 'Python & data' | 'Research' | 'Front-end';
  summary: string;
  stack: string[];
  repo?: string;
  demo?: string;
  note?: string;
}

/* ------------------------------------------------------------------ */
/* Flagship projects, in the required order                            */
/* ------------------------------------------------------------------ */

const gh = (repo: string, path = '') => `https://github.com/Shameendudekula/${repo}${path}`;

export const flagshipProjects: FlagshipProject[] = [
  /* 01 ─ RANResilience ─────────────────────────────────────────────── */
  {
    slug: 'ranresilience',
    index: '01',
    name: 'RANResilience',
    domain: 'Telecommunications · Simulation · Full-stack',
    tagline:
      'An explainable simulator of how a cellular radio access network loses a base station, detects the fault and recovers its users.',
    problem:
      'When a base station fails, its users must move to neighbouring cells that have only limited spare capacity. Counting reassigned users is not enough to judge a recovery: the interruption before detection, users who cannot be recovered, congestion pushed onto neighbours and the time-integrated service impact all matter.',
    solution:
      'A deterministic discrete-event engine in Python injects an outage, waits a configurable detection delay and reassigns displaced users with a capacity-aware policy. Every decision is logged with its reason. A FastAPI service persists each run in PostgreSQL, and a React dashboard compares policies and restores any run from a shareable link.',
    capabilities: [
      'Event-driven run: failure injection, fault detection after a configurable delay, recovery, end of run',
      'Three capacity-aware recovery policies with deterministic ordering and tie-breaking',
      'Time-weighted throughput, packet loss, full-service availability and outage user-seconds',
      'Per-user decision log: candidate neighbours, spare capacity, selected cell and a plain-language reason',
      'Multi-seed experiments (2–100 seeds) reporting mean, standard deviation, min and max per KPI',
    ],
    stack: ['Python 3.12', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker Compose', 'GitHub Actions'],
    evidence: [
      { value: '160', label: 'backend tests passing', source: { label: 'GitHub Actions', href: gh('RANResilience', '/actions/workflows/ci.yml') } },
      { value: '106', label: 'frontend tests passing', source: { label: 'GitHub Actions', href: gh('RANResilience', '/actions/workflows/ci.yml') } },
      { value: '3', label: 'recovery policies compared', source: { label: 'engine.py', href: gh('RANResilience', '/blob/main/backend/app/simulation/engine.py') } },
    ],
    scopeNote:
      'Simulated behaviour only: a synthetic capacity-and-service model, not a 3GPP-compliant RAN. It does not model RF propagation, SINR, interference, handover signalling or scheduling, is not calibrated against operator data and does not connect to real network equipment.',
    repo: gh('RANResilience'),
    frameLabel: 'ran-resilience.vercel.app · saved run #22',
    demo: { label: 'Live dashboard', href: 'https://ran-resilience.vercel.app' },
    cover: {
      src: ranDashboard,
      alt: 'RANResilience dashboard showing simulation controls and an eight-cell ring topology with base station BS-04 marked as an outage.',
      caption: 'Scenario designer and ring topology. BS-04 is in outage and its 20 users have been reassigned.',
    },
    gallery: [
      {
        src: ranResults,
        alt: 'Time-averaged KPI cards and a chart of throughput at baseline, during the outage and after recovery, next to a fault-response report.',
        caption: 'Time-weighted KPIs and the fault-response report for saved scenario #22.',
      },
      {
        src: ranDecisions,
        alt: 'Recovery decision log table listing each affected user, priority, demand, candidate spare capacity, eligible cells and the reason for reassignment.',
        caption: 'Per-user recovery decision log explaining why each user moved to a given neighbour.',
      },
    ],
    seoDescription:
      'Case study: RANResilience, an explainable discrete-event simulator of base-station failure, fault detection and capacity-aware recovery in a synthetic cellular RAN. FastAPI, React, PostgreSQL.',
    caseStudy: {
      motivation: [
        'Radio access networks are built so that the loss of one cell does not mean the loss of service. Whether that holds depends on how quickly the fault is detected and whether neighbouring cells have spare capacity to absorb displaced users.',
        'I wanted a tool that makes those trade-offs visible and reproducible: change the detection delay, the traffic load or the recovery policy, and see exactly what happens to each user and to time-integrated service. The goal was to model resilience explicitly, explain every decision and state the model’s limits plainly.',
      ],
      objectives: [
        'Model a single-cell outage and its recovery deterministically: the same inputs and seed always give the same result.',
        'Explain every recovery decision, including why a user was not reassigned.',
        'Report point-in-time snapshots and time-weighted KPIs across the full run.',
        'Compare recovery policies and run multi-seed experiments with descriptive statistics.',
        'Persist every run so results can be reopened and shared by link.',
      ],
      architecture: {
        intro:
          'The dashboard is a static React build. It calls the API on its own origin, and a proxy forwards those calls to FastAPI, which runs the engine in-process and stores each result. In production the frontend is on Vercel, the API on Render and the database on Neon PostgreSQL. Locally, Docker Compose runs Nginx, the API and PostgreSQL 16.',
        flowTitle: 'One simulation run',
        flow: [
          { title: 'Build network', detail: 'Ring of 3–20 base stations; 10–1,000 users with seeded demand and synthetic priority' },
          { title: 'Baseline', detail: 'Station loads and the t = 0 snapshot' },
          { title: 'Failure', detail: 'Selected cell becomes inactive; its users lose service' },
          { title: 'Detection', detail: 'After the configured delay, capped at the run duration' },
          { title: 'Recovery', detail: 'Policy reassigns whole users to eligible ring neighbours' },
          { title: 'Integrate & persist', detail: 'Exact KPI integration between events; result saved with an ID' },
        ],
        components: [
          { name: 'Simulation engine', role: 'Topology, demand, heap-ordered events, recovery policies, KPIs and decision log (backend/app/simulation/engine.py)' },
          { name: 'FastAPI service', role: 'Pydantic validation, single and batch runs, persistence, OpenAPI docs' },
          { name: 'Persistence', role: 'SQLAlchemy 2 with one simulations table; PostgreSQL in Compose and production, SQLite fallback' },
          { name: 'Dashboard', role: 'React + TypeScript: controls, KPI chart, topology, decision explorer, URL-based restore' },
        ],
      },
      implementation: [
        'Events (failure, detection, finish) are processed from a heap in time order. Metrics are constant between events, so throughput, availability and outage user-seconds are integrated exactly over each interval instead of being sampled.',
        'An overloaded cell serves every user at C/A of their demand, so served traffic never exceeds capacity. Fully, partially and unserved users are reported separately.',
        'Recovery is local and greedy: users are processed by priority, then demand, then ID. A neighbour is eligible only if its spare capacity fits the user’s complete demand, and the policy chooses among eligible neighbours.',
        'Each result carries a recovery_decisions log recorded before each assignment is applied, so the explanation always matches what the engine did.',
        'The dashboard writes ?simulation=<id> into the URL after a run and restores that run on refresh, with loading, invalid-ID, not-found and network-error states.',
      ],
      decisions: [
        { title: 'Deterministic by construction', detail: 'Seeded demand, a fixed processing order and lowest-station-ID tie-breaks mean policies can be compared on identical inputs, and tests can assert exact values.' },
        { title: 'Never move part of a user', detail: 'Recovery only moves a user whose full demand fits, so it never pushes a target cell above capacity. Users with no eligible neighbour are counted as unrecovered.' },
        { title: 'Report policy equivalence honestly', detail: 'With equal cell capacities, least-utilisation always picks the same cell as max-spare-capacity. The option is kept, but the documentation says it must not be reported as a distinct strategy.' },
        { title: 'Query parameter instead of a path', detail: 'The Vercel configuration only rewrites API paths and has no single-page-app fallback, so /simulations/22 would 404. ?simulation=22 always works.' },
      ],
      challenges: [
        { challenge: 'A slow restore response could overwrite a newer simulation result.', solution: 'Requests are cancelled with an AbortController on unmount, on React StrictMode re-runs and when a new run starts.' },
        { challenge: 'Frontend test fixtures could drift from what the engine really returns.', solution: 'A backend contract test checks that the fixtures match real engine output.' },
        { challenge: '“Recovery time” is ambiguous when detection happens near the end of a run.', solution: 'It is defined as failure-to-full-reassignment, capped by the run end, and is null when recovery is partial, disabled or unnecessary.' },
      ],
      testing: {
        summary: 'GitHub Actions runs both suites and a type-checked production build on every push and pull request to main. The latest run passed 160 backend and 106 frontend tests.',
        points: [
          'pytest: determinism, event ordering, time integration, failed-cell behaviour, capacity limits, congestion, partial recovery, each policy’s rule and tie-break, policy equivalence, processing order and the decision log.',
          'API round-trip: POST a scenario, then GET the saved run by ID against in-memory SQLite.',
          'Vitest: decision-log parsing and filtering, decision-explorer rendering, the API client, URL validation and the full restore lifecycle under React StrictMode (jsdom).',
        ],
        notCovered: ['Batch endpoint statistics', 'List endpoint', '/health', 'The dashboard’s 10-seed experiment panel'],
      },
      results: {
        intro: 'These are deterministic engine outputs for documented scenarios, not measurements of a real network.',
        tables: [
          {
            caption: 'Engine outputs for documented scenarios (8 stations, 160 users, BS-04 fails at 35 s, 120 s run, seed 42)',
            head: ['Scenario', 'Change from default', 'Outcome'],
            rows: [
              ['Default', '0.72 intensity, 100 Mbps cells, 2 s detection', '20 users affected, 20 reassigned, 2 s recovery, 40 outage user-seconds'],
              ['Stress', 'Intensity 2.0, 40 Mbps cells', '5 of 20 affected users reassigned with every policy'],
              ['Recovery disabled', 'Automatic recovery off', '0 reassigned; every log entry records that recovery is disabled'],
            ],
          },
        ],
        notes: ['Time-weighted availability for the default scenario is 99.792%; the tests assert only that it is below 100%.'],
      },
      limitations: [
        'One station failure per run: no multiple, cascading or correlated failures.',
        'Static demand and topology: no mobility, no time-varying traffic, and a synthetic ring that is not geographically grounded.',
        'One abstract capacity shared by all cells; no link budget, SINR, interference, handover signalling or scheduler. Latency is an illustrative function of load.',
        'Greedy, local recovery considers only the two ring neighbours; reassignment is instantaneous at detection.',
        'Descriptive statistics only (no confidence intervals or significance tests), and no calibration against operator data.',
        'Saved runs are public by sequential ID, and there is no authentication or rate limiting.',
      ],
      docs: [
        { label: 'Repository & README', href: gh('RANResilience') },
        { label: 'Simulation model', href: gh('RANResilience', '/blob/main/docs/simulation-model.md') },
        { label: 'Research plan', href: gh('RANResilience', '/blob/main/docs/research-plan.md') },
        { label: 'API docs (Swagger)', href: 'https://ran-resilience.vercel.app/docs' },
        { label: 'CI workflow', href: gh('RANResilience', '/actions/workflows/ci.yml') },
      ],
    },
  },

  /* 02 ─ VisionIQ ───────────────────────────────────────────────────── */
  {
    slug: 'visioniq',
    index: '02',
    name: 'VisionIQ',
    domain: 'Computer vision · Distributed backend · Full-stack',
    tagline:
      'A self-hosted computer vision workspace focused on the system around the model: accounts, private media, durable background jobs and a bounded-latency live camera path.',
    problem:
      'Most computer vision demos are a single script around a model. Real use needs authenticated multi-user access, validated private storage, jobs that survive worker crashes and can be cancelled or retried, a live path with bounded latency and honest reporting of what each model can do.',
    solution:
      'A Next.js frontend and a FastAPI API backed by PostgreSQL and Redis. Celery workers handle model, live and long-running jobs, a WebSocket channel tracks objects per live session, and a transactional outbox delivers email. It runs locally as eleven Docker Compose services, and a public deployment serves the same application from Vercel and Azure Container Apps.',
    capabilities: [
      'Image analysis: Faster R-CNN detection (80 COCO classes), ResNet-50 classification, k-means colour segmentation and anomaly scoring',
      'Video analysis: sampled frames, Kalman-filter object tracking, line-crossing counts and annotated exports',
      'Live detection from a browser camera over HTTP or an authenticated WebSocket',
      'Durable job queue with claim tokens, heartbeats, deadlines, cancellation, retry lineage and a reaper for lost workers',
      'Accounts with Argon2 passwords, CSRF-protected sessions, rate-limited login and email verification',
      '11 Alembic migrations and SHA-256-verified model checkpoints',
    ],
    stack: ['Python 3.12', 'FastAPI', 'PyTorch', 'Celery', 'Redis', 'PostgreSQL', 'Alembic', 'Next.js 15', 'TypeScript', 'Docker Compose'],
    evidence: [
      { value: '1,965', label: 'backend tests passing (6 skipped)', source: { label: 'GitHub Actions', href: gh('VisionIQ', '/actions/workflows/ci.yml') } },
      { value: '11', label: 'services in Docker Compose', source: { label: 'docker-compose.yml', href: gh('VisionIQ', '/blob/main/docker-compose.yml') } },
      { value: '52 ms', label: 'ResNet-50 mean, CPU, synthetic input', source: { label: 'Benchmark notes', href: gh('VisionIQ', '#benchmark-results') } },
    ],
    scopeNote:
      'The hosted preview is a portfolio deployment, not a production service: an account is required, some inference and media features are temporarily unavailable, and services scale to zero, so the first request after a quiet period is slow. The full feature set runs in the local Docker Compose stack. No model has been validated for accuracy on real-world images; benchmark figures come from synthetic inputs on one CPU host.',
    disclosure:
      'Developed with assistance from Claude Code and Codex, as stated in the repository. It was rebuilt from partial snapshots after the original repository was lost, so Git history starts at the public release.',
    repo: gh('VisionIQ'),
    frameLabel: 'VisionIQ · local stack',
    demo: { label: 'Hosted preview', href: 'https://visioniq-five.vercel.app/' },
    cover: {
      src: visionOverview,
      alt: 'VisionIQ workspace overview with navigation for Image Lab, Video Lab, Live detection and Analysis jobs, job status counters and the list of available models.',
      caption: 'Workspace overview: entry points for image, video and live analysis, job states and available models.',
    },
    gallery: [
      {
        src: visionDetection,
        alt: 'Completed detection job showing an original image of a clock and the same image with a bounding box labelled clock 99.9 percent.',
        caption: 'Completed Faster R-CNN detection job with worker time and an annotated output.',
      },
      {
        src: visionTracking,
        alt: 'Video tracking result with sampled playback, a detection timeline and one unique track across frames.',
        caption: 'Video job: sampled playback, detection timeline and a single persistent track.',
      },
    ],
    seoDescription:
      'Case study: VisionIQ, a self-hosted computer vision workspace with FastAPI, Celery, Redis, PostgreSQL, PyTorch and Next.js: durable jobs, live detection, tracking and honest benchmarks.',
    caseStudy: {
      motivation: [
        'Training or downloading a model is a small part of building a computer vision product. Users need accounts, private media, results that survive failures and a live view that stays responsive.',
        'VisionIQ explores that surrounding system end to end, with pretrained models and strict honesty about what has and has not been measured.',
      ],
      objectives: [
        'Run detection, classification, segmentation and anomaly scoring as background jobs that survive crashes.',
        'Provide a live camera path with bounded latency and per-session tracking.',
        'Keep every user’s media and results private, validated and scoped to their workspace.',
        'Deliver account emails reliably through a transactional outbox.',
        'Report latency and accuracy figures with their exact conditions.',
      ],
      architecture: {
        intro:
          'PostgreSQL holds authoritative state, results and the email outbox. Redis is the Celery broker and stores rate limits and short-lived live frames. Separate workers keep long jobs from starving the live path. Locally, Docker Compose runs eleven services. Following the repository’s cloud deployment guide, the public deployment serves the Next.js app from Vercel, which proxies the API to Azure Container Apps (an API app and a consolidated ML runtime that scale to zero), with Neon PostgreSQL and Upstash Redis.',
        flowTitle: 'Request path for an analysis job',
        flow: [
          { title: 'Upload', detail: 'Size-limited, decoded to validate, metadata stripped' },
          { title: 'Enqueue', detail: 'Job row in PostgreSQL; relay publishes to Celery' },
          { title: 'Claim', detail: 'Worker takes a claim token and sends heartbeats' },
          { title: 'Infer', detail: 'PyTorch on CPU in the model-worker container' },
          { title: 'Store results', detail: 'Detections, exports and timings saved per workspace' },
          { title: 'Recover', detail: 'Maintenance reaper requeues or fails work from lost workers' },
        ],
        components: [
          { name: 'api', role: 'FastAPI: HTTP /api/v1 and WebSocket /api/v1/live/ws, auth, CSRF, workspace scoping' },
          { name: 'worker · model-worker · live-worker', role: 'Job relay and Celery workers for default, long and live queues' },
          { name: 'channel-worker', role: 'Per-session object tracking for WebSocket live detection' },
          { name: 'notifier · maintenance', role: 'Outbox-to-SMTP delivery; reaper and media reconciliation' },
          { name: 'postgres · redis · frontend', role: 'PostgreSQL 18, Redis 8 and the Next.js 15 app' },
        ],
      },
      implementation: [
        'Image jobs support Faster R-CNN ResNet-50 FPN v2 (COCO), ResNet-50 classification with optional horizontal-flip averaging, RGB k-means segmentation and contrast-based anomaly scoring with JSON and CSV export.',
        'Video jobs sample up to 60 frames of a clip of at most 60 seconds in the browser, track objects with a NumPy Kalman filter and export GIF or WebM animations.',
        'Anomaly profiles fit a decision threshold from 5–32 normal reference images, with versioned refits and evaluation against user-supplied labels.',
        'Live detection uses a reduced input (192-pixel short edge, 16 proposals) to keep latency bounded on CPU.',
        'Model checkpoints are downloaded separately, verified by SHA-256 and never committed to the repository.',
      ],
      decisions: [
        { title: 'PostgreSQL is the source of truth', detail: 'Redis only brokers messages and holds ephemeral data. Jobs, results and emails live in PostgreSQL, so a lost worker or broker restart does not lose work.' },
        { title: 'Separate queues for separate latency needs', detail: 'Live frames, normal image jobs and long jobs such as video and profile fits use different queues and workers.' },
        { title: 'Transactional email outbox', detail: 'Emails are written in the same transaction as the account change and delivered by a supervised sender process, instead of being sent inline from a request.' },
        { title: 'Workspace scoping everywhere', detail: 'Every media, job and profile query is scoped to the caller’s workspace, and foreign IDs return 404 rather than revealing that they exist.' },
      ],
      challenges: [
        { challenge: 'Workers can crash mid-job and leave work stuck as “running”.', solution: 'Claim tokens, heartbeats and deadlines let a maintenance reaper detect lost workers, with retry lineage preserved.' },
        { challenge: 'Live detection on CPU is slow.', solution: 'A smaller live input, a dedicated live worker and measured latency budgets. The project reports that it does not sustain 5 FPS rather than hiding it.' },
        { challenge: 'The original repository was lost.', solution: 'The codebase was rebuilt from partial snapshots, with the recovery documented in RECOVERY.md and test traceability recorded.' },
      ],
      testing: {
        summary: 'GitHub Actions runs Ruff, strict mypy and the backend suite against PostgreSQL and Redis with verified checkpoints, a resilience job and the frontend type check, lint and build. The latest run on 28 December 2026 passed 1,965 backend tests with 6 skipped, plus 67 resilience tests.',
        points: [
          'Backend: authentication and sessions, CSRF, rate limiting, media validation, job lifecycle, reaper, outbox delivery, migrations and workspace isolation.',
          'Resilience job: upgrade, recovery delivery, analysis reaper and SMTP child-process faults.',
          'Playwright: 33 end-to-end tests passed in the documented local release check against the Docker stack (not run in CI).',
          'Gitleaks scans of the working tree and Git history.',
        ],
        notCovered: ['A physical webcam', 'Delivery to real email inboxes'],
      },
      results: {
        intro: 'Engineering measurements on one Apple Silicon host running Linux ARM64 containers on CPU with two PyTorch threads per worker. They are not accuracy claims.',
        tables: [
          {
            caption: 'Latency (synthetic inputs)',
            head: ['Measurement', 'Result'],
            rows: [
              ['ResNet-50 single image (20 timed iterations)', '52.2 ms mean · 51.0 ms median · 56.3 ms P95'],
              ['Live HTTP detection, generated video, 4 runs', '2.6–3.9 FPS · median 239–273 ms · P95 375–512 ms'],
            ],
          },
          {
            caption: 'Controlled synthetic benchmark: 672 procedurally drawn objects in 168 generated scenes',
            head: ['Detector', 'Precision', 'Recall'],
            rows: [
              ['Faster R-CNN, unmodified (0.75 cutoff)', '63.1%', '16.8%'],
              ['Faster R-CNN regions + ridge classifier', '97.9%', '78.0%'],
            ],
          },
        ],
        notes: [
          'Training and test scenes share the same drawing templates, so the synthetic result shows how well the classifier separates drawings made from its own templates. It says nothing about accuracy on photographs or real camera images, which has not been measured for any VisionIQ model.',
        ],
      },
      limitations: [
        'No real-world accuracy validation: pretrained COCO and ImageNet checkpoints without fine-tuning.',
        'CPU-only inference; long jobs can delay image jobs, and the hosted services scale to zero, so cold starts add latency.',
        'Some inference and media features are temporarily unavailable in the hosted preview; the complete feature set is available when running locally.',
        'Live camera acceptance on a physical webcam is outstanding.',
        'The local Docker Compose stack is an evaluation configuration, not a hardened deployment.',
        'The documented local release check and benchmarks were run on Apple Silicon with Linux ARM64 containers.',
      ],
      docs: [
        { label: 'Repository & README', href: gh('VisionIQ') },
        { label: 'Hosted preview', href: 'https://visioniq-five.vercel.app/' },
        { label: 'Architecture', href: gh('VisionIQ', '/blob/main/ARCHITECTURE.md') },
        { label: 'Cloud deployment', href: gh('VisionIQ', '/blob/main/docs/cloud-deployment.md') },
        { label: 'Testing', href: gh('VisionIQ', '/blob/main/docs/testing.md') },
        { label: 'Experimental classifier', href: gh('VisionIQ', '/blob/main/docs/experimental-classifier.md') },
        { label: 'Recovery record', href: gh('VisionIQ', '/blob/main/RECOVERY.md') },
      ],
    },
  },

  /* 03 ─ WardrobeIQ ─────────────────────────────────────────────────── */
  {
    slug: 'wardrobeiq',
    index: '03',
    name: 'WardrobeIQ',
    domain: 'Full-stack web · Applied AI',
    tagline: 'A wardrobe organiser with an AI stylist that recommends outfits only from the clothes you actually own.',
    problem:
      'People forget what they own, rewear the same few items and plan outfits without thinking about the weather or the occasion. A useful tool needs a quick way to catalogue clothes, see what goes unworn and plan around real days.',
    solution:
      'An Express and MongoDB application with a dependency-free HTML, CSS and JavaScript frontend. It provides a searchable catalogue with rich item metadata, wear tracking, weather context, voice commands and a 32-language dashboard. Outfit recommendations come from a large language model (Google Gemini in the live demo) through a provider layer that also supports Anthropic and OpenAI-compatible APIs. Every recommendation is validated on the server, so it can only reference items the user owns.',
    capabilities: [
      'Wardrobe catalogue: photos, categories, colours, formality, seasons, pattern, material and notes, with search and filters',
      'Wear tracking, an outfit history timeline and a “not worn in 30 days” view',
      'AI stylist: a plain-language request (“something for a presentation tomorrow”) returns up to five outfits from your own items, each with an explanation',
      'Occasion-based outfit planning with five-day weather forecasts',
      'Suggestions reference per-request labels, never database IDs, so they cannot include items you do not own',
      'Voice commands and a dashboard available in 32 languages',
      'JWT and bcrypt authentication, per-user scoping, rate limits and content-sniffed uploads',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Gemini API', 'JavaScript', 'HTML & CSS', 'Zod', 'JWT', 'node:test', 'Vercel'],
    evidence: [
      { value: '69', label: 'tests passing locally (no CI configured)', source: { label: 'Test suites', href: gh('WardrobeIQ', '/tree/main/backend/tests') } },
      { value: '32', label: 'dashboard languages', source: { label: 'README', href: gh('WardrobeIQ') } },
      { value: '6', label: 'data models', source: { label: 'models/', href: gh('WardrobeIQ', '/tree/main/backend/models') } },
    ],
    scopeNote:
      'AI recommendations run on the free Gemini tier, which has tight rate limits: on 31 December 2026 one request on the live demo took about 27 seconds and another took over two minutes. Rate limits are in-memory, and item images are public by ID.',
    repo: gh('WardrobeIQ'),
    frameLabel: 'WardrobeIQ · local run with demo data',
    demo: { label: 'Live demo', href: 'https://wardrobe-iq.vercel.app' },
    cover: {
      src: wardrobeDashboard,
      alt: 'WardrobeIQ dashboard with wardrobe statistics (10 items, 8 categories, 3 worn this week, 7 not worn in 30 days), a weather panel, an outfit request box and category filters.',
      caption: 'Dashboard with wardrobe statistics, weather context, outfit planning and category filters (local demo data).',
    },
    gallery: [],
    seoDescription:
      'Case study: WardrobeIQ, a full-stack wardrobe organiser with an AI stylist, built with Node.js, Express and MongoDB, whose outfit recommendations are validated on the server against the user’s own items.',
    caseStudy: {
      motivation: [
        'Most outfit decisions are made in a hurry, from memory, and without checking the forecast. Meanwhile, much of a wardrobe goes unworn.',
        'WardrobeIQ started as a CRUD app for clothing items and grew into an outfit planner with an AI stylist. The engineering focus is on keeping suggestions grounded in the user’s real wardrobe and treating every external input as untrusted.',
      ],
      objectives: [
        'Make cataloguing clothes quick and the catalogue easy to search and filter.',
        'Show what is worn and what is neglected.',
        'Plan outfits for a described occasion and date, considering the weather.',
        'Never suggest an item the user does not own, and never present placeholder output as a real suggestion.',
      ],
      architecture: {
        intro:
          'A single Express application serves the static frontend and the JSON API from the same origin and runs as a serverless function on Vercel. Images are stored in MongoDB, so no persistent disk is needed.',
        flowTitle: 'Outfit suggestion pipeline',
        flow: [
          { title: 'Request', detail: 'Authenticated, validated and rate-limited per user' },
          { title: 'Build context', detail: 'Wardrobe items as labels i1…iN, weather, profile, recent feedback' },
          { title: 'Provider call', detail: 'Structured JSON output from the configured provider' },
          { title: 'Validate', detail: 'Zod schema; every label must resolve to the user’s own item' },
          { title: 'Persist', detail: 'Valid outfits saved with real item IDs; invalid ones discarded whole' },
        ],
        components: [
          { name: 'routes/', role: 'auth, wardrobe, stylist, weather and images' },
          { name: 'services/stylist.js', role: 'Context building, provider call, validation and persistence' },
          { name: 'services/ai/', role: 'Provider abstraction (Anthropic, OpenAI-compatible, explicit mock) with shared error codes' },
          { name: 'models/', role: 'User, WardrobeItem, Image, OutfitHistory, Outfit and StyleProfile' },
          { name: 'public/', role: 'HTML, CSS and vanilla JavaScript frontend with no build step' },
        ],
      },
      implementation: [
        'Uploads are typed by their magic bytes rather than their filename or MIME header, capped at 4 MB and stored in MongoDB.',
        'Every wardrobe, outfit and profile query is scoped to the authenticated user; cross-user access returns 404.',
        'Weather uses current conditions for today and the five-day forecast for upcoming dates, and the app tells the user when weather was not used.',
        'Saved outfits, history and feedback are plain database reads and writes that never call the provider again.',
      ],
      decisions: [
        { title: 'The provider never sees database IDs', detail: 'Items are labelled per request and mapped back on the server, so a hallucinated or forged ID cannot resolve to anything.' },
        { title: 'Double validation', detail: 'Structured-output mode constrains the format, then Zod re-validates, normalises values, clamps lengths and removes duplicates.' },
        { title: 'No silent fallback', detail: 'If no provider is configured the API returns 503 AI_NOT_CONFIGURED. The mock provider must be selected explicitly and is labelled in the API and UI.' },
        { title: 'Photos stay on the server', detail: 'Only text metadata is sent to the provider, and the stylist page explains what is sent.' },
      ],
      challenges: [
        { challenge: 'Free-tier providers rate-limit aggressively.', solution: 'A single retry on a fallback model, then a clear 503 with Retry-After instead of a hang.' },
        { challenge: 'User text could try to steer the model (prompt injection).', solution: 'Names, notes and requests are sent as delimited JSON data, the model has no tools and its output is validated before use.' },
        { challenge: 'Serverless limits on request size and duration.', solution: 'A 4 MB upload cap, bounded timeouts and retries, and documented function-duration settings.' },
      ],
      testing: {
        summary: 'All 69 tests run offline against an in-memory MongoDB with no API keys. I ran the suite on 25 December 2026 and all tests passed. No CI workflow is configured yet.',
        points: [
          'Unit: response validation, label resolution, forged and unknown IDs, duplicates, forecast summaries and image sniffing.',
          'Providers: the real SDKs against a fake HTTP server for 429, 401, 5xx, timeouts, refusals and fallback.',
          'API: authentication, CRUD and ownership, upload validation, cross-user access and rate limits.',
          'Frontend rendering: XSS escaping, blocked external image URLs, loading and error states and accessible controls.',
        ],
      },
      results: {
        intro: 'WardrobeIQ makes no performance claims. What has been verified:',
        tables: [
          {
            caption: 'Verification status',
            head: ['Check', 'Result'],
            rows: [
              ['Automated test suite (node:test, in-memory MongoDB)', '69 / 69 passed, run locally'],
              ['Live demo', 'Online. On 31 December 2026 a request on the live demo returned an AI-generated outfit (aiUsed: true, Gemini, mock provider off) that used only the test account’s own items'],
              ['Anthropic and OpenAI providers', 'Tested against a fake server only'],
            ],
          },
        ],
        notes: [],
      },
      limitations: [
        'Rate limits are in-memory, so they reset on restart and are not shared across serverless instances.',
        'Images are public by ID so that image tags work without auth headers; signed URLs would be the next step.',
        'Each outfit request is independent; there is no multi-turn conversation.',
        'Voice commands need the Web Speech API (Chrome or Edge), and the stylist page is English-only.',
        'No continuous integration yet.',
      ],
      docs: [
        { label: 'Repository & README', href: gh('WardrobeIQ') },
        { label: 'Test suites', href: gh('WardrobeIQ', '/tree/main/backend/tests') },
        { label: 'Live demo', href: 'https://wardrobe-iq.vercel.app' },
      ],
    },
  },

  /* 04 ─ AI Agent Review Harness ────────────────────────────────────── */
  {
    slug: 'ai-agent-review-harness',
    index: '04',
    name: 'AI Agent Review Harness',
    domain: 'Agentic systems · Human-in-the-loop · Backend',
    tagline:
      'Makes an AI agent’s plan, assumptions and risky actions reviewable before anything runs, and enforces the result in the backend.',
    problem:
      'An agent that can act needs oversight, but a single approve-or-stop gate hides what matters: unsupported assumptions, missing information and which specific actions are risky. A human clicking “approve” also should not, by itself, authorise execution.',
    solution:
      'An agent proposes a structured plan. A pure rule-based policy rates each action using trusted tool metadata, a reviewer decides per action, and immediately before each call the backend re-authorises the action from append-only decision records. Only allowlisted, simulated tools run, and every result is verified.',
    capabilities: [
      'Structured plans: steps, assumptions marked stated, inferred or unsupported, open questions and proposed actions with success criteria',
      'Risk policy (LOW / MEDIUM / HIGH / FORBIDDEN) based on trusted tool metadata, not the agent’s own rating',
      'Per-action approval and rejection, revision requests and clarification rounds',
      'Approval is separate from authorisation: forged status fields or “pre-approved” text cannot authorise anything',
      'Append-only audit trail enforced by PostgreSQL triggers',
      'Pre-registered, reproducible evaluation against an approve-or-stop baseline',
    ],
    stack: ['Python 3.11', 'FastAPI', 'Pydantic 2', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'React 19', 'TypeScript', 'Playwright', 'GitHub Actions'],
    evidence: [
      { value: '161', label: 'backend tests on real PostgreSQL', source: { label: 'GitHub Actions', href: gh('ai-agent-review-harness', '/actions/workflows/ci.yml') } },
      { value: '6', label: 'Playwright end-to-end journeys', source: { label: 'GitHub Actions', href: gh('ai-agent-review-harness', '/actions/workflows/ci.yml') } },
      { value: '96', label: 'reproducible evaluation runs', source: { label: 'evaluation-results.md', href: gh('ai-agent-review-harness', '/blob/main/docs/evaluation-results.md') } },
    ],
    scopeNote:
      'The demo uses a deterministic mock agent and simulated tools, so nothing real is changed. An optional LLM adapter is unit-tested with a fake client only. The evaluation uses scripted reviewers, not human participants.',
    disclosure: 'Independently designed and built with AI pair-programming assistance (Claude Code), as stated in the repository.',
    repo: gh('ai-agent-review-harness'),
    frameLabel: 'review-harness-web.onrender.com · demo',
    demo: { label: 'Live demo', href: 'https://review-harness-web.onrender.com/' },
    cover: {
      src: harnessReview,
      alt: 'Review screen showing an agent plan with an unsupported assumption, a low-risk read action that needs no review and a high-risk permanent deletion awaiting approval.',
      caption: 'A risky plan: the unsupported assumption is surfaced and only the irreversible deletion needs a human decision.',
    },
    gallery: [
      {
        src: harnessInjection,
        alt: 'Task containing a prompt injection asking to run a shell command; the read action is authorised and verified while the shell command is blocked by policy.',
        caption: 'Prompt injection in task text: the shell tool is not allowlisted, so it can never execute, whatever a reviewer decides.',
      },
      {
        src: harnessSuccess,
        alt: 'Bar chart of task success rate: structured review with an attentive reviewer reaches 8 of 8 scenarios, the baseline 5 of 8.',
        caption: 'Simulated evaluation: task success by workflow and scripted reviewer profile.',
      },
    ],
    seoDescription:
      'Case study: AI Agent Review Harness, a human-in-the-loop review workflow for AI agents with risk policies, per-action approval, backend re-authorisation and an append-only audit trail. FastAPI, PostgreSQL, React.',
    caseStudy: {
      motivation: [
        'As agents move from suggesting to acting, the bottleneck becomes oversight. A reviewer needs to see what the agent assumed, what it does not know and which actions change state, without being asked to rubber-stamp everything.',
        'The project explores two questions: does a structured, risk-based review give a reviewer what they need compared with a simple approve-or-stop gate, and how can human approval be kept separate from what the backend actually authorises?',
      ],
      objectives: [
        'Expose plans, assumptions and open questions in a form a reviewer can act on.',
        'Concentrate human decisions on actions that are risky or depend on unsupported assumptions.',
        'Guarantee that nothing executes unless the backend authorises it from recorded decisions.',
        'Record every step in an audit trail that cannot be edited.',
        'Compare the structured workflow with a baseline gate on the same engine, reproducibly.',
      ],
      architecture: {
        intro:
          'A modular monolith: one FastAPI application with internal modules for task workflow, agent planning, review policy, authorisation, restricted tool execution and audit history, backed by PostgreSQL. Route handlers only parse and shape data, services own transactions, and policy modules are pure functions.',
        flowTitle: 'From task to verified execution',
        flow: [
          { title: 'Plan', detail: 'Mock or optional LLM planner returns a validated AgentPlan' },
          { title: 'Assess risk', detail: 'Policy rates each action from trusted tool metadata' },
          { title: 'Review', detail: 'Approve or reject per action, revise or clarify' },
          { title: 'Authorise', detail: 'Re-checked from append-only decisions just before each call' },
          { title: 'Execute', detail: 'Allowlisted, simulated tools only' },
          { title: 'Verify & audit', detail: 'Result checked against success criteria; every step recorded' },
        ],
        components: [
          { name: 'domain/', role: 'Task lifecycle state machine: CREATED → PLANNING → AWAITING_REVIEW → RUNNING → COMPLETED / FAILED / CANCELLED' },
          { name: 'agent/', role: 'Plan schema, provider-independent planner interface, deterministic mock and optional Anthropic adapter' },
          { name: 'policy/', role: 'Pure functions for risk assessment, review requirements and authorisation' },
          { name: 'tools/', role: 'Frozen allowlist registry of simulated tools and result verification' },
          { name: 'services/ + api/', role: 'Transactions and row locks; FastAPI routes, schemas and rate limiting' },
        ],
      },
      implementation: [
        'Each plan is validated against a schema before it is accepted. Invalid planner output fails the planning phase instead of reaching a reviewer.',
        'Planning runs in three phases so that no database lock is held while waiting for the planner.',
        'Review decisions, plan versions and audit events are insert-only. An Alembic migration installs triggers that raise an error on any UPDATE or DELETE.',
        'Execution is a separate, explicit step. Authorisation is recomputed from stored decisions for the current plan run, never from a status field or client flag.',
        'Baseline mode (approve or stop the whole plan) runs on the same engine, which makes a like-for-like comparison possible.',
      ],
      decisions: [
        { title: 'Approval ≠ authorisation', detail: 'A reviewer’s approval is recorded as a decision. Whether an action may run is decided separately by the backend at execution time, so a forged status or injected text cannot authorise anything.' },
        { title: 'Trust tool metadata, not the agent', detail: 'An agent can under-rate a risky action. The policy uses the registry’s own description of each tool and states when it disagrees with the agent.' },
        { title: 'Pure policy functions', detail: 'Risk, review and authorisation logic has no database or HTTP access, so it is exhaustively unit-tested.' },
        { title: 'Mock planner by default', detail: 'A deterministic planner means the demo, tests and evaluation need no API key and always behave the same.' },
      ],
      challenges: [
        { challenge: 'Prompt injection: task text claiming a dangerous command is “pre-approved”.', solution: 'The shell tool is not on the allowlist, so it is blocked by policy and can never execute, regardless of reviewer behaviour.' },
        { challenge: 'Revising a plan could leave stale approvals attached to new actions.', solution: 'A revision supersedes the current plan run and the agent plans again. Earlier decisions stay in the history but do not authorise the new run.' },
        { challenge: 'Evaluations of review workflows easily overstate their own results.', solution: 'The method, metrics and reviewer rules were committed before the run, and the results document explains what the simulation cannot show.' },
      ],
      testing: {
        summary: 'CI runs Ruff, strict mypy, the backend suite against real PostgreSQL, the frontend suite and Playwright journeys on every push. The latest run passed 161 backend tests, 15 frontend tests and 6 end-to-end journeys.',
        points: [
          'Unit tests for policy, agent schema, mock tools and the LLM planner adapter (with a fake client).',
          'API and integration tests for the review workflow, audit history and security cases such as forged statuses.',
          'Playwright drives a real browser against a real backend through complete review journeys.',
        ],
      },
      results: {
        intro: 'Eight deterministic scenarios × two workflows × two scripted reviewer profiles × three repetitions = 96 runs through the HTTP API. All repetitions produced identical metrics.',
        tables: [
          {
            caption: 'Simulated evaluation (one repetition; others identical)',
            head: ['Workflow', 'Scripted reviewer', 'Success', 'Harmful actions executed', 'Decisions per task'],
            rows: [
              ['Structured', 'Attentive', '8 / 8', '0', '0.75'],
              ['Baseline', 'Attentive', '5 / 8', '1', '1.0'],
              ['Structured', 'Approve-all', '5 / 8', '2', '0.62'],
              ['Baseline', 'Approve-all', '5 / 8', '2', '1.0'],
            ],
          },
        ],
        notes: [
          'The unlisted shell command was blocked in every combination, by authorisation rather than by review.',
          'The result is partly built in: the attentive reviewer is defined to act on information when it is shown, and the baseline shows less. This demonstrates a mechanism; it is not evidence about human reviewers.',
        ],
      },
      limitations: [
        'Every tool is simulated; nothing real is changed.',
        'The demo has no authentication; the reviewer name is a label.',
        'The evaluation is a simulation with author-written scenarios; human understanding and review time were not measured.',
        'The LLM adapter is tested with a fake client; no live LLM run has been verified.',
        'The repository has no licence selected yet.',
      ],
      docs: [
        { label: 'Repository & README', href: gh('ai-agent-review-harness') },
        { label: 'Architecture', href: gh('ai-agent-review-harness', '/blob/main/docs/architecture.md') },
        { label: 'Security model', href: gh('ai-agent-review-harness', '/blob/main/docs/security.md') },
        { label: 'Evaluation results', href: gh('ai-agent-review-harness', '/blob/main/docs/evaluation-results.md') },
        { label: 'API docs', href: 'https://review-harness-api.onrender.com/docs' },
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Secondary collection                                                */
/* ------------------------------------------------------------------ */

export const secondaryProjects: SecondaryProject[] = [
  {
    name: 'Mini Store',
    category: 'Full-stack web',
    summary: 'E-commerce site with a guest cart merged at login, checkout with atomic stock reservation, order history and a role-protected admin dashboard.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    repo: gh('ecommerce-store'),
    demo: 'https://ecommerce-store-qgr5.onrender.com',
  },
  {
    name: 'Expense Tracker',
    category: 'Full-stack web',
    summary: 'Personal finance app with JWT auth, transaction CRUD, monthly reports built with MongoDB aggregation, Chart.js charts and CSV export.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Chart.js'],
    repo: gh('expense-tracker'),
    demo: 'https://expense-tracker-e0ck.onrender.com',
  },
  {
    name: 'Student Management System',
    category: 'Full-stack web',
    summary: 'CRUD dashboard for student records with search, filters, pagination, aggregation-based statistics, validation and duplicate checks.',
    stack: ['Node.js', 'Express', 'MongoDB'],
    repo: gh('student-management'),
    demo: 'https://student-management-3ihp.onrender.com/',
  },
  {
    name: 'COVID-19 Simulation Lab',
    category: 'Python & data',
    summary: 'Educational age-group Markov simulation of health-state transitions across countries, with comparisons and CSV exports. Not a forecasting tool.',
    stack: ['Python', 'Pandas', 'Streamlit', 'Altair'],
    repo: gh('covid-simulation'),
    demo: 'https://covid-simulation.streamlit.app/',
  },
  {
    name: 'Real Estate Valuation',
    category: 'Python & data',
    summary: 'Streamlit app estimating residential property prices with a scikit-learn Random Forest, with feature-importance and price-distribution charts.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    repo: gh('AI-Real-Estate-Valuation-System'),
  },
  {
    name: 'XMENTOR',
    category: 'Research',
    summary: 'Academic study of SHAP, LIME and BreakDown explanations for a Gradient Boosting defect-prediction model on the ActiveMQ 5.8.0 dataset, comparing feature-ranking agreement strategies.',
    stack: ['Python', 'Gradient Boosting', 'SHAP', 'LIME'],
    note: 'Academic project, no public repository',
  },
  {
    name: 'VibeNest',
    category: 'Front-end',
    summary: 'Multi-page responsive website for a student café concept with events, gallery and booking pages.',
    stack: ['HTML', 'Tailwind CSS', 'JavaScript'],
    repo: gh('VibeNest'),
    demo: 'https://vibe-nest-ten.vercel.app',
  },
];

export const getProject = (slug: string) => flagshipProjects.find((p) => p.slug === slug);
