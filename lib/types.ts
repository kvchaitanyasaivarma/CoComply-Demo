export type AgentState = "dormant" | "active" | "verified";

export interface Phase {
  id: number;
  title: string;
}

export interface Artifact {
  id: string;
  label: string;
  type: "Regulatory" | "Enterprise";
}

export interface AgentWorkforceWorker {
  id: string;
  name: string;
  iconName: string;
}

export interface TechnologyChipProps {
  id: string;
  category: string;
  name: string;
  iconName: string;
}
