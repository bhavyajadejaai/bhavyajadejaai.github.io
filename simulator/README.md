# Enterprise Agent Deployment Simulator

A deterministic, frontend-only simulation of a production-oriented retail clothing-returns workflow.

Version 1.1 presents the workflow as a restrained enterprise operations console rather than a decorative AI diagram. Visible labels use business-process language, while the architecture material explains where model reasoning, deterministic services, enterprise tools, policy controls, and human judgment belong.

## Design objective

The simulator demonstrates how an enterprise request can be:

1. Understood and decomposed
2. Enriched with customer, order, policy, condition, risk, and inventory evidence
3. Converted into a controlled recommendation
4. Independently verified
5. Paused for human judgment when required
6. Executed safely and recorded in an audit trail

## Current implementation

The current version runs entirely in the browser using synthetic data:

- No model API
- No API keys
- No customer data
- No backend
- No external JavaScript libraries
- No build process

The deterministic implementation is intentional. It makes the demonstration reliable during interviews, prevents cost or key exposure, and lets every control path be inspected repeatedly.

## Scenarios

1. **Defective jacket** — A 34-day-old jacket with removed tags and evidence of a manufacturing defect. The workflow identifies an exception and pauses for human approval.
2. **Size exchange** — A low-risk, in-window, tagged exchange that can complete within the approved autonomous boundary.
3. **High-risk refund** — A high-value multi-item request involving missing tags and an alternate payment destination. Financial automation remains blocked pending enhanced review.

Visitors can also inject:

- Conflicting policy sources
- Missing condition evidence
- A downstream refund-service timeout

## Visible workflow

```text
Understand request
    ↓
Plan work
    ↓
Retrieve order ─ Check eligibility ─ Assess condition
    └────────── Review risk ─ Check return route
    ↓
Recommend action
    ↓
Verify decision
    ↓
Review exception, when required
    ↓
Execute resolution
    ↓
Notify and record
```

Not every component is represented as an autonomous agent. Identity, permissions, policy enforcement, financial execution, and audit controls are deterministic because they need to remain predictable, testable, and governable.

## Interface principles

- One restrained accent colour; state colours carry operational meaning.
- No continuous decorative animation, glows, or science-fiction visual language.
- Business terminology in the main workflow.
- Detailed architecture and control explanations available on demand.
- Mobile workflow rendered as a readable vertical sequence rather than a compressed graph.
- Run summary kept concise, with detailed events contained in the activity log.

## Files

```text
simulator/
├── index.html
├── simulator.css
├── simulator.js
├── README.md
└── evals/
    ├── return-test-cases.json
    └── evaluation-rubric.md
```

## Production implementation considerations

A live implementation would require a secure backend or serverless service rather than browser-side model calls. It would also require:

- Authenticated, customer-scoped access
- Secret management
- Tool allowlists and least-privilege permissions
- Structured model outputs
- Policy, model, and prompt versioning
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
