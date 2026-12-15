import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveForeignInvestment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalReference: {
      displayName: 'ApprovalReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investmentActivityCode: {
      displayName: 'InvestmentActivityCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    investmentAmountSol: {
      displayName: 'InvestmentAmountSol';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Grants or revokes a foreign investment approval under the Foreign Investment Act 2005, validating the declared activity against the approved activity set.
   */
  export interface Params {
    readonly approvalReference: ActionParam.PrimitiveType<'string'>;

    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investmentActivityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly investmentAmountSol: ActionParam.PrimitiveType<'double'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants or revokes a foreign investment approval under the Foreign Investment Act 2005, validating the declared activity against the approved activity set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveForeignInvestment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveForeignInvestment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants or revokes a foreign investment approval under the Foreign Investment Act 2005, validating the declared activity against the approved activity set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalReference
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [investmentActivityCode]
 * @param {ActionParam.PrimitiveType<"double">} investmentAmountSol
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveForeignInvestment extends ActionDefinition<approveForeignInvestment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveForeignInvestment';
    description: 'Grants or revokes a foreign investment approval under the Foreign Investment Act 2005, validating the declared activity against the approved activity set.';
    displayName: 'Approve Foreign Investment';
    modifiedEntities: {
      ForeignInvestmentApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveForeignInvestment.ParamsDefinition;
    rid: 'ri.action.approve-foreign-investment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-foreign-investment';

    signatures: approveForeignInvestment.Signatures;
  };
  apiName: 'approveForeignInvestment';
  type: 'action';
  unsanitizedApiName: 'approve-foreign-investment';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveForeignInvestment: approveForeignInvestment = {
  apiName: 'approveForeignInvestment',
  type: 'action',
  unsanitizedApiName: 'approve-foreign-investment',
  osdkMetadata: $osdkMetadata,
};
