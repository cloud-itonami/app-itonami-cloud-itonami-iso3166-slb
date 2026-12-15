import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTinIrd {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFilingTimestamp: {
      displayName: 'LastFilingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxpayerType: {
      displayName: 'TaxpayerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tinNumber: {
      displayName: 'TinNumber';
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
   * Registers a new Taxpayer Identification Number with the Inland Revenue Division under the Income Tax Act Cap 123.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFilingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxpayerType: ActionParam.PrimitiveType<'string'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Taxpayer Identification Number with the Inland Revenue Division under the Income Tax Act Cap 123.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTinIrd.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTinIrd.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Taxpayer Identification Number with the Inland Revenue Division under the Income Tax Act Cap 123.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFilingTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} taxpayerType
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTinIrd extends ActionDefinition<registerTinIrd.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTinIrd';
    description: 'Registers a new Taxpayer Identification Number with the Inland Revenue Division under the Income Tax Act Cap 123.';
    displayName: 'Register TIN with IRD';
    modifiedEntities: {
      TaxIdentificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTinIrd.ParamsDefinition;
    rid: 'ri.action.register-tin-ird';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-tin-ird';

    signatures: registerTinIrd.Signatures;
  };
  apiName: 'registerTinIrd';
  type: 'action';
  unsanitizedApiName: 'register-tin-ird';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTinIrd: registerTinIrd = {
  apiName: 'registerTinIrd',
  type: 'action',
  unsanitizedApiName: 'register-tin-ird',
  osdkMetadata: $osdkMetadata,
};
