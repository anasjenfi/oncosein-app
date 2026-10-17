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

---

## Batch 6 — tdm1-calculator / breast-reconstruction / cardiotoxicity / cdk46-metastatic-calculator / radiotherapy (2026-10-16)

### `app/tdm1-calculator.tsx` (`tdm1Calc.*`)

- SUSPECTED SOURCE ERROR · `tdm1Calc.compute.neratinibAdjuvantEtenduExtenet` · FR: "Nératinib adjuvant étendu (ExteNET) : HER2+ RH+ HR− après 1 an trastuzumab" · EN: "… HER2+ HR+ HR− after 1 year of trastuzumab" · reason: "RH+ HR−" is self-contradictory (RH = HR); ExteNET's benefit was in HR+ disease. Translated literally.
- SUSPECTED SOURCE ERROR · LVEF thresholds inconsistent within the screen: `compute.fevg45OuDysfonction` / `compute.katherineVonMinckwitzNejm2` say exclusion at **LVEF < 45%**, while the input options (`ui.fevg50Normale` / `ui.fevg50OuDysfonction`) split at **50%**, and `compute.trastuzumabIvSeulSi` treats 45–49% separately. The `lvef` input is binary (≥ 50 / < 50), so a 45–49% patient is routed to the "< 45%" contraindication card. Logic not touched.
- Trial claims copied verbatim: 3-year iDFS 88.3% vs 77.0% (Δ 11.3 → EN "percentage points" per glossary §1), iDFS HR 0.50 (95% CI 0.39–0.64, p < 0.001), 7-year OS HR 0.66 "final analysis, ESMO 2023", APHINITY iDFS HR 0.72 (pN+ or HR−), KAITLIN "no benefit".
- Doses / thresholds copied verbatim: T-DM1 3.6 mg/kg q3w × 14 cycles (≈ 42 weeks); reductions 3.0 → 2.4 mg/kg, discontinue at 3rd; hold if platelets < 75,000/μL; AST/ALT grade 2 → level −1, grade ≥ 3 interrupt; start ≤ 12 weeks post-surgery; actual body weight if ≤ 100 kg; LVEF monitoring months 3, 6, 12.
- Wording choice: "RCP du médicament" (Résumé des Caractéristiques du Produit) → "the drug's prescribing information" (not MDT).

### `app/breast-reconstruction.tsx` (`breastRecon.*`)

- SUSPECTED SOURCE ERROR · `breastRecon.ui.mastectomieDeProprete…` (CI absolue row, T4d) · FR: "Mastectomie de propreté possible mais reconstruction différée minimum 2 ans" · EN: "Toilet mastectomy possible, but reconstruction delayed for at least 2 years" · reason: in inflammatory carcinoma the standard surgery after NAC is a modified radical mastectomy, not a "toilet" (palliative) mastectomy; the 2-year delay is also not a uniform guideline figure. Translated literally.
- DECISION NEEDED · `breastRecon.ui.seinDePetitVolume…` · FR "Reconstruction partielle post-QT" · EN rendered "after quadrantectomy" (QT read as quadrantectomie in a surgical context, not chimiothérapie). Confirm.
- Figures copied verbatim: capsular contracture grade III–IV × 4 after RT on implant; degraded aesthetic outcome in 40–60% of irradiated patients; implant failure × 3 with active smoking; smoking cessation ≥ 4–6 weeks; HbA1c > 8% (relative CI) vs target < 7.5%; BMI > 35 (relative CI) vs ideal < 30; albumin > 35 g/L; chemo start ≤ 6 weeks after reconstruction; RT completed > 12 months for delayed reconstruction; oncoplastic grades by excised volume (< 20%, 20–50%).
- Wording: "La symétrie est un droit … est remboursée" kept (local reimbursement statement — may not apply to US readers).

### `app/cardiotoxicity.tsx` (`cardiotox.*`)

- SUSPECTED SOURCE ERROR · `cardiotox.ui.eviterMedicamentsAllongeantLe` · "ondansétron > 32 mg IV" vs `cardiotox.ui.ondansetron16MgIv` "Ondansétron > 16 mg IV" on the same screen · reason: the FDA single-IV-dose limit is 16 mg (32 mg IV was withdrawn for QT prolongation); the two figures disagree.
- SUSPECTED SOURCE ERROR · `cardiotox.ui.statinesEffetCardioprotecteurDocumente` · "Statines … (études PREVENT, OVERCOME)" · reason: OVERCOME tested enalapril + carvedilol, not a statin.
- Thresholds copied verbatim: normal LVEF ≥ 55%; significant drop ≥ 10 points; temporary interruption < 50%; permanent discontinuation < 40%; LVEF 40–49% with ≥ 10-point drop → interrupt, reassess 4–6 weeks, resume if ≥ 50%; ACE inhibitor if LVEF < 50%, beta-blocker if < 45%; T-DXd echo every 2 cycles if baseline LVEF < 60%, else every 4.
- Anthracycline figures copied verbatim: doxorubicin < 360 mg/m², epirubicin < 900 mg/m²; risk ~7% at 360 mg/m² and ~26% at 550 mg/m².
- QTc thresholds copied verbatim: QTcF normal ≤ 450 ms (men) / ≤ 470 ms (women); ribociclib baseline ≤ 450 ms, interrupt 481–500 ms, discontinue > 500 ms or > 60 ms increase; ECG at C1D15, C2 start, then every 2 cycles; tucatinib QTc prolongation < 1% monotherapy; citalopram > 20 mg, escitalopram > 10 mg.
- Doses copied verbatim: enalapril 2.5 → 10 mg/day; carvedilol 3.125 → 12.5 mg BID (`× 2/j` → BID).
- HFA-ICOS risk factors (BMI > 30, GFR < 60, alcohol > 14 units/week, stroke/TIA < 12 months, age ≥ 65) and risk-category criteria copied verbatim.

### `app/cdk46-metastatic-calculator.tsx` (`cdk46Met.*`)

- SUSPECTED SOURCE ERROR · `cdk46Met.computeResult.her2RhAbemaciclibFulvestrant` · FR: "… Abemaciclib + fulvestrant possible en monTrAL …" · reason: no trial named "monTrAL" is known; the abemaciclib + trastuzumab ± fulvestrant HER2+ trial is monarcHER. Copied verbatim.
- SUSPECTED SOURCE ERROR · abemaciclib OS: `cdk46Met.buildFirstLineDrugs` card "OS HR 0,75 (ESMO 2023, p = 0,0137)" and hero tile "Abemaciclib OS HR 0,75" · reason: the MONARCH 3 final OS was HR 0.804 (not significant), which the `trials.luminal.monarch3.res` key already states (commit 085e486). The two screens now disagree.
- SUSPECTED SOURCE ERROR · `cdk46Met.computeResult.elacestrantEmeraldDegradeurEr` · "OS HR 0,75 dans ESR1-muté" · reason: EMERALD's reported benefit in ESR1-mutated disease was PFS (HR ≈ 0.55); OS was not reported as significant.
- SUSPECTED SOURCE ERROR · `cdk46Met.computeResult.capivasertibFulvestrantCapitello291` / `…SiAkt1Mute` · eligibility given as "AKT1 muté ou PTEN perdu" · reason: CAPItello-291's altered population was PIK3CA/AKT1/PTEN; PIK3CA is omitted.
- DECISION NEEDED · `cdk46Met.ui.inavolisibPalbociclibFulvestrant…` "en attente approbation EMA" · reason: time-sensitive regulatory status; may be outdated.
- Trial figures copied verbatim: MONALEESA-2 PFS HR 0.56 (25.3 vs 16.0), OS HR 0.76 (63.9 vs 51.4); MONALEESA-7 PFS HR 0.55, OS HR 0.71; MONALEESA-3 PFS HR 0.59 (20.5 vs 12.8), OS HR 0.72 (53.7 vs 41.5); MONARCH 3 PFS HR 0.54 (28.2 vs 14.8); MONARCH 2 PFS HR 0.55 (16.4 vs 9.3), OS HR 0.76 (46.7 vs 37.3); PALOMA-2 PFS HR 0.58 (27.6 vs 14.5); PALOMA-3 PFS HR 0.53 (9.5 vs 4.6; published HR 0.46), OS HR 0.81 NS; SOLAR-1 PFS HR 0.65; CAPItello-291 PFS HR 0.50; INAVO120 PFS HR 0.43; AE rates (neutropenia 57–66%, diarrhea 9–13%).
- Doses / thresholds copied verbatim: letrozole 2.5 mg/day, anastrozole 1 mg/day, goserelin 3.6 mg SC q28d, fulvestrant 500 mg IM D1/D15/D1 (2 × 2.5 mL), elacestrant 345 mg/day, alpelisib 300 mg/day; QTc > 480 ms hold / > 500 ms discontinue; hold if platelets < 50,000/μL or ANC < 1,000/μL grade 4.

### `app/radiotherapy.tsx` (`radiotherapy.*`)

