# VERIFY_QUEUE

Strings translated during bulk extraction whose English rendering carries a
dose, threshold, eligibility criterion, or trial claim that a clinician should
confirm. Format: `key` · FR · EN (as written) · reason.

## Bulk batch — 10 small screen files (2026-09-10)

- `prognosisScreen.factor1` · FR: "Grade SBR III : réduction de survie de 10–20 % vs grade I" · EN: "Grade SBR III: survival reduction of 10–20% vs. grade I" · reason: quantitative survival-reduction claim, no source cited in the UI; magnitude and comparator (vs grade I) not verified against a reference.
- `prognosisScreen.factor2` · FR: "BRCA1/2 muté : risque accru de cancer controlatéral ; Olaparib améliore la SSP (HR 0,58)" · EN: "BRCA1/2 mutated: increased contralateral cancer risk; Olaparib improves DFS (HR 0.58)" · reason: trial claim — HR 0.58 is presented without trial attribution (OlympiA iDFS HR was ~0.58); confirm the endpoint mapped to "DFS" is correct (iDFS vs DFS) and the HR value.
- `prognosisScreen.factor3` · FR: "Âge < 40 ans : profil plus agressif, bénéfice OFS (suppression ovarienne) adjuvante" · EN: "Age < 40 years: more aggressive profile, benefit from adjuvant OFS (ovarian function suppression)" · reason: age threshold + adjuvant OFS benefit statement; threshold (<40) and the categorical benefit claim not verified.
- `npi.headerSub` · FR: "NPI = 0,2 × Taille (mm) + Grade SBR + Score ganglionnaire" · EN: "NPI = 0.2 × size (mm) + SBR grade + nodal score" · reason: prognostic-index formula; coefficient (0.2), unit (mm), and term names carried across verbatim — confirm formula matches the Nottingham Prognostic Index as intended.
- `npi.sgExcellent` / `npi.sgGood` / `npi.sgModerate` / `npi.sgPoor` (and matching `npi.scale1`–`scale4`) · FR: "SG à 5 ans ~ 95% / ~ 85% / ~ 70% / ~ 50%" by NPI band · EN: "OS at 5 years ~ 95% / ~ 85% / ~ 70% / ~ 50%" · reason: band-specific 5-year overall-survival estimates; percentages carried across unchanged and not verified against a survival table.
- `npi.ref` · FR: "Ref : Galea MH et al. Lancet 1992;339(8786):395-8. — NPI validé sur 3 751 patientes" · EN: "Ref: Galea MH et al. Lancet 1992;339(8786):395-8. — NPI validated on 3,751 patients" · reason: validation-cohort size (3,751) is a trial claim carried across verbatim; confirm the figure.
- `toxicityScreen.footer` · FR: "Gradation des toxicités selon NCI-CTCAE v6.0 (MedDRA 28.0, juillet 2025).  Référentiel National Marocain — ALD39 (2022)." · EN: "Toxicity grading per NCI-CTCAE v6.0 (MedDRA 28.0, July 2025).  Moroccan National Guideline — ALD39 (2022)." · reason: "Référentiel National Marocain — ALD39" is a Moroccan regulatory reference with no established English name; "Moroccan National Guideline — ALD39" is a best-effort rendering — confirm preferred English label (or keep untranslated).

## Bulk batch — group B: staging/calculator/table screens (2026-09-10)

### Trial-claim numbers copied verbatim (never recomputed)

