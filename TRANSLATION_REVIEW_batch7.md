# Translation Review — Batch 7: pembrolizumab-calculator, capecitabine-calculator, male-breast-cancer, olaparib-calculator, tnbc-hub

Continuous mode (NEXT_BATCH_PROMPT.md RULE 1). All doubts are in `VERIFY_QUEUE.md` under "Batch 7".
Same rules and key scheme as batch 6 (`<ns>.<group>.<firstWordsCamel>`; result builders take `t`).

Notes:
- New namespaces `pembroCalc`, `capeCalc`, `maleBc`, `olaparibCalc`, `tnbcHub`. Existing keys reused only where the
  FR is identical and generic: `common.showCriteria` / `common.hideCriteria`, `tabs.tools` (header back titles),
  `quickDose.weight` / `quickDose.height`, `toolScreens.back`.
- "RCP" read per context: Réunion de Concertation Pluridisciplinaire → MDT; "selon RCP" in renal-dose lines
  (Résumé des Caractéristiques du Produit) → "per the prescribing information".
- Typo fixes in FR under ruling 1: `maleBc` references line (literal backslash in JSX), `tnbcHub` "confiré",
  "quelque soit".
- Checker change: JSX `id`/`name`/`key` attributes are skipped only when the value has no spaces (identifiers);
  `<TrialBadge name="…">` display text is now counted and translated.
- Placeholders "ex : 62" → "e.g. 62".


## `app/pembrolizumab-calculator.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 1 | `pembroCalc.compute.nonEligibleSousType` | Non éligible — sous-type non triple négatif | Not eligible — not a triple-negative subtype |
| 2 | `pembroCalc.compute.keynote522EstSpecifique` | KEYNOTE-522 est spécifique au cancer du sein triple négatif (RE− RP− HER2−) | KEYNOTE-522 is specific to triple-negative breast cancer (ER− PR− HER2−) |
| 3 | `pembroCalc.compute.alternativesSelonLeSous` | Alternatives selon le sous-type | Alternatives by subtype |
| 4 | `pembroCalc.compute.her2TrastuzumabPertuzumabNeoadjuvant` | HER2+ → Trastuzumab ± pertuzumab (néoadjuvant + adjuvant) | HER2+ → Trastuzumab ± pertuzumab (neoadjuvant + adjuvant) |
| 5 | `pembroCalc.compute.luminalHormonotherapieCdk46` | Luminal → Hormonothérapie ± CDK4/6 inhibiteur | Luminal → Endocrine therapy ± CDK4/6 inhibitor |
| 6 | `pembroCalc.compute.keynote522SchmidNejm` | KEYNOTE-522 (Schmid, NEJM 2022) — triple négatif uniquement | KEYNOTE-522 (Schmid, NEJM 2022) — triple-negative only |
| 7 | `pembroCalc.compute.nonIndiqueEnAdjuvant` | Non indiqué en adjuvant seul | Not indicated as adjuvant-only therapy |
| 8 | `pembroCalc.compute.keynote522AEtudie` | KEYNOTE-522 a étudié le pembrolizumab en néoadjuvant ET adjuvant — le bénéfice de l'adjuvant seul n'est pas établi | KEYNOTE-522 studied pembrolizumab in the neoadjuvant AND adjuvant settings — the benefit of adjuvant-only use has not been established |
| 9 | `pembroCalc.compute.lePembrolizumabEstInitie` | Le pembrolizumab est initié avec la chimiothérapie néoadjuvante | Pembrolizumab is started with neoadjuvant chemotherapy |
| 10 | `pembroCalc.compute.k8CyclesNeoadjuvants4` | 8 cycles néoadjuvants (4 pembro+taxane/carboplatine puis 4 pembro+AC/EC) | 8 neoadjuvant cycles (4 pembro + taxane/carboplatin, then 4 pembro + AC/EC) |
| 11 | `pembroCalc.compute.pasDeDonneesPour` | Pas de données pour initier le pembrolizumab uniquement en adjuvant | No data to support starting pembrolizumab in the adjuvant setting only |
| 12 | `pembroCalc.compute.alternativePourTnAdjuvant` | Alternative pour TN adjuvant pur (sans néoadjuvant) | Alternative for adjuvant-only TNBC (no neoadjuvant therapy) |
| 13 | `pembroCalc.compute.capecitabineSiHautRisque` | Capécitabine si haut risque résiduel (CREATE-X) | Capecitabine if high residual risk (CREATE-X) |
| 14 | `pembroCalc.compute.essaiCliniquePourPembrolizumab` | Essai clinique pour pembrolizumab adjuvant seul à privilégier | A clinical trial of adjuvant-only pembrolizumab is preferred |
| 15 | `pembroCalc.compute.keynote522SchmidNejm2` | KEYNOTE-522 (Schmid, NEJM 2022) — schéma néoadjuvant + adjuvant | KEYNOTE-522 (Schmid, NEJM 2022) — neoadjuvant + adjuvant regimen |
| 16 | `pembroCalc.compute.horsCriteresKeynote522` | Hors critères KEYNOTE-522 | Outside KEYNOTE-522 Criteria |
| 17 | `pembroCalc.compute.keynote522NA` | KEYNOTE-522 n'a inclus que cT1c N+ ou cT2+ N0 ou cT2+ N+ — tumeur < cT1c N0 exclue | KEYNOTE-522 only enrolled cT1c N+, cT2+ N0, or cT2+ N+ — tumors < cT1c N0 were excluded |
| 18 | `pembroCalc.compute.stadesNonCouvertsPar` | Stades non couverts par KEYNOTE-522 | Stages not covered by KEYNOTE-522 |
| 19 | `pembroCalc.compute.ct1aN0Ct1bN0` | cT1a N0, cT1b N0 : risque faible — chimiothérapie souvent non indiquée | cT1a N0, cT1b N0: low risk — chemotherapy often not indicated |
| 20 | `pembroCalc.compute.tnbcCt1cN0Donnees` | TNBC cT1c N0 : données limitées — discuter pembrolizumab en RCP selon le profil | TNBC cT1c N0: limited data — consider pembrolizumab at MDT depending on the profile |
| 21 | `pembroCalc.compute.certainsCentresUtilisentLe` | Certains centres utilisent le pembrolizumab hors-AMM pour cT1c N0 haut risque | Some centers use pembrolizumab off-label for high-risk cT1c N0 |
| 22 | `pembroCalc.compute.keynote522CriteresD` | KEYNOTE-522 — critères d'inclusion : cT1c N1+ ou cT2+ N0/N1+ | KEYNOTE-522 — inclusion criteria: cT1c N1+ or cT2+ N0/N1+ |
| 23 | `pembroCalc.compute.nonEligibleStadeNon` | Non éligible — stade non adapté | Not eligible — unsuitable stage |
| 24 | `pembroCalc.compute.stadeMetastatiqueDEmblee` | Stade métastatique d'emblée ou micro-invasif — KEYNOTE-522 ne s'applique pas | De novo metastatic or microinvasive disease — KEYNOTE-522 does not apply |
| 25 | `pembroCalc.compute.tnbcMetastatique` | TNBC métastatique | Metastatic TNBC |
| 26 | `pembroCalc.compute.pembrolizumab200MgQ3w` | Pembrolizumab 200 mg Q3W + chimiothérapie (KEYNOTE-355) si PD-L1 CPS ≥ 10 | Pembrolizumab 200 mg Q3W + chemotherapy (KEYNOTE-355) if PD-L1 CPS ≥ 10 |
| 27 | `pembroCalc.compute.sacituzumabGovitecanAscent2eme` | Sacituzumab govitecan (ASCENT) — 2ème ligne et au-delà | Sacituzumab govitecan (ASCENT) — second line and beyond |
| 28 | `pembroCalc.compute.gbrcaOlaparibOuTalazoparib` | gBRCA+ → Olaparib ou talazoparib (EMBRACA/OlympiAD) | gBRCA+ → Olaparib or talazoparib (EMBRACA/OlympiAD) |
| 29 | `pembroCalc.compute.keynote355CortesLancet` | KEYNOTE-355 (Cortes, Lancet 2022) — métastatique TN PD-L1+ | KEYNOTE-355 (Cortes, Lancet 2022) — metastatic TNBC, PD-L1+ |
| 30 | `pembroCalc.compute.nonEligiblePsEcog` | Non éligible — PS ECOG ≥ 2 | Not eligible — ECOG PS ≥ 2 |
| 31 | `pembroCalc.compute.keynote522ARequis` | KEYNOTE-522 a requis ECOG PS 0–1. PS ≥ 2 contre-indique la chimiothérapie intensive associée. | KEYNOTE-522 required ECOG PS 0–1. PS ≥ 2 contraindicates the associated intensive chemotherapy. |
| 32 | `pembroCalc.compute.priseEnCharge` | Prise en charge | Management |
| 33 | `pembroCalc.compute.optimiserLeStatutGeneral` | Optimiser le statut général (nutrition, anémie, douleur) | Optimize general condition (nutrition, anemia, pain) |
| 34 | `pembroCalc.compute.reevaluerLEligibiliteApres` | Réévaluer l'éligibilité après amélioration du PS | Reassess eligibility after PS improves |
| 35 | `pembroCalc.compute.siPsNeS` | Si PS ne s'améliore pas : chimiothérapie adaptée (moins intensive) sans pembrolizumab | If PS does not improve: adapted (less intensive) chemotherapy without pembrolizumab |
| 36 | `pembroCalc.compute.keynote522CriteresD2` | KEYNOTE-522 — critères d'inclusion : ECOG PS 0–1 | KEYNOTE-522 — inclusion criteria: ECOG PS 0–1 |
| 37 | `pembroCalc.compute.contreIndicationRelativeMaladie` | Contre-indication relative — Maladie auto-immune active | Relative Contraindication — Active Autoimmune Disease |
| 38 | `pembroCalc.compute.maladieAutoImmuneActive` | Maladie auto-immune active sous immunosuppresseurs ≥ 10 mg prednisone/j — risque d'exacerbation sévère sous anti-PD-1 | Active autoimmune disease on immunosuppressants ≥ 10 mg prednisone/day — risk of severe flare on anti-PD-1 therapy |
| 39 | `pembroCalc.compute.evaluationEtAlternatives` | Évaluation et alternatives | Assessment and alternatives |
| 40 | `pembroCalc.compute.avisImmunologueRhumatologiqueAvant` | Avis immunologue / rhumatologique avant décision | Immunology/rheumatology consultation before deciding |
| 41 | `pembroCalc.compute.siMaladieControlee10` | Si maladie contrôlée ≤ 10 mg prednisone/j : pembrolizumab peut être envisagé avec surveillance renforcée | If disease controlled on ≤ 10 mg prednisone/day: pembrolizumab may be considered with enhanced monitoring |
| 42 | `pembroCalc.compute.enCasDeContre` | En cas de contre-indication : chimiothérapie néoadjuvante seule + capécitabine adjuvante si non-pCR | If contraindicated: neoadjuvant chemotherapy alone + adjuvant capecitabine if non-pCR |
| 43 | `pembroCalc.compute.keynote522ExclusionDes` | KEYNOTE-522 — exclusion des maladies auto-immunes actives | KEYNOTE-522 — active autoimmune disease excluded |
| 44 | `pembroCalc.compute.pcrAtteinte648` | pCR atteinte (64,8 % avec pembrolizumab vs 51,2 % sans) — poursuivre 9 cycles adjuvants | pCR achieved (64.8% with pembrolizumab vs 51.2% without) — continue 9 adjuvant cycles |
| 45 | `pembroCalc.compute.nonPcrContinuerPembrolizumab` | Non-pCR — continuer pembrolizumab adjuvant × 9 cycles (bénéfice EFS maintenu dans les 2 bras de réponse) | Non-pCR — continue adjuvant pembrolizumab × 9 cycles (EFS benefit maintained in both response groups) |
| 46 | `pembroCalc.compute.reponsePathologiqueNonEncore` | Réponse pathologique non encore évaluée (en cours de traitement néoadjuvant) | Pathologic response not yet assessed (neoadjuvant treatment ongoing) |
| 47 | `pembroCalc.compute.eligiblePembrolizumabKeynote522` | Éligible — Pembrolizumab (KEYNOTE-522) | Eligible — Pembrolizumab (KEYNOTE-522) |
| 48 | `pembroCalc.compute.tripleNegatifStadeIi` | Triple Négatif stade II–III · Néoadjuvant + Adjuvant pembrolizumab | Triple-negative stage II–III · Neoadjuvant + adjuvant pembrolizumab |
| 49 | `pembroCalc.compute.schemaNeoadjuvant8Cycles` | Schéma Néoadjuvant — 8 cycles | Neoadjuvant Regimen — 8 Cycles |
| 50 | `pembroCalc.compute.doxorubicine60MgM` | + Doxorubicine 60 mg/m² IV (ou Épirubicine 90 mg/m²) + Cyclophosphamide 600 mg/m² Q3W | + Doxorubicin 60 mg/m² IV (or Epirubicin 90 mg/m²) + Cyclophosphamide 600 mg/m² Q3W |
| 51 | `pembroCalc.compute.puisChirurgieMastectomieOu` | Puis : Chirurgie — mastectomie ou tumorectomie selon réponse | Then: Surgery — mastectomy or lumpectomy depending on response |
| 52 | `pembroCalc.compute.schemaAdjuvant9Cycles` | Schéma Adjuvant — 9 cycles | Adjuvant Regimen — 9 Cycles |
| 53 | `pembroCalc.compute.pembrolizumab200MgIv` | Pembrolizumab 200 mg IV Q3W × 9 cycles (après chirurgie) | Pembrolizumab 200 mg IV Q3W × 9 cycles (after surgery) |
| 54 | `pembroCalc.compute.totalPembrolizumab17Cycles` | Total pembrolizumab : ≈ 17 cycles (néoadjuvant + adjuvant) = 1 an | Total pembrolizumab: ≈ 17 cycles (neoadjuvant + adjuvant) = 1 year |
| 55 | `pembroCalc.compute.gbrcaNonPcrOlaparib` | gBRCA+ non-pCR : Olaparib adjuvant peut être envisagé séquentiellement après pembrolizumab | gBRCA+ non-pCR: adjuvant Olaparib may be considered sequentially after pembrolizumab |
| 56 | `pembroCalc.compute.efficaciteKeynote522` | Efficacité KEYNOTE-522 | KEYNOTE-522 Efficacy |
| 57 | `pembroCalc.compute.efsHr063` | EFS HR 0,63 (95 % IC 0,48–0,82, p < 0,001) — bénéfice significatif | EFS HR 0.63 (95% CI 0.48–0.82, p < 0.001) — significant benefit |
| 58 | `pembroCalc.compute.survieGlobaleA5` | Survie globale à 5 ans : HR 0,66 (p = 0,003) — bénéfice OS confirmé | 5-year overall survival: HR 0.66 (p = 0.003) — OS benefit confirmed |
| 59 | `pembroCalc.compute.beneficeEfsHomogeneQuel` | Bénéfice EFS homogène quel que soit le statut PD-L1 | Consistent EFS benefit regardless of PD-L1 status |
| 60 | `pembroCalc.compute.surveillanceDesToxicitesImmuno` | Surveillance des toxicités immuno-médiées | Monitoring for Immune-Mediated Toxicities |
| 61 | `pembroCalc.compute.pneumopathieInterstitielleTdmThorax` | Pneumopathie interstitielle : TDM thorax si dyspnée / toux → arrêt si grade ≥ 2 | Interstitial pneumonitis: chest CT if dyspnea/cough → stop if grade ≥ 2 |
| 62 | `pembroCalc.compute.endocrinopathiesTshGlycemieA` | Endocrinopathies : TSH, glycémie à jeun avant chaque cycle | Endocrinopathies: TSH, fasting blood glucose before each cycle |
| 63 | `pembroCalc.compute.hepatiteAsatAlatAvant` | Hépatite : ASAT/ALAT avant chaque cycle → arrêt si grade ≥ 3 | Hepatitis: AST/ALT before each cycle → stop if grade ≥ 3 |
| 64 | `pembroCalc.compute.coliteDiarrheeGrade1` | Colite : diarrhée > grade 1 → bilan + coloscopie si persistante | Colitis: diarrhea > grade 1 → workup + colonoscopy if persistent |
| 65 | `pembroCalc.compute.rashDermatologieSiGrade` | Rash : dermatologie si ≥ grade 2 | Rash: dermatology referral if ≥ grade 2 |
| 66 | `pembroCalc.compute.toutIraeGrade3` | Tout irAE grade ≥ 3 : arrêt définitif + corticothérapie 1–2 mg/kg/j méthylprednisolone | Any irAE grade ≥ 3: permanent discontinuation + methylprednisolone 1–2 mg/kg/day |
| 67 | `pembroCalc.compute.pdL1CpsNon` | PD-L1 (CPS) : non requis pour l'éligibilité adjuvante (contrairement au cadre métastatique) | PD-L1 (CPS): not required for adjuvant eligibility (unlike the metastatic setting) |
| 68 | `pembroCalc.compute.corticoidesSystemiques10Mg` | Corticoïdes systémiques > 10 mg/j prednisone : à éviter — risque d'atténuer l'efficacité | Systemic corticosteroids > 10 mg/day prednisone: avoid — may reduce efficacy |
| 69 | `pembroCalc.compute.vaccinsVivantsAttenuesContre` | Vaccins vivants atténués : contre-indiqués sous pembrolizumab | Live attenuated vaccines: contraindicated on pembrolizumab |
| 70 | `pembroCalc.compute.grossesseContraceptionEfficaceObligatoire` | Grossesse : contraception efficace obligatoire pendant et 4 mois après traitement | Pregnancy: effective contraception required during and for 4 months after treatment |
| 71 | `pembroCalc.compute.keynote522SchmidEt` | KEYNOTE-522 — Schmid et al., NEJM 2020 · mise à jour OS 2024 · AMM EMA 2021 | KEYNOTE-522 — Schmid et al., NEJM 2020 · OS update 2024 · EMA approval 2021 |
| 72 | `pembroCalc.ui.tripleNegatifStadeIi` | Triple Négatif stade II–III · Schmid et al., NEJM 2022 · pCR 64,8 % · EFS HR 0,63 | Triple-negative stage II–III · Schmid et al., NEJM 2022 · pCR 64.8% · EFS HR 0.63 |
| 73 | `pembroCalc.ui.k5Ans` | 5 ans | 5 years |
| 74 | `pembroCalc.ui.her2Ihc12` | HER2− (IHC 1+/2+ FISH−, ou IHC 0) | HER2− (IHC 1+/2+ FISH−, or IHC 0) |
| 75 | `pembroCalc.ui.tripleNegatifReEt` | Triple négatif = RE− ET RP− (seuil ≤ 1 % recommandé) | Triple-negative = ER− AND PR− (≤ 1% threshold recommended) |
| 76 | `pembroCalc.ui.reRpTripleNegatif` | RE− / RP− (Triple Négatif) | ER− / PR− (Triple-negative) |
| 77 | `pembroCalc.ui.reOuRpNon` | RE+ ou RP+ (non TN) | ER+ or PR+ (not TNBC) |
| 78 | `pembroCalc.ui.traitementNeoadjuvantPrevuOu` | Traitement néoadjuvant prévu ou en cours | Neoadjuvant treatment planned or ongoing |
| 79 | `pembroCalc.ui.adjuvantPurChirurgiePremiere` | Adjuvant pur (chirurgie première) | Adjuvant only (upfront surgery) |
| 80 | `pembroCalc.ui.stadeCliniqueTnm` | Stade clinique (TNM) | Clinical stage (TNM) |
| 81 | `pembroCalc.ui.keynote522Ct1cN1` | KEYNOTE-522 : cT1c N1+ ou cT2+ N0 ou cT2+ N+ | KEYNOTE-522: cT1c N1+ or cT2+ N0 or cT2+ N+ |
| 82 | `pembroCalc.ui.ct1cNOuCt2` | cT1c N+ ou cT2–4 (tout N) | cT1c N+ or cT2–4 (any N) |
| 83 | `pembroCalc.ui.ct1aBN0Ou` | cT1a/b N0 ou cT1c N0 | cT1a/b N0 or cT1c N0 |
| 84 | `pembroCalc.ui.metastatiqueStadeIv` | Métastatique (stade IV) | Metastatic (stage IV) |
| 85 | `pembroCalc.ui.maladieAutoImmuneConnue` | Maladie auto-immune connue | Known autoimmune disease |
| 86 | `pembroCalc.ui.lupusPrMiciThyroidite` | Lupus, PR, MICI, thyroïdite, myasthénie, etc. | Lupus, RA, IBD, thyroiditis, myasthenia gravis, etc. |
| 87 | `pembroCalc.ui.aucune` | Aucune | None |
| 88 | `pembroCalc.ui.controlee10MgPrednisone` | Contrôlée ≤ 10 mg prednisone/j | Controlled on ≤ 10 mg prednisone/day |
| 89 | `pembroCalc.ui.activeOuImmunosuppr10` | Active ou immunosuppr. > 10 mg/j | Active or immunosuppressed > 10 mg/day |
| 90 | `pembroCalc.ui.siChirurgieDejaRealisee` | Si chirurgie déjà réalisée | If surgery already performed |
| 91 | `pembroCalc.ui.preOperatoireInconnue` | Pré-opératoire / inconnue | Preoperative / unknown |
| 92 | `pembroCalc.ui.nonPcrMaladieResiduelle` | Non-pCR (maladie résiduelle) | Non-pCR (residual disease) |
| 93 | `pembroCalc.ui.outilDAideA` | Outil d'aide à la décision — toute décision doit être validée en RCP. Le pembrolizumab peut être soumis à des restrictions d'accès selon le système de santé. | Decision-support tool — every decision must be confirmed at MDT. Access to pembrolizumab may be restricted depending on the health system. |
| 94 | `pembroCalc.compute.her2NonPcrT` | HER2+ non-pCR → T-DM1 adjuvant (KATHERINE) | HER2+ non-pCR → adjuvant T-DM1 (KATHERINE) |
| 95 | `pembroCalc.compute.rhHer2GbrcaNon` | RH+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA) | HR+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA) |
| 96 | `pembroCalc.compute.contexteKeynote522` | Contexte KEYNOTE-522 | KEYNOTE-522 Context |
| 97 | `pembroCalc.compute.adjuvant9CyclesDe` | Adjuvant : 9 cycles de pembrolizumab (total 1 an environ) | Adjuvant: 9 cycles of pembrolizumab (about 1 year in total) |
| 98 | `pembroCalc.compute.gbrcaOlaparibAdjuvantOlympia` | gBRCA+ → Olaparib adjuvant (OlympiA) | gBRCA+ → adjuvant Olaparib (OlympiA) |
| 99 | `pembroCalc.compute.contreIndicationsAbsoluesTransplantation` | Contre-indications absolues : transplantation d'organe, pneumopathie interstitielle active | Absolute contraindications: organ transplant, active interstitial pneumonitis |
| 100 | `pembroCalc.compute.contreIndicationAvisMultidisciplinaire` | Contre-indication — avis multidisciplinaire obligatoire | Contraindication — multidisciplinary review required |
| 101 | `pembroCalc.compute.cycles14Pembrolizumab` | Cycles 1–4 : Pembrolizumab 200 mg J1 Q3W | Cycles 1–4: Pembrolizumab 200 mg D1 Q3W |
| 102 | `pembroCalc.compute.paclitaxel80MgM` | + Paclitaxel 80 mg/m² IV hebdomadaire (3 sem/4) + Carboplatine AUC 5 Q3W | + Paclitaxel 80 mg/m² IV weekly (3 wk/4) + Carboplatin AUC 5 Q3W |
| 103 | `pembroCalc.compute.alternativeCarboplatineAuc1` | (Alternative carboplatine : AUC 1,5 hebdomadaire) | (Carboplatin alternative: AUC 1.5 weekly) |
| 104 | `pembroCalc.compute.cycles58Pembrolizumab` | Cycles 5–8 : Pembrolizumab 200 mg J1 Q3W | Cycles 5–8: Pembrolizumab 200 mg D1 Q3W |
| 105 | `pembroCalc.compute.tauxDePcr64` | Taux de pCR : 64,8 % pembrolizumab vs 51,2 % placebo (Δ +13,6 %) | pCR rate: 64.8% pembrolizumab vs 51.2% placebo (Δ +13.6 percentage points) |
| 106 | `pembroCalc.compute.pointsPratiques` | Points pratiques | Practical Points |
| 107 | `pembroCalc.ui.pembrolizumabAdjuvantKeynote522` | Pembrolizumab Adjuvant — KEYNOTE-522 | Adjuvant Pembrolizumab — KEYNOTE-522 |
| 108 | `pembroCalc.ui.k648` | 64,8 % | 64.8% |
| 109 | `pembroCalc.ui.vs512` | vs 51,2 % | vs 51.2% |
| 110 | `pembroCalc.ui.k063` | 0,63 | 0.63 |
| 111 | `pembroCalc.ui.p0001` | p < 0,001 | p < 0.001 |
| 112 | `pembroCalc.ui.k066` | 0,66 | 0.66 |
| 113 | `pembroCalc.ui.pcrObtenue` | pCR obtenue | pCR achieved |