- SUSPECTED SOURCE ERROR · `radiotherapy.ui.leBoostReduitLe` · "Le boost réduit le risque de rechute locale de 50 % supplémentaire" · reason: EORTC 22881 showed a ~35% relative reduction (HR ≈ 0.65), not 50%.
- SUSPECTED SOURCE ERROR · `radiotherapy.ui.ciAbsolueGrossesseSurtout` · lists active lupus and scleroderma as **absolute** contraindications · reason: most guidelines class active connective tissue disease as a relative contraindication (the next row, `maladieConnectiveActivePrudence`, already says "prudence").
- Trial / outcome claims copied verbatim: whole-breast RT reduces local recurrence by ~70%; PMRT −50–60% locoregional recurrence, survival +5–10%; EORTC 22922 IMN OS +1.6%.
- Doses copied verbatim: FAST-Forward 26 Gy/5 fx; START B 40 Gy/15 fx; conventional 50 Gy/25 fx; IMPORT LOW 36–40 Gy partial; boost 16 Gy/8 fx (total 66 Gy), 10–16 Gy/4–8 fx after hypofractionation, SIB 48–50 + 57–60 Gy; chest wall 40–50 Gy, chest wall boost +10–16 Gy (R1); boost CTV margin 1.5–2 cm; close margins < 2 mm.
- OAR constraints copied verbatim: heart Dmean < 4–8 Gy, V20 < 10%, V5 < 30%; ipsilateral lung V20 < 20%, V10 < 35%; contralateral breast Dmean < 3 Gy; spinal cord Dmax < 45 Gy; brachial plexus Dmax < 60 Gy; thyroid Dmean < 25 Gy.
- Timing copied verbatim: RT ≤ 8 weeks after breast-conserving surgery; hold CDK4/6i during RT; avoid concurrent capecitabine.
- Wording: "CBS gauche" → "left-sided breast cancer"; "Nœuds SCL niveaux I–III axillaires" kept as "SCL nodes: axillary levels I–III" (verbatim structure).
- Not translated (DATA): tab names `TABS = ['Indications', 'Doses', 'Post-NAC', 'Volumes']` are both discriminants and labels; identical in English.

---

## Batch 7 — pembrolizumab-calculator / capecitabine-calculator / male-breast-cancer / olaparib-calculator / tnbc-hub (2026-10-16)

### `app/pembrolizumab-calculator.tsx` (`pembroCalc.*`)

- SUSPECTED SOURCE ERROR · "Tout irAE grade ≥ 3 : arrêt définitif + corticothérapie 1–2 mg/kg/j méthylprednisolone" · reason: same issue as BATCH4_CORRECTIONS #12 (grade 3 = withhold; permanent discontinuation for grade 4, or grade 3 myocarditis/neurologic/ocular). Translated literally.
- SUSPECTED SOURCE ERROR · "Pneumopathie interstitielle : … → arrêt si grade ≥ 2" · reason: per label, grade 2 pneumonitis = withhold; permanent discontinuation for grade 3–4 or recurrent grade 2. "arrêt" rendered "stop" (ambiguous between hold and discontinue).
- SUSPECTED SOURCE ERROR · "+ Paclitaxel 80 mg/m² IV hebdomadaire (3 sem/4)" · reason: KEYNOTE-522 gave paclitaxel weekly × 12 without a week off; "3 wk/4" is not the trial schedule.
- DECISION NEEDED · "Triple négatif = RE− ET RP− (seuil ≤ 1 % recommandé)" · reason: ER/PR negativity is usually defined as < 1% (1–10% = ER-low); "≤ 1%" includes the 1% value.
- Trial claims copied verbatim: pCR 64.8% vs 51.2% (Δ +13.6 → "percentage points"); EFS HR 0.63 (95% CI 0.48–0.82, p < 0.001); 5-year OS HR 0.66 (p = 0.003; published p = 0.002); "EFS benefit maintained in both response groups"; "consistent regardless of PD-L1"; KEYNOTE-355 CPS ≥ 10.
- Doses copied verbatim: pembrolizumab 200 mg Q3W (8 neoadjuvant + 9 adjuvant ≈ 17 cycles = 1 year); paclitaxel 80 mg/m² weekly; carboplatin AUC 5 Q3W or AUC 1.5 weekly; doxorubicin 60 mg/m² or epirubicin 90 mg/m² + cyclophosphamide 600 mg/m² Q3W; methylprednisolone 1–2 mg/kg/day; prednisone ≤ / > 10 mg/day threshold; contraception 4 months after.
- Eligibility copied verbatim: cT1c N+ or cT2–4 any N; ECOG PS 0–1; autoimmune disease exclusion.
- Wording: "hors-AMM" → "off-label"; "PR" (polyarthrite rhumatoïde) → RA; "MICI" → IBD.

### `app/capecitabine-calculator.tsx` (`capeCalc.*`)

- SUSPECTED SOURCE ERROR · CrCl band boundaries disagree: dose-reduction text says "CrCl 30–50 mL/min : réduction de dose à 75%", while the live CrCl label uses `crcl >= 51 ? 'Normale (dose pleine)'` — a CrCl of exactly 50.x–51 falls in neither band as worded. Logic not touched.
- SUSPECTED SOURCE ERROR · "CREATE-X : anthracycline ± taxane chez 74% des patientes, tous les patients avaient des taxanes" · reason: internally contradictory ("± taxane" vs "all had taxanes").
- DECISION NEEDED · "Si radiochimiothérapie prévue : capécitabine … en radiosensibilisation (825 mg/m² × 2/j en continu)" vs the radiotherapy screen ("Capécitabine + RT sein : Éviter") · reason: the two screens give opposite advice on concurrent capecitabine + RT.
- Trial claims copied verbatim: CREATE-X DFS HR 0.58, OS HR 0.41 (TNBC subgroup); HR+ subgroup DFS HR 0.79 (95% CI 0.58–1.08); CBCSG010 DFS HR 0.64; OlympiA OS HR 0.68; KATHERINE HR 0.50.
- Doses / thresholds copied verbatim: 1250 mg/m² BID D1–14 q21d × 8 cycles (6 months), 1000 mg/m² BID alternative, 75% dose for CrCl 30–50, contraindicated < 30 mL/min, ~70% renal elimination, 825 mg/m² BID with RT, diarrhea grade 2 → −25%, contraception ≥ 6 months after; CPS-EG ≥ 3 threshold.
- Wording: "selon RCP" / "par RCP" in the renal-dose lines read as Résumé des Caractéristiques du Produit → "per the prescribing information" (not MDT); "AVK" → VKAs.

### `app/male-breast-cancer.tsx` (`maleBc.*`)

- Typo fixed in FR (ruling 1): the references line was JSX text containing a literal backslash (`l\'homme` rendered as "l\'homme" on screen) → now "l'homme".
- Figures copied verbatim: ~1% of breast cancers; incidence 1/100,000 men/year; median age 65–68; gBRCA2 in 10–15%; BRCA2 male breast cancer risk 5–10%; Klinefelter risk × 20–50; ILC < 2%; IDC 90%+; 80–90% HR+; TNBC 5–10%; HER2+ 5–15%; testes produce ~20% of estrogens; tamoxifen ~30% recurrence reduction; erectile dysfunction 15–30%; daughters of gBRCA2 carriers 45–65% breast cancer risk; PSA > 3 ng/mL referral.
- Doses copied verbatim: tamoxifen 20 mg/day × 5–10 years; goserelin 3.6 mg SC q28d; olaparib 300 mg BID; zoledronic acid 4 mg IV every 6 months; RT 50 Gy/25 fr; screening PSA from age 40, MRI for daughters from 30; DEXA at 2 and 5 years; chemo delay ≤ 2–3 weeks for sperm banking.
- Wording: "CECOS" kept with an explanatory gloss ("French national sperm and egg banking network"); "INCA" → "INCa" (Institut national du cancer); "Référentiel Marocain ALD39" → "Moroccan National Guideline ALD39" (same rendering as `toxicityScreen.footer`, still DECISION NEEDED from bulk batch).

### `app/olaparib-calculator.tsx` (`olaparibCalc.*`)

- SUSPECTED SOURCE ERROR · "Critère OlympiA rempli — réduction du risque de récidive invasive de 42% (HR 0,57)" (TNBC non-pCR card) · reason: elsewhere on the same screen invasive-recurrence HR is 0.58 (42%) and distant-metastasis HR is 0.57 (43%); this line pairs 42% with 0.57.
- DECISION NEEDED · "privilégier Olaparib (OS démontrée vs absence données OS monarchE)" and "absence de données OS pour abemaciclib adjuvant à ce jour" · reason: time-sensitive claim — monarchE OS results have since been reported; confirm current wording.
- DECISION NEEDED · "Test BRCA … systématique : TN < 60 ans, tous RH+ N+ avec indication chimio" · reason: testing criteria differ by guideline (NCCN tests all TNBC regardless of age; OlympiA-eligibility testing for HR+ is usually ≥ 4 N+ or CPS-EG ≥ 3).
- Trial claims copied verbatim: OlympiA iDFS HR 0.58 (−42%), DDFS HR 0.57 (−43%), OS HR 0.68 at 4 years (p = 0.009); TNBC adjuvant threshold pT2+ or ≥ pN1; HR+ adjuvant threshold ≥ 4 N+; HR+ neoadjuvant non-pCR CPS-EG ≥ 3.
- Doses copied verbatim: olaparib 300 mg BID × 12 months, after chemo and RT; genetics referral within < 4 weeks if chemo planned.

