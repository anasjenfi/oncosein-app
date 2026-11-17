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
| SA-02 | `utils/clinicalCalc.ts`, `components/QuickDoseWidget.tsx`, `app/dose-calculator.tsx`, `constants/translations/fr.ts`, `constants/translations/en.ts`, `scripts/test-calculators.ts` | **What changed:** the creatinine field now has a unit selector (mg/dL · mg/L · µmol/L), with no unit pre-selected. CrCl is computed only after the unit is chosen and the converted value falls within 0.2–15 mg/dL. Otherwise a message asks the user to choose the unit or check the value (French + English). Six unit tests were added. **Why:** the field accepted only mg/dL, while French labs report µmol/L and Moroccan labs often mg/L. Entering 70 (µmol/L) or 8 (mg/L) as mg/dL gave a clearance near 1 or 8 mL/min and a carboplatin dose about 70–75 % too low. A pre-selected unit would let the same error happen silently. | Unit conversion: creatinine molar mass 113.12 g/mol, so 1 mg/dL = 10 mg/L = 88.4 µmol/L |
| SA-03 | `context/PatientContext.tsx`, `app/assessment.tsx`, `constants/translations/fr.ts`, `constants/translations/en.ts` | **What changed:** when the encrypted case store cannot be read (key missing, damaged data, failed migration), every write is now blocked until the user chooses "Delete inaccessible data" in History. A new case is still shown, and an alert says it was not stored. The History banner explains why (French + English). **Why:** previously the next save wrote `[newCase]` over the unreadable store and deleted the legacy copy kept "for recovery". All earlier cases, possibly recoverable, were destroyed without a word. | Code path (`persist` called from `saveCase` after a failed load) |