- `cdk46Calc.abema.trial` · FR: "monarchE (Johnston, NEJM 2023) — iDFS HR 0,664 à 5 ans" · EN: "monarchE (Johnston, NEJM 2023) — 5-year iDFS HR 0.664" · reason: HR quoted to 3 decimals; copied as-is. NB: trips the check-i18n `numeric-locale` heuristic (0,664 / 0.664 look like thousands groups) — confirm the value and the analysis timepoint (5-year iDFS).
- `cdk46Calc.ribo.trial` · FR: "NATALEE (Slamon, NEJM 2024) — iDFS HR 0,749 à 3 ans" · EN: "NATALEE (Slamon, NEJM 2024) — 3-year iDFS HR 0.749" · reason: HR quoted to 3 decimals; same heuristic false-positive as above. Confirm value.
- `protocoles.chemo.kn.n1` · FR: "pCR [Réponse Pathologique Complète] augmentée : 64,8 % vs 51,2 % placebo" · EN: "pCR [Pathologic Complete Response] increased: 64.8% vs 51.2% placebo" · reason: KEYNOTE-522 pCR rates; copied verbatim (Δ 13.6 points is consistent with the batch-4 correction) — confirm both arm figures.
- `protocoles.chemo.kn.n2` · FR: "EFS [Survie Sans Événement] à 3 ans : 84,5 % vs 76,8 %" · EN: "3-year EFS [Event-Free Survival]: 84.5% vs 76.8%" · reason: KEYNOTE-522 EFS rates copied verbatim — confirm.
- `protocoles.tgt.tdm1.note` · FR: "KATHERINE : réduction 50 % du risque de rechute vs trastuzumab" · EN: "KATHERINE: 50% reduction in relapse risk vs trastuzumab" · reason: relative-risk-reduction claim (KATHERINE iDFS HR 0.50) copied verbatim.
- `protocoles.tgt.ola.note` · FR: "OlympiA : réduction de 42 % du risque de rechute" · EN: "OlympiA: 42% reduction in relapse risk" · reason: relative-risk-reduction claim copied verbatim.
- `protocoles.tgt.abe.note` · FR: "Diarrhée dans 80 % → lopéramide préventif" · EN: "Diarrhea in 80% → prophylactic loperamide" · reason: adverse-event incidence (monarchE) copied verbatim.
- `protocoles.tgt.tdxd.note` · FR: "Pneumopathie interstitielle [ILD] dans 10–15 %" · EN: "Interstitial pneumonitis [ILD] in 10–15%" · reason: T-DXd ILD incidence copied verbatim.
- `protocoles.chemo.tc.n1` · FR: "Non inférieur à AC-T pour N0–N1 … (US Oncology Trial 9735)" · EN: "Non-inferior to AC-T for low-risk N0–N1 … (US Oncology Trial 9735)" · reason: non-inferiority / eligibility claim copied verbatim.

### Eligibility criteria & thresholds copied verbatim

- `cdk46Calc.ki67Hint` · FR: "Seuil NATALEE : Ki67 > 20% (pour pT2N0 uniquement)" · EN: "NATALEE threshold: Ki-67 > 20% (for pT2N0 only)" · reason: eligibility cut-off; also drives `computeRibociclib` (`ki67 > 20`). Confirm the Ki-67 threshold and that it applies to pT2N0 only.
- `cdk46Calc.oncotypeHint` · FR: "Seuil NATALEE : Oncotype DX RS ≥ 26 (pour pT2N0 uniquement)" · EN: "NATALEE threshold: Oncotype DX RS ≥ 26 (for pT2N0 only)" · reason: eligibility cut-off; drives `computeRibociclib` (`oncotype >= 26`). Confirm.
- `cdk46Calc.abema.reasonN2` / `abema.reasonN1Low` / `crit.*` · reason: the whole monarchE eligibility rule set (pN2+ OR pN1 + [Grade III or pT3+]) is encoded in `computeAbemaciclib`; strings were extracted but the logic and thresholds were not re-verified.
- `cdk46Calc.seq3detail` · FR: "40,05 Gy/15 fr — standard SENORIF 2026" · EN: "40.05 Gy/15 fr — SENORIF 2026 standard" · reason: fractionation figure (40.05 Gy / 15 fr) copied verbatim.
- `anatomopath.ki67.i1`–`i4` (`< 14 %` / `14–19 %` / `20–29 %` / `≥ 30 %` seuils in `KI67` array, left as literals) + `anatomopath.ki67.p1`–`p4` · reason: Ki-67 cut-offs and the chemo recommendations tied to each band are guideline-dependent; interpretation text translated but bands not verified.
- `anatomopath.fish.r1`–`r4` / `fish.i1`–`i4` · FR: HER2/CEP17 ratio + copy-number rules · EN: rendered with ASCO/CAP terminology ("group 1" for "cas 1") · reason: ISH scoring boundaries (ratio ≥ 2.0, copies ≥ 4 / ≥ 6) copied verbatim; confirm the ASCO/CAP group wording.
- `imagingGuide.birads.d4c` · FR: "Suspicion modérée — 50-95% risque" · EN: "Moderate suspicion — 50–95% risk" · reason: source labels BI-RADS 4C as *modérée* (moderate), same word as 4B, whereas ACR 4C is usually "high suspicion"; risk band (50–95%) copied verbatim. Confirm intended wording.
- `imagingGuide.birads.d3`–`d5` risk percentages (< 2%, 2–10%, 10–50%, 50–95%, ≥ 95%) · reason: BI-RADS malignancy-risk bands copied verbatim.
- `stagingTnm.stages.s0`–`sIV` (treatment-by-stage column) and `stagingTnm.stages` `sg5` values (`~99 %` … `~28 %`, left as literals per DATA rule) · reason: per-stage 5-year OS estimates and treatment recommendations copied verbatim; not verified against SEER / a guideline.
- `rtDose.p1`–`p6` OAR constraints (`Cœur V25 < 10%`, `Poumon V20 < 20%`, FAST-Forward `< 5%` / `< 15%`, etc.) and `p5.evidence` "4% local recurrence reduction" (EORTC 22881) · reason: organ-at-risk dose limits and the boost-trial recurrence figure copied verbatim; not independently verified.

