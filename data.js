const LAYERS = [
  "planning",
  "memory",
  "tool_use",
  "observability",
  "evals",
  "security",
  "deployment",
  "human_in_the_loop",
];

const LAYER_LABELS = {
  planning: "Planning",
  memory: "Memory",
  tool_use: "Tool Use",
  observability: "Observability",
  evals: "Evals",
  security: "Security",
  deployment: "Deployment",
  human_in_the_loop: "Human-in-the-Loop",
};

const PRODUCTS = [
  {
    id: "langchain",
    name: "LangChain",
    category: "Agent Framework",
    description: "High-level agent framework with model/tool orchestration and middleware.",
    docsUrl: "https://docs.langchain.com/oss/python/langchain/overview",
    changelogUrl: "https://docs.langchain.com/oss/python/releases/changelog",
    lastNotableUpdate: "langchain v1.2.0 and deepagents v0.5.0a1",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: false,
      evals: false,
      security: true,
      deployment: false,
      human_in_the_loop: true,
    },
  },
  {
    id: "langgraph",
    name: "LangGraph",
    category: "Runtime / Orchestration",
    description: "Durable graph runtime with checkpoints, interrupts, and streaming.",
    docsUrl: "https://docs.langchain.com/oss/python/langgraph/overview",
    changelogUrl: "https://docs.langchain.com/oss/python/releases/langgraph-v1",
    lastNotableUpdate: "v1.1 type-safe streaming and invoke APIs",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: false,
      security: false,
      deployment: true,
      human_in_the_loop: true,
    },
  },
  {
    id: "perplexity_agent_api",
    name: "Perplexity Agent API",
    category: "Agent API",
    description: "Managed agent endpoint with search-native tooling and multi-provider control.",
    docsUrl: "https://docs.perplexity.ai/docs/agent-api/quickstart",
    changelogUrl: "https://docs.perplexity.ai/changelog",
    lastNotableUpdate: "Agent API GA and model updates",
    layers: {
      planning: true,
      memory: false,
      tool_use: true,
      observability: true,
      evals: false,
      security: true,
      deployment: true,
      human_in_the_loop: false,
    },
  },
  {
    id: "mcp",
    name: "Model Context Protocol (MCP)",
    category: "Interop Protocol",
    description: "Tool/resource protocol connecting agents to external systems.",
    docsUrl: "https://modelcontextprotocol.io/specification/2025-11-25",
    changelogUrl: "https://modelcontextprotocol.io/specification/2025-11-25/changelog",
    lastNotableUpdate: "tools/toolChoice sampling + OAuth and tasks updates",
    layers: {
      planning: false,
      memory: false,
      tool_use: true,
      observability: false,
      evals: false,
      security: true,
      deployment: false,
      human_in_the_loop: false,
    },
  },
  {
    id: "a2a",
    name: "A2A Protocol",
    category: "Interop Protocol",
    description: "Agent-to-agent communication protocol for cross-system collaboration.",
    docsUrl: "https://a2aproject.github.io/A2A/latest/",
    changelogUrl: "https://github.com/google-a2a/A2A/releases",
    lastNotableUpdate: "v1.0 protocol maturation and security upgrades",
    layers: {
      planning: false,
      memory: false,
      tool_use: true,
      observability: false,
      evals: false,
      security: true,
      deployment: false,
      human_in_the_loop: false,
    },
  },
  {
    id: "openai_agents_sdk",
    name: "OpenAI Agents SDK",
    category: "Agent Framework",
    description: "OpenAI-native agents SDK with MCP and Realtime support.",
    docsUrl: "https://openai.github.io/openai-agents-python/",
    changelogUrl: "https://openai.github.io/openai-agents-python/release/",
    lastNotableUpdate: "0.13.0 with improved MCP capabilities",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: false,
      security: true,
      deployment: false,
      human_in_the_loop: true,
    },
  },
  {
    id: "crewai",
    name: "CrewAI",
    category: "Multi-Agent Framework",
    description: "Role-based multi-agent framework optimized for rapid team-style orchestration.",
    docsUrl: "https://docs.crewai.com/",
    changelogUrl: "https://docs.crewai.com/changelog",
    lastNotableUpdate: "v1.11.0 updates and MCP customizations",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: true,
      security: true,
      deployment: true,
      human_in_the_loop: true,
    },
  },
  {
    id: "autogen",
    name: "AutoGen",
    category: "Multi-Agent Framework",
    description: "Conversational multi-agent framework from Microsoft with flexible runtimes.",
    docsUrl: "https://microsoft.github.io/autogen/stable/",
    changelogUrl: "https://github.com/microsoft/autogen/releases",
    lastNotableUpdate: "stable docs refresh and ecosystem split packages",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: false,
      evals: false,
      security: false,
      deployment: false,
      human_in_the_loop: true,
    },
  },
  {
    id: "llamaindex",
    name: "LlamaIndex",
    category: "Data + Agent Framework",
    description: "Context-augmentation framework with workflows and deployable agent services.",
    docsUrl: "https://developers.llamaindex.ai/python/framework/",
    changelogUrl: "https://github.com/run-llama/llama_index/releases",
    lastNotableUpdate: "workflow deployment emphasis and ecosystem tooling",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: true,
      security: false,
      deployment: true,
      human_in_the_loop: true,
    },
  },
  {
    id: "semantic_kernel",
    name: "Semantic Kernel",
    category: "Enterprise SDK",
    description: "Enterprise-focused AI SDK with plugins, telemetry, and filters.",
    docsUrl: "https://learn.microsoft.com/en-us/semantic-kernel/overview/",
    changelogUrl: "https://github.com/microsoft/semantic-kernel/releases",
    lastNotableUpdate: "ongoing 1.x releases across C#, Python, Java",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: false,
      security: true,
      deployment: true,
      human_in_the_loop: true,
    },
  },
  {
    id: "pydantic_ai",
    name: "PydanticAI",
    category: "Typed Agent Framework",
    description: "Type-safe agent framework with first-class eval and instrumentation support.",
    docsUrl: "https://ai.pydantic.dev/",
    changelogUrl: "https://ai.pydantic.dev/changelog/",
    lastNotableUpdate: "v1.0 API stability commitment",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: true,
      security: true,
      deployment: false,
      human_in_the_loop: true,
    },
  },
  {
    id: "mastra",
    name: "Mastra",
    category: "TypeScript Agent Framework",
    description: "TS framework for productized agents with templates and integrations.",
    docsUrl: "https://mastra.ai/docs",
    changelogUrl: "https://github.com/mastra-ai/mastra/releases",
    lastNotableUpdate: "expanded templates and framework integrations",
    layers: {
      planning: true,
      memory: true,
      tool_use: true,
      observability: true,
      evals: true,
      security: true,
      deployment: true,
      human_in_the_loop: true,
    },
  },
];

