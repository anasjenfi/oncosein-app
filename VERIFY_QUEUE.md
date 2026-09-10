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
