# CHANGELOG-CLAUDE

Changes made by Claude on branch `claude-fable-review`. This is Phase 2 of the audit in `AUDIT.md` (kept at the project root, not committed).

Approved scope: the Critical and High findings only. Work followed the order Critical first, then High, with one commit per finding.

Each commit passed four checks:
- the TypeScript type check (`tsc --noEmit`);
- the calculator tests (`npx tsx scripts/test-calculators.ts`);
- the two translation checks (`scripts/check-i18n.ts`, `scripts/check-hardcoded-fr.ts`).

There is no lint step, because ESLint is not installed (ST-02 was not approved).

| ID | Files | What changed and why | Source |
|---|---|---|---|
| SA-01 | `utils/clinicalCalc.ts`, `components/QuickDoseWidget.tsx`, `app/dose-calculator.tsx`, `app/capecitabine-calculator.tsx`, `app/cdk46-calculator.tsx`, `app/olaparib-calculator.tsx`, `app/npi-calculator.tsx`, `scripts/test-calculators.ts` | **What changed:** a new `parseDecimal` replaces `parseFloat` / `parseInt` in every typed numeric field. It accepts "," or "." as the decimal separator. Malformed input ("1.5.2", "70kg") now gives "not a number" instead of a cut-off prefix. Fourteen unit tests were added. No clinical value changed. **Why:** `parseFloat("1,5")` returns 1, and French-locale Android keyboards type a comma. A creatinine of 1,5 mg/dL was read as 1.0, which raised creatinine clearance (CrCl) from 44 to 66 mL/min and the carboplatin dose for a target area under the curve (AUC) of 5 from 345 to 455 mg (+32 %), with no warning. | Cockcroft-Gault and Calvert formulas (arithmetic only) |
