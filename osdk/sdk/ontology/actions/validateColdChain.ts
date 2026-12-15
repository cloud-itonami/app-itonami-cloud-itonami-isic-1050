import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateColdChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coldChainValidated: {
      displayName: 'ColdChainValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleId: {
      displayName: 'CycleId';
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
    inletTemperatureCelsius: {
      displayName: 'InletTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    outletTemperatureCelsius: {
      displayName: 'OutletTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Checks cooling cycle outlet temperature against cold-chain requirements and marks validation status.
   */
  export interface Params {
    readonly coldChainValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inletTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly outletTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks cooling cycle outlet temperature against cold-chain requirements and marks validation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateColdChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateColdChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks cooling cycle outlet temperature against cold-chain requirements and marks validation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [coldChainValidated]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cycleId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} inletTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"double">} [outletTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateColdChain extends ActionDefinition<validateColdChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateColdChain';
    description: 'Checks cooling cycle outlet temperature against cold-chain requirements and marks validation status.';
    displayName: 'Validate Cold Chain';
    modifiedEntities: {
      CoolingCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: validateColdChain.ParamsDefinition;
    rid: 'ri.action.validate-cold-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-cold-chain';

    signatures: validateColdChain.Signatures;
  };
  apiName: 'validateColdChain';
  type: 'action';
  unsanitizedApiName: 'validate-cold-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateColdChain: validateColdChain = {
  apiName: 'validateColdChain',
  type: 'action',
  unsanitizedApiName: 'validate-cold-chain',
  osdkMetadata: $osdkMetadata,
};
