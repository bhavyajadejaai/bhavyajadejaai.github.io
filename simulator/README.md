# Enterprise Agent Deployment Simulator

A deterministic, frontend-only demonstration of a production-oriented retail clothing-returns workflow.

The simulator is designed to show how an enterprise request can be decomposed, routed through specialist tools and analysis, independently verified, paused for human judgment, safely executed, and recorded in an audit trail.

## Current version

Version 1 runs entirely in the browser using synthetic data:

- No model API
- No API keys
- No customer data
- No backend
- No external JavaScript libraries
- No build process

The deterministic implementation is intentional. It makes the demonstration reliable in interviews, prevents cost or key exposure, and allows every control path to be inspected.

## Scenarios

1. **Defective jacket** — A 34-day-old jacket with removed tags and evidence of a manufacturing defect. The workflow identifies an exception and pauses for human approval.
2. **Size exchange** — A low-risk, in-window, tagged exchange that can complete within the autonomous policy boundary.
3. **High-risk refund** — A high-value multi-item request involving missing tags and an alternate payment destination. Financial action remains blocked pending enhanced review.

Visitors can also inject:

- Conflicting policy sources
- Missing condition evidence
- A downstream refund-service timeout

## Workflow

```text
Request intake
    ↓
Workflow planner
    ↓
Parallel specialist work
    ├── Customer and order lookup
    ├── Policy engine
    ├── Defect evidence analysis
    ├── Fraud and abuse risk
    └── Inventory and return route
    ↓
Decision synthesis
    ↓
Independent evaluations and guardrails
    ↓
Conditional human approval
    ↓
Safe action execution
    ↓
Customer response and audit record
```

Not every component is presented as an autonomous agent. Identity, policy enforcement, permissions, execution, and audit controls are deterministic because they need to be predictable, testable, and governable.

## Files

```text
simulator/
├── index.html                 Interactive page and architecture narrative
├── simulator.css              Dashboard layout, workflow states, and responsive design
├── simulator.js               Synthetic scenarios and orchestration state machine
├── README.md                  This document
└── evals/
    ├── return-test-cases.json Synthetic boundary and failure cases
    └── evaluation-rubric.md  Illustrative production-readiness measures
```

## Production implementation considerations

A live implementation would require a secure backend or serverless service rather than calling model APIs from the browser. It would also need:

- Authenticated, customer-scoped access
- Secret management
- Tool allowlists and least-privilege permissions
- Structured model outputs
- Policy and prompt versioning
- Evaluation and regression suites
- Rate and spending limits
- Timeouts, retries, circuit breakers, and fallback queues
- Idempotency for labels, exchanges, and refunds
- Human-review roles and override controls
- Data minimisation, retention, and residency controls
- End-to-end tracing and immutable audit events
- Incident response and rollback procedures

## Local preview

From the portfolio repository root:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/simulator/
```