---

## Group C (tools/reference/sous-types/quiz/trials/adverse-effects/drug-interactions)

### Likely source errors — translated faithfully, NOT corrected

- `quiz.q11.q` · FR: "Quelle toxicité cardiaque doit être surveillée avec le trastuzumab déruxtécan (T-DXd)?" · EN: "Which cardiac toxicity should be monitored with trastuzumab deruxtecan (T-DXd)?" · reason: the dose-limiting T-DXd toxicity is pulmonary (ILD/pneumonitis), not cardiac; `QUIZ_CORRECT[10]` and the option/explanation text point to ILD. Word "cardiaque"/"cardiac" in the stem looks like a source error — left verbatim per the "log it, don't correct" rule.

### Trial-claim numbers copied verbatim (never recomputed)

- `trials.luminal.monarch3.res` · FR: "PFS 28,2 vs 14,8 mois · OS HR 0,675 (immature) · Abémaciclib 150 mg ×2" · EN: "PFS 28.2 vs 14.8 months · OS HR 0.675 (immature) · Abemaciclib 150 mg " · reason: 3-decimal HR trips the check-i18n `numeric-locale` heuristic; value + "immature" qualifier copied as-is. NB: EN string appears truncated in source ("150 mg " with no "×2") — copied verbatim, not repaired.
- `trials.brca.bylieve.res` · contains "Hyperglycémie ++ (52 %)" / EN "Marked hyperglycemia (52%)" · reason: BYLieve alpelisib hyperglycemia incidence copied verbatim; `++` intensity spelled out as "Marked" per glossary.
- `trials.*` keyResult / ebm strings across TNBC/HER2/luminal/BRCA categories carry HR, %, median-PFS/OS figures (KEYNOTE-522, CLEOPATRA, APHINITY, KATHERINE, DESTINY-Breast03/04, PALOMA-2/3, MONARCH-2/3, monarchE, MONALEESA-2/3/7, OlympiA, OlympiAD, EMBRACA) · reason: bulk trial efficacy claims extracted verbatim; not individually re-verified against primary publications.
- `reference.esmo.s1.i1` · FR: "OS HR 0,64 (DESTINY-Breast03)" · EN: "OS HR 0.64 (DESTINY-Breast03)" · reason: DESTINY-Breast03 OS HR copied verbatim.
- `reference.nccn.s4.i0` / `reference.esmo.*` · reason: guideline bullet points with embedded thresholds (RS < 26, Ki67, LVEF < 50%, QTcF > 500 ms, discordance ~20%) copied verbatim; not re-verified.

