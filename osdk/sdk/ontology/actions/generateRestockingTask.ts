import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateRestockingTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quantityRequired: {
      displayName: 'QuantityRequired';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new restocking task from a shelf compliance deviation, assigning SKU, quantity, and priority based on the planogram and current shelf state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly quantityRequired: ActionParam.PrimitiveType<'integer'>;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new restocking task from a shelf compliance deviation, assigning SKU, quantity, and priority based on the planogram and current shelf state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateRestockingTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateRestockingTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new restocking task from a shelf compliance deviation, assigning SKU, quantity, and priority based on the planogram and current shelf state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"integer">} quantityRequired
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRestockingTask extends ActionDefinition<generateRestockingTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRestockingTask';
    description: 'Creates a new restocking task from a shelf compliance deviation, assigning SKU, quantity, and priority based on the planogram and current shelf state.';
    displayName: 'Generate Restocking Task';
    modifiedEntities: {
      RestockingTask: {
        created: true;
        modified: false;
      };
    };
    parameters: generateRestockingTask.ParamsDefinition;
    rid: 'ri.action.generate-restocking-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-restocking-task';

    signatures: generateRestockingTask.Signatures;
  };
  apiName: 'generateRestockingTask';
  type: 'action';
  unsanitizedApiName: 'generate-restocking-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateRestockingTask: generateRestockingTask = {
  apiName: 'generateRestockingTask',
  type: 'action',
  unsanitizedApiName: 'generate-restocking-task',
  osdkMetadata: $osdkMetadata,
};
