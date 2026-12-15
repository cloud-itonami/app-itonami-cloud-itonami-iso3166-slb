import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCompanyHaus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualReturnDue: {
      displayName: 'AnnualReturnDue';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredName: {
      displayName: 'RegisteredName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationType: {
      displayName: 'RegistrationType';
      multiplicity: false;
      nullable: true;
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
   * Registers a new company or business name with Company Haus under the Companies Act 2009 or Business Names Act 2014.
   */
  export interface Params {
    readonly annualReturnDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredName: ActionParam.PrimitiveType<'string'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new company or business name with Company Haus under the Companies Act 2009 or Business Names Act 2014.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCompanyHaus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCompanyHaus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new company or business name with Company Haus under the Companies Act 2009 or Business Names Act 2014.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [annualReturnDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} registeredName
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [registrationType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCompanyHaus extends ActionDefinition<registerCompanyHaus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCompanyHaus';
    description: 'Registers a new company or business name with Company Haus under the Companies Act 2009 or Business Names Act 2014.';
    displayName: 'Register Company Haus';
    modifiedEntities: {
      CompanyRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCompanyHaus.ParamsDefinition;
    rid: 'ri.action.register-company-haus';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-company-haus';

    signatures: registerCompanyHaus.Signatures;
  };
  apiName: 'registerCompanyHaus';
  type: 'action';
  unsanitizedApiName: 'register-company-haus';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCompanyHaus: registerCompanyHaus = {
  apiName: 'registerCompanyHaus',
  type: 'action',
  unsanitizedApiName: 'register-company-haus',
  osdkMetadata: $osdkMetadata,
};