### Doses / thresholds / interaction severities copied verbatim

- `drugInteractions.cyp3a4.i3e` · FR: "Augmente AUC palbociclib × 3,7 → neutropénie sévère" · EN: "Increases palbociclib AUC × 3.7 → severe neutropenia" · reason: ketoconazole/itraconazole AUC-fold-increase figure copied verbatim.
- `drugInteractions.cyp3a4.n1e` · FR: "Réduit AUC palbociclib de 85 %" · EN: "Reduces palbociclib AUC by 85%" · reason: rifampin AUC-reduction figure copied verbatim.
- `drugInteractions.cyp3a4.abemaAlert` · FR: "réduire à 100 mg × 2/j (dose adulte pleine : 150 mg × 2/j)" · EN: "reduce to 100 mg twice daily (full adult dose: 150 mg twice daily)" · reason: abemaciclib dose-adjustment values copied verbatim.
- `drugInteractions.cyp2d6.r1e` · FR: "endoxifène -64 %" · EN: "endoxifen -64%" · reason: paroxetine endoxifen-reduction figure copied verbatim.
- `drugInteractions.cyp2d6.rec1d` · FR: "Venlafaxine 37,5–75 mg/j" · EN: "Venlafaxine 37.5–75 mg/day" · reason: dose range copied verbatim.
- `drugInteractions.aiTable.r3e` · FR: "Réduit AUC létrozole 37 %" · EN: "Reduces letrozole AUC 37%" · reason: rifampin/letrozole AUC-reduction figure copied verbatim.
- `drugInteractions.tamox.*` / `aiTable.*` / `cyp3a4.i*` / `cyp2d6.r*` `action` discriminants (`CI` / `Éviter` / `Précaution` / `OK`) · reason: interaction severity grades are DATA — kept as raw `RLevel` discriminants; only the badge label is localized via `severityLabel()`. Grades themselves copied verbatim, never re-graded.
- `drugInteractions.urg.u1a`–`u6a` · reason: emergency-action strings carry drug substitutions and monitoring intervals (weekly INR, ECG, corticosteroid regimens) — copied verbatim.
- `adverseEffects.*` r*m management strings (palbo/ribo/abema/tam/ai/ofs/tras/tdxd/tuca/pembro/irae) · reason: dose-hold/reduction thresholds, corticosteroid mg/kg regimens, monitoring frequencies and grade cut-offs copied verbatim; `grade` GradeColor values ('1'–'4') kept as DATA.
- `reference.sec.protocols.r1v` · FR: "Docétaxel 75 mg/m² + Cyclophosphamide 600 mg/m²" · EN: same INN, US spelling · reason: regimen doses copied verbatim.
- `reference.sec.birads.r*r` / `reference.sec.ajcc_stages.r*r` · risk bands ("0%", "<2%", "2-10%", "≥95%", "~99 %"…) · reason: BI-RADS malignancy-risk bands and per-stage 5-year OS estimates copied verbatim, not verified.

---

## utils/exportPDF.ts (PDF / RCP / text report generators)

No dose, threshold, eligibility criterion, interaction severity or trial claim is
authored in this file — all clinical content is interpolated verbatim from
`SavedCase` / `ClinicalResult` (`result.reference`, `e.name`, `e.indication`,
`item.title`, `item.details`, `p.period`, `p.interval`, `p.doctorTasks`,
`p.patientAlerts`, `result.notes`, `result.imagingManagement`) and was left
untouched. Only presentational chrome was routed through `t()`.

### Translation choices to confirm (wording only — no clinical data)

