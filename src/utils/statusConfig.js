export const STATUS_CONFIG = {
  active: {
    label: "Active Outage",
    badgeBg: "bg-red-50 dark:bg-red-950/30",
    badgeText: "text-red-700 dark:text-red-400",
    badgeBorder: "border-red-200 dark:border-red-900/50",
    colorClass: "bg-red-600",
    textColor: "text-red-600 dark:text-red-400",
    dotClass: "bg-red-500 animate-pulse",
  },
  in_progress: {
    label: "Repair In Progress",
    badgeBg: "bg-orange-50 dark:bg-orange-950/30",
    badgeText: "text-orange-700 dark:text-orange-400",
    badgeBorder: "border-orange-200 dark:border-orange-900/50",
    colorClass: "bg-orange-500",
    textColor: "text-orange-500 dark:text-orange-400",
    dotClass: "bg-orange-500 animate-pulse",
  },
  resolved: {
    label: "Restored",
    badgeBg: "bg-green-50 dark:bg-green-950/30",
    badgeText: "text-green-700 dark:text-green-400",
    badgeBorder: "border-green-200 dark:border-green-900/50",
    colorClass: "bg-green-600",
    textColor: "text-green-600 dark:text-green-400",
    dotClass: "bg-green-500",
  },
  maintenance: {
    label: "Maintenance",
    badgeBg: "bg-blue-50 dark:bg-blue-950/30",
    badgeText: "text-blue-700 dark:text-blue-400",
    badgeBorder: "border-blue-200 dark:border-blue-900/50",
    colorClass: "bg-blue-600",
    textColor: "text-blue-600 dark:text-blue-400",
    dotClass: "bg-blue-500",
  },
};

export const REASON_CONFIG = {
  tree_fall: {
    label: "Tree Fall",
    fullText: "Tree Fell on Main Power Line",
  },
  transformer_failure: {
    label: "Transformer Failure",
    fullText: "Transformer Failure / Blown",
  },
  technical_fault: {
    label: "Technical Fault",
    fullText: "Substation Technical Fault",
  },
  scheduled_maintenance: {
    label: "Scheduled Maintenance",
    fullText: "Scheduled Grid Maintenance",
  },
  wire_damage: {
    label: "Wire Damage",
    fullText: "High Voltage Wire Snapped",
  },
  pole_damage: {
    label: "Pole Damage",
    fullText: "Damaged Utility Pole",
  },
};
