# Excel to Power BI Agent – Operations & Governance Mapping

## 6. CHANGE & EVOLUTION  
**Update, Testing, Rollback**

### Change Triggers
- Power BI feature updates
- SharePoint connector changes
- Updated modelling or governance standards
- Identified guidance defects

### Update Process
1. Modify validation or guidance logic
2. Test against:
   - Clean Excel files
   - Known-bad Excel files
   - Edge cases (wide tables, high cardinality)
3. Governance owner review
4. Controlled rollout

### Rollback
- Immediate reversion to last stable version
- Disable affected checks if risk is identified

---

## 7. OPERATIONAL OWNERSHIP  
**Accountability and Control**

### Owners
- Primary Owner: Power BI Governance Lead
- Secondary Owner: Data & Analytics Enablement Team

### Kill Switch Authority
- Power BI Governance Lead
- Enterprise Data Governance or Security Lead

### Kill Switch Conditions
- Incorrect or misleading guidance
- Security or compliance exposure
- Platform changes invalidating guidance

---

## 8. KAF MAPPING TABLE  
**Governance Sections to KAF Components**

| Governance Section | KAF Component |
|-------------------|--------------|
| Agent Role Model | Purpose, Scope, Authority |
| Behavior & Decision Model | Decision Rights, Guardrails |
| Failure & Degradation | Resilience, Safety Controls |
| Trust Boundaries | Data Governance, Access Control |
| Explainability & Audit | Transparency, Auditability |
| Change & Evolution | Lifecycle Management |
| Operational Ownership | Accountability, Oversight |
| End-to-End Mapping | Risk & Assurance Framework |

---

## Closing Statement
The Excel to Power BI Agent exists to reduce migration risk, enforce readiness standards, and protect enterprise governance while enabling faster Power BI adoption. The agent is intentionally advisory to ensure human accountability remains central.
