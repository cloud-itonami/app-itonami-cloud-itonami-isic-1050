import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePasteurizationRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualPeakTemperatureCelsius: {
      displayName: 'ActualPeakTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    compliant: {
      displayName: 'Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    holdTimeSeconds: {
      displayName: 'HoldTimeSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetTemperatureCelsius: {
      displayName: 'TargetTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new pasteurization run record and begins monitoring temperature and hold-time parameters.
   */
  export interface Params {
    readonly actualPeakTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdTimeSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pasteurization run record and begins monitoring temperature and hold-time parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePasteurizationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePasteurizationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pasteurization run record and begins monitoring temperature and hold-time parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualPeakTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [holdTimeSeconds]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"double">} targetTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePasteurizationRun extends ActionDefinition<initiatePasteurizationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePasteurizationRun';
    description: 'Creates a new pasteurization run record and begins monitoring temperature and hold-time parameters.';
    displayName: 'Initiate Pasteurization Run';
    modifiedEntities: {
      PasteurizationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePasteurizationRun.ParamsDefinition;
    rid: 'ri.action.initiate-pasteurization-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-pasteurization-run';

    signatures: initiatePasteurizationRun.Signatures;
  };
  apiName: 'initiatePasteurizationRun';
  type: 'action';
  unsanitizedApiName: 'initiate-pasteurization-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePasteurizationRun: initiatePasteurizationRun = {
  apiName: 'initiatePasteurizationRun',
  type: 'action',
  unsanitizedApiName: 'initiate-pasteurization-run',
  osdkMetadata: $osdkMetadata,
};