### `app/tnbc-hub.tsx` (`tnbcHub.*`)

- Typos fixed in FR (ruling 1): "Stade II–III confiré" → "confirmé"; "quelque soit CPS" → "quel que soit le CPS".
- SUSPECTED SOURCE ERROR · T-DXd dose line "T-DXd 5,4 mg/kg IV **q3j**" → EN rendered faithfully as "q3d" (every 3 days) · reason: T-DXd is given every 3 weeks (q3w / q3sem). **Dangerous as written — fix before release.**
- SUSPECTED SOURCE ERROR · DESTINY-Breast06 cards ("2ème Ligne — T-DXd (DESTINY-Breast06) : HER2-Ultralow/Low TN", "DB06 — TN HER2-low/ultralow vs chimio", "Inclut TN contrairement à DB04 (exclusion TN)") · reason: DB06 enrolled HR+ (chemo-naive) patients only — TNBC was excluded; DB04 included a small HR− cohort. The screen inverts this.
- SUSPECTED SOURCE ERROR · GeparNuevo figures inconsistent on the same screen: Row "pCR 58 % vs 41 %" vs StatRow "53,4 % / 44,2 % (+9,2 pts)"; regimen "Durvalumab 750 mg q2w … (×8)" (trial: 1.5 g q4w, nab-paclitaxel × 12); "DFS : tendance positive mais pas encore significative" (trial reported a significant iDFS/OS benefit).
- SUSPECTED SOURCE ERROR · "Bénéfice platine NéoALLTO / GeparSixto" · reason: NeoALTTO was a HER2+ lapatinib trial; TNBC platinum trials are GeparSixto, CALGB 40603, BrighTNess.
- SUSPECTED SOURCE ERROR · KEYNOTE-522 eligibility "T2N0 (≥ 2 cm), T1c N+ ou T2-4 N0-3" · reason: the trial enrolled T1c N1–2 or T2–4 N0–2 (N3 not stated as included); T2 is > 2 cm.
- SUSPECTED SOURCE ERROR · "FDA a étendu à CPS ≥ 1 (HR 0,73 PFS)" · reason: FDA approval for KEYNOTE-355 is CPS ≥ 10.
- SUSPECTED SOURCE ERROR · Olaparib StatRow "Durée : 1–2 ans" vs OlympiA 1 year (and "1 an minimum" on the next row).
- SUSPECTED SOURCE ERROR · "Vinorelbine … 60–80 mg PO hebdomadaire" · reason: oral vinorelbine is dosed in mg/m² (60–80 mg/m²).
- SUSPECTED SOURCE ERROR · "Sacituzumab — EVER-132 (NCT04230109) … vs capécitabine" post-neoadjuvant · reason: the post-neoadjuvant sacituzumab trials are SASCIA / ASCENT-05; EVER-132-001 was a metastatic Asian study. Also "SWOG/EVER-132" pairing unclear.
- SUSPECTED SOURCE ERROR · "Homozygotes *28/*28 … débuter à 7,5 mg/kg" · reason: the label does not mandate a reduced starting dose for UGT1A1*28 homozygotes (monitor closely instead).
- SUSPECTED SOURCE ERROR · CREATE-X TNBC OS HR 0.52 here vs `capeCalc` "OS HR 0,41" · reason: the two screens disagree; capecitabine renal rule here "1000 mg/m² si CrCl 30–49" vs capeCalc "75% for CrCl 30–50".
- DECISION NEEDED · "Cap par prise : 1500 mg (BSA > 1,43 m²)" — meaning unclear (per-dose cap?), translated literally.
- DECISION NEEDED · time-sensitive statements: "En attente approbation EMA/FDA spécifique TN HER2-ultralow", "Résultats attendus 2025–2026".
- Trial figures copied verbatim: KEYNOTE-522 pCR 64.8 vs 51.2% (+13.6 points), EFS HR 0.63, 5-yr EFS 81.3%, OS HR 0.66; CREATE-X DFS HR 0.70 / TNBC 0.52; OlympiA iDFS 0.58, OS 0.68; KEYNOTE-355 OS HR 0.73, mOS 23.0 vs 16.1; OlympiAD PFS HR 0.58 (7.0 vs 4.2), OS HR 0.90; EMBRACA PFS HR 0.54 (8.6 vs 5.6); ASCENT OS HR 0.48 (12.1 vs 6.7), PFS HR 0.41 (5.6 vs 1.7); DB06 PFS HR 0.63; DB04 ILD G1–2 12%, G3–4 1%; EMBRACE OS HR 0.81 (0.67–0.96); sacituzumab neutropenia G3–4 51%, diarrhea G3 10%; MDS/AML < 1%.
- Doses copied verbatim: pembro 200 mg q3w (35 cycles max metastatic); paclitaxel 80 mg/m² weekly or q3w; carboplatin AUC 5 q3w / AUC 2 weekly; doxorubicin 60 + cyclophosphamide 600 mg/m²; nab-paclitaxel 100 mg/m² D1/8/15 q28d; paclitaxel 90 mg/m²; gemcitabine 1000 mg/m² + carboplatin AUC 2 D1/8 q21d; sacituzumab 10 mg/kg D1/8 q21d; talazoparib 1 mg/day; olaparib 300 mg BID; eribulin 1.25 mg/m² D1/8; capecitabine 1000–1250 mg/m² BID D1–14; vinorelbine 25 mg/m² IV weekly; prednisone 1–2 mg/kg for pneumonitis; corticosteroid exclusion > 10 mg/day.
- Not translated (DATA): none. Tab ids `neo/adj/met` unchanged; their labels/short labels are now keys.

---

## Batch 8 — brca-pathway / her2-metastatic-calculator / brain-metastasis / geriatric-breast-cancer (2026-10-16)

### `app/brca-pathway.tsx` (`brcaPathway.*`)

- SUSPECTED SOURCE ERROR · "OS HR 0,90 — tendance non significative (OlympiAD) · OS HR 0,68 (**SOLO-1** setting adjuvant)" · reason: SOLO-1 is an ovarian-cancer maintenance trial; the breast adjuvant OS HR 0.68 is OlympiA.
- SUSPECTED SOURCE ERROR · "T-DXd (DESTINY-Breast06 TN) : données préliminaires favorables en HER2-ultralow" · reason: DB06 excluded TNBC (HR+ only) — same issue as tnbcHub.
- SUSPECTED SOURCE ERROR · "PFS HR 0,43 dans sous-groupe TN (7,0 vs 4,2 mois)" · reason: reuses the overall OlympiAD medians (7.0 vs 4.2) for the TNBC subgroup.
- SUSPECTED SOURCE ERROR · TNT trial cited as "Tutt, Lancet 2018" and "Tutt, NEJM 2018" on the same screen · reason: TNT was published in Nature Medicine 2018.
- SUSPECTED SOURCE ERROR · "RECOMMANDÉ EN 1ER — AMM ESMO 2023" · reason: ESMO does not grant marketing authorizations (AMM = EMA); rendered literally as "ESMO 2023 MARKETING AUTHORIZATION".
- SUSPECTED SOURCE ERROR · "Peut être combiné à capécitabine (non-pCR TN) et au-delà du trastuzumab en parallèle" · reason: OlympiA excluded HER2+ disease; the trastuzumab clause is unclear.
- DECISION NEEDED · "Mammographie de dépistage J1 IRM (double lecture)" · "J1 IRM" is ambiguous (same day as MRI? alternating?) — rendered "on MRI day 1".
- DECISION NEEDED · "Homme BRCA2 : IRM mammaire annuelle dès 40 ans" vs `maleBc` "Mammographie annuelle controlatérale" · reason: screening modality for BRCA2 men differs between screens (NCCN: consider annual mammography from age 50).
- DECISION NEEDED · "NFS hebdomadaire les 3 premiers mois" (talazoparib) · reason: label suggests monthly CBC; confirm.
- Figures copied verbatim: BRCA1 breast 60–85% / ovarian 40–60%; BRCA2 breast 45–65% / ovarian 15–25% / male breast 5–10% / pancreas 5–10×; contralateral ~3–4%/year; BRCA1 TNBC 70–80%; BRCA2 HR+ 50%; PALB2 35–60%; BPM 90–95% risk reduction; RRSO 35–40 (BRCA1) / 40–45 (BRCA2); OlympiAD PFS HR 0.58 (7.0 vs 4.2), OS HR 0.90; EMBRACA PFS HR 0.54 (8.6 vs 5.6), OS HR 0.85; OlympiA iDFS 0.58, OS 0.68 (p = 0.009); ASCENT gBRCA OS HR 0.59; olaparib anemia G3–4 22%, nausea 58%; talazoparib anemia G3–4 39%; 50% transmission.
- Doses copied verbatim: olaparib 300 mg BID (→ 250 → 200 mg BID); talazoparib 1 mg/day (0.75 mg if GFR 30–59; 0.75 → 0.5 mg); carboplatin AUC 6 q3w or AUC 1.5–2 weekly; MRI from 30 (25), PSA from 40, CA-125 + ultrasound every 6 months.
- DATA: `'2ème'` kept as a `startsWith` styling discriminant (added to checker KNOWN_DATA); the EN sub-bullet starts with two spaces so it keeps the indented style.
- Wording: "Annexectomie prophylactique (APR)" → "risk-reducing salpingo-oophorectomy (RRSO)"; "Porteur sain" → "unaffected carrier"; `&amp;` in a JSX title became a plain "&" in both values.

