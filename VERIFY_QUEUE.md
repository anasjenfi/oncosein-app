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
