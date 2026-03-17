export const AGENTS = [
  {
    id: "reg-monitor",
    label: "Regulatory Monitor",
    shortLabel: "Reg Monitor",
    icon: "radar",
    color: "--blue",
    orbitPosition: "top-left",
    description: "Continuously monitors regulatory frameworks for updates, new guidance, and obligation changes across all 5 regulators",
    inputs: [
      "OCC Bulletins & Interpretive Letters",
      "FDIC Financial Institution Letters",
      "Federal Register (daily feed)",
      "FinCEN Advisories & Rulings",
      "CFPB Supervisory Highlights",
      "Basel Committee Publications"
    ],
    process: "NLP extraction of regulatory text → obligation tagging → delta comparison against current obligation registry → impact assessment on mapped controls",
    outputs: [
      "Regulatory obligation delta feed",
      "Impacted policy list",
      "Alert: 3 new BSA guidance items detected"
    ],
    confidence: 99,
    runTime: "1.1s"
  },
  {
    id: "policy-mapper",
    label: "Policy Mapper",
    shortLabel: "Policy Mapper",
    icon: "git-merge",
    color: "--teal",
    orbitPosition: "top-center",
    description: "Maps 47 internal policies to 214 regulatory obligations, identifying gaps and misalignments",
    inputs: [
      "Policy Library (47 policies, 6 domains)",
      "Regulatory obligation feed from Reg Monitor",
      "Policy version history",
      "Control Standards library",
      "Last mapping audit results"
    ],
    process: "Semantic similarity matching of policy text to regulatory text → coverage scoring → gap identification → policy-to-obligation matrix generation",
    outputs: [
      "Policy-to-regulation alignment matrix (47 × 214)",
      "Coverage score: 96.2%",
      "Gaps identified: 8 (flagged for remediation)",
      "AML Policy → BSA 31 CFR 1020: 98% aligned"
    ],
    confidence: 96,
    runTime: "1.4s"
  },
  {
    id: "compliance-tracker",
    label: "Compliance Tracker",
    shortLabel: "Compliance",
    icon: "activity",
    color: "--teal",
    orbitPosition: "top-right",
    description: "Tracks the bank's compliance posture across all regulatory obligations in real time",
    inputs: [
      "Policy-to-regulation matrix",
      "Open regulatory findings",
      "Enforcement action history",
      "Examination schedules",
      "MRA / MRIA register"
    ],
    process: "Obligation status tracking → finding aging analysis → posture scoring per regulatory framework → trend analysis vs prior exam cycle",
    outputs: [
      "Compliance posture score: 91.4%",
      "Open MRAs: 2 (aging tracked)",
      "Next OCC exam: 47 days",
      "BSA posture: Strong"
    ],
    confidence: 94,
    runTime: "0.9s"
  },
  {
    id: "control-validator",
    label: "Control Validator",
    shortLabel: "Ctrl Validator",
    icon: "check-square",
    color: "--teal",
    orbitPosition: "right-top",
    description: "Tests and validates the operating effectiveness of 62 internal controls across all 6 control domains",
    inputs: [
      "Control Standards library (62 controls)",
      "Control test results (last 90 days)",
      "Audit log data",
      "Risk Appetite Framework",
      "Control owner attestations",
      "Issue management register"
    ],
    process: "Control design adequacy assessment → operating effectiveness test → exception rate calculation → severity classification (effective / needs improvement / failed)",
    outputs: [
      "Control effectiveness: 58/62 effective (93.5%)",
      "Design gaps: 1 (DQC-09)",
      "Operating exceptions: 3 (minor)",
      "AML-01 through AML-10: All effective"
    ],
    confidence: 93,
    runTime: "1.8s"
  },
  {
    id: "risk-assessor",
    label: "Risk Assessor",
    shortLabel: "Risk Assessor",
    icon: "gauge",
    color: "--rose",
    orbitPosition: "right-bottom",
    description: "Assesses inherent and residual risk levels for each certifiable asset and maps to risk appetite",
    inputs: [
      "Risk Appetite Framework (18 thresholds)",
      "Asset classification (critical / high / medium)",
      "Historical loss events",
      "Control effectiveness scores",
      "Concentration data",
      "Third-party dependencies"
    ],
    process: "Inherent risk scoring (impact × likelihood) → residual risk = inherent risk adjusted for control effectiveness → comparison against risk appetite thresholds → risk-adjusted certification weight",
    outputs: [
      "AML Dataset inherent risk: HIGH",
      "Residual risk: MODERATE (controls effective)",
      "Within risk appetite: YES",
      "Risk-adjusted confidence weight: 0.94"
    ],
    confidence: 97,
    runTime: "1.2s"
  },
  {
    id: "dq-analyst",
    label: "Data Quality Analyst",
    shortLabel: "DQ Analyst",
    icon: "bar-chart-2",
    color: "--green",
    orbitPosition: "bottom-right",
    description: "Profiles data assets across 6 quality dimensions: completeness, accuracy, timeliness, consistency, validity, and uniqueness",
    inputs: [
      "AML Transaction Monitoring Dataset",
      "Transaction Feed (Fiserv · 2.4M events/day)",
      "Customer Profiles (890K records)",
      "Alert Models output data",
      "Watchlist Data (FinCEN/OFAC)",
      "Data Quality Rules library (DQC-01 to DQC-11)",
      "SLA Threshold definitions"
    ],
    process: "Statistical profiling of each field → null rate, format validity, cross-field consistency, referential integrity checks, timeliness vs SLA, duplicate detection → dimension scoring → composite DQ score",
    outputs: [
      "Completeness: 98.4% (threshold: 95%) ✓",
      "Accuracy: 99.1% (threshold: 97%) ✓",
      "Timeliness: 97.8% (SLA: 15min lag) ✓",
      "Consistency: 96.2% ✓",
      "Validity: 98.9% ✓",
      "Uniqueness: 99.7% ✓",
      "Composite DQ Score: 98.4%"
    ],
    confidence: 98,
    runTime: "2.1s"
  },
  {
    id: "lineage-verifier",
    label: "Lineage Verifier",
    shortLabel: "Lineage",
    icon: "git-branch",
    color: "--purple",
    orbitPosition: "bottom-center",
    description: "Traces complete end-to-end data lineage from source systems through transformations to decision-making assets",
    inputs: [
      "Source system metadata (Fiserv, CRM, MLflow, FinCEN)",
      "ETL pipeline execution logs",
      "Databricks lineage catalog",
      "Snowflake object dependency graph",
      "dbt model DAG",
      "Transformation rule registry"
    ],
    process: "Graph traversal of data lineage from raw source → landing zone → transformation layer → feature store → model input → model output → downstream report / dashboard / decision",
    outputs: [
      "Full lineage: Fiserv → S3 Raw → Databricks Bronze → Silver → Gold → AML Dataset",
      "Transformation count: 7 hops",
      "All transformations documented: YES",
      "Undocumented transformations: 0",
      "Critical breakpoints: None"
    ],
    confidence: 97,
    runTime: "1.7s"
  },
  {
    id: "schema-guardian",
    label: "Schema Guardian",
    shortLabel: "Schema",
    icon: "layers",
    color: "--teal",
    orbitPosition: "bottom-left",
    description: "Validates schema consistency, version compliance, and structural integrity across the asset pipeline",
    inputs: [
      "Dataset schema registry",
      "Schema version history",
      "Upstream source schemas (Fiserv, CRM)",
      "dbt schema.yml definitions",
      "Databricks Unity Catalog metadata",
      "Snowflake information_schema"
    ],
    process: "Schema diff between source and target → breaking change detection → field-level classification (PII, CDE, regulated) → schema drift alerting → alignment to Data Classification Policy",
    outputs: [
      "Schema versions aligned: YES",
      "Breaking changes detected: 0",
      "PII fields identified & classified: 12",
      "CDEs correctly tagged: 8/8",
      "Schema drift since last cert: None"
    ],
    confidence: 99,
    runTime: "0.8s"
  },
  {
    id: "evidence-auditor",
    label: "Evidence Auditor",
    shortLabel: "Evidence",
    icon: "file-check",
    color: "--amber",
    orbitPosition: "left-bottom",
    description: "Collects, validates, and packages audit evidence for every control linked to the certified asset",
    inputs: [
      "Control test result artifacts",
      "System-generated audit logs (immutable)",
      "Policy acknowledgement records",
      "Training completion records",
      "Access review results (quarterly)",
      "Penetration test reports",
      "Vendor attestations (SOC 2 reports)",
      "Internal audit workpapers"
    ],
    process: "Evidence request per control → artifact retrieval → completeness check (is evidence sufficient?) → authenticity check (tamper detection) → relevance check (is it current? within validity window?) → packaging into evidence bundle",
    outputs: [
      "Evidence artifacts collected: 31",
      "Artifacts verified: 31/31",
      "Artifacts rejected: 0",
      "Evidence coverage: 62/62 controls evidenced",
      "Oldest artifact age: 47 days (within 90-day window) ✓",
      "Evidence bundle ID: EVB-2026-AML-00471"
    ],
    confidence: 100,
    runTime: "2.4s"
  },
  {
    id: "cert-authority",
    label: "Certification Authority",
    shortLabel: "Cert Authority",
    icon: "award",
    color: "--gold",
    orbitPosition: "left-top",
    description: "Final adjudicator. Synthesizes all agent outputs and issues the CoComply Certification decision",
    inputs: [
      "Regulatory Monitor output",
      "Policy Mapper output",
      "Compliance Tracker output",
      "Control Validator output",
      "Risk Assessor output",
      "Data Quality Analyst output",
      "Lineage Verifier output",
      "Schema Guardian output",
      "Evidence Auditor output",
      "Certification Policy (confidence threshold: ≥90%)",
      "Prior certification history"
    ],
    process: "Weighted scoring across 9 agent outputs → dimension weights: Regulatory 20%, Policy 15%, Controls 20%, Data Quality 15%, Lineage 10%, Schema 5%, Evidence 15% → composite confidence score → threshold check → certification decision → digital certificate issuance with unique ID",
    outputs: [
      "Composite Confidence Score: 96%",
      "All thresholds met: YES",
      "Certification Decision: APPROVED",
      "Certificate ID: CC-2026-AML-00471",
      "Validity Period: 90 days",
      "Next Review: June 17, 2026"
    ],
    confidence: 96,
    runTime: "0.6s"
  }
];