### `app/her2-metastatic-calculator.tsx` (`her2Met.*`)

- Typos fixed in FR (ruling 1): "après 1 ligne de chimo" → "chimio"; "Eviter IMP3A4 forts" → "Éviter inhibiteurs CYP3A4 forts".
- SUSPECTED SOURCE ERROR · T-DXd ILD management (3 places: DB03 2nd-line card, 3rd-line card, DB04 card): "Grade 1 … poursuivre / sans interruption" and "Grade 2 : interrompre + corticoïdes" · reason: per the T-DXd label, grade 1 ILD = interrupt until resolved; **grade ≥ 2 = permanently discontinue**. As written the screen allows rechallenge after grade 2. **Clinically significant.**
- SUSPECTED SOURCE ERROR · "ILD grade ≥ 2 : 10,5 %" (DB03) and "ILD grade ≥ 2 : 12,1 %" (DB04) · reason: 10.5% / 12.1% are any-grade ILD rates, not grade ≥ 2.
- SUSPECTED SOURCE ERROR · "Diarrhée (41 % grade 3)" (tucatinib, 3rd-line card) · reason: HER2CLIMB grade ≥ 3 diarrhea was ~13%; the 2nd-line card gives no such figure.
- SUSPECTED SOURCE ERROR · "Le taux IHC 2+ FISH- représente ~40 % des cancers du sein" · reason: ~40–55% is usually quoted for HER2-low overall (IHC 1+ and 2+/ISH−), not IHC 2+ alone.
- DECISION NEEDED · "AMM EMA août 2023" (T-DXd HER2-low) · reason: EMA approval for HER2-low was January 2023.
- Trial figures copied verbatim: CLEOPATRA PFS HR 0.62 (18.7 vs 12.4), OS HR 0.68 (57.1 vs 40.8, +16.3 months); PERUSE median PFS 23.0; HER2CLIMB PFS HR 0.54 (7.8 vs 5.6), OS HR 0.66 (21.9 vs 17.4), brain PFS HR 0.48, OS HR 0.58; DB03 PFS HR 0.28 (28.8 vs 6.8), OS HR 0.64 (p = 0.0037); EMILIA PFS HR 0.65 (9.6 vs 6.4), OS HR 0.68 (30.9 vs 25.1); NALA PFS HR 0.76 (8.8 vs 6.6); EGF100151 PFS HR 0.49 (6.2 vs 4.3); DB04 PFS HR 0.51 / 0.46, OS HR 0.64 / 0.46 (HR− OS published 0.48); ASCENT OS HR 0.59; T-DM1 thrombocytopenia G3–4 13%; neratinib G3 diarrhea 24%; tucatinib G3 hepatotoxicity 5%.
- Doses copied verbatim: pertuzumab 840 → 420 mg, trastuzumab 8 → 6 mg/kg Q3W; docetaxel 75–100 mg/m² × 6–8; paclitaxel 80 mg/m² D1/8/15 Q4W; tucatinib 300 mg BID (→ 250 → 200 mg BID); capecitabine 1,000 mg/m² BID D1–14 (750 mg/m² with neratinib; 2,000 mg/m²/day with lapatinib); T-DXd 5.4 mg/kg Q3W; T-DM1 3.6 → 3.0 → 2.4 mg/kg; neratinib 240 → 200 → 160 → 120 mg/day; loperamide 4 mg QID × 14 days; lapatinib 1,250 mg/day; methylprednisolone ≥ 1 mg/kg/day; ANC hold < 1,500/μL; platelets hold < 75,000/μL.

### `app/brain-metastasis.tsx` (`brainMets.*`)

- SUSPECTED SOURCE ERROR · HER2CLIMB figures differ from `her2Met`: here "PFS intracrânienne : HR 0,48 (p < 0,001) · OS global : HR 0,54 (p = 0,005)"; `her2Met` gives brain-mets PFS HR 0.48 / OS HR 0.58 and overall OS HR 0.66 · reason: published CNS-PFS HR 0.32, brain-mets OS HR 0.58, overall OS HR 0.66.
- SUSPECTED SOURCE ERROR · LANDSCAPE cited as "Lin NU, et al. — J Clin Oncol 2009" · reason: LANDSCAPE is Bachelot et al., Lancet Oncol 2013 (Lin JCO 2009 was a single-arm lapatinib study).
- SUSPECTED SOURCE ERROR · "OlympiAD / SOLO : olaparib ORR 60 % extra-cérébral" · reason: SOLO trials are ovarian; OlympiAD ORR was ~60% (59.9%).
- SUSPECTED SOURCE ERROR · "Cytarabine liposomale (DepoCyte) 50 mg IT q2S" · reason: DepoCyte was withdrawn from the market in 2017. Also "MTX 15 mg IT" (usual 10–12 mg).
- SUSPECTED SOURCE ERROR · "WBRT focale" (LMD) · reason: contradictory term (WBRT is whole-brain); likely "focal RT".
- DECISION NEEDED · PCP prophylaxis threshold "si dexaméthasone > 20 mg × 3 semaines" vs heading "si > 3 semaines de corticoïdes" · reason: thresholds usually expressed as ≥ 20 mg prednisone-equivalent for ≥ 4 weeks; the two lines disagree.
- Wording: "MC" expanded to "brain metastases" (glossary §2); "LMC" (leptomeningeal carcinomatosis) rendered "LMD" (leptomeningeal disease, US usage); "CBS" → breast cancer; "HICP" → raised ICP.
- Figures copied verbatim: brain mets 15–30% of MBC (HER2+ 30–50%, TNBC 25–35%, HR+ 15–20%); symptom frequencies (headache 50%, deficits 30–40%, seizures 20–25%); GPA bands 6 / 13 / 24 / 36 months; N0574 cognitive decline 63% vs 92%; post-op SRS local control 70–80%; HER2CLIMB 48% with brain mets, IC-ORR 47.3%; DB03 IC-ORR 63.9%; LANDSCAPE ORR 66%; NALA p = 0.043; LMD OS 4–6 months; CSF cytology sensitivity 50–70%; IT chemo response 25–35%.
- Doses copied verbatim: SRS 18–24 Gy (< 2 cm), 15–18 Gy (2–3 cm), 3–5 fractions if > 2 cm eloquent; total volume ≤ 15 cm³ for 5–10 lesions; WBRT 30 Gy/10 or 37.5 Gy/15; hippocampal dose < 9 Gy; memantine 20 mg/day × 24 weeks; dexamethasone 4 mg QID (16 mg/day) or 4 mg BID, taper 16 → 12 → 8 → 4 → 2 → 1; co-trimoxazole 480 mg daily or 960 mg 3×/week; tucatinib 300 mg BID + trastuzumab 6 mg/kg q3w + capecitabine 1000 mg/m² BID D1–14; MRI ≤ 48 h for new symptoms; RT to LMD sites 20–30 Gy.

### `app/geriatric-breast-cancer.tsx` (`geriatricBc.*`)

