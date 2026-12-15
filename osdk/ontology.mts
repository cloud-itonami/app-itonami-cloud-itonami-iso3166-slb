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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-slb under ADR-2608130100 and ADR-0093.",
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

export const objProcurementFiling = defineObject({
  apiName: "ProcurementFiling",
  displayName: "Procurement Filing",
  pluralDisplayName: "Procurement Filings",
  description: "A public-sector procurement filing submitted under Part 9 (ss.72-75) of the Public Financial Management Act 2013 (No. 9 of 2013) to the Solomon Islands procurement authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingReference: str(),
    submissionTimestamp: ts(),
    estimatedValueSol: dbl(),
    procurementMethod: str(),
    isCompliant: bool(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A company or business name registration record held by Company Haus (Registrar of Companies, MCILI) under the Companies Act 2009 (No. 1 of 2009) and Business Names Act 2014 (No. 13",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    registeredName: str(),
    registrationTimestamp: ts(),
    registrationType: str(),
    isActive: bool(),
    annualReturnDue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentApproval = defineObject({
  apiName: "ForeignInvestmentApproval",
  displayName: "Foreign Investment Approval",
  pluralDisplayName: "Foreign Investment Approvals",
  description: "A foreign investment approval record managed by the Registrar of Foreign Investment (InvestSolomons / Foreign Investment Division) under the Foreign Investment Act 2005 (No. 7 of 2",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approvalReference: str(),
    investmentAmountSol: dbl(),
    approvalTimestamp: ts(),
    investmentActivityCode: str(),
    isApproved: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentificationRecord = defineObject({
  apiName: "TaxIdentificationRecord",
  displayName: "Tax Identification Record",
  pluralDisplayName: "Tax Identification Records",
  description: "A TIN (Taxpayer Identification Number) record maintained by the Inland Revenue Division (IRD) under the Income Tax Act (Cap 123).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tinNumber: str(),
    registrationTimestamp: ts(),
    taxpayerType: str(),
    isCompliant: bool(),
    lastFilingTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "An independent compliance verification check executed by the Market-Entry Compliance Governor, recomputing whether a filing's declared investment activity is a member of the approv",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkTimestamp: ts(),
    checkResult: str(),
    activitySetMatch: bool(),
    violationCount: int(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording state transitions and decisions in the market-entry compliance workflow, backed by the MemStore + langchain-store DatomicStore.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcurementFilingHasGovernorCheck = defineLink({
  apiName: "procurementFilingHasGovernorCheck",
  one: {
    object: objProcurementFiling,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "procurementFiling",
      displayName: "procurementFiling",
      pluralDisplayName: "procurementFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyRegistrationHasTaxRecord = defineLink({
  apiName: "companyRegistrationHasTaxRecord",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "taxRecords",
      displayName: "taxRecords",
      pluralDisplayName: "taxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentificationRecord,
    metadata: {
      apiName: "companyRegistration",
      displayName: "companyRegistration",
      pluralDisplayName: "companyRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkForeignInvestmentApprovalHasGovernorCheck = defineLink({
  apiName: "foreignInvestmentApprovalHasGovernorCheck",
  one: {
    object: objForeignInvestmentApproval,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "foreignInvestmentApproval",
      displayName: "foreignInvestmentApproval",
      pluralDisplayName: "foreignInvestmentApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyRegistrationHasForeignInvestment = defineLink({
  apiName: "companyRegistrationHasForeignInvestment",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "foreignInvestments",
      displayName: "foreignInvestments",
      pluralDisplayName: "foreignInvestments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentApproval,
    metadata: {
      apiName: "companyRegistration",
      displayName: "companyRegistration",
      pluralDisplayName: "companyRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsFiling = defineLink({
  apiName: "auditLedgerEntryRecordsFiling",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedEntries",
      displayName: "recordedEntries",
      pluralDisplayName: "recordedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementFiling,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitProcurementFiling = defineCreateObjectAction({
  objectType: objProcurementFiling,
  apiName: "submit-procurement-filing",
  displayName: "Submit Procurement Filing",
  description: "Creates a new procurement filing record under PFM Act 2013 Part 9 and triggers the initial governor compliance check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    submissionTimestamp: reqTs(),
    estimatedValueSol: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCompanyHaus = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "register-company-haus",
  displayName: "Register Company Haus",
  description: "Registers a new company or business name with Company Haus under the Companies Act 2009 or Business Names Act 2014.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    registeredName: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveForeignInvestment = defineCreateObjectAction({
  objectType: objForeignInvestmentApproval,
  apiName: "approve-foreign-investment",
  displayName: "Approve Foreign Investment",
  description: "Grants or revokes a foreign investment approval under the Foreign Investment Act 2005, validating the declared activity against the approved activity set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approvalReference: reqStr(),
    investmentAmountSol: reqDbl(),
    approvalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Runs the independent Market-Entry Compliance Governor check to recompute whether a filing's declared investment activity is a member of the approved activity set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkTimestamp: reqTs(),
    checkResult: reqStr(),
    activitySetMatch: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger recording a state transition or compliance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTinIrd = defineCreateObjectAction({
  objectType: objTaxIdentificationRecord,
  apiName: "register-tin-ird",
  displayName: "Register TIN with IRD",
  description: "Registers a new Taxpayer Identification Number with the Inland Revenue Division under the Income Tax Act Cap 123.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tinNumber: reqStr(),
    registrationTimestamp: reqTs(),
    taxpayerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