## `app/capecitabine-calculator.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 114 | `capeCalc.capecitabine.renseignezTousLesParametres` | Renseignez tous les paramètres pour évaluer l'éligibilité | Complete all parameters to assess eligibility |
| 115 | `capeCalc.capecitabine.her2CapecitabinePostNeoadjuvant` | HER2+ : Capécitabine post-néoadjuvant non indiquée selon CREATE-X (HER2- exclusivement) | HER2+: post-neoadjuvant Capecitabine not indicated per CREATE-X (HER2− only) |
| 116 | `capeCalc.capecitabine.statutHer2PositifCritere` | • Statut HER2 : POSITIF — critère d'exclusion CREATE-X / CBCSG010 | • HER2 status: POSITIVE — CREATE-X / CBCSG010 exclusion criterion |
| 117 | `capeCalc.capecitabine.pourHer2AvecResidu` | Pour HER2+ avec résidu tumoral après néoadjuvant : T-DM1 × 14 cycles (KATHERINE, HR 0,50) | For HER2+ with residual tumor after neoadjuvant therapy: T-DM1 × 14 cycles (KATHERINE, HR 0.50) |
| 118 | `capeCalc.capecitabine.laCapecitabinePeutEtre` | La capécitabine peut être envisagée en contexte métastatique HER2+ (XELODA + lapatinib / trastuzumab) | Capecitabine may be considered in the HER2+ metastatic setting (XELODA + lapatinib / trastuzumab) |
| 119 | `capeCalc.capecitabine.capecitabineAdjuvantePostNeoadjuvant` | Capécitabine adjuvante post-néoadjuvant requiert qu'une chimiothérapie néoadjuvante ait été réalisée | Post-neoadjuvant adjuvant Capecitabine requires that neoadjuvant chemotherapy was given |
| 120 | `capeCalc.capecitabine.chimiotherapieNeoadjuvanteNonRealisee` | • Chimiothérapie néoadjuvante : non réalisée — critère CREATE-X non rempli | • Neoadjuvant chemotherapy: not given — CREATE-X criterion not met |
| 121 | `capeCalc.capecitabine.createXEtCbcsg010` | CREATE-X et CBCSG010 n'évaluent que le contexte post-néoadjuvant avec résidu tumoral | CREATE-X and CBCSG010 only evaluated the post-neoadjuvant setting with residual tumor |
| 122 | `capeCalc.capecitabine.enAdjuvantDEmblee` | En adjuvant d'emblée sans néoadjuvant, la capécitabine n'a pas d'indication validée de niveau I | As upfront adjuvant therapy without neoadjuvant treatment, capecitabine has no validated level I indication |
| 123 | `capeCalc.capecitabine.pcrObtenuCapecitabineAdjuvante` | pCR obtenu — Capécitabine adjuvante non indiquée en cas de réponse histologique complète | pCR achieved — adjuvant Capecitabine not indicated after a complete pathologic response |
| 124 | `capeCalc.capecitabine.tripleNegatifPcr` | Triple Négatif · pCR | Triple-negative · pCR |
| 125 | `capeCalc.capecitabine.pcrObtenuYpt0Is` | • pCR obtenu (ypT0/is ypN0) : critère CREATE-X non rempli | • pCR achieved (ypT0/is ypN0): CREATE-X criterion not met |
| 126 | `capeCalc.capecitabine.createXBeneficeDemontre` | CREATE-X : bénéfice démontré uniquement dans le groupe résidu tumoral (non-pCR) | CREATE-X: benefit shown only in the residual tumor (non-pCR) group |
| 127 | `capeCalc.capecitabine.tnPcrPronosticFavorable` | TN pCR : pronostic favorable — pas d'intensification adjuvante. Si KEYNOTE-522 : continuer pembrolizumab × 9 cycles adjuvants | TNBC with pCR: favorable prognosis — no adjuvant escalation. If KEYNOTE-522: continue pembrolizumab × 9 adjuvant cycles |
| 128 | `capeCalc.capecitabine.rhHer2PcrContinuer` | RH+/HER2- pCR : continuer l'hormonothérapie ± CDK4/6i selon critères (monarchE/NATALEE) | HR+/HER2− pCR: continue endocrine therapy ± CDK4/6i per criteria (monarchE/NATALEE) |
| 129 | `capeCalc.capecitabine.protocoleNeoadjuvantSansAnthracycline` | Protocole néoadjuvant sans anthracycline ni taxane — CREATE-X n'est pas applicable dans ce contexte | Neoadjuvant regimen with neither anthracycline nor taxane — CREATE-X does not apply in this setting |
| 130 | `capeCalc.capecitabine.protocoleNeoadjuvantSansAnthracycline2` | • Protocole néoadjuvant : sans anthracycline ni taxane — population CREATE-X différente | • Neoadjuvant regimen: no anthracycline or taxane — different from the CREATE-X population |
| 131 | `capeCalc.capecitabine.createXAnthracyclineTaxane` | CREATE-X : anthracycline ± taxane chez 74% des patientes, tous les patients avaient des taxanes | CREATE-X: anthracycline ± taxane in 74% of patients, all patients had received taxanes |
| 132 | `capeCalc.capecitabine.discuterEnRcpDonnees` | Discuter en RCP — données limitées pour extrapoler le bénéfice dans ce contexte | Discuss at MDT — limited data to extrapolate the benefit to this setting |
| 133 | `capeCalc.capecitabine.clairanceALaCreatinine` | Clairance à la créatinine {0} mL/min < 30 mL/min — Capécitabine contre-indiquée (élimination rénale : métabolite actif 5-FU accumulé) | Creatinine clearance {0} mL/min < 30 mL/min — Capecitabine contraindicated (renal elimination: active 5-FU metabolite accumulates) |
| 134 | `capeCalc.capecitabine.crclMlMinContre` | • CrCl : {0} mL/min — CONTRE-INDICATION absolue si CrCl < 30 mL/min | • CrCl: {0} mL/min — ABSOLUTE CONTRAINDICATION if CrCl < 30 mL/min |
| 135 | `capeCalc.capecitabine.laCapecitabineEstA` | La capécitabine est à ~70% éliminée par voie rénale (métabolite FBAL) | Capecitabine is ~70% renally eliminated (FBAL metabolite) |
| 136 | `capeCalc.capecitabine.alternativePasDeTraitement` | Alternative : pas de traitement adjuvant standard validé avec ce niveau d'insuffisance rénale | Alternative: no validated standard adjuvant treatment at this level of renal impairment |
| 137 | `capeCalc.capecitabine.siCrcl30Reduction` | Si CrCl ≥ 30 : réduction de dose à 75% obligatoire selon RCP | If CrCl ≥ 30: dose reduction to 75% required per the prescribing information |
| 138 | `capeCalc.capecitabine.crcl3050Ml` | CrCl 30–50 mL/min : réduction de dose à 75% obligatoire par RCP | CrCl 30–50 mL/min: dose reduction to 75% required per the prescribing information |
| 139 | `capeCalc.capecitabine.gbrcaDetecteOlaparibAdjuvant` | gBRCA+ détecté : Olaparib adjuvant (OlympiA) est préférable à la capécitabine — bénéfice en survie globale démontré (HR 0,68). Capécitabine possible si Olaparib non accessible. | gBRCA+ detected: adjuvant Olaparib (OlympiA) is preferred over capecitabine — overall survival benefit demonstrated (HR 0.68). Capecitabine possible if Olaparib is not accessible. |
| 140 | `capeCalc.capecitabine.statutBrcaNonRenseigne` | Statut BRCA non renseigné : tester gBRCA1/2 avant de finaliser le plan adjuvant — si muté, Olaparib est préférable selon SENORIF 2026. | BRCA status not entered: test gBRCA1/2 before finalizing the adjuvant plan — if mutated, Olaparib is preferred per SENORIF 2026. |
| 141 | `capeCalc.capecitabine.tripleNegatifHer2Non` | Triple Négatif HER2- · non-pCR après néoadjuvant · {0} — ÉLIGIBLE Capécitabine adjuvante (CREATE-X / CBCSG010) | Triple-negative HER2− · non-pCR after neoadjuvant therapy · {0} — ELIGIBLE for adjuvant Capecitabine (CREATE-X / CBCSG010) |
| 142 | `capeCalc.capecitabine.tripleNegatifPostNeoadjuvant` | Triple Négatif · Post-néoadjuvant · Non-pCR | Triple-negative · Post-neoadjuvant · Non-pCR |
| 143 | `capeCalc.capecitabine.tripleNegatif` | • Triple Négatif ✓ | • Triple-negative ✓ |
| 144 | `capeCalc.capecitabine.chimiotherapieNeoadjuvante` | • Chimiothérapie néoadjuvante ({0}) ✓ | • Neoadjuvant chemotherapy ({0}) ✓ |
| 145 | `capeCalc.capecitabine.residuTumoralApresNeoadjuvant` | • Résidu tumoral après néoadjuvant (non-pCR) ✓ | • Residual tumor after neoadjuvant therapy (non-pCR) ✓ |
| 146 | `capeCalc.capecitabine.createXMasudaNejm` | CREATE-X (Masuda, NEJM 2017) : DFS HR 0,58 ; OS HR 0,41 (bénéfice en survie globale significatif) | CREATE-X (Masuda, NEJM 2017): DFS HR 0.58; OS HR 0.41 (significant overall survival benefit) |
| 147 | `capeCalc.capecitabine.cbcsg010LiLancetOncol` | CBCSG010 (Li, Lancet Oncol 2021) : DFS HR 0,64 (population asiatique, résultats comparables) | CBCSG010 (Li, Lancet Oncol 2021): DFS HR 0.64 (Asian population, comparable results) |
| 148 | `capeCalc.capecitabine.crclMlMinReduction` | CrCl {0} mL/min : réduction de dose à 75% obligatoire | CrCl {0} mL/min: dose reduction to 75% required |
| 149 | `capeCalc.capecitabine.k2JDoseReduite` | {0} × 2/j (dose réduite 75% — CrCl {1} mL/min) | {0} BID (reduced 75% dose — CrCl {1} mL/min) |
| 150 | `capeCalc.capecitabine.k2JEnAlternative` | {0} × 2/j en alternative (1000 mg/m² — meilleure tolérance) | {0} BID as an alternative (1000 mg/m² — better tolerance) |
| 151 | `capeCalc.capecitabine.k8Cycles21Jours` | 8 cycles × 21 jours (j1–j14, repos j15–j21) | 8 cycles × 21 days (D1–D14, rest D15–D21) |
| 152 | `capeCalc.capecitabine.k6MoisDemarrerApres` | 6 mois — démarrer après cicatrisation chirurgicale et radiothérapie | 6 months — start after surgical wound healing and radiation therapy |
| 153 | `capeCalc.capecitabine.siRadiochimiotherapiePrevueCapecitabine` | Si radiochimiothérapie prévue : capécitabine peut être utilisée en radiosensibilisation (825 mg/m² × 2/j en continu) | If chemoradiation is planned: capecitabine may be used as a radiosensitizer (825 mg/m² BID continuously) |
| 154 | `capeCalc.capecitabine.insuffisanceRenaleModereeCrcl` | Insuffisance rénale modérée (CrCl {0} mL/min) : dose 75% obligatoire — NFS + créatinine mensuelle + surveillance HFS | Moderate renal impairment (CrCl {0} mL/min): 75% dose required — monthly CBC + creatinine + HFS monitoring |
| 155 | `capeCalc.capecitabine.rhHer2NonPcr` | RH+/HER2- · non-pCR après néoadjuvant — ÉLIGIBLE Capécitabine adjuvante (CREATE-X sous-groupe RH+) | HR+/HER2− · non-pCR after neoadjuvant therapy — ELIGIBLE for adjuvant Capecitabine (CREATE-X HR+ subgroup) |
| 156 | `capeCalc.capecitabine.rhHer2PostNeoadjuvant` | RH+/HER2- · Post-néoadjuvant · Non-pCR | HR+/HER2− · Post-neoadjuvant · Non-pCR |
| 157 | `capeCalc.capecitabine.createXSousGroupe` | CREATE-X sous-groupe RH+ : DFS HR 0,79 (IC 95% 0,58–1,08) — bénéfice de moindre amplitude vs TN | CREATE-X HR+ subgroup: DFS HR 0.79 (95% CI 0.58–1.08) — smaller benefit than in TNBC |
| 158 | `capeCalc.capecitabine.seuilDeDecisionHaut` | Seuil de décision : haut risque résiduel recommandé (ypN+, grade 3, Ki67 élevé, CPS-EG ≥ 3) | Decision threshold: high residual risk recommended (ypN+, grade 3, high Ki-67, CPS-EG ≥ 3) |
| 159 | `capeCalc.capecitabine.alternativeAEvaluerSi` | Alternative à évaluer : si gBRCA+ et CPS-EG ≥ 3 → Olaparib (OlympiA) préférable | Alternative to evaluate: if gBRCA+ and CPS-EG ≥ 3 → Olaparib (OlympiA) preferred |
| 160 | `capeCalc.capecitabine.k2JEnAlternative2` | {0} × 2/j en alternative (meilleure tolérance, données SENORIF) | {0} BID as an alternative (better tolerance, SENORIF data) |
| 161 | `capeCalc.capecitabine.k6MoisEnAssociation` | 6 mois — en association avec l'hormonothérapie adjuvante | 6 months — in combination with adjuvant endocrine therapy |
| 162 | `capeCalc.capecitabine.evaluerLeBeneficeEn` | Évaluer le bénéfice en RCP : le HR de 0,79 reste dans les IC 95% incluant 1,0 pour le sous-groupe RH+ | Assess the benefit at MDT: the HR of 0.79 has a 95% CI that includes 1.0 in the HR+ subgroup |
| 163 | `capeCalc.capecitabine.insuffisanceRenaleModereeCrcl2` | Insuffisance rénale modérée (CrCl {0} mL/min) : dose 75% obligatoire | Moderate renal impairment (CrCl {0} mL/min): 75% dose required |
| 164 | `capeCalc.capecitabine.beneficeDeMoindreNiveau` | Bénéfice de moindre niveau de preuve pour RH+/HER2- vs TN — décision à valider en RCP selon profil de risque | Lower level of evidence for HR+/HER2− vs TNBC — decision to be confirmed at MDT according to risk profile |
| 165 | `capeCalc.ui.capecitabineAdjuvante` | Capécitabine Adjuvante | Adjuvant Capecitabine |
| 166 | `capeCalc.ui.createXCbcsg010Her2` | CREATE-X · CBCSG010 — HER2- · Résidu tumoral post-néoadjuvant | CREATE-X · CBCSG010 — HER2− · Post-neoadjuvant residual tumor |
| 167 | `capeCalc.ui.tripleNegatifLuminalRh` | Triple Négatif · Luminal RH+/HER2- | Triple-negative · Luminal HR+/HER2− |
| 168 | `capeCalc.ui.essaisPivotsCreateX` | Essais pivots — CREATE-X & CBCSG010 | Pivotal Trials — CREATE-X & CBCSG010 |
| 169 | `capeCalc.ui.dfsHr058` | DFS HR 0,58 ; OS HR 0,41 — bénéfice en survie globale (NEJM 2017) | DFS HR 0.58; OS HR 0.41 — overall survival benefit (NEJM 2017) |
| 170 | `capeCalc.ui.dfsHr079` | DFS HR 0,79 — bénéfice modéré, seuil d'IC non franchi | DFS HR 0.79 — moderate benefit, CI threshold not crossed |
| 171 | `capeCalc.ui.dfsHr064` | DFS HR 0,64 — confirmé en population asiatique (Lancet Oncol 2021) | DFS HR 0.64 — confirmed in an Asian population (Lancet Oncol 2021) |
| 172 | `capeCalc.ui.k1250MgM2` | 1250 mg/m² × 2/j — j1–j14 / 21j × 8 cycles (6 mois) | 1250 mg/m² BID — D1–D14 / 21 days × 8 cycles (6 months) |
| 173 | `capeCalc.ui.her2Negatif` | HER2 négatif | HER2-negative |
| 174 | `capeCalc.ui.ihc01Ou` | IHC 0-1 ou FISH- | IHC 0–1 or FISH− |
| 175 | `capeCalc.ui.ihc3OuFish` | IHC 3+ ou FISH+ | IHC 3+ or FISH+ |
| 176 | `capeCalc.ui.tripleNegatif` | Triple Négatif | Triple-negative |
| 177 | `capeCalc.ui.reOuRpHer2` | RE+ ou RP+, HER2- | ER+ or PR+, HER2− |
| 178 | `capeCalc.ui.autreProtocole` | Autre protocole | Other regimen |
| 179 | `capeCalc.ui.pasDeNeoadjuvant` | Pas de néoadjuvant | No neoadjuvant therapy |
| 180 | `capeCalc.ui.ypt0IsYpn0Evaluee` | ypT0/is ypN0 — évaluée sur la pièce opératoire | ypT0/is ypN0 — assessed on the surgical specimen |
| 181 | `capeCalc.ui.residuTumoral` | Résidu tumoral | Residual tumor |
| 182 | `capeCalc.ui.permetDeHierarchiserOlaparib` | Permet de hiérarchiser Olaparib vs Capécitabine si TN non-pCR | Used to rank Olaparib vs Capecitabine in TNBC non-pCR |
| 183 | `capeCalc.ui.mute` | MUTÉ | MUTATED |
| 184 | `capeCalc.ui.nonMute` | Non muté | Wild type |
| 185 | `capeCalc.ui.nonTeste` | Non testé | Not tested |
| 186 | `capeCalc.ui.dose75IrModeree` | Dose 75% (IR modérée) : | 75% dose (moderate renal impairment): |
| 187 | `capeCalc.ui.clairanceCreatinineCockcroft` | Clairance créatinine (Cockcroft) | Creatinine clearance (Cockcroft) |
| 188 | `capeCalc.ui.adapteAutomatiquementLaDose` | Adapte automatiquement la dose recommandée | Automatically adjusts the recommended dose |
| 189 | `capeCalc.ui.normaleDosePleine` | Normale (dose pleine) | Normal (full dose) |
| 190 | `capeCalc.ui.modereeDose75` | Modérée (dose 75%) | Moderate (75% dose) |
| 191 | `capeCalc.ui.severeContreIndique` | Sévère (CONTRE-INDIQUÉ) | Severe (CONTRAINDICATED) |
| 192 | `capeCalc.ui.eligibleCapecitabineIndiquee` | ÉLIGIBLE — Capécitabine indiquée | ELIGIBLE — Capecitabine indicated |
| 193 | `capeCalc.ui.nonEligible` | NON ÉLIGIBLE | NOT ELIGIBLE |
| 194 | `capeCalc.ui.duree` | Durée | Duration |
| 195 | `capeCalc.ui.pointsPratiquesCapecitabine` | Points pratiques — Capécitabine | Practical Points — Capecitabine |
| 196 | `capeCalc.ui.syndromeMainPiedHand` | Syndrome main-pied (Hand-Foot Syndrome) : échelle NCI-CTCAE grades 1-3 — crème émolliente préventive dès j1 | Hand-foot syndrome: NCI-CTCAE grades 1–3 — preventive emollient cream from D1 |
| 197 | `capeCalc.ui.sequence` | Séquence | Sequence |
| 198 | `capeCalc.ui.debuterApresCicatrisationDe` | Débuter après cicatrisation de la plaie et fin de la radiothérapie — compatible avec l'hormonothérapie | Start after wound healing and completion of radiation therapy — compatible with endocrine therapy |
| 199 | `capeCalc.ui.toxiciteDigestive` | Toxicité digestive | GI toxicity |
| 200 | `capeCalc.ui.diarrheeGrade2Loperamide` | Diarrhée grade 2 : lopéramide + réduction de dose 25% — grade 3 : arrêt temporaire | Grade 2 diarrhea: loperamide + 25% dose reduction — grade 3: temporary interruption |
| 201 | `capeCalc.ui.anticoagulantsOrauxAvkPotentialisation` | Anticoagulants oraux (AVK) : potentialisation, INR à surveiller hebdomadairement au départ | Oral anticoagulants (VKAs): potentiation, monitor INR weekly at first |
| 202 | `capeCalc.ui.teratogeneContraceptionEfficaceObligatoire` | Tératogène — contraception efficace obligatoire pendant traitement et ≥ 6 mois après arrêt | Teratogenic — effective contraception required during treatment and for ≥ 6 months after stopping |
| 203 | `capeCalc.ui.hierarchieTn` | Hiérarchie TN | TNBC hierarchy |
| 204 | `capeCalc.ui.tnGbrcaNonPcr` | TN gBRCA+ non-pCR : Olaparib > Capécitabine (OS OlympiA). Si KEYNOTE-522 : pembrolizumab adjuvant concurrent possible | TNBC gBRCA+ non-pCR: Olaparib > Capecitabine (OlympiA OS). If KEYNOTE-522: concurrent adjuvant pembrolizumab possible |
| 205 | `capeCalc.ui.outilDAideA` | Outil d'aide à la décision — toute prescription de capécitabine doit être validée en RCP, avec vérification du bilan rénal, hépatique et hématologique avant démarrage. | Decision-support tool — every capecitabine prescription must be confirmed at MDT, with renal, hepatic, and hematologic tests checked before starting. |
| 206 | `capeCalc.capecitabine.rhHer2Pcr` | RH+/HER2- · pCR | HR+/HER2− · pCR |
| 207 | `capeCalc.capecitabine.anthracyclineTaxane` | Anthracycline + Taxane | Anthracycline + Taxane |
| 208 | `capeCalc.capecitabine.taxaneSeul` | Taxane seul | Taxane alone |
| 209 | `capeCalc.capecitabine.her2` | • HER2- ✓ | • HER2− ✓ |
| 210 | `capeCalc.capecitabine.taxaneSeul2` | taxane seul | taxane alone |
| 211 | `capeCalc.ui.createXRh` | CREATE-X RH+ | CREATE-X HR+ |
| 212 | `capeCalc.ui.doseStandard` | Dose standard | Standard dose |
| 213 | `capeCalc.ui.her2Positif` | HER2 positif | HER2-positive |
| 214 | `capeCalc.ui.luminalRh` | Luminal RH+ | Luminal HR+ |
| 215 | `capeCalc.ui.anthracyclineTaxane` | Anthracycline + Taxane | Anthracycline + Taxane |
| 216 | `capeCalc.ui.taxaneSeul` | Taxane seul | Taxane alone |
| 217 | `capeCalc.ui.horsAnthracyclineTaxane` | Hors anthracycline/taxane | Without anthracycline/taxane |
| 218 | `capeCalc.ui.pcrObtenu` | pCR obtenu | pCR achieved |
| 219 | `capeCalc.ui.ex62` | ex : 62 | e.g. 62 |
| 220 | `capeCalc.ui.ex165` | ex : 165 | e.g. 165 |
| 221 | `capeCalc.ui.dose1250MgM` | Dose 1250 mg/m² : | 1250 mg/m² dose: |
| 222 | `capeCalc.ui.dose1000MgM` | Dose 1000 mg/m² : | 1000 mg/m² dose: |
| 223 | `capeCalc.ui.ex75` | ex : 75 | e.g. 75 |
| 224 | `capeCalc.ui.surveillanceHfs` | Surveillance HFS | HFS monitoring |
| 225 | `capeCalc.ui.grossesse` | Grossesse | Pregnancy |

