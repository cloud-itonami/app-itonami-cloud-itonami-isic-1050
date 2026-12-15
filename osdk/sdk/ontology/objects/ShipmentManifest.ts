import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FinishedProductLot } from './FinishedProductLot.js';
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

export namespace ShipmentManifest {
  export type PropertyKeys =
    | 'carrierId'
    | 'coldChainMaintained'
    | 'createdAt'
    | 'destinationId'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'estimatedArrival'
    | 'executionMode'
    | 'governanceStatus'
    | 'lotId'
    | 'manifestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shippedLots: $SingleLinkAccessor<FinishedProductLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CarrierId'
     */
    readonly carrierId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColdChainMaintained'
     */
    readonly coldChainMaintained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationId'
     */
    readonly destinationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedArrival'
     */
    readonly estimatedArrival: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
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
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ShipmentManifest, ShipmentManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShipmentManifest.Props = keyof ShipmentManifest.Props,
  > = $Osdk.Instance<ShipmentManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShipmentManifest.Props = keyof ShipmentManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShipmentManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShipmentManifest';
  primaryKeyApiName: 'manifestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShipmentManifest.ObjectSet;
    props: ShipmentManifest.Props;
    linksType: ShipmentManifest.Links;
    strictProps: ShipmentManifest.StrictProps;
    requiredProps: 'manifestId';
    apiName: 'ShipmentManifest';
    description: 'A logistics manifest for shipping finished product lots to distribution centers or retail destinations.';
    displayName: 'Shipment Manifest';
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
      shippedLots: $ObjectMetadata.Link<FinishedProductLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manifestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CarrierId'
       */
      carrierId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColdChainMaintained'
       */
      coldChainMaintained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationId'
       */
      destinationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedArrival'
       */
      estimatedArrival: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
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
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ShipmentManifest';
    status: 'ACTIVE';
    titleProperty: 'manifestId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShipmentManifest = {
  type: 'object',
  apiName: 'ShipmentManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manifestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShipmentManifest',
  },
} satisfies ShipmentManifest & { internalDoNotUseMetadata: { rid: string } } as ShipmentManifest;
