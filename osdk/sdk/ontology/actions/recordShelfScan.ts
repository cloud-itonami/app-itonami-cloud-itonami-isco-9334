import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordShelfScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    deviationCount: {
      displayName: 'DeviationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    hasCriticalDeviation: {
      displayName: 'HasCriticalDeviation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Logs a completed inventory scan result including compliance score, deviation count, and critical-deviation flag for a shelf section.
   */
  export interface Params {
    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviationCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasCriticalDeviation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scanTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed inventory scan result including compliance score, deviation count, and critical-deviation flag for a shelf section.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordShelfScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordShelfScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed inventory scan result including compliance score, deviation count, and critical-deviation flag for a shelf section.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deviationCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasCriticalDeviation]
 * @param {ActionParam.PrimitiveType<"timestamp">} scanTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordShelfScan extends ActionDefinition<recordShelfScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordShelfScan';
    description: 'Logs a completed inventory scan result including compliance score, deviation count, and critical-deviation flag for a shelf section.';
    displayName: 'Record Shelf Scan';
    modifiedEntities: {
      ShelfComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordShelfScan.ParamsDefinition;
    rid: 'ri.action.record-shelf-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-shelf-scan';

    signatures: recordShelfScan.Signatures;
  };
  apiName: 'recordShelfScan';
  type: 'action';
  unsanitizedApiName: 'record-shelf-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordShelfScan: recordShelfScan = {
  apiName: 'recordShelfScan',
  type: 'action',
  unsanitizedApiName: 'record-shelf-scan',
  osdkMetadata: $osdkMetadata,
};