- Typo fixed in FR (ruling 1): "Compléments Nutritionflavor oraux" → "Compléments Nutritionnels Oraux".
- SUSPECTED SOURCE ERROR · Palbociclib card "Dose 125 mg bid → réduire si G3 neutropénie" · reason: palbociclib is 125 mg **once daily** (D1–21 q28d), not BID. **Dangerous as written.**
- SUSPECTED SOURCE ERROR · Elacestrant "OS 8,6 vs 5,0 mois (mutation ESR1)" · reason: EMERALD reported PFS, not OS; these figures match no published OS result (ESR1-mut median PFS 3.8 vs 1.9; 8.6 vs 1.9 in the ≥ 12-month CDK4/6i subgroup).
- SUSPECTED SOURCE ERROR · "BIG 1-98, ATAC : supériorité AI vs tamoxifène en OS et SSP" · reason: ATAC showed no OS difference; BIG 1-98 OS benefit was modest.
- SUSPECTED SOURCE ERROR · Primary endocrine therapy "Contrôle local inférieur à la chirurgie (recul RESPECT trial 2021)" · reason: RESPECT (JAMA Oncol / JCO 2021?) tested adjuvant trastuzumab ± chemo in older HER2+ patients — not primary endocrine therapy. Also cited in the references as "RESPECT Trial (JAMA 2021)".
- SUSPECTED SOURCE ERROR · "G-CSF prophylactique systématique recommandé (ASCO Grade 1A) pour toute patiente ≥ 65 ans recevant une chimiothérapie cytotoxique" · reason: ASCO recommends primary prophylaxis by regimen risk (≥ 20% FN, or 10–20% with age ≥ 65 as a risk factor), not for every regimen. Also "G-CSF prophylactique (AC ASCO-grade 1A ≥ 65 ans)" is garbled.
- SUSPECTED SOURCE ERROR · Olaparib "Réduire à 200 mg bid si Hb < 9 g/dL" · reason: label: hold until recovery, then 250 mg BID (first level), 200 mg BID second.
- DECISION NEEDED · Capecitabine renal rule "CrCl 30–50 mL/min (800 mg/m² bid)" here vs "1000 mg/m² bid" (same card further down) vs `capeCalc` "75%" — three different rules across screens.
- DECISION NEEDED · CDK4/6i "Débuter à 80 % de la dose standard" if G8 ≤ 14 — no labeled 80% starting dose exists for palbociclib/ribociclib/abemaciclib.
- Thresholds copied verbatim: G8 ≤ 14/17 (sensitivity 87%); ADL/IADL loss ≥ 1; CIRS-G ≥ 6 or ≥ 1 grade 4; MoCA < 26, MMSE < 24; MNA < 17 / < 24, albumin < 35 g/L, BMI < 20 / < 22; TUG > 20 s; GDS-15 ≥ 6; ≥ 5 medications; CrCl < 50 / < 30 / < 60 mL/min; LVEF < 55%, < 50% or drop > 10 points; T-score < −2.5 / < −3.5; platelets < 75 G/L; Hb < 9 g/dL; weight loss > 5% / 3 months; MoCA decline > 2 points.
- Doses copied verbatim: letrozole 2.5 mg/day, anastrozole 1 mg/day, exemestane 25 mg/day, tamoxifen 20 mg/day; abemaciclib 150 → 100 mg BID; fulvestrant 500 mg IM D1/D15/D1; calcium 1000 mg/day + vitamin D 800–1000 IU/day; zoledronic acid 5 mg/year or 4 mg every 6 months; denosumab 60 mg every 6 months; filgrastim 5 µg/kg/day D4–D13, pegfilgrastim 6 mg D2; weekly paclitaxel 80 mg/m² × 12; capecitabine 1000–1250 mg/m² BID; TC 75/600 mg/m² × 4–6; Fortimel 200 mL BID; ET 5 → 10 years.
- Trial figures copied verbatim: palbociclib G3–4 neutropenia 66%; alpelisib G3 hyperglycemia 36%, rash 9%; elacestrant nausea 35%; MONALEESA-3 OS HR 0.73; OlympiA iDFS HR 0.58; weekly paclitaxel G3–4 neutropenia 2% vs 16% (ECOG 1199); AI arthralgia 40%; pertuzumab diarrhea 60%; FN death risk × 3–5 at ≥ 70; PET response 30–50%.
- Wording: "HT1" (hormonothérapie première) → "PET" (primary endocrine therapy); "EGS" → CGA; "CNO" → ONS; "HAD" kept with expansion "hospital-at-home".

---

## Batch 9 — bone-metastasis / pregnancy-breast-cancer / followup-surveillance (2026-10-16/17)

### `app/bone-metastasis.tsx` (`boneMets.*`)

- Standing ruling 2 applied (FR + EN): spinal cord compression dexamethasone "16 mg/j IV ou PO en dose de charge · Puis 4 mg × 4/j (16 mg/j)" → FR "10 mg IV en bolus, puis 4 mg toutes les 6 h (16 mg/j)" / EN "10 mg IV bolus, then 4 mg every 6 hours (16 mg/day)"; rest of the line unchanged.
- SUSPECTED SOURCE ERROR · denosumab pivotal trial cited as "Étude 20050103 (Stopeck 2010 — Lancet)" and in references "Stopeck AT, et al. — JAMA 2010;303:1571" · reason: the breast study is 20050136 (Stopeck, J Clin Oncol 2010); 20050103 was the prostate study.
- SUSPECTED SOURCE ERROR · "Cinacalcet (Mimpara) : si PTHrP très élevé" · reason: cinacalcet acts on the calcium-sensing receptor (PTH, e.g. parathyroid carcinoma), not on PTHrP-mediated hypercalcemia.
- SUSPECTED SOURCE ERROR · "Samarium/Radium-223 (Xofigo)" · reason: Xofigo is radium-223 only; samarium-153 is Quadramet.
- DECISION NEEDED · hypercalcemia threshold here "> 2,75 mmol/L = hypercalcémie" (and severity table "Légère 2,75–3,0") vs standing ruling 3 (oncologyEmergency) "hypercalcemia > 2.6 mmol/L" · reason: two thresholds across screens; not changed here (ruling 3 was applied to the corrected-calcium formula line, which here already uses mmol/L).
- DECISION NEEDED · zoledronic acid "Nécessite CrCl > 35 mL/min" (hypercalcemia step 2) vs renal table (dose-reduced down to CrCl 30, contraindicated < 30).
- Thresholds / doses copied verbatim: ZA 4 mg IV over ≥ 15 min q4w × 12 months then q12w; renal doses 4.0 / 3.5 / 3.3 / 3.0 mg for CrCl > 60 / 50–60 / 40–49 / 30–39; creatinine rise > 0.5 mg/dL → delay; calcium 500 mg/day + vitamin D 400 IU/day; denosumab 120 mg SC q4w (D1, D8 …; D1/D8/D15 for hypercalcemia); 6-month interval to bisphosphonate after denosumab; Mirels ≥ 9 / ≥ 10; SINS ≤ 6 / 7–12 / ≥ 13; RT 8 Gy × 1, 20 Gy/5, 30 Gy/10, SBRT 24 Gy/3 or 16 Gy/1, post-op 30 Gy/10 from D14; NaCl 200–300 mL/h, urine ≥ 150 mL/h; calcitonin 4–8 IU/kg q6–12 h; amoxicillin 2–3 g/day × 3 weeks for ONJ grade 2; dexamethasone 4–8 mg/day for pain; dialysis if Ca > 4 mmol/L; dental extraction ≥ 4 weeks off agent; 4–6 weeks healing before starting.
- Figures copied verbatim: 65–75% of MBC with bone mets; first site 50%; pain 60–70%; fractures 20–25%; cord compression 5–10%; hypercalcemia 10–20%; bone scan sensitivity 90% / specificity 50–60%; CT specificity > 85%; MRI 90–95%; RT pain relief 60–80%, CR 30%; SBRT control > 90% at 2 years; ambulation 80–90% / 40–60% / < 5–10%; denosumab HR 0.82 (p = 0.01); calcitonin −0.3–0.5 mmol/L; NTX risk × 2–3.
- Wording: "IRM + déxa" → "MRI + dex" (dexamethasone); "NO rénal adjustment" (FR/EN mix) → "NO renal adjustment".

### `app/pregnancy-breast-cancer.tsx` (`pregnancyBc.*`)

