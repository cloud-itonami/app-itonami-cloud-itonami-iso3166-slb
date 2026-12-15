export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-slb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.slbmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Slb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Solomon Islands Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Solomon Islands public-sector market-entry compliance covering procurement filings, company registration, foreign investment approvals, and tax identification under the PFM Act 2" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/slb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementFiling": "entityId",
  "CompanyRegistration": "entityId",
  "ForeignInvestmentApproval": "entityId",
  "TaxIdentificationRecord": "entityId",
  "ComplianceGovernorCheck": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-procurement-filing": {
    "objectType": "ProcurementFiling",
    "primaryKey": "entityId"
  },
  "register-company-haus": {
    "objectType": "CompanyRegistration",
    "primaryKey": "entityId"
  },
  "approve-foreign-investment": {
    "objectType": "ForeignInvestmentApproval",
    "primaryKey": "entityId"
  },
  "execute-governor-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-tin-ird": {
    "objectType": "TaxIdentificationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