const ARCHITECTURES = {
  research: `# Research Agent Starter Stack
name: market-intel-research-agent
goal: "Find, verify, synthesize, and cite current external information"
layers:
  planning:
    product: LangGraph
    why: "Reliable multi-step reasoning with interrupts for analyst approvals"
  memory:
    product: LlamaIndex
    why: "Persistent retrieval index + session memory over internal documents"
  tool_use:
    product: MCP + Perplexity Agent API
    why: "Unified tools for web search, fetch, and internal connectors"
  observability:
    product: LangSmith
    why: "Trace runs, compare prompts, and inspect tool decisions"
  evals:
    product: PydanticAI Evals
    why: "Automate factuality and citation-quality regression checks"
  security:
    product: MCP OAuth + key vault
    why: "Scoped credentials and auditable connector access"
  deployment:
    product: serverless API + queue workers
    why: "Fast interactive path with async deep-research jobs"
  human_in_the_loop:
    product: LangGraph interrupts
    why: "Analyst sign-off before publishing reports"
flow:
  - ingest_request
  - plan_queries
  - run_search_and_fetch
  - cross_source_verification
  - draft_report_with_citations
  - human_review_gate
  - publish`,
  coding: `# Coding Agent Starter Stack
name: codegen-review-agent
goal: "Write code changes, run tests, and produce reviewable diffs safely"
layers:
  planning:
    product: OpenAI Agents SDK
    why: "Fast orchestration with explicit tool invocation"
  memory:
    product: repo-embedded vector index
    why: "Recalls local coding conventions and prior fixes"
  tool_use:
    product: MCP (filesystem, git, CI, issue tracker)
    why: "Standardized capability surface for coding tools"
  observability:
    product: OpenTelemetry + trace store
    why: "Capture token/tool spans and latency bottlenecks"
  evals:
    product: unit/integration smoke + benchmark suite
    why: "Prevent regressions and validate generated patches"
  security:
    product: sandboxed execution + secret scanning
    why: "Constrain code execution and block credential leaks"
  deployment:
    product: ephemeral worker containers
    why: "Isolated execution per task/PR"
  human_in_the_loop:
    product: pull-request approval checks
    why: "Require owner review before merge"
flow:
  - parse_ticket
  - plan_file_changes
  - edit_and_refactor
  - run_lint_test
  - generate_pr_description
  - reviewer_approval
  - merge_and_monitor`,
  ops: `# Ops Agent Starter Stack
name: incident-response-agent
goal: "Triage incidents, execute runbooks, and coordinate responders"
layers:
  planning:
    product: CrewAI
    why: "Role-based agents for triage, comms, and remediation"
  memory:
    product: runbook knowledge base + incident timeline store
    why: "Historical context for recurring failures"
  tool_use:
    product: MCP connectors + A2A
    why: "Operate across monitoring, ticketing, and peer agents"
  observability:
    product: centralized traces + metrics correlation
    why: "Track decision chains and MTTR impact"
  evals:
    product: incident replay tests
    why: "Validate runbook outcomes against known scenarios"
  security:
    product: RBAC + just-in-time credentials
    why: "Limit destructive actions and maintain audit trails"
  deployment:
    product: k8s service + background workers
    why: "24/7 event-driven operation with backpressure controls"
  human_in_the_loop:
    product: approval policies for high-risk actions
    why: "Human confirmation before restarts, failovers, or rollbacks"
flow:
  - detect_alert
  - classify_severity
  - gather_signals
  - propose_actions
  - approval_gate_for_risky_steps
  - execute_runbook
  - incident_summary_and_postmortem`,
};
