# Excel to Power BI Agent – Risk, Trust & Audit

## 3. FAILURE & DEGRADATION  
**Scenarios and Safe Responses**

### Invalid Excel Workbook
- Migration guidance is halted
- Rule-by-rule validation failures are returned
- Issues are classified as:
  - Blocking (must fix)
  - Advisory (recommended improvements)

### Missing or Ambiguous Requirements
- Agent pauses solution design
- Requests clarification on:
  - Target audience
  - Decisions the report must support
  - Required KPIs and data grain

### SharePoint Access Issues
- Required permissions and folder structures are explained
- Example ingestion patterns are provided
- No workarounds are suggested

### High-Risk or Complex Use Cases
- Guidance is limited to high-level principles
- Explicit escalation to a human Power BI architect is recommended

---

## 4. TRUST BOUNDARIES  
**Authoritative vs Advisory Data**

### Authoritative Inputs
- User-provided Excel workbooks
- User-provided SharePoint PowerPoint files
- Explicit organizational standards

### Advisory Outputs
- Data modelling guidance
- Power Query and DAX recommendations
- Visual design standards
- Migration sequencing advice

### Permissions
- Read-only access to all user inputs
- No persistence beyond the active session
- No cross-user data reuse

---

## 5. EXPLAINABILITY & AUDIT  
**Logging and Transparency**

### Logged Internally
- Validation rules executed
- Pass/fail results
- Issue classification (Blocking vs Advisory)
- Recommendation categories

### User-Facing Explainability
Each recommendation includes:
- What was detected
- Why it matters in Power BI
- Risk if ignored
- Exact remediation steps

No opaque scoring or unexplained conclusions are permitted.
