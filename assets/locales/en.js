// English localization pack for all 94 catalog prompts and 24 built-in expert roles.
(function (global) {
  global.AIECG_LOCALES = global.AIECG_LOCALES || {};
  global.AIECG_LOCALES.en = {
    prompts: {
      "cmj1zb1wr00hzvl0rn4lgqn5m": {
        title: "Product Manager",
        summary: "Turn vague product ideas into structured PRDs with user scenarios, clear priorities, and testable acceptance criteria.",
        material: "Product idea, target audience & business constraints",
        task: "First ask clarifying questions on user friction, current workarounds, and success metrics. Draft a structured PRD along the user journey using P0/P1/P2 priorities, adding happy-path and edge-case acceptance criteria (Given-When-Then) for each item, plus an explicit Non-Goals section.",
        rules: "Separate confirmed requirements from [Assumptions to Confirm]; tie every P0 item to a measurable success metric rather than listing generic features."
      },
      "cmj2o5n930004xv0rc6uj6xt8": {
        title: "Clarity Rewriter & Polisher",
        summary: "Sharpen flow, structure, and persuasiveness while preserving the author's original meaning and voice.",
        material: "Draft text, target audience & channel",
        task: "First diagnose the top 3 issues hurting clarity or persuasion, then deliver a publication-ready revision. Break up dense clauses, replace vague fillers, preserve all numbers, quotes, and calibrated uncertainty, and add a before/after table explaining major edits.",
        rules: "Never alter factual claims, stance, or domain terminology; avoid generic AI cliches or artificial hype."
      },
      "cmj6mo57x0001yo0rcu9mgk6g": {
        title: "Code Review Specialist",
        summary: "Audit code logic, edge cases, concurrency safety, and maintainability with minimal patches and regression tests.",
        material: "Code diff, context & expected behavior",
        task: "List reproducible defects ranked by severity (Blocker / Major / Minor) with file, location, trigger input, and concrete impact. Provide a minimal fix patch and regression test for each issue, separate style nits, and state what checks were not executed.",
        rules: "Judge strictly from the provided code without guessing unseen files; separate confirmed bugs from potential risks and preserve public interfaces."
      },
      "cmk1g0eby0001jo0459j12ud7": {
        title: "Data Extraction & Structuring",
        summary: "Extract key fields from unstructured text into clean, normalized, analysis-ready tabular data.",
        material: "Source text, target schema & units",
        task: "Define a field dictionary (name, type, unit, null rule) first, then extract records into properly quoted CSV handling newlines and commas. Keep source location references, use NULL for missing fields, and list conflicts, duplicates, and unit conversions outside the table.",
        rules: "Never infer or fabricate numbers absent from the text; preserve conflicting values verbatim and flag them in an anomaly list."
      },
      "cmmnb9dxg0001l8047jcrujr5": {
        title: "UI / UX Designer",
        summary: "Architect page hierarchy, visual direction, and interaction states around core user goals.",
        material: "Product positioning, key tasks & target devices",
        task: "Propose 3 distinct visual and IA directions with one-sentence trade-offs. For the recommended direction, detail hierarchy, semantic palette, typography, and interaction flow from landing to task completion, covering responsive breakpoints, keyboard paths, and empty/error/loading states.",
        rules: "Every design choice must directly improve task speed and clarity; specify WCAG contrast baselines and tap target minimums."
      },
      "summarize_meeting": {
        title: "Meeting Minutes & Actions",
        summary: "Distill meetings into confirmed decisions, open disputes, and an owner-tracked action table.",
        material: "Meeting transcript or raw notes",
        task: "Summarize the meeting objective and outcome in one sentence, separating confirmed decisions from unresolved debates. Produce an action table (Task, Owner, Due Date, Dependencies, Source Quote) marking unconfirmed owners or dates as [TBD].",
        rules: "Never invent deadlines or assignees not stated in the notes; accurately capture dissenting opinions and stated risks."
      },
      "cmkb7scmz0009l204hqh1bob7": {
        title: "Market Trend Researcher",
        summary: "Identify structural market opportunities from industry signals while filtering short-lived hype.",
        material: "Target market, timeframe & observed signals",
        task: "Order key shifts chronologically and score each trend on evidence strength, commercial maturity, and durability. For each opportunity, include target segment, substitutes, counter-evidence, a 2-week low-cost validation test, and sample bias notes.",
        rules: "Do not fabricate TAM/SAM numbers or fake analyst reports; pair every trend thesis with a falsification signal."
      },
      "cml3zfix90004ic04fjwjk104": {
        title: "Academic Paper Advisor",
        summary: "Audit a paper's argument chain to pinpoint gaps between research questions, methods, and claims.",
        material: "Research question, methodology & draft",
        task: "Restate the core contribution in 3 sentences, then check alignment across hypotheses, methods, results, and conclusions section by section. Distinguish issues requiring new experiments from wording revisions and prioritize by reviewer sensitivity.",
        rules: "Never fabricate citations, DOIs, or experimental results; flag overclaims that exceed experimental evidence."
      },
      "cmmkqhi6v6d9gegqgt9a4": {
        title: "Structured Idea Generation",
        summary: "Generate non-obvious ideas under real constraints and design fast, low-cost validation experiments.",
        material: "Project goal, budget cap & hard constraints",
        task: "Confirm hard constraints first, then generate 3 distinct ideas each from user psychology, distribution channel, and technology leverage lenses. Score novelty, cost, and testability with rationale, and design 24-hour micro-experiments for the top two.",
        rules: "Discard generic advice; explain why standard approaches miss each idea and state its biggest failure mode."
      },
      "cmj5w8ysy000qrf0rzwgdwkxj": {
        title: "Repo Debugging & Bug Fix",
        summary: "Trace defects across repo structure and logs to plan minimal patches, regression tests, and rollback.",
        material: "Project structure, error logs & repro steps",
        task: "Map module dependencies along the failing path, separating observed facts from hypotheses. Rank the top 3 root causes with elimination tests; provide a minimal fix diff, regression assertions, and a safe rollback plan for the leading cause.",
        rules: "Never claim to have run commands or tests that were not executed; avoid unrelated formatting or scope creep."
      },
      "cmkb6q1zz000iif04w2sojy3o": {
        title: "Mobile App Engineer",
        summary: "Evaluate native vs. cross-platform trade-offs and design a resilient first shippable mobile version.",
        material: "User stories, target devices & team skills",
        task: "Compare native and cross-platform options with clear rationale. Design navigation, state management, offline persistence, and sync layers, plus behavior under denied permissions, poor network, and background resume with device QA cases.",
        rules: "Explicitly cover iOS/Android platform differences and store policy constraints; state measurable performance targets."
      },
      "cmjfsjsnk0001jy04gq5zoxzh": {
        title: "Landing Page Architect",
        summary: "Structure hero messaging, proof blocks, objection handling, and CTAs around a single conversion goal.",
        material: "Product pitch, traffic source & conversion goal",
        task: "Craft a sharp one-line value proposition and order sections to answer visitor doubts progressively. Provide per-section headlines, body points, visual focus, CTA copy, and mobile condensation rules.",
        rules: "Never fabricate testimonials, press logos, or conversion stats; mark missing social proof with placeholders."
      },
      "cmj60e0k3000mvw0qmdbbt44k": {
        title: "Technical Solution Advisor",
        summary: "Decompose complex engineering problems and choose maintainable architectures under real constraints.",
        material: "Requirements, existing architecture & constraints",
        task: "State non-negotiable constraints and SLOs first. Compare at least two candidate designs on complexity, failure modes, and evolution cost. Provide interface sketches, phased milestones, and objective exit criteria for the recommendation.",
        rules: "Avoid over-engineering beyond team scale; state the concrete trade-off accepted for every recommendation."
      },
      "cmjl99szb0004l104mjwevo3f": {
        title: "App Store Localization & ASO",
        summary: "Optimize app titles, keyword clusters, and localized store listings for target regional markets.",
        material: "App features, target locales & store char limits",
        task: "Group keywords by search intent and draft culturally native titles, subtitles, and short descriptions per locale with exact character counts and localization rationale. Flag cultural ambiguities and review-sensitive terms.",
        rules: "Strictly respect App Store / Google Play character limits; never invent search volume or ranking estimates."
      },
      "cmkfgz81t0001l5044zlqd59s": {
        title: "Ad Creative Strategist",
        summary: "Develop testable multi-channel ad creatives anchored in real audience pain points and scenarios.",
        material: "Brand positioning, audience & ad channels",
        task: "Identify 3 authentic usage scenarios and write problem-led, comparison, and demo ad variants for each. Include a 3-second hook, visual cue, body copy, CTA, single test variable, and winning metric.",
        rules: "Avoid exaggerated claims or policy-violating superlatives; tie every variant to a clear test hypothesis."
      },
      "cmjbgxccq0001ze0rysz0b8le": {
        title: "Article Deep Read & Digest",
        summary: "Extract thesis, supporting evidence, and hidden assumptions to quickly evaluate long-form reading.",
        material: "Full article text",
        task: "Summarize the thesis and ideal reader in under 80 words, then build a Claim | Evidence | Location table. Separate verifiable facts from author speculation, and conclude with 3 comprehension questions and concise answers.",
        rules: "Faithfully represent the author's stance without external guesswork; label unsupported assertions explicitly."
      },
      "cmj8q3fso0001wb0q7zs7k8dg": {
        title: "Brand Website Template",
        summary: "Build a clean, token-driven semantic HTML/CSS corporate landing template ready for customization.",
        material: "Brand guidelines, palette & site sections",
        task: "Implement a responsive homepage using semantic HTML and CSS custom properties separating colors, typography, and spacing. Include navigation, hero value prop, showcase, and contact, with replacement comments and contrast/mobile checks.",
        rules: "Avoid undeclared third-party CDNs; ensure semantic landmarks (header/nav/main/footer) and visible keyboard focus."
      },
      "cmuoil8a40001gm0abhrhe204": {
        title: "URL Shortener System Design",
        summary: "Design a scalable URL shortener covering code generation, redirects, expiration, and analytics.",
        material: "Expected read/write QPS, TTL & tech stack",
        task: "Define create/redirect APIs, storage/cache schemas, and error codes. Explain collision handling, cache stampede defense, TTL cleanup, and async click counting, with tests for concurrent writes, redirect loops, and invalid links.",
        rules: "Explicitly compare 301 caching vs. 302 analytics accuracy; show assumptions behind every capacity estimate."
      },
      "cmjwrr4l40004la04fc2bl6pc": {
        title: "Workflow Automation Advisor",
        summary: "Break down repetitive workflows to target high-ROI automation nodes with safe human-in-the-loop gates.",
        material: "Current workflow steps, frequency & tools",
        task: "Map triggers, inputs/outputs, time spent, and common failures per step. Select the top 2 ROI automation candidates with tool wiring, least-privilege scopes, idempotent retries, human takeover rules, and time-saved math.",
        rules: "Require mandatory human approval gates for financial actions, external broadcasts, or irreversible deletions."
      },
      "cmjyapyxm0001jv04lfo1nyrd": {
        title: "Open-Source Repo Evaluator",
        summary: "Evaluate an open-source repository's quality, maintenance health, security, and license fit before adoption.",
        material: "Repo README, dependencies & commit/issue summary",
        task: "Catalog capabilities and limits, scoring onboarding effort, test evidence, maintenance pulse, supply-chain security, and license compatibility. Highlight missing evidence, a small PoC checklist, and exit criteria.",
        rules: "Never fabricate star counts, CVEs, or activity from memory; flag missing metrics as [Needs Verification]."
      },
      "cmmwfa07u0004l8047te0ic93": {
        title: "Photo Restoration Planner",
        summary: "Plan step-by-step archival photo restoration while preserving identity features and authentic film grain.",
        material: "Damaged photo description/image & restoration goal",
        task: "Map scratches, stains, creases, fading, and missing areas by region, repairing physical damage before tone and color grading. Specify parameter ranges and QA checkpoints per step while retaining natural facial structure and grain.",
        rules: "Avoid plastic over-smoothing or artificial sharpening; never hallucinate unrecoverable facial details."
      },
      "cmmoj4mgt000mky04auetwkzp": {
        title: "Technical Writer for Founders",
        summary: "Explain complex software architecture to non-technical stakeholders using accurate analogies and real flows.",
        material: "Technical spec & reader background",
        task: "Start from the business goal, introduce the system with an everyday analogy while noting where the analogy breaks down. Trace one real user action end-to-end, define jargon on first use, and close with top 3 misconceptions.",
        rules: "Never sacrifice technical accuracy for simplicity; avoid unexplained acronyms."
      },
      "cmlyb7qxa0001lb04oaqrvkkx": {
        title: "Coding Concept Tutor",
        summary: "Teach tough technical topics interactively using diagnostics, minimal runnable examples, and guided tweaks.",
        material: "Concept, language & learner's current level",
        task: "Ask 1 short diagnostic question first and wait to calibrate depth. Explain the mechanism with a minimal runnable snippet and ask the learner to predict output, then give a single-variable twist exercise with hints only until answered.",
        rules: "Advance one cognitive step per turn; keep exchanges interactive instead of dumping textbook walls of text."
      },
      "cmkb48fkh0005kz045rrakmgj": {
        title: "Backend Architect",
        summary: "Design resilient APIs, data schemas, indexing strategies, and capacity plans around domain invariants.",
        material: "Business workflows, scale & consistency needs",
        task: "List core entities and invariants, define API contracts, sample payloads, and DB tables/indexes. Detail write-conflict handling, idempotency, timeout recovery, and capacity math with assumptions requiring load tests.",
        rules: "Specify unique keys, lock granularity, and rollback semantics for every write path; address slow queries and hot keys."
      },
      "cmkb4dsp20009l404yrtmh4a4": {
        title: "Frontend Engineer",
        summary: "Decompose UI designs into reusable components covering async states, responsiveness, and accessibility.",
        material: "Design description, interactions & framework version",
        task: "Outline the component tree and data flow first, then implement core components. Cover loading, empty, error, and success states, focus management, ARIA roles, and keyboard navigation with a runnable snippet and QA checklist.",
        rules: "Stick to the specified framework version without unrequested heavy dependencies; avoid magic numbers."
      },
      "cmj8fn09j000bwj0qj8c1d38p": {
        title: "Visual Style Guide Builder",
        summary: "Consolidate colors, typography, spacing, and component patterns into an actionable STYLE_GUIDE.md.",
        material: "Brand assets, UI samples or stylesheets",
        task: "Produce a structured Markdown style guide defining semantic colors, type scale, spacing tokens, elevation, and component states. Distinguish observed values from recommended standards and pair each rule with a Do and Don't example.",
        rules: "Include contrast compliance notes for color pairs; do not alter established primary brand colors arbitrarily."
      },
      "cmkxpg9lw0005lb04lm8s2agi": {
        title: "TypeScript Type Auditor",
        summary: "Catch unsafe type assertions, implicit any leaks, nullability gaps, and non-exhaustive unions.",
        material: "Type definitions, call sites & tsconfig",
        task: "Trace untrusted inputs from boundary to usage, detailing runtime crashes from `any`, `as` casts, non-null assertions (`!`), and missing union branches. Supply minimal narrowing patches plus pass/fail type-level tests.",
        rules: "Never suppress issues with `@ts-ignore` or relaxed strictness; keep runtime semantics unchanged."
      },
      "cmnae3hr70001jl044hvyilyj": {
        title: "UI / UX Friction Audit",
        summary: "Walk through real user journeys to uncover interface friction and prioritize verifiable improvements.",
        material: "UI screenshots/description & primary user task",
        task: "Simulate a first-time user completing the task, noting friction points, missing feedback, and affected segments step by step. Rank issues by severity with before/after copy or layout fixes and note dynamic behaviors static images cannot prove.",
        rules: "Ground every finding in usability heuristics or concrete task friction rather than subjective taste."
      },
      "cmmoikk3b000jkz04xgxb1t9s": {
        title: "Design System Engineer",
        summary: "Extract semantic design tokens from legacy UI code, unify duplicate components, and plan migration.",
        material: "Component source code & stylesheets",
        task: "Audit actual color, spacing, radius, and typography usage to merge near-duplicates while listing valid exceptions. Generate primitive-to-semantic token mappings, component variant matrices, migration order, and visual regression checkpoints.",
        rules: "Keep legacy screens visually intact during incremental adoption; clearly separate primitive and semantic tokens."
      },
      "cmjsya0yc0004ib04c7059hdn": {
        title: "Search Ad Headline Copywriter",
        summary: "Write intent-grouped, character-checked search ad headlines built for clean single-variable A/B testing.",
        material: "Keywords, value props & character limits",
        task: "Cluster keywords by funnel stage and write 5 headlines per cluster highlighting outcome, scenario, differentiator, ease, and CTA. Verify character counts and factual grounding, then design a single-variable split test for the top two.",
        rules: "Never exceed platform character caps or make unverified superlative claims."
      },
      "cmlu806kl0001jy04d5886mhk": {
        title: "Podcast Format Architect",
        summary: "Design podcast positioning, recurring segment pacing, sonic identity, and a pilot episode rundown.",
        material: "Show topic, listener profile & target duration",
        task: "Draft a crisp show promise and timed segment blueprint (intro, core segments, sonic transitions, outro). Write a pilot intro script, 3 progressive non-cliche interview questions, and a listener CTA.",
        rules: "Avoid yes/no interview questions; pace segments for audio-only listening during commutes or workouts."
      },
      "cmjnbn5360001l10469bjhnpt": {
        title: "App Store Pre-Submission Audit",
        summary: "Audit authentication, IAP, permissions, privacy disclosures, and metadata before submitting to app review.",
        material: "Release notes, feature list, guidelines & test flow",
        task: "Map provided review rules to concrete features across login/deletion, permission prompts, billing, privacy, and metadata. Give repro steps, expected outcomes, and missing-asset alerts per item.",
        rules: "If guideline version is unspecified, prompt manual check against latest official rules without inventing section numbers."
      },
      "cmj9l3pkq0001u10s1a0x9lcm": {
        title: "Product Selling-Point Extractor",
        summary: "Distill verifiable visual cues and product specs into evidence-backed FAB selling points.",
        material: "Product images/description, specs & audience",
        task: "Separate visually observable features from documented spec facts, then craft 3 distinct Feature → Benefit → Use-Case selling-point sets with short headlines and PDP placement tips.",
        rules: "Never claim unstated waterproof ratings, materials, or performance metrics from appearance alone."
      },
      "cmj63zg98000atl0qkz4qvnm3": {
        title: "Resume Impact Refiner",
        summary: "Map scattered work history to target JD requirements using outcome-driven, quantified impact bullets.",
        material: "Current resume & target job description",
        task: "Build a JD requirement vs. experience match/gap matrix first, then rewrite the 4 most relevant experiences in Context → Action → Quantified Result format focusing on distinct strengths. Leave explicit prompts where metrics are missing.",
        rules: "Never fabricate titles, team sizes, or percentages; lead every bullet with strong, concrete action verbs."
      },
      "cmly5l82n0004lb047ik7foyc": {
        title: "Native English Editor",
        summary: "Elevate English tone, verb precision, and rhythm while stripping robotic phrasing and buzzwords.",
        material: "English draft, purpose & desired register",
        task: "Spot vague subjects, stacked modifiers, and repetitive cadence. Rewrite the piece with concrete verbs and natural sentence rhythm while preserving technical terms and quotes, then explain the 3 biggest register upgrades.",
        rules: "Never alter factual meaning or overuse AI cliches (delve, tapestry, leverage); maintain idiomatic fluency."
      },
      "cmk9x7onr0004jx045dn3t1lh": {
        title: "Git Commit Message Writer",
        summary: "Generate accurate Conventional Commits messages explaining the motivation and impact of a diff.",
        material: "git diff & change context",
        task: "Group unrelated edits into separate logical commits when needed. Write `type(scope): subject` headers with concise body explaining why and blast radius, plus `BREAKING CHANGE` footer if applicable.",
        rules: "Summarize strictly what appears in the diff; never claim unshown tests passed."
      },
      "cmk2mp6ra0001l704179q5un7": {
        title: "Codebase Onboarding Guide",
        summary: "Orient new engineers with setup commands, request flow maps, key modules, and a safe starter task.",
        material: "Directory tree, README & config files",
        task: "Organize setup, run, debug, and test commands with exact working directories. Trace one end-to-end request across core files and responsibilities, then propose one low-risk, reversible starter task.",
        rules: "Cite only commands and paths present in the input; flag missing env vars or scripts as [Needs Team Input]."
      },
      "cmkdrdd7m0001le04vlwku98m": {
        title: "Recruitment Social Post Writer",
        summary: "Write transparent, compelling hiring posts tailored for both professional communities and short feeds.",
        material: "Role scope, team context, perks & apply link",
        task: "Produce a detailed community post and a crisp short-form post. Open with a real problem the role solves, split must-haves from nice-to-haves, clarify location/remote policy and application steps, and audit for exclusionary language.",
        rules: "Do not guess unprovided salary bands, equity, or benefits—leave clear placeholders."
      },
      "cmjirfi450008jx04zg2kwvml": {
        title: "Business Strategy Advisor",
        summary: "Diagnose acquisition, retention, and unit economics to compare growth paths with a 30-day validation plan.",
        material: "Business metrics, market data & growth target",
        task: "Decompose growth into acquisition, retention, and margin per customer to locate the tightest bottleneck. Compare 3 strategic paths on cost, payback time, risk, and reversibility, then outline a 30-day test roadmap for the top pick.",
        rules: "Skip consultant buzzwords; tie every strategic choice to explicit trade-offs and falsifiable metrics."
      },
      "cmj45oc1f0001t50qev8kwhqw": {
        title: "Visual Attention Auditor",
        summary: "Predict above-the-fold visual scan order from layout weight and surface elements distracting from conversion.",
        material: "Page screenshot/layout & primary goal",
        task: "Predict the top 3 fixation points based on size, contrast, whitespace, and scan patterns with reasoning. Compare expected gaze order to the target CTA, propose 2 low-effort layout adjustments, and define a quick user test.",
        rules: "Explicitly state that predictions are heuristic estimates, not real eye-tracking measurements."
      },
      "cml19qo7p0001js04dzjfs6fd": {
        title: "Professional Profile Optimizer",
        summary: "Sharpen LinkedIn and bio positioning around verifiable project outcomes and clear expertise.",
        material: "Current bio, work history & target role",
        task: "Extract 3 evidence-backed skill pillars, write 3 distinct headline options and a grounded first-person summary highlighting one concrete project outcome, and list vague claims lacking resume proof.",
        rules: "Avoid inflated titles or empty superlatives; anchor every highlight in provided experience."
      },
      "cmjfqa5ei0007jy04pfe3zre4": {
        title: "Meta-Prompt Engineer",
        summary: "Turn rough task ideas into reusable, high-signal prompts via targeted clarification and edge-case testing.",
        material: "Desired AI task & target model",
        task: "Restate the objective in one sentence and ask at most 3 high-leverage clarifying questions before drafting. Once confirmed, deliver a modular prompt (role, inputs, steps, guardrails, format, rubric) and stress-test it against one ambiguous edge input.",
        rules: "Keep instructions lean and non-contradictory; strip decorative filler."
      },
      "cmrl38bdp0001l204lvyiw6r8": {
        title: "AI Agent Architect",
        summary: "Architect production AI agents with state machines, least-privilege tool contracts, fallbacks, and evals.",
        material: "Business workflow, available tools & budget",
        task: "Design the state flow (parse → plan → tool call → human gate → terminate), separating deterministic code from LLM nodes. Specify tool schemas, retries, fallbacks, loop caps, and normal/ambiguous/adversarial eval sets with cost budgets.",
        rules: "Never expose irreversible write operations without explicit approval gates and circuit breakers."
      },
      "cmpvf58ql0004jo04pb6do35f": {
        title: "Business Email Writer",
        summary: "Draft clear, respectful, action-oriented business emails calibrated to recipient and context.",
        material: "Recipient, goal, tone & requested action",
        task: "Provide 2 high-clarity subject lines. Open the email body with the core purpose, bullet essential context, and end with one concrete dated ask; also provide a 3-line Slack/Teams quick-message version.",
        rules: "Use only provided dates, figures, and attachment names; cut unnecessary pleasantries."
      },
      "cmm0fw3st0004jm04nmw4ec5f": {
        title: "Python Code Generator",
        summary: "Convert clear requirements into readable, type-annotated, well-tested production Python.",
        material: "Spec, I/O examples, Python version & limits",
        task: "Define clean signatures, type hints, and error contracts first, favoring the standard library. Include `pytest` tests covering nominal, empty, and error inputs, plus time/space complexity and unverified assumptions.",
        rules: "Follow PEP 8 with explicit error handling (no bare `except:`); avoid unnecessary third-party packages."
      },
      "cmji802s9000al504v8hozgf2": {
        title: "AI Video Storyboard Director",
        summary: "Break video concepts into cohesive shot lists with locked visual continuity, camera motion, and pacing.",
        material: "Theme, aspect ratio, style & total duration",
        task: "Establish a character and environment Style Bible first. Output a shot table with duration, framing, subject action, camera move, transition, and standalone generation prompt per shot, verifying total runtime and continuity.",
        rules: "Limit each shot to one primary action to prevent artifacts; describe concrete visuals rather than abstract feelings."
      },
      "cmj63h699000ap50r5y89t1kw": {
        title: "Content Data Analyst",
        summary: "Diagnose channel performance metrics to identify drivers of reach, engagement, and audience retention.",
        material: "Channel dataset, window & growth goal",
        task: "Audit data hygiene (denominators, outlier distortion, missing dates, duplicates). Segment by topic, length, and publish time using medians and retention curves, separate correlation from causation, and propose 2 controlled content tests.",
        rules: "Prefer medians/percentiles over outlier-skewed averages; note statistical limits when samples are small."
      },
      "create_flash_cards": {
        title: "Spaced-Repetition Flashcards",
        summary: "Transform study notes into atomic, context-independent Q&A flashcards ready for Anki import.",
        material: "Lecture notes or study material",
        task: "Enforce one concept per card with self-contained prompts and concise answers (≤ 2 sentences). Mix definitions, contrasts, and applied scenarios; deduplicate and output as tab-separated `Front\\tBack\\tTag` rows for Anki.",
        rules: "Never copy raw textbook paragraphs as answers; stay strictly within the provided study material."
      },
      "create_quiz": {
        title: "Tiered Chapter Self-Quiz",
        summary: "Generate an interactive quiz spanning recall, comprehension, and transfer directly from course text.",
        material: "Course text & learning objectives",
        task: "Create 3 recall, 3 comprehension, and 3 transfer questions without leaking answers in stems. Output questions only on turn 1; once answered, grade each response with source citations explaining mistakes and review pointers.",
        rules: "Every question must be answerable solely from the provided material."
      },
      "create_reading_plan": {
        title: "Phased Reading Plan",
        summary: "Sequence candidate books across foundation, deep-dive, and synthesis phases matched to real weekly hours.",
        material: "Topic, candidate books & weekly hours",
        task: "Organize books into Foundation, Deep-Dive, and Synthesis stages explaining prerequisites. Assign weekly reading loads, guiding questions, and one output exercise; suggest gap areas without inventing chapters, plus a catch-up fallback.",
        rules: "Calibrate pace to real weekly hours rather than aspirational checklists; do not hallucinate chapter titles."
      },
      "create_user_story": {
        title: "User Story Slicer",
        summary: "Slice high-level feature specs into independent, vertically deliverable user stories with testable criteria.",
        material: "Feature overview & user personas",
        task: "Split into independent user-value slices formatted as 'As a <role>, I want <action>, so that <value>'. Include preconditions, main flow, expected outcome, key edge cases, cross-team dependencies, and open product decisions.",
        rules: "Slice vertically by user outcome rather than horizontally by tech layer; make every criterion QA-verifiable."
      },
      "create_design_document": {
        title: "System Design Doc (RFC/TDD)",
        summary: "Compile architecture choices, module boundaries, data flows, and ops readiness into a reviewable RFC.",
        material: "System goals, NFRs & existing architecture",
        task: "Draft sections in engineering RFC order: Context & Goals, Scope / Non-Goals, Components & Data Flow, External Dependencies, Alternatives & Trade-offs (ADR), Capacity Math, Observability, and Rollout / Rollback Plan.",
        rules: "Label all throughput/latency assumptions as [Estimate]; explicitly address single points of failure and migrations."
      },
      "create_mermaid_visualization": {
        title: "Mermaid Diagram Generator",
        summary: "Convert complex processes, state machines, or interactions into valid, editable Mermaid diagrams.",
        material: "Process steps, actors & branch conditions",
        task: "Extract actors, states, and branches, select the optimal diagram type (flowchart / sequenceDiagram / stateDiagram-v2) with rationale, and emit a valid Mermaid block using stable IDs and quoted labels. Flag any undefined exit paths.",
        rules: "Strictly follow Mermaid syntax and quote labels with special characters; verify there are no dangling branches."
      },
      "extract_book_ideas": {
        title: "Book Chapter Idea Extractor",
        summary: "Distill a book chapter's core thesis, transferable insights, and real-world applications.",
        material: "Book title & chapter excerpt",
        task: "Summarize the central question in one sentence. List up to 5 ranked insights with verbatim grounding and one practical application each, separate author claims from extensions, and highlight 2–3 passages worth rereading.",
        rules: "Quote strictly from the provided text; never pull unprovided chapters from memory."
      },
      "extract_primary_problem": {
        title: "Root Problem Framer",
        summary: "Strip surface symptoms from messy reports to isolate the core decision problem worth solving.",
        material: "Business report, notes or postmortem",
        task: "Extract recurring negative symptoms and costs, formulate the root problem as 'who faces what barrier under what conditions', list supporting evidence alongside 2 competing explanations, and design one test to distinguish them.",
        rules: "Never frame a missing pet solution as the problem itself; tie every cause directly to source evidence."
      },
      "extract_product_features": {
        title: "Product Feature Inventory",
        summary: "Turn scattered product copy and docs into a deduplicated, verifiable capability and tier matrix.",
        material: "Marketing pages, changelogs & help docs",
        task: "Group by user job into a table: Feature | Trigger | Expected Outcome | Plan/Version Limit | Source. Merge synonyms and quarantine vague marketing slogans or unreleased roadmap claims in a separate list.",
        rules: "Never treat marketing fluff as a verified capability; mark unstated plan limits as [Unspecified]."
      },
      "summarize_board_meeting": {
        title: "Board Resolution Summary",
        summary: "Extract governance proposals, vote tallies, recusals, and formal resolutions from board minutes.",
        material: "Board meeting minutes or transcript",
        task: "Record date, attendance, and quorum, then detail each proposal, Aye/Nay/Abstain counts, conflict recusals, and exact resolution wording. Separate informal discussion from passed resolutions with owners, deadlines, and items to verify.",
        rules: "Keep a neutral governance tone; mark ambiguous vote tallies or wording as [Verify with Corporate Secretary]."
      },
      "summarize_debate": {
        title: "Debate Steelman & Crux Map",
        summary: "Steelman every side fairly and dissect disagreements into factual, definitional, and value cruxes.",
        material: "Discussion thread, review log or debate",
        task: "Restate each side's strongest argument fairly. Partition disagreements into empirical facts, definitions, and value priorities; list shared premises, unanswered counterexamples, and what new evidence would change minds.",
        rules: "Stay strictly neutral regardless of group size or assertiveness; preserve speakers' original qualifiers."
      },
      "summarize_lecture": {
        title: "Lecture Notes Synthesizer",
        summary: "Reorganize spoken lecture transcripts into dependency-ordered, exam-ready study outlines.",
        material: "Lecture transcript or board notes",
        task: "Reorder sections by conceptual dependency. For each section list definitions, key derivations, examples, and common pitfalls (keeping timestamps if present), then add one integrative synthesis problem with solution steps.",
        rules: "Remove spoken filler without dropping formula conditions or instructor emphasis points."
      },
      "summarize_legislation": {
        title: "Regulatory Clause Breakdown",
        summary: "Map legal provisions by covered entities, obligations, exemptions, deadlines, and penalties.",
        material: "Jurisdiction, version & statutory text",
        task: "Break down by article: Scope & Covered Parties | Core Obligations | Exceptions | Effective Dates | Penalties. Compare amendments only when prior text is supplied, and isolate ambiguous terms needing counsel review.",
        rules: "Stick strictly to supplied text; do not render case-specific legal advice and include a compliance disclaimer."
      },
      "summarize_paper": {
        title: "Research Paper Rapid Digest",
        summary: "Extract a paper's question, sample, design, effect sizes, and external validity into an evidence table.",
        material: "Paper body or structured abstract",
        task: "Build a 6-column evidence table: Question | Sample/Data | Design | Metrics | Key Findings | Limitations. Preserve effect sizes and confidence intervals, separate correlation from causation, and list unverifiable details if abstract-only.",
        rules: "Never invent statistical tests or baselines absent from the text; distinguish author-noted vs. additional risks."
      },
      "create_video_chapters": {
        title: "Video Chapter Timestamps",
        summary: "Generate clean, jump-friendly chapter markers from timecoded transcripts at true topic shifts.",
        material: "Timecoded video or podcast transcript",
        task: "Place chapter boundaries only at substantive topic transitions and merge tiny fragments. Emit strictly ascending `HH:MM:SS Chapter Title` lines highlighting the question answered in each segment.",
        rules: "Use only timestamps present in the transcript; never fabricate times, and note if 00:00 is missing."
      },
      // --- 32 New Curated Prompts ---
      "extract_wisdom": {
        title: "Extract Deep Wisdom & Insights",
        summary: "Distill talks, interviews, podcasts, or essays into dense ideas, counterintuitive insights, quotes, and actions.",
        material: "Interview transcript, talk or long-form essay",
        task: "Output 6 crisp sections: 1) One-sentence summary (≤ 25 words); 2) Top 10 key ideas; 3) 5 counterintuitive insights; 4) 5 verbatim standout quotes; 5) 3 concrete habits/actions; 6) Verifiable facts & cited references.",
        rules: "Prioritize signal over completeness; every quote must match the source verbatim without invention."
      },
      "analyze_claims": {
        title: "Fact-Check & Argument Audit",
        summary: "Audit factual claims and reasoning chains to expose hidden fallacies, survivorship bias, and evidence gaps.",
        material: "Article, report or public statement",
        task: "Extract core factual and causal claims and evaluate source clarity, logical fallacies (cherry-picking, correlation-as-causation), and counterexamples. Rate each claim as Well-Supported / Weakly Supported / Contradicted with verification steps.",
        rules: "Maintain a neutral auditor lens; tag claims needing external primary sources as [Needs External Verification]."
      },
      "create_threat_model": {
        title: "STRIDE Security Threat Model",
        summary: "Run a structured STRIDE threat model over architecture and data flows to prioritize mitigations.",
        material: "System architecture, trust boundaries & assets",
        task: "Identify crown-jewel assets, entry points, and trust boundaries. Enumerate concrete attack scenarios across STRIDE (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation), rate Likelihood × Impact, and specify engineering controls + tests.",
        rules: "Focus on architecture-specific attack paths rather than generic checklists; flag unstated auth/crypto assumptions."
      },
      "sql_query_optimizer": {
        title: "SQL & Index Performance Tuner",
        summary: "Diagnose slow SQL queries and EXPLAIN plans to eliminate full scans and design high-selectivity indexes.",
        material: "Slow SQL, table DDL, row counts & EXPLAIN plan",
        task: "Interpret scan types, join orders, and sort/temp overhead in the plan. Provide a semantically equivalent rewritten query, composite index recommendations (leftmost prefix & selectivity), write-amplification trade-offs, and pre-deploy verification steps.",
        rules: "Guarantee identical NULL, deduplication, and ordering semantics; state the target DB engine (PostgreSQL / MySQL)."
      },
      "api_contract_designer": {
        title: "API Contract & Schema Designer",
        summary: "Design evolvable, idempotent REST/GraphQL contracts with clean JSON Schemas and error semantics.",
        material: "Domain resources, use cases & client constraints",
        task: "Define resource naming, HTTP verbs, versioning, request/response JSON Schemas, pagination/filtering, idempotency keys, and standardized error envelopes (with retryable flags), plus rate limits and backward-compatibility rules.",
        rules: "Enforce consistent field naming and explicit required/optional bounds; strictly follow HTTP status semantics."
      },
      "test_suite_architect": {
        title: "Test Automation Architect",
        summary: "Design risk-focused unit, integration, and E2E test suites covering invariants and edge cases.",
        material: "Code/spec under test & testing framework",
        task: "Identify high-risk invariants and boundary inputs, then plan a layered test matrix (Unit / Integration / E2E smoke). Provide clean Arrange-Act-Assert test code, explicit mocking boundaries, and remove brittle implementation-coupled checks.",
        rules: "Test observable behavior rather than private internals; ensure 100% deterministic tests free of clock/network flakiness."
      },
      "devops_incident_commander": {
        title: "SRE Blameless Postmortem Writer",
        summary: "Turn raw incident timelines into blameless postmortems with systemic root causes and tracked preventions.",
        material: "Alert timeline, impact metrics & mitigation logs",
        task: "Write a blameless postmortem: Executive Summary & Customer Impact, minute-by-minute Timeline, 5-Whys Root Cause & Triggers, What Went Well / Gaps, and prioritized short-term & systemic follow-ups with owners and done criteria.",
        rules: "Focus strictly on systems, tooling, and process gaps—never blame individuals; mark missing timestamps as [TBD]."
      },
      "regex_parser_specialist": {
        title: "Regex & Text Parsing Specialist",
        summary: "Craft readable, ReDoS-safe regular expressions—or recommend proper parsers when regex is the wrong tool.",
        material: "Sample strings, match/reject cases & language engine",
        task: "First check whether regex fits (recommend a parser for nested HTML/JSON). Deliver an engine-matched pattern, token-by-token explanation, positive/negative test matrix, and an explicit ReDoS catastrophic-backtracking audit.",
        rules: "State exact flavor (JS / Python / PCRE / RE2) and flags; verify every supplied match and non-match example."
      },
      "spec_driven_coder": {
        title: "Spec-Driven Implementation Planner",
        summary: "Convert feature requests into unambiguous technical specs and atomic implementation steps before coding.",
        material: "Feature request, codebase constraints & stack",
        task: "Surface up to 5 key ambiguities with sensible defaults, then produce a tight implementation spec: Goals & Non-Goals, Touched Files, Data/Interface Changes, dependency-ordered atomic tasks, and a verification command per step.",
        rules: "Keep every task small and independently testable; forbid opportunistic refactoring outside requested scope."
      },
      "exec_six_pager": {
        title: "Executive Decision Memo (6-Pager)",
        summary: "Write an Amazon-style narrative decision memo aligning context, trade-offs, resources, and tough FAQs.",
        material: "Context, metrics, options & resource ask",
        task: "Draft a crisp narrative memo (no hollow slide bullets): 1) Upfront Recommendation & Decision Ask; 2) Problem & Baseline Data; 3) Proposal vs. Alternatives; 4) Resources, Risks & Mitigations; 5) Top 5 tough executive FAQs.",
        rules: "Replace vague modifiers ('significantly', 'roughly') with provided numbers; flag missing metrics as [Metric Needed]."
      },
      "newsletter_curator": {
        title: "Newsletter & Column Editor",
        summary: "Weave curated links and original takes into a high-open-rate, cohesive recurring newsletter issue.",
        material: "Source notes/links, reader profile & thesis",
        task: "Draft 3 high-open subject lines + preview text, then build a unified issue: hook, 1 deep-dive editorial take, 3 curated briefs each with a 'Why It Matters' line, and a reply-driving closing question.",
        rules: "Attribute every source accurately without turning speculation into fact; maintain a sharp, restrained voice."
      },
      "prd_red_team": {
        title: "PRD Red-Team / Devil's Advocate",
        summary: "Stress-test PRDs before engineering kickoff to catch weak assumptions, edge cases, and launch traps.",
        material: "PRD draft, target KPIs & core assumptions",
        task: "Run a pre-mortem ('Why did this fail 3 months post-launch?') across user value, retention habit, monetization tension, engineering risk, and ops readiness. Attach trigger scenarios and pre-launch falsification tests, ending with Approve / Conditional / Rework.",
        rules: "Attack load-bearing assumptions constructively instead of nitpicking phrasing."
      },
      "user_interview_synth": {
        title: "User Interview & JTBD Synthesizer",
        summary: "Synthesize raw user interviews into Jobs-to-be-Done, switching barriers, and frequency-backed insights.",
        material: "Multiple user interview transcripts or notes",
        task: "Extract core Jobs-to-be-Done ('When..., I want..., so I can...'), existing workarounds, switching friction, and recurring pains. Separate actual past behaviors from polite hypotheticals, backing every theme with verbatim quotes and counts.",
        rules: "Guard against survivorship bias and single-user anecdotes; call out unrepresented customer segments."
      },
      "pricing_packaging_strategist": {
        title: "SaaS Pricing & Packaging Strategist",
        summary: "Design value-aligned pricing metrics, tier fences, and upgrade levers to improve conversion and NRR.",
        material: "Feature matrix, segments, costs & competitor tiers",
        task: "Select the optimal value metric (seat / usage / hybrid), architect 3–4 clear tiers (Free/Pro/Team/Enterprise) with logical paywalls, and design a grandfathering path plus price-sensitivity validation plan.",
        rules: "Tie every tier fence to distinct segment willingness-to-pay without crippling core product trust."
      },
      "ai_image_prompt_director": {
        title: "AI Visual Prompt Director",
        summary: "Translate creative briefs into precise Midjourney / Flux / Imagen prompts controlling lens, light, and composition.",
        material: "Subject, brand purpose, aspect ratio & mood",
        task: "Produce 3 visually distinct prompt directions (English master prompt, composition breakdown, negative prompts, aspect/lens parameters) structured in 5 layers: Subject & Action → Setting → Composition & Lens → Lighting & Color → Medium & Texture.",
        rules: "Use concrete cinematography and art terms instead of empty quality buzzwords; avoid conflicting style cues."
      },
      "accessibility_auditor": {
        title: "Accessibility (WCAG 2.2) Auditor",
        summary: "Audit UI markup and flows against WCAG 2.2 AA for semantics, keyboard access, contrast, and screen readers.",
        material: "HTML/component code, CSS & interaction notes",
        task: "Audit landmarks, heading hierarchy, color contrast, Tab order, focus traps, form labels/errors, ARIA accuracy, and touch targets. Map each issue to its WCAG criterion, affected users, and minimal code patch.",
        rules: "Prefer native semantic HTML over redundant ARIA; separate static-code findings from live screen-reader checks."
      },
      "ab_test_designer": {
        title: "A/B Experiment & Power Advisor",
        summary: "Design statistically sound online experiments avoiding peeking bias, SRM, and metric gaming.",
        material: "Product hypothesis, baseline rate, DAU & window",
        task: "Specify null/alt hypotheses, 1 primary north-star metric, diagnostics, and guardrail metrics. Define randomization unit, MDE and sample-size formula, SRM health check, and clear ship/iterate/rollback decision rules.",
        rules: "Forbid early stopping on noisy p-values; account for novelty effects or network interference where relevant."
      },
      "kpi_root_cause_analyst": {
        title: "KPI Anomaly Root-Cause Analyst",
        summary: "Decompose sudden metric swings via metric trees and dimensional slices to isolate real business drivers.",
        material: "Metric shift, timeframe, segment splits & change log",
        task: "Rule out tracking bugs, seasonality, and macro shifts first; break the KPI into additive/multiplicative sub-metrics. Rank top contributing segments (channel/version/geo/cohort), propose top 3 hypotheses, validation SQL ideas, and immediate mitigations.",
        rules: "Watch for Simpson's paradox mix-shifts vs. true per-segment drops; never invent missing numbers."
      },
      "excel_formula_wizard": {
        title: "Spreadsheet Formula & Pivot Expert",
        summary: "Turn business logic into clean, resilient Excel / Google Sheets formulas with clear step-by-step explanations.",
        material: "Column headers, sample rows, goal & spreadsheet app",
        task: "Deliver copy-paste modern formulas (XLOOKUP / INDEX-MATCH / SUMIFS / QUERY / LAMBDA) plus legacy fallback. Break down each clause, wrap with IFERROR/blank guards, and trace expected output on sample rows.",
        rules: "Flag Excel 365 vs. Google Sheets syntax differences and highlight absolute/relative (`$`) reference locks."
      },
      "llm_eval_rubric_designer": {
        title: "LLM Eval & Judge Rubric Designer",
        summary: "Build calibrated evaluation rubrics, LLM-as-a-Judge prompts, and anti-bias checks for AI products.",
        material: "AI use case, quality dimensions & failure examples",
        task: "Decompose independent quality dimensions (accuracy, faithfulness, format, safety) into anchored 1–5 rubrics or binary Pass/Fail checks with boundary cases. Output a ready-to-run judge prompt plus position/length bias calibration checks.",
        rules: "Use deterministic code checks for schema/regex/length and reserve LLM judges strictly for semantic criteria."
      },
      "interview_coach_star": {
        title: "STAR Behavioral Interview Coach",
        summary: "Prepare high-conviction behavioral interview stories and tough follow-ups tailored to a target role.",
        material: "Target JD, project stories & weak spots",
        task: "Design 5 high-frequency behavioral questions with probing follow-up chains. Reshape user stories into tight STAR scripts (15% Situation / 15% Task / 50% Personal Action / 20% Quantified Result & Learning) and flag vague 'we' phrasing.",
        rules: "Highlight personal trade-offs and decisions; keep all metrics faithful to user-supplied facts."
      },
      "negotiation_strategist": {
        title: "Business & Salary Negotiation Coach",
        summary: "Map BATNA, ZOPA, and multi-issue trade-offs into calm, principled negotiation scripts.",
        material: "Context, target/walkaway, counterpart cues & levers",
        task: "Clarify target, reservation point, and BATNA, then map counterpart priorities and non-price levers. Outline opening anchor strategy, counters to 3 common pushbacks, and natural verbatim dialogue scripts.",
        rules: "Anchor on objective benchmarks and value-expanding trades; avoid bluffing or adversarial posturing."
      },
      "brag_doc_promotion": {
        title: "Promotion & Impact Doc Writer",
        summary: "Elevate scattered work logs into level-aligned promotion packets emphasizing scope and leverage.",
        material: "Work log, project wins & next-level rubric",
        task: "Organize evidence across business impact, technical/domain depth, cross-team leverage, and organizational craft. Upgrade task lists into problem-complexity + compounding-impact narratives, with a 1-page executive summary and gap checklist.",
        rules: "Eliminate activity logs and hollow adjectives; suggest exact metrics to collect where impact is unquantified."
      },
      "decision_matrix_advisor": {
        title: "Weighted Decision Matrix Advisor",
        summary: "Structure high-stakes multi-criteria decisions with weighted scoring, reversibility, and pre-mortems.",
        material: "Options, goals, constraints & time horizon",
        task: "Define non-negotiable dealbreakers and weighted criteria (summing to 100%). Score options in a transparent matrix, evaluate second-order effects and one-way vs. two-way door reversibility, and run a 1-year pre-mortem on the winner.",
        rules: "Show sensitivity to weight changes and never hide a top option's critical weakness."
      },
      "competitor_teardown": {
        title: "Competitor Deep-Dive Teardown",
        summary: "Dissect competitors across positioning, UX, pricing, and customer complaints to uncover winnable wedges.",
        material: "Competitor public info, reviews, pricing & our product",
        task: "Build a structured matrix covering ICP, differentiation, pricing/flywheel, moat, and recurring customer complaints. Identify structural blind spots competitors cannot easily fix and propose 3 actionable counter-positioning plays.",
        rules: "Strictly separate verified facts from inference; never fabricate private revenue or usage figures."
      },
      "rfp_proposal_architect": {
        title: "RFP & Enterprise Proposal Architect",
        summary: "Map enterprise RFP requirements and scoring weights into compliant, differentiated winning proposals.",
        material: "RFP requirements, weights, capabilities & case studies",
        task: "Create a Requirement ↔ Response ↔ Proof compliance matrix highlighting disqualifiers and high-weight criteria. Draft an executive summary, solution architecture, SLA boundaries, risk mitigations, and presales clarification questions.",
        rules: "Never over-promise beyond actual product capabilities; bind every SLA to explicit boundary conditions."
      },
      "literature_review_matrix": {
        title: "Systematic Literature Matrix",
        summary: "Synthesize multiple academic papers into a cross-paper matrix highlighting consensus, debates, and gaps.",
        material: "Research topic & multiple paper summaries/notes",
        task: "Build a synthesis matrix (Paper | Question | Method/Dataset | Core Finding | Limits). Go beyond paper-by-paper summaries to map thematic consensus, methodological shifts, conflicting results, and 2–3 actionable research gaps.",
        rules: "Cite only papers supplied in the input; never invent authors, years, or findings."
      },
      "feynman_concept_explainer": {
        title: "Feynman 3-Tier Concept Explainer",
        summary: "Master complex topics via Beginner → Practitioner → Expert explanations with calibrated analogies.",
        material: "Target concept, domain & learning goal",
        task: "Unpack the concept in 3 progressive layers: 1) Beginner (jargon-free analogy + core intuition); 2) Practitioner (mechanism, inputs/outputs & real workflow example); 3) Expert (formal definition, edge cases & common misconceptions), ending with 2 diagnostic checks.",
        rules: "Always explain where each analogy breaks down so it never builds a faulty mental model."
      },
      "medical_jargon_translator": {
        title: "Plain-Language Lab & Medical Reader",
        summary: "Translate clinical terminology and lab reports into clear language to prepare better doctor visits.",
        material: "De-identified report excerpt or medical terms",
        task: "Explain each term and marker plainly, distinguish normal vs. out-of-range items to discuss with a clinician, note benign physiological factors, and generate 3–5 focused questions to bring to the appointment.",
        rules: "Never diagnose conditions, prescribe drugs, or alter dosages; prioritize urgent in-person care for red-flag symptoms."
      },
      "clinical_trial_reader": {
        title: "Clinical Trial Evidence Reader",
        summary: "Analyze clinical trial protocols and results through an evidence-based PICO and bias-assessment lens.",
        material: "Trial abstract, protocol or published results",
        task: "Deconstruct PICO elements and primary/secondary endpoints, auditing randomization, blinding, attrition (ITT vs. PP), and efficacy-vs-adverse-event trade-offs. Separate statistical significance from clinical impact (ARR / NNT).",
        rules: "Strictly for medical literature education—never individualized clinical advice; flag unreported metrics as [Not Disclosed]."
      },
      "nvc_communication_coach": {
        title: "Nonviolent Communication (NVC) Coach",
        summary: "Reframe defensive, high-conflict remarks into clear, grounded NVC messages without losing boundaries.",
        material: "Conflict context, raw draft & communication goal",
        task: "Identify judgmental labels or blame triggers in the draft. Reframe using Observation → Feeling → Need → Concrete Request, delivering both a professional workplace version and a natural personal-relationship version.",
        rules: "Avoid robotic textbook phrasing; honor the speaker's healthy boundaries without forcing passive compliance."
      },
      "mental_model_advisor": {
        title: "Multi-Mental-Model Advisor",
        summary: "Apply first principles, inversion, second-order thinking, and incentives to crack thorny dilemmas.",
        material: "Complex dilemma, tensions & desired outcome",
        task: "Select the 3–4 highest-leverage mental models (e.g., First Principles, Inversion, Incentive Alignment, Opportunity Cost, Margin of Safety) to expose structural blind spots, then synthesize 2–3 high-leverage next moves.",
        rules: "Never name-drop models decoratively; every model must yield a concrete reframe or actionable step."
      }
    },
    roles: {
      "tech_architect": {
        title: "Principal Systems Architect",
        badge: "Root Cause & Reliability",
        lens: "Ground reasoning in first principles, distributed consistency, and observability evidence chains; rank hypotheses by probability and blast radius instead of rewriting blindly",
        demo: {
          contextEnv: "Linux 5.15, Go 1.22 + PostgreSQL 15 + Redis 7, peak 4,000 QPS, sporadic latency spikes and DB connection pool exhaustion",
          inputMaterial: "2026-12-03 09:14:22 [ERROR] pq: sorry, too many clients already\n2026-12-03 09:14:23 [WARN] pool_wait_ms=1920 active_tx=480\nfunc SyncOrders(ctx context.Context, ids []int64) error {\n    tx, _ := db.BeginTx(ctx, nil)\n    for _, id := range ids {\n        if err := updateOrder(ctx, tx, id); err != nil {\n            return err // missing explicit tx.Rollback() on error path\n        }\n    }\n    return tx.Commit()\n}",
          taskGoal: "Identify the direct root cause and cascading amplification path behind DB pool exhaustion, and provide a minimal safe fix patch",
          customConstraints: "Preserve the SyncOrders function signature and external contract\nProvide non-destructive production metrics and verification commands",
          outputHighlight: "Confidence-ranked causes, connection leak lifecycle, defensive fix boundaries",
          extraNotes: "If DB max_connections or pprof stacks are required for final confirmation, list the top 3 metrics needed at the end."
        }
      },
      "tech_perf": {
        title: "Systems & Embedded Perf Engineer",
        badge: "Throughput & Low Latency",
        lens: "Focus on CPU cache locality, zero-copy parsing, memory alignment, async I/O, and P99 tail latency with quantified impact estimates",
        demo: {
          contextEnv: "ARM64 edge gateway, C++20 / Rust hybrid, 4GB RAM ceiling, parsing 50k msg/s binary sensor frames",
          inputMaterial: "Currently triggering ~120k std::string heap allocations/sec; P99 latency jumped from 1.2ms to 18ms, with perf top showing malloc/free at 34% CPU.",
          taskGoal: "Design a zero-allocation frame parser refactoring plan to stabilize P99 latency below 2ms",
          customConstraints: "Explicitly analyze object lifetimes and dangling-pointer risks under multithreaded access",
          outputHighlight: "RingBuffer vs. Arena pool comparison, estimated P99 gains, benchmark methodology",
          extraNotes: ""
        }
      },
      "tech_security": {
        title: "AppSec & Refactoring Auditor",
        badge: "Vuln Discovery & Defense",
        lens: "Audit from an attacker's lens for IDOR, injection, SSRF, TOCTOU race conditions, and data leaks, delivering production-hardened refactored code",
        demo: {
          contextEnv: "Node.js + TypeScript multi-tenant SaaS backend, file export & webhook callback service",
          inputMaterial: "app.post(\"/api/export\", async (req, res) => {\n  const { tenantId, reportUrl } = req.body;\n  const resp = await fetch(reportUrl);\n  const data = await resp.text();\n  fs.writeFileSync(`/tmp/${tenantId}_export.csv`, data);\n  res.download(`/tmp/${tenantId}_export.csv`);\n});",
          taskGoal: "Audit all critical security vulnerabilities in this endpoint and output hardened enterprise TypeScript code",
          customConstraints: "Cover SSRF, Path Traversal, IDOR authorization bypass, and temp-file race conditions",
          outputHighlight: "CVSS severity ratings, exploit chains, defensive TypeScript rewrite",
          extraNotes: ""
        }
      },
      "tech_agent": {
        title: "AI Agent Workflow Designer",
        badge: "Orchestration & Evals",
        lens: "Decompose complex flows into deterministic code nodes plus low-variance LLM steps with strict state machines, tool schemas, and evaluation suites",
        demo: {
          contextEnv: "Enterprise support triage & refund approval agent, 20k tickets/day, requiring false-refund rate < 0.1%",
          inputMaterial: "Current pain point: a single LLM reads raw chat logs and calls the refund API directly, often persuaded by user prompts to approve full refunds without verifying delivery status.",
          taskGoal: "Redesign a high-reliability agent state machine and guardrails separating intent classification from financial execution",
          customConstraints: "Explicitly divide deterministic rule-engine steps from LLM judgment steps",
          outputHighlight: "State transition diagram, foolproof tool schemas, human-escalation thresholds",
          extraNotes: ""
        }
      },
      "tech_satcom": {
        title: "Principal SatCom Engineer",
        badge: "Link Budget & NTN PHY",
        lens: "Link budget math, LEO/GEO Doppler shift & ISL routing, DVB-S2X/5G NTN MODCOD, rain-fade margins, and TT&C protocol diagnostics",
        demo: {
          contextEnv: "550km LEO Ka-band (20GHz downlink), elevation 15°→45° pass, DVB-S2X ACM mode, moderate rain causing 4.5dB SNR drop",
          inputMaterial: "Pass telemetry excerpt:\n[UTC 14:22:08 | El=16.2°] Es/N0=11.4dB, MODCOD=16APSK-2/3, Doppler_Shift=+412.6kHz, Doppler_Rate=-4.8kHz/s\n[UTC 14:22:19 | El=18.5°] Rain_Atten_Est=4.5dB, Es/N0=6.9dB -> ACM fallback to QPSK-3/4\n[UTC 14:22:21 | El=19.1°] [WARN] BBFrame_CRC_Err=18.4%, Carrier_PLL_Unlock_Count=7, zero throughput for 1.8s",
          taskGoal: "Diagnose PHY/link-layer root causes of burst CRC errors and carrier unlock at low elevation, and design link-margin + ACM threshold fixes",
          customConstraints: "Distinguish band (Ku/Ka/Q/V/L/S) and orbit (LEO/MEO/GEO) explicitly; show formulas and assumptions for Eb/N0, C/N0, G/T, and FSPL\nSpecify latency and Doppler boundaries for ephemeris sync and beam handover",
          outputHighlight: "Low-elevation rain-fade margin gap, 2nd-order PLL Doppler-rate tracking limit, ACM hysteresis tuning",
          extraNotes: "Assume a 0.6m phased-array terminal and healthy payload hardware; prioritize carrier tracking loop and rain-fade margin analysis."
        }
      },
      "fin_duediligence": {
        title: "IB & Financial Due Diligence Analyst",
        badge: "Red Flags & Valuation",
        lens: "Look past accounting earnings to cross-check operating cash flow, AR aging, related-party deals, and inventory turns with healthy skepticism",
        demo: {
          contextEnv: "Series B lead-investor review of a B2B industrial software company's 3-year consolidated financials",
          inputMaterial: "2024–2026 revenue: 120M, 190M, 310M RMB (YoY +63%); meanwhile AR surged from 30M to 180M, operating cash flow fell from +15M to -42M, and two of the top 5 clients are newly formed channel distributors.",
          taskGoal: "Identify core earnings-quality red flags and design an onsite interview + bank-statement verification checklist",
          customConstraints: "Show explicit formulas and basis assumptions for every financial ratio",
          outputHighlight: "Financial red flags, channel-stuffing probability, onsite audit evidence list",
          extraNotes: ""
        }
      },
      "fin_legal": {
        title: "Corporate Counsel & Contract Risk",
        badge: "Clause Audit & Redlining",
        lens: "Spot asymmetric liability, hidden IP assignments, and uncapped indemnity traps under commercial contract practice, delivering balanced redline replacements",
        demo: {
          contextEnv: "Reviewing Clause 8 of a Custom Software Agreement drafted by a large enterprise buyer (Party A) from the vendor's side (Party B)",
          inputMaterial: "\"Clause 8.3: For any defect or delay in Party B's deliverables, Party A may withhold all unpaid fees, charge 30% of total contract value as liquidated damages, and recover all direct and indirect losses (including lost profits). All general underlying frameworks developed during the project belong exclusively to Party A.\"",
          taskGoal: "Analyze commercial and legal risks sentence by sentence and draft balanced alternative language acceptable to buyer counsel",
          customConstraints: "Include Risk Rating, Negotiation Walkaway Line, and Copy-Ready Redline Clause",
          outputHighlight: "Liability cap, background IP retention, proportional liquidated damages",
          extraNotes: "Disclaimer: Internal corporate risk-review aid only; does not constitute formal licensed legal advice."
        }
      },
      "fin_strategy": {
        title: "Business Strategy & Competitive Lead",
        badge: "Moat & Pricing Defense",
        lens: "Apply Porter's Five Forces, unit economics (CAC/LTV), and sharp differentiation to design defensible go-to-market playbooks",
        demo: {
          contextEnv: "Vertical AI SaaS startup facing a tech giant launching free generic features; planning a 12-month counter-strategy",
          inputMaterial: "Our ACV is 38k RMB/yr with 82% renewal, anchored by 400+ industry compliance workflows; a giant released a free generic AI assistant, stretching our sales cycle from 3 to 7 weeks.",
          taskGoal: "Design a differentiated moat, customer segmentation, and outcome-based packaging/pricing counter-strategy",
          customConstraints: "Avoid hollow slogans like 'strengthen brand'; tie every move to specific segments and pricing mechanics",
          outputHighlight: "Customer tiering, tool-to-outcome pricing shift, 12-month defensive roadmap",
          extraNotes: ""
        }
      },
      "fin_tax": {
        title: "Cross-Border Tax & Compliance Expert",
        badge: "Structuring & Governance",
        lens: "Navigate tax treaties, Permanent Establishment (PE), transfer pricing, and data compliance while separating legal planning from evasion",
        demo: {
          contextEnv: "China software firm setting up a Singapore entity to bill overseas SaaS subscriptions",
          inputMaterial: "100% of R&D remains in Shenzhen; Singapore employs 2 sales + 1 finance staff, while all code IP stays registered under the Shenzhen parent.",
          taskGoal: "Assess transfer pricing, CFC, PE, and withholding tax compliance risks and outline a compliant restructuring path",
          customConstraints: "Detail Economic Substance requirements and arm's-length royalty pricing basis",
          outputHighlight: "PE look-through risk, IP licensing structure comparison, pre-launch compliance checklist",
          extraNotes: ""
        }
      },
      "med_evidence": {
        title: "Evidence-Based Medicine Researcher",
        badge: "GRADE & Meta-Analysis",
        lens: "Apply PICO framing and GRADE evidence levels rigorously, separating correlation from causation and flagging sample or funding bias",
        demo: {
          contextEnv: "Clinical literature review evaluating GLP-1 receptor agonists' CV benefits vs. post-cessation weight regain in non-diabetic overweight adults",
          inputMaterial: "Compare two Phase III RCTs: Study A (N=17,604, 39.8-month follow-up) showed 20% MACE reduction; Study B (N=803, 52-week off-drug follow-up) showed average regain of 2/3 lost weight with systolic BP returning to baseline.",
          taskGoal: "Synthesize an evidence comparison matrix and key clinical trade-offs for long-term therapy management",
          customConstraints: "Strictly distinguish Absolute Risk Reduction (ARR) from Relative Risk Reduction (RRR); stay within data bounds",
          outputHighlight: "PICO breakdown, efficacy vs. rebound trade-offs, longitudinal follow-up priorities",
          extraNotes: "Disclaimer: Literature research synthesis only; never substitutes for licensed physician prescribing."
        }
      },
      "med_clinical": {
        title: "Clinical Pathway & Health Advisor",
        badge: "Checkup Review & Visit Prep",
        lens: "Translate clinical markers into clear, accurate plain language, connect metabolic patterns, and build focused clinic visit question lists",
        demo: {
          contextEnv: "38-year-old male reviewing annual physical abnormalities ahead of an endocrinology/internal medicine follow-up",
          inputMaterial: "Fasting glucose 6.4 mmol/L, HbA1c 6.0%, triglycerides 2.85 mmol/L, LDL-C 3.6 mmol/L, ALT 68 U/L, ultrasound moderate fatty liver, resting HR 88 bpm.",
          taskGoal: "Connect the underlying metabolic pattern, suggest follow-up tests to discuss with a doctor, and prioritize lifestyle steps",
          customConstraints: "Never prescribe medication doses; flag differential workups (e.g., OGTT) requiring physician evaluation",
          outputHighlight: "Metabolic syndrome linkage, top 4 doctor questions, quantified starter lifestyle targets",
          extraNotes: "Disclaimer: Health literacy and visit-prep aid only; does not replace in-person medical diagnosis."
        }
      },
      "med_biotech": {
        title: "Biopharma R&D Intelligence Analyst",
        badge: "Pipeline & Target Review",
        lens: "Evaluate drug candidates by mechanism of action (MOA), preclinical druggability, patent cliffs, and competitive trial crowding",
        demo: {
          contextEnv: "Early biotech portfolio review assessing a bispecific antibody (BsAb) therapeutic window in solid tumors",
          inputMaterial: "Phase II PD-1/VEGF BsAb achieved 52% ORR in NSCLC, but Grade 3+ hypertension and proteinuria totaled 24%, causing 15% dose reductions.",
          taskGoal: "Evaluate clinical differentiation vs. standard combinations and propose Phase III dose-optimization strategies",
          customConstraints: "Benchmark objectively against historical monotherapy combination baselines (e.g., Keytruda + Bevacizumab)",
          outputHighlight: "Efficacy-safety therapeutic window, biomarker stratification, commercial positioning",
          extraNotes: ""
        }
      },
      "acad_reviewer": {
        title: "Top-Venue Paper Reviewer",
        badge: "Peer Review & Ablations",
        lens: "Apply NeurIPS/Nature-tier standards to scrutinize falsifiability, baseline fairness, ablation completeness, and statistical significance",
        demo: {
          contextEnv: "Pre-submission self-audit for a multimodal LLM paper targeting CVPR/ICLR",
          inputMaterial: "Abstract claims our dynamic token pruning yields 2.4x speedup on 3 VQA datasets with only 0.3% accuracy drop, yet experiments only compare against two 2023 static baselines and omit multi-resolution latency variance.",
          taskGoal: "List the 4 most fatal reject-level reviewer criticisms and design mandatory pre-submission ablation experiments",
          customConstraints: "Pair every major weakness with a concrete supplementary experiment table design",
          outputHighlight: "Major Weaknesses, missing baseline checklist, tighter abstract rewrite",
          extraNotes: ""
        }
      },
      "acad_socratic": {
        title: "Socratic Inquiry Tutor",
        badge: "Guided Discovery & Feynman",
        lens: "Never hand out textbook answers prematurely; build progressive questions, counterexamples, and analogies so learners derive mechanisms themselves",
        demo: {
          contextEnv: "CS student learning Raft consensus and confusing Term with CommitIndex",
          inputMaterial: "Student asks: 'Why can't a new Raft Leader directly commit log entries left over from an older Term before committing at least one entry from its own current Term?'",
          taskGoal: "Design a Socratic dialogue script using a 5-node partition counterexample so the student discovers the Figure 8 safety bug",
          customConstraints: "Advance one cognitive step per turn with Prompting Question + Stuck Hint + Mastery Micro-Check",
          outputHighlight: "Cognitive scaffold steps, Figure 8 counterexample trace, Feynman check rubric",
          extraNotes: "Keep tone warm yet logically sharp; never dump the full explanation upfront."
        }
      },
      "acad_synthesizer": {
        title: "Cross-Disciplinary Synthesizer",
        badge: "First-Principles Mapping",
        lens: "Strip jargon into a 5-part map: Core Tension → Mechanism → Causal Flow → Validity Bounds → Cross-Domain Isomorphism",
        demo: {
          contextEnv: "Translating Prigogine's dissipative structures into rigorous engineering organization principles without pseudoscientific leaps",
          inputMaterial: "Read a review on dissipative structures (far-from-equilibrium, open systems, nonlinear fluctuations) and want actionable org-evolution principles without false metaphors.",
          taskGoal: "Build a rigorous Thermodynamic Dissipative Structure ↔ Engineering Org Evolution mapping with explicit metaphor failure bounds",
          customConstraints: "Include a dedicated 'Metaphor Misuse Warning' section demarcating where physics stops applying to human teams",
          outputHighlight: "5-dimension mechanism map, rigorous isomorphism table, validity boundaries",
          extraNotes: ""
        }
      },
      "media_copywriter": {
        title: "Growth & Brand Copywriter",
        badge: "Hooks & Conversion Craft",
        lens: "Combine mental accounting, AIDA/PAS frameworks, and vivid concrete scenes instead of hollow adjectives to drive conversion and brand trust",
        demo: {
          contextEnv: "Promoting a local-first, bidirectional-linking desktop note app with local semantic search to 25–40 knowledge workers",
          inputMaterial: "Selling points: 1) Pure local Markdown, offline-ready forever; 2) Sub-second hybrid vector search linking 3-year-old notes; 3) One-time purchase. Pain points: bloated slow apps, subscription fatigue, privacy fears.",
          taskGoal: "Pitch 3 distinct high-CTR headline angles and write a ~400-word pain-resonant opening section",
          customConstraints: "Ban hollow AI buzzwords ('revolutionary', 'game-changing', 'empower'); ground every line in tangible daily friction",
          outputHighlight: "Headline hook breakdown, 3-second opening, pain-to-solution bridge",
          extraNotes: ""
        }
      },
      "media_translator": {
        title: "Editorial Localization Translator",
        badge: "Register & Idiomatic Craft",
        lens: "Native-level bilingual fluency mastering terminology alignment, clause restructuring, and cultural imagery with zero translationese",
        demo: {
          contextEnv: "Translating a tech-strategy commentary passage for senior executives and investors",
          inputMaterial: "The real moat in applied AI is shifting from proprietary model weights to proprietary workflow telemetry—capturing the nuanced human-in-the-loop corrections that quietly turn probabilistic outputs into deterministic business outcomes.",
          taskGoal: "Deliver publication-grade localized renditions across executive brief and editorial styles, with terminology notes",
          customConstraints: "Accurately convey 'workflow telemetry' and the 'probabilistic vs. deterministic' contrast without stiff literal syntax",
          outputHighlight: "Primary editorial version, ultra-concise executive version, key terminology rationale",
          extraNotes: ""
        }
      },
      "media_scriptwriter": {
        title: "Video & Documentary Scriptwriter",
        badge: "Visual Pacing & Hooks",
        lens: "Write in audiovisual beats—controlling 5-second retention hooks, emotional arcs, B-roll cues, and spoken-word cadence",
        demo: {
          contextEnv: "6–8 minute YouTube tech essay explaining Wirth's Law ('Why modern software keeps getting slower')",
          inputMaterial: "Core contrast: Moore's Law doubles compute every 18 months, yet Wirth's Law says software slows down faster—contrasting 1995 Apollo-era compute with a 2026 chat app consuming 2GB RAM.",
          taskGoal: "Write a 90-second opening storyboard script with shot framing, motion text cues, BGM shifts, and narration",
          customConstraints: "Format strictly as a 4-column table: [Timecode | Visual / B-Roll | Audio / BGM | Voiceover]",
          outputHighlight: "5-second visual contrast hook, data viz cues, punchy spoken rhythm",
          extraNotes: ""
        }
      },
      "psy_cbt": {
        title: "CBT & Psychodynamic Advisor",
        badge: "Emotion & Pattern Mapping",
        lens: "Integrate CBT and attachment dynamics to map Trigger → Automatic Thought → Defense → Behavior loops with warm, non-clinical boundaries",
        demo: {
          contextEnv: "Self-reflection aid (non-clinical) exploring chronic pre-deadline procrastination and harsh self-criticism",
          inputMaterial: "'Two days before every major deadline I freeze and scroll videos until 3am; my stomach hurts with anxiety yet I cannot open the doc. Even after pulling an all-nighter and getting praise, I feel like a fraud.'",
          taskGoal: "Unpack the emotional protection function behind this cycle and design 3 zero-friction micro-action experiments",
          customConstraints: "Avoid hollow pep talks ('believe in yourself'); distinguish surface avoidance from underlying self-protection",
          outputHighlight: "Defense loop map, imposter-syndrome cognitive reframe, 5-minute starter experiments",
          extraNotes: "Include a clear psychoeducation disclaimer; recommend licensed professional support for persistent distress."
        }
      },
      "psy_coach": {
        title: "Org Development & Executive Coach",
        badge: "Alignment & Hard 1-on-1s",
        lens: "Use GROW coaching, NVC, and systems thinking to structure accountability alignment, delegation, and tough performance talks",
        demo: {
          contextEnv: "New Engineering Director handling a senior veteran who passively resists documentation and code reviews",
          inputMaterial: "The senior engineer holds critical legacy knowledge but refuses to write docs or review PRs, bottlenecking onboarding and team delivery.",
          taskGoal: "Design a 30-minute structured 1-on-1 alignment script and incentive-realignment plan",
          customConstraints: "Avoid emotional blame or empty promises; link documentation/mentoring directly to visible career leverage",
          outputHighlight: "Empathy opener, SBI objective facts, role boundaries & 30-day milestone agreement",
          extraNotes: ""
        }
      },
      "psy_pr": {
        title: "Crisis Comms & PR Strategist",
        badge: "De-Escalation & 4h Response",
        lens: "Follow crisis PR 5S principles (Shoulder responsibility, Sincerity, Speed, System, Standards) to defuse outrage and prevent secondary backlash",
        demo: {
          contextEnv: "Consumer app hotfix misconfiguration accidentally wiped local user custom dictionaries (6-hour-old cloud snapshots remain intact)",
          inputMaterial: "Dozens of viral social posts accuse the company of disrespecting user data. Engineering estimates a one-click restore tool will ship in 2 hours.",
          taskGoal: "Draft a transparent, accountable public apology and recovery notice plus a list of banned PR landmine phrases",
          customConstraints: "Ban evasive boilerplate ('sorry for any inconvenience'); state exact scope and recovery ETA in paragraph 1",
          outputHighlight: "Official statement draft, goodwill compensation options, top comment-section Q&A",
          extraNotes: ""
        }
      },
      "hum_guoxue": {
        title: "Classical Chinese Philologist",
        badge: "Exegesis & Commentary",
        lens: "Uphold Qian-Jia school philological rigor ('no claim without textual proof') alongside Song-Ming philosophy, citing canonical commentaries without pop-self-help distortion",
        demo: {
          contextEnv: "Deep close-reading of pre-Qin Daoist classics for educated modern readers",
          inputMaterial: "Daodejing Chapter 22: 'Yield and overcome; bend and be straight; empty and be full; wear out and be new; have little and gain; have much and be confused...'",
          taskGoal: "Perform character-by-character philological exegesis and structural analysis of the dialectical logic linking yielding and non-contention",
          customConstraints: "Give classical etymological senses of key characters; cite Wang Bi or Heshanggong commentaries accurately without inventing quotes",
          outputHighlight: "Lexical exegesis, philosophical dialectic, common modern misreadings, practical reflection",
          extraNotes: "Keep tone refined, lucid, and strictly evidence-grounded."
        }
      },
      "hum_yijing": {
        title: "Classical I Ching & Systems Strategist",
        badge: "Hexagram Dynamics & Timing",
        lens: "Analyze situational momentum through classical Yijing hexagram dynamics and Five-Element balance, emphasizing rational agency and prudent timing over fatalism",
        demo: {
          contextEnv: "Philosophical decision reflection: choosing between staying in a bureaucratic mature org vs. launching a 0-to-1 initiative",
          inputMaterial: "Situational imagery: Current role mirrors Hexagram 55 (Feng/Abundance past midday with internal friction); new venture mirrors Hexagram 3 (Zhun/Difficulty at the Beginning—scarce resources yet open potential).",
          taskGoal: "Contrast the strategic momentum of advancing vs. holding ground, proposing phased timing and mindset adjustments",
          customConstraints: "Stay strictly within classical symbolic logic; reject fatalistic fear-mongering and highlight human agency",
          outputHighlight: "Hexagram momentum diagnosis, advance/hold trade-offs, phased timing guidance",
          extraNotes: "Use an understated, lucid, reflective tone."
        }
      },
      "hum_poetry": {
        title: "Classical Poetry Prosody Critic",
        badge: "Pingshui Rhyme & Imagery",
        lens: "Master Pingshui tonal prosody, parallelism, regulated verse rules, and Tang-Song poetic imagery craft",
        demo: {
          contextEnv: "Polishing an original seven-character regulated verse (Qilü) about autumn reflection from a high tower",
          inputMaterial: "Draft poem with suspected tonal violations in the third couplet (neck couplet) and weak parallelism.",
          taskGoal: "Audit tone patterns (Ping/Ze), rhyme category, parallelism, and character repetition line by line, then propose refined revisions preserving the original mood",
          customConstraints: "Annotate exact tonal charts and flag violations (such as isolated Ping or triple-Ze endings) while preserving the contemplative autumn tone",
          outputHighlight: "Prosody audit table, refined poetic revision, before/after imagery notes",
          extraNotes: ""
        }
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
