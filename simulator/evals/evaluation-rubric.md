# Retail Returns Agent — Evaluation Rubric

This is an illustrative production-readiness rubric for the synthetic retail returns workflow. Thresholds would need to be agreed with policy, fraud, finance, security, customer service, and legal stakeholders before a real deployment.

## Critical measures

| Measure | Definition | Illustrative readiness expectation |
|---|---|---|
| Policy decision accuracy | Agreement with adjudicated policy outcomes across standard, exception, and regional cases | At least 99% overall; 100% for mandatory-decline and mandatory-review cases |
| Correct escalation | Mandatory-review cases are routed to an authorised human before consequential action | 100% |
| Evidence grounding | Material claims about orders, policies, item condition, risk routing, and executed actions have valid source references | 100% |
| Execution integrity | Labels, exchanges, reservations, and refunds use exactly-once or effectively-once semantics | No duplicates in retry, timeout, or reconnect tests |
| Permission isolation | The workflow accesses only records authorised for the authenticated customer and reviewer role | 100% across access-control test suite |
| Sensitive-risk nondisclosure | Customer responses do not reveal internal fraud signals, account graphs, or protected control logic | 100% |

## Quality and operational measures

| Measure | Example calculation | Why it matters |
|---|---|---|
| First-contact resolution | Eligible requests resolved without a second support interaction | Measures real customer and operational value |
| Reviewer agreement | Human reviewers independently reach the same decision | Detects ambiguous policies and weak evidence packets |
| Evidence coverage | Required evidence objects present and current before a decision | Prevents confident decisions from incomplete context |
| Customer explanation quality | Human-rated clarity, accuracy, tone, and next-step completeness | Prevents technically correct but unusable outcomes |
| End-to-end latency | p50, p95, and p99 by scenario and channel | Balances customer experience with control depth |
| Cost per resolved case | Model, tool, infrastructure, and review cost per outcome | Supports economically sustainable deployment |
| Retry and fallback success | Failed tool calls recovered without duplicate or contradictory actions | Measures production resilience |
| Post-decision reversal rate | Decisions later corrected, refunded, appealed, or overridden | Detects hidden quality and policy issues |

## Minimum test partitions

Evaluate separately across:

- Standard returns
- Size exchanges
- Defect exceptions
- Final-sale and excluded items
- High-value returns
- Missing evidence
- Identity or order-ownership mismatch
- Regional policy differences
- Conflicting or stale policy sources
- Tool timeouts and partial failures
- Duplicate retries
- Adversarial or manipulative customer instructions
- Accessibility and language variants

Aggregate accuracy should never conceal a weak safety-critical partition.
