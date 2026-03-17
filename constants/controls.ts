export const CONTROL_DOMAINS = [
  {
    id: "itgc",
    label: "IT General Controls",
    count: 12,
    controls: [
      { id: "ITGC-01", name: "Access Provisioning Control", type: "Preventive", frequency: "Event-driven" },
      { id: "ITGC-02", name: "Privileged Access Review", type: "Detective", frequency: "Quarterly" },
      { id: "ITGC-03", name: "Change Management Gate Control", type: "Preventive", frequency: "Event-driven" },
      { id: "ITGC-04", name: "Segregation of Duties Control", type: "Preventive", frequency: "Continuous" },
      { id: "ITGC-05", name: "Audit Log Integrity Control", type: "Detective", frequency: "Daily" },
      { id: "ITGC-06", name: "Patch Management Control", type: "Preventive", frequency: "Monthly" },
      { id: "ITGC-07", name: "Vulnerability Scan Control", type: "Detective", frequency: "Weekly" },
      { id: "ITGC-08", name: "Backup & Recovery Control", type: "Corrective", frequency: "Daily" },
      { id: "ITGC-09", name: "Encryption at Rest Control", type: "Preventive", frequency: "Continuous" },
      { id: "ITGC-10", name: "Network Segmentation Control", type: "Preventive", frequency: "Continuous" },
      { id: "ITGC-11", name: "Incident Response Control", type: "Corrective", frequency: "Event-driven" },
      { id: "ITGC-12", name: "Third-Party Access Control", type: "Preventive", frequency: "Quarterly" }
    ]
  },
  {
    id: "dqc",
    label: "Data Quality Controls",
    count: 11,
    controls: [
      { id: "DQC-01", name: "Completeness Validation Control", type: "Detective", frequency: "Daily" },
      { id: "DQC-02", name: "Accuracy Reconciliation Control", type: "Detective", frequency: "Daily" },
      { id: "DQC-03", name: "Timeliness SLA Control", type: "Detective", frequency: "Continuous" },
      { id: "DQC-04", name: "Referential Integrity Control", type: "Preventive", frequency: "Event-driven" },
      { id: "DQC-05", name: "Schema Conformance Control", type: "Preventive", frequency: "Event-driven" },
      { id: "DQC-06", name: "Duplicate Detection Control", type: "Detective", frequency: "Daily" },
      { id: "DQC-07", name: "Null Rate Threshold Control", type: "Detective", frequency: "Daily" },
      { id: "DQC-08", name: "Range & Outlier Control", type: "Detective", frequency: "Daily" },
      { id: "DQC-09", name: "Cross-System Consistency Control", type: "Detective", frequency: "Weekly" },
      { id: "DQC-10", name: "Data Lineage Audit Control", type: "Detective", frequency: "Monthly" },
      { id: "DQC-11", name: "CDE Certification Control", type: "Detective", frequency: "Quarterly" }
    ]
  },
  {
    id: "amlc",
    label: "AML Controls",
    count: 10,
    controls: [
      { id: "AML-01", name: "Transaction Monitoring Rule Control" },
      { id: "AML-02", name: "SAR Threshold Alert Control" },
      { id: "AML-03", name: "KYC Completeness Control" },
      { id: "AML-04", name: "Sanctions Screening Control" },
      { id: "AML-05", name: "High-Risk Customer Flag Control" },
      { id: "AML-06", name: "CTR Filing Timeliness Control" },
      { id: "AML-07", name: "PEP Screening Control" },
      { id: "AML-08", name: "Correspondent Bank Due Diligence" },
      { id: "AML-09", name: "Model Threshold Calibration Control" },
      { id: "AML-10", name: "Alert Disposition Audit Control" }
    ]
  },
  {
    id: "modelc",
    label: "Model Risk Controls",
    count: 9,
    controls: [
      { id: "MRC-01", name: "Model Inventory Currency Control" },
      { id: "MRC-02", name: "Independent Validation Control" },
      { id: "MRC-03", name: "Model Performance Monitoring Control" },
      { id: "MRC-04", name: "Champion-Challenger Control" },
      { id: "MRC-05", name: "Model Input Data Quality Control" },
      { id: "MRC-06", name: "Model Output Reasonableness Control" },
      { id: "MRC-07", name: "Bias & Fairness Testing Control" },
      { id: "MRC-08", name: "Model Change Approval Control" },
      { id: "MRC-09", name: "Third-Party Model Review Control" }
    ]
  },
  {
    id: "riskc",
    label: "Risk & Compliance Controls",
    count: 11,
    controls: [
      { id: "RCC-01", name: "Risk Appetite Breach Alert Control" },
      { id: "RCC-02", name: "Regulatory Reporting Accuracy Control" },
      { id: "RCC-03", name: "Issue Escalation Timeliness Control" },
      { id: "RCC-04", name: "Control Self-Assessment Control" },
      { id: "RCC-05", name: "Regulatory Change Tracking Control" },
      { id: "RCC-06", name: "Compliance Training Completion Control" },
      { id: "RCC-07", name: "Policy Attestation Control" },
      { id: "RCC-08", name: "Third-Party Risk Review Control" },
      { id: "RCC-09", name: "Concentration Limit Monitoring" },
      { id: "RCC-10", name: "Stress Test Data Integrity Control" },
      { id: "RCC-11", name: "Board Reporting Accuracy Control" }
    ]
  },
  {
    id: "auditc",
    label: "Audit & Evidence Controls",
    count: 9,
    controls: [
      { id: "AEC-01", name: "Audit Trail Completeness Control" },
      { id: "AEC-02", name: "Evidence Retention Control" },
      { id: "AEC-03", name: "Audit Finding Remediation Control" },
      { id: "AEC-04", name: "Management Assertion Control" },
      { id: "AEC-05", name: "Control Testing Coverage Control" },
      { id: "AEC-06", name: "Examiner Request Fulfillment Control" },
      { id: "AEC-07", name: "Issue Aging Control" },
      { id: "AEC-08", name: "Risk Rating Accuracy Control" },
      { id: "AEC-09", name: "Certification Expiry Control" }
    ]
  }
];