- SUSPECTED SOURCE ERROR · POSITIVE "74 % des participantes ont eu un enfant vivant" (alert, card, and hero tile) · reason: in POSITIVE, 74% had at least one **pregnancy**; ~64% had at least one live birth.
- SUSPECTED SOURCE ERROR · POSITIVE "DFS HR 0,81 (95 % CI 0,57–1,15)" · reason: POSITIVE reported 3-year BCFI 8.9% vs 9.2% against an external SOFT/TEXT cohort; no randomized DFS HR — confirm the source of this HR.
- SUSPECTED SOURCE ERROR · tamoxifen card "POSITIVE trial : interruption sécurisée APRÈS accouchement et sevrage allaitement" · reason: inverted — POSITIVE interrupts ET **before** conception and resumes it after delivery/weaning.
- SUSPECTED SOURCE ERROR · POEMS "OS à 4 ans : 89 % vs 78 % (HR 0,55)" · reason: 89% vs 78% was 4-year DFS; 4-year OS was 92% vs 82%. Also "possible bénéfice oncologique en TN" — POEMS enrolled HR− (ER/PR-negative) patients.
- SUSPECTED SOURCE ERROR · PROMISE-GIM6 cited as "Lancet Oncol 2016" (card) and "Lancet Oncol 2018" (references) · reason: original JAMA 2011, long-term JAMA/JCO 2015–2018; dates disagree.
- DECISION NEEDED · "Létrozole 2,5–5 mg/j D1–7 + FSH" · reason: the Oktay protocol uses letrozole 5 mg/day throughout stimulation (not D1–7 only).
- DECISION NEEDED · fetal dose figures: bone scan "< 0,5 mGy", SLNB 99mTc "5 mGy" — the SLNB figure is higher than usually quoted (< 0.1–0.5 mGy).
- DECISION NEEDED · "Résultats définitifs à 5 ans attendus 2027" — time-sensitive.
- Thresholds copied verbatim: no chemo < 14 weeks; organogenesis D15–D56; last chemo ≥ 3 weeks before delivery; delivery ≥ 36–37 weeks (lungs mature 37); induced ≥ 34 weeks if RT needed; IUGR on chemo 15–25%; preterm birth ~5% after surgery; fetal dose limit 50 mGy, mammography < 0.03 mGy; breastfeeding ≥ 2 weeks after chemo; RT 4–6 weeks postpartum; tamoxifen washout 3 months; trastuzumab washout ≥ 7 months; olaparib ≥ 6 months; TNBC ≥ 2 years; POSITIVE ≥ 18 months ET, 518 women ≤ 42; relapse 8.9% vs 9.2%; 55% spontaneous / 45% ART; embryo 40–50% / oocyte 35–45% live birth per transfer; POI 8% vs 22% (POEMS), 8.9% vs 25.9% (PROMISE); pregnancy 10% vs 2%; goserelin 3.6 mg monthly started 1–2 weeks before chemo.
- Wording: "SA" (semaines d'aménorrhée) → "weeks"; "CAG" → PABC; "AMP" → ART; "RCIU" → IUGR; "IMG" → medical termination of pregnancy.
- DATA: tab id `'traitement'` kept (checker KNOWN_DATA); its label is now a key.

### `app/followup-surveillance.tsx` (`followup.*`)

- Typos fixed in FR (ruling 1): "veinoocclusion hepatique" → "veino-occlusion hépatique"; "Ostradiol topique vaginal" → "Estradiol topique vaginal".
- SUSPECTED SOURCE ERROR · POSITIVE cited as "Nabihi et al., NEJM 2023" (risk-profile table) · reason: POSITIVE is Partridge AH et al., NEJM 2023 (correctly cited in the references line). Also "Interruption temporaire HT 18–30 mois" reads as an 18–30-month interruption; in POSITIVE, ET was interrupted after 18–30 months of treatment, for up to 2 years.
- SUSPECTED SOURCE ERROR · "Fibrose pulmonaire post-RT : … si V20 poumon > 20 Gy" · reason: V20 is a volume percentage (e.g. V20 > 20–30%), not a dose in Gy.
- SUSPECTED SOURCE ERROR · physical-activity evidence "Holmes MV, JAMA 2005" / "Holick KA, J Clin Oncol 2008" · reason: authors are Holmes MD and Holick CN; "(WHEL, PAL trials)" — WHEL was a diet trial; the lymphedema exercise trial is PAL.
- DECISION NEEDED · "MH" in "antécédent MH ou HER2+ avancé" and "HTIC (MH symptomatic)" · reason: abbreviation unclear (brain metastases are "MC" elsewhere); kept as "MH" in EN.
- DECISION NEEDED · "Abemaciclib (monarchE) — RH+/HER2−, N+, Ki67 ≥ 20 %" · reason: monarchE cohort 1 did not require Ki-67 ≥ 20% (and the FDA restriction was later removed); `cdk46Calc` criteria may differ.
- Figures / thresholds copied verbatim: follow-up every 3–6 months years 1–5, annual after; first mammogram 6 months post-RT; MRI if lifetime risk > 20%; TNBC relapse 60–70% within 3 years; ovarian cancer risk 15–40%; ATLAS BCSM HR 0.83 / recurrence 0.84; aTTom RR 0.85 (p = 0.003); MA.17R DFS HR 0.66, OS 0.97; DATA DFS HR 0.79 (p = 0.07); IDEAL NS; menopause confirmed × 2 years before AI switch; calcium 1,000–1,200 mg/day + vitamin D 800–1,000 IU/day; ZA 4 mg every 6 months or alendronate 70 mg weekly if T < −2.5; AI arthralgia 40–50%; venlafaxine 37.5–75 mg/day; abemaciclib ALT hold > 5× ULN, stop > 20× ULN, doses 150 → 100 → 50 mg; PE ~2%; olaparib Hb < 8 g/dL; pembrolizumab hypothyroidism ~10%, diabetes ~1%, pneumonitis ~2%, TSH every 6 weeks × 1 year; T-DM1 3.6 → 3.0 → 2.4 mg/kg, LVEF < 40% or drop ≥ 10 + < 50%; weight loss > 5% / 1 month; plexopathy if axillary dose > 50 Gy; hypercalcemia > 3 mmol/L with NaCl 3–4 L/day + ZA 4 mg; dexamethasone 10 mg bolus → 4 mg q6h (consistent with ruling 2), 8–16 mg/day for brain mets; methylprednisolone 1–2 mg/kg/day; activity 150–300 min/week, relapse −30–40%, OS HR 0.72, BCSS HR 0.82; BMI > 30, fiber ≥ 25–30 g/day, omega-3 1–2 g/day, vitamin C > 1 g, vitamin D < 30 ng/mL → 1,000–2,000 IU/day, melatonin 0.5–3 mg.
- DATA: tab values `TABS = ["Calendrier", "HT & Agents", "Signaux", "Mode de vie"]` stay as discriminants; display goes through `TAB_LABEL_KEYS` → `followup.tabs.*` (the map callback variable was renamed `t` → `tb`, which also stops it shadowing the translator).

---

## Batch 10 — ctcae-grading / recurrence-decision (2026-10-17)

### `app/ctcae-grading.tsx` (`ctcae.*`)

- SUSPECTED SOURCE ERROR · neutropenia grade bands are shifted one grade vs CTCAE v5 (G1 "<1 500–1 000", G2 "<1 000–500", G3 "<500–100", G4 "<100/mm³"; CTCAE v5: G1 <LLN–1,500, G2 <1,500–1,000, G3 <1,000–500, G4 <500) · reason: confirm against the CTCAE v6.0 table before release; the management text for each grade assumes the v5 meaning (e.g. "Différer cycle si PNN < 1 G/L" at grade 3).
- SUSPECTED SOURCE ERROR · platelet bands G3 "<50 000–10 000", G4 "<10 000" vs CTCAE v5 G3 <50,000–25,000, G4 <25,000 · reason: same check against v6.0.
- SUSPECTED SOURCE ERROR · T-DXd ILD (grade 2 row and dose-reduction row): "T-DXd : reprise UNIQUEMENT si résolution complète + RCP" and "Grade 2 : PAUSE → si résolution : 5,4 → 4,4 mg/kg" · reason: per label, grade ≥ 2 ILD = permanent discontinuation of T-DXd (same issue as `her2Met`). **Clinically significant.**
- SUSPECTED SOURCE ERROR · irAE grade 2 "Prednisone 1-2 mg/kg/j" · reason: BATCH4_CORRECTIONS #11 set 0.5–1 mg/kg/day for grade 2 irAEs.
- SUSPECTED SOURCE ERROR · T-DM1 hepatotoxicity "continuer si ASAT/ALAT < 5×LLN" / "reprendre si < 5×LLN" · reason: should be ULN (upper limit); kept as "LLN" in EN.
- SUSPECTED SOURCE ERROR · ribociclib QTc > 500 ms: grade 3 management "Si reprise : dose réduite…" vs dose-reduction row "QTcF > 500 ms : ARRÊT" · reason: the two rows disagree.
- SUSPECTED SOURCE ERROR · T-DM1 thrombocytopenia "Grade 3 : 3,6 → 3,0 mg/kg" · reason: label: grade 3 = hold until ≤ grade 1, resume at the same dose; reduce one level for grade 4.
- SUSPECTED SOURCE ERROR · alpelisib hyperglycemia grade 3: "Reprise à 250 mg/j … 2ème épisode grade 3 : réduire 300 → 200 mg/j" · reason: internally inconsistent with the 300 → 250 → 200 ladder on the same card.
- SUSPECTED SOURCE ERROR · card title "Effets Immuno-Médiés (irAE) — Allergic reaction / Infusion related reaction" · reason: grade definitions are for allergic/infusion reactions, management text is for generic irAEs (colitis, hepatitis, myocarditis).
- DECISION NEEDED · capecitabine HFS grade 2 "Réduire dose (Capécitabine → 1 000 mg/m² 2×/j)" · reason: label: first grade 2 occurrence = interrupt, resume at 100%.
- DECISION NEEDED · eribulin doses 1.23 → 0.97 → 0.62 mg/m² are the EU (eribulin base) values; the US label uses 1.4 → 1.1 → 0.7 mg/m² (mesylate) — a US reader may misread them.
- Doses / thresholds copied verbatim (all reduction ladders): palbociclib 125 → 100 → 75; ribociclib 600 → 400 → 200; abemaciclib 150 → 100 → 50 BID; T-DM1 3.6 → 3.0 → 2.4; olaparib 300 → 250 → 200 BID; talazoparib 1 → 0.75 → 0.5; capecitabine 1,250 → 1,000 → 825 mg/m²; neratinib 240 → 200 → 160; lapatinib 1,250 → 1,000; sacituzumab 10 → 7.5 → 5; everolimus 10 → 5; T-DXd 5.4 → 4.4 → 3.2; paclitaxel 80 → 65 → 55; vinorelbine 25 → 20; alpelisib 300 → 250 → 200; loperamide 4 + 2 mg (max 16 mg/day); octreotide 100–150 μg TID; metoclopramide 10 mg TID; ondansetron 8 mg BID; duloxetine 30 → 60 mg; metformin 500 → 1,000 mg; prednisone 0.5–1 / 1 / 1–2 mg/kg; methylprednisolone 1–2 mg/kg, 500–1,000 mg × 3–5 days, 1 g × 3 days; infliximab 5 mg/kg; K+ > 4.0 mEq/L, Mg2+ > 0.85 mmol/L; LVEF thresholds 50 / 45 / 40%, GLS > 15%; doxorubicin ≤ 360, epirubicin ≤ 900 mg/m²; gemcitabine D8 75% if Plt 50–100; glucose bands 8.9 / 13.9 / 16.7 / 27.8 mmol/L.
- Wording: "G/L" → "× 10⁹/L"; "NAC" in the hepatotoxicity row = N-acetylcysteine (not neoadjuvant chemotherapy); "EPO" → ESA; "CGR" → packed red cells.

### `app/recurrence-decision.tsx` (`recurrence.*`)

- Typos fixed in FR (ruling 1): copy-plan text "Régimen:" → "Schéma:"; "supression ovarienne" → "suppression ovarienne".
- SUSPECTED SOURCE ERROR · "Neratinib + Capécitabine — HER2CLIMB / SUMMIT · Neratinib 240 mg/j + Capécitabine **1500 mg/m² × 2/j** · Phase II" · reason: the neratinib + capecitabine trial is NALA (phase III), capecitabine **750 mg/m² BID** (her2Met says 750). **Dose doubled — clinically significant.**
- SUSPECTED SOURCE ERROR · "Si progression sous HT : fulvestrant + éverolimus (BOLERO-2)" · reason: BOLERO-2 tested exemestane + everolimus.
- SUSPECTED SOURCE ERROR · "Combinaison anti-HER2 + HT prolonge le PFS (BOLERO-1, EGF104900)" · reason: BOLERO-1 = everolimus + trastuzumab/paclitaxel; EGF104900 = lapatinib + trastuzumab; HER2+/HR+ ET-combination trials are TAnDEM, eLEcTRA, EGF30008, PERTAIN.
- SUSPECTED SOURCE ERROR · PALOMA-2 "OS HR 0,78 (22,4 mois médiane)" · reason: PALOMA-2 final OS was HR 0.956 (NS; 53.9 vs 51.2 months).
- SUSPECTED SOURCE ERROR · KEYNOTE-355 "OS HR 0,67" · reason: published OS HR 0.73 (CPS ≥ 10); tnbcHub and her2Met say 0.73.
- SUSPECTED SOURCE ERROR · DESTINY-Breast03 "HR 0,33" here vs 0.28 in her2Met · reason: PFS HR 0.28 (2022 update), 0.28/0.33 depending on analysis; screens disagree.
- SUSPECTED SOURCE ERROR · CLEOPATRA "HR 0,66 vs placebo" here vs OS HR 0.68 in her2Met.
- SUSPECTED SOURCE ERROR · "Premier SERM oral sélectif (SERD)" (elacestrant) · reason: elacestrant is a SERD, not a SERM; EN rendered literally.
- SUSPECTED SOURCE ERROR · "OFS injectable q4w ou implant q12m" · reason: goserelin long-acting implant is 10.8 mg every 12 **weeks**, not 12 months.
- SUSPECTED SOURCE ERROR · alpelisib "Hyperglycémie (grade 3 dans 25%)" / "Rash (grade 3 dans 18%)" · reason: SOLAR-1 grade 3–4 hyperglycemia 36.6%, grade 3 rash ~10% (geriatricBc says 36% / 9%).
- SUSPECTED SOURCE ERROR · "atezolizumab + nab-paclitaxel (IMpassion130) — CPS ≥ 1" · reason: IMpassion130 used SP142 PD-L1 IC ≥ 1%, not CPS (22C3).
- DECISION NEEDED · "Contre-indiqué si DI antécédents graves" (alpelisib) · "DI" unclear (insulin-dependent diabetes?), kept as "DI".
- DECISION NEEDED · SOLAR-1 described as "après échec CDK4/6i" · only ~6% of SOLAR-1 patients had prior CDK4/6i (BYLieve is the post-CDK4/6i study).
- DECISION NEEDED · eribulin "1,4 mg/m²" here (US mesylate dose) vs 1.23 mg/m² (EU base) on ctcae/tnbcHub.
- Doses / figures copied verbatim: pertuzumab/trastuzumab/docetaxel (75–)100 mg/m² q3w; LVEF at months 3/6/9 then q6m; T-DXd 5.4 mg/kg q3w, ILD 10–15%; T-DM1 3.6 mg/kg D1 = D21, thrombocytopenia G3 10%; tucatinib 300 mg BID + trastuzumab 6 mg/kg + capecitabine 1000 mg/m² BID D1–14, diarrhea G3 12%; DB04 PFS 9.9 vs 5.1 (HR 0.50); HER2CLIMB OS 21.9 vs 17.4 (HR 0.66), CNS-PFS 9.9 vs 4.2 (HR 0.32); EMILIA PFS 9.6 (HR 0.65); palbociclib 125 mg 21/28 + letrozole 2.5 mg; MONALEESA-2 OS HR 0.76; MONALEESA-7 OS HR 0.71, goserelin 3.6 mg q4w + ribociclib 600 mg; alpelisib 300 mg + fulvestrant 500 mg D1/15/29; SOLAR-1 PFS 11.0 vs 5.7 (HR 0.65); elacestrant 345 mg, EMERALD PFS 3.8 vs 1.9 (HR 0.55); capecitabine 1000 mg/m² BID × 8; OlympiAD PFS 7.0 vs 4.2 (HR 0.58); TROPiCS-02 PFS 5.5 vs 4.0 (HR 0.66), neutropenia G3 50%; KEYNOTE-355 PFS 9.7 vs 5.6 (HR 0.65), pembro 200 mg q3w ≤ 2 years; ASCENT PFS 5.6 vs 1.7 (HR 0.41), OS HR 0.48; denosumab 120 mg / ZA 4 mg q4w, ONJ < 1%; calcium 1000 mg + vitamin D 800 IU; dexamethasone 4 mg/day; rapid progression < 6 months.
- Wording: export title "Exporter RCP" → "Export MDT summary"; "MO" → bone metastases; "Prior pembrolizumab" (FR/EN mix) translated.

## Batch 11 — constants/ data files: search-index / clinical / clinical-tools (2026-10-17)

### `constants/search-index.ts` (`searchIndex.*`)

- No new text: every title/subtitle already had `searchIndex.<id>` keys (FR/EN). The static French copy in the data file was a dead fallback and was removed; the home "recently used" chips now use the keys too.
- Typo fixed in FR (ruling 1): "Nératiniib" → "Nératinib". The search `keywords` array still contains 'nératiniib' (keywords left untouched by instruction; harmless for matching).
- Note: the removed static fallback still had the pre-triage values ("Halaven · 1,23 mg/m² IV", "Verzenio"); the keys carry the triaged ones ("1,23 mg/m² (UE) = 1,4 mg/m² (mésylate, US)", "Verzenios"). No change in what users saw in search; the home chips only show titles.

### `constants/clinical.ts` (`clinical.neo.*` — post-neoadjuvant adjuvant plan)

- SUSPECTED SOURCE ERROR · TN pCR without pembrolizumab: "Olaparib adjuvant si BRCA1/2 muté (OlympiA) : discuter à ce stade" · reason: OlympiA enrolled post-neoadjuvant patients only with residual invasive disease (non-pCR); a pCR patient is outside OlympiA eligibility.
- SUSPECTED SOURCE ERROR · "Réduction significative du risque de récidive et de décès (CREATE-X, HR 0.61)" · reason: CREATE-X reported DFS HR 0.70 / OS HR 0.59 overall and DFS HR 0.58 / OS HR 0.52 in TNBC; 0.61 matches neither.
- DECISION NEEDED · monarchE criteria "indication validée si ≥ 4 ganglions OU 1-3 ganglions + grade III OU Ki67 ≥ 20%" · reason: cohort 1 also includes 1–3 nodes + tumor ≥ 5 cm (missing), and the sentence is ambiguous on whether Ki67 ≥ 20% alone qualifies (it required 1–3 N+). Separately, luminal pCR branch says "abemaciclib … si N+ initial" (broader than monarchE).
- DECISION NEEDED · TN residual-disease prognosis note says "(RCB II)" for every non-RCB III case (RCB I and RCB unknown included) · logic, not translation.
- DECISION NEEDED · pembrolizumab monitoring "tous les 3 cycles" (plan card) vs "avant chaque cycle pembrolizumab" (monitoring list) · the two disagree.
- DECISION NEEDED · "Arrêt si toxicité immunologique de grade ≥ 3" · oversimplified (most grade 3 irAEs = hold + steroids; permanent discontinuation for grade 4 / selected grade 3).
- DECISION NEEDED · "Peut être donné en séquentiel ou en parallèle de la capécitabine" (pembrolizumab + capecitabine) · no phase III data on the concurrent combination; claim kept verbatim.
- Doses / figures copied verbatim: T-DM1 3.6 mg/kg D1 = D21 × 14 cycles; KATHERINE −50% invasive recurrence; pembrolizumab 200 mg q3w × 9 adjuvant cycles (≈ 27 weeks); capecitabine 1,250 mg/m² BID D1–14 / D21 × 8 cycles (6 months), reduction to 1,000 mg/m² BID; olaparib 300 mg BID × 12 months, −42% invasive recurrence; tamoxifen 20 mg/day × 5–10 years; AI × 5 years / 5–10 years; abemaciclib 150 mg BID × 2 years, −30% recurrence; zoledronic acid 4 mg IV q6 months × 5 years; neratinib × 12 months; trastuzumab ± pertuzumab to 12 months total; WBRT 40 Gy/15 fx (or 50 Gy/25 fx), boost if < 50 years or grade III; 3-year EFS > 85% (KEYNOTE-522), 5-year iDFS > 85% (HER2+ pCR); LVEF every 3 months, then 6 and 12 months after completion; DXA every 2 years; clinical exam every 3–6 months × 2 years.
- Wording: "J1 = J21" kept as "D1 = D21" (as in batch 10); "Référentiel Marocain 2022" → "Moroccan National Guidelines 2022"; "Biphosphonates" (FR) → "Bisphosphonates" (EN only; FR spelling is common usage, left as is).

### `constants/clinical-tools.ts` (`clinicalTools.protocols.*`, `.monitors.*`, `.dose.*`, `.stage.*`)

- SUSPECTED SOURCE ERROR · Olaparib protocol "Durée : 2 ans (OlympiA, HR 0.58)" / cycles "24 (2 ans)" · reason: OlympiA = **1 year** (12 months) of adjuvant olaparib; clinical.ts and the olaparib calculator say 12 months. **Duration doubled — clinically significant.**
- SUSPECTED SOURCE ERROR · Capecitabine note "Cap par prise : 1500 mg max" vs code `capMg: 3000` on the per-intake (mg/m² bid) dose · reason: the calculator caps each intake at 3,000 mg, not 1,500 mg; the note and the computed dose disagree.
- SUSPECTED SOURCE ERROR · Palbociclib "Inhibiteurs CYP3A4 forts … augmentent concentration palbociclib × 5" · reason: itraconazole raised palbociclib AUC by ~87% (≈ × 1.9), not × 5; label says avoid, or reduce to 75 mg if unavoidable (not "CONTRE-INDIQUÉS").
- SUSPECTED SOURCE ERROR · Palbociclib anemia "G3 (Hb 8–10 g/dL)" · reason: CTCAE grade 3 anemia = Hb < 8 g/dL; 8–10 g/dL is grade 2.
- SUSPECTED SOURCE ERROR · Ribociclib hepatotoxicity "G3 (3–20× LSN)" · reason: CTCAE grade 3 ALT/AST = > 5–20× ULN (3–5× is grade 2); abemaciclib card on the same screen says 5–20×.
- SUSPECTED SOURCE ERROR · Ribociclib baseline ECG "QTc > 450 ms : CONTRE-INDICATION FORMELLE" then "QTc 450–480 ms : réévaluer facteurs de risque" · reason: the two thresholds contradict each other. Also D14 rule "QTc > 500 ms : ARRÊT DÉFINITIF" vs label (> 500 ms: interrupt, resume one dose level lower once ≤ 480 ms; discontinue if with arrhythmia signs) — same inconsistency as batch 10.
- SUSPECTED SOURCE ERROR · RT fibrosis "pentoxifylline 400 mg × 3/j + vitamine E 400 UI/j (données PENTOCLO)" · reason: the Delanian PE/PENTOCLO regimen is pentoxifylline 800 mg/day + vitamin E 1,000 IU/day (+ clodronate for PENTOCLO).
- DECISION NEEDED · Doxorubicin max cumulative dose "450–500 mg/m²" (AC protocol and anthracycline monitor) vs "≤ 360 mg/m²" in drugDoses (batch 10) · screens disagree.
- DECISION NEEDED · Weekly paclitaxel premedication "Dexaméthasone 20 mg IV" (20 mg is the q3w dose; weekly regimens usually use 10 mg or taper) and "Ranitidine 50 mg IV" (ranitidine withdrawn 2020; famotidine 20 mg IV is the usual substitute).
- DECISION NEEDED · Capecitabine "Réduire de 25 % si HFS grade ≥ 2" / "Grade 2 → réduire 25 %" · label: first grade 2 = interrupt, resume at 100% (same item as batch 10).
- DECISION NEEDED · Olaparib monitor "réduire si Hb < 9 g/dL" (label: interrupt if Hb < 8 g/dL) and "NFS mensuel × 6 mois, puis trimestriel" (label: monthly for the first 12 months).
- DECISION NEEDED · T-DM1 "Réduire dose si plaquettes < 75 G/L" · label: grade 2–3 = hold until ≥ 75 × 10⁹/L, resume same dose; reduce only for grade 4 (same as batch 10).
- DECISION NEEDED · Palbociclib grade 3 neutropenia "SUSPENDRE jusqu'à G1" · label: resume when ANC recovers to ≤ grade 2 (≥ 1,000/mm³); a grade 3 on D15 does not require holding.
- DECISION NEEDED · Abemaciclib infection "Fièvre > 38,5 °C : … antibioprophylaxie selon contexte" · fever calls for empiric antibiotics, not prophylaxis; EN rendered literally ("antibiotic prophylaxis").
- DECISION NEEDED · Palbociclib inducers "réduisent efficacité palbociclib de 85 %" · rifampin lowers palbociclib **exposure (AUC)** by 85%, not efficacy; EN rendered literally.
- Typos fixed in FR (ruling 1): "Ophthalmologie" → "Ophtalmologie"; "phénytoine" → "phénytoïne" (×2).
- Doses / thresholds copied verbatim: AC doxorubicin 60 / cyclophosphamide 600 mg/m² q21d × 4; EC epirubicin 100 mg/m²; TC docetaxel 75 mg/m² × 4–6; docetaxel 100 mg/m²; paclitaxel 80 mg/m² weekly × 12; TCH/TCHP docetaxel 75, carboplatin AUC 6, trastuzumab 8 → 6 mg/kg, pertuzumab 840 → 420 mg; FEC 500/100/500 → docetaxel 100; capecitabine 1,250 mg/m² BID D1–14 × 8; T-DM1 3.6 mg/kg × 14; olaparib 300 mg BID; ondansetron 8 mg, dexamethasone 8 mg BID D-1 to D+1, diphenhydramine 50 mg, acetaminophen 1 g; epirubicin ≤ 900 mg/m²; ANC < 1.5 / platelets < 100 × 10⁹/L delay; bilirubin / ALT-AST > 1.5× ULN reduce; LVEF hold < 50% or > 10-point drop (anthracycline, trastuzumab), < 40% or > 15 points (T-DM1); CrCl < 50 mL/min; T-score < –2.5 → ZA 4 mg q6mo or denosumab 60 mg q6mo; Hb < 8 g/dL transfusion (RT); prednisone 1 mg/kg/day (pneumonitis, ILD), 0.5 mg/kg/day (fibrosis); heart V30 < 10%, MHD < 2 Gy / > 3 Gy; palbociclib 125 → 100 → 75 mg; ribociclib 600 → 400 → 200 mg/day, QTc 450 / 480 / 500 ms, neutropenia G3–4 59%, nausea 49%, alopecia 33%, fatigue 37%; abemaciclib 150 → 100 → 50 mg BID, diarrhea 85% (G3 9–13%), loperamide 4 + 2 mg (max 16 mg/day), neutropenia G3–4 23%, VTE 5%, ILD < 2%, nausea 45%, fatigue 40%, alopecia 27%, infection 35%; fever > 38.5 °C; lymphedema > 2 cm; second cancer < 1%; endometrial cancer risk ×2–3.
- Wording: "G/L" → "× 10⁹/L"; "LSN" → ULN; "PNN" → ANC; "×2/j" → BID, "× 3/j" → TID; "DMH" → MHD (mean heart dose); "EVA" → VAS; "DEXA" → DXA; "Verzenios" → Verzenio (EN brand); "Paracétamol" → acetaminophen; "racécadotril ou smectite" → "racecadotril or diosmectite"; "nadir QTc prévisible" (ECG D14) rendered "expected QTc peak" (QTc is maximal, not minimal, at D14).