## `app/male-breast-cancer.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 226 | `maleBc.sections.epidemiologieParticularites` | Épidémiologie & Particularités | Epidemiology & Distinguishing Features |
| 227 | `maleBc.sections.k1DeLEnsemble` | ~1 % de l'ensemble des cancers du sein | ~1% of all breast cancers |
| 228 | `maleBc.sections.incidence1100000` | Incidence : 1/100 000 hommes/an en France · Moins bien documenté en Afrique du Nord | Incidence: 1/100,000 men/year in France · Less well documented in North Africa |
| 229 | `maleBc.sections.ageMoyenAuDiagnostic` | Âge moyen au diagnostic : 65–68 ans | Median age at diagnosis: 65–68 years |
| 230 | `maleBc.sections.environ510Ans` | Environ 5–10 ans plus tardif que chez la femme · Dépistage systématique absent | About 5–10 years later than in women · No routine screening programme |
| 231 | `maleBc.sections.presentationPlusAvancee` | Présentation plus avancée | More advanced stage at presentation |
| 232 | `maleBc.sections.stadesLocalementAvancesOu` | Stades localement avancés ou métastatiques plus fréquents au diagnostic · Absence de dépistage mammographique systématique | Locally advanced or metastatic stages more common at diagnosis · No routine mammographic screening |
| 233 | `maleBc.sections.proximiteNippleTumeur` | Proximité nipple-tumeur | Nipple–tumor proximity |
| 234 | `maleBc.sections.volumeMammaireReduitAtteinte` | Volume mammaire réduit → atteinte fréquente du complexe aréolo-mamelonnaire · Invasion cutanée plus précoce | Small breast volume → frequent involvement of the nipple–areola complex · Earlier skin invasion |
| 235 | `maleBc.sections.lesHommesNOnt` | Les hommes n'ont pas de lobules différenciés → CLI très rare (< 2 %) · Carcinome canalaire invasif (CCI) = 90 %+ des cas | Men lack differentiated lobules → ILC very rare (< 2%) · Invasive ductal carcinoma (IDC) = 90%+ of cases |
| 236 | `maleBc.sections.facteursDeRisqueSpecifiques` | Facteurs de Risque Spécifiques | Specific Risk Factors |
| 237 | `maleBc.sections.mutationGbrca2FacteurGenetique` | Mutation gBRCA2 — facteur génétique principal | gBRCA2 mutation — the main genetic factor |
| 238 | `maleBc.sections.retrouveeDans1015` | Retrouvée dans 10–15 % des cancers du sein masculins · Risque cumulatif BRCA2 chez l'homme : 5–10 % · Risque cancer prostate augmenté (PSA annuel dès 40 ans) | Found in 10–15% of male breast cancers · Cumulative BRCA2 breast cancer risk in men: 5–10% · Increased prostate cancer risk (annual PSA from age 40) |
| 239 | `maleBc.sections.risqueCancerDuSein` | Risque cancer du sein × 20–50 · Gynécomastie bilatérale persistante · Hypogonadisme → déséquilibre œstrogènes/testostérone | Breast cancer risk × 20–50 · Persistent bilateral gynecomastia · Hypogonadism → estrogen/testosterone imbalance |
| 240 | `maleBc.sections.gynecomastiePersistante` | Gynécomastie persistante | Persistent gynecomastia |
| 241 | `maleBc.sections.facteurDeRisqueModere` | Facteur de risque modéré · Toute gynécomastie unilatérale douloureuse ou asymétrique → bilan oncologique | Moderate risk factor · Any painful or asymmetric unilateral gynecomastia → oncologic workup |
| 242 | `maleBc.sections.hyperoestrogenisme` | Hyperœstrogénisme | Hyperestrogenism |
| 243 | `maleBc.sections.obesiteAromatisationPeripheriqueDes` | Obésité (aromatisation périphérique des androgènes) · Cirrhose hépatique (métabolisme altéré des œstrogènes) · Alcoolisme chronique | Obesity (peripheral aromatization of androgens) · Liver cirrhosis (altered estrogen metabolism) · Chronic alcoholism |
| 244 | `maleBc.sections.antecedentFamilialDeCancer` | Antécédent familial de cancer du sein (BRCA2) | Family history of breast cancer (BRCA2) |
| 245 | `maleBc.sections.enqueteOncogenetiqueSystematiqueSi` | Enquête oncogénétique systématique si cancer du sein chez l'homme · Tester gBRCA1/2 — gBRCA2 prédominant chez l'homme | Routine genetic counseling for any male breast cancer · Test gBRCA1/2 — gBRCA2 predominates in men |
| 246 | `maleBc.sections.radiotherapieThoraciqueAnterieureLymphome` | Radiothérapie thoracique antérieure (lymphome de Hodgkin) · Délai d'apparition : 10–20 ans | Prior thoracic radiation therapy (Hodgkin lymphoma) · Latency: 10–20 years |
| 247 | `maleBc.sections.traitementParOestrogenesTransgenre` | Traitement par œstrogènes (transgenre) | Estrogen therapy (transgender) |
| 248 | `maleBc.sections.femmeTransgenreRisqueDe` | Femme transgenre : risque de cancer du sein augmenté sous œstrogénothérapie longue durée | Transgender women: increased breast cancer risk on long-term estrogen therapy |
| 249 | `maleBc.sections.presentationClinique` | Présentation Clinique | Clinical Presentation |
| 250 | `maleBc.sections.masseRetroAreolaireIndolore` | Masse rétro-aréolaire indolore — signe le plus fréquent | Painless retroareolar mass — the most common sign |
| 251 | `maleBc.sections.dureIrreguliereSouventFixee` | Dure, irrégulière, souvent fixée · Diagnostic différentiel : gynécomastie (bilatérale, indolore, symétrique) | Hard, irregular, often fixed · Differential diagnosis: gynecomastia (bilateral, painless, symmetric) |
| 252 | `maleBc.sections.ecoulementMamelonnaireSanglantOu` | Écoulement mamelonnaire sanglant ou séreux | Bloody or serous nipple discharge |
| 253 | `maleBc.sections.unilateralSpontaneIndicationBiopsie` | Unilatéral, spontané · Indication biopsie immédiate | Unilateral, spontaneous · Immediate biopsy indicated |
| 254 | `maleBc.sections.retractionOuUlcerationMamelonnaire` | Rétraction ou ulcération mamelonnaire | Nipple retraction or ulceration |
| 255 | `maleBc.sections.signeDEnvahissementDu` | Signe d'envahissement du complexe aréolo-mamelonnaire → stade avancé local | Sign of nipple–areola complex invasion → locally advanced stage |
| 256 | `maleBc.sections.adenopathiesAxillairesPalpables` | Adénopathies axillaires palpables | Palpable axillary lymph nodes |
| 257 | `maleBc.sections.frequentesAuDiagnosticGuident` | Fréquentes au diagnostic · Guident la décision de curage axillaire vs SLNB | Common at diagnosis · Guide the decision between axillary dissection and SLNB |
| 258 | `maleBc.sections.diagnosticDifferentielPrincipalGynecomastie` | Diagnostic différentiel principal : gynécomastie | Main differential diagnosis: gynecomastia |
| 259 | `maleBc.sections.gynecomastieBilateraleCentreeSur` | Gynécomastie : bilatérale, centrée sur le mamelon, tige glandulaire mobile · Cancer du sein chez l'homme : masse excentrée, dure, fixée, irrégulière · En cas de doute : échographie + mammographie | Gynecomastia: bilateral, centered on the nipple, mobile glandular tissue · Male breast cancer: eccentric, hard, fixed, irregular mass · When in doubt: ultrasound + mammography |
| 260 | `maleBc.sections.anatomopathologieBilan` | Anatomopathologie & Bilan | Pathology & Workup |
| 261 | `maleBc.sections.typeHistologiqueDominantMemes` | Type histologique dominant · Mêmes grades SBR I–III que chez la femme | Dominant histologic type · Same SBR grades I–III as in women |
| 262 | `maleBc.sections.k8090RhRe` | 80–90 % RH+ (RE+ et/ou RP+) | 80–90% HR+ (ER+ and/or PR+) |
| 263 | `maleBc.sections.tauxDePositivitePlus` | Taux de positivité plus élevé que chez la femme · Détermine l'indication à l'hormonothérapie · RP+ souvent plus élevé que chez la femme | Higher positivity rate than in women · Determines the indication for endocrine therapy · PR+ often higher than in women |
| 264 | `maleBc.sections.tauxSimilaireALa` | Taux similaire à la femme · Indication trastuzumab ± pertuzumab (mêmes critères) | Rate similar to women · Trastuzumab ± pertuzumab indication (same criteria) |
| 265 | `maleBc.sections.tripleNegatifTnRare` | Triple Négatif (TN) rare : 5–10 % | Triple-negative (TNBC) is rare: 5–10% |
| 266 | `maleBc.sections.pronosticMoinsFavorableTraitement` | Pronostic moins favorable · Traitement similaire à la femme (chimiothérapie ± pembrolizumab si PD-L1 CPS ≥ 10) | Less favorable prognosis · Treatment similar to women (chemotherapy ± pembrolizumab if PD-L1 CPS ≥ 10) |
| 267 | `maleBc.sections.bilanDExtensionIdentique` | Bilan d'extension : identique à la femme | Staging workup: same as in women |
| 268 | `maleBc.sections.tdmTapScintigraphieOsseuse` | TDM TAP + scintigraphie osseuse (ou TEP-TDM) si stade II–IV · IRM mammaire rarement indiquée (volume réduit) · Bilan hépatique, NFS, LDH, CA15-3 | Chest/abdomen/pelvis CT + bone scan (or PET-CT) if stage II–IV · Breast MRI rarely indicated (small volume) · LFTs, CBC, LDH, CA 15-3 |
| 269 | `maleBc.sections.oncogenetiqueSystematiqueRecommandee` | Oncogénétique systématique recommandée | Routine genetic counseling recommended |
| 270 | `maleBc.sections.toutCancerDuSein` | Tout cancer du sein chez l'homme → consultation oncogénétique · Test gBRCA1/2 · Si BRCA2 muté : dépistage famille + PSA annuel dès 40 ans | Any male breast cancer → genetic counseling · gBRCA1/2 testing · If BRCA2-mutated: family screening + annual PSA from age 40 |
| 271 | `maleBc.sections.chirurgie` | Chirurgie | Surgery |
| 272 | `maleBc.sections.mastectomieRadicaleModifieeMrm` | Mastectomie radicale modifiée (MRM) — standard | Modified radical mastectomy (MRM) — standard |
| 273 | `maleBc.sections.volumeMammaireInsuffisantPour` | Volume mammaire insuffisant pour chirurgie conservatrice dans la majorité des cas · Curage axillaire si N+ clinique ou SLNB positif | Breast volume insufficient for breast-conserving surgery in most cases · Axillary dissection if clinically N+ or positive SLNB |
| 274 | `maleBc.sections.techniqueDuGanglionSentinelle` | Technique du ganglion sentinelle (SLNB) valide | Sentinel lymph node biopsy (SLNB) is valid |
| 275 | `maleBc.sections.memesIndicationsQueChez` | Mêmes indications que chez la femme (N0 clinique) · Colorimétrie + isotope ou fluorescence (ICG) · Évite curage systématique et ses complications | Same indications as in women (clinically N0) · Blue dye + isotope or fluorescence (ICG) · Avoids routine dissection and its complications |
| 276 | `maleBc.sections.chirurgieConservatriceExceptionnelle` | Chirurgie conservatrice exceptionnelle | Breast-conserving surgery is exceptional |
| 277 | `maleBc.sections.uniquementSiVolumeMammaire` | Uniquement si volume mammaire suffisant (rare) · Marges saines minimales 1 mm · Radiothérapie adjuvante obligatoire si traitement conservateur | Only if breast volume is sufficient (rare) · Minimum clear margins 1 mm · Adjuvant radiation therapy required after breast-conserving treatment |
| 278 | `maleBc.sections.reconstructionMammaireRarementDemandee` | Reconstruction mammaire : rarement demandée | Breast reconstruction: rarely requested |
| 279 | `maleBc.sections.selonSouhaitDuPatient` | Selon souhait du patient · Prothèse ou lambeau si mastectomie totale de paroi · Impact psychologique à évaluer | According to the patient's wishes · Implant or flap after total chest wall mastectomy · Assess psychological impact |
| 280 | `maleBc.sections.traitementsSystemiquesParSous` | Traitements Systémiques — Par Sous-type | Systemic Therapy — By Subtype |
| 281 | `maleBc.sections.rhTamoxifene20Mg` | RH+ — Tamoxifène 20 mg/j × 5–10 ans : CHOIX PRIORITAIRE | HR+ — Tamoxifen 20 mg/day × 5–10 years: FIRST CHOICE |
| 282 | `maleBc.sections.preuveDEfficaciteLa` | Preuve d'efficacité la plus solide chez l'homme · Réduction risque rechute ~30 % · Durée : 5 ans minimum → 10 ans si N+ ou haut risque · Effets indésirables : thrombose, bouffées vasomotrices, dysfonction érectile, troubles visuels, prise de poids | Strongest evidence of efficacy in men · ~30% reduction in recurrence risk · Duration: at least 5 years → 10 years if N+ or high-risk · Adverse effects: thrombosis, hot flashes, erectile dysfunction, visual disturbances, weight gain |
| 283 | `maleBc.sections.iaSeulInadequatChez` | IA seul INADÉQUAT chez l'homme : les testicules produisent ~20 % des œstrogènes → l'IA ne bloque pas cette source · Si IA utilisé : OBLIGATOIREMENT associer agoniste GnRH (goséréline 3,6 mg SC/28j ou leuproréline) pour castration chimique | AI alone is INADEQUATE in men: the testes produce ~20% of estrogens → an AI does not block this source · If an AI is used: it MUST be combined with a GnRH agonist (goserelin 3.6 mg SC q28d or leuprolide) for medical castration |
| 284 | `maleBc.sections.rhMetastatiqueCdk46i` | RH+ Métastatique — CDK4/6i + IA + GnRH agoniste | HR+ Metastatic — CDK4/6i + AI + GnRH Agonist |
| 285 | `maleBc.sections.palbociclibRibociclibAbemaciclibIa` | Palbociclib / Ribociclib / Abemaciclib + IA + Goséréline · Données extrapolées de la femme (hommes exclus ou sous-représentés dans MONALEESA/MONARCH) · Séries de cas confirment l'efficacité · Surveillance QTc obligatoire avec Ribociclib même en homme | Palbociclib / Ribociclib / Abemaciclib + AI + Goserelin · Data extrapolated from women (men excluded or under-represented in MONALEESA/MONARCH) · Case series confirm efficacy · QTc monitoring required with Ribociclib, in men too |
| 286 | `maleBc.sections.memesIndicationsQueChez2` | Mêmes indications que chez la femme · CLEOPATRA (extrapolation) · T-DM1 adjuvant si non-pCR après néoadjuvant (KATHERINE) · T-DXd en 2ème ligne métastatique (DESTINY-Breast03, extrapolation) | Same indications as in women · CLEOPATRA (extrapolation) · Adjuvant T-DM1 if non-pCR after neoadjuvant therapy (KATHERINE) · T-DXd as second-line metastatic therapy (DESTINY-Breast03, extrapolation) |
| 287 | `maleBc.sections.tripleNegatifChimiotherapiePembrolizumab` | Triple Négatif — Chimiothérapie ± Pembrolizumab | Triple-Negative — Chemotherapy ± Pembrolizumab |
| 288 | `maleBc.sections.acTOuFec` | AC-T ou FEC-D néoadjuvant · Pembrolizumab si PD-L1 CPS ≥ 10 (KEYNOTE-522 extrapolé) · Capécitabine adjuvante si non-pCR (CREATE-X extrapolé) · Sacituzumab govitecan en métastatique (ASCENT) | Neoadjuvant AC-T or FEC-D · Pembrolizumab if PD-L1 CPS ≥ 10 (KEYNOTE-522 extrapolated) · Adjuvant capecitabine if non-pCR (CREATE-X extrapolated) · Sacituzumab govitecan in the metastatic setting (ASCENT) |
| 289 | `maleBc.sections.criteresIdentiquesALa` | Critères identiques à la femme · Durée adjuvante : 1 an · Monitoring NFS mensuel × 6 mois puis trimestriel · Association PSA annuel dès 40 ans (BRCA2 + risque prostate) | Same criteria as in women · Adjuvant duration: 1 year · Monthly CBC × 6 months, then every 3 months · Plus annual PSA from age 40 (BRCA2 + prostate risk) |
| 290 | `maleBc.sections.chimiotherapieIndicationsEtProtocoles` | Chimiothérapie — indications et protocoles | Chemotherapy — indications and regimens |
| 291 | `maleBc.sections.memesIndicationsQueLa` | Mêmes indications que la femme : N+, grade III, TN, HER2+, Ki67 élevé · AC × 4 → T × 4 (AC-T) · EC × 4 → D × 4 (FEC-D) · TC × 6 (alternative sans anthracyclines) · Dose BSA calculée identiquement · Préserver fertilité : cryopréservation spermatique AVANT initiation | Same indications as in women: N+, grade III, TNBC, HER2+, high Ki-67 · AC × 4 → T × 4 (AC-T) · EC × 4 → D × 4 (FEC-D) · TC × 6 (anthracycline-free alternative) · BSA dose calculated identically · Preserve fertility: sperm cryopreservation BEFORE starting |
| 292 | `maleBc.sections.radiotherapie` | Radiothérapie | Radiation Therapy |
| 293 | `maleBc.sections.indicationsIdentiquesALa` | Indications identiques à la femme | Same indications as in women |
| 294 | `maleBc.sections.postMastectomieSiN` | Post-mastectomie si N+ (≥ 4 ou 1–3 + facteurs de risque) · Paroi thoracique après MRM · Stade III et localement avancé | Post-mastectomy if N+ (≥ 4, or 1–3 + risk factors) · Chest wall after MRM · Stage III and locally advanced |
| 295 | `maleBc.sections.irradiationParietalePostMrm` | Irradiation pariétale post-MRM | Chest wall irradiation after MRM |
| 296 | `maleBc.sections.k50Gy25Fr` | 50 Gy / 25 fr · Incluant la paroi et l'axe ganglionnaire (sus-claviculaire ± mammaire interne) · Boost cicatriciel si marges proches | 50 Gy / 25 fr · Including the chest wall and the nodal regions (supraclavicular ± internal mammary) · Scar boost if close margins |
| 297 | `maleBc.sections.attentionCardiotoxicite` | Attention cardiotoxicité | Watch for cardiotoxicity |
| 298 | `maleBc.sections.cancerDuSeinChez` | Cancer du sein chez l'homme souvent gauche dominant · Voir calculateur de toxicité radiothérapie pour surveillance cardiaque et cutanée | Male breast cancer is often left-sided · See the radiation toxicity tool for cardiac and skin monitoring |
| 299 | `maleBc.sections.suiviSpecifiqueHomme` | Suivi Spécifique Homme | Male-Specific Follow-Up |
| 300 | `maleBc.sections.examenCliniqueM3M6` | Examen clinique : M3, M6, M12 — puis annuel | Clinical exam: months 3, 6, 12 — then annually |
| 301 | `maleBc.sections.palpationSeinControlateralEt` | Palpation sein controlatéral et paroi · Adénopathies · Symptômes de rechute | Palpation of the contralateral breast and chest wall · Lymph nodes · Symptoms of recurrence |
| 302 | `maleBc.sections.psaAnnuelDes40` | PSA annuel dès 40 ans (si gBRCA2) | Annual PSA from age 40 (if gBRCA2) |
| 303 | `maleBc.sections.risqueCancerProstateAugmente` | Risque cancer prostate augmenté en BRCA2 · PSA + Toucher rectal · Orientation urologie si PSA > 3 ng/mL | Increased prostate cancer risk with BRCA2 · PSA + digital rectal exam · Urology referral if PSA > 3 ng/mL |
| 304 | `maleBc.sections.fonctionTesticulaireSousTamoxifene` | Fonction testiculaire sous tamoxifène | Testicular function on tamoxifen |
| 305 | `maleBc.sections.testosteronemieTotaleBaselineEt` | Testostéronémie totale baseline et annuel · Dysfonction érectile (15–30 %) : sildenafil si demandé · Libido diminuée : psychologue si retentissement important · Réversible à l'arrêt du tamoxifène | Total testosterone at baseline and annually · Erectile dysfunction (15–30%): sildenafil on request · Decreased libido: psychologist if significant impact · Reversible after stopping tamoxifen |
| 306 | `maleBc.sections.gynecomastieControlaterale` | Gynécomastie controlatérale | Contralateral gynecomastia |
| 307 | `maleBc.sections.examenAnnuelTouteModification` | Examen annuel · Toute modification asymétrique → mammographie + biopsie | Annual exam · Any asymmetric change → mammography + biopsy |
| 308 | `maleBc.sections.osteodensitometrieSiIaGnrh` | Ostéodensitométrie si IA + GnRH agoniste | Bone densitometry if AI + GnRH agonist |
| 309 | `maleBc.sections.dexaBaselinePuisA` | DEXA baseline · Puis à 2 ans et 5 ans · Si T-score < –2,5 : biphosphonate (acide zolédronique 4 mg IV/6 mois) ou denosumab | DEXA at baseline · Then at 2 and 5 years · If T-score < −2.5: bisphosphonate (zoledronic acid 4 mg IV every 6 months) or denosumab |
| 310 | `maleBc.sections.mammographieAnnuelleControlaterale` | Mammographie annuelle controlatérale | Annual contralateral mammography |
| 311 | `maleBc.sections.depistageSeinControlateralEchographie` | Dépistage sein controlatéral · Échographie si contexte difficile | Contralateral breast screening · Ultrasound if difficult setting |
| 312 | `maleBc.sections.fertiliteCryopreservationSpermatique` | Fertilité — cryopréservation spermatique | Fertility — sperm cryopreservation |
| 313 | `maleBc.sections.avantTouteChimiotherapieSi` | AVANT toute chimiothérapie si désir de paternité · Référer CECOS (centre d'étude et de conservation des œufs et du sperme) · Ne pas retarder la chimio de plus de 2–3 semaines | BEFORE any chemotherapy if the patient wishes to father children · Refer to CECOS (French national sperm and egg banking network) · Do not delay chemo by more than 2–3 weeks |
| 314 | `maleBc.sections.oncogenetiqueFamiliale` | Oncogénétique familiale | Family genetic testing |
| 315 | `maleBc.sections.testCascadeProposeA` | Test cascade proposé à tous les apparentés 1er degré (fils, filles, frères, sœurs) · Si gBRCA2 : filles — risque cancer du sein 45–65 % → surveillance IRM dès 30 ans | Cascade testing offered to all first-degree relatives (sons, daughters, brothers, sisters) · If gBRCA2: daughters — breast cancer risk 45–65% → MRI surveillance from age 30 |
| 316 | `maleBc.sections.delaiDiagnostiqueSouventProlonge` | Délai diagnostique souvent prolongé | Diagnostic delay is often prolonged |
| 317 | `maleBc.sections.meconnaissanceDuCancerDu` | Méconnaissance du Cancer du sein chez l'homme par les patients et parfois les soignants · Symptômes attribués à tort à une gynécomastie · Sensibilisation nécessaire | Low awareness of male breast cancer among patients and sometimes clinicians · Symptoms wrongly attributed to gynecomastia · Awareness needed |
| 318 | `maleBc.sections.stigmateEtIsolement` | Stigmate et isolement | Stigma and isolation |
| 319 | `maleBc.sections.maladiePercueCommeFeminine` | Maladie perçue comme "féminine" → impact sur l'image de soi, la virilité · Groupes de soutien spécifiques rares · Orientation psycho-oncologie systématique | Disease perceived as "female" → impact on self-image and masculinity · Specific support groups are rare · Routine psycho-oncology referral |
| 320 | `maleBc.sections.impactProfessionnelEtSocial` | Impact professionnel et social | Professional and social impact |
| 321 | `maleBc.sections.alopecieFatiguePortD` | Alopécie, fatigue, port d'un manchon (lymphœdème) → impact visible · Arrêt de travail souvent prolongé · Soutien social à évaluer | Alopecia, fatigue, wearing a compression sleeve (lymphedema) → visible impact · Often prolonged sick leave · Assess social support |
| 322 | `maleBc.sections.soutienPsychologiqueProposeA` | Soutien psychologique proposé à chaque consultation | Psychological support offered at every visit |
| 323 | `maleBc.sections.psychoOncologueOuPsychiatre` | Psycho-oncologue ou psychiatre si troubles anxio-dépressifs · SSRI compatibles avec tamoxifène (éviter paroxétine et fluoxétine : inhibent CYP2D6 → réduisent efficacité tamoxifène) | Psycho-oncologist or psychiatrist if anxiety/depressive disorders · SSRIs compatible with tamoxifen (avoid paroxetine and fluoxetine: CYP2D6 inhibitors → reduce tamoxifen efficacy) |
| 324 | `maleBc.ui.cancerDuSeinMasculin` | Cancer du Sein Masculin | Male Breast Cancer |
| 325 | `maleBc.ui.guideCliniqueCompletParticularites` | Guide clinique complet · Particularités diagnostiques et thérapeutiques | Complete clinical guide · Diagnostic and therapeutic considerations |
| 326 | `maleBc.ui.desCas` | des cas | of cases |
| 327 | `maleBc.ui.incidenceChezLHomme` | Incidence chez l'homme | Incidence in men |
| 328 | `maleBc.ui.sontRh` | sont RH+ | are HR+ |
| 329 | `maleBc.ui.tauxPlusEleveFemme` | Taux plus élevé / femme | Higher rate vs. women |
| 330 | `maleBc.ui.inhibiteurDAromataseSeul` | Inhibiteur d'aromatase SEUL = INSUFFISANT chez l'homme. Toujours associer un agoniste GnRH (goséréline) si IA utilisé. Le tamoxifène reste le traitement hormonal de 1ère intention. | Aromatase inhibitor alone is INADEQUATE in men. Always combine with a GnRH agonist (goserelin) if an AI is used. Tamoxifen remains first-line endocrine therapy. |
| 331 | `maleBc.ui.referencesGiordanoShNejm` | Références : Giordano SH, NEJM 2018 · INCA Référentiel Cancer du sein chez l'homme 2021 · ESMO Breast Cancer Guidelines 2023 · Gradishar et al., JCO 2022 · Référentiel Marocain ALD39 (2022) | References: Giordano SH, NEJM 2018 · INCa Male Breast Cancer Guideline 2021 · ESMO Breast Cancer Guidelines 2023 · Gradishar et al., JCO 2022 · Moroccan National Guideline ALD39 (2022) |
| 332 | `maleBc.ui.donneesExtrapoleesEnGrande` | Données extrapolées en grande partie de la femme — la plupart des essais thérapeutiques en oncologie mammaire excluent ou sous-représentent les hommes. Toute décision doit être validée en RCP. | Data largely extrapolated from women — most breast oncology trials exclude or under-represent men. Every decision must be confirmed at MDT. |
| 333 | `maleBc.ui.retourALAccueil` | Retour à l'accueil | Back to home |
| 334 | `maleBc.sections.pasDeCarcinomeLobulaire` | Pas de carcinome lobulaire (CLI) typique | No typical lobular carcinoma (ILC) |
| 335 | `maleBc.sections.syndromeDeKlinefelter47` | Syndrome de Klinefelter (47,XXY) | Klinefelter syndrome (47,XXY) |
| 336 | `maleBc.sections.rayonnementsIonisantsThoraciques` | Rayonnements ionisants thoraciques | Thoracic ionizing radiation |
| 337 | `maleBc.sections.k90CarcinomeCanalaireInvasif` | 90 % Carcinome Canalaire Invasif (CCI) | 90% Invasive Ductal Carcinoma (IDC) |
| 338 | `maleBc.sections.k515Her2` | 5–15 % HER2+ | 5–15% HER2+ |
| 339 | `maleBc.sections.rhInhibiteursDAromatase` | RH+ — Inhibiteurs d'aromatase (IA) : INSUFFISANTS SEULS | HR+ — Aromatase inhibitors (AI): INADEQUATE ALONE |
| 340 | `maleBc.sections.her2DoubleBlocageTrastuzumab` | HER2+ — Double blocage Trastuzumab + Pertuzumab | HER2+ — Dual Blockade Trastuzumab + Pertuzumab |
| 341 | `maleBc.sections.gbrca2Olaparib300Mg` | gBRCA2 — Olaparib 300 mg × 2/j (OlympiA / OlympiAD) | gBRCA2 — Olaparib 300 mg BID (OlympiA / OlympiAD) |
| 342 | `maleBc.sections.aspectsPsychosociaux` | Aspects Psychosociaux | Psychosocial Aspects |
| 343 | `maleBc.ui.k1` | 1 % | 1% |
| 344 | `maleBc.ui.k85` | 85 % | 85% |
| 345 | `maleBc.ui.portentGbrca2` | portent gBRCA2 | carry gBRCA2 |
| 346 | `maleBc.ui.k15` | 15 % | 15% |
| 347 | `maleBc.ui.vsBrca1Rare` | Vs BRCA1 rare | vs. BRCA1, rare |

## `app/olaparib-calculator.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 348 | `olaparibCalc.olaparib.statutBrcaGerminaleInconnu` | Statut BRCA germinale inconnu — test BRCA obligatoire avant toute décision | Germline BRCA status unknown — BRCA testing required before any decision |
| 349 | `olaparibCalc.olaparib.mutationGerminaleBrca12` | Mutation germinale BRCA1/2 absente — Olaparib non indiqué en adjuvant (OlympiA : gBRCA1/2 uniquement) | No germline BRCA1/2 mutation — adjuvant Olaparib not indicated (OlympiA: gBRCA1/2 only) |
| 350 | `olaparibCalc.olaparib.gbrca12NegatifOu` | • gBRCA1/2 : NÉGATIF ou non testé — critère obligatoire non rempli | • gBRCA1/2: NEGATIVE or not tested — required criterion not met |
| 351 | `olaparibCalc.olaparib.lOlaparibAdjuvantN` | L'olaparib adjuvant n'a de bénéfice démontré que chez les patientes gBRCA1/2 mutées (OlympiA) | Adjuvant olaparib has shown benefit only in gBRCA1/2-mutated patients (OlympiA) |
| 352 | `olaparibCalc.olaparib.orienterVersConsultationD` | Orienter vers consultation d'oncogénétique en urgence (délai < 4 semaines si chimiothérapie planifiée) | Refer urgently for genetic counseling (within < 4 weeks if chemotherapy is planned) |
| 353 | `olaparibCalc.olaparib.her2OlaparibAdjuvantNon` | HER2+ : Olaparib adjuvant non indiqué — OlympiA a exclu les tumeurs HER2+ | HER2+: adjuvant Olaparib not indicated — OlympiA excluded HER2+ tumors |
| 354 | `olaparibCalc.olaparib.statutHer2PositifCritere` | • Statut HER2 : POSITIF — critère d'exclusion OlympiA | • HER2 status: POSITIVE — OlympiA exclusion criterion |
| 355 | `olaparibCalc.olaparib.pourLesTumeursHer2` | Pour les tumeurs HER2+, le traitement post-néoadjuvant est T-DM1 si résidu tumoral (KATHERINE) | For HER2+ tumors, post-neoadjuvant treatment is T-DM1 if there is residual tumor (KATHERINE) |
| 356 | `olaparibCalc.olaparib.olaparibPeutEtreEnvisage` | Olaparib peut être envisagé en situation métastatique si gBRCA+ et progression sous anti-HER2 (selon guideline) | Olaparib may be considered in the metastatic setting if gBRCA+ and progression on anti-HER2 therapy (per guideline) |
| 357 | `olaparibCalc.olaparib.renseignezTousLesParametres` | Renseignez tous les paramètres pour évaluer l'éligibilité | Complete all parameters to assess eligibility |
| 358 | `olaparibCalc.olaparib.olaparibAdjuvantNecessiteQu` | Olaparib adjuvant nécessite qu'une chimiothérapie (néo)adjuvante ait été réalisée | Adjuvant Olaparib requires that (neo)adjuvant chemotherapy was given |
| 359 | `olaparibCalc.olaparib.chimiotherapieNonRealiseeCritere` | • Chimiothérapie : non réalisée — critère OlympiA non rempli | • Chemotherapy: not given — OlympiA criterion not met |
| 360 | `olaparibCalc.olaparib.olympiaOlaparibDemarreApres` | OlympiA : Olaparib démarré après la fin de la chimiothérapie et de la radiothérapie | OlympiA: Olaparib started after completion of chemotherapy and radiation therapy |
| 361 | `olaparibCalc.olaparib.enLAbsenceDe` | En l'absence de chimiothérapie, l'Olaparib n'a pas été évalué en adjuvant | Without chemotherapy, Olaparib has not been evaluated in the adjuvant setting |
| 362 | `olaparibCalc.olaparib.pcrObtenuApresNeoadjuvant` | pCR obtenu après néoadjuvant — Olaparib non recommandé en cas de réponse complète chez le TN gBRCA+ | pCR achieved after neoadjuvant therapy — Olaparib not recommended after a complete response in gBRCA+ TNBC |
| 363 | `olaparibCalc.olaparib.tripleNegatifNeoadjuvant` | Triple Négatif · Néoadjuvant | Triple-negative · Neoadjuvant |
| 364 | `olaparibCalc.olaparib.gbrca12Mute` | • gBRCA1/2 : MUTÉ ✓ | • gBRCA1/2: MUTATED ✓ |
| 365 | `olaparibCalc.olaparib.tripleNegatif` | • Triple Négatif ✓ | • Triple-negative ✓ |
| 366 | `olaparibCalc.olaparib.neoadjuvantAvecPcrOlympia` | • Néoadjuvant avec pCR : ✗ — OlympiA indique une réduction relative du risque dans le groupe non-pCR | • Neoadjuvant with pCR: ✗ — OlympiA reports a relative risk reduction in the non-pCR group |
| 367 | `olaparibCalc.olaparib.enCasDePcr` | En cas de pCR TN : le pronostic est bon, l'ajout d'olaparib n'a pas de bénéfice démontré dans ce groupe | TNBC with pCR: the prognosis is good; adding olaparib has no demonstrated benefit in this group |
| 368 | `olaparibCalc.olaparib.siKeynote522Realise` | Si KEYNOTE-522 réalisé avec pembrolizumab : continuer pembrolizumab × 9 cycles adjuvants | If KEYNOTE-522 was given with pembrolizumab: continue pembrolizumab × 9 adjuvant cycles |
| 369 | `olaparibCalc.olaparib.confirmerEnRcpLes` | Confirmer en RCP — les données long terme pour pCR + gBRCA sont en cours d'analyse | Confirm at MDT — long-term data for pCR + gBRCA are under analysis |
| 370 | `olaparibCalc.olaparib.tripleNegatifGbrca12` | Triple Négatif gBRCA1/2 muté avec résidu tumoral après néoadjuvant — ÉLIGIBLE OlympiA | Triple-negative gBRCA1/2-mutated with residual tumor after neoadjuvant therapy — ELIGIBLE for OlympiA |
| 371 | `olaparibCalc.olaparib.tripleNegatifNeoadjuvantNon` | Triple Négatif · Néoadjuvant · Non-pCR | Triple-negative · Neoadjuvant · Non-pCR |
| 372 | `olaparibCalc.olaparib.neoadjuvantAvecResiduTumoral` | • Néoadjuvant avec résidu tumoral (non-pCR) ✓ | • Neoadjuvant with residual tumor (non-pCR) ✓ |
| 373 | `olaparibCalc.olaparib.critereOlympiaRempliReduction` | Critère OlympiA rempli — réduction du risque de récidive invasive de 42% (HR 0,57) | OlympiA criterion met — 42% reduction in the risk of invasive recurrence (HR 0.57) |
| 374 | `olaparibCalc.olaparib.noteSiPembrolizumabAdministre` | Note : si pembrolizumab administré en néoadjuvant (KEYNOTE-522), ajouter pembrolizumab × 9 cycles en concomitant (schémas compatibles) | Note: if pembrolizumab was given in the neoadjuvant setting (KEYNOTE-522), add pembrolizumab × 9 cycles concurrently (compatible regimens) |
| 375 | `olaparibCalc.olaparib.preciserLeStatutDe` | Préciser le statut de réponse histologique (pCR / non-pCR) après néoadjuvant | Specify the pathologic response status (pCR / non-pCR) after neoadjuvant therapy |
| 376 | `olaparibCalc.olaparib.statutPcrNonRenseigne` | • Statut pCR : non renseigné | • pCR status: not entered |
| 377 | `olaparibCalc.olaparib.tripleNegatifGbrca122` | Triple Négatif gBRCA1/2 muté · {0} {1} — ÉLIGIBLE OlympiA en adjuvant | Triple-negative gBRCA1/2-mutated · {0} {1} — ELIGIBLE for adjuvant OlympiA |
| 378 | `olaparibCalc.olaparib.pt1n0TnGbrcaRisque` | pT1N0 TN gBRCA+ — risque trop faible pour l'indication OlympiA en adjuvant | pT1N0 TNBC gBRCA+ — risk too low for the adjuvant OlympiA indication |
| 379 | `olaparibCalc.olaparib.tripleNegatifAdjuvantD` | Triple Négatif · Adjuvant d'emblée | Triple-negative · Upfront adjuvant |
| 380 | `olaparibCalc.olaparib.adjuvantSansNeoadjuvant` | • Adjuvant (sans néoadjuvant) | • Adjuvant (no neoadjuvant therapy) |
| 381 | `olaparibCalc.olaparib.nonRenseigne` | non renseigné | not entered |
| 382 | `olaparibCalc.olaparib.critereOlympiaAdjuvantRempli` | Critère OlympiA adjuvant rempli : pT2+ OU ≥ pN1 | Adjuvant OlympiA criterion met: pT2+ OR ≥ pN1 |
| 383 | `olaparibCalc.olaparib.pt1n0LeRisqueResiduel` | pT1N0 : le risque résiduel est faible — OlympiA ne démontre pas de bénéfice dans ce groupe | pT1N0: residual risk is low — OlympiA shows no benefit in this group |
| 384 | `olaparibCalc.olaparib.demarrerApresLaFin` | Démarrer après la fin de la radiothérapie — ne pas administrer concomitant avec chimiothérapie | Start after completion of radiation therapy — do not give concurrently with chemotherapy |
| 385 | `olaparibCalc.olaparib.pcrObtenuOlaparibNon` | pCR obtenu — Olaparib non indiqué en adjuvant pour RH+/HER2- gBRCA+ en cas de réponse complète | pCR achieved — adjuvant Olaparib not indicated for HR+/HER2− gBRCA+ after a complete response |
| 386 | `olaparibCalc.olaparib.rhHer2NeoadjuvantPcr` | RH+/HER2- · Néoadjuvant · pCR | HR+/HER2− · Neoadjuvant · pCR |
| 387 | `olaparibCalc.olaparib.neoadjuvantAvecPcrCps` | • Néoadjuvant avec pCR : ✗ — CPS-EG non calculable (pas de résidu) | • Neoadjuvant with pCR: ✗ — CPS-EG cannot be calculated (no residual disease) |
| 388 | `olaparibCalc.olaparib.enCasDePcr2` | En cas de pCR RH+HER2- : l'hormonothérapie ± CDK4/6i adjuvant est la stratégie standard | HR+/HER2− with pCR: adjuvant endocrine therapy ± CDK4/6i is the standard strategy |
| 389 | `olaparibCalc.olaparib.rhHer2Gbrca12` | RH+/HER2- gBRCA1/2 muté · non-pCR · CPS-EG {0} (≥ 3) — ÉLIGIBLE OlympiA | HR+/HER2− gBRCA1/2-mutated · non-pCR · CPS-EG {0} (≥ 3) — ELIGIBLE for OlympiA |
| 390 | `olaparibCalc.olaparib.rhHer2Gbrca122` | RH+/HER2- gBRCA1/2 muté · non-pCR · CPS-EG {0} (< 3) — Non éligible OlympiA (risque insuffisant) | HR+/HER2− gBRCA1/2-mutated · non-pCR · CPS-EG {0} (< 3) — Not eligible for OlympiA (insufficient risk) |
| 391 | `olaparibCalc.olaparib.rhHer2Gbrca123` | RH+/HER2- gBRCA1/2 muté · non-pCR — Calculer le score CPS-EG pour finaliser l'éligibilité | HR+/HER2− gBRCA1/2-mutated · non-pCR — Calculate the CPS-EG score to finalize eligibility |
| 392 | `olaparibCalc.olaparib.rhHer2NeoadjuvantNon` | RH+/HER2- · Néoadjuvant · Non-pCR | HR+/HER2− · Neoadjuvant · Non-pCR |
| 393 | `olaparibCalc.olaparib.cpsEg3Risque` | CPS-EG {0} < 3 : risque résiduel insuffisant pour justifier l'olaparib selon OlympiA | CPS-EG {0} < 3: residual risk insufficient to justify olaparib per OlympiA |
| 394 | `olaparibCalc.olaparib.calculerLeScoreCps` | Calculer le score CPS-EG sur https://www3.mdanderson.org/app/medcalc/cps-eg/ | Calculate the CPS-EG score at https://www3.mdanderson.org/app/medcalc/cps-eg/ |
| 395 | `olaparibCalc.olaparib.demarrerApresLaFin2` | Démarrer après la fin de la radiothérapie — en association avec l'hormonothérapie | Start after completion of radiation therapy — in combination with endocrine therapy |
| 396 | `olaparibCalc.olaparib.preciserLeStatutDe2` | Préciser le statut de réponse histologique (pCR / non-pCR) | Specify the pathologic response status (pCR / non-pCR) |
| 397 | `olaparibCalc.olaparib.rhHer2Neoadjuvant` | RH+/HER2- · Néoadjuvant | HR+/HER2− · Neoadjuvant |
| 398 | `olaparibCalc.olaparib.statutPcrNonRenseigne2` | • Statut pCR : non renseigné — requis pour RH+/HER2- | • pCR status: not entered — required for HR+/HER2− |
| 399 | `olaparibCalc.olaparib.rhHer2Gbrca124` | RH+/HER2- gBRCA1/2 muté · ≥ 4 N+ — ÉLIGIBLE OlympiA adjuvant | HR+/HER2− gBRCA1/2-mutated · ≥ 4 N+ — ELIGIBLE for adjuvant OlympiA |
| 400 | `olaparibCalc.olaparib.rhHer2Gbrca125` | RH+/HER2- gBRCA1/2 muté · {0} — Critère OlympiA adjuvant non atteint (seuil : ≥ 4 N+) | HR+/HER2− gBRCA1/2-mutated · {0} — Adjuvant OlympiA criterion not met (threshold: ≥ 4 N+) |
| 401 | `olaparibCalc.olaparib.rhHer2AdjuvantD` | RH+/HER2- · Adjuvant d'emblée | HR+/HER2− · Upfront adjuvant |
| 402 | `olaparibCalc.olaparib.critereOlympiaRempli` | ✓ critère OlympiA rempli | ✓ OlympiA criterion met |
| 403 | `olaparibCalc.olaparib.seuilNonAtteint` | ✗ seuil non atteint | ✗ threshold not reached |
| 404 | `olaparibCalc.olaparib.olympiaAdjuvantRhHer2` | OlympiA adjuvant RH+HER2- : ≥ 4 N+ confirmé — réduction du risque de récidive invasive 42% (HR 0,58) | Adjuvant OlympiA HR+/HER2−: ≥ 4 N+ confirmed — 42% reduction in the risk of invasive recurrence (HR 0.58) |
| 405 | `olaparibCalc.olaparib.olympiaRhHer2En` | OlympiA RH+HER2- en adjuvant : critère ≥ 4 N+ requis. Pour 1-3 N+, envisager abemaciclib (monarchE) ± olaparib si néoadjuvant non-pCR + CPS-EG ≥ 3 | Adjuvant OlympiA HR+/HER2−: ≥ 4 N+ required. For 1–3 N+, consider abemaciclib (monarchE) ± olaparib if neoadjuvant non-pCR + CPS-EG ≥ 3 |
| 406 | `olaparibCalc.olaparib.alternativePourN1Haut` | Alternative pour N1 haut risque : discuter traitement néoadjuvant pour permettre l'évaluation pCR + CPS-EG | Alternative for high-risk N1: consider neoadjuvant treatment to allow pCR + CPS-EG assessment |
| 407 | `olaparibCalc.olaparib.siIndicationCdk46i` | Si indication CDK4/6i (abemaciclib) concomitante : l'olaparib est à privilégier — bénéfice en OS démontré dans OlympiA (HR 0,68) vs absence de données OS pour abemaciclib adjuvant à ce jour | If there is a concurrent CDK4/6i (abemaciclib) indication: prefer olaparib — OS benefit demonstrated in OlympiA (HR 0.68) vs no OS data for adjuvant abemaciclib to date |
| 408 | `olaparibCalc.olaparib.parametresInsuffisantsPourEvaluer` | Paramètres insuffisants pour évaluer l'éligibilité | Insufficient parameters to assess eligibility |
| 409 | `olaparibCalc.ui.tripleNegatifLuminalRh` | Triple Négatif · Luminal RH+/HER2- | Triple-negative · Luminal HR+/HER2− |
| 410 | `olaparibCalc.ui.olympiaTuttNejm2021` | OlympiA (Tutt, NEJM 2021 — 4 ans de suivi) | OlympiA (Tutt, NEJM 2021 — 4-year follow-up) |
| 411 | `olaparibCalc.ui.hr058Reduction` | HR 0,58 — réduction récidive invasive 42% | HR 0.58 — 42% reduction in invasive recurrence |
| 412 | `olaparibCalc.ui.hr057Reduction` | HR 0,57 — réduction métastases distantes 43% | HR 0.57 — 43% reduction in distant metastases |
| 413 | `olaparibCalc.ui.hr068Benefice` | HR 0,68 — bénéfice en survie globale à 4 ans (p = 0,009) | HR 0.68 — overall survival benefit at 4 years (p = 0.009) |
| 414 | `olaparibCalc.ui.k300Mg2J` | 300 mg × 2/j × 12 mois — après chimio et radiothérapie | 300 mg BID × 12 months — after chemo and radiation therapy |
| 415 | `olaparibCalc.ui.testEnSangPeripherique` | Test en sang périphérique — mutation germinale pathogène confirmée | Peripheral blood test — confirmed pathogenic germline mutation |
| 416 | `olaparibCalc.ui.mute` | MUTÉ | MUTATED |
| 417 | `olaparibCalc.ui.gbrca1OuGbrca2` | gBRCA1 ou gBRCA2 | gBRCA1 or gBRCA2 |
| 418 | `olaparibCalc.ui.nonMute` | Non muté | Wild type |
| 419 | `olaparibCalc.ui.nonTeste` | Non testé | Not tested |
| 420 | `olaparibCalc.ui.her2Negatif` | HER2 négatif | HER2-negative |
| 421 | `olaparibCalc.ui.ihc01Ou` | IHC 0-1 ou FISH- | IHC 0–1 or FISH− |
| 422 | `olaparibCalc.ui.ihc3OuFish` | IHC 3+ ou FISH+ | IHC 3+ or FISH+ |
| 423 | `olaparibCalc.ui.tripleNegatif` | Triple Négatif | Triple-negative |
| 424 | `olaparibCalc.ui.reOuRpHer2` | RE+ ou RP+, HER2- | ER+ or PR+, HER2− |
| 425 | `olaparibCalc.ui.neoadjuvante` | Néoadjuvante | Neoadjuvant |
| 426 | `olaparibCalc.ui.avantChirurgie` | Avant chirurgie | Before surgery |
| 427 | `olaparibCalc.ui.apresChirurgie` | Après chirurgie | After surgery |
| 428 | `olaparibCalc.ui.ypt0ypn0OuYpt0Is` | ypT0ypN0 ou ypT0/is ypN0 selon définition de l'essai | ypT0ypN0 or ypT0/is ypN0 per the trial definition |
| 429 | `olaparibCalc.ui.residuTumoral` | Résidu tumoral | Residual tumor |
| 430 | `olaparibCalc.ui.seuilOlympiaRhHer2` | Seuil OlympiA RH+/HER2- néoadjuvant : CPS-EG ≥ 3 | OlympiA threshold for HR+/HER2− neoadjuvant: CPS-EG ≥ 3 |
| 431 | `olaparibCalc.ui.stadeTumoralDefinitifPt` | Stade tumoral définitif (pT) | Final tumor stage (pT) |
| 432 | `olaparibCalc.ui.envahissementGanglionnaireDefinitifPn` | Envahissement ganglionnaire définitif (pN) | Final nodal involvement (pN) |
| 433 | `olaparibCalc.ui.eligibleOlaparibIndique` | ÉLIGIBLE — Olaparib indiqué | ELIGIBLE — Olaparib indicated |
| 434 | `olaparibCalc.ui.nonEligible` | NON ÉLIGIBLE | NOT ELIGIBLE |
| 435 | `olaparibCalc.ui.duree` | Durée : | Duration: |
| 436 | `olaparibCalc.ui.k12MoisApresChimio` | 12 mois — après chimio et radiothérapie | 12 months — after chemo and radiation therapy |
| 437 | `olaparibCalc.ui.essai` | Essai : | Trial: |
| 438 | `olaparibCalc.ui.pointsClesOlaparibAdjuvant` | Points clés — Olaparib adjuvant | Key Points — Adjuvant Olaparib |
| 439 | `olaparibCalc.ui.sequence` | Séquence | Sequence |
| 440 | `olaparibCalc.ui.apresChimioNeoAdjuvante` | Après chimio (néo)adjuvante complète + radiothérapie — ne jamais débuter pendant la chimio | After complete (neo)adjuvant chemo + radiation therapy — never start during chemo |
| 441 | `olaparibCalc.ui.rhDebuterHormonotherapieEn` | RH+ : débuter hormonothérapie en concomitant (tamoxifène ou IA selon statut ménopausique) | HR+: start endocrine therapy concurrently (tamoxifen or AI depending on menopausal status) |
| 442 | `olaparibCalc.ui.siEligibleOlaparibEt` | Si éligible Olaparib ET Abemaciclib (monarchE) : privilégier Olaparib (OS démontrée vs absence données OS monarchE) | If eligible for both Olaparib AND Abemaciclib (monarchE): prefer Olaparib (OS demonstrated vs no OS data from monarchE) |
| 443 | `olaparibCalc.ui.nfsMensuelleToleranceDigestive` | NFS mensuelle · Tolérance digestive et fatigue · Éviter grossesse (tératogène) | Monthly CBC · GI tolerance and fatigue · Avoid pregnancy (teratogenic) |
| 444 | `olaparibCalc.ui.oncogenetique` | Oncogénétique | Genetic counseling |
| 445 | `olaparibCalc.ui.testBrcaSurSang` | Test BRCA sur sang périphérique systématique : TN < 60 ans, tous RH+ N+ avec indication chimio | Routine peripheral-blood BRCA testing: TNBC < 60 years, all HR+ N+ with an indication for chemotherapy |
| 446 | `olaparibCalc.ui.outilDAideA` | Outil d'aide à la décision — toute indication d'Olaparib doit être validée en RCP et confirmée par un test BRCA germinale certifié (laboratoire accrédité). | Decision-support tool — every Olaparib indication must be confirmed at MDT and by a certified germline BRCA test (accredited laboratory). |
| 447 | `olaparibCalc.olaparib.her2` | • HER2- ✓ | • HER2− ✓ |
| 448 | `olaparibCalc.olaparib.scoreCpsEg` | • Score CPS-EG : {0} {1} | • CPS-EG score: {0} {1} |
| 449 | `olaparibCalc.olaparib.requis` | — requis | — required |
| 450 | `olaparibCalc.ui.olympiaTrialGbrca12` | OlympiA trial — gBRCA1/2 · HER2- · SENORIF 2026 | OlympiA trial — gBRCA1/2 · HER2− · SENORIF 2026 |
| 451 | `olaparibCalc.ui.her2Positif` | HER2 positif | HER2-positive |
| 452 | `olaparibCalc.ui.luminalRh` | Luminal RH+ | Luminal HR+ |
| 453 | `olaparibCalc.ui.adjuvante` | Adjuvante | Adjuvant |
| 454 | `olaparibCalc.ui.pasDeChimio` | Pas de chimio | No chemo |
| 455 | `olaparibCalc.ui.pcrObtenu` | pCR obtenu | pCR achieved |
| 456 | `olaparibCalc.ui.calculCpsEgMdanderson` | Calcul CPS-EG : mdanderson.org/app/medcalc/cps-eg/ | CPS-EG calculator: mdanderson.org/app/medcalc/cps-eg/ |
| 457 | `olaparibCalc.ui.dose` | Dose : | Dose: |
| 458 | `olaparibCalc.ui.olaparib300Mg2` | Olaparib 300 mg × 2/j en continu | Olaparib 300 mg BID continuously |
| 459 | `olaparibCalc.ui.association` | Association | Combination |
| 460 | `olaparibCalc.ui.vsCdk46i` | vs CDK4/6i | vs CDK4/6i |
| 461 | `olaparibCalc.ui.surveillance` | Surveillance | Monitoring |

## `app/tnbc-hub.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 462 | `tnbcHub.ui.standardDeSoinsTn` | Standard de soins TN stade II–III : Pembrolizumab + chimiothérapie (KEYNOTE-522) — indépendant du statut PD-L1 | Standard of care for stage II–III TNBC: Pembrolizumab + chemotherapy (KEYNOTE-522) — regardless of PD-L1 status |
| 463 | `tnbcHub.ui.efsHr5Ans` | EFS HR (5 ans) | EFS HR (5 years) |
| 464 | `tnbcHub.ui.efsA5Ans` | EFS à 5 ans | 5-year EFS |
| 465 | `tnbcHub.ui.eligibiliteT2n02Cm` | Éligibilité : T2N0 (≥ 2 cm), T1c N+ ou T2-4 N0-3 · Stade II–III confiré | Eligibility: T2N0 (≥ 2 cm), T1c N+ or T2–4 N0–3 · Confirmed stage II–III |
| 466 | `tnbcHub.ui.statutPdL1Non` | Statut PD-L1 NON REQUIS pour initiation | PD-L1 status NOT REQUIRED to start |
| 467 | `tnbcHub.ui.beneficeDemontreQuelqueSoit` | Bénéfice démontré quelque soit CPS — tester néanmoins (guide la phase métastatique) | Benefit shown regardless of CPS — test anyway (guides the metastatic phase) |
| 468 | `tnbcHub.ui.schemaNeoadjuvant8Cycles` | Schéma néoadjuvant — 8 cycles total | Neoadjuvant regimen — 8 cycles in total |
| 469 | `tnbcHub.ui.phase1Pembro200` | Phase 1 : Pembro 200 mg + Carboplatine AUC5 + Paclitaxel 80 mg/m² (q3w × 4 ou qw × 12) → Phase 2 : Pembro 200 mg + Doxorubicine 60 mg/m² + Cyclophosphamide 600 mg/m² (q3w × 4) | Phase 1: Pembro 200 mg + Carboplatin AUC 5 + Paclitaxel 80 mg/m² (q3w × 4 or qw × 12) → Phase 2: Pembro 200 mg + Doxorubicin 60 mg/m² + Cyclophosphamide 600 mg/m² (q3w × 4) |
| 470 | `tnbcHub.ui.bilanThyroidienTshAvant` | Bilan thyroïdien (TSH) avant chaque cycle · Cortisol matin si fatigue inexpliquée · Toute pneumopathie → TDM + arrêt pembro + prednisone 1–2 mg/kg | Thyroid function (TSH) before each cycle · Morning cortisol if unexplained fatigue · Any pneumonitis → CT + stop pembro + prednisone 1–2 mg/kg |
| 471 | `tnbcHub.ui.contreIndicationsAbsoluesA` | Contre-indications absolues à l'immunothérapie | Absolute contraindications to immunotherapy |
| 472 | `tnbcHub.ui.maladieAutoImmuneActive` | Maladie auto-immune active sévère (lupus, MICI active, myasthénie) · Corticothérapie systémique > 10 mg/j prednisone · Greffe d'organe solide · Grossesse | Severe active autoimmune disease (lupus, active IBD, myasthenia gravis) · Systemic corticosteroids > 10 mg/day prednisone · Solid organ transplant · Pregnancy |
| 473 | `tnbcHub.ui.geparnuevoDurvalumabProtocoleRecherche` | GeparNuevo — Durvalumab (Protocole Recherche) | GeparNuevo — Durvalumab (Research Protocol) |
| 474 | `tnbcHub.ui.durvalumab750MgQ2w` | Durvalumab 750 mg q2w + nab-Paclitaxel 125 mg/m² qw (×8) → EC q2w (×4) → Chirurgie | Durvalumab 750 mg q2w + nab-Paclitaxel 125 mg/m² qw (×8) → EC q2w (×4) → Surgery |
| 475 | `tnbcHub.ui.dfsTendancePositiveMais` | DFS : tendance positive mais pas encore significative à long terme | DFS: positive trend but not yet significant in the long term |
| 476 | `tnbcHub.ui.donneesOsNonMatures` | Données OS non matures — pas encore approuvé en standard · Alternative à discuter en RCP si CI pembrolizumab et patient éligible essai | OS data immature — not yet approved as standard · Alternative to discuss at MDT if pembrolizumab is contraindicated and the patient is trial-eligible |
| 477 | `tnbcHub.ui.pcr58Vs41` | pCR 58 % vs 41 % · Pas d'approbation EMA obtenue sur données OS | pCR 58% vs 41% · No EMA approval obtained on OS data |
| 478 | `tnbcHub.ui.chimioNeoadjuvanteStandardCi` | Chimio Néoadjuvante Standard (CI Immunothérapie) | Standard Neoadjuvant Chemo (Immunotherapy Contraindicated) |
| 479 | `tnbcHub.ui.ac4Docetaxel4` | AC × 4 → Docétaxel × 4 — ou Paclitaxel hebdomadaire × 12 | AC × 4 → Docetaxel × 4 — or weekly Paclitaxel × 12 |
| 480 | `tnbcHub.ui.carboplatineAuc5Q3wEnvisageable` | + Carboplatine AUC5 q3w envisageable (BRCA1/2 muté, stade III) · Bénéfice platine NéoALLTO / GeparSixto : ΔpCR +10 pts en TN | + Carboplatin AUC 5 q3w may be considered (BRCA1/2-mutated, stage III) · Platinum benefit NeoALLTO / GeparSixto: ΔpCR +10 points in TNBC |
| 481 | `tnbcHub.ui.ddAcQ2w4` | dd-AC q2w × 4 → dd-Paclitaxel q2w × 4 · NCCN catégorie 2A · Préféré si CI immunothérapie et âge < 65 ans | dd-AC q2w × 4 → dd-Paclitaxel q2w × 4 · NCCN category 2A · Preferred if immunotherapy is contraindicated and age < 65 years |
| 482 | `tnbcHub.ui.preTraitementBrca12` | Pré-traitement BRCA1/2 + | Pretreatment BRCA1/2+ |
| 483 | `tnbcHub.ui.platinesCarboplatineCisplatineCarboplatine` | Platines (carboplatine/cisplatine) + carboplatine recommandés en synergie avec déficit de recombinaison homologue (HRD) | Platinum agents (carboplatin/cisplatin) + carboplatin recommended for synergy with homologous recombination deficiency (HRD) |
| 484 | `tnbcHub.ui.evaluationDeLaReponse` | Évaluation de la Réponse | Response Assessment |
| 485 | `tnbcHub.ui.irmMammaireMidTraitement` | IRM mammaire mid-traitement (après 4 cycles) | Breast MRI at mid-treatment (after 4 cycles) |
| 486 | `tnbcHub.ui.evalueLaReponseRadiologique` | Évalue la réponse radiologique · Si progression → discussion RCP : changer protocole ou chirurgie d'emblée | Assesses radiologic response · If progression → MDT discussion: change regimen or proceed to surgery |
| 487 | `tnbcHub.ui.definitionPcrYpt0Is` | Définition pCR (ypT0/is ypN0) | pCR definition (ypT0/is ypN0) |
| 488 | `tnbcHub.ui.absenceDeCarcinomeInvasif` | Absence de carcinome invasif résiduel dans le sein ET les ganglions · ypT0/is ypN0 : meilleur pronostic · Non-pCR → traitement adjuvant intensifié | No residual invasive carcinoma in the breast AND the nodes · ypT0/is ypN0: best prognosis · Non-pCR → escalated adjuvant treatment |
| 489 | `tnbcHub.ui.timingChirurgical36` | Timing chirurgical : 3–6 semaines après fin néoadjuvant | Surgical timing: 3–6 weeks after completing neoadjuvant therapy |
| 490 | `tnbcHub.ui.leTraitementAdjuvantTn` | Le traitement adjuvant TN dépend du traitement néoadjuvant reçu (avec ou sans pembrolizumab) et du statut pCR. | Adjuvant treatment of TNBC depends on the neoadjuvant treatment received (with or without pembrolizumab) and on pCR status. |
| 491 | `tnbcHub.ui.siNeoadjuvantAvecPembrolizumab` | Si Néoadjuvant avec Pembrolizumab (KEYNOTE-522) | If Neoadjuvant Therapy Included Pembrolizumab (KEYNOTE-522) |
| 492 | `tnbcHub.ui.suiteLogiqueDuBras` | Suite logique du bras KEYNOTE-522 · Durée : 27 semaines · Pas de chimiothérapie adjuvante supplémentaire · Bénéfice EFS démontré même en pCR (HR 0,63 sur tout le bras) | Continuation of the KEYNOTE-522 arm · Duration: 27 weeks · No additional adjuvant chemotherapy · EFS benefit shown even with pCR (HR 0.63 across the whole arm) |
| 493 | `tnbcHub.ui.nonPcrApresNeo` | Non-pCR après néo pembro → Pembro adj × 9 cycles + discuter capécitabine | Non-pCR after neoadjuvant pembro → adjuvant pembro × 9 cycles + consider capecitabine |
| 494 | `tnbcHub.ui.donneesCreateXNon` | Données CREATE-X non directement applicables au bras pembro · En pratique : capécitabine discutée en RCP si résidu significatif (ypT2+ ou ypN+) · Pas de validation prospective de la combinaison | CREATE-X data not directly applicable to the pembro arm · In practice: capecitabine discussed at MDT if significant residual disease (ypT2+ or ypN+) · No prospective validation of the combination |
| 495 | `tnbcHub.ui.siGbrca12Olaparib` | Si gBRCA1/2+ → Olaparib 300 mg bid × 1 an (OlympiA) en association ou séquence | If gBRCA1/2+ → Olaparib 300 mg BID × 1 year (OlympiA) in combination or sequence |
| 496 | `tnbcHub.ui.combinaisonPembroAdjOlaparib` | Combinaison pembro adj + olaparib : données émergentes — décision RCP indispensable | Adjuvant pembro + olaparib combination: emerging data — MDT decision essential |
| 497 | `tnbcHub.ui.capecitabineCreateXSans` | Capécitabine — CREATE-X (Sans Pembrolizumab Néo) | Capecitabine — CREATE-X (No Neoadjuvant Pembrolizumab) |
| 498 | `tnbcHub.ui.nejm2017SousGroupe` | NEJM 2017 — sous-groupe TN · JCO 2021 mise à jour | NEJM 2017 — TNBC subgroup · JCO 2021 update |
| 499 | `tnbcHub.ui.duree` | Durée | Duration |
| 500 | `tnbcHub.ui.indicationResiduInvasifNon` | Indication : résidu invasif (non-pCR) après chimio néo SANS pembrolizumab | Indication: invasive residual disease (non-pCR) after neoadjuvant chemo WITHOUT pembrolizumab |
| 501 | `tnbcHub.ui.reduireA1000Mg` | Réduire à 1000 mg/m² si CrCl 30–49 mL/min · Arrêt si CrCl < 30 mL/min · Cap par prise : 1500 mg (BSA > 1,43 m²) | Reduce to 1000 mg/m² if CrCl 30–49 mL/min · Stop if CrCl < 30 mL/min · Cap per dose: 1500 mg (BSA > 1.43 m²) |
| 502 | `tnbcHub.ui.beneficeOsMassifDans` | Bénéfice OS massif dans le sous-groupe TN : HR 0,52 (IC 0,30–0,90) | Large OS benefit in the TNBC subgroup: HR 0.52 (CI 0.30–0.90) |
| 503 | `tnbcHub.ui.analyseCbcsg010AsiatiquesConfirme` | Analyse CBCSG010 (asiatiques) confirme le bénéfice · Mécanisme : élimination de clone non sensible aux anthracyclines/taxanes | CBCSG010 analysis (Asian patients) confirms the benefit · Mechanism: elimination of clones not sensitive to anthracyclines/taxanes |
| 504 | `tnbcHub.ui.toxicitesPrincipalesASurveiller` | Toxicités principales à surveiller | Main toxicities to monitor |
| 505 | `tnbcHub.ui.syndromePiedMainHfs` | Syndrome pied-main (HFS) : G2 → réduire 25 % · G3 → suspendre · Diarrhée G2+ → lopéramide + adapter dose · Bilan hépatique + créatinine avant chaque cycle | Hand-foot syndrome (HFS): G2 → reduce 25% · G3 → hold · Diarrhea G2+ → loperamide + adjust dose · LFTs + creatinine before each cycle |
| 506 | `tnbcHub.ui.phaseIiiEnCours` | Phase III en cours — SWOG/EVER-132 · Non approuvé adjuvant | Phase III ongoing — SWOG/EVER-132 · Not approved in the adjuvant setting |
| 507 | `tnbcHub.ui.indicationInvestigationnelleNonPcr` | Indication investigationnelle : non-pCR TN après chimio néoadjuvante | Investigational indication: TNBC non-pCR after neoadjuvant chemo |
| 508 | `tnbcHub.ui.ever132Nct04230109Sacituzumab` | EVER-132 (NCT04230109) : sacituzumab 10 mg/kg J1 J8 q21j vs capécitabine · Résultats attendus 2025–2026 | EVER-132 (NCT04230109): sacituzumab 10 mg/kg D1 D8 q21d vs capecitabine · Results expected 2025–2026 |
| 509 | `tnbcHub.ui.nePasPrescrireHors` | Ne pas prescrire hors essai clinique actuellement | Do not prescribe outside a clinical trial at this time |
| 510 | `tnbcHub.ui.k12Ans` | 1–2 ans | 1–2 years |
| 511 | `tnbcHub.ui.eligibiliteTnGbrca12` | Éligibilité TN : gBRCA1/2 muté, HER2−, stade III ou non-pCR après néoadjuvant | TNBC eligibility: gBRCA1/2-mutated, HER2−, stage III or non-pCR after neoadjuvant therapy |
| 512 | `tnbcHub.ui.doseFixe300Mg` | Dose fixe : 300 mg × 2/j (bid) · 1 an minimum · Après fin de chimio adj | Fixed dose: 300 mg BID · at least 1 year · After completing adjuvant chemo |
| 513 | `tnbcHub.ui.nfsMensuel6Mois` | NFS mensuel × 6 mois → trimestriel · Risque SMD/LAM < 1 % — surveiller | Monthly CBC × 6 months → every 3 months · MDS/AML risk < 1% — monitor |
| 514 | `tnbcHub.ui.siPembroAdjEn` | Si pembro adj en cours + gBRCA+ : olaparib après fin de pembro ou en séquence selon toxicité | If adjuvant pembro ongoing + gBRCA+: olaparib after pembro or in sequence depending on toxicity |
| 515 | `tnbcHub.ui.decisionDe1ereLigne` | Décision de 1ère ligne : tester PD-L1 (CPS 22C3), gBRCA1/2, TROP-2 et HER2-ultralow avant initiation | First-line decision: test PD-L1 (CPS 22C3), gBRCA1/2, TROP-2, and HER2-ultralow before starting |
| 516 | `tnbcHub.ui.k1ereLignePembrolizumabChimio` | 1ère Ligne — Pembrolizumab + Chimio (KEYNOTE-355) | First Line — Pembrolizumab + Chemo (KEYNOTE-355) |
| 517 | `tnbcHub.ui.beneficeOsDemontreUniquement` | Bénéfice OS démontré uniquement CPS ≥ 10 · FDA a étendu à CPS ≥ 1 (HR 0,73 PFS) mais bénéfice OS moins clair | OS benefit shown only for CPS ≥ 10 · FDA extended to CPS ≥ 1 (PFS HR 0.73) but OS benefit less clear |
| 518 | `tnbcHub.ui.chimiotherapieDePartenaire3` | Chimiothérapie de partenaire — 3 options | Partner chemotherapy — 3 options |
| 519 | `tnbcHub.ui.nabPaclitaxel100Mg` | ① nab-Paclitaxel 100 mg/m² J1 J8 J15 q28j (préféré TNBC) · ② Paclitaxel 90 mg/m² J1 J8 J15 q28j · ③ Gemcitabine 1000 mg/m² J1 J8 + Carboplatine AUC2 J1 J8 q21j | ① nab-Paclitaxel 100 mg/m² D1 D8 D15 q28d (preferred in TNBC) · ② Paclitaxel 90 mg/m² D1 D8 D15 q28d · ③ Gemcitabine 1000 mg/m² D1 D8 + Carboplatin AUC 2 D1 D8 q21d |
| 520 | `tnbcHub.ui.pembrolizumab200MgQ3w` | Pembrolizumab 200 mg q3w jusqu'à progression ou 35 cycles (2 ans) | Pembrolizumab 200 mg q3w until progression or 35 cycles (2 years) |
| 521 | `tnbcHub.ui.siProgressionSousPembro` | Si progression sous pembro + chimio | If progression on pembro + chemo |
| 522 | `tnbcHub.ui.arreterPembrolizumabPasserA` | Arrêter pembrolizumab · Passer à la 2ème ligne (sacituzumab govitecan si non reçu avant) | Stop pembrolizumab · Move to second line (sacituzumab govitecan if not received before) |
| 523 | `tnbcHub.ui.k1ereLigneGbrca12` | 1ère Ligne — gBRCA1/2 Muté (Alternative/Combinaison) | First Line — gBRCA1/2-Mutated (Alternative/Combination) |
| 524 | `tnbcHub.ui.olaparib300MgBid` | Olaparib 300 mg bid (OlympiAD) si gBRCA1/2+ en 1ère ou 2ème ligne | Olaparib 300 mg BID (OlympiAD) if gBRCA1/2+ in first or second line |
| 525 | `tnbcHub.ui.pfsHr058` | PFS HR 0,58 · mPFS 7,0 vs 4,2 mois · OS tendance non significative (HR 0,90) | PFS HR 0.58 · mPFS 7.0 vs 4.2 months · OS non-significant trend (HR 0.90) |
| 526 | `tnbcHub.ui.pfsHr054` | PFS HR 0,54 · mPFS 8,6 vs 5,6 mois · Profil tolérance similaire à olaparib | PFS HR 0.54 · mPFS 8.6 vs 5.6 months · Tolerability profile similar to olaparib |
| 527 | `tnbcHub.ui.brcaPdL1Cps` | BRCA + PD-L1 CPS ≥ 10 : privilégier pembrolizumab en 1ère ligne | BRCA + PD-L1 CPS ≥ 10: prefer first-line pembrolizumab |
| 528 | `tnbcHub.ui.parpInhibiteurEnSequence` | PARP inhibiteur en séquence si progression sous pembro — ou combinaison si essai disponible | PARP inhibitor in sequence if progression on pembro — or combination if a trial is available |
| 529 | `tnbcHub.ui.brcaSansPdL1` | BRCA+ sans PD-L1 CPS ≥ 10 : PARP inhibiteur ou chimio standard | BRCA+ without PD-L1 CPS ≥ 10: PARP inhibitor or standard chemo |
| 530 | `tnbcHub.ui.k2emeLigneSacituzumabGovitecan` | 2ème Ligne — Sacituzumab Govitecan (ASCENT) ★ | Second Line — Sacituzumab Govitecan (ASCENT) ★ |
| 531 | `tnbcHub.ui.agentAdcAntiTrop` | Agent : ADC anti-TROP-2 · SN-38 payload (topoisomérase I) | Agent: anti-TROP-2 ADC · SN-38 payload (topoisomerase I) |
| 532 | `tnbcHub.ui.expressionTrop2Non` | Expression TROP-2 non requise pour éligibilité (expression quasi-universelle en TNBC) | TROP-2 expression not required for eligibility (near-universal expression in TNBC) |
| 533 | `tnbcHub.ui.dose10MgKg` | Dose : 10 mg/kg IV J1 J8 q21j — jusqu'à progression ou toxicité inacceptable | Dose: 10 mg/kg IV D1 D8 q21d — until progression or unacceptable toxicity |
| 534 | `tnbcHub.ui.eligibiliteAscent2Lignes` | Éligibilité ASCENT : ≥ 2 lignes préalables dont ≥ 1 chimio | ASCENT eligibility: ≥ 2 prior lines including ≥ 1 chemotherapy |
| 535 | `tnbcHub.ui.enPratiqueEnFrance` | En pratique en France/Maroc : 2ème ligne après anthracycline/taxane · Non disponible si non prétraité | In practice in France/Morocco: second line after anthracycline/taxane · Not available if not pretreated |
| 536 | `tnbcHub.ui.testUgt1a128Avant` | Test UGT1A1*28 avant initiation | UGT1A1*28 testing before starting |
| 537 | `tnbcHub.ui.homozygotes282810` | Homozygotes *28/*28 (~10 %) : risque neutropénie et diarrhée augmenté → débuter à 7,5 mg/kg · G-CSF prophylactique si UGT1A1*28/*28 | *28/*28 homozygotes (~10%): increased risk of neutropenia and diarrhea → start at 7.5 mg/kg · Prophylactic G-CSF if UGT1A1*28/*28 |
| 538 | `tnbcHub.ui.toxicitesCritiquesAGerer` | Toxicités critiques à gérer | Critical toxicities to manage |
| 539 | `tnbcHub.ui.neutropenieG3451` | Neutropénie G3-4 : 51 % → G-CSF si G3 récidivant · Diarrhée G3 : 10 % → lopéramide agressif dès selle molle · Alopécie : quasi universelle | Grade 3–4 neutropenia: 51% → G-CSF if recurrent G3 · Grade 3 diarrhea: 10% → aggressive loperamide from the first loose stool · Alopecia: near-universal |
| 540 | `tnbcHub.ui.dyspneeNouvelleTdmThorax` | Dyspnée nouvelle → TDM thorax · G1-2 : suspendre + corticoïdes · G3-4 : ARRÊT DÉFINITIF | New dyspnea → chest CT · G1–2: hold + corticosteroids · G3–4: PERMANENT DISCONTINUATION |
| 541 | `tnbcHub.ui.k2emeLigneTDxd` | 2ème Ligne — T-DXd (DESTINY-Breast06) : HER2-Ultralow/Low TN | Second Line — T-DXd (DESTINY-Breast06): HER2-Ultralow/Low TNBC |
| 542 | `tnbcHub.ui.statutHer2LowOu` | Statut HER2-low ou HER2-ultralow OBLIGATOIRE — réévaluer la biopsie métastatique | HER2-low or HER2-ultralow status REQUIRED — reassess the metastatic biopsy |
| 543 | `tnbcHub.ui.her2LowIhc1` | HER2-low : IHC 1+ ou IHC 2+ ISH− · HER2-ultralow (DB06) : IHC > 0 avec faint incomplete staining < 10 % cellules · HER2-0 strict (aucune coloration) : EXCLU | HER2-low: IHC 1+ or IHC 2+ ISH− · HER2-ultralow (DB06): IHC > 0 with faint incomplete staining in < 10% of cells · Strict HER2-0 (no staining): EXCLUDED |
| 544 | `tnbcHub.ui.db06TnHer2Low` | DB06 — TN HER2-low/ultralow vs chimio médecin choix | DB06 — TNBC HER2-low/ultralow vs physician's choice chemo |
| 545 | `tnbcHub.ui.pfsHr063` | PFS HR 0,63 (HER2-low) · OS données à maturité · Inclut TN contrairement à DB04 (exclusion TN) | PFS HR 0.63 (HER2-low) · OS data maturing · Includes TNBC, unlike DB04 (TNBC excluded) |
| 546 | `tnbcHub.ui.ildPneumoniteToxiciteDe` | ILD/pneumonite — toxicité de classe critique | ILD/pneumonitis — critical class toxicity |
| 547 | `tnbcHub.ui.incidenceDb04G12` | Incidence DB04 : G1-2 = 12 % · G3-4 = 1 % · Monitoring : TDM thorax à baseline + si nouveaux symptômes · G1 : continuer + surveillance rapprochée · G2 : SUSPENDRE + corticoïdes · G3-4 : ARRÊT DÉFINITIF | DB04 incidence: G1–2 = 12% · G3–4 = 1% · Monitoring: chest CT at baseline + if new symptoms · G1: continue + close monitoring · G2: HOLD + corticosteroids · G3–4: PERMANENT DISCONTINUATION |
| 548 | `tnbcHub.ui.enAttenteApprobationEma` | En attente approbation EMA/FDA spécifique TN HER2-ultralow | EMA/FDA approval pending specifically for HER2-ultralow TNBC |
| 549 | `tnbcHub.ui.disponibleCompassionateUseOu` | Disponible compassionate use ou essai clinique — vérifier disponibilité locale | Available through compassionate use or a clinical trial — check local availability |
| 550 | `tnbcHub.ui.k3emeLigneEtPlus` | 3ème Ligne et Plus | Third Line and Beyond |
| 551 | `tnbcHub.ui.eribulineEmbracePrefereEn` | Éribuline (EMBRACE) — préféré en 3ème ligne ou plus | Eribulin (EMBRACE) — preferred in third line or beyond |
| 552 | `tnbcHub.ui.osHr081` | OS HR 0,81 (IC 0,67–0,96) · 1,25 mg/m² IV J1 J8 q21j · Essai privilégié si accessible | OS HR 0.81 (CI 0.67–0.96) · 1.25 mg/m² IV D1 D8 q21d · Trial preferred if accessible |
| 553 | `tnbcHub.ui.capecitabine10001250Mg` | Capécitabine 1000–1250 mg/m² bid J1-J14 q21j | Capecitabine 1000–1250 mg/m² BID D1–D14 q21d |
| 554 | `tnbcHub.ui.optionOraleBienToleree` | Option orale, bien tolérée · Réduire si HFS ou insuffisance rénale | Oral option, well tolerated · Reduce if HFS or renal impairment |
| 555 | `tnbcHub.ui.vinorelbine25MgM` | Vinorelbine 25 mg/m² IV hebdomadaire ou 60–80 mg PO hebdomadaire | Vinorelbine 25 mg/m² IV weekly or 60–80 mg PO weekly |
| 556 | `tnbcHub.ui.alternativeOraleDisponibleNeutropenie` | Alternative orale disponible · Neutropénie = toxicité principale | Oral alternative available · Neutropenia = main toxicity |
| 557 | `tnbcHub.ui.platineCisplatineCarboplatineSi` | Platine (Cisplatine/Carboplatine) si gBRCA+ non reçu en néoadjuvant | Platinum (Cisplatin/Carboplatin) if gBRCA+ and not received in the neoadjuvant setting |
| 558 | `tnbcHub.ui.rr3040En` | RR 30–40 % en TN gBRCA+ · Carboplatine AUC5 q3w ou AUC2 qw | RR 30–40% in gBRCA+ TNBC · Carboplatin AUC 5 q3w or AUC 2 qw |
| 559 | `tnbcHub.ui.essaiCliniqueFortementRecommande` | Essai clinique FORTEMENT recommandé dès la 3ème ligne | Clinical trial STRONGLY recommended from third line onward |
| 560 | `tnbcHub.ui.accesAuxNouvellesMolecules` | Accès aux nouvelles molécules : ARX788 (HER2-UL), Datopotamab, Patritumab · Inscrire sur les registres d'essais : clinicaltrials.gov / eudract.ema.europa.eu | Access to new agents: ARX788 (HER2-UL), Datopotamab, Patritumab · Register on trial registries: clinicaltrials.gov / eudract.ema.europa.eu |
| 561 | `tnbcHub.ui.sequenceTherapeutiqueRecommandee` | Séquence Thérapeutique Recommandée | Recommended Treatment Sequence |
| 562 | `tnbcHub.ui.k1lPdL1Cps` | 1L PD-L1 CPS ≥ 10 : Pembro + nab-Paclitaxel → 2L : Sacituzumab → 3L : Éribuline / Capé | 1L PD-L1 CPS ≥ 10: Pembro + nab-Paclitaxel → 2L: Sacituzumab → 3L: Eribulin / Cape |
| 563 | `tnbcHub.ui.k1lGbrcaPdL1` | 1L gBRCA+ (PD-L1 bas) : PARP inhibiteur → 2L : Sacituzumab ou Pembro+Chimio → 3L : Éribuline | 1L gBRCA+ (low PD-L1): PARP inhibitor → 2L: Sacituzumab or Pembro + Chemo → 3L: Eribulin |
| 564 | `tnbcHub.ui.k1lPdL1Non` | 1L PD-L1−, non-BRCA : Chimiothérapie → 2L : Sacituzumab → 3L : Éribuline | 1L PD-L1−, non-BRCA: Chemotherapy → 2L: Sacituzumab → 3L: Eribulin |
| 565 | `tnbcHub.ui.her2LowUltralowTn` | HER2-low/ultralow TN : introduire T-DXd dès 2ème ou 3ème ligne selon disponibilité | HER2-low/ultralow TNBC: introduce T-DXd from second or third line depending on availability |
| 566 | `tnbcHub.ui.performanceStatusPs2` | Performance status PS > 2 : soins palliatifs symptomatiques — discuter bénéfice/risque en RCP | Performance status PS > 2: symptomatic palliative care — discuss benefit/risk at MDT |
| 567 | `tnbcHub.ui.neoadjuvant` | Néoadjuvant | Neoadjuvant |
| 568 | `tnbcHub.ui.neo` | Néo | Neo |
| 569 | `tnbcHub.ui.metastatique` | Métastatique | Metastatic |
| 570 | `tnbcHub.ui.met` | Mét | Met |
| 571 | `tnbcHub.ui.cancerDuSeinTriple` | Cancer du Sein Triple Négatif | Triple-Negative Breast Cancer |
| 572 | `tnbcHub.ui.erPrHer215` | ER− / PR− / HER2− · ~15 % des cancers du sein · KEYNOTE-522 · ASCENT · DB06 | ER− / PR− / HER2− · ~15% of breast cancers · KEYNOTE-522 · ASCENT · DB06 |
| 573 | `tnbcHub.ui.desCbs` | des CBS | of breast cancers |
| 574 | `tnbcHub.ui.outilDAideA` | Outil d'aide à la décision — ne remplace pas le jugement clinique. Toute décision thérapeutique doit être validée en RCP multidisciplinaire. | Decision-support tool — does not replace clinical judgment. Every treatment decision must be confirmed at a multidisciplinary MDT. |
| 575 | `tnbcHub.ui.keynote522StandardActuel` | KEYNOTE-522 — Standard actuel | KEYNOTE-522 — Current Standard |
| 576 | `tnbcHub.ui.k648` | 64,8 % | 64.8% |
| 577 | `tnbcHub.ui.k512` | 51,2 % | 51.2% |
| 578 | `tnbcHub.ui.k136Pts` | +13,6 pts | +13.6 points |
| 579 | `tnbcHub.ui.k063` | 0,63 | 0.63 |
| 580 | `tnbcHub.ui.k813` | 81,3 % | 81.3% |
| 581 | `tnbcHub.ui.k066` | 0,66 | 0.66 |
| 582 | `tnbcHub.ui.surveillanceIraeObligatoire` | Surveillance iRAE obligatoire | Required irAE monitoring |
| 583 | `tnbcHub.ui.jamaOncol2019Lancet` | JAMA Oncol 2019 · Lancet Oncol 2021 — recherche | JAMA Oncol 2019 · Lancet Oncol 2021 — research |
| 584 | `tnbcHub.ui.pcrDurval` | pCR Durval | pCR Durva |
| 585 | `tnbcHub.ui.k534` | 53,4 % | 53.4% |
| 586 | `tnbcHub.ui.k442` | 44,2 % | 44.2% |
| 587 | `tnbcHub.ui.k92Pts` | +9,2 pts | +9.2 points |
| 588 | `tnbcHub.ui.atezolizumabImpassion031AlternativeInvestigationnelle` | Atezolizumab (IMpassion031) : alternative investigationnelle | Atezolizumab (IMpassion031): investigational alternative |
| 589 | `tnbcHub.ui.schmidPEtAl` | Schmid P, et al. KEYNOTE-522 — N Engl J Med 2022; 386:556-567 · Loibl S, et al. GeparNuevo — Lancet Oncol 2021 · ESMO Breast Guidelines 2023 · ALD39 Marocain 2022 | Schmid P, et al. KEYNOTE-522 — N Engl J Med 2022; 386:556-567 · Loibl S, et al. GeparNuevo — Lancet Oncol 2021 · ESMO Breast Guidelines 2023 · Moroccan ALD39 2022 |
| 590 | `tnbcHub.ui.pcrAtteintePembrolizumabAdjuvant` | pCR atteinte → Pembrolizumab adjuvant × 9 cycles (200 mg q3w) | pCR achieved → adjuvant Pembrolizumab × 9 cycles (200 mg q3w) |
| 591 | `tnbcHub.ui.k070` | 0,70 | 0.70 |
| 592 | `tnbcHub.ui.k052` | 0,52 | 0.52 |
| 593 | `tnbcHub.ui.dose1250MgM` | Dose : 1250 mg/m² × 2/j · J1–J14 · Repos J15–J21 · q21j × 8 cycles | Dose: 1250 mg/m² BID · D1–D14 · Rest D15–D21 · q21d × 8 cycles |
| 594 | `tnbcHub.ui.sacituzumabGovitecanEver132` | Sacituzumab Govitecan — EVER-132 (En Cours) | Sacituzumab Govitecan — EVER-132 (Ongoing) |
| 595 | `tnbcHub.ui.nejm2021UpdateAsco` | NEJM 2021 · Update ASCO 2022 (TN inclus) | NEJM 2021 · ASCO 2022 update (TNBC included) |
| 596 | `tnbcHub.ui.k058` | 0,58 | 0.58 |
| 597 | `tnbcHub.ui.k068` | 0,68 | 0.68 |
| 598 | `tnbcHub.ui.k073` | 0,73 | 0.73 |
| 599 | `tnbcHub.ui.k230M` | 23,0 m | 23.0 mo |
| 600 | `tnbcHub.ui.k161M` | 16,1 m | 16.1 mo |
| 601 | `tnbcHub.ui.pdL1Cps10` | PD-L1 CPS ≥ 10 (22C3 pharmDx) : INDICATION FDA/EMA | PD-L1 CPS ≥ 10 (22C3 pharmDx): FDA/EMA INDICATION |
| 602 | `tnbcHub.ui.talazoparib1MgJ` | Talazoparib 1 mg/j (EMBRACA) — alternative | Talazoparib 1 mg/day (EMBRACA) — alternative |
| 603 | `tnbcHub.ui.k048` | 0,48 | 0.48 |
| 604 | `tnbcHub.ui.k121M` | 12,1 m | 12.1 mo |
| 605 | `tnbcHub.ui.mosChimio` | mOS Chimio | mOS Chemo |
| 606 | `tnbcHub.ui.k67M` | 6,7 m | 6.7 mo |
| 607 | `tnbcHub.ui.k041` | 0,41 | 0.41 |
| 608 | `tnbcHub.ui.k56M` | 5,6 m | 5.6 mo |
| 609 | `tnbcHub.ui.mpfsChimio` | mPFS Chimio | mPFS Chemo |
| 610 | `tnbcHub.ui.k17M` | 1,7 m | 1.7 mo |
| 611 | `tnbcHub.ui.ildPneumoniteRare2` | ILD/pneumonite (rare < 2 %) | ILD/pneumonitis (rare < 2%) |
| 612 | `tnbcHub.ui.tDxd54` | T-DXd 5,4 mg/kg IV q3j — dose TN (identique DESTINY-Breast03/04) | T-DXd 5.4 mg/kg IV q3d — TNBC dose (same as DESTINY-Breast03/04) |
| 613 | `tnbcHub.ui.bardiaAEtAl` | Bardia A, et al. ASCENT — N Engl J Med 2021; 384:1529 · Cortes J, et al. KEYNOTE-355 — N Engl J Med 2022; 387:217 · Curigliano G, et al. DESTINY-Breast06 — ASCO 2024 · Kaufman PA, EMBRACE — Lancet 2015 | Bardia A, et al. ASCENT — N Engl J Med 2021; 384:1529 · Cortes J, et al. KEYNOTE-355 — N Engl J Med 2022; 387:217 · Curigliano G, et al. DESTINY-Breast06 — ASCO 2024 · Kaufman PA, EMBRACE — Lancet 2015 |
| 614 | `tnbcHub.ui.k15` | 15 % | 15% |
| 615 | `tnbcHub.ui.incidenceTn` | Incidence TN | TNBC incidence |
