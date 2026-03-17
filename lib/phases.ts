import { Artifact, AgentWorkforceWorker, TechnologyChipProps } from "./types";

export const ARTIFACTS: Artifact[] = [
  { id: "reg-1", label: "SEC 17a-4", type: "Regulatory" },
  { id: "reg-2", label: "FINRA Rule 3110", type: "Regulatory" },
  { id: "reg-3", label: "EU AI Act (High Risk)", type: "Regulatory" },
  { id: "reg-4", label: "SR 11-7 Model Risk", type: "Regulatory" },
  { id: "ent-1", label: "Algorithmic Trading Policy", type: "Enterprise" },
  { id: "ent-2", label: "LLM Acceptable Use", type: "Enterprise" },
  { id: "ent-3", label: "Data Provenance Standard", type: "Enterprise" },
  { id: "ent-4", label: "Surveillance Controls", type: "Enterprise" },
];

export const AGENTS: AgentWorkforceWorker[] = [
  { id: "agent-1", name: "Regulatory Monitor", iconName: "Radar" },
  { id: "agent-2", name: "Policy Mapper", iconName: "Map" },
  { id: "agent-3", name: "Control Validator", iconName: "ShieldCheck" },
  { id: "agent-4", name: "Data Quality Analyst", iconName: "BarChart2" },
  { id: "agent-5", name: "Lineage Verifier", iconName: "GitBranch" },
  { id: "agent-6", name: "Evidence Auditor", iconName: "Search" },
  { id: "agent-7", name: "Certification Authority", iconName: "Award" },
];

export const TECHNOLOGIES: TechnologyChipProps[] = [
  { id: "tech-1", category: "Trading Systems", name: "Charles River, Aladdin", iconName: "Activity" },
  { id: "tech-2", category: "AI Infrastructure", name: "Azure OpenAI, AWS Bedrock", iconName: "Cpu" },
  { id: "tech-3", category: "Data Platforms", name: "Databricks, Snowflake", iconName: "Database" },
  { id: "tech-4", category: "Governance Tools", name: "Collibra, Unity Catalog", iconName: "Shield" },
  { id: "tech-5", category: "Analytics", name: "Power BI, Tableau", iconName: "LineChart" },
];

export const PHASES = [
  { id: 0, title: "Initial State" },
  { id: 1, title: "Phase 1: Regulatory Intelligence" },
  { id: 2, title: "Phase 2: Policy & Control Intelligence" },
  { id: 3, title: "Phase 3: AI Governance Workforce" },
  { id: 4, title: "Phase 4: Technology Environment" },
  { id: 5, title: "Phase 5: Asset Graph" },
  { id: 6, title: "Phase 6: Certification Execution" },
  { id: 7, title: "Phase 7: Certification Badge" },
];
