export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9334" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-933-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.retailmerchandisingrestocking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9334" as const;
export const ONTOLOGY_DISPLAY_NAME = "Retail Merchandising & Restocking Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent shelf-restocking and inventory-scanning practice where a robotics actor operates under a governor-gated state graph to maintain shelf compliance and audit-ledger i" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/retail-merchandising-restocking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShelfPlanogram": "entityId",
  "RestockingTask": "entityId",
  "ShelfComplianceRecord": "entityId",
  "MerchandisingActorState": "entityId",
  "GovernorPolicy": "entityId",
  "InventoryScanSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-restocking-task": {
    "objectType": "RestockingTask",
    "primaryKey": "entityId"
  },
  "record-shelf-scan": {
    "objectType": "ShelfComplianceRecord",
    "primaryKey": "entityId"
  },
  "transition-actor-state": {
    "objectType": "MerchandisingActorState",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "start-scan-session": {
    "objectType": "InventoryScanSession",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "MerchandisingActorState",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
