import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCrewAssignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeDate: {
      displayName: 'ActiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    heightMeters: {
      displayName: 'HeightMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Assigns available crew members to a job site for a scheduled cleaning coordination window, gated by governor approval.
   */
  export interface Params {
    readonly activeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightMeters: ActionParam.PrimitiveType<'double'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns available crew members to a job site for a scheduled cleaning coordination window, gated by governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCrewAssignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCrewAssignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns available crew members to a job site for a scheduled cleaning coordination window, gated by governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} heightMeters
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCrewAssignment extends ActionDefinition<scheduleCrewAssignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCrewAssignment';
    description: 'Assigns available crew members to a job site for a scheduled cleaning coordination window, gated by governor approval.';
    displayName: 'Schedule Crew Assignment';
    modifiedEntities: {
      JobSite: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCrewAssignment.ParamsDefinition;
    rid: 'ri.action.schedule-crew-assignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-crew-assignment';

    signatures: scheduleCrewAssignment.Signatures;
  };
  apiName: 'scheduleCrewAssignment';
  type: 'action';
  unsanitizedApiName: 'schedule-crew-assignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCrewAssignment: scheduleCrewAssignment = {
  apiName: 'scheduleCrewAssignment',
  type: 'action',
  unsanitizedApiName: 'schedule-crew-assignment',
  osdkMetadata: $osdkMetadata,
};
