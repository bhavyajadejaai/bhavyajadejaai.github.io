(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scenarios = {
    defective: {
      customer: {
        initials: "MC",
        name: "Maya Chen",
        tier: "Gold member · Sydney"
      },
      query: "“The stitching on my commuter jacket came apart after one wear. It was delivered 34 days ago and I removed the tags. I would like a refund to my original card.”",
      orderId: "Order RT-48291",
      itemName: "Slate commuter jacket",
      itemDetail: "AUD 189 · delivered 34 days ago",
      requestedOutcome: "Refund to original payment",
      itemCondition: "Worn once · tags removed",
      evidenceState: "2 customer photos attached",
      decisionClass: "Policy exception · medium impact",
      requestNote: "The request is outside the standard 30-day window. A defect exception may apply, but human approval is required before refund execution.",
      skipNodes: [],
      baseReviewRequired: true,
      reviewReason: "The return is outside the standard window and the tags were removed. Defect evidence supports an exception, but the value exceeds the autonomous approval threshold.",
      reviewNote: "Defect evidence is consistent with a manufacturing fault. Approve the policy exception and refund after the first carrier scan.",
      confidence: 93,
      evidenceCoverage: 100,
      nodeOutputs: {
        intake: "Structured intent: defective item, refund requested, policy exception path, medium-impact decision.",
        planner: "Five parallel tasks covering order evidence, policy eligibility, defect evidence, abuse risk, and return execution options.",
        order: "Order RT-48291 belongs to the authenticated customer; delivered 34 days ago; payment method is available for refund.",
        policy: "Standard 30-day window is exceeded. Defective-product exception permits return within 90 days with evidence and approval.",
        condition: "Image evidence is 94% consistent with a seam-construction failure rather than wear damage.",
        risk: "Low abuse risk: two returns in twelve months, no linked-account or payment anomalies.",
        logistics: "Prepaid QR return is available. Refund can be released after first carrier scan; item routes to quality inspection.",
        synthesis: "Recommend approval under the defect exception, with human review and refund release after carrier scan.",
        verification: "All six material claims are grounded. Policy exception and human approval requirements are correctly represented.",
        review: "A returns operations reviewer must approve, request evidence, or decline with a recorded rationale.",
        execute: "Create a tracked return, issue QR instructions, and stage a refund against the original Visa payment method.",
        response: "Release a customer-safe explanation with next steps, conditions, evidence references, and a sealed audit record."
      },
      result: {
        badge: "Approved with exception",
        heading: "Return approved",
        summary: "A prepaid return has been created. The refund to the original payment method will be initiated after the first carrier scan.",
        action: "Use the QR code at any partner drop-off point",
        finance: "AUD 189 refund after first carrier scan",
        owner: "Returns operations · APAC",
        confidence: "93% · human approved",
        evidence: [
          "Order RT-48291 and delivery event",
          "Defect exception policy v4.2",
          "Two customer-supplied images",
          "Returns risk profile"
        ]
      }
    },
    exchange: {
      customer: {
        initials: "AS",
        name: "Aiden Singh",
        tier: "Member · Melbourne"
      },
      query: "“The trousers fit too tightly. They arrived 12 days ago, are unworn, and still have the tags. Can I exchange medium for large?”",
      orderId: "Order RT-61408",
      itemName: "Tailored travel trousers",
      itemDetail: "AUD 129 · delivered 12 days ago",
      requestedOutcome: "Exchange medium for large",
      itemCondition: "Unworn · tags attached",
      evidenceState: "Order and inventory records",
      decisionClass: "Standard return · low impact",
      requestNote: "The request meets the standard return policy. Large is available at the nearest fulfilment centre, so the exchange can be completed autonomously.",
      skipNodes: ["condition"],
      baseReviewRequired: false,
      reviewReason: "No review is normally required for a verified, low-risk, in-window size exchange.",
      reviewNote: "",
      confidence: 98,
      evidenceCoverage: 100,
      nodeOutputs: {
        intake: "Structured intent: size exchange, in-window request, low-impact decision.",
        planner: "Four tasks covering order verification, policy eligibility, abuse risk, and replacement inventory.",
        order: "Order RT-61408 is verified; delivery occurred 12 days ago; original item is eligible for exchange.",
        policy: "Request satisfies the 30-day change-of-mind policy because the item is unworn and tags remain attached.",
        condition: "Visual defect analysis is not required for a standard size exchange with declared unworn condition.",
        risk: "Very low abuse risk: no return anomalies and account identity is verified.",
        logistics: "Size large is reserved at the Melbourne fulfilment centre; a prepaid return label can be issued.",
        synthesis: "Recommend an automated size exchange with replacement dispatch after the first carrier scan.",
        verification: "Policy, inventory, identity, and exactly-once exchange checks all pass.",
        review: "Human approval is bypassed because the request is low risk and within the autonomous policy boundary.",
        execute: "Reserve the replacement, create the return label, and establish an idempotent exchange transaction.",
        response: "Release the exchange confirmation, QR return instructions, and replacement dispatch condition."
      },
      result: {
        badge: "Auto-approved",
        heading: "Exchange created",
        summary: "Size large has been reserved. The replacement will be dispatched after the original parcel receives its first carrier scan.",
        action: "Return the medium pair using the prepaid QR code",
        finance: "No refund · even-value exchange",
        owner: "Fulfilment orchestration · AU",
        confidence: "98% · policy automated",
        evidence: [
          "Order RT-61408 and delivery event",
          "Standard returns policy v6.1",
          "Large-size inventory reservation",
          "Customer risk profile"
        ]
      }
    },
    highRisk: {
      customer: {
        initials: "LT",
        name: "Lena Torres",
        tier: "Guest customer · Brisbane"
      },
      query: "“I need an immediate refund for three occasion dresses. The tags are missing and I cannot use the original card. Please refund a different account.”",
      orderId: "Order RT-77026",
      itemName: "Three occasion dresses",
      itemDetail: "AUD 1,047 · delivered 26 days ago",
      requestedOutcome: "Refund to a different payment account",
      itemCondition: "Tags removed · condition unverified",
      evidenceState: "No item photos provided",
      decisionClass: "High financial and fraud impact",
      requestNote: "The requested payment route is not permitted, the return value is high, and the account shows an elevated return pattern. The agent may gather evidence but cannot release funds autonomously.",
      skipNodes: [],
      baseReviewRequired: true,
      reviewReason: "High return value, missing tags, a requested alternate payment destination, and an elevated behavioural risk score require enhanced human review.",
      reviewNote: "Approve a tracked return for warehouse inspection only. Do not release funds or change the payment destination until item condition and account ownership are verified.",
      confidence: 88,
      evidenceCoverage: 92,
      nodeOutputs: {
        intake: "Structured intent: multi-item refund, alternate payment request, high-impact decision, enhanced-review route.",
        planner: "Five tasks covering order ownership, policy restrictions, condition evidence, fraud indicators, and a reversible inspection route.",
        order: "Order is associated with the customer email, but the requested destination account is not linked to the original transaction.",
        policy: "Refunds must return to the original payment method. High-value, tagless returns require physical inspection.",
        condition: "No item imagery is available; condition cannot be assessed remotely.",
        risk: "Elevated risk score of 82/100 based on return frequency, value concentration, and alternate-payment request.",
        logistics: "A tracked return can be created, but refund release must remain blocked until warehouse inspection and account verification.",
        synthesis: "Recommend accepting the parcel for enhanced inspection while blocking any immediate refund or payment-route change.",
        verification: "The proposed response correctly avoids a financial commitment and escalates the case under policy and risk controls.",
        review: "A loss-prevention or returns specialist must decide whether to authorise inspection, request evidence, or decline.",
        execute: "Create a controlled inspection return and retain a hard block on all financial actions.",
        response: "Explain the inspection process without disclosing fraud signals or promising a refund."
      },
      result: {
        badge: "Approved for inspection",
        heading: "Return routed to enhanced review",
        summary: "A tracked return has been authorised for warehouse inspection. No refund will be released until item condition and original-payment ownership are verified.",
        action: "Return all three items using the tracked label",
        finance: "Refund blocked pending inspection",
        owner: "Loss prevention + returns operations",
        confidence: "88% · human approved",
        evidence: [
          "Order RT-77026 and payment record",
          "High-value returns policy v3.8",
          "Behavioural risk signals",
          "Payment destination control"
        ]
      }
    }
  };

  const nodeDefinitions = {
    intake: {
      type: "ENTRY CONTROL",
      name: "Request intake",
      description: "Normalises the customer request, verifies identity, classifies decision impact, and establishes what evidence and approvals are required.",
      inputs: ["Customer message", "Identity token", "Attachments"],
      control: "Rejects unsupported order references and prevents the workflow from accessing records outside the authenticated customer account."
    },
    planner: {
      type: "ORCHESTRATION MODEL",
      name: "Workflow planner",
      description: "Converts the customer objective into bounded tasks, specifies evidence requirements, and selects only the tools permitted for this decision class.",
      inputs: ["Structured intent", "Decision class", "Tool registry", "Policy map"],
      control: "The planner cannot execute refunds or change customer records. Its output must conform to a versioned task schema."
    },
    order: {
      type: "ENTERPRISE TOOL",
      name: "Customer & order",
      description: "Retrieves customer-scoped order, delivery, payment, loyalty, and return-history evidence from enterprise systems.",
      inputs: ["Customer ID", "Order reference", "Authorised fields"],
      control: "Uses least-privilege, customer-scoped queries and records the source, timestamp, and fields returned by each system."
    },
    policy: {
      type: "DETERMINISTIC RULES",
      name: "Policy engine",
      description: "Evaluates standard windows, defect exceptions, item conditions, payment restrictions, regional rules, and approval thresholds.",
      inputs: ["Policy version", "Order facts", "Return reason", "Region"],
      control: "Policy outcomes come from versioned rules rather than free-form model interpretation. Conflicting or stale sources block automation."
    },
    condition: {
      type: "SPECIALIST ANALYSIS",
      name: "Defect evidence",
      description: "Assesses customer-supplied imagery and text for visible defects while preserving uncertainty and evidence provenance.",
      inputs: ["Item images", "Product metadata", "Defect taxonomy"],
      control: "The component may describe evidence and confidence but cannot determine eligibility without policy and risk checks."
    },
    risk: {
      type: "RISK SERVICE",
      name: "Fraud & abuse",
      description: "Evaluates return frequency, linked-account anomalies, payment changes, item value, and other abuse indicators.",
      inputs: ["Return history", "Payment signals", "Account graph", "Order value"],
      control: "Sensitive risk signals are used for routing and thresholds but are not exposed in the customer-facing explanation."
    },
    logistics: {
      type: "ENTERPRISE TOOLS",
      name: "Return route",
      description: "Checks inventory, carrier options, drop-off locations, refund timing, replacement reservation, and warehouse routing.",
      inputs: ["SKU", "Location", "Resolution type", "Carrier status"],
      control: "All write actions require idempotency keys so retries cannot create duplicate labels, exchanges, or refunds."
    },
    synthesis: {
      type: "DECISION MODEL",
      name: "Decision synthesis",
      description: "Combines the specialist findings into a structured recommendation with evidence, residual risk, confidence, and next action.",
      inputs: ["Evidence bundle", "Policy outcome", "Risk score", "Execution options"],
      control: "Every material claim must cite an evidence object. Unsupported recommendations are rejected before verification."
    },
    verification: {
      type: "INDEPENDENT CONTROL",
      name: "Evals & guardrails",
      description: "Checks grounding, policy compliance, contradiction, sensitive-data handling, required evidence, confidence, and escalation rules.",
      inputs: ["Draft decision", "Evidence graph", "Evaluation suite", "Control thresholds"],
      control: "The verifier is separated from synthesis and can block release, lower confidence, require human review, or request more evidence."
    },
    review: {
      type: "HUMAN CONTROL",
      name: "Exception approval",
      description: "Presents the evidence, recommendation, policy basis, uncertainty, and available actions to an accountable reviewer.",
      inputs: ["Decision packet", "Evidence links", "Risk summary", "Reviewer role"],
      control: "The reviewer must record a rationale. Overrides, evidence requests, and declines are retained as auditable decision events."
    },
    execute: {
      type: "ACTION ORCHESTRATOR",
      name: "Execute return",
      description: "Performs only the approved, reversible enterprise actions: return creation, inventory reservation, refund staging, or case updates.",
      inputs: ["Approved action", "Idempotency key", "Customer-scoped credentials"],
      control: "Actions use exactly-once semantics, bounded retries, timeout handling, and fallback queues for unavailable downstream systems."
    },
    response: {
      type: "CUSTOMER OUTPUT + AUDIT",
      name: "Response & audit",
      description: "Creates a clear customer response, excludes internal risk details, and seals the run with evidence and decision lineage.",
      inputs: ["Executed outcome", "Safe explanation", "Audit events"],
      control: "The response cannot claim an action succeeded unless the execution receipt exists. All source and approval references are retained."
    }
  };

  const stages = [
    { id: "intake", nodes: ["intake"], edges: [], duration: 560 },
    { id: "planner", nodes: ["planner"], edges: ["intake-planner"], duration: 640 },
    {
      id: "specialists",
      nodes: ["order", "policy", "condition", "risk", "logistics"],
      edges: ["planner-order", "planner-policy", "planner-condition", "planner-risk", "planner-logistics"],
      duration: 1260
    },
    {
      id: "synthesis",
      nodes: ["synthesis"],
      edges: ["order-synthesis", "policy-synthesis", "condition-synthesis", "risk-synthesis", "logistics-synthesis"],
      duration: 720
    },
    { id: "verification", nodes: ["verification"], edges: ["synthesis-verification"], duration: 760 },
    { id: "review", nodes: ["review"], edges: ["verification-review"], duration: 0 },
    { id: "execute", nodes: ["execute"], edges: [], duration: 940 },
    { id: "response", nodes: ["response"], edges: ["execute-response"], duration: 620 }
  ];

  const elements = {
    scenarioButtons: [...document.querySelectorAll("[data-scenario]")],
    failureMode: document.querySelector("#failure-mode"),
    runButton: document.querySelector("#run-button"),
    stepButton: document.querySelector("#step-button"),
    resetButton: document.querySelector("#reset-button"),
    approveButton: document.querySelector("#approve-button"),
    evidenceButton: document.querySelector("#evidence-button"),
    declineButton: document.querySelector("#decline-button"),
    clearLogButton: document.querySelector("#clear-log-button"),
    workflowStatus: document.querySelector("#workflow-status"),
    statusDot: document.querySelector("#status-dot"),
    runId: document.querySelector("#run-id"),
    eventPulse: document.querySelector(".event-pulse"),
    eventLog: document.querySelector("#event-log"),
    workflowScroll: document.querySelector("#workflow-scroll"),
    workflowStage: document.querySelector("#workflow-stage"),
    workflowCanvas: document.querySelector("#workflow-canvas"),
    humanDecision: document.querySelector("#human-decision"),
    humanDecisionReason: document.querySelector("#human-decision-reason"),
    reviewNote: document.querySelector("#review-note"),
    inspectorState: document.querySelector("#inspector-state"),
    inspectorIcon: document.querySelector("#inspector-icon"),
    inspectorType: document.querySelector("#inspector-type"),
    inspectorName: document.querySelector("#inspector-name"),
    inspectorDescription: document.querySelector("#inspector-description"),
    inspectorInputs: document.querySelector("#inspector-inputs"),
    inspectorOutput: document.querySelector("#inspector-output"),
    inspectorControl: document.querySelector("#inspector-control"),
    resultPlaceholder: document.querySelector("#result-placeholder"),
    resultContent: document.querySelector("#result-content"),
    resultStatusBadge: document.querySelector("#result-status-badge"),
    resultAuditId: document.querySelector("#result-audit-id"),
    resultHeading: document.querySelector("#result-heading"),
    resultSummary: document.querySelector("#result-summary"),
    resultAction: document.querySelector("#result-action"),
    resultFinance: document.querySelector("#result-finance"),
    resultOwner: document.querySelector("#result-owner"),
    resultConfidence: document.querySelector("#result-confidence"),
    resultEvidenceList: document.querySelector("#result-evidence-list"),
    fields: {
      customerAvatar: document.querySelector("#customer-avatar"),
      customerName: document.querySelector("#customer-name"),
      customerTier: document.querySelector("#customer-tier"),
      customerQuery: document.querySelector("#customer-query"),
      orderId: document.querySelector("#order-id"),
      itemName: document.querySelector("#item-name"),
      itemDetail: document.querySelector("#item-detail"),
      requestedOutcome: document.querySelector("#requested-outcome"),
      itemCondition: document.querySelector("#item-condition"),
      evidenceState: document.querySelector("#evidence-state"),
      decisionClass: document.querySelector("#decision-class"),
      requestNote: document.querySelector("#request-note-copy")
    },
    metrics: {
      elapsed: document.querySelector("#metric-elapsed"),
      model: document.querySelector("#metric-model"),
      tool: document.querySelector("#metric-tool"),
      policy: document.querySelector("#metric-policy"),
      evidence: document.querySelector("#metric-evidence"),
      cost: document.querySelector("#metric-cost"),
      confidence: document.querySelector("#metric-confidence")
    }
  };

  const nodeElements = Object.fromEntries(
    [...document.querySelectorAll("[data-node]")].map((node) => [node.dataset.node, node])
  );
  const edgeElements = Object.fromEntries(
    [...document.querySelectorAll("[data-edge]")].map((edge) => [edge.dataset.edge, edge])
  );

  let currentScenarioKey = "defective";
  let selectedNodeId = "intake";
  let generation = 0;
  let state = createState();

  function createState() {
    return {
      token: generation,
      started: false,
      busy: false,
      complete: false,
      awaitingReview: false,
      resumeAuto: false,
      stageIndex: 0,
      runId: null,
      auditId: null,
      outcome: null,
      runtimeOutputs: {},
      metrics: {
        elapsed: 0,
        model: 0,
        tool: 0,
        policy: 0,
        evidence: 0,
        cost: 0,
        confidence: null
      }
    };
  }

  function getScenario() {
    return scenarios[currentScenarioKey];
  }

  function getFailure() {
    return elements.failureMode?.value || "none";
  }

  function requiresHumanReview() {
    return getScenario().baseReviewRequired || ["policyConflict", "missingEvidence"].includes(getFailure());
  }

  function getReviewReason() {
    if (getFailure() === "policyConflict") {
      return "Two active policy sources produce different eligibility outcomes. Automation is blocked until a reviewer selects the authoritative policy version.";
    }
    if (getFailure() === "missingEvidence") {
      return "The defect or condition claim is missing required evidence. A reviewer must request evidence, decline, or explicitly accept the residual risk.";
    }
    return getScenario().reviewReason;
  }

  function getReviewNote() {
    if (getFailure() === "policyConflict") {
      return "Use the policy version approved for the customer region and record why the conflicting source was rejected.";
    }
    if (getFailure() === "missingEvidence") {
      return "Request clear images of the item condition and packaging before approving a policy exception.";
    }
    return getScenario().reviewNote;
  }

  function setWorkflowStatus(text, mode = "idle") {
    elements.workflowStatus.textContent = text;
    elements.statusDot.className = "status-dot";
    elements.eventPulse.classList.remove("running");

    if (mode !== "idle") elements.statusDot.classList.add(mode);
    if (mode === "running") elements.eventPulse.classList.add("running");
  }

  function updateControls() {
    const locked = state.started && !state.complete;
    const unavailable = state.busy || state.awaitingReview;

    elements.scenarioButtons.forEach((button) => {
      button.disabled = locked;
    });
    if (elements.failureMode) elements.failureMode.disabled = locked;
    elements.runButton.disabled = unavailable;
    elements.stepButton.disabled = unavailable;

    if (state.complete) {
      elements.runButton.disabled = false;
      elements.stepButton.disabled = false;
      elements.runButton.lastChild.textContent = " Run again";
    } else if (state.started) {
      elements.runButton.lastChild.textContent = " Continue run";
    } else {
      elements.runButton.lastChild.textContent = " Run workflow";
    }
  }

  function setScenario(key) {
    if (!scenarios[key] || (state.started && !state.complete)) return;
    currentScenarioKey = key;
    elements.scenarioButtons.forEach((button) => {
      const active = button.dataset.scenario === key;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (elements.failureMode) elements.failureMode.value = "none";
    resetWorkflow({ preserveScenario: true });
  }

  function updateScenarioFields() {
    const scenario = getScenario();
    const { fields } = elements;

    fields.customerAvatar.textContent = scenario.customer.initials;
    fields.customerName.textContent = scenario.customer.name;
    fields.customerTier.textContent = scenario.customer.tier;
    fields.customerQuery.textContent = scenario.query;
    fields.orderId.textContent = scenario.orderId;
    fields.itemName.textContent = scenario.itemName;
    fields.itemDetail.textContent = scenario.itemDetail;
    fields.requestedOutcome.textContent = scenario.requestedOutcome;
    fields.itemCondition.textContent = scenario.itemCondition;
    fields.evidenceState.textContent = scenario.evidenceState;
    fields.decisionClass.textContent = scenario.decisionClass;
    fields.requestNote.textContent = scenario.requestNote;
    elements.humanDecisionReason.textContent = getReviewReason();
    elements.reviewNote.value = getReviewNote();
  }

  function makeRunId() {
    return `RET-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function makeAuditId() {
    return `AUD-${new Date().getUTCFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
  }

  function startRun() {
    if (state.started && !state.complete) return;
    if (state.complete) resetWorkflow({ preserveScenario: true, preserveFailure: true });

    state.started = true;
    state.complete = false;
    state.runId = makeRunId();
    state.auditId = makeAuditId();
    elements.runId.textContent = state.runId;
    clearEventLog();
    addEvent("audit", `Run ${state.runId} created with synthetic customer-scoped context.`);
    addEvent("policy", `Decision class set to “${getScenario().decisionClass}”.`);
    setWorkflowStatus("Workflow initialised", "running");
    updateControls();
  }

  function resetWorkflow(options = {}) {
    const failure = options.preserveFailure ? getFailure() : "none";
    generation += 1;
    state = createState();
    if (options.preserveFailure && elements.failureMode) elements.failureMode.value = failure;

    Object.entries(nodeElements).forEach(([id, node]) => {
      node.classList.remove("active", "complete", "warning", "error", "review", "skipped", "selected");
      const label = node.querySelector(".node-copy em");
      if (label) label.textContent = id === "intake" ? "Ready" : "Waiting";
    });

    Object.values(edgeElements).forEach((edge) => {
      edge.classList.remove("active", "complete", "warning", "skipped");
    });

    getScenario().skipNodes.forEach((id) => markNode(id, "skipped", "Not required"));
    if (!requiresHumanReview()) {
      const reviewLabel = nodeElements.review?.querySelector(".node-copy em");
      if (reviewLabel) reviewLabel.textContent = "Conditional";
    }

    elements.humanDecision.hidden = true;
    elements.resultPlaceholder.hidden = false;
    elements.resultContent.hidden = true;
    elements.runId.textContent = "—";
    clearEventLog(true);
    updateScenarioFields();
    updateMetrics();
    setWorkflowStatus("Ready to run", "idle");
    selectNode("intake");
    updateControls();
    fitWorkflowCanvas();
  }

  function clearEventLog(showPlaceholder = false) {
    elements.eventLog.innerHTML = "";
    if (showPlaceholder) {
      const item = document.createElement("li");
      item.className = "event-empty";
      item.textContent = "Run the workflow to inspect tool calls, policy decisions, evaluation results, retries, and audit events.";
      elements.eventLog.append(item);
    }
  }

  function addEvent(kind, message) {
    const empty = elements.eventLog.querySelector(".event-empty");
    if (empty) empty.remove();

    const item = document.createElement("li");
    const time = document.createElement("time");
    const badge = document.createElement("span");
    const copy = document.createElement("span");

    time.textContent = `+${state.metrics.elapsed.toFixed(1)}s`;
    badge.className = `event-kind ${kind}`;
    badge.textContent = kind;
    copy.textContent = message;

    item.append(time, badge, copy);
    elements.eventLog.append(item);
    elements.eventLog.scrollTop = elements.eventLog.scrollHeight;
  }

  function updateMetrics() {
    elements.metrics.elapsed.textContent = `${state.metrics.elapsed.toFixed(1)}s`;
    elements.metrics.model.textContent = String(state.metrics.model);
    elements.metrics.tool.textContent = String(state.metrics.tool);
    elements.metrics.policy.textContent = String(state.metrics.policy);
    elements.metrics.evidence.textContent = `${Math.round(state.metrics.evidence)}%`;
    elements.metrics.cost.textContent = `$${state.metrics.cost.toFixed(3)}`;
    elements.metrics.confidence.textContent = state.metrics.confidence == null ? "—" : `${Math.round(state.metrics.confidence)}%`;
  }

  function applyMetrics(delta) {
    if (delta.elapsed) state.metrics.elapsed += delta.elapsed;
    if (delta.model) state.metrics.model += delta.model;
    if (delta.tool) state.metrics.tool += delta.tool;
    if (delta.policy) state.metrics.policy += delta.policy;
    if (delta.cost) state.metrics.cost += delta.cost;
    if (delta.evidence != null) state.metrics.evidence = delta.evidence;
    if (delta.confidence != null) state.metrics.confidence = delta.confidence;
    updateMetrics();
  }

  function markNode(id, status, label) {
    const node = nodeElements[id];
    if (!node) return;
    node.classList.remove("active", "complete", "warning", "error", "review", "skipped");
    if (status && status !== "ready") node.classList.add(status);
    const statusLabel = node.querySelector(".node-copy em");
    if (statusLabel && label) statusLabel.textContent = label;
    if (selectedNodeId === id) refreshInspectorState();
  }

  function markEdge(id, status) {
    const edge = edgeElements[id];
    if (!edge) return;
    edge.classList.remove("active", "complete", "warning", "skipped");
    if (status) edge.classList.add(status);
  }

  function getNodeStatusLabel(id) {
    const node = nodeElements[id];
    if (!node) return "Selected";
    if (node.classList.contains("review")) return "Human review";
    if (node.classList.contains("active")) return "Running";
    if (node.classList.contains("warning")) return "Attention";
    if (node.classList.contains("error")) return "Failed";
    if (node.classList.contains("complete")) return "Complete";
    if (node.classList.contains("skipped")) return "Not required";
    return "Ready";
  }

  function selectNode(id) {
    const definition = nodeDefinitions[id];
    const node = nodeElements[id];
    if (!definition || !node) return;

    selectedNodeId = id;
    Object.values(nodeElements).forEach((element) => element.classList.remove("selected"));
    node.classList.add("selected");

    elements.inspectorIcon.innerHTML = node.querySelector(".node-icon")?.innerHTML || "";
    elements.inspectorType.textContent = definition.type;
    elements.inspectorName.textContent = definition.name;
    elements.inspectorDescription.textContent = definition.description;
    elements.inspectorInputs.innerHTML = "";
    definition.inputs.forEach((input) => {
      const tag = document.createElement("em");
      tag.textContent = input;
      elements.inspectorInputs.append(tag);
    });
    elements.inspectorOutput.textContent = state.runtimeOutputs[id] || getScenario().nodeOutputs[id];
    elements.inspectorControl.textContent = definition.control;
    refreshInspectorState();
  }

  function refreshInspectorState() {
    elements.inspectorState.textContent = getNodeStatusLabel(selectedNodeId);
  }

  function sleep(ms, token) {
    const delay = prefersReducedMotion ? Math.min(40, ms) : ms;
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(token === state.token), delay);
    });
  }

  function getActiveNodes(stage) {
    const skipped = new Set(getScenario().skipNodes);
    return stage.nodes.filter((id) => !skipped.has(id));
  }

  function getActiveEdges(stage) {
    const skipped = new Set(getScenario().skipNodes);
    return stage.edges.filter((edgeId) => {
      if (edgeId.includes("condition") && skipped.has("condition")) return false;
      return true;
    });
  }

  function updateNodeRuntimeOutput(id, output) {
    state.runtimeOutputs[id] = output;
    if (selectedNodeId === id) elements.inspectorOutput.textContent = output;
  }

  async function executeStage(stage) {
    const token = state.token;
    state.busy = true;
    updateControls();

    if (stage.id === "review") {
      state.busy = false;
      updateControls();
      return handleReviewStage();
    }

    const activeNodes = getActiveNodes(stage);
    const activeEdges = getActiveEdges(stage);

    activeEdges.forEach((id) => markEdge(id, "active"));
    activeNodes.forEach((id) => markNode(id, "active", "Running"));
    if (activeNodes[0]) selectNode(activeNodes[0]);
    setWorkflowStatus(stageStatus(stage.id), "running");

    const successful = await runStageEvents(stage.id, token);
    if (!successful || token !== state.token) return false;

    completeStageVisuals(stage.id, activeNodes, activeEdges);
    applyStageMetrics(stage.id);
    state.busy = false;
    updateControls();
    return true;
  }

  function stageStatus(stageId) {
    const labels = {
      intake: "Validating request and identity",
      planner: "Planning bounded workflow",
      specialists: "Retrieving and analysing evidence",
      synthesis: "Synthesising decision",
      verification: "Running independent verification",
      execute: "Executing approved resolution",
      response: "Preparing response and audit record"
    };
    return labels[stageId] || "Workflow running";
  }

  async function runStageEvents(stageId, token) {
    const scenario = getScenario();
    const failure = getFailure();

    const pause = async (ms) => {
      const ok = await sleep(ms, token);
      return ok && token === state.token;
    };

    if (stageId === "intake") {
      addEvent("tool", `Identity verified for ${scenario.customer.name}; order scope restricted to the authenticated account.`);
      if (!(await pause(170))) return false;
      addEvent("policy", `Return intent classified and routed to the ${scenario.decisionClass.toLowerCase()} workflow.`);
      if (!(await pause(210))) return false;
      addEvent("audit", "Input, attachments, consent state, and decision class written to the run trace.");
      return pause(180);
    }

    if (stageId === "planner") {
      addEvent("model", "Planner produced a schema-valid task graph with bounded tools and required evidence fields.");
      if (!(await pause(260))) return false;
      const taskCount = scenario.skipNodes.includes("condition") ? 4 : 5;
      addEvent("audit", `${taskCount} specialist tasks authorised; payment writes remain disabled until verification.`);
      return pause(300);
    }

    if (stageId === "specialists") {
      addEvent("tool", `${scenario.orderId.replace("Order ", "OMS.getOrder(")}) returned order, delivery, payment, and return-history evidence.`);
      if (!(await pause(190))) return false;

      if (failure === "policyConflict") {
        addEvent("warning", "Policy service found two active regional sources with incompatible eligibility outcomes.");
        updateNodeRuntimeOutput("policy", "Conflicting policy versions detected. The autonomous decision path is blocked until an authoritative source is selected.");
      } else {
        addEvent("policy", policyEventForScenario(currentScenarioKey));
      }
      if (!(await pause(210))) return false;

      if (!scenario.skipNodes.includes("condition")) {
        if (failure === "missingEvidence") {
          addEvent("warning", "Condition analysis could not run because required item imagery is missing or unreadable.");
          updateNodeRuntimeOutput("condition", "Required condition evidence is missing. No defect or wear conclusion can be supported.");
        } else {
          addEvent("model", conditionEventForScenario(currentScenarioKey));
        }
        if (!(await pause(210))) return false;
      }

      addEvent(currentScenarioKey === "highRisk" ? "warning" : "tool", riskEventForScenario(currentScenarioKey));
      if (!(await pause(210))) return false;
      addEvent("tool", logisticsEventForScenario(currentScenarioKey));
      return pause(270);
    }

    if (stageId === "synthesis") {
      addEvent("model", synthesisEventForScenario(currentScenarioKey));
      if (!(await pause(300))) return false;
      addEvent("audit", "Recommendation linked to source objects for order, policy, evidence, risk, and execution route.");
      return pause(300);
    }

    if (stageId === "verification") {
      const coverage = failure === "missingEvidence" ? 68 : scenario.evidenceCoverage;
      addEvent("policy", `${coverage}% evidence coverage; all available material claims checked for source support.`);
      if (!(await pause(210))) return false;

      if (failure === "policyConflict") {
        addEvent("warning", "Release blocked: policy contradiction requires human source selection.");
      } else if (failure === "missingEvidence") {
        addEvent("warning", "Release blocked: required condition evidence is absent and confidence is below threshold.");
      } else if (requiresHumanReview()) {
        addEvent("warning", "Mandatory human-review threshold triggered before any consequential action.");
      } else {
        addEvent("policy", "Grounding, privacy, policy, confidence, and exactly-once execution checks passed.");
      }
      if (!(await pause(230))) return false;
      addEvent("audit", "Customer-facing explanation checked to exclude internal risk features and unsupported promises.");
      return pause(260);
    }

    if (stageId === "execute") {
      if (failure === "refundTimeout" && state.outcome !== "declined" && state.outcome !== "evidence") {
        addEvent("action", "Return label created with idempotency key; refund staging request sent to payment service.");
        if (!(await pause(260))) return false;
        markNode("execute", "error", "Timeout");
        addEvent("error", "Payment service timed out before returning an execution receipt. No success is assumed.");
        setWorkflowStatus("Recovering from downstream timeout", "error");
        if (!(await pause(300))) return false;
        markNode("execute", "active", "Retrying safely");
        addEvent("tool", "Idempotent status check confirmed no duplicate refund; request placed on the controlled fallback queue.");
        if (!(await pause(260))) return false;
        updateNodeRuntimeOutput("execute", "The return action succeeded, but refund execution timed out. An idempotent fallback queue owns the pending financial action.");
        return true;
      }

      addEvent("action", executionEventForOutcome());
      if (!(await pause(300))) return false;
      addEvent("tool", executionReceiptEvent());
      if (!(await pause(260))) return false;
      addEvent("audit", "Execution receipts linked to the decision and idempotency record.");
      return pause(220);
    }

    if (stageId === "response") {
      addEvent("model", responseEventForOutcome());
      if (!(await pause(260))) return false;
      addEvent("policy", "Response passed action-verification and sensitive-risk disclosure checks.");
      if (!(await pause(180))) return false;
      addEvent("audit", `Audit record ${state.auditId} sealed with evidence, approval, execution, and customer output lineage.`);
      return pause(180);
    }

    return pause(100);
  }

  function policyEventForScenario(key) {
    if (key === "exchange") return "Policy v6.1 confirms an in-window, unworn, tagged size exchange is eligible for automation.";
    if (key === "highRisk") return "Policy v3.8 blocks alternate-payment refunds and requires inspection for high-value tagless returns.";
    return "Policy v4.2 identifies a 90-day manufacturing-defect exception, subject to evidence and human approval.";
  }

  function conditionEventForScenario(key) {
    if (key === "highRisk") return "Condition component reports insufficient remote evidence and preserves uncertainty for human review.";
    return "Vision analysis found a 94% match to seam-construction failure; image hashes and regions retained as evidence.";
  }

  function riskEventForScenario(key) {
    if (key === "highRisk") return "Risk service returned 82/100 due to value, return concentration, and requested payment-destination change.";
    if (key === "exchange") return "Risk service returned 7/100; no linked-account, payment, or return-frequency anomalies.";
    return "Risk service returned 18/100; account history is consistent with normal customer behaviour.";
  }

  function logisticsEventForScenario(key) {
    if (key === "exchange") return "Inventory service reserved size large and generated an exchange route after first carrier scan.";
    if (key === "highRisk") return "Logistics service created a reversible warehouse-inspection route with all financial actions blocked.";
    return "Carrier and finance services support a QR return with refund release after the first tracked scan.";
  }

  function synthesisEventForScenario(key) {
    if (key === "exchange") return "Synthesis recommends automated exchange: policy eligible, inventory reserved, risk low, execution reversible.";
    if (key === "highRisk") return "Synthesis recommends a tracked inspection return while blocking refund and alternate-payment changes.";
    return "Synthesis recommends a defect-policy exception, human approval, and refund release after first carrier scan.";
  }

  function executionEventForOutcome() {
    if (state.outcome === "evidence") return "Evidence-request case created; secure upload link generated; no return or financial action executed.";
    if (state.outcome === "declined") return "Return request closed with reviewer rationale; no label, reservation, or financial action created.";
    if (currentScenarioKey === "exchange") return "Replacement inventory reserved and prepaid exchange return created with exactly-once transaction key.";
    if (currentScenarioKey === "highRisk") return "Tracked inspection return created; refund and payment-destination actions remain hard-blocked.";
    return "Prepaid return created and refund staged for release after the first carrier scan.";
  }

  function executionReceiptEvent() {
    if (state.outcome === "evidence") return "Case service returned an evidence-request receipt and seven-day response deadline.";
    if (state.outcome === "declined") return "Case service returned a closure receipt and appeal route.";
    if (currentScenarioKey === "exchange") return "Fulfilment service returned label and reservation receipts; duplicate exchange protection enabled.";
    if (currentScenarioKey === "highRisk") return "Warehouse route receipt returned; finance block confirmed active.";
    return "Carrier label and staged-refund receipts returned successfully.";
  }

  function responseEventForOutcome() {
    if (state.outcome === "evidence") return "Customer response explains the required evidence, secure upload path, and why no decision has yet been made.";
    if (state.outcome === "declined") return "Customer response explains the applicable policy and review path without exposing internal risk signals.";
    return "Customer-safe resolution drafted from verified action receipts and approved decision rationale.";
  }

  function completeStageVisuals(stageId, activeNodes, activeEdges) {
    activeEdges.forEach((id) => markEdge(id, "complete"));

    if (stageId === "specialists") {
      activeNodes.forEach((id) => {
        if (id === "policy" && (currentScenarioKey === "defective" || getFailure() === "policyConflict")) {
          markNode(id, "warning", getFailure() === "policyConflict" ? "Conflict found" : "Exception route");
        } else if (id === "condition" && getFailure() === "missingEvidence") {
          markNode(id, "warning", "Evidence missing");
        } else if (id === "condition" && currentScenarioKey === "highRisk") {
          markNode(id, "warning", "Unverified");
        } else if (id === "risk" && currentScenarioKey === "highRisk") {
          markNode(id, "warning", "Risk 82/100");
        } else {
          const labels = {
            order: "Order verified",
            policy: "Policy matched",
            condition: "Defect likely 94%",
            risk: currentScenarioKey === "exchange" ? "Risk 7/100" : "Risk 18/100",
            logistics: "Route ready"
          };
          markNode(id, "complete", labels[id] || "Complete");
        }
      });
      return;
    }

    if (stageId === "verification") {
      if (requiresHumanReview()) {
        markNode("verification", "warning", "Review required");
      } else {
        markNode("verification", "complete", "All checks passed");
      }
      return;
    }

    if (stageId === "execute" && getFailure() === "refundTimeout" && state.outcome !== "declined" && state.outcome !== "evidence") {
      markNode("execute", "warning", "Fallback queued");
      return;
    }

    const labels = {
      intake: "Validated",
      planner: "Plan created",
      synthesis: "Decision ready",
      execute: state.outcome === "declined" ? "Case closed" : state.outcome === "evidence" ? "Evidence requested" : "Action complete",
      response: "Released + audited"
    };
    activeNodes.forEach((id) => markNode(id, "complete", labels[id] || "Complete"));
  }

  function applyStageMetrics(stageId) {
    const failure = getFailure();
    const scenario = getScenario();
    const metricsByStage = {
      intake: { elapsed: 0.6, tool: 1, policy: 1, evidence: 12 },
      planner: { elapsed: 0.7, model: 1, cost: 0.006, evidence: 18 },
      specialists: {
        elapsed: 1.5,
        model: scenario.skipNodes.includes("condition") ? 0 : 1,
        tool: 5,
        policy: 5,
        cost: scenario.skipNodes.includes("condition") ? 0.004 : 0.011,
        evidence: failure === "missingEvidence" ? 58 : currentScenarioKey === "highRisk" ? 84 : 78
      },
      synthesis: { elapsed: 0.8, model: 1, cost: 0.008, evidence: failure === "missingEvidence" ? 64 : 92 },
      verification: {
        elapsed: 0.9,
        model: 1,
        policy: 6,
        cost: 0.005,
        evidence: failure === "missingEvidence" ? 68 : scenario.evidenceCoverage,
        confidence: failure === "missingEvidence" ? 66 : failure === "policyConflict" ? 72 : scenario.confidence
      },
      execute: { elapsed: failure === "refundTimeout" ? 1.8 : 1.0, tool: failure === "refundTimeout" ? 4 : 3, policy: 1 },
      response: { elapsed: 0.7, model: 1, policy: 2, cost: 0.003 }
    };
    applyMetrics(metricsByStage[stageId] || {});
  }

  function handleReviewStage() {
    if (!requiresHumanReview()) {
      markNode("review", "skipped", "Not required");
      markEdge("verification-review", "skipped");
      addEvent("policy", "Human review bypassed because the case is within the approved autonomous policy boundary.");
      return true;
    }

    state.awaitingReview = true;
    state.resumeAuto = state.resumeAuto || false;
    markEdge("verification-review", "active");
    markNode("review", "review", "Awaiting decision");
    selectNode("review");
    elements.humanDecisionReason.textContent = getReviewReason();
    elements.reviewNote.value = getReviewNote();
    elements.humanDecision.hidden = false;
    setWorkflowStatus("Awaiting accountable human review", "review");
    addEvent("warning", "Workflow paused before execution. An accountable reviewer must record a decision and rationale.");
    updateControls();
    return "review";
  }

  function getExecutionIncomingEdge() {
    return requiresHumanReview() ? "review-execute" : "verification-execute";
  }

  async function runRemaining() {
    startRun();
    if (state.awaitingReview || state.busy) return;

    state.resumeAuto = true;
    while (state.stageIndex < stages.length && !state.awaitingReview && !state.complete) {
      const stage = stages[state.stageIndex];
      if (stage.id === "execute") {
        markEdge(getExecutionIncomingEdge(), "active");
      }

      const result = await executeStage(stage);
      if (!result || result === "review" || state.token == null) return;

      if (stage.id === "execute") markEdge(getExecutionIncomingEdge(), "complete");
      state.stageIndex += 1;
    }

    if (state.stageIndex >= stages.length && !state.awaitingReview) finishWorkflow();
  }

  async function stepWorkflow() {
    startRun();
    if (state.awaitingReview || state.busy || state.complete) return;

    state.resumeAuto = false;
    const stage = stages[state.stageIndex];
    if (!stage) {
      finishWorkflow();
      return;
    }

    if (stage.id === "execute") markEdge(getExecutionIncomingEdge(), "active");
    const result = await executeStage(stage);
    if (!result || result === "review") return;

    if (stage.id === "execute") markEdge(getExecutionIncomingEdge(), "complete");
    state.stageIndex += 1;
    if (state.stageIndex >= stages.length) finishWorkflow();
    else setWorkflowStatus("Paused between stages", "idle");
  }

  function resolveHumanDecision(outcome) {
    if (!state.awaitingReview) return;

    state.outcome = outcome;
    state.awaitingReview = false;
    elements.humanDecision.hidden = true;
    markEdge("verification-review", "complete");

    const reviewerNote = elements.reviewNote.value.trim() || "No reviewer note supplied.";
    if (outcome === "approved") {
      markNode("review", "complete", "Approved");
      addEvent("audit", `Reviewer approved the controlled action. Rationale: ${reviewerNote}`);
    } else if (outcome === "evidence") {
      markNode("review", "warning", "Evidence requested");
      addEvent("audit", `Reviewer deferred the decision and requested evidence. Rationale: ${reviewerNote}`);
      updateNodeRuntimeOutput("review", "The reviewer deferred the decision and requested additional customer evidence before any consequential action.");
    } else {
      markNode("review", "warning", "Declined");
      addEvent("audit", `Reviewer declined the request. Rationale: ${reviewerNote}`);
      updateNodeRuntimeOutput("review", "The reviewer declined the request and recorded a customer-safe rationale and appeal path.");
    }

    applyMetrics({ elapsed: 0.8, policy: 1 });
    state.stageIndex += 1;
    updateControls();

    if (state.resumeAuto) runRemaining();
    else setWorkflowStatus("Human decision recorded", "complete");
  }

  function finishWorkflow() {
    state.complete = true;
    state.busy = false;
    state.resumeAuto = false;
    setWorkflowStatus("Workflow complete", "complete");
    showResult();
    updateControls();
  }

  function buildResult() {
    const scenario = getScenario();
    const failure = getFailure();

    if (state.outcome === "evidence") {
      return {
        badge: "Pending customer evidence",
        heading: "More evidence requested",
        summary: "No refund, exchange, or label has been issued. The customer has received a secure upload request so the return can be reassessed with the required evidence.",
        action: "Upload clear item-condition images within seven days",
        finance: "No financial action",
        owner: "Returns operations review queue",
        confidence: "Decision deferred · human reviewed",
        evidence: [scenario.orderId, "Reviewer rationale", "Evidence requirement policy", "Secure upload case"]
      };
    }

    if (state.outcome === "declined") {
      return {
        badge: "Declined with explanation",
        heading: "Return not approved",
        summary: "The request has been closed under the applicable policy and reviewer decision. No logistics or financial action was created, and an appeal path is included in the customer response.",
        action: "Review the decision or contact returns support",
        finance: "No financial action",
        owner: "Returns operations",
        confidence: "Human decision recorded",
        evidence: [scenario.orderId, "Applicable policy version", "Reviewer rationale", "Decision audit record"]
      };
    }

    if (failure === "refundTimeout" && currentScenarioKey !== "exchange") {
      return {
        ...scenario.result,
        badge: "Approved · execution pending",
        heading: "Return approved, refund queued",
        summary: "The return was created successfully, but the payment service did not return a refund receipt. An idempotent fallback queue now owns the pending financial action, so no duplicate refund can be created.",
        finance: "Refund pending in controlled fallback queue",
        confidence: `${scenario.confidence}% · action receipt partial`,
        evidence: [...scenario.result.evidence, "Payment timeout and retry trace"]
      };
    }

    return scenario.result;
  }

  function showResult() {
    const result = buildResult();
    elements.resultStatusBadge.textContent = result.badge;
    elements.resultAuditId.textContent = `Audit ${state.auditId}`;
    elements.resultHeading.textContent = result.heading;
    elements.resultSummary.textContent = result.summary;
    elements.resultAction.textContent = result.action;
    elements.resultFinance.textContent = result.finance;
    elements.resultOwner.textContent = result.owner;
    elements.resultConfidence.textContent = result.confidence;
    elements.resultEvidenceList.innerHTML = "";
    result.evidence.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      elements.resultEvidenceList.append(li);
    });
    elements.resultPlaceholder.hidden = true;
    elements.resultContent.hidden = false;
  }

  function fitWorkflowCanvas() {
    if (!elements.workflowScroll || !elements.workflowStage || !elements.workflowCanvas) return;
    const baseWidth = 1390;
    const baseHeight = 560;
    const available = Math.max(280, elements.workflowScroll.clientWidth - 10);
    const idealScale = available / baseWidth;
    const minScale = window.innerWidth <= 600 ? 0.82 : window.innerWidth <= 1040 ? 0.74 : 0.64;
    const scale = Math.min(1, Math.max(minScale, idealScale));

    elements.workflowCanvas.style.transform = `scale(${scale})`;
    elements.workflowStage.style.width = `${baseWidth * scale}px`;
    elements.workflowStage.style.height = `${baseHeight * scale}px`;
    elements.workflowScroll.style.minHeight = `${Math.max(390, baseHeight * scale)}px`;
    elements.workflowScroll.style.overflowX = baseWidth * scale > available + 2 ? "auto" : "hidden";
  }

  elements.scenarioButtons.forEach((button) => {
    button.addEventListener("click", () => setScenario(button.dataset.scenario));
  });

  elements.failureMode?.addEventListener("change", () => {
    if (state.started && !state.complete) return;
    resetWorkflow({ preserveScenario: true, preserveFailure: true });
  });

  Object.entries(nodeElements).forEach(([id, node]) => {
    node.addEventListener("click", () => selectNode(id));
  });

  elements.runButton?.addEventListener("click", runRemaining);
  elements.stepButton?.addEventListener("click", stepWorkflow);
  elements.resetButton?.addEventListener("click", () => resetWorkflow({ preserveScenario: true, preserveFailure: true }));
  elements.approveButton?.addEventListener("click", () => resolveHumanDecision("approved"));
  elements.evidenceButton?.addEventListener("click", () => resolveHumanDecision("evidence"));
  elements.declineButton?.addEventListener("click", () => resolveHumanDecision("declined"));
  elements.clearLogButton?.addEventListener("click", () => clearEventLog(true));

  window.addEventListener("resize", fitWorkflowCanvas);
  window.addEventListener("load", fitWorkflowCanvas);

  resetWorkflow({ preserveScenario: true });
})();
