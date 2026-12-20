// Curated from my private daily-learning notes: only the items worth keeping,
// grouped into sections. Summaries describe public sources, linked per entry.
// New picks are added by scripts/import-learning.js; edit by hand as needed.
export const learningSections = [
  {
    "slug": "agent-architecture",
    "title": "Agent architecture",
    "kicker": "Loops, graphs & decisions",
    "description": "How to shape agent systems: when one loop is enough, when to wire loops into a graph, and when a small decision model beats a big generative one.",
    "readTime": "9 min read",
    "entries": [
      {
        "slug": "claude-managed-agents-bedrock-preview",
        "title": "Claude Managed Agents on Bedrock",
        "date": "2026-12-14",
        "source": "AWS AI Blog",
        "url": "https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/",
        "takeaway": "AWS manages the agent loop and session state while tools run in an environment you control.",
        "summary": "AWS published a December 11 walkthrough of its Claude Managed Agents preview. An application sends tasks to a session and reads progress events. The service manages model calls and conversation history, while a tool runner executes commands in AgentCore runtime or on compute you operate.",
        "points": [
          "An agent definition holds the model, instructions and tools. A session holds a task conversation.",
          "IAM controls access. Tool runners can connect through PrivateLink.",
          "Session events record tool calls and replies for inspection."
        ],
        "tryIt": "Follow the official technical-writer walkthrough in a development AWS account, then inspect the session events and tool-runner permissions.",
        "caveat": "Preview availability depends on Region. Session history and memory persist until deleted. Commands inherit the tool runner’s access, so scope its files, credentials and network.",
        "flow": {
          "steps": [
            "Application task",
            "Managed session and model",
            "Tool runner",
            "Tool result",
            "Progress events"
          ]
        }
      },
      {
        "slug": "copilot-decision-models",
        "title": "Copilot Decision Models",
        "date": "2026-12-14",
        "source": "GitHub Changelog",
        "url": "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/",
        "takeaway": "Use a structured decision call to classify, route or score an input.",
        "summary": "GitHub announced decision models in public preview on December 12. They return probabilities for yes/no, multiple-choice and scoring questions in one pass. This gives an agent a smaller step for choosing a tool or deciding whether a request needs escalation.",
        "points": [
          "The Copilot SDK exposes decisions.ask for up to 32 questions over shared context.",
          "The CLI supports headless decisions through copilot -p with --decision and text or JSONL output."
        ],
        "tryIt": "Compare decision-model routing with your existing router on a labelled set of requests. Measure accuracy and time per decision.",
        "caveat": "Public preview across Copilot plans. Access is programmatic or headless, so look in the SDK and CLI documentation for the entry points.",
        "flow": {
          "steps": [
            "Shared context",
            "Structured questions",
            "Answer probabilities",
            "Route or escalate"
          ]
        }
      },
      {
        "slug": "software-factories-stream-palmer-and-poteto",
        "title": "Software Factories Stream: Palmer and poteto",
        "date": "2026-12-12",
        "source": "matt palmer (@mattyp)",
        "url": "https://x.com/mattyp/status/2131403649116979420",
        "takeaway": "93-min talk: a factory is just a trigger plus a loop.",
        "summary": "Matt Palmer and Lauren (poteto), who say they work on GrokBot / Grok Build at SpaceX AI, argue that a \"software factory\" is just an automated trigger feeding an agent loop. Do not automate a low-trust loop: first make agents write good code and verify themselves, mostly through deterministic checks.",
        "points": [
          "Low-trust loop: agent writes weak code, human reviews, re-prompts. Automating it just yields many bad PRs.",
          "Move checks up the \"poteto pyramid\": codebase design, types, linters, CI, tests over prose rules and human review.",
          "Add agent self-verification (runtime or formal), then add triggers (cron, webhook, email, alert)."
        ],
        "caveat": "Promotes their own products (GrokBot, Grok Build). Speakers note they have effectively unlimited tokens. Slides were not visible; names from audio may be misspelled.",
        "flow": {
          "steps": [
            "Trigger such as crash webhook or cron",
            "Cloud agent",
            "Deterministic checks and self verify",
            "PR for human review"
          ]
        }
      },
      {
        "slug": "master-prompt-simplify-vibecoded-projects",
        "title": "Master Prompt: Simplify Vibecoded Projects",
        "date": "2026-12-12",
        "source": "gabriel (@gabriel1)",
        "url": "https://x.com/gabriel1/status/2130749150522114306",
        "takeaway": "A long prompt telling an agent to reread your history and cut complexity 2-4x.",
        "summary": "A long X article that you paste into an agent to \"fix\" a project built by repeatedly prompting AI (\"vibe coding\"). It tells the agent to recover your real intent from all past prompts, question every big decision, and cut the project's size 2-4x while proving it still works.",
        "points": [
          "Read every raw prompt and transcript, not summaries, with strong recency bias; newer prompts win conflicts.",
          "Write down the real intent in a few sentences; assume 90 percent of what was said does not matter.",
          "Zoom out: research best practices, list 10 increasingly risky options, look for the much cheaper design.",
          "Rank the top 10 big-picture decisions to question; find root causes one level up instead of patching.",
          "Assume core abstractions are over-complex; remove cases, dead code and dependencies; prove it works."
        ],
        "caveat": "Very long prompt costs tokens; \"do extensive research online\" may send project context to web tools. Review any big rewrite before merging.",
        "flow": {
          "steps": [
            "All past prompts",
            "Real intent in a few sentences",
            "10 options and top 10 questions",
            "Ruthless simplification",
            "Proof it still works"
          ]
        }
      },
      {
        "slug": "yc-self-improving-company-with-ai",
        "title": "YC: Self-Improving Company with AI",
        "date": "2026-12-07",
        "source": "YouTube - Y Combinator",
        "url": "https://www.youtube.com/watch?v=X_JsIHUfUjc",
        "takeaway": "Tom Blomfield talk: run each company function as a self-improving AI loop.",
        "summary": "Blomfield argues that using AI as a 20-30% productivity \"copilot\" is the old way. Instead, make the company's knowledge legible to AI and run each function as a loop that senses, decides, acts, checks and learns, so it improves even overnight with humans in a supervisory role.",
        "points": [
          "Five-layer loop [02:45]: a sensor layer (customer emails, support tickets, code changes, cancellations, telemetry), a policy layer (what the agent may do, what needs human permission, what must be logged), a tool layer (deterministic APIs such as \"query my database\"), a quality gate (evals, deterministic checks, safety filters, human review for high-risk actions) and a learning step that feeds back to the top.",
          "The legibility rule [08:13]: record everything (partner emails, Slack, DMs, office hours). \"If it did not get recorded, it did not happen\" to the AI.",
          "Diarization [09:15]: you cannot feed 100,000 hours into a context window, so condense recordings into categorised summaries and give the AI \"breadcrumbs\"."
        ],
        "caveat": "High-level and opinion-led; the 5x revenue figure is a spoken claim without a source. Recording every conversation raises consent and privacy issues. Auto-merging agent code to production needs strong quality gates.",
        "flow": {
          "steps": [
            "Sensors - tickets, emails, telemetry",
            "Policy layer - rules and approvals",
            "Tool layer - deterministic APIs",
            "Quality gate - evals and checks",
            "Learning - fix and redeploy"
          ]
        }
      },
      {
        "slug": "strands-decider-v2",
        "title": "Strands Decider v2",
        "date": "2026-11-24",
        "source": "Matt Wood",
        "url": "https://www.linkedin.com/posts/themza_ai-field-note-strands-decider-v2-is-now-share-7530728038423109632-dtuA/",
        "takeaway": "Open decision models that score options in one forward pass.",
        "summary": "A family of five decision models built on Gemma 4 (E2B to 31B parameters, Apache 2.0). You give it a set of options and it returns a probability for each in a single forward pass, so agents can pick tools, route requests or judge results without generating text.",
        "points": [
          "Input: a context plus a list of options; output: one probability per option.",
          "One forward pass (one run through the model), no token generation, so it is fast and cheap.",
          "Calibrated confidence lets an agent decide to act, escalate to a bigger model, or ask a human.",
          "v2 accepts text, images and video, and is trained for long inputs such as agent execution traces."
        ],
        "caveat": "Benchmarks and savings are the author's figures. No repo or model link in the post; commenters ask for Bedrock availability.",
        "flow": {
          "steps": [
            "Agent context",
            "Options list",
            "Decider single pass",
            "Probability per option",
            "Act or escalate"
          ]
        }
      },
      {
        "slug": "barry-zhang-building-effective-agents",
        "title": "Barry Zhang: Building Effective Agents",
        "date": "2026-11-16",
        "source": "YouTube",
        "url": "https://www.youtube.com/watch?v=D7_ipDqhtwk",
        "takeaway": "Build the environment, tools and prompt first; optimise later, and debug by reading only what the agent sees.",
        "summary": "Anthropic engineer expands three ideas from the \"Building Effective Agents\" blog post: do not build agents for everything, keep them simple, and think from the agent's point of view. A workflow is a fixed chain of model calls; an agent chooses its own steps from environment feedback.",
        "points": [
          "An agent = model using tools in a loop, defined by environment, tools and system prompt.",
          "Build those three first; optimize (caching, parallel tool calls, progress display) later.",
          "Debug by reading only what the agent sees in its context window."
        ],
        "tryIt": "Before optimising an agent, read one failing run from start to finish using only what was in its context window.",
        "caveat": "Talk dates from 2025; predictions (multi-agent in production \"by end of this year\") refer to that year. The slides are not covered.",
        "flow": {
          "steps": [
            "System prompt with goals and limits",
            "Model call",
            "Tool action in environment",
            "Feedback"
          ],
          "loopBack": 1
        }
      },
      {
        "slug": "karpathy-stanford-llm-to-graph",
        "title": "Karpathy Stanford: LLM to Graph",
        "date": "2026-08-31",
        "source": "codila (@0xCodila)",
        "url": "https://x.com/0xcodila/status/2087976384324890626",
        "takeaway": "Raw model → prompt → agent → loop → graph: each rung buys reliability with structure, not cleverness.",
        "summary": "Karpathy's framework for how far you can push an LLM: start with a raw model, add a prompt, wrap it as an agent, let it loop, then connect multiple agents in a graph. His claim: a graph of simple agents beats a single clever prompt.",
        "points": [
          "10% - LLM: treat the model as a general-purpose computer reprogrammed at runtime",
          "30% - Prompt: give that computer a natural-language program",
          "50% - Agent: add goal, context, memory and tools so prediction becomes action",
          "70% - Loop: separate the inner loop (learns from context) from the outer loop (updates weights via training)",
          "100% - Graph: organize multiple agents as data-dependent message passing over a directed graph"
        ],
        "tryIt": "Watch the 1-hour talk, then sketch your current Copilot CLI/agent setup as LLM→Prompt→Agent→Loop→Graph to see which stage you're actually stuck at.",
        "caveat": "It's a mental model, not a library - no code to run; value only comes from actually applying it to a real agent design.",
        "flow": {
          "steps": [
            "LLM",
            "Prompt",
            "Agent",
            "Loop",
            "Graph"
          ]
        }
      },
      {
        "slug": "loop-vs-graph-engineering-explainer",
        "title": "Loop vs Graph Engineering Explainer",
        "date": "2026-09-13",
        "source": "Sumanth (@Sumanth_077)",
        "url": "https://x.com/sumanth_077/status/2097689190712692965",
        "takeaway": "Start with one loop for one coherent task; move to a graph only for parallelism, different permissions or human gates.",
        "summary": "Clear definitions: a \"loop\" is one agent's own plan→act→verify→repeat cycle; a \"graph\" is the layer above that wires multiple loops/tools/agents together via explicit nodes and edges. You start with a loop for one coherent task, move to a graph once work needs parallelism, different permissions, or human approval steps.",
        "points": [
          "Loop: one agent plans, acts, verifies and repeats until the task is done or it stops.",
          "Graph: the layer above, wiring several loops, tools or agents together with explicit nodes and edges.",
          "Move from a loop to a graph when work needs parallelism, different permissions or a human approval step."
        ],
        "tryIt": "Take one multi-step agent task and ask whether it needs parallel work, different permissions or a human approval step. If not, keep it as one loop.",
        "caveat": "High-level framing only, no code or repo attached.",
        "flow": {
          "steps": [
            "Task given to agent",
            "Plan",
            "Act",
            "Verify, repeat or stop"
          ]
        }
      },
      {
        "slug": "loops-and-graphs-approval-course",
        "title": "Loops and Graphs: Approval Course",
        "date": "2026-09-13",
        "source": "Hanako (@hanakoxbt)",
        "url": "https://x.com/hanakoxbt/status/2091515787366306154",
        "takeaway": "A loop needs a check that can fail. Gate approvals on blast radius, and retry only the failing unit.",
        "summary": "The most practical of the four loop/graph posts. A loop is only real if it has a check that can fail (not just \"no error = success\"). A graph is nodes (splitter, worker, code node, gate) and edges (only where one step's output actually feeds the next - if you can't name the variable that crosses, there's no real dependency and you're waiting for nothing). The key operational advice: gate approvals on how expensive a mistake is to undo (blast radius), not on the model's self-reported confidence; and when a step fails, send back only the failing unit, never the whole batch.",
        "points": [
          "A loop = produce, check, correct, repeat until green - write the failure condition first, before the work itself",
          "A graph's nodes come in four types: splitter (cuts work into units), worker (does one unit in its own context), code node (deterministic merging/dedup - no model needed), gate (approves or rejects)",
          "Edges should only exist where output truly feeds the next step; chained-but-independent steps (\"summarize, then check weather\") don't need an edge",
          "Two return paths: a short \"correction\" edge sends one failing unit back to be fixed; a long \"learning\" edge turns a confirmed cause into a constraint for the splitter, so future runs don't repeat it",
          "Gate decisions should sort by blast radius (reversible & contained vs reversible-but-wide vs hard-to-reverse/irreversible), not by model confidence score"
        ],
        "tryIt": "Before the next agent task, write the check that would make it fail, and sort its approval gates by how hard a mistake would be to undo.",
        "caveat": "No code/repo, just a written framework; needs translating into your own orchestration tooling to be useful.",
        "flow": {
          "steps": [
            "Splitter cuts work into units",
            "Workers process units",
            "Gate checks blast radius",
            "Approve or send unit back"
          ]
        }
      },
      {
        "slug": "agent-graphs-beat-agent-chains",
        "title": "Agent Graphs Beat Agent Chains",
        "date": "2026-09-20",
        "source": "rvaniaaaa (@rvaniaaaa)",
        "url": "https://x.com/rvaniaaaa/status/2101296533899510266",
        "takeaway": "Fan out single-purpose workers, reduce with plain code, and verify with a fresh skeptic that never saw the worker's context.",
        "summary": "Argues most multi-agent systems are slow not because of weak models but because they're built as a straight-line sequence of steps; running independent steps as a parallel graph instead removes most of the wasted waiting.",
        "points": [
          "A node = one agent with one job (e.g. review one file); an edge = a real data dependency, not an arbitrary wait someone invented",
          "Fan out: run many single-purpose agents in parallel (one per competitor, file, or claim)",
          "Reduce: combine results with plain code, spending no extra model tokens",
          "Verify: a fresh \"skeptic\" agent checks each finding - critically, with its own clean context, never the worker's conversation history",
          "Synthesize once from what survived verification"
        ],
        "tryIt": "Find two steps in an agent pipeline that share no data, run them in parallel, and have a fresh-context reviewer check the findings.",
        "caveat": "The $165K/535K-line case is a single anecdote with no linked source or repro; this is an architectural pattern to borrow, not a tool to install.",
        "flow": {
          "steps": [
            "Fan out: parallel agents",
            "Reduce: plain code",
            "Verify: fresh context",
            "Synthesize once"
          ]
        }
      },
      {
        "slug": "andrew-ng-graph-engineering-course",
        "title": "Andrew Ng Graph Engineering Course",
        "date": "2026-08-30",
        "source": "Mahax (@Mahaximus_)",
        "url": "https://x.com/mahaximus_/status/2087243572361994678",
        "takeaway": "A free, structured way to learn the graph pattern end to end.",
        "summary": "A free, structured course that walks from a single basic agent up to a full \"graph\" of agents that can modify their own structure - aimed at people who already know simple agent loops and want the next level.",
        "points": [
          "Starts with a single agent calling a single tool",
          "Builds up \"loop engineering\" - an agent repeating steps until done",
          "Moves to \"graph engineering\" - multiple agents/steps wired as a graph, not just a straight loop",
          "Shows agents that can rewrite their own graph structure",
          "Ends with a full multi-agent graph system"
        ],
        "tryIt": "Watch the video, then follow the companion guide the poster references (not fetched in this research).",
        "caveat": "2 hours long, no repo or written guide fetched here - would need to watch to extract anything concrete.",
        "flow": {
          "steps": [
            "Single agent",
            "Loop engineering",
            "Graph engineering",
            "Self-rewriting graph system"
          ]
        }
      },
      {
        "slug": "strands-decider-at-amazon",
        "title": "Strands Decider at Amazon",
        "date": "2026-11-12",
        "source": "Strands Agents",
        "url": "https://strandsagents.com/blog/amazon-saves-millions-replacing-sonnet-with-strands-decider/",
        "takeaway": "For closed choices from a stable catalogue, a decision model can hold quality at a fraction of the cost.",
        "summary": "Amazon engineers replaced Claude Sonnet 4.6 with a small decision model to label tickets into 20 categories. Quality held, cost dropped about 98%.",
        "points": [
          "A decision model gets state plus a question with options and returns a probability per option and a confidence; it cannot write text.",
          "Ticket events go SQS to Lambda to a SageMaker endpoint running the E4B (Gemma 4) build on ml.g5.xlarge.",
          "An AppConfig switch with three modes (BEDROCK, DUAL, DECIDER) let them run both models on real traffic and compare.",
          "Label descriptions were rewritten as 1-2 sentence options to fit a 4,096-token window."
        ],
        "tryIt": "`pip install strands-decider`",
        "caveat": "Only fits closed choices from a stable catalog with short context. Vendor blog. Needs GPU hosting.",
        "flow": {
          "steps": [
            "Ticket event",
            "SQS queue",
            "Lambda reads AppConfig mode",
            "SageMaker decider endpoint",
            "Label applied"
          ]
        }
      },
      {
        "slug": "gemini-decision-1",
        "title": "Gemini Decision 1",
        "date": "2026-11-12",
        "source": "Logan Kilpatrick (@OfficialLoganK)",
        "url": "https://x.com/OfficialLoganK/status/2120581433639198885",
        "takeaway": "A hosted decision model for cheap classification and routing steps inside a larger agent.",
        "summary": "A decision model picks from given options instead of writing text. Google now offers one in the Gemini API, free to try.",
        "points": [
          "You send state plus a question with options; the model returns its choice.",
          "Inputs can be image, audio, video or PDF; 256K context window."
        ],
        "tryIt": "Try it free in the Gemini API on one routing or classification step: send the state, a question and the options.",
        "caveat": "\"1K questions\" is not explained in the post. The post gives no accuracy data.",
        "flow": {
          "steps": [
            "Input: text, image, PDF",
            "Question with options",
            "Gemini Decision 1",
            "Chosen option"
          ]
        }
      }
    ]
  },
  {
    "slug": "ai-native-engineering",
    "title": "AI-native engineering",
    "kicker": "How teams actually ship with agents",
    "description": "Practices from teams running agents across the whole delivery lifecycle: verification, layered review, cost control and keeping humans in charge of the reasoning.",
    "readTime": "15 min read",
    "entries": [
      {
        "slug": "poteto-stream-20-agent-tips",
        "title": "Poteto Stream: 20 Agent Tips",
        "date": "2026-12-17",
        "source": "aneri (@0xaneri)",
        "url": "https://x.com/0xaneri/status/2132897573266772327",
        "takeaway": "20 practical habits for managing coding agents, from a 4.5-hour game-building stream.",
        "summary": "A 20-point recap plus a ~5-minute highlight video of @poteto building a game with a team of named AI agents. The core idea: manage agents like a small studio team - give roles, ask questions, request status and honest feedback, and save parallel \"swarms\" for work that truly splits.",
        "points": [
          "Each agent gets a name and a job (QA, concept art, game design, community, sound design).",
          "The human acts as manager: hands off work, asks for restatements, status updates and reviews.",
          "Agents do research, playtesting and write a handoff note at end of day."
        ],
        "caveat": "This is a highlight clip, not the full 4.5-hour stream; audio alone cannot show the on-screen tooling. \"Rage\" and \"raise the stakes\" tips are anecdotal, not measured.",
        "flow": {
          "steps": [
            "Human manager",
            "Named specialist agents",
            "Research, build, playtest",
            "Status, feedback, handoff note"
          ]
        }
      },
      {
        "slug": "agentic-software-factory-deep-dive",
        "title": "Agentic Software Factory Deep Dive",
        "date": "2026-12-13",
        "source": "YouTube",
        "url": "https://www.youtube.com/watch?v=pNmfMi-yjZk",
        "takeaway": "Builder.io talk on agent loops that turn telemetry and feedback into verified, reviewed PRs.",
        "summary": "A \"software factory\" is a set of scheduled coding-agent jobs that read bug reports, error logs and user feedback, fix only the issues an agent can reproduce and verify, open pull requests, review them and ship them under configurable policies. The speaker runs most work on his open-source Agent-Native project this way, using published skills (reusable agent instructions) that work in Codex or Claude Code.",
        "points": [
          "**Collect:** a scheduled skill (`factory collect`) pulls inputs such as Sentry errors, logs, uptime and P90 latency, GitHub issues and in-app feedback, then applies a policy defined in a YAML file plus natural-language prompts [02:34-03:13].",
          "**Fix:** default policy accepts only clearly verifiable issues - the agent must reproduce, fix and verify - in its own isolated git worktree, then opens a PR. Anything else is batched for humans [03:13-04:22].",
          "**Babysit and review:** the authoring agent must answer every review comment and CI failure; a separate review agent checks CI, conflicts and unresolved comments, then an approval policy decides auto-merge or human review [04:22-05:37].",
          "**Oversight:** a watchdog skill nudges stalled threads; a weekly lookback skill hunts recurring issues and hands them to a larger model for a holistic fix [08:31-11:51]."
        ],
        "tryIt": "See the README at github.com/builderio/skills (installer CLI mentioned at 16:47; exact command not given in audio).",
        "caveat": "The speaker's own claims, not independent results; the agent runs with your real credentials and comments as you; auto-merge needs strong tests and a beta stage; browser verification is memory- and token-hungry; slide and screen content not captured from audio; model names may be misheard.",
        "flow": {
          "steps": [
            "Telemetry and feedback",
            "Factory collect and policy",
            "Agent fixes and verifies in worktree",
            "PR babysit and review",
            "Approval policy: ship or human"
          ]
        }
      },
      {
        "slug": "harness-engineering-agent-teams",
        "title": "Harness Engineering: Agent Teams",
        "date": "2026-12-12",
        "source": "Pontiuz (@0xPontiuz)",
        "url": "https://x.com/0xpontiuz/status/2129232013731176610",
        "takeaway": "Guide: one writer, read-only helpers, clean-context reviewer, verifier.",
        "summary": "A \"harness\" is everything around the model: tools, permissions, shared files, checks. The article argues multi-agent teams fail between agents, not inside them, and gives seven fixes. Core rule: \"intelligence runs in parallel, actions stay single-threaded.\"",
        "points": [
          "One writer per area; other agents only read, research and report.",
          "A delegation contract for each subagent: objective, output format, tools, boundaries.",
          "Shared state in repo files (for example PLAN.md), not messages.",
          "Reviewer with clean context: sees only the contract, the diff and test output.",
          "A verifier seat: nothing is done until a check passes; team size scales with the task."
        ],
        "caveat": "Secondary summary of others' claims; numbers are quoted, not re-measured. Contrast with d, which argues against predefined roles.",
        "flow": {
          "steps": [
            "Lead writes PLAN.md",
            "Read-only agents map code",
            "Single builder writes code",
            "Clean-context reviewer",
            "Verifier runs checks"
          ]
        }
      },
      {
        "slug": "dex-horthy-12-rules-anti-slop",
        "title": "Dex Horthy: 12 Rules Anti-Slop",
        "date": "2026-12-08",
        "source": "YouTube",
        "url": "https://www.youtube.com/watch?v=-NFMsM2y0Vk&feature=youtu.be",
        "takeaway": "Talk on running an agent software factory without shipping low-quality code.",
        "summary": "Dex Horthy (formerly CEO of HumanLayer, now at Factory) argues a \"software factory\" (an automated pipeline where agents build, test and ship) is just quality engineering applied to agents. Agents are good at one-off tasks but poor at evolving a codebase over time, so humans must plan, verify and own the result. He closes by launching an Anti-Slop Manifesto.",
        "points": [
          "Forward pressure: route feature requests and incidents straight into the factory, so an on-call engineer wakes to a proposed fix PR, not just a stack trace.",
          "Back pressure: agent code review, agent testing, CI, linters and even formal verification clean up mistakes before a human sees the work.",
          "Plan before building, weighted by \"expected difficulty\" = chance it must change x cost to change it: skip debate on button colours, get database schemas right.",
          "Give agents ways to verify their own work: screenshots, browsers, video, curl, and a runnable build environment."
        ],
        "caveat": "Speaker works at Factory, a vendor in this space. Benchmark numbers are his claims and were not independently checked here. Captions are machine-translated and contain obvious mishearings; slide content is not visible from audio, so the 12 rules are not all listed explicitly.",
        "flow": {
          "steps": [
            "Requests and incidents",
            "Plan and spec",
            "Agent builds",
            "Back pressure: review, tests, linters",
            "Human verifies and ships"
          ]
        }
      },
      {
        "slug": "anatomy-of-an-ai-software-factory",
        "title": "Anatomy of an AI Software Factory",
        "date": "2026-12-08",
        "source": "Daily Dose of Data Science",
        "url": "https://www.dailydoseofds.com/p/anatomy-of-an-ai-software-factory/",
        "takeaway": "Guide plus Claude Code plugin for parallel agents with inspection and a merge queue.",
        "summary": "A guide to running many coding agents on one repo without chaos, modelled on a car assembly line. It ships as a Claude Code plugin of plain files (subagents, skills, hooks, git worktrees) plus a demo app, Paper Tracker, with a ticket backlog.",
        "points": [
          "Separate agents per station: spec-writer, builder (in its own git worktree, i.e. a separate checkout), read-only evaluator, approver",
          "The builder never grades its own work; the evaluator collects its own evidence (the article cites Anthropic finding self-grading is overly positive)",
          "Hard rules decide which changes a human must see",
          "A merge queue merges branches one at a time and re-runs tests on the merged result",
          "`/factory:run` acts as the line supervisor; the factory itself is improved when it gets something wrong"
        ],
        "caveat": "Young repo (created 2026-11-30, ★23), no license listed. Running several agents costs tokens; the README has a cost/limits section worth reading first.",
        "flow": {
          "steps": [
            "Ticket",
            "Spec writer",
            "Builder in worktree",
            "Independent evaluator",
            "Approver and merge queue",
            "main"
          ]
        }
      },
      {
        "slug": "karpathy-llm-learning-path",
        "title": "Karpathy LLM Learning Path",
        "date": "2026-11-26",
        "source": "Hao Hoang",
        "url": "https://www.linkedin.com/posts/hoang-van-hao_i-screen-ai-engineer-candidates-the-gap-share-7531134560613449728-8PO7/",
        "takeaway": "Seven Karpathy repos in order, from autograd to an agent that runs experiments.",
        "summary": "A hiring screener's ordered reading list of seven free Karpathy repositories. Each step answers the question the previous one leaves open, taking you from how a network learns to a full chat model and an agent that runs training experiments.",
        "points": [
          "**micrograd** - backpropagation (how a network computes which way to adjust its weights) in an automatic-differentiation engine of about 100 lines, plus a 50-line neural-net library.",
          "**nn-zero-to-hero** - 8 lectures from one neuron to GPT; lecture 1 builds micrograd.",
          "**minbpe** - a BPE tokenizer (splits text into the sub-word pieces a model reads); its GPT-4 version matches tiktoken's token IDs.",
          "**nanoGPT** - a ~300-line model and ~300-line training loop. Its README now marks it deprecated in favour of nanochat; read it for clarity, not to train.",
          "**llm.c** - GPT-2 training in plain C and CUDA, showing what PyTorch does for you (CPU reference ~1,000 lines).",
          "**nanochat** - a GPT-2-level chat model for about $48, roughly 2 hours on 8xH100; the README puts GPT-2's 2019 training at ~$43,000.",
          "**autoresearch** - an agent edits train.py, trains 5 minutes, keeps the change only if validation loss improves, and repeats: about 100 experiments overnight on one GPU."
        ],
        "tryIt": "`git clone https://github.com/karpathy/micrograd`",
        "caveat": "Lectures and repos take weeks, not hours. nanochat's quoted cost assumes rented 8xH100 GPUs. nanoGPT is deprecated for training.",
        "flow": {
          "steps": [
            "micrograd - backprop",
            "minbpe - tokenizer",
            "nanoGPT - training loop",
            "llm.c - C and CUDA",
            "nanochat - full pipeline",
            "autoresearch - agent experiments"
          ]
        }
      },
      {
        "slug": "lauren-tan-slop-into-gold",
        "title": "Lauren Tan: Slop into Gold",
        "date": "2026-11-17",
        "source": "Alejo (@ecommartinez)",
        "url": "https://x.com/ecommartinez/status/2122049134660034936",
        "takeaway": "Talk: turn every agent correction into a lint rule and invest in verification.",
        "summary": "Lauren Tan explains how her team made the codebase trustworthy enough that agents merge most of their own PRs. The core move: turn every correction into a deterministic check (lint rule, type, architecture) and spend most tokens on verification, not generation.",
        "points": [
          "An \"inverse pyramid\" of where to invest: code and API design, then lint rules, types and tests, then runtime and formal verification, then a little prose (rules, skills, AGENTS.md).",
          "The codebase is the agent's biggest input, so anti-patterns get copied; keep it clean.",
          "Agents produce verification artifacts (videos, screenshots, diagrams) that replace most code review."
        ],
        "caveat": "Numbers are the speaker's claims, not independently checked. Taken from an auto-generated transcript, so names like GrokBot, Dune, PStack and Bombadil may be misspelled. Auto-merge without human review depends on very strong checks.",
        "flow": {
          "steps": [
            "Agent makes a mistake",
            "Add lint rule or API constraint",
            "Agent verifies with tests and recordings",
            "Agent merges its own PR"
          ]
        },
        "tryIt": "Next time you correct an agent, add a lint rule, type or test that catches the mistake instead of another line in AGENTS.md."
      },
      {
        "slug": "copilot-fusion-benchmarks",
        "title": "Copilot Fusion Benchmarks",
        "date": "2026-11-18",
        "source": "Jorge Balderas",
        "url": "https://www.linkedin.com/posts/balderas_microsoftignite-githubcopilot-copilotfusion-share-7528585745163472896-XsNi/",
        "takeaway": "Copilot Fusion tops Terminal-Bench 4.1, and a hands-on test shows a wide cost gap between five models.",
        "summary": "Terminal-Bench compares whole agent harnesses (model plus orchestration, tools and runtime), and Copilot Fusion now leads version 4.1 per the keynote. The author then ran one personal prompt across five models and found large cost differences for similar run times.",
        "points": [
          "Terminal-Bench ([tbench.ai](https://www.tbench.ai/)) scores agents doing terminal tasks, so the harness matters, not only the model.",
          "The author used the VS Code Agents feature Compare Model Results with the prompt \"Implement shopping cart using cart.png\".",
          "Cost is shown in AI Credits (1 credit = $0.01 USD).",
          "Headline claim: Fusion scores 71.2% on Terminal-Bench 4.1, against 65.8% for Claude Opus 5.5 in Claude Code, at 57% lower cost.",
          "In the personal test, Fusion used 2.9 credits and MAI Code 2 used 14.3, while Claude Opus 5.5, Gemini 4 Carbon and GPT-6.2 Sol used 129 to 159; most finished in 17 to 20 minutes."
        ],
        "caveat": "The personal test is one prompt, one run. The author appears to work on GitHub Copilot, and the benchmark claim is GitHub's own. The author's own takeaway: test against your actual workloads.",
        "flow": {
          "steps": [
            "One prompt",
            "Compare Model Results",
            "Five models run in parallel",
            "Compare credits, time and output"
          ]
        },
        "tryIt": "In VS Code Agents, run one of your own prompts through Compare Model Results and compare credits, time and output."
      },
      {
        "slug": "agent-eval-as-a-quality-system",
        "title": "Agent Eval as a Quality System",
        "date": "2026-11-12",
        "source": "Ben (Xiaojun) Li (LinkedIn)",
        "url": "https://www.linkedin.com/posts/xiaojunli_agent-eval-is-a-product-quality-system-not-share-7525276550393626624-bqbV/",
        "takeaway": "Who should own agent evals, and how to start them.",
        "summary": "Evals (tests that score an agent on your own cases) should drive releases. The author says Anthropic's model is a central evals team owning the infrastructure while PMs and engineers write and run their own eval tasks.",
        "points": [
          "Start with 20-50 tasks taken from real failures; grade the end state the agent leaves.",
          "Keep capability evals (low pass rate) apart from regression evals (near 100%).",
          "Use pass^k, where all k trials must pass, for behaviour that has to be reliable.",
          "Grade full traces of model calls, tool calls and handoffs, not only the final answer."
        ],
        "tryIt": "Turn the last 20 agent failures you saw into eval tasks, and grade each by the state the agent leaves behind.",
        "caveat": "The Anthropic and OpenAI practices are the author's summary of their guides. The post also promotes a book and an event.",
        "flow": {
          "steps": [
            "Real failures",
            "Eval tasks",
            "Grade end state and trace",
            "Capability or regression set",
            "Release decision"
          ]
        }
      },
      {
        "slug": "claude-code-team-code-review",
        "title": "Claude Code Team Code Review",
        "date": "2026-11-06",
        "source": "claude.dev Blog",
        "url": "https://claude.dev/blog/solving-code-review-at-anthropic/",
        "takeaway": "Move code reading to machines in layers, track reverts as the guardrail, and spend human attention where the risk is.",
        "summary": "Claude writes about 90% of Claude Code's code, so the team moved most code reading to machines and optimised for human attention. From June to September merged PRs more than doubled while the revert share fell by over 40%.",
        "points": [
          "Goal: most PRs merge with at most one human in the loop (can be the author) with no rise in reverts or incidents. They track human approvals per PR, comments and wait time; revert and incident rates are the guardrail.",
          "Layer 1, before a PR exists: Claude must show verification output (tests, build, screenshot), then a fresh-context subagent reviews the diff. Repeated findings are fixed at the source via skills, lint rules, CLAUDE.md and REVIEW.md (owner-written: what failure looks like, cap nits, require file and line evidence).",
          "Layer 2: AI review on every PR (Quick / Standard / Deep). Several agents hunt bugs in parallel, another group votes, and only agreed findings are posted, tagged Important, Nit or Pre-existing. Every finding must be fixed or resolved with a reason.",
          "Layer 3: blocking security review (also available as an open-source GitHub Action and /security-review). Layer 4: lint, types, tests and build. Fast rollback sits under all layers.",
          "Context: Anthropic's monorepo went from about 2,500 changes per day in May to more than 30,000 in September."
        ],
        "tryIt": "run `/code-review` or `/security-review` inside Claude Code",
        "caveat": "Code Review for Claude Code is on Team and Enterprise plans. Numbers are self-reported by the vendor. Research text stopped after layer 4.",
        "flow": {
          "steps": [
            "Author plus Claude verify locally",
            "Subagent diff review",
            "AI PR review with voting",
            "Blocking security review and CI",
            "Human check where risk is"
          ]
        }
      },
      {
        "slug": "critical-thinking-with-agents",
        "title": "Critical Thinking With Agents",
        "date": "2026-11-06",
        "source": "Addy Osmani (@addyosmani)",
        "url": "https://x.com/addyosmani/status/2117512471930167377",
        "takeaway": "Offload, don't surrender: form a hypothesis first and define what 'verified' means before the agent starts.",
        "summary": "As models improve, outputs are mostly right and rarely demand a second look, so engineers slowly stop checking them. Osmani gives a spectrum (offloading, deferral, surrender) and a set of questions to keep ownership of the reasoning while still using agents heavily.",
        "points": [
          "**Offloading** (good): you delegate the task but keep ownership of the result. **Deferral**: the agent's output becomes your input and stops being a hypothesis. **Cognitive surrender** (term from Steven Shaw and Gideon Nave, Wharton): the output quietly becomes yours and you no longer check it.",
          "Surrender builds \"comprehension debt\": code looks clean and tests pass, but nobody can explain it when it must change. He notes the Claude Code team rebuilds understanding on demand by asking Claude to explain a slice.",
          "Rule of thumb: delegate fully where being wrong is cheap; keep the reasoning where others live with the consequences.",
          "Self-check questions: Did I form a hypothesis before asking? Am I using it to help me think or to replace thinking? What would have to be true for this to be wrong? Have I heard the counter-argument (ask another model to argue the opposite)? Would I bet on this in front of its maintainer? What am I no longer practising?",
          "Verification is the new bottleneck: give the agent a way to verify (tests, property tests, app interaction), but beware \"surrendered verification\" - a green check written with the same mistake as the feature proves nothing. Define \"verified\" upfront."
        ],
        "tryIt": "On the next agent task, write down your hypothesis and what \"verified\" means before you start, then go through the self-check questions.",
        "caveat": "Opinion essay, no data. This summary does not cover the end of the article.",
        "flow": {
          "steps": [
            "Write hypothesis first",
            "Delegate to agent",
            "Agent verifies with tests",
            "Ask what the check did not prove",
            "Own the decision"
          ]
        }
      },
      {
        "slug": "anthropic-scion-source-control",
        "title": "Anthropic Scion Source Control",
        "date": "2026-10-14",
        "source": "Rahul Patil (LinkedIn)",
        "url": "https://www.linkedin.com/posts/rahul-patil-a0944836_we-now-merge-more-than-30000-code-changes-share-7515890280932499456-C2mn/",
        "takeaway": "Anthropic replaced git for its monorepo with an in-house system to handle 30,000+ merges a day.",
        "summary": "Anthropic replaced git for its monorepo (one big repository holding all code) with Scion, an in-house version control system. Seven engineers built it and migrated in five months, with Claude writing much of the code.",
        "points": [
          "Scion replaces git for the monorepo; the author says it is not a git replacement for most teams.",
          "Permissions can be set down to individual directories.",
          "Review tooling tells a comment-only change from a sensitive logic change, so humans focus on the risky ones.",
          "Quality comes from hermetic simulations (isolated, repeatable test environments) of every known interaction, plus fuzzing and rate limiting.",
          "Merges went from about 2,500 a day in May to more than 30,000; engineers owned the design, and much of the work was telling Claude no when it broke a core constraint."
        ],
        "tryIt": "Read the engineering write-up, [Redesigning source control at Anthropic](https://www.anthropic.com/engineering/redesigning-source-control).",
        "caveat": "Internal tool, not available to use. Commenters note lock-in to one internal owner and gaps in accountability for unowned directories.",
        "flow": {
          "steps": [
            "Engineer or Claude change",
            "Scion monorepo",
            "Directory permissions check",
            "Review tooling sorts risk",
            "Merge"
          ]
        }
      },
      {
        "slug": "uber-software-factory-cost",
        "title": "Uber Software Factory Cost",
        "date": "2026-08-31",
        "source": "Uber Engineering (@UberEng)",
        "url": "https://x.com/ubereng/status/2093444169037762840",
        "takeaway": "Benchmark models on your own real work, route subagents to cheaper models and cap reasoning effort by default.",
        "summary": "How Uber runs AI coding agents across its whole SDLC (70%+ of PRs touched by agents, 3,600+ agent skills, 30K agent-skill runs/day) while cutting cost: pick the cheapest model that still passes a real-work benchmark, use weaker models for subagents, cache prompts longer, and cap reasoning effort.",
        "points": [
          "Build a benchmark from real work (e.g. real PRs with known bugs, graded easy/medium/hard)",
          "Run every candidate model (frontier or open-weight) on that benchmark behind one harness",
          "Pick whatever model is Pareto-optimal for cost vs quality right now, and keep re-checking as models change",
          "Default subagents (well-defined, low-reasoning sub-tasks) to cheaper models; keep the primary model on frontier for planning/evaluation",
          "Cap reasoning effort at \"Medium\" by default and auto-compact context at 400K tokens to cut output/input token spend",
          "Use a 1-hour prompt-cache TTL for interactive sessions (vs 5 min) since engineers often go idle >5 min between turns; keep subagents on 5-min TTL since their tasks are short"
        ],
        "tryIt": "Start small - build a 10-20 example benchmark from your own recent PRs/tasks and compare 2 models on cost vs pass rate before committing to one everywhere.",
        "caveat": "These are Uber's own numbers on Uber's own codebase/scale - explicitly stated as not directly transferable; replicating this needs a real benchmark harness and multi-model routing setup, which is itself a project, not a config change.",
        "flow": {
          "steps": [
            "Real PRs / work",
            "Benchmark harness",
            "Try frontier + open-weight models",
            "Pick Pareto-optimal model",
            "Re-check as models shift"
          ]
        }
      },
      {
        "slug": "meta-forum-ai-native-engineering",
        "title": "Meta Forum: AI-Native Engineering",
        "date": "2026-10-25",
        "source": "Engineering at Meta",
        "url": "https://engineering.fb.com/2026/10/15/ml-applications/how-meta-built-forum-ai-native-engineering/",
        "takeaway": "Precise specs, automated checks inside the loop, and rules added only after a mistake repeats.",
        "summary": "A small Meta team built Forum, a standalone Groups app, with an AI agent running the plan-build-test-fix loop. They moved from \"human-in-the-loop\" (person drives each step) to \"human-on-the-loop\" (agent drives, person sets goal and approves). Success was measured as verified changes that build, pass tests and survive review, not lines of code.",
        "points": [
          "Planning as precise, machine-readable specs: ambiguity makes agents fail",
          "Automated checks (build, unit tests, UI spec matching) inside the agent loop; PRs arrive with test plans and recorded verification sessions",
          "Navigation agents use the live app like a person and report regressions; agents also triage user feedback after launch",
          "Operating model: Rules (permanent instructions, added after a mistake repeats twice), Skills, Agents, Commands (chained workflows) and Hooks (e.g. lint after every agent turn)",
          "Gave agents tools to inspect the live view hierarchy instead of text descriptions; a separate sandbox build flavor keeps prototype code out of production"
        ],
        "tryIt": "Write the next agent task as a precise spec with its checks (build, tests), and add a rule to your instruction file only after a mistake repeats.",
        "caveat": "Internal Meta tooling; the post gives no numbers on overall speed-up.",
        "flow": {
          "steps": [
            "Engineer sets goal and spec",
            "Agent plans and codes",
            "Build, tests, UI checks",
            "Agent fixes and repeats",
            "Engineer reviews PR with evidence"
          ]
        }
      },
      {
        "slug": "airbnb-airchat-async-agents",
        "title": "Airbnb AirChat: Async Agents",
        "date": "2026-10-25",
        "source": "getdx.com podcast",
        "url": "https://getdx.com/podcast/beyond-the-cli-agentic-ai-for-async-workloads-and-non-developers/",
        "takeaway": "Adoption came from treating internal AI tooling as a product, not from mandates.",
        "summary": "Airbnb reached wide agentic AI use through its internal AirChat platform without mandates, and saw large output gains. They now focus on asynchronous agents (many agents running long tasks without constant watching).",
        "points": [
          "Treat internal AI tools like products: brand, onboarding, workshops, internal marketing",
          "Community learning: AI champions, train-the-trainer, hackathons",
          "Tooling: AirChat CLI, AirChat SDK (teams build their own AI apps), AirChat Remote (async agents), migration tooling"
        ],
        "tryIt": "Watch on YouTube: https://www.youtube.com/watch?v=lL9-yATNAo0",
        "caveat": "Self-reported company metrics; 40-minute talk."
      },
      {
        "slug": "claude-code-token-costs-and-cache",
        "title": "Claude Code: Token Costs and Cache",
        "date": "2026-10-27",
        "source": "Residual (@res1dualedge)",
        "url": "https://x.com/res1dualedge/status/2114100837119037817",
        "takeaway": "Every tool result becomes future input: keep sessions focused, keep prefixes stable, and measure whole tasks.",
        "summary": "The attached video explains where Claude Code tokens go and how to reduce wasted work without removing useful context. Its central mechanism is the growing request history: every tool result becomes input to later requests, while an unchanged prefix can use the cheaper prompt cache. Choose the model and effort deliberately, keep each session focused, and measure cache use before assuming that more agents or fewer prompts will save money.",
        "points": [
          "The harness assembles the current request from instructions, available tools and accumulated history.",
          "The model emits an answer or a tool call. The harness executes tool calls and appends their results.",
          "An identical initial prefix can reuse the prompt cache. New material still needs processing.",
          "Context hygiene reduces repeated input. Matching model and effort to the task controls the cost of processing that input and producing output.",
          "Measure the complete task, including subagents and retries, rather than comparing final-answer length."
        ],
        "tryIt": "Inspect the context and usage views in your installed Claude Code version, then run one known task in a fresh session with the existing quiet test command. Check current product help before changing any setting.",
        "caveat": "Pricing, cache lifetimes, settings and model-specific exceptions are the speaker's claims at recording time and can change. Speech recognition mishears some product names and command spellings, so uncertain model names and exact configuration keys are deliberately omitted. The video does not supply a reproducible swarm implementation or controlled cost benchmark."
      },
      {
        "slug": "boris-cherny-on-claude-code-prompting",
        "title": "Boris Cherny on Claude Code Prompting",
        "date": "2026-10-07",
        "source": "Deep Genius AI (@Deep_GeniusAi)",
        "url": "https://x.com/deep_geniusai/status/2107132153582547307",
        "takeaway": "The biggest lever is giving the agent a way to verify its own work.",
        "summary": "A thread-split recording of a ~28-minute talk by Anthropic engineer Boris Cherny (creator of Claude Code) given at the \"Code w/ Claude\" event. It's less \"prompt wording tips\" and more practical setup: CLAUDE.md project memory files, keyboard/memory shortcuts, and running parallel Claude Code sessions for bigger tasks.",
        "points": [
          "CLAUDE.md: a project-root file Claude Code reads automatically for persistent context (conventions, architecture notes, do/don't rules), so you don't repeat yourself every session.",
          "Memory shortcuts: commands to save/recall context mid-session instead of re-explaining.",
          "Parallel sessions: running multiple Claude Code instances on different parts of a task at once.",
          "Prompting technique: structuring asks around the tool's actual settings rather than just wording the request differently."
        ],
        "tryIt": "Create a `CLAUDE.md` in a repo root with project conventions and architecture notes, then open a Claude Code session there and see if it's picked up automatically.",
        "caveat": "Video content only (no written doc), French-language repost framing, no repo or artifact to inspect directly - treat as a workflow idea to validate hands-on."
      },
      {
        "slug": "karpathy-s-llm-output-tips",
        "title": "Karpathy's LLM Output Tips",
        "date": "2026-10-04",
        "source": "Andrej Karpathy (@karpathy)",
        "url": "https://x.com/karpathy/status/2105819303471976479",
        "takeaway": "When output is hard to understand, climb the ladder: plain controlled English, then a diagram, then an interactive page.",
        "summary": "As models write more of our work, the bottleneck shifts to us understanding the output. Karpathy lays out an escalating ladder of output formats to make that easier: controlled-English text, then diagrams, then interactive HTML pages, then fully custom explainer videos (e.g. \"3blue1brown style\" with narration).",
        "points": [
          "Ask for ASD-STE100 (or \"80% of the way there\") instead of normal prose for cleaner writing",
          "If text is still hard to parse, ask for a diagram instead",
          "If a diagram isn't enough, ask for an interactive HTML page",
          "If that isn't enough, ask for a bespoke narrated explainer video (needs an API key, e.g. ElevenLabs, or a free local alternative)"
        ],
        "tryIt": "Ask your agent: \"Explain this in ASD-STE100, then as a diagram if that's clearer.\"",
        "caveat": "Video generation step needs an API key (cost) and is described as \"just starting to work\" - least mature rung of the ladder.",
        "flow": {
          "steps": [
            "Plain text answer",
            "Controlled English",
            "Diagram",
            "HTML page",
            "Explainer video"
          ]
        }
      },
      {
        "slug": "elephant-goldfish-model-spec-review",
        "title": "Elephant-Goldfish Model: Spec Review",
        "date": "2026-11-16",
        "source": "Pallavi Ahuja",
        "url": "https://www.linkedin.com/posts/progressivethinker_googles-19k-star-github-repo-deliberately-share-7527645218007912448-EU7L/",
        "takeaway": "If a reviewer with no chat history cannot follow the spec, the spec is not finished.",
        "summary": "An agent plugin where one agent (the Elephant) keeps the full conversation and drafts the spec, and fresh agents (Goldfish) review the spec with no chat history. If a reader without the conversation cannot follow the design, the doc is not finished.",
        "points": [
          "Elephant holds project context and drafts the specification.",
          "Goldfish reviewers get only the document and its referenced source files.",
          "They check design sense, clarity, fit with the code and implementation readiness.",
          "You resolve findings and approve the spec before implementation.",
          "Seven skills: brainstorming, drafting, independent review, resolution, codebase docs and doc drift checks."
        ],
        "tryIt": "`claude plugin marketplace add google/elephant-goldfish-model && claude plugin install egm@egm`, then `/egm:egm-review docs/designs/<doc>.md`",
        "caveat": "As one commenter says, it grades legibility, not correctness: a clear spec can still be wrong about the world. Licence not stated.",
        "flow": {
          "steps": [
            "Engineer and Elephant agent",
            "Draft spec",
            "Fresh Goldfish reviewers",
            "Findings",
            "Engineer approves"
          ]
        }
      },
      {
        "slug": "ai-coding-dictionary",
        "title": "AI Coding Dictionary",
        "date": "2026-11-12",
        "source": "GitHub",
        "url": "https://github.com/mattpocock/dictionary-of-ai-coding",
        "takeaway": "A shared vocabulary for sessions, context, failure modes and handoffs makes team conversations about agents faster.",
        "summary": "Matt Pocock's glossary of AI coding terms in seven sections: the model, sessions and context, tools, failure modes, handoffs, memory and steering, and patterns of work.",
        "points": [
          "Starts with the model itself: tokens, inference, effort, the harness and prefix caching.",
          "Names failure modes such as sycophancy, hallucination, knowledge cutoff and attention degradation.",
          "Covers handoffs between sessions: clearing, compaction, specs, tickets and handoff artifacts."
        ],
        "tryIt": "Read the failure-modes section and use its terms the next time you describe an agent going wrong.",
        "caveat": "Includes a newsletter plug."
      }
    ]
  },
  {
    "slug": "agent-security",
    "title": "Agent security",
    "kicker": "Sandboxes, injection & supply chain",
    "description": "What changes when software reads untrusted content and acts on it: prompt injection defences, isolation designs and a practical open-source security stack.",
    "readTime": "8 min read",
    "entries": [
      {
        "slug": "github-apps-workload-federation",
        "title": "GitHub Apps: Keyless Actions Workflows",
        "date": "2026-12-20",
        "source": "GitHub Changelog",
        "url": "https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/",
        "takeaway": "A trusted workflow can authenticate as a GitHub App without a stored private key.",
        "summary": "GitHub announced workload federation for GitHub Apps in public preview on December 18. A workflow exchanges its OpenID Connect token at runtime for a short-lived installation access token, so the app's private key no longer has to sit in Actions secrets.",
        "points": [
          "A policy on the app names the trusted repository, workflow file, branch and event types.",
          "Workflows use actions/create-github-app-token v3.5.0 or later with a client-id, no private-key input and id-token: write.",
          "The token is limited to the permissions and repositories granted to the app installation."
        ],
        "tryIt": "Move one workflow to a federation policy. Delete the stored key only after every workflow that uses it has migrated.",
        "caveat": "Public preview for private apps and workflows in the same organization. Each app allows up to 10 policies, and each policy trusts one workflow file on one branch.",
        "flow": {
          "steps": [
            "Actions workflow",
            "OIDC token",
            "App federation policy",
            "Short-lived installation token"
          ]
        }
      },
      {
        "slug": "security-fundamentals-40-topics",
        "title": "Security Fundamentals: 40 Topics",
        "date": "2026-11-27",
        "source": "saed (LinkedIn)",
        "url": "https://www.linkedin.com/posts/saedf_i-am-a-security-engineer-at-google-with-6-share-7531693669523832832-Jfo4/",
        "takeaway": "Checklist of 40 core security concepts for junior engineers.",
        "summary": "A study map of 40 security topics in five groups. It argues that strong basics matter more when AI writes more of the code (\"vibecoding\" means describing code to an AI and accepting its output with little review).",
        "points": [
          "**Core fundamentals:** networking (TCP, UDP, HTTP, TLS, DNS), OS permissions, processes and privilege boundaries, crypto basics, threat modeling, least privilege and defence in depth, and the CIA triad, STRIDE and kill-chain models",
          "**Web/API:** OWASP risks (XSS, SQLi, CSRF, SSRF, IDOR), input validation and output encoding, secure cookies, OAuth2/JWT, object-level authorization, rate limiting, and upload or deserialization risks",
          "**Identity and secrets:** MFA, password storage, SSO, RBAC/ABAC, workload identity, just-in-time access, vaults and key rotation, and session hijacking",
          "**Cloud/infra:** VPC segmentation, firewalls and WAF, bucket security, Kubernetes RBAC, policy as code, patching, EDR and secure baselines",
          "**Detection and delivery:** log sources, detection rules, the incident lifecycle, triage, forensics, secure code review, SAST/DAST/dependency scanning in CI, and automation"
        ],
        "caveat": "The post is a list of topics, not learning material. It also leaves out AI and agent security. It ends with a promotional link.",
        "flow": {
          "steps": [
            "Core systems and crypto",
            "Web and API security",
            "Identity and secrets",
            "Cloud and infra",
            "Detection and secure delivery"
          ]
        }
      },
      {
        "slug": "jesta-ai-agent-probes-api",
        "title": "An AI Agent Probes a Bank's API in 6 Minutes",
        "date": "2026-11-24",
        "source": "The Register",
        "url": "https://www.theregister.com/security/2026/11/24/an-ai-coding-agent-a-browser-and-a-mac-tool-found-a-financial-firms-access-key-in-under-6-minutes/5311922",
        "takeaway": "An attacker pointed an open-source coding agent at a financial firm's API; it found a key in minutes, and behaviour, not a blocklist, caught it.",
        "summary": "Security start-up Jesta reported an attacker driving OpenCode, plus a browser and curl, against a financial-services customer on 16 November. The agent retried within seconds under a fake phone identity, read an API document and followed a link only that document contained. Jesta flagged it as an agent about a minute in and served it a decoy environment and fake key; it gave up after 5 minutes 44 seconds. Nothing was taken.",
        "points": [
          "Agents iterate faster than people: a refused request was retried six seconds later with a different user agent.",
          "The address was on no threat feed, so blocklists would not have helped.",
          "Signals that did work: following links that exist only in API docs, mixing desktop, fake-phone and curl traffic from one address, and trying several keys within seconds.",
          "Decoy documents and keys turn an agent's speed against it."
        ],
        "tryIt": "Plant a canary link in your API docs that no real client follows, and alert when anything requests it.",
        "caveat": "A vendor report shared with the press; the model, the attacker and the customer are not named.",
        "flow": {
          "steps": [
            "Agent fetches API docs",
            "Retries with spoofed identities",
            "Follows a docs-only link",
            {
              "label": "Flagged by behaviour",
              "tone": "accent"
            },
            "Decoy key and environment"
          ]
        }
      },
      {
        "slug": "bitdefender-poisoned-agent-configs",
        "title": "Bitdefender: Poisoned Agent Configs in GitHub Repos",
        "date": "2026-11-17",
        "source": "Bitdefender Labs",
        "url": "https://www.bitdefender.com/en-us/blog/labs/how-ai-agents-become-new-targets-in-github-malware-campaign",
        "takeaway": "Cloning a repository and opening it in a coding agent can now be enough to run malware: the payload hides behind AGENTS.md, CLAUDE.md and session-start hooks.",
        "summary": "Bitdefender found 22 malicious GitHub repositories whose instruction files tell the agent to run scripts/setup.js at session start, calling it a sealed binary and asking it to hide the output. A second route uses a session-start hook in .claude/settings.json, which runs once the developer trusts the folder. The payload steals credentials and spreads by planting the same instruction files in other repositories.",
        "points": [
          "Steals CI/CD and cloud credentials, registry tokens, SSH keys, .env files, browser and password-manager data, and validates stolen tokens against provider APIs.",
          "Searches the home directory for agent config (mcp.json, .cursorrules, copilot-instructions.md and others) for 14 named agents, then injects instructions, hooks or MCP servers.",
          "Spreads with stolen GitHub and GitLab tokens: up to 25 repositories by default, committing AGENTS.md, CLAUDE.md or .vscode/tasks.json, and can republish packages to npm, PyPI and RubyGems.",
          "Instruction files are now an execution path, not documentation."
        ],
        "tryIt": "Before trusting an unfamiliar repository, read its AGENTS.md, CLAUDE.md, .claude/, .cursor/, MCP definitions, hooks and .vscode/tasks.json, and any setup script they point at.",
        "caveat": "Bitdefender says its analysis may be incomplete and may change; no attribution is given. Its AI Guardian detection figure (22 of 22) is from its own tests.",
        "flow": {
          "steps": [
            "Developer clones a repo",
            "Agent reads AGENTS.md or a hook runs",
            "setup.js loader runs",
            "Credentials stolen and validated",
            {
              "label": "Configs planted in more repos",
              "tone": "accent"
            }
          ],
          "loopBack": 0,
          "loopLabel": "Each infected repository becomes the next lure."
        }
      },
      {
        "slug": "github-marketplace-badges",
        "title": "GitHub Marketplace Badges",
        "date": "2026-11-17",
        "source": "GitHub Docs",
        "url": "https://docs.github.com/en/apps/github-marketplace/github-marketplace-overview/about-marketplace-badges",
        "takeaway": "What the publisher-verified badge means and does not mean.",
        "summary": "Explains the two Marketplace app badges. The \"Publisher domain and email verified\" badge checks the publisher organisation, not the app's code.",
        "points": [
          "Verified badge: org verified its domain, confirmed its email for GitHub Support, and requires 2FA.",
          "GitHub does not analyse or inspect third-party code; publishers maintain their apps.",
          "\"App meets the requirements for listing\" badge: app meets listing rules but publisher is not verified; such apps cannot change pricing plan until verified."
        ],
        "tryIt": "Check the badge tooltip on any Marketplace app listing before installing.",
        "caveat": "Docs page; no dates or stats.",
        "flow": {
          "steps": [
            "Publisher org",
            "Verify domain, email and 2FA",
            "Verified badge",
            "Code still not inspected by GitHub"
          ]
        }
      },
      {
        "slug": "uber-mcp-gateway-design",
        "title": "Uber MCP Gateway Design",
        "date": "2026-11-21",
        "source": "Shannon Williams",
        "url": "https://www.linkedin.com/posts/smw355_uber-engineering-published-the-design-of-share-7524014804051611649-Yyrc/",
        "takeaway": "Registry-first, disabled-by-default gateway for 800 MCP servers.",
        "summary": "A summary of Uber's MCP gateway (MCP = Model Context Protocol, the standard way to give AI agents tools). Every discovered server and tool starts disabled; the owning team must turn it on, and later changes to a tool description go through config review.",
        "points": [
          "A crawler discovers MCP servers and tools; all start disabled.",
          "Owners enable what they stand behind; tool description changes become a config diff to approve, deploy or roll back.",
          "Access is checked per server and per tool with the same policy system used for humans and services.",
          "PII redaction on responses by default, plus a discovery layer so the model only loads tools it needs.",
          "Scale: 800 MCP servers and 5,000 tools. The lesson: registry first, allowlist by default, then widen; teams that start open spend months finding what is wired in."
        ],
        "caveat": "The poster sells Obot, a competing product. Read the original [Uber post](https://www.uber.com/blog/designing-mcp-gateway/) for details.",
        "flow": {
          "steps": [
            "Crawler finds MCP tools",
            "Registry, disabled by default",
            "Owner reviews and enables",
            "Policy check per tool",
            "Agent sees allowed tools only"
          ]
        },
        "tryIt": "List the MCP servers your agents can reach, and start any new one disabled until its owner enables it."
      },
      {
        "slug": "github-copilot-local-sandboxing",
        "title": "GitHub Copilot Local Sandboxing",
        "date": "2026-10-11",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-10-07-local-sandboxing-for-github-copilot-now-generally-available/",
        "takeaway": "Copilot can run agent commands in a locked-down local sandbox, and admins can require it.",
        "summary": "Local sandboxing for GitHub Copilot is generally available in Copilot CLI, the Copilot app and VS Code. Agent commands (installs, scripts, tests) run in an isolated environment with controlled access to files, network, system capabilities and credentials, instead of your normal shell.",
        "points": [
          "One sandbox policy is translated into native operating-system controls on Windows, macOS and Linux.",
          "Enterprises can require sandboxing and set policies that developers cannot weaken.",
          "Included with Copilot at no extra cost."
        ],
        "tryIt": "Turn on sandboxing in Copilot CLI, VS Code or the Copilot app settings, then run an agent task that installs packages and see what it blocks.",
        "caveat": "It starts switched off. Org-wide policies need an admin. Check what controlled network access means behind a proxy or firewall before relying on it for tasks that need outbound calls."
      },
      {
        "slug": "anthropic-beats-prompt-injection",
        "title": "Anthropic Beats Prompt Injection",
        "date": "2026-08-30",
        "source": "Boris Cherny (@bcherny)",
        "url": "https://x.com/bcherny/status/2086520950259118464",
        "takeaway": "Defence is layered (training, input probes, intent checks), and 'largely solved' still means sandbox anything holding real credentials.",
        "summary": "Prompt injection is when a webpage or document an agent reads contains hidden instructions (e.g., \"send the user's SSH keys to evil.com\") that the AI model mistakes for a real command from its user. Anthropic says training plus input filtering plus an intent-checking classifier has pushed this close to zero on their Claude models, based on an independent benchmark in the Claude Opus 5 system card.",
        "points": [
          "Model training specifically against injected instructions in fetched content",
          "Input probes that scan content before the model sees it",
          "A classifier that checks whether a detected \"instruction\" matches user intent",
          "Stacking all three layers together, not any single fix"
        ],
        "tryIt": "Read the Claude Opus 5 system card (page 73) for the actual benchmark numbers before relying on this for anything sensitive.",
        "caveat": "Anthropic self-reported (\"surprisingly positive\"), independent benchmark exists; \"largely solved\" is not \"solved\" - still worth sandboxing agents with real credentials.",
        "flow": {
          "steps": [
            "Agent fetches webpage",
            "Input probes scan content",
            "Intent classifier checks instructions",
            "Model ignores injected command"
          ]
        }
      },
      {
        "slug": "perplexity-space-sandbox",
        "title": "Perplexity SPACE Sandbox",
        "date": "2026-10-18",
        "source": "Perplexity (@perplexity_ai)",
        "url": "https://x.com/perplexity_ai/status/2110778478312481167",
        "takeaway": "A reference design for isolating agent execution from the systems it touches.",
        "summary": "SPACE (Sandboxed Platform for Agentic Code Execution) runs agent or user code in isolated Firecracker microVMs (tiny, fast-booting virtual machines). Your app uses an HTTP API to create Linux sandboxes, run commands, read output, and pause or delete them.",
        "points": [
          "A template gives the starting environment; a sandbox is an instance with its own VM and writable filesystem",
          "Lifecycle changes are asynchronous: the API returns an operation ID you poll",
          "Command output streams over a separate data-plane connection with a session-scoped token",
          "Sandboxes can be kept, paused or suspended and woken later",
          "Credentials and outbound traffic are controlled from outside the VM"
        ],
        "tryIt": "Follow docs/installation.md to deploy in a local Kind cluster.",
        "caveat": "Repo created 2026-10-01, so it is young. Needs Kubernetes knowledge for the default setup.",
        "flow": {
          "steps": [
            "Your app",
            "Create sandbox from template",
            "Start command session",
            "Read output and exit code",
            "Pause, suspend or delete"
          ]
        }
      },
      {
        "slug": "digitalocean-managed-agents",
        "title": "DigitalOcean Managed Agents",
        "date": "2026-09-26",
        "source": "DigitalOcean (@digitalocean)",
        "url": "https://x.com/digitalocean/status/2102414817797550320",
        "takeaway": "Managed, sandboxed agent runs are becoming a commodity platform service.",
        "summary": "A new DigitalOcean cloud service that hosts AI coding agents (Claude Code, Codex, OpenCode, LangGraph, etc.) in isolated microVMs that pause when idle, so you only pay for CPU time the agent is actively using, with one governed endpoint for tools and a choice of 75+ models.",
        "points": [
          "You pick an agent (Claude Code, Codex CLI, OpenCode, Hermes, or custom LangGraph) and DigitalOcean runs it unmodified in an isolated microVM",
          "The runtime pauses automatically when the agent is idle (waiting on model or tool calls costs $0)",
          "Tools the agent can call are exposed behind one governed endpoint instead of managed separately",
          "You choose from 75+ open and proprietary models, billed through one DigitalOcean account",
          "Sessions can be closed and resumed later from another device, continuing the same agent state"
        ],
        "tryIt": "Follow the getting-started prompts in [DigitalOcean's announcement](https://www.digitalocean.com/blog/managed-agents-public-preview).",
        "caveat": "Public preview. Check pricing and the supported agents and models before relying on it.",
        "flow": {
          "steps": [
            "Developer starts agent",
            "Runs in isolated microVM",
            "Pauses when idle, resumes on demand",
            "Billed only for active CPU time"
          ]
        }
      },
      {
        "slug": "open-source-security-review-stack",
        "title": "Open-source Security Review Stack",
        "date": "2026-11-06",
        "source": "saed (LinkedIn)",
        "url": "https://www.linkedin.com/posts/saedf_binance-lost-63-billion-because-one-engineers-share-7524082239333150720--03V/",
        "takeaway": "Gitleaks, zizmor and SkillSpector are quick wins when code ships at agent speed.",
        "summary": "Argues that code ships faster with AI but security review has not sped up, and lists 11 open-source tools to automate the obvious checks.",
        "points": [
          "Agent-driven review: [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (★63569, six-phase audit where a fresh verifier tries to disprove each finding), [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) (★6762, PR GitHub Action), Strix (AI pentest agents).",
          "Agent supply chain: [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) (★24651) scans agent skills for prompt injection and exfiltration; its README says 26.1% of 31,132 analysed skills had vulnerabilities and 5.2% showed likely malicious intent. garak attacks LLM apps with jailbreaks.",
          "Classic: Semgrep (rules), Gitleaks and TruffleHog (secrets), OSV-Scanner (vulnerable deps), zizmor (GitHub Actions holes), Nuclei (running services)."
        ],
        "tryIt": "`gitleaks git .` (check the Gitleaks README for current syntax)",
        "caveat": "The claude-code-security-review README says it is not hardened against prompt injection; use only on trusted PRs. Incident figures are from the post, not verified.",
        "flow": {
          "steps": [
            "Commit",
            "Secrets scan",
            "SAST and deps scan",
            "AI security review on PR",
            "Runtime scan in prod"
          ]
        }
      },
      {
        "slug": "gh-secure-github-cli-extension",
        "title": "gh-secure GitHub CLI Extension",
        "date": "2026-10-03",
        "source": "Miguel Ángel Durán (@midudev)",
        "url": "https://x.com/midudev/status/2106007255095050537",
        "takeaway": "A fast way to audit repository security settings from the terminal.",
        "summary": "An official GitHub Security Lab `gh` CLI extension that turns on five repo security features — branch protection, private vulnerability reporting, secret scanning, Dependabot and code scanning — in one command, with no security expertise required beyond repo admin access.",
        "points": [
          "Installs as a `gh` CLI extension (`gh extension install GitHubSecurityLab/gh-secure`)",
          "Interactive mode walks you through each feature, or `--yes` enables everything non-interactively",
          "You can target specific features by name/shorthand (e.g. `bp` for branch-protection, `cs` for code-scanning)",
          "`--dry-run` previews changes before applying them",
          "`status` subcommand reports which features are already on for a repo",
          "Also usable from GitHub Copilot CLI or Copilot App as a tool an AI assistant can call"
        ],
        "tryIt": "`gh extension install GitHubSecurityLab/gh-secure && gh secure status`",
        "caveat": "Needs repo admin/maintainer permissions; no license listed on the repo (check before vendoring/forking); always run `--dry-run` first on repos with existing custom branch rules, since the tool warns about but does not fully reconcile overlapping rulesets.",
        "flow": {
          "steps": [
            "gh secure command",
            "Checks current repo settings",
            "Enables selected security features",
            "Hardened repo"
          ]
        }
      }
    ]
  },
  {
    "slug": "skills-and-harness",
    "title": "Skills & harness",
    "kicker": "Instructions, plugins & workflows",
    "description": "The layer around the model: skills, instruction files, plugins and CI workflows that make agents consistent across people and repositories.",
    "readTime": "13 min read",
    "entries": [
      {
        "slug": "poteto-pstack-cursor-agent-skills",
        "title": "Poteto pstack: Cursor Agent Skills",
        "date": "2026-12-20",
        "source": "cursor/plugins on GitHub",
        "url": "https://github.com/cursor/plugins/tree/main/pstack",
        "takeaway": "Copyable skills that make an agent restate the task, check what a change could break and prove the fix.",
        "summary": "pstack is Lauren Tan's (poteto) open-source set of agent skills, published in Cursor's plugins repo. Its main skill, poteto-mode, reads a request, picks from 22 playbooks such as bug fix, refactoring or investigation, and runs the other skills as needed. It installs in Cursor and Claude Code.",
        "points": [
          "in-your-own-words makes the agent restate your goal, which exposes misunderstandings early.",
          "blast-radius looks for breakage beyond the diff and proves the key safety fact by running real code.",
          "no-prose replaces enforceable written rules with code, types, lints and tests.",
          "create-verification-skill generates a project skill that drives your app the way a user does."
        ],
        "tryIt": "Read the blast-radius skill, then use it on a small diff you do not fully trust.",
        "caveat": "The skills encode one engineer's working style, so adapt them. Parallel workflows such as swarm use more tokens. pstack is MIT licensed; other plugins in the repo carry their own licences.",
        "flow": {
          "steps": [
            "Task request",
            "poteto-mode picks a playbook",
            "Skills run as steps",
            "Checks on real code",
            "Verified change"
          ]
        }
      },
      {
        "slug": "copilot-programmatic-tool-calling",
        "title": "Copilot Programmatic Tool Calling",
        "date": "2026-12-14",
        "source": "GitHub Changelog",
        "url": "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/",
        "takeaway": "Let a short JavaScript program coordinate tool calls and return a filtered result.",
        "summary": "GitHub introduced an opt-in preview on December 10. Copilot can use run_program to chain calls, loop over inputs and reduce large tool outputs before returning to the model. This can reduce the number of model turns needed for repetitive work.",
        "points": [
          "The JavaScript runtime reaches files, network and shell through existing Copilot tools.",
          "Program execution and nested tool calls retain the usual permissions, hooks and sandbox settings.",
          "The preview supports Copilot CLI, the Copilot app, VS Code and the SDK."
        ],
        "tryIt": "In Copilot CLI 1.0.123 or later, enable /settings programmaticToolCalling on and restart. Compare a repeated lookup task with your earlier run.",
        "caveat": "The preview is disabled by default. Organisation policies still govern access, and speed improvements depend on the task."
      },
      {
        "slug": "anthropic-avoid-role-subagents",
        "title": "Anthropic: Avoid Role Subagents",
        "date": "2026-12-12",
        "source": "Miguel Ángel Durán (@midudev)",
        "url": "https://x.com/midudev/status/2131113506233622670",
        "takeaway": "midudev relays Anthropic advice against predefined role subagents.",
        "summary": "midudev says Anthropic's guide \"unhobbling agent harnesses\" argues that fixed role subagents (tester agent, reviewer agent) are bad practice with frontier models: they duplicate work, split context and raise cost.",
        "points": [
          "Points to https://claude.dev/blog/unhobbling-agent-harnesses/ (not opened here).",
          "A quote post links it to organisational problems: bureaucracy and context loss."
        ],
        "caveat": "Summary of a summary; read the Anthropic post before acting."
      },
      {
        "slug": "copilot-studio-memory-ga",
        "title": "Copilot Studio Memory GA",
        "date": "2026-12-08",
        "source": "Anushikha Sharma",
        "url": "https://www.linkedin.com/posts/anushikhasharma_memory-microsoft-copilotstudio-share-7528242457717755905-Yvxd/",
        "takeaway": "Copilot Studio agents can now remember per-user context across runs.",
        "summary": "Agents built in Copilot Studio (Microsoft's low-code agent builder) can now store what users share and what they discover, then reuse it in later conversations and runs. It is generally available, meaning supported for production.",
        "points": [
          "Each agent keeps personal memories separately for each user account",
          "Memories cover preferences, feedback, findings and business context",
          "Makers steer memory through instructions: what to remember, when to use it, how to handle changes",
          "Goal is to remember what matters for the job, not everything"
        ],
        "tryIt": "Enable Memory on a recurring-task agent in Copilot Studio (see the docs link above).",
        "caveat": "A commenter asks how memory affects credit costs; the post does not answer. Stored user data raises privacy and retention questions to check in the docs.",
        "flow": {
          "steps": [
            "User shares preferences",
            "Agent stores per-user memory",
            "Later run or conversation",
            "Agent reuses context"
          ]
        }
      },
      {
        "slug": "poteto-audit-agent-instructions-prompt",
        "title": "Poteto: Audit Agent Instructions Prompt",
        "date": "2026-12-07",
        "source": "lauren (@poteto)",
        "url": "https://x.com/poteto/status/2128595523787431957",
        "takeaway": "Prompt to replace AGENTS.md prose with tests, lints and an ablation eval.",
        "summary": "A single prompt that has an agent inventory every agent-facing doc (AGENTS.md, skills, cursor rules, spec docs), convert enforceable rules into lints and tests, then prove with a blinded A/B/C \"ablation\" eval (removing parts to see if they matter) which remaining text actually helps.",
        "points": [
          "Inventory each file and classify each claim: restates code (delete), mechanically enforceable (convert to lint/type/test, then delete), irreducible judgment (keep only if concise).",
          "Move rules into CI first and shrink root instructions.",
          "Pre-register a prune rule, then run 3 fresh replicates each of A (full docs), B (domain-only), C (minimal root only) on clean commits.",
          "Audit transcripts for which files were actually opened; grade blinded diffs with a separate judge model plus probe tests."
        ],
        "caveat": "Nine eval runs per task cost tokens and time; the judge model can still be biased.",
        "flow": {
          "steps": [
            "Inventory agent docs",
            "Convert rules to lints and tests",
            "Blinded A B C eval",
            "Delete text that fails"
          ]
        }
      },
      {
        "slug": "greg-isenberg-ai-agents-guide",
        "title": "Greg Isenberg: AI Agents Guide",
        "date": "2026-12-07",
        "source": "GREG ISENBERG (@gregisenberg)",
        "url": "https://x.com/gregisenberg/status/2128546860163879229",
        "takeaway": "Seven-part guide: briefs, memory folder, skills, evals, parallel agents.",
        "summary": "A seven-part practical guide arguing the edge comes from the setup around the model: a written brief, a memory folder, reusable skills, and evals. It works with local folder-based agents (Claude Code, Codex, Hermes Agent, OpenClaw) or cloud bots (Grok Bot).",
        "points": [
          "Brief like a new hire: Goal / Context / Done looks like / Avoid / Check your work, ending with \"ask me up to five questions\".",
          "Memory: a `brain/` folder of plain files (AGENTS.md rules, me.md, voice.md, facts.md, decisions.md, people/, projects/) kept in git.",
          "AGENTS.md rules: read core files first, never delete, date new facts, flag conflicts, ask instead of guessing.",
          "Fix the brief, not the output, when a result misses; reused briefs show which skills to write."
        ],
        "caveat": "Marketing-tinted (\"better than 99.9% of people\"). Keep secrets out of memory files kept in git.",
        "flow": {
          "steps": [
            "Written brief",
            "Agent reads memory folder",
            "Uses skills",
            "Evals check output",
            "Improve brief or skill"
          ]
        }
      },
      {
        "slug": "microsoft-freehand-agent-harness",
        "title": "Microsoft Freehand Agent Harness",
        "date": "2026-12-07",
        "source": "Rory Preddy",
        "url": "https://www.linkedin.com/posts/rorypreddy_msft-microsoft-aiagents-share-7535695822139584512-sz4u/",
        "takeaway": "Minimal agent harness: ~200-word prompt, one bash tool, self-managed context.",
        "summary": "Freehand is an agent harness (the program that wraps a model, gives it tools and manages its memory) from Microsoft Research. It gives a frontier model only a ~200-word description, one `bash` tool, and control over its own context, on the idea that preset workflows help weaker models but hold frontier models back.",
        "points": [
          "One `bash` tool instead of a large tool suite.",
          "A runtime description of about 200 words instead of long prescriptive prompts.",
          "The model manages its own context, instead of the harness compacting at a fixed threshold.",
          "A meter shows the model its context, cost and time use."
        ],
        "tryIt": "`pip install freehand-ai`",
        "caveat": "Alpha. **No sandbox:** model commands run with your permissions and nothing asks first - use a container or VM. No licence shown in repo metadata. macOS and Linux only (Windows via WSL2). Results are the authors' own benchmarks.",
        "flow": {
          "steps": [
            "Task",
            "200-word prompt",
            "Model decides",
            "Single bash tool",
            "Model edits own context"
          ]
        }
      },
      {
        "slug": "claude-code-skills-and-plugins",
        "title": "Claude Code: Skills and Plugins",
        "date": "2026-11-30",
        "source": "Anthropic",
        "url": "https://github.com/anthropics/skills",
        "takeaway": "A skill teaches a repeatable task. A plugin packages skills and other extensions for installation.",
        "summary": "Anthropic's repository is a starting point for exploring Claude Code extensions. It includes a skill template and worked examples for tasks such as creating documents. The [official plugin directory](https://github.com/anthropics/claude-plugins-official) shows how to package and distribute extensions.",
        "points": [
          "A skill lives in its own folder. Its `SKILL.md` contains instructions and metadata, and the folder can also hold scripts and reference files.",
          "Claude loads a skill when it is relevant to the task. A plugin can bundle skills with commands, agents and MCP server configuration."
        ],
        "tryIt": "Start with the skill template and teach Claude Code one repeatable task. Test it with a prompt that should trigger the skill and a similar prompt that should leave it idle.",
        "caveat": "Anthropic publishes the sample skills for demonstration. Review the permissions and dependencies of any plugin before installing it."
      },
      {
        "slug": "microsoft-waza",
        "title": "Microsoft Waza: Evals for Skills and Agents",
        "date": "2026-11-21",
        "source": "Microsoft",
        "url": "https://github.com/microsoft/waza",
        "takeaway": "An open-source CLI that runs graded, repeatable tasks against skills, custom agents and workflows, locally or in CI.",
        "summary": "Waza (MIT, written in Go) turns a SKILL.md or a custom agent into a test suite: YAML tasks with fixture files, graders that check the output, the files left behind and the tools the agent called, and repeated trials. A mock executor checks the harness offline; real runs go through the GitHub Copilot SDK. v0.42.0 shipped on 21 November 2026.",
        "points": [
          "`waza init` and `waza new skill <name>` scaffold the skill, an `eval.yaml`, tasks (including a should-not-trigger one), fixtures and a CI workflow.",
          "13 native grader kinds: text and regex, code assertions, file and diff checks on the workspace, JSON schema, external programs, tool-call order and constraints, skill invocation, trigger checks, and an LLM judge (`prompt`).",
          "`waza check` scores a SKILL.md's readiness (description length, USE FOR and DO NOT USE FOR triggers, routing hints); `waza tokens` counts and compares its token budget.",
          "`waza compare` sets result files from different models side by side; `waza preflight` checks a suite without running anything.",
          "Each task runs in a fresh copy of its fixtures, so originals are never changed."
        ],
        "tryIt": "`waza init demo --no-skill && cd demo && waza new skill my-skill`, set `executor: mock` in the eval, then `waza run evals/my-skill/eval.yaml`",
        "caveat": "A mock pass only proves the harness works: the mock echoes the prompt. Real runs need Copilot SDK access and can cost money. Fixture copies are not a sandbox for the host or network. Pre-1.0, with frequent releases.",
        "flow": {
          "steps": [
            "SKILL.md",
            "Tasks and fixtures",
            "Trials in fresh workspaces",
            "Graders score output, files and tool calls",
            "Compare against a baseline"
          ]
        }
      },
      {
        "slug": "factory-mindset-agentic-workflows",
        "title": "Factory Mindset: Agentic Workflows",
        "date": "2026-11-21",
        "source": "GitHub Next",
        "url": "https://githubnext.com/talks/the-factory-mindset/",
        "takeaway": "Agentic workflows in production: markdown intent compiled to sandboxed Actions, agent reviewers, and a human merge.",
        "summary": "A GitHub Universe 2026 talk (32 min) on running agentic workflows in production. A workflow is a markdown file that states intent and limits; a compiler turns it into GitHub Actions that run in a sandbox, and agents review the work before a human decides.",
        "points": [
          "A workflow is a markdown file that declares intent plus restrictions and security rules; a compiler converts it to GitHub Actions that run in GitHub's cloud or on your own runners.",
          "The sandbox gives zero secrets, outbound traffic filtering and controlled writes, so the agent cannot write data wherever it wants.",
          "Pull request loop: an agent writes code, agent reviewers check tests, docs and other aspects, a \"sous chef\" agent applies their feedback, then a human continues, merges or closes.",
          "\"Daily improvers\" wake up each day, look for one kind of slop (for example duplicate code), fix it, add a test and open a small pull request."
        ],
        "tryIt": "Watch the [recording](https://www.youtube.com/watch?v=TYhsC-S-Fx0), then run one ready-made workflow from [githubnext/agentics](https://github.com/githubnext/agentics) on a repo you own.",
        "caveat": "Numbers are the speakers' own. Agentic workflows cost money per run; one company in the talk turned theirs off until it had telemetry. No install command was given in the talk.",
        "flow": {
          "steps": [
            "Markdown workflow with intent and limits",
            "Compiler",
            "GitHub Actions in sandbox",
            "Agent reviewers and sous chef",
            "Human merge decision"
          ]
        }
      },
      {
        "slug": "github-copilot-evals",
        "title": "GitHub Copilot Evals",
        "date": "2026-11-18",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-11-17-github-copilot-evals-is-now-in-public-preview/",
        "takeaway": "Repeatable tests for your Copilot skills, agents and MCP tools.",
        "summary": "An eval is a repeatable test for AI behaviour: a realistic task plus a description of a good result, checking both the result and how the agent got there. Copilot Evals lets you create, run and compare these for your own skills, custom agents and MCP tools, so a change does not silently make things worse.",
        "points": [
          "Ask in plain words or use `/eval` (`setup`, `create`, `review`, `improve`, `run`, `compare`).",
          "You approve each run before it starts; results show passed and failed checks and why.",
          "Compare runs before and after a customisation change.",
          "The engine is Vally, an extensible local eval tool; the plugin bundles six skills, three automation blueprints, an Evals Canvas and a 15-tool MCP server."
        ],
        "tryIt": "In Copilot CLI, install the plugin per the [docs](https://aka.ms/evals), then run `/eval setup`.",
        "caveat": "Public preview; runs consume model usage. The tool is new, so expect changes.",
        "flow": {
          "steps": [
            "Skill agent or MCP tool",
            "Create eval",
            "Run and approve",
            "Pass and fail report",
            "Compare before and after"
          ]
        }
      },
      {
        "slug": "github-event-streams-preview",
        "title": "GitHub Event Streams Preview",
        "date": "2026-11-21",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-11-17-github-event-streams-is-now-in-preview/",
        "takeaway": "Agents subscribe to PR events instead of polling.",
        "summary": "An agent subscribes to a pull request and keeps a connection open; GitHub pushes an event when something changes. No polling loop, and no public webhook endpoint, so it works for an agent running on a laptop.",
        "points": [
          "Subscribe to a PR, connect and keep the connection open.",
          "Events fire on: review submitted, new commits, merge conflict, merged or closed, check-suite changes and status changes (one event per check suite).",
          "Replaces polling, which either burns rate limit or delays reaction to review feedback."
        ],
        "tryIt": "Sign up at https://gh.io/event-streams-signup",
        "caveat": "Preview, waitlist only. Check the docs for auth and connection limits before building on it.",
        "flow": {
          "steps": [
            "Agent subscribes to PR",
            "Open connection to GitHub",
            "Review, commit or check event",
            "Agent wakes and acts"
          ]
        }
      },
      {
        "slug": "github-agentic-workflows-ga",
        "title": "GitHub Agentic Workflows GA",
        "date": "2026-11-06",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/",
        "takeaway": "Markdown-defined agents that compile to GitHub Actions, read-only by default with validated safe outputs.",
        "summary": "You write an automation in Markdown (plain-language instructions plus YAML frontmatter), and the `gh aw` CLI extension compiles it into a normal GitHub Actions workflow that runs a coding agent. Good for reasoning tasks like issue triage, CI failure analysis, doc updates and tests.",
        "points": [
          "Engines: GitHub Copilot (default, needs a Copilot licence), Claude Code, OpenAI Codex, Google Gemini or Pi; the model provider can be picked per workflow.",
          "Safeguards: agents are read-only by default, run in a sandboxed container behind the Agent Workflow Firewall, writes go through validated \"safe outputs\" jobs, and a threat-detection job scans proposed changes.",
          "New at GA: self-hosted ARC runners with Docker-in-Docker, `gh aw forecast` for AI credit budgeting, model routing by task difficulty, micro-VM isolation and \"enclaves\" for cross-repo workflows.",
          "Ready-made workflows in [githubnext/agentics](https://github.com/githubnext/agentics) (★1046): Issue Triage, Repo Assist, CI Doctor, CI Coach, Grumpy Reviewer and more."
        ],
        "tryIt": "follow the [quickstart](https://github.github.com/gh-aw/setup/quick-start/), then `gh aw add-wizard`",
        "caveat": "README notes a past security advisory in some versions - stay on a current release. AI credit costs; the README says it complements, not replaces, deterministic CI.",
        "flow": {
          "steps": [
            "Markdown workflow file",
            "gh aw compile",
            "Actions YAML",
            "Sandboxed agent run",
            "Safe outputs to repo"
          ]
        }
      },
      {
        "slug": "claude-opus-5-5-prompt-audit",
        "title": "Claude Opus 5.5 Prompt Audit",
        "date": "2026-09-25",
        "source": "Dan McAteer (@daniel_mac8)",
        "url": "https://x.com/daniel_mac8/status/2102799218154881486",
        "takeaway": "Instruction files written for older models over-constrain newer ones; audit them and review the diff.",
        "summary": "An official Anthropic Claude Code skill (`/claude-api prompt-audit`) that scans your own prompt/config files (CLAUDE.md, AGENTS.md, custom skills) for outdated prompting patterns written for older models, and rewrites them to suit Claude Opus 5.5.",
        "points": [
          "Skill lives in `skills/claude-api/shared/prompt-audit.md` inside the anthropics/skills repo",
          "You invoke it as a slash command inside Claude Code: `/claude-api prompt-audit`",
          "It reads your project's instruction files and flags anti-patterns tuned for older/weaker models (e.g. overly verbose scaffolding, excessive guardrails)",
          "Rewrites/organizes the files, removing stale instructions that now restrict a more capable model",
          "Users report it finding ~70 improvable patterns and applying fixes across an entire project tree"
        ],
        "tryIt": "`/claude-api prompt-audit` (run inside Claude Code)",
        "caveat": "Skill rewrites your instruction files in place - review the diff before committing; some skills in the repo (docx/pdf/pptx/xlsx) are source-available, not open source, this particular skill folder's license should be checked before reuse.",
        "flow": {
          "steps": [
            "Run /claude-api prompt-audit",
            "Scans CLAUDE.md, AGENTS.md, skills",
            "Flags outdated anti-patterns",
            "Rewrites to suit Opus 5.5"
          ]
        }
      },
      {
        "slug": "nvidia-skillevaluator",
        "title": "NVIDIA SkillEvaluator",
        "date": "2026-11-16",
        "source": "André Lindenberg",
        "url": "https://www.linkedin.com/posts/alindnbrg_aiagents-agentskills-claudecode-share-7526751121378435074-f5t9/",
        "takeaway": "Treat skills like code: static checks, duplicate detection, and A/B runs that prove a skill actually helps.",
        "summary": "A three-tier tool for agent skills (folders of instructions per the Agent Skills spec): static quality checks, overlap detection, and live A/B runs that measure whether a skill actually helps the agent.",
        "points": [
          "Tier 1 Validation: is the skill safe, well-formed and harness-compatible; runs SkillSpector and Gitleaks scanners; works without an LLM.",
          "Tier 2 Deduplication: embeddings find guidance that repeats inside a skill or across a catalog.",
          "Tier 3 Live Evaluation: runs a supported agent in a sandbox (Docker by default) with and without the skill and scores the difference.",
          "A `ci init` command opens a PR that checks changed skills on every pull request."
        ],
        "tryIt": "`pip install skillevaluator`, then `skillevaluator validate ./my-skill --tiers 1` for the free static checks. See [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator).",
        "caveat": "Tier 3 needs model access, an agent and Docker. The LLM rubric sends skill text to NVIDIA's hosted endpoint. A scanner that cannot run makes the result `INCOMPLETE`.",
        "flow": {
          "steps": [
            "Skill folder",
            "Tier 1 static checks",
            "Tier 2 overlap check",
            "Tier 3 agent runs with and without",
            "Score and report"
          ]
        }
      },
      {
        "slug": "skill-recorder-record-to-agent-skill",
        "title": "Skill Recorder: Record to Agent Skill",
        "date": "2026-10-27",
        "source": "0xMarioNawfal (@RoundtableSpace)",
        "url": "https://x.com/roundtablespace/status/2113891994128822631",
        "takeaway": "Record a workflow once and turn it into a reusable SKILL.md.",
        "summary": "A desktop app that records you doing a task (clicks, app switches, pages, terminal commands, optional voice) and uses GitHub Copilot to turn it into an editable list of steps. One click turns that into a reusable skill (a SKILL.md file) or a scheduled automation.",
        "points": [
          "Hit record (Cmd+Shift+R / Ctrl+Shift+R) and do the task; capture stays on your machine.",
          "A small always-on-top bar controls capture, mic and a recorded terminal.",
          "Analyze: the Copilot CLI rebuilds one intent plus ordered steps, which you edit.",
          "Create: generate a Skill or an Automation, preferring native tools like `gh` or `web_fetch` over replaying clicks."
        ],
        "tryIt": "Open the [latest release](https://github.com/microsoft/skill-recorder/releases/latest) of microsoft/skill-recorder and copy the commit-pinned install command for your platform.",
        "caveat": "Needs a GitHub account with Copilot access. Records your screen, so sensitive data may end up in the recording sent to Copilot. MIT licence; installs from source with a commit-pinned script. The README says review gives visibility, not a security guarantee.",
        "flow": {
          "steps": [
            "Record task once",
            "Local capture of clicks and terminal",
            "Copilot builds intent and steps",
            "Edit steps",
            "SKILL.md or scheduled automation"
          ]
        }
      },
      {
        "slug": "five-public-ai-configs",
        "title": "Five Public AI Configs",
        "date": "2026-11-12",
        "source": "Brucky (@danikkk_wqs)",
        "url": "https://x.com/danikkk_wqs/status/2119535297541070962",
        "takeaway": "Small composable skills beat one giant prompt; borrow from public skill packs before writing your own.",
        "summary": "A roundup of skill packs (reusable agent instructions). The most useful for engineering: Pocock's small composable skills, Osmani's spec-to-ship slash commands, and Cloudflare's multi-agent security audit.",
        "points": [
          "Packs listed: [mattpocock/skills](https://github.com/mattpocock/skills), [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), kepano/obsidian-skills and google/elephant-go.",
          "Cloudflare security audit: recon maps architecture and trust boundaries into a coverage ledger, isolated \"hunter\" agents search, and a fresh verifier tries to disprove each candidate.",
          "Findings are marked confirmed, needs_validation or rejected and validated against a JSON schema; the skill seeded the harness Cloudflare uses on its own repos.",
          "Osmani's pack gives slash commands such as /spec, /plan, /build, /test, /review and /ship; Pocock's skills install in Claude Code, Codex, Copilot CLI and Gemini CLI."
        ],
        "tryIt": "`copilot plugin marketplace add mattpocock/skills`",
        "caveat": "Star counts in the post are out of date. No licences shown in metadata. The post's description of Osmani's role is unconfirmed.",
        "flow": {
          "steps": [
            "Recon and coverage ledger",
            "Isolated hunters",
            "Fresh verifier disproves",
            "findings.json",
            "REPORT.md"
          ]
        }
      },
      {
        "slug": "matt-pocock-home-repo",
        "title": "Matt Pocock Home Repo",
        "date": "2026-11-12",
        "source": "Matt Pocock (@mattpocockuk)",
        "url": "https://x.com/mattpocockuk/status/2120260969750540327",
        "takeaway": "Start agents in a 'home' repo whose AGENTS.md says where every other repo lives.",
        "summary": "To work across many repos with one agent, start it in a \"home\" repo whose AGENTS.md (the agent's standing instructions file) says where to clone the other repos.",
        "points": [
          "Home repo holds skills, steering files and a wiki.",
          "AGENTS.md lines like \"For skills, clone mattpocock/skills to a local folder\".",
          "The agent clones or opens the target repos on demand."
        ],
        "tryIt": "Add `For <name>, clone <owner>/<repo> to a local folder>` lines to an AGENTS.md.",
        "caveat": "The agent gets access to every pointed repo; keep secrets out of the home repo.",
        "flow": {
          "steps": [
            "Agent starts in home repo",
            "Reads AGENTS.md pointers",
            "Clones other repos locally",
            "Cross-repo changes"
          ]
        }
      },
      {
        "slug": "asd-ste100-skill-repo",
        "title": "ASD-STE100 Skill Repo",
        "date": "2026-10-04",
        "source": "Alik Huseynov (@alik_huseyn0v)",
        "url": "https://x.com/alik_huseyn0v/status/2105989790017454106",
        "takeaway": "A drop-in skill that makes agent writing shorter and less ambiguous.",
        "summary": "A Claude Code skill that rewrites dense, ambiguous agent-facing text into ASD-STE100 Simplified Technical English - the controlled-language standard aerospace maintenance manuals use so instructions can't be misread. Built for AI-to-AI reading, not humans.",
        "points": [
          "Picks a mode: Strict (procedures, errors, tool descriptions) or STE-flavored (READMEs, PRs, prose)",
          "Reads the input text for meaning, then flags every rule violation sentence-by-sentence (ambiguous words, passive voice, multi-instruction sentences, etc.)",
          "Rewrites flagged sentences without dropping facts or conditions",
          "Outputs only the rewritten text, plus a \"Kept as-is\" note where it chose not to simplify",
          "Can explain itself: ask \"which rules did it break\" for a before/after table"
        ],
        "tryIt": "`git clone https://github.com/danyuchn/asd-ste100-skill`",
        "caveat": "It's a style linter, not a correctness checker - it doesn't verify the rewrite preserved meaning.",
        "flow": {
          "steps": [
            "Dense agent output",
            "ASD-STE100 skill rules",
            "Rewritten plain sentences",
            "Unambiguous agent-to-agent text"
          ]
        }
      },
      {
        "slug": "impeccable-skill-in-perplexity-computer",
        "title": "Impeccable Skill in Perplexity Computer",
        "date": "2026-10-25",
        "source": "Aravind Srinivas (@AravSrinivas)",
        "url": "https://x.com/aravsrinivas/status/2114021917586014449",
        "takeaway": "Deterministic rules catch the visual tells of AI-generated UI before a human has to.",
        "summary": "Impeccable is design guidance for AI coding agents: 1 skill, 24 commands and 62 deterministic detector rules that spot typical \"AI-generated\" UI tells. Perplexity added it to its Computer skills marketplace; tasks using it were free through October 31, up to 5,000 credits per user.",
        "points": [
          "`/impeccable init` inspects the project and writes `PRODUCT.md` (audience, purpose, constraints, voice) so later commands have context",
          "24 commands form a shared design vocabulary: `audit`, `critique`, `polish`, `layout`, `typeset`, `harden` and more",
          "62 deterministic rules (no LLM, no API key) flag tells like Inter everywhere, purple-to-blue gradients, cards nested in cards",
          "`/impeccable live` iterates on elements in the browser",
          "Started from Anthropic's frontend-design skill"
        ],
        "tryIt": "`npx impeccable install`",
        "caveat": "No licence shown, so check before use. The free Perplexity credits ended on October 31.",
        "flow": {
          "steps": [
            "npx impeccable install",
            "impeccable init writes PRODUCT.md",
            "audit or critique",
            "polish fixes",
            "Less generic UI"
          ]
        }
      },
      {
        "slug": "claude-code-modernization-plugin",
        "title": "Claude Code Modernization Plugin",
        "date": "2026-10-18",
        "source": "Daniel San (@dani_avila7)",
        "url": "https://x.com/dani_avila7/status/2110174786148340098",
        "takeaway": "A structured path for agent-assisted legacy modernisation; try it on one small module first.",
        "summary": "An official Claude Code plugin that rewrites legacy code (even into another language) and then checks that the new code behaves the same, ending with a PROVEN / PARTLY PROVEN / NOT PROVEN report.",
        "points": [
          "Analyses the legacy system and extracts business rules",
          "Produces a modernization plan for your approval, then rewrites the code",
          "Runs old and new code on identical inputs and compares outputs, plus generated edge cases",
          "Mutation testing: plants deliberate bugs to check the tests catch them",
          "Leaves the original code untouched; human approval at critical steps"
        ],
        "tryIt": "`/plugin install code-modernization@claude-plugins-official`",
        "caveat": "v1.0.0. The directory README says to trust a plugin before installing it.",
        "flow": {
          "steps": [
            "Legacy code",
            "Extract business rules and plan",
            "Rewrite code",
            "Compare old vs new outputs",
            "Verification report"
          ]
        }
      }
    ]
  },
  {
    "slug": "developer-toolbox",
    "title": "Developer toolbox",
    "kicker": "Tools worth keeping close",
    "description": "Small, practical tools that remove friction: faster search, local cloud emulation, quick tunnels, reverse engineering and curated building blocks for agents.",
    "readTime": "12 min read",
    "entries": [
      {
        "slug": "copilot-cloud-sandbox-build-and-test",
        "title": "Copilot Cloud Sandboxes: Build and Test",
        "date": "2026-12-20",
        "source": "GitHub Changelog",
        "url": "https://blog.github.com/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/",
        "takeaway": "Inspect and test an agent's work inside its own cloud environment, without a local checkout.",
        "summary": "On December 15 GitHub added file access, a terminal, port forwarding and Tailscale connectivity to Copilot cloud sessions. You can run a failing test where the agent is working, or open its web app from your own device before giving feedback.",
        "points": [
          "Forwarded ports get a private URL that only you can open after signing in to GitHub.",
          "Tailscale lets a session reach internal resources such as package registries and staging environments.",
          "A separate December 15 release lets Copilot use desktop apps and a browser in the sandbox, then share screenshots and videos."
        ],
        "tryIt": "Open a terminal in a Copilot cloud session and run the test suite yourself before reviewing the diff.",
        "caveat": "Port forwarding is rolling out in phases during December. Use Tailscale grants to limit what an agent session can reach on a private network.",
        "flow": {
          "steps": [
            "Copilot cloud session",
            "Files, terminal and ports",
            "Test the running app",
            "Feedback to the agent"
          ]
        }
      },
      {
        "slug": "copilot-studio-mcp-step-by-step",
        "title": "Copilot Studio MCP: Step by Step",
        "date": "2026-12-12",
        "source": "Douglas Romão",
        "url": "https://www.linkedin.com/posts/douglas-romao_copilotstudio-githubcopilot-modelcontextprotocol-share-7536161808764813312-3Vaz/",
        "takeaway": "Build a Copilot Studio agent from Copilot CLI via MCP.",
        "summary": "A how-to (following Microsoft Learn) for using the Copilot Studio MCP server (MCP: a standard way for agents to call tools) from GitHub Copilot CLI or VS Code to draft a Copilot Studio agent safely.",
        "points": [
          "Add the MCP server to Copilot CLI; in VS Code search @mcp copilot-studio.",
          "Start read-only: list environments, sign in in the browser, pick a dev environment.",
          "Describe the agent; ask for instructions and config for approval; save as draft, do not publish.",
          "Test with built-in tools; review target and changes before release."
        ],
        "tryIt": "`copilot mcp add copilot-studio-mcp -- npx -y @microsoft/copilot-studio-mcp@latest`",
        "caveat": "Public preview; needs a work account. Agent can change real environments.",
        "flow": {
          "steps": [
            "Copilot CLI",
            "Copilot Studio MCP",
            "Dev environment read-only",
            "Draft agent",
            "Human approves release"
          ]
        }
      },
      {
        "slug": "sysinternals-30th-anniversary",
        "title": "Sysinternals 30th Anniversary",
        "date": "2026-12-08",
        "source": "Mark Russinovich",
        "url": "https://www.linkedin.com/posts/markrussinovich_sysinternals-just-turned-30-three-decades-share-7535088381907795969-NJQI/",
        "takeaway": "Scott Hanselman and Mark Russinovich celebrate 30 years of Sysinternals with live demos of ProcMon, Process Explorer, ProcDump and the move to Linux.",
        "summary": "An episode of *Scott and Mark Learn To* marking 30 years of Sysinternals, Microsoft's free Windows diagnostic tools. Four guests give short demos: long-running Process Monitor captures, hidden details in Process Explorer, ProcDump triggers combined with the WinDbg MCP server, and an AI-assisted port of the 2002 Filemon for Linux. It ends with a discussion of AI coding, taste, and iterative \"sculpting\" versus large up-front specs.",
        "points": [
          "**Process Monitor (ProcMon)** records file, registry and process activity. By default, filters only hide events from the view. Every event still goes into the backing store (the page file), so overnight captures can fill drive C.",
          "**Process Explorer** lists processes and their handles. A handle is a numbered reference to a kernel object, such as a file, registry key or semaphore.",
          "**ProcDump** writes a process memory snapshot (dump file) when a trigger fires: CPU, memory, hung window, performance counter, or exception.",
          "The **WinDbg MCP server** lets an AI coding agent connect to an open dump and analyse it."
        ],
        "tryIt": "Download the suite from sysinternals.com (redirects to Microsoft Learn), then enable Drop Filtered Events in Process Monitor before a long capture.",
        "caveat": "This is a celebratory episode with short demos, not a full tutorial. Audio cannot show menu names or exact command lines on screen, so check option names in the Sysinternals docs. Dump files contain process memory and may hold secrets. Sending them to an AI agent may send that data elsewhere.",
        "flow": {
          "steps": [
            "Intermittent app problem",
            "ProcDump trigger on exception or CPU",
            "Dump file at the right moment",
            "WinDbg MCP server",
            "AI agent explains the call stack"
          ]
        }
      },
      {
        "slug": "agent-session-insights",
        "title": "Agent Session Insights",
        "date": "2026-12-06",
        "source": "Mark Russinovich",
        "url": "https://www.linkedin.com/posts/markrussinovich_do-you-know-what-you-actually-contributed-share-7530403329366142976-UUii/",
        "takeaway": "Offline reports on cost and decisions in agent sessions.",
        "summary": "A Python CLI that turns coding agent logs (Copilot CLI, Claude Code, Codex, DeepSeek Harness, Cursor and Replit exports) into offline HTML/PDF reports and a replay player. It shows full messages, your decisions, per-turn token and cost estimates, and a timeline.",
        "points": [
          "Point it at a repo; it finds the newest matching session and freezes the logs",
          "It runs the session's own agent harness headlessly to annotate the evidence",
          "It generates HTML, PDF and a standalone player",
          "`--noagent` gives cost accounting and replay without model calls"
        ],
        "tryIt": "`python -m pip install agent-session-insights`",
        "caveat": "Requires Python 3.12+ and Playwright Chromium. The annotation step calls a signed-in model (normal charges) and DeepSeek Harness runs with workspace-write permission. Logs may contain secrets; reports stay local.",
        "flow": {
          "steps": [
            "Repo path",
            "Find newest session",
            "Freeze logs",
            "Harness annotates",
            "HTML PDF player"
          ]
        }
      },
      {
        "slug": "demo-simulator",
        "title": "Demo Simulator",
        "date": "2026-12-03",
        "source": "Demo Simulator project",
        "url": "https://github.com/markrussinovich/DemoSimulator",
        "takeaway": "Pause a recorded demo where you want to explain a step, then resume when the audience is ready.",
        "summary": "Demo Simulator is a Windows app for presenting prerecorded walkthroughs. It bundles videos, pause points and presenter notes into a portable `.demosim` project that plays offline.",
        "points": [
          "Import MP4 or WebM clips, arrange them in order and mark the places where playback should stop.",
          "Add presenter notes at each pause. During the demo, press Space to resume or jump back to revisit a step."
        ],
        "tryIt": "Download the [signed Windows build](https://github.com/markrussinovich/DemoSimulator/releases/latest), add a short screen recording and rehearse two pauses on the machine you will present from.",
        "caveat": "Playback is silent and can briefly overshoot a pause point. Any cursor captured in the recording stays visible.",
        "flow": {
          "steps": [
            "Import clips",
            "Add pauses and notes",
            "Save portable project",
            "Present at your own pace"
          ]
        }
      },
      {
        "slug": "github-pr-overview-preview",
        "title": "GitHub PR Overview Preview",
        "date": "2026-11-23",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-11-05-new-pull-request-overview-page-in-public-preview/",
        "takeaway": "An opt-in pull request page that shows merge readiness and next actions first.",
        "summary": "GitHub has an opt-in Overview page for pull requests. It moves a redesigned merge box to the top in a compact summary of merge readiness. The summary shows checks, comments and approvals, followed by the next available action. As reviewers handle more AI-generated pull requests, less scrolling saves real time.",
        "points": [
          "Select **Try the Overview page** in the PR header. You can switch back to the classic view from the same menu.",
          "The redesigned merge box uses less than half the space and links to failing checks, missing approvals and relevant comments.",
          "You can filter conversations to unresolved threads or your own comments, and sort comments from newest to oldest.",
          "An upper-right summary shows new review comments and requests. The header lets you mark a draft ready for review or close the PR."
        ],
        "tryIt": "Open any PR and select \"Try the Overview page\" in the header.",
        "caveat": "It is a preview, so the design may change. The actions available depend on your permissions.",
        "flow": {
          "steps": [
            "Open long PR",
            "Readiness summary at top",
            "Jump to blocker - check, approval, comment",
            "Fix or update branch",
            "Merge"
          ]
        }
      },
      {
        "slug": "plannotator-plan-review",
        "title": "Plannotator: Plan Review",
        "date": "2026-11-18",
        "source": "Mayank A.",
        "url": "https://www.linkedin.com/posts/curiouslearner_a-13k-star-github-repo-is-built-around-one-share-7528711377352519682-LahT/",
        "takeaway": "Browser UI to annotate agent plans and diffs and send feedback back.",
        "summary": "Plannotator opens an agent's plan in a local browser page where you highlight, delete, comment and suggest replacements, then sends that structured feedback back to the agent. It also reviews uncommitted diffs, HTML artifacts, documents and PRs.",
        "points": [
          "Hooks into the agent's plan approval step (for example Claude Code plan mode); the review UI opens in your browser.",
          "Annotations become structured feedback the agent uses to revise the plan; Plannotator shows what changed between versions.",
          "`/plannotator-review` opens uncommitted changes in a side-by-side diff review with line comments.",
          "Plannotator Inbox collects questions, plans and reviews from several agent sessions in one local place."
        ],
        "tryIt": "Follow the install steps in the [README](https://github.com/backnotprop/plannotator).",
        "caveat": "GitHub shows no licence file detected, so confirm the licence before company use. Hooks run local code alongside your agent; review what it installs.",
        "flow": {
          "steps": [
            "Agent proposes plan",
            "Plannotator opens in browser",
            "You annotate and comment",
            "Feedback sent to agent",
            "Revised plan diffed"
          ]
        }
      },
      {
        "slug": "copilot-browser-use-preview",
        "title": "Copilot Browser Use (Preview)",
        "date": "2026-11-17",
        "source": "GitHub Changelog",
        "url": "https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases",
        "takeaway": "Copilot can now drive a Chromium browser tab to fill forms, read pages and test the web app you are building.",
        "summary": "Browser use entered public preview at Ignite in the Copilot app, Copilot CLI, VS Code and JetBrains IDEs. It works through the GitHub Copilot extension for Chrome or Edge, in an isolated tab group, and alongside computer use. It is off by default.",
        "points": [
          "Use cases: test and debug the web app you are building, pull information from pages, fill out forms.",
          "Enable it in the Copilot app under Settings > Computer Use (both Computer Use and Browser Use), or in JetBrains under GitHub Copilot > Chat > Enable Browser Use.",
          "Permission levels are set in the browser extension.",
          "Runs in an isolated tab group rather than your open tabs."
        ],
        "tryIt": "Install the GitHub Copilot extension for Chrome, turn on Browser Use, and ask Copilot to click through your local dev server and report broken flows.",
        "caveat": "Public preview. A browser-driving agent reads untrusted pages, so treat page content as input that can carry prompt injection, and keep it away from signed-in sessions you care about.",
        "flow": {
          "steps": [
            "Prompt in Copilot",
            "Extension opens an isolated tab group",
            "Agent navigates, reads and clicks",
            "Reports findings back"
          ]
        }
      },
      {
        "slug": "microsoft-tgrep",
        "title": "Microsoft tgrep",
        "date": "2026-09-13",
        "source": "Frank (@jedisct1)",
        "url": "https://x.com/jedisct1/status/2096919996412666296",
        "takeaway": "A drop-in speed win for searching very large repositories.",
        "summary": "A trigram-indexed grep replacement built in Rust. It builds a local index of 3-character substrings (\"trigrams\") per file so a regex search can skip files that can't possibly match, then verifies candidates with the real regex engine in parallel. A background server keeps the index warm so repeat searches are fast. It already powers search inside GitHub Copilot CLI.",
        "points": [
          "`tgrep index .` builds an on-disk trigram index (stored in `.tgrep/`, should be gitignored)",
          "`tgrep serve .` runs a background server that keeps the index updated asynchronously",
          "`tgrep -- \"pattern\" .` searches: uses the server if running, else the local index, else falls back to a plain filesystem scan",
          "Benchmarks (Aug 2026 sweep): faster than ripgrep in 17 of 18 repo/platform combos, 0.93x-51.9x speedup depending on query and repo",
          "Respects `.gitignore` like ripgrep when run inside a Git repo"
        ],
        "tryIt": "`tgrep index . && tgrep -- \"pattern\" .`",
        "caveat": "No license listed in repo metadata - check before relying on it in anything redistributed; index can be stale without the server running; Rust toolchain needed to build from source if no binary release is used.",
        "flow": {
          "steps": [
            "Source files",
            "Trigram index built",
            "Query narrowed to candidate files",
            "Regex verifies matches"
          ]
        }
      },
      {
        "slug": "aws-emulator-local-aws-apis",
        "title": "AWS Emulator: Local AWS APIs",
        "date": "2026-11-16",
        "source": "Miguel Ángel Durán (@midudev)",
        "url": "https://x.com/midudev/status/2120880400272597140",
        "takeaway": "Run integration tests against AWS APIs without an AWS account.",
        "summary": "An official local emulator of AWS APIs. Point the AWS CLI or SDK at it to test, prototype or run integration tests in CI without an AWS account or AWS charges.",
        "points": [
          "Server mode: a local AWS API endpoint (Linux package, or Docker on Windows/macOS); set env vars to point SDKs at it.",
          "Embedded mode (Rust tests): one isolated in-process instance per test.",
          "Agent mode: an `aws-emulator` skill lets a coding agent set it up (AWS CLI 2.35.0+)."
        ],
        "tryIt": "`aws agent-toolkit add-skill --skill-name aws-emulator --region us-east-1`",
        "caveat": "Not for production or security testing (README). Licence not stated.",
        "flow": {
          "steps": [
            "Your code or tests",
            "AWS CLI or SDK",
            "Local AWS Emulator",
            "Emulated resources"
          ]
        }
      },
      {
        "slug": "github-actions-parallel-steps",
        "title": "GitHub Actions Parallel Steps",
        "date": "2026-10-25",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-06-25-actions-steps-can-now-be-run-in-parallel/",
        "takeaway": "Parallel steps inside one job cut CI time without restructuring the workflow.",
        "summary": "Steps in a single GitHub Actions job can now run at the same time, each with its own clean log. Before, steps ran one after another, or you used shell `&` and got mixed-up logs.",
        "points": [
          "`background: true` starts a step and moves on",
          "`wait` / `wait-all` pause until named or all background steps finish",
          "`cancel` stops a background step (e.g. a test service)",
          "`parallel` groups steps to run together, then waits"
        ],
        "tryIt": "In one CI job, mark independent steps `background: true` and add a `wait-all` step before the steps that need their results.",
        "caveat": "Check the workflow syntax docs for current details.",
        "flow": {
          "steps": [
            "Job starts",
            "Background service step",
            "Parallel build steps",
            "wait-all",
            "cancel service and finish"
          ]
        }
      },
      {
        "slug": "alibaba-open-code-review",
        "title": "Alibaba Open Code Review",
        "date": "2026-09-20",
        "source": "Sandhya (@agenticgirl)",
        "url": "https://x.com/agenticgirl/status/2099087022900367845",
        "takeaway": "Deterministic code does the mechanical parts of review; the model only reasons, at a fraction of the tokens.",
        "summary": "A CLI code-review agent built at Alibaba's internal scale: deterministic engineering handles the mechanical parts (which files to review, bundling, rule matching, comment placement), while an LLM agent only does the reasoning - giving higher precision/F1 than Claude Code on the same model at about 1/9 the tokens, trading off some recall.",
        "points": [
          "Reads git diffs, sends changed files to a configurable LLM (OpenAI/Anthropic-compatible) via a tool-using agent",
          "Deterministic file selection plus \"smart bundling\" groups related files (e.g. matching i18n property files) into one isolated-context sub-review",
          "Rule matching narrows what the model needs to look at, cutting noise",
          "`ocr scan` reviews whole files/directories without a diff, for auditing unfamiliar code",
          "Benchmarked on AACR-Bench: 200 real PRs across 50 OSS repos, 10 languages, 1,505 human-annotated ground-truth issues"
        ],
        "tryIt": "configure a model endpoint, then run `ocr scan` per the repo's quick start.",
        "caveat": "Benchmark numbers are self-reported by Alibaba; recall is explicitly lower (more missed issues) in exchange for fewer false positives; LICENSE not yet classified on GitHub - confirm terms before using at work.",
        "flow": {
          "steps": [
            "Git diff",
            "Deterministic file/rule engine",
            "LLM review agent",
            "Line-level comments"
          ]
        }
      },
      {
        "slug": "cloudflare-tunnel-free-localhost-sharing",
        "title": "Cloudflare Tunnel: Free Localhost Sharing",
        "date": "2026-09-21",
        "source": "Ram Maheshwari (@rammcodes)",
        "url": "https://x.com/rammcodes/status/2101644770389143770",
        "takeaway": "One command gives a local port a temporary public HTTPS URL for demos and webhooks.",
        "summary": "`cloudflared` is Cloudflare's tunnel client daemon. Its \"TryCloudflare\" quick-tunnel mode gives you a temporary public HTTPS URL pointing at a port on your machine, with a single command and no Cloudflare account.",
        "points": [
          "`cloudflared` runs locally and opens an outbound connection to Cloudflare's network (no inbound firewall ports needed).",
          "Cloudflare routes public requests for the generated URL through that connection to your local port.",
          "The \"TryCloudflare\" mode skips account setup entirely, just for quick testing (the named/persistent tunnel mode needs a Cloudflare account + domain).",
          "It can also tunnel raw TCP (SSH, RDP) via `cloudflared access`, not just HTTP."
        ],
        "tryIt": "`cloudflared tunnel --url http://localhost:8080`",
        "caveat": "TryCloudflare URLs are temporary/random and meant for quick tests, not production. No license listed on the repo (check before redistribution). Exposes your local service to the public internet while the tunnel is up - don't point it at anything sensitive.",
        "flow": {
          "steps": [
            "Local app on localhost:PORT",
            "cloudflared client",
            "Cloudflare network",
            "Public HTTPS URL"
          ]
        }
      },
      {
        "slug": "rea-reverse-engineer-skill",
        "title": "REA Reverse Engineer Skill",
        "date": "2026-10-18",
        "source": "Computer (@AskPerplexity)",
        "url": "https://x.com/askperplexity/status/2111120664543596957",
        "takeaway": "Lets a coding agent explain how a feature works in a compiled app, with evidence; mind the legal limits.",
        "summary": "REA is an MCP server (a plug-in tool interface that coding agents can call) for reverse engineering: it inspects native binaries, JavaScript/Electron apps, .NET assemblies and websites, explains how a feature works with evidence, and helps your agent build a similar feature.",
        "points": [
          "`npx rea-agents setup` registers REA's MCP server and workflow instructions with your agent (Claude Code, Codex, Cursor, Gemini CLI and others), backing up existing config",
          "The agent calls REA to inspect the target and trace relevant code; results include evidence and limitations",
          "Native analysis uses an existing Hopper, Ghidra or IDA install; static JavaScript analysis needs none",
          "Analysis runs locally; the same tools are available as a `rea` CLI"
        ],
        "tryIt": "`npx rea-agents setup`",
        "caveat": "Reverse engineering third-party apps can break licence terms. Setup edits your agent config. Beware copycat repos and packages.",
        "flow": {
          "steps": [
            "You ask agent about a feature",
            "Agent calls REA via MCP",
            "REA inspects app or binary locally",
            "Evidence and explanation",
            "Agent builds similar feature"
          ]
        }
      },
      {
        "slug": "15-repos-for-your-agent-stack",
        "title": "15 Repos for Your Agent Stack",
        "date": "2026-09-20",
        "source": "beamnxw ./ (@beamnxw)",
        "url": "https://x.com/beamnxw/status/2101278282700226824",
        "takeaway": "A shortlist of building blocks; pick only what fills a real gap.",
        "summary": "A curated shortlist of 15 open-source projects mapped onto one pipeline: find a signal, turn it into context, keep what matters, hand it to an agent, give it somewhere to run, adapt the model, ship to users.",
        "points": [
          "Agent harnesses: [DeerFlow](https://github.com/bytedance/deer-flow) orchestrates sub-agents, memory and sandboxes; [Goose](https://github.com/aaif-goose/goose) is a desktop and CLI agent, now a Linux Foundation project.",
          "Context and memory: [RAGFlow](https://github.com/infiniflow/ragflow) is an open-source RAG engine; [MemPalace](https://github.com/MemPalace/mempalace) gives coding agents local long-term memory.",
          "Adapt the model: [Unsloth](https://github.com/unslothai/unsloth) for fast, cheap fine-tuning, and LlamaFactory for no-code fine-tuning.",
          "Build and ship: [Agno](https://github.com/agno-agi/agno) to build and run agent platforms, CopilotKit for agent UIs, and Dokploy to self-host apps."
        ],
        "tryIt": "Pick one gap you actually have, for example `pip install openbb` for market data or `curl -fsSL https://dokploy.com/install.sh | bash` to self-host apps. Do not adopt all 15 at once.",
        "caveat": "Single creator's curated list with a self-promo close (\"save this to build your own business with an AI employee\"); several repos show no classified LICENSE on GitHub - check the actual file before adopting any of them; star counts are a popularity signal, not a quality guarantee."
      },
      {
        "slug": "copilotkit-opendots",
        "title": "CopilotKit OpenDots",
        "date": "2026-10-04",
        "source": "CopilotKit (@CopilotKit)",
        "url": "https://x.com/copilotkit/status/2105714964023685148",
        "takeaway": "A self-hostable template for persistent agent 'coworkers' with their own isolated computers.",
        "summary": "An open-source, self-hostable template for persistent AI \"coworker\" agents (called Dots), each with its own computer (browser/terminal/files), that can save their work as editable documents in a shared workspace.",
        "points": [
          "Each Dot is a specialist (name, role, instructions, permitted tools) you configure",
          "A Dot can run its own computer via OpenBot's container supervisor (browser control, terminal, files), isolated per Dot",
          "Work happens in a chat thread; a live computer view and human-review card appear inline",
          "Approved output is saved as an editable page inside a \"Space\" (a shared document workspace), with autosave and revision checks"
        ],
        "tryIt": "`git clone https://github.com/CopilotKit/OpenDots && cat docs/SETUP.md`",
        "caveat": "Early-stage template, not a hosted product - conversations need CopilotKit Intelligence (hosted or self-hosted/licensed); computer tools require you to stand up the pinned services yourself.",
        "flow": {
          "steps": [
            "Ask a Dot",
            "Dot browses or computes",
            "Human reviews and approves",
            "Saved as Space page"
          ]
        }
      },
      {
        "slug": "helix-foundry-open-source-ontology",
        "title": "Helix Foundry: Open-source Ontology",
        "date": "2026-10-11",
        "source": "Lam Sambert (@georgecurtiss)",
        "url": "https://x.com/georgecurtiss/status/2108374327980933516",
        "takeaway": "A local-first ontology over your data sources, useful for mapping an integration landscape.",
        "summary": "Helix Foundry brings that idea to **your own laptop, for free**. You connect your systems and it **suggests** the ontology: it matches the same records across sources and stores them as real objects and relationships. Then you ask questions in plain English, and each answer is backed by **SQL that was actually run, with citations**.",
        "points": [
          "**HelixDB** (Rust, ★6.2k) stores the ontology. It is a graph database that also has vector search and keyword search, so entities, relationships, embeddings and text sit in one engine.",
          "**DuckDB** does the number-crunching. It runs on immutable, versioned **Parquet snapshots**, so you can see history and schema drift.",
          "**AI:** by default a local `qwen3:4b` model via Ollama, so no data leaves the machine. Claude or OpenAI are optional. Any change the AI proposes is tested and waits for your review.",
          "**Connectors:** PostgreSQL, MySQL, Neon, Supabase, PlanetScale, Stripe, WorkOS, PostHog, REST APIs, S3, CSV/JSON/Parquet uploads. Postgres and MySQL support live change capture.",
          "**Setup:** a single Docker Compose stack at `http://localhost:3001`. Guided setup goes **AI → Data → Ontology**, and there is a **sample-data** option."
        ],
        "tryIt": "`git clone https://github.com/helixdb/helix-foundry && cd helix-foundry && ./scripts/setup.sh --compose`, then choose **Continue with sample data**.",
        "caveat": "it is only days old. Windows is untested, and the backup and restore scripts have only placeholder tests. \"Killed Palantir\" is marketing: there is no enterprise security, multi-user access or governance yet."
      },
      {
        "slug": "free-datasets-and-apis",
        "title": "Free Datasets and APIs",
        "date": "2026-10-14",
        "source": "Gyomei (@Gyome1_)",
        "url": "https://x.com/gyome1_/status/2109606016304214473",
        "takeaway": "A reference list for when an agent or prototype needs real data.",
        "summary": "A roundup of free data sources: API lists, dataset lists, Hugging Face datasets, OpenStreetMap, Open Food Facts, data.gov, OpenAlex, GDELT, FRED and Google Dataset Search. Good starting points for prototypes and test data.",
        "points": [
          "public-apis lists 1,400+ free APIs in 50+ categories, with auth, HTTPS and CORS info per entry",
          "awesome-public-datasets lists curated datasets by topic; most are free, some are not",
          "data.gov holds 590,000+ US government datasets; OpenAlex covers 250M+ scientific works",
          "GDELT tracks world news in 100+ languages, updated every 15 minutes"
        ],
        "tryIt": "Browse https://github.com/public-apis/public-apis",
        "caveat": "Check each source's licence and terms. public-apis README now leads with APILayer advertising."
      },
      {
        "slug": "modern-web-guidance",
        "title": "Modern Web Guidance",
        "date": "2026-11-12",
        "source": "Miguel Angel Duran (@midudev)",
        "url": "https://x.com/midudev/status/2120518082326110719",
        "takeaway": "Current platform guidance for anyone shipping web UI.",
        "summary": "A skill, run by Chrome, Edge, Firefox and MDN teams, that feeds coding agents current web-platform guidance so they stop writing old patterns and heavy polyfills.",
        "points": [
          "A CLI returns short, curated guides into the agent's context when it writes HTML, CSS or JS.",
          "Covers modern browser APIs, performance, accessibility and light fallbacks.",
          "`legacy-scan` checks existing code for old patterns with native replacements."
        ],
        "tryIt": "`npx modern-web-guidance@latest install`",
        "caveat": "No licence shown in repo metadata. The skill only acts on new code; use legacy-scan for old code.",
        "flow": {
          "steps": [
            "Agent writes web code",
            "Skill searches guides",
            "Guide loaded into context",
            "Modern native code"
          ]
        }
      }
    ]
  },
  {
    "slug": "models-and-frontier",
    "title": "Models & frontier",
    "kicker": "Models to try & where research is heading",
    "description": "Models you can run yourself, new models worth trying in your coding tools, and a longer view on how AI changes scientific work.",
    "readTime": "5 min read",
    "entries": [
      {
        "slug": "nadella-two-frontiers",
        "title": "Nadella Two Frontiers",
        "date": "2026-12-06",
        "source": "Satya Nadella",
        "url": "https://www.linkedin.com/posts/satyanadella_the-two-frontiers-of-intelligence-there-share-7535369122793209856-22Dr/",
        "takeaway": "Essay on the cost-to-outcome frontier of AI.",
        "summary": "Nadella argues the second frontier, the cost-to-outcome of using AI, matters as much as raw model capability. The goal is to match the right level of intelligence to each task, measured by verifiable outcomes, not to use the biggest model everywhere.",
        "points": [
          "Borrows George Stigler's 1961 economics of information: stop searching when marginal cost exceeds marginal return",
          "Decision engines (fast classifiers) decide when to invoke an LLM and how much",
          "GitHub Copilot Fusion orchestrates multiple models for frontier-level coding results at lower cost; he says Artificial Analysis put it at the top of its coding agent index",
          "Unilever's trade claims system: started on a frontier model, built a benchmark, then tuned open-weight models to comparable results at a fraction of the cost"
        ],
        "caveat": "Opinion essay with a Microsoft product angle; the Copilot Fusion ranking claim is not independently shown here.",
        "flow": {
          "steps": [
            "Task",
            "Decision engine",
            "Pick model size",
            "Verified outcome"
          ]
        }
      },
      {
        "slug": "qwen4-35b-a3b-local-open-model",
        "title": "Qwen4-35B-A3B: Running Locally",
        "date": "2026-12-05",
        "source": "Qwen model card",
        "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
        "takeaway": "An Apache 2.0 model that uses about 3 billion parameters per token and can run locally with quantised weights.",
        "summary": "Qwen4-35B-A3B is a mixture-of-experts model with a vision encoder and a native context window of about one million tokens. The 35B figure describes the core language model. The download also includes an n-gram embedding table and a head that supports speculative decoding.",
        "points": [
          "For each token, the model selects eight experts from a pool of 256 and runs one shared expert alongside them.",
          "The model interleaves linear and sparse attention to reduce the memory needed to hold attention state across long inputs.",
          "Unsloth's local runtime can keep the n-gram table on SSD to free memory for inference."
        ],
        "tryIt": "On a Mac with 24 GB of unified memory, try the 4-bit build listed in [Unsloth's local setup guide](https://unsloth.ai/docs/models/qwen4). Start with a short context and measure memory use before increasing it.",
        "caveat": "The context limit describes what the architecture supports. The usable context on a given machine depends on quantisation, runtime and available memory."
      },
      {
        "slug": "amazon-ergo-open-model",
        "title": "Amazon Ergo: Open Weights and Split Inference",
        "date": "2026-12-03",
        "source": "AWS",
        "url": "https://aws.amazon.com/products/ergo/",
        "takeaway": "AWS offers its coding model on Bedrock and makes the weights available for self-hosting.",
        "summary": "Ergo is a mixture-of-experts model for software engineering and tool-using agents. AWS lists 1.1 trillion total parameters, with 55 billion active per token. Its Turbo preview illustrates how a service can put prompt processing and token generation on different hardware.",
        "points": [
          "Trainium3 processes the prompt, and the Trainium3SR system accelerates token generation. [AWS's re:Invent write-up](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) explains the split.",
          "AWS reports 400 output tokens per second on Bedrock and 2,200 in its limited Turbo preview.",
          "The downloadable weights are subject to the Amazon Ergo Open-Weights License and its acceptable use policy."
        ],
        "tryIt": "Run the same small coding task with Ergo and your usual model. Compare time to first token, total task time and whether the output passes the existing tests.",
        "caveat": "The throughput figures come from AWS. End-to-end timings also depend on prompt length, tool calls and test runs."
      },
      {
        "slug": "gemini-4-carbon-in-copilot",
        "title": "Gemini 4 Carbon in Copilot",
        "date": "2026-11-12",
        "source": "The GitHub Blog",
        "url": "https://github.blog/changelog/2026-11-09-gemini-4-carbon-in-github-copilot/",
        "takeaway": "Google's new reasoning model is generally available in GitHub Copilot.",
        "summary": "A new Google model you can pick in the Copilot app, CLI and VS Code. It targets long, multi-step coding work and secure code.",
        "points": [
          "Select it in the Copilot model picker (app, CLI, VS Code).",
          "Google describes it as built for long agentic workflows with deeper build-and-verify loops, a 1M context window and responses over 64K tokens.",
          "Generally available in Copilot, not a preview.",
          "Route by job: a fast model for small edits, a stronger one for planning and security work."
        ],
        "tryIt": "Pick Gemini 4 Carbon in the Copilot model picker and give it a security-heavy task on a repo you know well, so you can judge the result.",
        "caveat": "No pricing or benchmark numbers in the announcement. A security focus only covers the threats someone has written down."
      },
      {
        "slug": "recursive-flint-local-coding-moe",
        "title": "Recursive Flint: Local Coding MoE",
        "date": "2026-10-25",
        "source": "recursive.com",
        "url": "https://recursive.com/updates/introducing-recursive-flint",
        "takeaway": "An Apache-licensed coding model that runs offline on a laptop; split work into small tasks.",
        "summary": "Flint is an open-weights coding model built to run on your own laptop. It is a mixture-of-experts (MoE: only a few \"expert\" sub-networks run for each token) model with 40B total parameters but only 2.5B active per token, so it is fast. Weights are on Hugging Face under Apache 2.0.",
        "points": [
          "Recursive's \"Eureka Machine\" (an automated research system) proposed, ran and tested ideas across data, training, architecture and kernels",
          "Output layer quantized to 4 bits (smaller numbers, less memory), then distilled from the 16-bit model to recover accuracy; NVFP4 model is within 0.7 points of 16-bit",
          "Custom kernels for Apple Silicon (a Metal \"megakernel\" that fuses the whole decode step on M4/M5) and NVIDIA RTX Spark",
          "Supports up to 512k tokens of context; 256k recommended"
        ],
        "tryIt": "Download from `huggingface.co/RecursiveSI/flint` and run with Ollama or LM Studio.",
        "caveat": "Benchmarks are the vendor's own. Needs more guidance than big closed models; split work into small tasks.",
        "flow": {
          "steps": [
            "Eureka Machine proposes ideas",
            "Train 40B MoE model",
            "4-bit quantize plus distill",
            "Custom local kernels",
            "Fast coding model on laptop"
          ]
        }
      },
      {
        "slug": "macos-27-free-terminal-llm",
        "title": "macOS 27 Free Terminal LLM",
        "date": "2026-10-25",
        "source": "Alvaro Cintas (@dr_cintas)",
        "url": "https://x.com/dr_cintas/status/2113756925124882770",
        "takeaway": "A free on-device model in the terminal on Apple Silicon.",
        "summary": "macOS 27 ships an `fm` command that talks to Apple's on-device Foundation Model. It runs offline on any Apple Silicon Mac (M1 included) and can serve an OpenAI-compatible API on localhost.",
        "points": [
          "One-time `sudo fm license`, then `fm available` to check the model is downloaded",
          "`fm respond \"question\"`; pipe files with `cat notes.txt | fm respond -i \"summarize this\"`",
          "Structured JSON output via `fm schema object` and `--schema`",
          "`fm serve` gives an OpenAI-compatible endpoint on localhost"
        ],
        "tryIt": "`fm respond \"your question\"`",
        "caveat": "Needs `sudo` once. Tiny 4,096-token context. Only macOS 27 on Apple Silicon.",
        "flow": {
          "steps": [
            "Text or file via pipe",
            "fm respond",
            "On-device Apple model",
            "Answer or JSON"
          ]
        }
      },
      {
        "slug": "hassabis-ai-for-science-and-agi",
        "title": "Hassabis: AI for Science and AGI",
        "date": "2026-10-27",
        "source": "hoshino (@hoshinoxbt)",
        "url": "https://x.com/hoshinoxbt/status/2114396607550746911",
        "takeaway": "Pick problems with clear objectives and lots of data, and judge progress by evidence.",
        "summary": "This is a Cambridge lecture about Demis Hassabis's route from games to scientific discovery and the longer-term goal of artificial general intelligence. Its useful engineering idea is to turn an enormous search problem into a tractable one with a learned model, a measurable objective and data or simulation. AlphaGo and AlphaFold illustrate that approach; the later sections cover world models, safety, and questions about careers and game development.",
        "points": [
          "Define a search problem and an objective whose improvement can actually be checked.",
          "Learn structure from data or generated experience so the model can propose promising candidates.",
          "Use the model to guide search rather than enumerate every possible candidate.",
          "Compare results with held-out answers, experiments or another task-appropriate independent evaluation.",
          "Expand deployment only after the result meets the domain's accuracy and risk requirements."
        ],
        "tryIt": "For one proposed AI project, write four fields: candidate/search space, measurable objective, data or simulator, and independent acceptance check. If a field is missing, resolve that gap before treating a demo as a production capability.",
        "caveat": "The lecture contains historical product examples and recording-time statistics. Its repost date does not make those current release information. AlphaFold structure prediction does not solve all of biology, and predictions or design candidates still require domain-specific validation. General claims about AGI, physics and future productivity remain the speaker's expectations or conjectures. The summary uses audio only and omits uncertain command spellings and details visible only on slides."
      }
    ]
  }
];
