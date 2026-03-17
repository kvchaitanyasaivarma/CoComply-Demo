export const TECH_STACK = [
  // Core Banking
  { id: "fiserv", label: "Fiserv", category: "Core Banking", icon: "server", connected: true, dataFlow: "Transaction Feed" },
  { id: "fis", label: "FIS", category: "Core Banking", icon: "server", connected: true, dataFlow: "Account Data" },
  { id: "jack-henry", label: "Jack Henry", category: "Core Banking", icon: "server", connected: false },

  // Cloud
  { id: "aws", label: "AWS", category: "Cloud", icon: "cloud", connected: true, dataFlow: "S3 · Lambda · Inspector" },
  { id: "azure", label: "Azure", category: "Cloud", icon: "cloud", connected: true, dataFlow: "Active Directory · DevOps" },
  { id: "gcp", label: "GCP", category: "Cloud", icon: "cloud", connected: false },

  // Data Platforms
  { id: "databricks", label: "Databricks", category: "Data", icon: "zap", connected: true, dataFlow: "Unity Catalog · MLflow · Delta" },
  { id: "snowflake", label: "Snowflake", category: "Data", icon: "database", connected: true, dataFlow: "Data Warehouse · Sharing" },
  { id: "dbt", label: "dbt", category: "Data", icon: "git-branch", connected: true, dataFlow: "Transformation DAG" },

  // Governance
  { id: "collibra", label: "Collibra", category: "Governance", icon: "book-open", connected: true, dataFlow: "Data Catalog · Lineage" },
  { id: "alation", label: "Alation", category: "Governance", icon: "search", connected: true, dataFlow: "Business Glossary" },
  { id: "informatica", label: "Informatica", category: "Governance", icon: "shuffle", connected: false },

  // Analytics
  { id: "powerbi", label: "Power BI", category: "Analytics", icon: "bar-chart", connected: true, dataFlow: "AML Dashboard · Reports" },
  { id: "tableau", label: "Tableau", category: "Analytics", icon: "pie-chart", connected: false },

  // Security
  { id: "wiz", label: "Wiz", category: "Security", icon: "shield", connected: true, dataFlow: "Cloud Security Posture" },
  { id: "prisma", label: "Prisma Cloud", category: "Security", icon: "lock", connected: false }
];
