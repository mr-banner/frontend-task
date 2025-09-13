export const availableWidgets = {
  CSPM: [
    {
      id: "cloud-accounts",
      type: "CloudAccounts",
      title: "Cloud Accounts",
    },
    {
      id: "risk-assessment",
      type: "CloudAccountRisk",
      title: "Cloud Account Risk Assessment",
    },
  ],
  CWPP: [
    {
      id: "namespace-alerts",
      type: "Placeholder",
      title: "Top 5 Namespace Specific Alerts",
      message: "No Graph data available!",
    },
    {
      id: "workload-alerts",
      type: "Placeholder",
      title: "Workload Alerts",
      message: "No Graph data available!",
    },
  ],
  Image: [
    {
      id: "image-risk",
      type: "ImageRiskAssessment",
      title: "Image Risk Assessment",
    },
    {
      id: "image-security",
      type: "ImageSecurityIssues",
      title: "Image Security Issues",
    },
  ],
};

export const initialDashboardState = [
  {
    id: "cspm",
    title: "CSPM Executive Dashboard",
    widgets: [
      {
        id: "cloud-accounts",
        type: "CloudAccounts",
        title: "Cloud Accounts",
      },
      {
        id: "risk-assessment",
        type: "CloudAccountRisk",
        title: "Cloud Account Risk Assessment",
      },
    ],
  },
  {
    id: "cwpp",
    title: "CWPP Dashboard:",
    widgets: [
      {
        id: "namespace-alerts",
        type: "Placeholder",
        title: "Top 5 Namespace Specific Alerts",
        message: "No Graph data available!",
      },
      {
        id: "workload-alerts",
        type: "Placeholder",
        title: "Workload Alerts",
        message: "No Graph data available!",
      },
    ],
  },
  {
    id: "registry",
    title: "Registry Scan",
    widgets: [
      {
        id: "image-risk",
        type: "ImageRiskAssessment",
        title: "Image Risk Assessment",
      },
      {
        id: "image-security",
        type: "ImageSecurityIssues",
        title: "Image Security Issues",
      },
    ],
  },
];
