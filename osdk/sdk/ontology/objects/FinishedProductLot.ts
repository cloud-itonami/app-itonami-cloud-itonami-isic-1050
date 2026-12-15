import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CoolingCycle } from './CoolingCycle.js';
import type { ShipmentManifest } from './ShipmentManifest.js';
import type { FoodSafetyConcern } from './FoodSafetyConcern.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FinishedProductLot {
  export type PropertyKeys =
    | 'concernId'
    | 'createdAt'
    | 'cycleId'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'lotId'
    | 'productionDate'
    | 'productType'
    | 'releasedForShipment'
    | 'storageTemperatureCelsius'
    | 'totalWeightKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly originatingLot: $SingleLinkAccessor<FoodSafetyConcern>;
    readonly shipmentManifests: ShipmentManifest.ObjectSet;
    readonly sourceCycle: $SingleLinkAccessor<CoolingCycle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProductionDate'
     */
    readonly productionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductType'
     */
    readonly productType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleasedForShipment'
     */
    readonly releasedForShipment: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageTemperatureCelsius'
     */
    readonly storageTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeightKg'
     */
    readonly totalWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FinishedProductLot, FinishedProductLot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLot.Props = keyof FinishedProductLot.Props,
  > = $Osdk.Instance<FinishedProductLot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLot.Props = keyof FinishedProductLot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinishedProductLot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinishedProductLot';
  primaryKeyApiName: 'lotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinishedProductLot.ObjectSet;
    props: FinishedProductLot.Props;
    linksType: FinishedProductLot.Links;
    strictProps: FinishedProductLot.StrictProps;
    requiredProps: 'lotId';
    apiName: 'FinishedProductLot';
    description: 'A completed lot of dairy product ready for staging and shipment, linked to its originating milk batches and processing runs.';
    displayName: 'Finished Product Lot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      originatingLot: $ObjectMetadata.Link<FoodSafetyConcern, false>;
      shipmentManifests: $ObjectMetadata.Link<ShipmentManifest, true>;
      sourceCycle: $ObjectMetadata.Link<CoolingCycle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionDate'
       */
      productionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductType'
       */
      productType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleasedForShipment'
       */
      releasedForShipment: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageTemperatureCelsius'
       */
      storageTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeightKg'
       */
      totalWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FinishedProductLot';
    status: 'ACTIVE';
    titleProperty: 'lotId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinishedProductLot = {
  type: 'object',
  apiName: 'FinishedProductLot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinishedProductLot',
  },
} satisfies FinishedProductLot & { internalDoNotUseMetadata: { rid: string } } as FinishedProductLot;
