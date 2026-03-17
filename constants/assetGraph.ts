export const ASSET_GRAPH = {
  root: {
    id: "aml-dataset",
    label: "AML Transaction Monitoring Dataset",
    subLabel: "Main Street Bank · Critical Data Element",
    classification: "CRITICAL",
    layoutId: "aml-asset-node",
    icon: "shield-check",
    size: "large"
  },
  upstreamNodes: [
    {
      id: "txn-feed",
      label: "Transaction Feed",
      source: "Fiserv",
      volume: "2.4M events/day",
      freshness: "Real-time",
      icon: "zap",
      color: "--teal",
      children: ["raw-txn", "wire-txn", "ach-txn"]
    },
    {
      id: "cust-profiles",
      label: "Customer Profiles",
      source: "CRM + KYC",
      volume: "890K records",
      freshness: "Daily",
      icon: "users",
      color: "--teal",
      children: ["kyc-data", "crm-data"]
    },
    {
      id: "alert-models",
      label: "Alert Models",
      source: "Databricks MLflow",
      version: "v4.2.1",
      freshness: "Weekly retrain",
      icon: "cpu",
      color: "--purple",
      children: ["model-weights", "feature-store"]
    },
    {
      id: "watchlist",
      label: "Watchlist Data",
      source: "FinCEN / OFAC",
      freshness: "Daily",
      icon: "list",
      color: "--amber"
    },
    {
      id: "risk-scores",
      label: "Customer Risk Scores",
      source: "Internal Risk Engine",
      freshness: "Weekly",
      icon: "gauge",
      color: "--rose"
    }
  ],
  downstreamNodes: [
    {
      id: "aml-dashboard",
      label: "AML Dashboard",
      target: "Power BI",
      consumers: "Compliance Team",
      icon: "bar-chart"
    },
    {
      id: "sar-report",
      label: "SAR Filing Report",
      target: "FinCEN",
      consumers: "BSA Officer",
      icon: "file-text"
    },
    {
      id: "reg-report",
      label: "Regulatory Report",
      target: "OCC Exam Team",
      consumers: "Risk Management",
      icon: "clipboard"
    }
  ]
};