- `exportPdf.cat.biology` · FR "Biologie" → EN "Laboratory" · reason: the exam-category label; "Biologie" here means lab/blood work, not "Biology". Confirm preferred term ("Laboratory" vs "Blood work" vs "Biology").
- `exportPdf.rcp.header` / `rcp.sec*` / `badge.rcpRequired` / `text.rcpLine` · FR uses "RCP" / "Réunion de Concertation Pluridisciplinaire" → EN rendered as "MDT" / "multidisciplinary team meeting" following the existing en.ts convention (e.g. `result.rcpRequired = 'MDT presentation required'`, `stagingTnm.disclaimer`). Confirm MDT is the intended house term throughout the PDF.
- `exportPdf.dateLocale` · FR "fr-FR" → EN "en-US" · reason: drives `toLocaleDateString`/`toLocaleString`; "en-US" yields "September 09, 2026" ordering. Switch to "en-GB" if day-month order is preferred.
- `exportPdf.treat.hormone` · FR "Hormonothérapie" → EN "Endocrine therapy" (per glossary v1.1 hormonothérapie → endocrine therapy). Rendered uppercase in headings ("ENDOCRINE THERAPY").
- `exportPdf.rcp.participants` · FR "Oncologue, Chirurgien, Radiothérapeute, Anatomopathologiste, Radiologue, Biologiste" → EN "Oncologist, Surgeon, Radiation oncologist, Pathologist, Radiologist, Biologist" · reason: RCP attendee list; confirm role names match local usage.
- `exportPdf.badge.highRisk` / `badge.under40` / `text.youngLine` carry the "&lt; 40 ans" / "&lt; 40 years" age cut-off — this is a fixed UI label, not a computed threshold; `result.youngPatientRisk` (the boolean that gates it) is computed upstream and unchanged.

---

## Batch 5 — oncology-emergency / stage-calculator / stragglers (2026-10-16)

### Resolved by clinician rulings (applied FR + EN) — listed for final review

- `oncologyEmergency.smc.eval.e4` · typo fixed in FR: "Calcium émie" → "Calcémie" (ruling 1).
- `oncologyEmergency.pleural.warning` · typo fixed in FR: "expectoration de vie" → "espérance de vie" (ruling 1).
- `oncologyEmergency.hypercalcemia.treatment.t5` · "sarcélose" → "sarcoïdose" in FR (ruling 1; context = causes of hypercalcemia → corticosteroid-responsive).
- `oncologyEmergency.smc.treatment.t1` · now FR "Dexaméthasone 10 mg IV en bolus, puis 4 mg toutes les 6 h (16 mg/j)" / EN "Dexamethasone 10 mg IV bolus, then 4 mg every 6 hours (16 mg/day)" (ruling 2).
- `oncologyEmergency.thrombosis.warning` · "intervalle QT si apixaban" removed — the item was attributed to apixaban itself, not a co-prescribed drug (ruling 4).
- `oncologyEmergency.sepsis.eval.e4` · FR "PCR" = CRP — approved (ruling 5).
- `oncologyEmergency.pericardial.treatment.t3` · now FR "Fenêtre péricardique sous-xiphoïdienne si épanchement récidivant" / EN "Subxiphoid pericardial window if recurrent effusion" (ruling 6).
- `stageCalculator.iib.kp3` · **FOR FINAL REVIEW** — replaced (ruling 7): EN "cN0: SLNB; if 1–2 positive SLNs with breast-conserving surgery + whole-breast RT, ALND can be omitted (Z0011) or replaced by axillary RT (AMAROS); otherwise ALND" / FR "cN0 : ganglion sentinelle ; si 1–2 GS positifs avec chirurgie conservatrice + RT du sein entier, le curage peut être omis (Z0011) ou remplacé par une RT axillaire (AMAROS) ; sinon curage axillaire". NB: this key sits in the IIB card, which also covers cT2N1 patients — the new text speaks only to cN0; confirm that is intended.
- `stageCalculator.prognosis5yr` display · EN strips the space before `%` at display time via `stageCalculator.pctSuffix` (ruling 9; one-line change in the screen).

### DECISION NEEDED

- `oncologyEmergency.hypercalcemia.eval.e1` · now FR "Calcium corrigé (mmol/L) = Ca mesuré + 0,02 × (40 – albumine g/L) — hypercalcémie si > 2,6 mmol/L" / EN "Corrected calcium (mmol/L) = measured Ca + 0.02 × (40 − albumin g/L) — hypercalcemia if > 2.6 mmol/L" (ruling 3). Display unit chosen: **mmol/L** (alternative: mg/L, common in Moroccan labs). The next line (`eval.e2`, "> 3.5 mmol/L = absolute emergency") and `treatment.t3` were already mmol/L and were left unchanged. Confirm the unit.

