export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7522" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-752-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cabinetcoordisco7522" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7522" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cabinet-Making Workshop Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7522 cabinet-making workshop scheduling, crew management, and supply-chain logistics coordination under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cabinet-coord-isco-7522-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "WorkshopTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "SafetyAuditRecord": "entityId",
  "IdentityCredential": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workshop-crew": {
    "objectType": "WorkshopCrew",
    "primaryKey": "entityId"
  },
  "schedule-workshop-task": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "conduct-safety-audit": {
    "objectType": "SafetyAuditRecord",
    "primaryKey": "entityId"
  },
  "issue-identity-credential": {
    "objectType": "IdentityCredential",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
