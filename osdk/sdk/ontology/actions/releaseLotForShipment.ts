import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseLotForShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: true;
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releasedForShipment: {
      displayName: 'ReleasedForShipment';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    storageTemperatureCelsius: {
      displayName: 'StorageTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: true;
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
   * Marks a finished product lot as released for shipment after all quality and safety checks are complete.
   */
  export interface Params {
    readonly concernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly productionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly releasedForShipment?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly storageTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a finished product lot as released for shipment after all quality and safety checks are complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseLotForShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseLotForShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a finished product lot as released for shipment after all quality and safety checks are complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [concernId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cycleId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"timestamp">} productionDate
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"boolean">} [releasedForShipment]
 * @param {ActionParam.PrimitiveType<"double">} [storageTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"double">} [totalWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseLotForShipment extends ActionDefinition<releaseLotForShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseLotForShipment';
    description: 'Marks a finished product lot as released for shipment after all quality and safety checks are complete.';
    displayName: 'Release Lot for Shipment';
    modifiedEntities: {
      FinishedProductLot: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseLotForShipment.ParamsDefinition;
    rid: 'ri.action.release-lot-for-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-lot-for-shipment';

    signatures: releaseLotForShipment.Signatures;
  };
  apiName: 'releaseLotForShipment';
  type: 'action';
  unsanitizedApiName: 'release-lot-for-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseLotForShipment: releaseLotForShipment = {
  apiName: 'releaseLotForShipment',
  type: 'action',
  unsanitizedApiName: 'release-lot-for-shipment',
  osdkMetadata: $osdkMetadata,
};