### SUSPECTED SOURCE ERROR — left as-is (no ruling)

- `stageCalculator.iv.kp5` · FR: "Dépistage métastases cérébrales (IRM cérébrale si HER2+ ou TNBC)" · reason: routine brain-MRI screening in asymptomatic MBC is not uniformly recommended by guidelines.
- `oncologyEmergency.pleural.treatment.t2` vs `pleural.prognosis` · "80–90% efficacy" vs "90% success at 1 month" — internally inconsistent figures.
- `oncologyEmergency.pleural.treatment.t3` · "drain pleural à domicile (PleurX) ou cathéter à domicile" names the same device twice.

### Doses / thresholds / trial-style claims copied verbatim

- `oncologyEmergency.smc.eval.e2` (MRI within 24 h), `smc.treatment.t2` (20 Gy/5 fr or 30 Gy/10 fr, start < 24 h), `smc.warning` (delay > 48 h → irreversible paraplegia), `smc.prognosis` (motor recovery 80% if ambulatory) · reason: timing windows, RT fractionation, and outcome figure.
- `oncologyEmergency.hypercalcemia.treatment.t1`–`t4` (NaCl 0.9% 3–4 L/day; zoledronic acid 4 mg over 15 min; ibandronate 6 mg; calcitonin 4–8 IU/kg; denosumab 120 mg SC), `hypercalcemia.warning` (urine output > 2 L/day, electrolytes q12h), `hypercalcemia.prognosis` (normalizes in 2–4 days) · reason: doses and monitoring thresholds.
- `oncologyEmergency.pleural.treatment.t2` (talc 4–5 g, 80–90% efficacy) vs `pleural.prognosis` (90% success at 1 month) · reason: efficacy figures; the two differ slightly.
- `oncologyEmergency.thrombosis.treatment.t1`–`t4` (enoxaparin 1 mg/kg BID; fondaparinux 7.5 mg daily; apixaban 10 mg BID × 7 d → 5 mg BID; rivaroxaban 15 mg BID × 21 d → 20 mg daily), `thrombosis.prognosis` (DVT recurrence 30% at 10 years) · reason: anticoagulant doses and recurrence claim. NB: fondaparinux 7.5 mg is the 50–100 kg band only.
- `oncologyEmergency.sepsis.eval.e1`/`e2` (fever > 38.3°C once / > 38.0°C twice 1 h apart; ANC < 500 or < 1,000 falling), `sepsis.treatment.t1`–`t3` (cefepime 2 g TID; pip-tazo 4.5 g QID; vancomycin 1 g BID; filgrastim 300 μg daily if > 7 days), `sepsis.prognosis` (mortality 5–10% early vs 50% if > 24 h delay) · reason: FN definitions, antibiotic doses, mortality claim. `3×/j → TID`, `4×/j → QID` approved and added to glossary v1.2.
- `oncologyEmergency.pericardial.eval.e1` (pulsus paradoxus > 10 mmHg), `pericardial.treatment.t1`/`t2` (within 1 h; catheter 1–2 days), `pericardial.prognosis` (90% immediate recovery) · reason: thresholds and outcome figure.
- `stageCalculator.*.kp*` (PMRT "required" / "Grade A", NAC indications, ALND levels I–II, Oncotype DX / MammaPrint for HR+ HER2− N0, "10-year survival > 90%") and the `prognosis5yr` literals (`~ 99 %` … `~ 28 %`, SEER, kept as DATA) · reason: stage-by-stage recommendations and survival estimates; not verified. Note the per-stage 5-year OS figures duplicate `stagingTnm` `sg5` and `reference.sec.ajcc_stages.r*r`.
- `stageCalculator.iv.kp5` · FR: "Dépistage métastases cérébrales (IRM cérébrale si HER2+ ou TNBC)" · reason: routine brain-MRI screening in asymptomatic MBC is not uniformly recommended.
