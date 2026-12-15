import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionActorState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentNode: {
      displayName: 'CurrentNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isOnHold: {
      displayName: 'IsOnHold';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastTransition: {
      displayName: 'LastTransition';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transitionCount: {
      displayName: 'TransitionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Advances the merchandising actor state graph to the next node (intake, advise, govern, decide, commit, hold, or request-approval) and records the transition timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentNode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated: ActionParam.PrimitiveType<'boolean'>;

    readonly isOnHold: ActionParam.PrimitiveType<'boolean'>;

    readonly lastTransition?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transitionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the merchandising actor state graph to the next node (intake, advise, govern, decide, commit, hold, or request-approval) and records the transition timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionActorState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionActorState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the merchandising actor state graph to the next node (intake, advise, govern, decide, commit, hold, or request-approval) and records the transition timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentNode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEscalated
 * @param {ActionParam.PrimitiveType<"boolean">} isOnHold
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTransition]
 * @param {ActionParam.PrimitiveType<"integer">} [transitionCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionActorState extends ActionDefinition<transitionActorState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionActorState';
    description: 'Advances the merchandising actor state graph to the next node (intake, advise, govern, decide, commit, hold, or request-approval) and records the transition timestamp.';
    displayName: 'Transition Actor State';
    modifiedEntities: {
      MerchandisingActorState: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionActorState.ParamsDefinition;
    rid: 'ri.action.transition-actor-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-actor-state';

    signatures: transitionActorState.Signatures;
  };
  apiName: 'transitionActorState';
  type: 'action';
  unsanitizedApiName: 'transition-actor-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionActorState: transitionActorState = {
  apiName: 'transitionActorState',
  type: 'action',
  unsanitizedApiName: 'transition-actor-state',
  osdkMetadata: $osdkMetadata,
};
