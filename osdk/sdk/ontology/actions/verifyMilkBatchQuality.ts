import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMilkBatchQuality {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pathogenScreenPassed: {
      displayName: 'PathogenScreenPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    somaticCellCount: {
      displayName: 'SomaticCellCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceFarmId: {
      displayName: 'SourceFarmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalBacterialCount: {
      displayName: 'TotalBacterialCount';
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
    volumeLiters: {
      displayName: 'VolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Runs quality verification checks (SCC, TBC, pathogen screening) on a raw milk batch and assigns a quality grade.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly pathogenScreenPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly somaticCellCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceFarmId: ActionParam.PrimitiveType<'string'>;

    readonly totalBacterialCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeLiters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs quality verification checks (SCC, TBC, pathogen screening) on a raw milk batch and assigns a quality grade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMilkBatchQuality.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMilkBatchQuality.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs quality verification checks (SCC, TBC, pathogen screening) on a raw milk batch and assigns a quality grade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [pathogenScreenPassed]
 * @param {ActionParam.PrimitiveType<"integer">} [somaticCellCount]
 * @param {ActionParam.PrimitiveType<"string">} sourceFarmId
 * @param {ActionParam.PrimitiveType<"integer">} [totalBacterialCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeLiters
 */
export interface verifyMilkBatchQuality extends ActionDefinition<verifyMilkBatchQuality.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMilkBatchQuality';
    description: 'Runs quality verification checks (SCC, TBC, pathogen screening) on a raw milk batch and assigns a quality grade.';
    displayName: 'Verify Milk Batch Quality';
    modifiedEntities: {
      MilkBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMilkBatchQuality.ParamsDefinition;
    rid: 'ri.action.verify-milk-batch-quality';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-milk-batch-quality';

    signatures: verifyMilkBatchQuality.Signatures;
  };
  apiName: 'verifyMilkBatchQuality';
  type: 'action';
  unsanitizedApiName: 'verify-milk-batch-quality';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMilkBatchQuality: verifyMilkBatchQuality = {
  apiName: 'verifyMilkBatchQuality',
  type: 'action',
  unsanitizedApiName: 'verify-milk-batch-quality',
  osdkMetadata: $osdkMetadata,
};
