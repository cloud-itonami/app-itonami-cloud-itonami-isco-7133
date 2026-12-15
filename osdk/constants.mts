export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7133" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-713-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bldgcleancoord" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7133" as const;
export const ONTOLOGY_DISPLAY_NAME = "Building Structure Cleaning Crew Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that coordinates job-site scheduling, logistics, safety-concern flagging, and cleaning-materials/equipment-order coordination for ISCO-08 7133 building-structure-cl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bldg-clean-coord-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobSite": "entityId",
  "CrewMember": "entityId",
  "WorkRecord": "entityId",
  "SafetyConcern": "entityId",
  "MaterialsOrder": "entityId",
  "GovernorApproval": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-crew-assignment": {
    "objectType": "JobSite",
    "primaryKey": "entityId"
  },
  "log-coordination-event": {
    "objectType": "WorkRecord",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "place-materials-order": {
    "objectType": "MaterialsOrder",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "request-governor-approval": {
    "objectType": "GovernorApproval",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
