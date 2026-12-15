import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PasteurizationRun } from './PasteurizationRun.js';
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

export namespace CoolingCycle {
  export type PropertyKeys =
    | 'coldChainValidated'
    | 'completedAt'
    | 'createdAt'
    | 'cycleId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inletTemperatureCelsius'
    | 'outletTemperatureCelsius'
    | 'runId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly precedingRun: $SingleLinkAccessor<PasteurizationRun>;
    readonly producedLots: FinishedProductLot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColdChainValidated'
     */
    readonly coldChainValidated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
    readonly cycleId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InletTemperatureCelsius'
     */
    readonly inletTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutletTemperatureCelsius'
     */
    readonly outletTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CoolingCycle, CoolingCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoolingCycle.Props = keyof CoolingCycle.Props,
  > = $Osdk.Instance<CoolingCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoolingCycle.Props = keyof CoolingCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoolingCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoolingCycle';
  primaryKeyApiName: 'cycleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoolingCycle.ObjectSet;
    props: CoolingCycle.Props;
    linksType: CoolingCycle.Links;
    strictProps: CoolingCycle.StrictProps;
    requiredProps: 'cycleId';
    apiName: 'CoolingCycle';
    description: 'A cooling phase following pasteurization, tracking cold-chain validation from high temperature down to storage temperature.';
    displayName: 'Cooling Cycle';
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
      precedingRun: $ObjectMetadata.Link<PasteurizationRun, false>;
      producedLots: $ObjectMetadata.Link<FinishedProductLot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cycleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColdChainValidated'
       */
      coldChainValidated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      cycleId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InletTemperatureCelsius'
       */
      inletTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutletTemperatureCelsius'
       */
      outletTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CoolingCycle';
    status: 'ACTIVE';
    titleProperty: 'cycleId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoolingCycle = {
  type: 'object',
  apiName: 'CoolingCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cycleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoolingCycle',
  },
} satisfies CoolingCycle & { internalDoNotUseMetadata: { rid: string } } as CoolingCycle;
