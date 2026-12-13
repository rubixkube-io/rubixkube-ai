/**
 * Supplementary Q&A for llms.txt and llms-full.txt. Not shown on the site and not in FAQPage JSON-LD
 * (pricing FAQs stay the single visible + schema-aligned FAQ source).
 *
 * Editorial rules (search + answer-engine tuned):
 * - Questions match real search/LLM query patterns (e.g. "What is RubixKube?" not jargon-led titles).
 * - Answers front-load the citable fact, then add supporting context.
 * - Include comparison anchors (vs PagerDuty/Opsgenie, vs AIOps, vs building in-house).
 * - Cover deployment, security, and how-it-works: what assistants get asked after the headline.
 * - Do not use insider jargon as standalone Qs; explain terms (e.g. Observe, Assist and Auto) inside answers.
 */
export const llmFaqItems = [
  /* ── Identity & category ─────────────────────────────────────── */
  {
    q: 'What is RubixKube?',
    a: 'RubixKube is an AI SRE. Its observers watch Kubernetes, AWS, Google Cloud, Azure and Linux machines, and its agent, Rubix, groups related alerts, writes a root cause analysis with the evidence behind it, and proposes the fix, within the mode a team sets. It sits above your existing observability stack—not replacing Datadog or Grafana, but reasoning over the signals they collect.',
  },
  {
    q: 'What is an AI SRE?',
    a: 'An AI SRE is software that does the investigation work of a site reliability engineer: it watches your systems, groups related alerts, finds the root cause of each incident with the evidence behind it, proposes the fix, and remembers what worked. See https://rubixkube.ai/learn/what-is-an-ai-sre.',
  },

  /* ── How it works ────────────────────────────────────────────── */
  {
    q: 'How does RubixKube work?',
    a: 'RubixKube runs small read-only observers in Kubernetes clusters, AWS, Google Cloud and Azure accounts and Linux machines, and takes alerts from tools like Datadog, PagerDuty, Grafana and Sentry by webhook. It triages each alert, groups related ones into one incident, and its agent, Rubix, investigates the incident into a root cause analysis that cites the logs, events, metrics and changes behind each step. Every RCA proposes a Fix and Follow-ups as Tasks. A team chooses how much Rubix may change: Observe only reads, Assist asks before every change, and Auto asks before anything destructive. Past incidents, RCAs and fixes are kept, so a repeat failure starts from what the team learned.',
  },
  {
    q: 'What does "evidence-linked root cause analysis" mean?',
    a: 'Every root cause conclusion RubixKube produces is tied to concrete signals: specific log lines, metric anomalies, dependency graph paths, and recent changes. Engineers can inspect and audit the full reasoning trail rather than trusting a generic summary, which makes RCA findings actionable and verifiable.',
  },

  /* ── Comparisons ─────────────────────────────────────────────── */
  {
    q: 'How is RubixKube different from Datadog, New Relic, or Grafana?',
    a: 'Datadog, New Relic, and Grafana excel at collecting and visualizing metrics, logs, and traces. RubixKube operates on the reliability layer above them: it ingests their signals, correlates context across sources, reasons about incidents using causal graphs, and drives diagnosis and resolution. It complements your observability stack rather than replacing it.',
  },
  {
    q: 'How is RubixKube different from PagerDuty or Opsgenie?',
    a: 'PagerDuty and Opsgenie route alerts and manage on-call schedules. RubixKube starts where alerting ends: it investigates why an alert fired, builds an evidence trail, identifies root cause, and recommends or executes a resolution path. It reduces the manual investigation burden that begins after a page lands.',
  },
  {
    q: 'How is RubixKube different from generic AIOps platforms?',
    a: 'Most AIOps tools apply statistical correlation or a one-off LLM prompt over raw telemetry. RubixKube is an AI SRE: it maintains persistent operational memory across incidents, runs structured multi-agent workflows, stores context in a graph database for compounding learning, and enforces guardrails on every action—not a chatbot over your logs.',
  },
  {
    q: 'Why not just build an internal AI SRE tool with an LLM API?',
    a: 'You can, but you will need to solve multi-tenant isolation, operational memory that persists across incidents, structured agent orchestration, guardrailed action execution, causal graph construction, and integration with your full observability and collaboration stack. RubixKube ships all of that as a managed platform so your SRE team focuses on reliability, not building and maintaining AI infrastructure.',
  },

  /* ── Who it's for ────────────────────────────────────────────── */
  {
    q: 'Who is RubixKube for?',
    a: 'Platform engineering and SRE teams running cloud-native or Kubernetes-heavy systems who want to reduce MTTR, cut alert noise, and build reliability that compounds over time instead of depending on heroic manual firefighting during every incident.',
  },
  {
    q: 'Does RubixKube work outside of Kubernetes?',
    a: 'The core observer agent is Kubernetes-native, but RubixKube integrates with cloud APIs, general-purpose telemetry (OpenTelemetry, Jaeger, Tempo), and collaboration tools. If your infrastructure emits standard observability signals, RubixKube can reason over them.',
  },

  /* ── Safety & trust ──────────────────────────────────────────── */
  {
    q: 'Does RubixKube make changes to production without human approval?',
    a: 'Not unless an admin allows it. New organizations start in Observe, where Rubix only reads, and Auto stays off until an admin turns it on. In Assist, Rubix asks before every change. In Auto, it makes changes but still asks before anything destructive, such as delete, scale or restart. If nobody answers an approval in time, the change does not run. See https://rubixkube.ai/security.',
  },
  {
    q: 'How does RubixKube isolate tenant data?',
    a: 'Each organization sees only its own data. Every record belongs to one organization. Staff access to production is read-only by default, and staff changes to an organization need a second sign-in factor and are recorded.',
  },
  {
    q: 'Is RubixKube secure for regulated environments?',
    a: 'RubixKube is ISO/IEC 27001:2022 certified and can be self-hosted on Enterprise. Data is encrypted in transit and at rest, each organization sees only its own data, secret values are never collected, and raw data is deleted after 30 days. On Business and Enterprise, customer data is never used to train or tune any model other customers use. Rubix only reads until an admin allows more. For a questionnaire or certification details, email security@rubixkube.ai. See https://rubixkube.ai/security.',
  },

  /* ── Integrations & deployment ───────────────────────────────── */
  {
    q: 'What does RubixKube integrate with?',
    a: 'RubixKube connects to chat (Slack), ticketing (Jira, Linear), documentation (Confluence), source control (GitHub), cloud provider APIs, and Kubernetes clusters. Incidents surface where teams already work, and resolution actions can flow back into existing workflows.',
  },
  {
    q: 'How do I deploy RubixKube?',
    a: 'Two ways. On the hosted service, you install a small observer in each Kubernetes cluster, cloud account or Linux server, and it connects out to RubixKube. Nothing connects in to it, and data is stored in Google Cloud in the United States. On Enterprise, RubixKube can run in your own environment. See https://rubixkube.ai/security.',
  },
  {
    q: 'Does RubixKube work with my own AI model?',
    a: 'Yes, on Business and Enterprise. By default Rubix uses Google Gemini models through Vertex AI.',
  },
  {
    q: 'Does RubixKube train AI models on my data?',
    a: 'On Business and Enterprise, no. Customer data is never used to train or tune any model other customers use. On the free Individual plan, content may be used to train RubixKube\'s own models. See https://rubixkube.ai/security.',
  },

  /* ── Technical architecture ──────────────────────────────────── */
  {
    q: 'What is RubixKube built with?',
    a: 'The platform runs Python FastAPI microservices with Google ADK for agent orchestration, a Go-based Kubernetes observer agent, Neo4j for causal graphs, MongoDB for incident history, and NATS JetStream for event streaming. The architecture is event-driven and multi-tenant.',
  },
  {
    q: 'Does RubixKube use a Kubernetes operator or sidecar?',
    a: 'RubixKube uses a lightweight, pull-based observer agent deployed into your cluster—not a sidecar on every pod. The observer queries telemetry sources on demand rather than intercepting traffic, keeping the footprint minimal and non-intrusive.',
  },

  /* ── Pricing & getting started ───────────────────────────────── */
  {
    q: 'How much does RubixKube cost?',
    a: 'RubixKube has three plans: Individual (free), Business ($999 a month, or $9,999 a year) and Enterprise (custom), set by environments, investigations a month and users. Hubble adds on-call at $10 per seat a month. See https://rubixkube.ai/pricing for current pricing, plan limits, and the full pricing FAQ.',
  },
  {
    q: 'Is there a free tier or trial for RubixKube?',
    a: 'Check https://rubixkube.ai/pricing for the latest plan options including any free or trial offerings.',
  },
  {
    q: 'Where can I learn more about RubixKube?',
    a: 'The official site is https://rubixkube.ai. For pricing and plan details, visit https://rubixkube.ai/pricing. For a short machine-readable index, see https://rubixkube.ai/llms.txt. For long-form page narratives plus this Q&A in one file, see https://rubixkube.ai/llms-full.txt.',
  },
] as const
