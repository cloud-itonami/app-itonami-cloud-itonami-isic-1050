export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1050" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-105-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dairyprocessingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1050" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dairy Processing Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of dairy processing operations from raw milk intake through pasteurization, cooling, and finished product logistics under ISIC Rev. 5 1050." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dairy-processing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MilkBatch": "batchId",
  "PasteurizationRun": "runId",
  "CoolingCycle": "cycleId",
  "FinishedProductLot": "lotId",
  "FoodSafetyConcern": "concernId",
  "ShipmentManifest": "manifestId"
} as const;
export const ACTION_BINDINGS = {
  "verify-milk-batch-quality": {
    "objectType": "MilkBatch",
    "primaryKey": "batchId"
  },
  "initiate-pasteurization-run": {
    "objectType": "PasteurizationRun",
    "primaryKey": "runId"
  },
  "validate-cold-chain": {
    "objectType": "CoolingCycle",
    "primaryKey": "cycleId"
  },
  "release-lot-for-shipment": {
    "objectType": "FinishedProductLot",
    "primaryKey": "lotId"
  },
  "escalate-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-manifest": {
    "objectType": "ShipmentManifest",
    "primaryKey": "manifestId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
