import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objWorkshopCrew = defineObject({
  apiName: "WorkshopCrew",
  displayName: "Workshop Crew",
  pluralDisplayName: "Workshop Crews",
  description: "A registered crew of cabinet-making workers assigned to a workshop scheduling domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    activeStatus: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "A discrete cabinet-making task scheduled within the workshop production pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priorityLevel: int(),
    isCompleted: bool(),
    scheduledStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A material or component order tracked through the logistics coordination pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    quantity: int(),
    unitCost: dbl(),
    isDelivered: bool(),
    orderDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governance decision record produced by the CabinetCoordGovernor under the itonami actor pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditRecord = defineObject({
  apiName: "SafetyAuditRecord",
  displayName: "Safety Audit Record",
  pluralDisplayName: "Safety Audit Records",
  description: "An audit ledger entry tracking respiratory-health and worker-safety compliance for the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditCategory: str(),
    complianceScore: dbl(),
    isCompliant: bool(),
    auditedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityCredential = defineObject({
  apiName: "IdentityCredential",
  displayName: "Identity Credential",
  pluralDisplayName: "Identity Credentials",
  description: "An identity record for a worker or system actor within the cabinet-coordination practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    isActive: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supportingTask",
      displayName: "supportingTask",
      pluralDisplayName: "supportingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewsDecision = defineLink({
  apiName: "governorReviewsDecision",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedTasks",
      displayName: "reviewedTasks",
      pluralDisplayName: "reviewedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditCoversCrew = defineLink({
  apiName: "auditCoversCrew",
  one: {
    object: objSafetyAuditRecord,
    metadata: {
      apiName: "coveredCrews",
      displayName: "coveredCrews",
      pluralDisplayName: "coveredCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityAuthorizesActor = defineLink({
  apiName: "identityAuthorizesActor",
  one: {
    object: objIdentityCredential,
    metadata: {
      apiName: "authorizedCrews",
      displayName: "authorizedCrews",
      pluralDisplayName: "authorizedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "credential",
      displayName: "credential",
      pluralDisplayName: "credential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWorkshopCrew = defineCreateObjectAction({
  objectType: objWorkshopCrew,
  apiName: "register-workshop-crew",
  displayName: "Register Workshop Crew",
  description: "Registers a new cabinet-making crew with member count and activates scheduling eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    memberCount: reqInt(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleWorkshopTask = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "schedule-workshop-task",
  displayName: "Schedule Workshop Task",
  description: "Creates a new cabinet-making task with estimated hours and priority, assigning it to a crew.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Initiates a material order for workshop production with quantity and cost tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records a governor approval decision with confidence scoring under the itonami actor pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    confidenceScore: reqDbl(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditRecord,
  apiName: "conduct-safety-audit",
  displayName: "Conduct Safety Audit",
  description: "Logs a respiratory-health or worker-safety audit result against a workshop crew.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCategory: reqStr(),
    complianceScore: reqDbl(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueIdentityCredential = defineCreateObjectAction({
  objectType: objIdentityCredential,
  apiName: "issue-identity-credential",
  displayName: "Issue Identity Credential",
  description: "Issues a new identity credential for a worker or system actor within the coordination practice.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
