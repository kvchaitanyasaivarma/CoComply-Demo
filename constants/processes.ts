export const BANK_PROCESSES = [
  {
    id: "kyc",
    label: "KYC Onboarding",
    steps: ["Identity Verification", "CDD Risk Rating", "Watchlist Screening", "Approval & Onboarding"],
    dataAssets: ["Customer Profiles", "Identity Documents", "Watchlist Data"],
    frequency: "Event-driven"
  },
  {
    id: "txn-mon",
    label: "Transaction Monitoring",
    steps: ["Transaction Ingestion", "Rule Engine Scoring", "Alert Generation", "Analyst Review", "SAR Filing"],
    dataAssets: ["Transaction Feed", "Alert Models", "Customer Risk Scores"],
    frequency: "Real-time"
  },
  {
    id: "model-val",
    label: "Model Validation",
    steps: ["Challenger Model Build", "Backtesting", "Independent Review", "MRC Approval", "Deployment"],
    dataAssets: ["Model Inventory", "Training Datasets", "Validation Reports"],
    frequency: "Annual / on change"
  },
  {
    id: "reg-report",
    label: "Regulatory Reporting",
    steps: ["Data Extraction", "Transformation & Validation", "Review & Sign-off", "Submission", "Evidence Archival"],
    dataAssets: ["Call Report Data", "HMDA LAR", "DFAST Scenarios"],
    frequency: "Quarterly / Annual"
  },
  {
    id: "data-cert",
    label: "Data Certification",
    steps: ["Asset Identification", "Agent Workforce Dispatch", "Multi-domain Verification", "Certification Issuance", "Registry Update"],
    dataAssets: ["All Critical Data Elements"],
    frequency: "Continuous / Triggered"
  },
  {
    id: "audit-ev",
    label: "Audit Evidence Collection",
    steps: ["Request Receipt", "Evidence Identification", "Artifact Collection", "Quality Check", "Packaging & Delivery"],
    dataAssets: ["Control Test Results", "Logs", "Attestations"],
    frequency: "On-demand / Annual"
  },
  {
    id: "sar-filing",
    label: "SAR Filing",
    steps: ["Alert Escalation", "Investigation", "Filing Decision", "FinCEN Submission", "Record Retention"],
    dataAssets: ["Alert Data", "Customer Profiles", "Transaction Records"],
    frequency: "Event-driven"
  },
  {
    id: "stress-test",
    label: "Stress Testing (DFAST)",
    steps: ["Scenario Design", "Data Pull", "Model Run", "Results Review", "Board & Fed Submission"],
    dataAssets: ["Portfolio Data", "Macro Scenarios", "Model Outputs"],
    frequency: "Annual"
  }
];
