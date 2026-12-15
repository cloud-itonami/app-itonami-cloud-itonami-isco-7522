import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSafetyAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditCategory: {
      displayName: 'AuditCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditedAt: {
      displayName: 'AuditedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a respiratory-health or worker-safety audit result against a workshop crew.
   */
  export interface Params {
    readonly auditCategory: ActionParam.PrimitiveType<'string'>;

    readonly auditedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a respiratory-health or worker-safety audit result against a workshop crew.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSafetyAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSafetyAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a respiratory-health or worker-safety audit result against a workshop crew.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditedAt]
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSafetyAudit extends ActionDefinition<conductSafetyAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSafetyAudit';
    description: 'Logs a respiratory-health or worker-safety audit result against a workshop crew.';
    displayName: 'Conduct Safety Audit';
    modifiedEntities: {
      SafetyAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSafetyAudit.ParamsDefinition;
    rid: 'ri.action.conduct-safety-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-safety-audit';

    signatures: conductSafetyAudit.Signatures;
  };
  apiName: 'conductSafetyAudit';
  type: 'action';
  unsanitizedApiName: 'conduct-safety-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSafetyAudit: conductSafetyAudit = {
  apiName: 'conductSafetyAudit',
  type: 'action',
  unsanitizedApiName: 'conduct-safety-audit',
  osdkMetadata: $osdkMetadata,
};
