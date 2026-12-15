import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1050 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMilkBatch = defineObject({
  apiName: "MilkBatch",
  displayName: "Raw Milk Batch",
  pluralDisplayName: "Raw Milk Batchs",
  description: "A single intake batch of raw milk received at the dairy plant, tracked through quality verification and processing.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    intakeTimestamp: ts(),
    sourceFarmId: str(),
    volumeLiters: dbl(),
    somaticCellCount: int(),
    totalBacterialCount: int(),
    pathogenScreenPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPasteurizationRun = defineObject({
  apiName: "PasteurizationRun",
  displayName: "Pasteurization Run",
  pluralDisplayName: "Pasteurization Runs",
  description: "A monitored pasteurization cycle applied to one or more milk batches, tracking temperature and hold-time compliance.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    targetTemperatureCelsius: dbl(),
    actualPeakTemperatureCelsius: dbl(),
    holdTimeSeconds: int(),
    compliant: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoolingCycle = defineObject({
  apiName: "CoolingCycle",
  displayName: "Cooling Cycle",
  pluralDisplayName: "Cooling Cycles",
  description: "A cooling phase following pasteurization, tracking cold-chain validation from high temperature down to storage temperature.",
  primaryKeyPropertyApiName: "cycleId",
  titlePropertyApiName: "cycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cycleId: str(),
    startedAt: ts(),
    completedAt: ts(),
    inletTemperatureCelsius: dbl(),
    outletTemperatureCelsius: dbl(),
    coldChainValidated: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductLot = defineObject({
  apiName: "FinishedProductLot",
  displayName: "Finished Product Lot",
  pluralDisplayName: "Finished Product Lots",
  description: "A completed lot of dairy product ready for staging and shipment, linked to its originating milk batches and processing runs.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    productType: str(),
    productionDate: ts(),
    expiryDate: ts(),
    totalWeightKg: dbl(),
    storageTemperatureCelsius: dbl(),
    releasedForShipment: bool(),
    cycleId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyConcern = defineObject({
  apiName: "FoodSafetyConcern",
  displayName: "Food Safety Concern",
  pluralDisplayName: "Food Safety Concerns",
  description: "An escalated food-safety concern raised during processing, tracked through resolution by licensed plant staff.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    raisedAt: ts(),
    severity: str(),
    description: str(),
    resolvedAt: ts(),
    resolvedByOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentManifest = defineObject({
  apiName: "ShipmentManifest",
  displayName: "Shipment Manifest",
  pluralDisplayName: "Shipment Manifests",
  description: "A logistics manifest for shipping finished product lots to distribution centers or retail destinations.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    destinationId: str(),
    dispatchedAt: ts(),
    estimatedArrival: ts(),
    carrierId: str(),
    coldChainMaintained: bool(),
    lotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProcessedByRun = defineLink({
  apiName: "batchProcessedByRun",
  one: {
    object: objMilkBatch,
    metadata: {
      apiName: "processedRuns",
      displayName: "processedRuns",
      pluralDisplayName: "processedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasteurizationRun,
    metadata: {
      apiName: "sourceBatches",
      displayName: "sourceBatches",
      pluralDisplayName: "sourceBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkRunFollowedByCycle = defineLink({
  apiName: "runFollowedByCycle",
  one: {
    object: objPasteurizationRun,
    metadata: {
      apiName: "subsequentCycles",
      displayName: "subsequentCycles",
      pluralDisplayName: "subsequentCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoolingCycle,
    metadata: {
      apiName: "precedingRun",
      displayName: "precedingRun",
      pluralDisplayName: "precedingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkCycleProducesLot = defineLink({
  apiName: "cycleProducesLot",
  one: {
    object: objCoolingCycle,
    metadata: {
      apiName: "producedLots",
      displayName: "producedLots",
      pluralDisplayName: "producedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductLot,
    metadata: {
      apiName: "sourceCycle",
      displayName: "sourceCycle",
      pluralDisplayName: "sourceCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cycleId",
});

export const linkLotShippedViaManifest = defineLink({
  apiName: "lotShippedViaManifest",
  one: {
    object: objFinishedProductLot,
    metadata: {
      apiName: "shipmentManifests",
      displayName: "shipmentManifests",
      pluralDisplayName: "shipmentManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentManifest,
    metadata: {
      apiName: "shippedLots",
      displayName: "shippedLots",
      pluralDisplayName: "shippedLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkConcernRaisedOnLot = defineLink({
  apiName: "concernRaisedOnLot",
  one: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "relatedLots",
      displayName: "relatedLots",
      pluralDisplayName: "relatedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductLot,
    metadata: {
      apiName: "originatingLot",
      displayName: "originatingLot",
      pluralDisplayName: "originatingLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const actionVerifyMilkBatchQuality = defineCreateObjectAction({
  objectType: objMilkBatch,
  apiName: "verify-milk-batch-quality",
  displayName: "Verify Milk Batch Quality",
  description: "Runs quality verification checks (SCC, TBC, pathogen screening) on a raw milk batch and assigns a quality grade.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    intakeTimestamp: reqTs(),
    sourceFarmId: reqStr(),
    volumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePasteurizationRun = defineCreateObjectAction({
  objectType: objPasteurizationRun,
  apiName: "initiate-pasteurization-run",
  displayName: "Initiate Pasteurization Run",
  description: "Creates a new pasteurization run record and begins monitoring temperature and hold-time parameters.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    targetTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateColdChain = defineCreateObjectAction({
  objectType: objCoolingCycle,
  apiName: "validate-cold-chain",
  displayName: "Validate Cold Chain",
  description: "Checks cooling cycle outlet temperature against cold-chain requirements and marks validation status.",
  status: "active",
  parameterConfiguration: {
    cycleId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    inletTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseLotForShipment = defineCreateObjectAction({
  objectType: objFinishedProductLot,
  apiName: "release-lot-for-shipment",
  displayName: "Release Lot for Shipment",
  description: "Marks a finished product lot as released for shipment after all quality and safety checks are complete.",
  status: "active",
  parameterConfiguration: {
    lotId: reqStr(),
    productType: reqStr(),
    productionDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateFoodSafetyConcern = defineCreateObjectAction({
  objectType: objFoodSafetyConcern,
  apiName: "escalate-food-safety-concern",
  displayName: "Escalate Food Safety Concern",
  description: "Creates a new food safety concern record and assigns severity based on Governor-enforced thresholds.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    raisedAt: reqTs(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentManifest = defineCreateObjectAction({
  objectType: objShipmentManifest,
  apiName: "dispatch-shipment-manifest",
  displayName: "Dispatch Shipment Manifest",
  description: "Dispatches a shipment manifest to the designated carrier and records dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    destinationId: reqStr(),
    dispatchedAt: reqTs(),
    estimatedArrival: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
