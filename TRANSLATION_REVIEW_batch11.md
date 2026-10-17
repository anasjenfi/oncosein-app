# Translation Review — Batch 11: constants/ data files (search-index, clinical, clinical-tools)

Continuous mode. Same rules and key scheme as batches 6–10. The hardcoded-FR checker now also scans
`constants/` (minus `constants/translations/`), `utils/`, `hooks/` and `context/`; search `keywords`
arrays in `constants/search-index.ts` are treated as DATA (bilingual on purpose). After this batch the checker
reports **0 French literals in every scanned file** (76 files).

Notes:
- Data that was module-level French became builders taking `t` (`buildPROTOCOLS(t)`,
  `buildTREATMENT_MONITORS(t)`) or key maps resolved with `t()` at the call site
  (`MOLECULAR_SUBTYPE_LABEL_KEYS`, `TREATMENT_TYPE_LABEL_KEYS`, `PROG_STAGE_LABEL_KEYS`, `PROG_SUBTYPE_LABEL_KEYS`).
  `computeNeoadjuvantAdjuvantPlan` and `computeProtocolDoses` take `t` as first argument.
- Values used in logic (ids, `doseUnit`, `route`, `setting`, `urgency`, colors, icons, numeric doses) stay as data.
- Strings identical in both languages (drug INNs such as "Cyclophosphamide", "Paclitaxel", regimen short names,
  cycle counts, "Calvert: Dose (mg) = AUC × (CrCl + 25)", "Ranitidine 50 mg IV", "Baseline") stay as literals.
- The checker ignores CSS `sans-serif` (it matched the French word "sans" in the HTML export templates of
  `utils/exportPDF.ts`, whose text was already localized).
- Typo fixes in FR under ruling 1: "Nératiniib" → "Nératinib", "Ophthalmologie" → "Ophtalmologie",
  "phénytoine" → "phénytoïne".

## `constants/search-index.ts` (`searchIndex.*`)

No new keys. All 79 entries already had `searchIndex.<id>.title/subtitle` in fr.ts / en.ts; the static French
copies in the data file were a dead fallback and were removed (`SearchableEntry` = item without title/subtitle;
`getSearchableItems(t)` fills them). The home screen "recently used" chips now use the keys. Unused
`SEARCH_TYPE_LABELS` removed (the modal already used `searchTypes.*`).

## `constants/clinical.ts` (`clinical.neo.*`)

`computeNeoadjuvantAdjuvantPlan` now takes `tFn` first (same pattern as `computeTreatmentPlan` / `getStage`).
`MOLECULAR_SUBTYPE_LABELS` / `TREATMENT_TYPE_LABELS` became `MOLECULAR_SUBTYPE_LABEL_KEYS` /
`TREATMENT_TYPE_LABEL_KEYS` pointing at the existing `clinical.subtype.*` / `clinical.treatType.*` keys
(no new text). Titles that were already English-looking ("T-DM1 … — KATHERINE", "Pembrolizumab adjuvant — …")
are keyed too, so the whole plan follows the language.

| # | key | FR | EN |
|---|---|---|---|
| 1 | `clinical.neo.responsePcr` | Réponse Complète Pathologique (pCR) | Pathologic Complete Response (pCR) |
| 2 | `clinical.neo.responseResidual` | Maladie Résiduelle | Residual Disease |
| 3 | `clinical.neo.progPcrTn` | pCR après néoadjuvant pour cancer triple négatif : pronostic significativement amélioré. EFS à 3 ans > 85% (KEYNOTE-522). | pCR after neoadjuvant therapy for triple-negative cancer: significantly improved prognosis. 3-year EFS > 85% (KEYNOTE-522). |
| 4 | `clinical.neo.progPcrHer2` | pCR après néoadjuvant HER2+ : excellent pronostic. iDFS à 5 ans > 85%. | pCR after neoadjuvant therapy, HER2+: excellent prognosis. 5-year iDFS > 85%. |
| 5 | `clinical.neo.progPcrOther` | Réponse complète pathologique obtenue. Surveiller la tolérance hormonothérapie. | Pathologic complete response achieved. Monitor endocrine therapy tolerance. |
| 6 | `clinical.neo.progResTnRcb3` | Maladie résiduelle étendue (RCB III) : risque élevé de récidive. Traitement adjuvant intensif recommandé. | Extensive residual disease (RCB III): high risk of recurrence. Intensive adjuvant treatment recommended. |
| 7 | `clinical.neo.progResTnRcb2` | Maladie résiduelle (RCB II) : capécitabine adjuvante réduit significativement le risque de récidive (CREATE-X). | Residual disease (RCB II): adjuvant capecitabine significantly reduces the risk of recurrence (CREATE-X). |
| 8 | `clinical.neo.progResHer2` | Maladie résiduelle HER2+ après néoadjuvant : T-DM1 adjuvant réduit le risque de récidive invasive de 50% (KATHERINE). | HER2+ residual disease after neoadjuvant therapy: adjuvant T-DM1 reduces the risk of invasive recurrence by 50% (KATHERINE). |
| 9 | `clinical.neo.progResOther` | Maladie résiduelle après néoadjuvant : optimiser l'hormonothérapie adjuvante. | Residual disease after neoadjuvant therapy: optimize adjuvant endocrine therapy. |
| 10 | `clinical.neo.her2PcrTitle` | Anti-HER2 adjuvant (après pCR) | Adjuvant anti-HER2 therapy (after pCR) |
| 11 | `clinical.neo.her2PcrTp` | Compléter trastuzumab + pertuzumab jusqu'à 12 mois au total (APHINITY si N+ initial) | Complete trastuzumab + pertuzumab to 12 months total (APHINITY if initially N+) |
| 12 | `clinical.neo.her2PcrT` | Compléter trastuzumab jusqu'à 12 mois au total | Complete trastuzumab to 12 months total |
| 13 | `clinical.neo.her2PcrLvef` | Surveillance FEVG par échocardiographie tous les 3 mois | LVEF monitoring by echocardiogram every 3 months |
| 14 | `clinical.neo.her2PcrAddPertuzumab` | Si N+ initial et pertuzumab non donné : discuter ajout pertuzumab pour compléter 12 mois (APHINITY) | If initially N+ and pertuzumab not given: discuss adding pertuzumab to complete 12 months (APHINITY) |
| 15 | `clinical.neo.her2PcrNoEscalation` | Pas d'escalade thérapeutique nécessaire après pCR | No treatment escalation needed after pCR |
| 16 | `clinical.neo.tdm1Title` | T-DM1 (Trastuzumab Emtansine) — KATHERINE | T-DM1 (Trastuzumab Emtansine) — KATHERINE |
| 17 | `clinical.neo.tdm1Dose` | T-DM1 3,6 mg/kg IV J1 = J21 × 14 cycles (environ 14 mois) | T-DM1 3.6 mg/kg IV D1 = D21 × 14 cycles (about 14 months) |
| 18 | `clinical.neo.tdm1Replace` | Remplace le trastuzumab standard : NE PAS combiner avec trastuzumab seul | Replaces standard trastuzumab: do NOT combine with trastuzumab alone |
| 19 | `clinical.neo.tdm1Benefit` | Réduction du risque de récidive invasive de 50% vs trastuzumab (KATHERINE trial) | 50% reduction in the risk of invasive recurrence vs trastuzumab (KATHERINE trial) |
| 20 | `clinical.neo.tdm1Tox` | Toxicités à surveiller : thrombopénie, neuropathie périphérique, élévation des transaminases | Toxicities to monitor: thrombocytopenia, peripheral neuropathy, elevated transaminases |
| 21 | `clinical.neo.tdm1Lvef` | Surveillance FEVG tous les 3 mois | LVEF monitoring every 3 months |
| 22 | `clinical.neo.noteNeratinib` | Après T-DM1 : discuter neratinib × 12 mois (ExteNET) chez les patientes HR+ HER2+ à haut risque. | After T-DM1: discuss neratinib × 12 months (ExteNET) in high-risk HR+ HER2+ patients. |
| 23 | `clinical.neo.hormTitle` | Hormonothérapie adjuvante | Adjuvant endocrine therapy |
| 24 | `clinical.neo.hormPcrPre` | Tamoxifène ± agoniste LH-RH × 5-10 ans (démarrer en parallèle de l'anti-HER2) | Tamoxifen ± LHRH agonist × 5–10 years (start in parallel with anti-HER2 therapy) |
| 25 | `clinical.neo.hormPcrPost` | Inhibiteur d'aromatase × 5-10 ans (démarrer en parallèle de l'anti-HER2) | Aromatase inhibitor × 5–10 years (start in parallel with anti-HER2 therapy) |
| 26 | `clinical.neo.hormResPre` | Tamoxifène ± OFS (goséréline) × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1 | Tamoxifen ± OFS (goserelin) × 5–10 years — start DURING or AFTER T-DM1 |
| 27 | `clinical.neo.hormResPost` | Inhibiteur d'aromatase × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1 | Aromatase inhibitor × 5–10 years — start DURING or AFTER T-DM1 |
| 28 | `clinical.neo.hormExtended` | Durée prolongée à 10 ans si N+ initial ou haut risque | Extend to 10 years if initially N+ or high risk |
| 29 | `clinical.neo.pembroTitle` | Pembrolizumab adjuvant — KEYNOTE-522 | Adjuvant pembrolizumab — KEYNOTE-522 |
| 30 | `clinical.neo.pembroDose` | Pembrolizumab 200 mg IV q3w × 9 cycles adjuvants (≈ 27 semaines) | Pembrolizumab 200 mg IV q3w × 9 adjuvant cycles (≈ 27 weeks) |
| 31 | `clinical.neo.pembroContinue` | Continuer indépendamment de la réponse pathologique (pCR ou résidu) | Continue regardless of pathologic response (pCR or residual disease) |
| 32 | `clinical.neo.pembroStop` | Arrêt si toxicité immunologique de grade ≥ 3 | Discontinue if grade ≥ 3 immune-related toxicity |
| 33 | `clinical.neo.pembroMonitor` | Surveillance : bilan thyroïdien, glycémie, transaminases tous les 3 cycles | Monitoring: thyroid function, blood glucose, transaminases every 3 cycles |
| 34 | `clinical.neo.tnPcrTitle` | Surveillance post-pCR (Triple Négatif) | Post-pCR surveillance (Triple Negative) |
| 35 | `clinical.neo.tnPcrNoChemo` | pCR = excellent pronostic pour le cancer triple négatif — pas de chimiothérapie adjuvante supplémentaire | pCR = excellent prognosis in triple-negative cancer — no additional adjuvant chemotherapy |
| 36 | `clinical.neo.tnPcrGenetics` | Consultation d'oncogénétique si non réalisée (BRCA1/2) | Genetic counseling if not yet done (BRCA1/2) |
| 37 | `clinical.neo.tnPcrOlaparib` | Olaparib adjuvant si BRCA1/2 muté (OlympiA) : discuter à ce stade | Adjuvant olaparib if BRCA1/2-mutated (OlympiA): discuss at this stage |
| 38 | `clinical.neo.tnPcrFollowup` | Suivi rapproché : examen clinique + mammographie annuelle | Close follow-up: clinical exam + annual mammogram |
| 39 | `clinical.neo.capeTitle` | Capécitabine adjuvante — CREATE-X | Adjuvant capecitabine — CREATE-X |
| 40 | `clinical.neo.capeDose` | Capécitabine 1250 mg/m² × 2/j, J1-14 / J21 × 8 cycles (6 mois) | Capecitabine 1,250 mg/m² BID, D1–14 / D21 × 8 cycles (6 months) |
| 41 | `clinical.neo.capeBenefit` | Réduction significative du risque de récidive et de décès (CREATE-X, HR 0.61) | Significant reduction in the risk of recurrence and death (CREATE-X, HR 0.61) |
| 42 | `clinical.neo.capeReduce` | Réduction de dose à 1000 mg/m² × 2/j si syndrome main-pied ou toxicité digestive | Dose reduction to 1,000 mg/m² BID for hand-foot syndrome or GI toxicity |
| 43 | `clinical.neo.capeWorkup` | Bilan pré-traitement : NFS, créatinine, DPD si disponible | Pretreatment workup: CBC, creatinine, DPD testing if available |
| 44 | `clinical.neo.pembroContTitle` | Pembrolizumab adjuvant (continuation) — KEYNOTE-522 | Adjuvant pembrolizumab (continuation) — KEYNOTE-522 |
| 45 | `clinical.neo.pembroContDose` | Pembrolizumab 200 mg IV q3w × 9 cycles — continuer indépendamment du résidu | Pembrolizumab 200 mg IV q3w × 9 cycles — continue regardless of residual disease |
| 46 | `clinical.neo.pembroContSeq` | Peut être donné en séquentiel ou en parallèle de la capécitabine | May be given sequentially or concurrently with capecitabine |
| 47 | `clinical.neo.pembroContMonitor` | Surveillance immunologique obligatoire (thyroïde, foie, glycémie) | Mandatory immune-related monitoring (thyroid, liver, blood glucose) |
| 48 | `clinical.neo.olaTitle` | Olaparib adjuvant — OlympiA | Adjuvant olaparib — OlympiA |
| 49 | `clinical.neo.olaDose` | Olaparib 300 mg × 2/j × 12 mois — après chimiothérapie adjuvante (dont capécitabine) | Olaparib 300 mg BID × 12 months — after adjuvant chemotherapy (including capecitabine) |
| 50 | `clinical.neo.olaBenefit` | Réduction du risque de récidive invasive de 42% chez les patientes BRCA1/2 mutées (OlympiA) | 42% reduction in the risk of invasive recurrence in BRCA1/2-mutated patients (OlympiA) |
| 51 | `clinical.neo.olaTox` | Toxicités : anémie, nausées, fatigue — surveillance NFS tous les mois | Toxicities: anemia, nausea, fatigue — monthly CBC monitoring |
| 52 | `clinical.neo.olaIndication` | Indication : germline BRCA1/2 muté + haut risque de récidive | Indication: germline BRCA1/2 mutation + high risk of recurrence |
| 53 | `clinical.neo.noteBrcaUnknown` | Résultat BRCA non disponible : obtenir le résultat de la consultation d'oncogénétique — olaparib indiqué si BRCA1/2 muté. | BRCA result not available: obtain the genetic counseling result — olaparib indicated if BRCA1/2-mutated. |
| 54 | `clinical.neo.hormStdTitle` | Hormonothérapie adjuvante standard | Standard adjuvant endocrine therapy |
| 55 | `clinical.neo.hormStdPre` | Tamoxifène 20 mg/j × 5-10 ans ± agoniste LH-RH si haut risque | Tamoxifen 20 mg/day × 5–10 years ± LHRH agonist if high risk |
| 56 | `clinical.neo.hormStdPost` | Inhibiteur d'aromatase (létrozole/anastrozole) × 5 ans | Aromatase inhibitor (letrozole/anastrozole) × 5 years |
| 57 | `clinical.neo.hormStdAbema` | Discuter abemaciclib (Verzenio) × 2 ans si N+ initial (monarchE) — réduit risque récidive de 30% | Discuss abemaciclib (Verzenio) × 2 years if initially N+ (monarchE) — reduces recurrence risk by 30% |
| 58 | `clinical.neo.hormStdFollowup` | Surveillance clinique et mammographique annuelle | Annual clinical and mammographic surveillance |
| 59 | `clinical.neo.hormOptTitle` | Hormonothérapie adjuvante optimisée | Optimized adjuvant endocrine therapy |
| 60 | `clinical.neo.hormOptPre` | OFS (goséréline) + Inhibiteur d'aromatase × 5-10 ans (SOFT/TEXT trials) | OFS (goserelin) + aromatase inhibitor × 5–10 years (SOFT/TEXT trials) |
| 61 | `clinical.neo.hormOptPost` | Inhibiteur d'aromatase × 5-10 ans — extension à 10 ans recommandée si N+ ou grade III | Aromatase inhibitor × 5–10 years — extension to 10 years recommended if N+ or grade III |
| 62 | `clinical.neo.hormOptAbema` | Abemaciclib (Verzenio) 150 mg × 2/j × 2 ans (monarchE) — fortement recommandé si N+ ou haut risque Ki67 | Abemaciclib (Verzenio) 150 mg BID × 2 years (monarchE) — strongly recommended if N+ or high-risk Ki67 |
| 63 | `clinical.neo.hormOptAbemaDiscuss` | Discuter abemaciclib si facteurs de risque supplémentaires (grade III, Ki67 élevé) | Discuss abemaciclib if additional risk factors (grade III, high Ki67) |
| 64 | `clinical.neo.hormOptBisphos` | Biphosphonates (acide zolédronique 4 mg IV q6m × 5 ans) si postménopausée ou sous OFS — réduction du risque de récidive osseuse | Bisphosphonates (zoledronic acid 4 mg IV every 6 months × 5 years) if postmenopausal or on OFS — reduces the risk of bone recurrence |
| 65 | `clinical.neo.noteAbemaEligibility` | Abemaciclib (monarchE) : indication validée si ≥ 4 ganglions OU 1-3 ganglions + grade III OU Ki67 ≥ 20%. Vérifier éligibilité. | Abemaciclib (monarchE): validated indication if ≥ 4 nodes OR 1–3 nodes + grade III OR Ki67 ≥ 20%. Check eligibility. |
| 66 | `clinical.neo.rtConservative` | Radiothérapie du sein entier obligatoire après chirurgie conservatrice : 40 Gy en 15 fractions (ou 50 Gy/25 fr). Boost sur lit tumoral si âge < 50 ans ou grade III. Irradiation ganglionnaire si N+ initial ou résidu ganglionnaire. | Whole-breast radiotherapy mandatory after breast-conserving surgery: 40 Gy in 15 fractions (or 50 Gy/25 fx). Tumor bed boost if age < 50 years or grade III. Regional nodal irradiation if initially N+ or residual nodal disease. |
| 67 | `clinical.neo.rtMastectomyHigh` | Radiothérapie pariétale obligatoire après mastectomie si N+ au bilan final ou initial T3/T4. Irradiation des aires ganglionnaires (axillaire, sus-claviculaire, mammaire interne). | Chest wall radiotherapy mandatory after mastectomy if N+ on final pathology or initial T3/T4. Regional nodal irradiation (axillary, supraclavicular, internal mammary). |
| 68 | `clinical.neo.rtMastectomyDiscuss` | Radiothérapie après mastectomie à discuter en RCP selon les facteurs de risque initiaux et la réponse obtenue. Non systématique si pCR + N0 initial. | Post-mastectomy radiotherapy to be discussed at the MDT based on initial risk factors and the response achieved. Not routine if pCR + initially N0. |
| 69 | `clinical.neo.monExam` | Examen clinique tous les 3-6 mois pendant 2 ans, puis annuellement | Clinical exam every 3–6 months for 2 years, then annually |
| 70 | `clinical.neo.monMammo` | Mammographie ± échographie annuelle (ipsi et controlatérale si conservatrice) | Annual mammogram ± ultrasound (ipsilateral and contralateral if breast-conserving surgery) |
| 71 | `clinical.neo.monLvef` | FEVG : échocardiographie tous les 3 mois pendant anti-HER2, puis à 6 mois et 12 mois après arrêt | LVEF: echocardiogram every 3 months during anti-HER2 therapy, then at 6 and 12 months after completion |
| 72 | `clinical.neo.monImmuno` | Bilan immunologique (TSH, glycémie, bilan hépatique) avant chaque cycle pembrolizumab | Immune-related workup (TSH, blood glucose, LFTs) before each pembrolizumab cycle |
| 73 | `clinical.neo.monBone` | Densité osseuse (ostéodensitométrie) si inhibiteur d'aromatase ou OFS — tous les 2 ans | Bone density (DXA) if aromatase inhibitor or OFS — every 2 years |
| 74 | `clinical.neo.monBlood` | Bilan sanguin : NFS + bilan hépatique avant chaque cycle de chimiothérapie | Blood tests: CBC + LFTs before each chemotherapy cycle |
| 75 | `clinical.neo.reference` | KATHERINE trial (NEJM 2019) · CREATE-X trial (NEJM 2017) · KEYNOTE-522 (NEJM 2022) · OlympiA trial (NEJM 2021) · monarchE trial (JCO 2022) · APHINITY trial · Référentiel Marocain 2022 · SENORIF 2025-2026 | KATHERINE trial (NEJM 2019) · CREATE-X trial (NEJM 2017) · KEYNOTE-522 (NEJM 2022) · OlympiA trial (NEJM 2021) · monarchE trial (JCO 2022) · APHINITY trial · Moroccan National Guidelines 2022 · SENORIF 2025-2026 |

## `constants/clinical-tools.ts`

### Protocols (`clinicalTools.protocols.*`) — dose calculator
| # | key | FR | EN |
|---|---|---|---|
| 1 | `clinicalTools.protocols.acName` | AC — Doxorubicine + Cyclophosphamide | AC — Doxorubicin + Cyclophosphamide |
| 2 | `clinicalTools.protocols.acIndication` | Néoadjuvant / adjuvant — Luminal B, TN | Neoadjuvant / adjuvant — Luminal B, TN |
| 3 | `clinicalTools.protocols.doxorubicine` | Doxorubicine | Doxorubicin |
| 4 | `clinicalTools.protocols.jour1` | Jour 1 | Day 1 |
| 5 | `clinicalTools.protocols.ondansetron8IvAvantChimio` | Ondansétron 8 mg IV avant chimio | Ondansetron 8 mg IV before chemo |
| 6 | `clinicalTools.protocols.dexamethasone8Iv` | Dexaméthasone 8 mg IV | Dexamethasone 8 mg IV |
| 7 | `clinicalTools.protocols.hyperhydratation` | Hyperhydratation | Hyperhydration |
| 8 | `clinicalTools.protocols.acCumDose` | Dose cumulée Doxorubicine max : 450–500 mg/m² | Maximum cumulative doxorubicin dose: 450–500 mg/m² |
| 9 | `clinicalTools.protocols.lvefBaselineMandatory` | LVEF baseline obligatoire | Baseline LVEF required |
| 10 | `clinicalTools.protocols.noConcurrentTrastuzumab` | Ne pas combiner avec Trastuzumab concomitant | Do not give concurrently with trastuzumab |
| 11 | `clinicalTools.protocols.ecName` | EC — Épirubicine + Cyclophosphamide | EC — Epirubicin + Cyclophosphamide |
| 12 | `clinicalTools.protocols.ecIndication` | Alternative à AC — néoadjuvant / adjuvant | Alternative to AC — neoadjuvant / adjuvant |
| 13 | `clinicalTools.protocols.epirubicine` | Épirubicine | Epirubicin |
| 14 | `clinicalTools.protocols.ondansetron8Iv` | Ondansétron 8 mg IV | Ondansetron 8 mg IV |
| 15 | `clinicalTools.protocols.ecCumDose` | Dose cumulée Épirubicine max : 900 mg/m² | Maximum cumulative epirubicin dose: 900 mg/m² |
| 16 | `clinicalTools.protocols.tcName` | TC — Docétaxel + Cyclophosphamide | TC — Docetaxel + Cyclophosphamide |
| 17 | `clinicalTools.protocols.tcIndication` | Adjuvant — alternative aux anthracyclines (N0–N1, T1–T2) | Adjuvant — anthracycline-free alternative (N0–N1, T1–T2) |
| 18 | `clinicalTools.protocols.docetaxel` | Docétaxel | Docetaxel |
| 19 | `clinicalTools.protocols.dexa8PoBid` | Dexaméthasone 8 mg PO ×2/j — J-1, J0, J+1 | Dexamethasone 8 mg PO BID — D-1, D0, D+1 |
| 20 | `clinicalTools.protocols.hyperhydrationCyclo` | Hyperhydratation cyclophosphamide | Hyperhydration for cyclophosphamide |
| 21 | `clinicalTools.protocols.tcSameRiskReduction` | Réduction de risque identique à AC×4 (EBCTCG) | Same risk reduction as AC × 4 (EBCTCG) |
| 22 | `clinicalTools.protocols.tcLessCardiotox` | Moins de cardiotoxicité que les anthracyclines | Less cardiotoxicity than anthracyclines |
| 23 | `clinicalTools.protocols.docetaxelMonoName` | Docétaxel (monothérapie) | Docetaxel (monotherapy) |
| 24 | `clinicalTools.protocols.docetaxelIndication` | Phase 2 adjuvante après AC ou EC | Adjuvant phase 2 after AC or EC |
| 25 | `clinicalTools.protocols.docetaxelNote` | Phase 2 du protocole AC→T ou FEC→D | Phase 2 of the AC→T or FEC→D regimen |
| 26 | `clinicalTools.protocols.paclitaxelWeeklyName` | Paclitaxel hebdomadaire | Weekly paclitaxel |
| 27 | `clinicalTools.protocols.paclitaxelIndication` | Phase 2 après AC — ou HER2+ avec Trastuzumab | Phase 2 after AC — or HER2+ with trastuzumab |
| 28 | `clinicalTools.protocols.jour1Weekly` | Jour 1 (hebdomadaire) | Day 1 (weekly) |
| 29 | `clinicalTools.protocols.dexamethasone20Iv` | Dexaméthasone 20 mg IV | Dexamethasone 20 mg IV |
| 30 | `clinicalTools.protocols.diphenhydramine50Iv` | Diphénhydramine 50 mg IV | Diphenhydramine 50 mg IV |
| 31 | `clinicalTools.protocols.paclitaxelLessNeuropathy` | Moins de neuropathie que Paclitaxel q3w | Less neuropathy than q3w paclitaxel |
| 32 | `clinicalTools.protocols.paclitaxelHypersensitivity` | Surveiller réaction hypersensibilité 30–60 min post-injection | Monitor for hypersensitivity reaction 30–60 min after infusion |
| 33 | `clinicalTools.protocols.tchName` | TCH — Docétaxel + Carboplatine + Trastuzumab | TCH — Docetaxel + Carboplatin + Trastuzumab |
| 34 | `clinicalTools.protocols.tchIndication` | HER2+ néoadjuvant / adjuvant (stade I–II) | HER2+ neoadjuvant / adjuvant (stage I–II) |
| 35 | `clinicalTools.protocols.carboplatine` | Carboplatine | Carboplatin |
| 36 | `clinicalTools.protocols.trastuzumabLoadingC1` | Charge: 8 mg/kg J1 cycle 1 → Maint.: 6 mg/kg | Loading: 8 mg/kg D1 cycle 1 → Maint.: 6 mg/kg |
| 37 | `clinicalTools.protocols.acetaminophenDiphenhydramine` | Paracétamol 1g + Diphénhydramine avant Trastuzumab (1ère dose) | Acetaminophen 1 g + diphenhydramine before trastuzumab (1st dose) |
| 38 | `clinicalTools.protocols.trastuzumabLoadingQ21` | Trastuzumab : charge 8 mg/kg, puis 6 mg/kg q21j | Trastuzumab: loading 8 mg/kg, then 6 mg/kg q21d |
| 39 | `clinicalTools.protocols.carboCalvertNote` | Carboplatine : Calvert avec CrCl Cockcroft-Gault (entrer CrCl ci-dessus) | Carboplatin: Calvert with Cockcroft-Gault CrCl (enter CrCl above) |
| 40 | `clinicalTools.protocols.lvefBeforeEachCycle` | LVEF avant chaque cycle | LVEF before each cycle |
| 41 | `clinicalTools.protocols.tchAdjuvantFollowOn` | Suite adjuvante : Trastuzumab seul pour compléter 12 mois | Adjuvant continuation: trastuzumab alone to complete 12 months |
| 42 | `clinicalTools.protocols.tchpName` | TCHP — Docétaxel + Carboplatine + Trastuzumab + Pertuzumab | TCHP — Docetaxel + Carboplatin + Trastuzumab + Pertuzumab |
| 43 | `clinicalTools.protocols.tchpIndication` | HER2+ stade II–III néoadjuvant (standard de soins) | HER2+ stage II–III neoadjuvant (standard of care) |
| 44 | `clinicalTools.protocols.trastuzumabLoading` | Charge: 8 mg/kg → Maint.: 6 mg/kg | Loading: 8 mg/kg → Maint.: 6 mg/kg |
| 45 | `clinicalTools.protocols.pertuzumabLoading` | Charge: 840 mg → Maint.: 420 mg (dose fixe, indépendant du poids) | Loading: 840 mg → Maint.: 420 mg (fixed dose, weight-independent) |
| 46 | `clinicalTools.protocols.tchpStandard` | Standard néoadjuvant HER2+ localement avancé (NEOSPHERE, TRYPHAENA) | Neoadjuvant standard for locally advanced HER2+ disease (NEOSPHERE, TRYPHAENA) |
| 47 | `clinicalTools.protocols.pertuzumabFixed` | Pertuzumab : dose fixe – pas de calcul BSA | Pertuzumab: fixed dose – no BSA calculation |
| 48 | `clinicalTools.protocols.trastuzumabLoadingThen6` | Trastuzumab : charge 8 mg/kg, puis 6 mg/kg | Trastuzumab: loading 8 mg/kg, then 6 mg/kg |
| 49 | `clinicalTools.protocols.lvefEachCycle` | LVEF surveillance à chaque cycle | LVEF monitoring at each cycle |
| 50 | `clinicalTools.protocols.fecDName` | FEC × 3 → Docétaxel × 3 | FEC × 3 → Docetaxel × 3 |
| 51 | `clinicalTools.protocols.fecDIndication` | Néoadjuvant / adjuvant — ganglions positifs | Neoadjuvant / adjuvant — node-positive |
| 52 | `clinicalTools.protocols.fluorouracilFec` | 5-Fluoro-uracile (FEC – cycles 1–3) | 5-Fluorouracil (FEC – cycles 1–3) |
| 53 | `clinicalTools.protocols.epirubicineFec` | Épirubicine (FEC – cycles 1–3) | Epirubicin (FEC – cycles 1–3) |
| 54 | `clinicalTools.protocols.docetaxelCycles46` | Docétaxel (cycles 4–6) | Docetaxel (cycles 4–6) |
| 55 | `clinicalTools.protocols.fecPremed` | FEC : Ondansétron + Dexaméthasone | FEC: Ondansetron + Dexamethasone |
| 56 | `clinicalTools.protocols.docetaxelPremed` | Docétaxel : Dexaméthasone 8 mg ×2/j J-1 à J+1 | Docetaxel: Dexamethasone 8 mg BID D-1 to D+1 |
| 57 | `clinicalTools.protocols.fecDSeparateDoses` | Calculer les doses séparément pour chaque phase | Calculate doses separately for each phase |
| 58 | `clinicalTools.protocols.fecDSwitch` | Switch vers Docétaxel au cycle 4 | Switch to docetaxel at cycle 4 |
| 59 | `clinicalTools.protocols.capecitabineName` | Capécitabine (Xeloda) | Capecitabine (Xeloda) |
| 60 | `clinicalTools.protocols.capecitabine` | Capécitabine | Capecitabine |
| 61 | `clinicalTools.protocols.capecitabineIndication` | Adjuvant résidu TN (CREATE-X) — ou métastatique | Adjuvant for TN residual disease (CREATE-X) — or metastatic |
| 62 | `clinicalTools.protocols.capecitabineTiming` | bid × 14 jours (J1–J14), repos J15–J21 | BID × 14 days (D1–D14), rest D15–D21 |
| 63 | `clinicalTools.protocols.capecitabinePerDose` | Dose par prise ; dose/j totale = 2× cette valeur | Dose per intake; total daily dose = 2× this value |
| 64 | `clinicalTools.protocols.takeWithMeals` | Prendre avec les repas | Take with meals |
| 65 | `clinicalTools.protocols.capecitabineReduce` | Réduire de 25 % si HFS grade ≥ 2 | Reduce by 25% if HFS grade ≥ 2 |
| 66 | `clinicalTools.protocols.creatinineBeforeEachCycle` | Créatinine avant chaque cycle | Creatinine before each cycle |
| 67 | `clinicalTools.protocols.capecitabineCap` | Cap par prise : 1500 mg max | Cap per intake: 1,500 mg max |
| 68 | `clinicalTools.protocols.tdm1Name` | T-DM1 — Trastuzumab emtansine (Kadcyla) | T-DM1 — Trastuzumab emtansine (Kadcyla) |
| 69 | `clinicalTools.protocols.tdm1Indication` | Adjuvant HER2+ résidu post-néoadjuvant (KATHERINE) | Adjuvant HER2+ residual disease after neoadjuvant therapy (KATHERINE) |
| 70 | `clinicalTools.protocols.lvefEvery3Cycles` | LVEF tous les 3 cycles | LVEF every 3 cycles |
| 71 | `clinicalTools.protocols.cbcLftsBeforeEachCycle` | NFS + LFTs avant chaque cycle | CBC + LFTs before each cycle |
| 72 | `clinicalTools.protocols.neuropathyEachVisit` | Neuropathie périphérique : évaluer à chaque visite | Peripheral neuropathy: assess at each visit |
| 73 | `clinicalTools.protocols.olaparibIndication` | Adjuvant BRCA1/2 muté, HER2−, résidu ou stade III (OlympiA) | Adjuvant, BRCA1/2-mutated, HER2−, residual disease or stage III (OlympiA) |
| 74 | `clinicalTools.protocols.olaparibCycles` | 24 (2 ans) | 24 (2 years) |
| 75 | `clinicalTools.protocols.olaparibTiming` | bid quotidien (600 mg/j total) | BID daily (600 mg/day total) |
| 76 | `clinicalTools.protocols.olaparibFixedDose` | Dose fixe — indépendant du poids/BSA | Fixed dose — independent of weight/BSA |
| 77 | `clinicalTools.protocols.olaparibFixedNoBsa` | Dose fixe 300 mg bid — pas de calcul BSA | Fixed dose 300 mg BID — no BSA calculation |
| 78 | `clinicalTools.protocols.olaparibDuration` | Durée : 2 ans (OlympiA, HR 0.58) | Duration: 2 years (OlympiA, HR 0.58) |
| 79 | `clinicalTools.protocols.olaparibCbc` | NFS mensuel × 6 mois, puis trimestriel | Monthly CBC × 6 months, then quarterly |
| 80 | `clinicalTools.protocols.olaparibMdsAml` | Risque rare de SMD/LAM — surveiller NFS | Rare risk of MDS/AML — monitor CBC |

### Toxicity monitors (`clinicalTools.monitors.*`) — toxicity screen
| # | key | FR | EN |
|---|---|---|---|
| 1 | `clinicalTools.monitors.anthraName` | Anthracyclines (Doxo / Épirubicine) | Anthracyclines (Doxo / Epirubicin) |
| 2 | `clinicalTools.monitors.anthraMaxCum` | Doxorubicine ≤ 450–500 mg/m²  |  Épirubicine ≤ 900 mg/m² | Doxorubicin ≤ 450–500 mg/m²  |  Epirubicin ≤ 900 mg/m² |
| 3 | `clinicalTools.monitors.beforeEachCycle` | Avant chaque cycle | Before each cycle |
| 4 | `clinicalTools.monitors.cbcDiff` | NFS + différentielle | CBC with differential |
| 5 | `clinicalTools.monitors.delayAncPlt` | Reporter si PNN < 1,5 G/L ou plaquettes < 100 G/L | Delay if ANC < 1.5 × 10⁹/L or platelets < 100 × 10⁹/L |
| 6 | `clinicalTools.monitors.lftsAltAstBili` | Bilan hépatique (ALAT, ASAT, bilirubine) | LFTs (ALT, AST, bilirubin) |
| 7 | `clinicalTools.monitors.reduceBili` | Réduire dose si bilirubine > 1,5× LSN | Reduce dose if bilirubin > 1.5× ULN |
| 8 | `clinicalTools.monitors.creatinine` | Créatinine | Creatinine |
| 9 | `clinicalTools.monitors.cardiacSymptomsDyspnea` | Symptômes cardiaques (dyspnée, palpitations) | Cardiac symptoms (dyspnea, palpitations) |
| 10 | `clinicalTools.monitors.cardiacMonitoringLvef` | Surveillance cardiaque (LVEF) | Cardiac monitoring (LVEF) |
| 11 | `clinicalTools.monitors.echoBaseline` | Échocardiographie baseline | Baseline echocardiogram |
| 12 | `clinicalTools.monitors.echoBaselineDetail` | Avant le 1er cycle — LVEF de référence | Before cycle 1 — reference LVEF |
| 13 | `clinicalTools.monitors.lvefAfterC4` | LVEF après cycle 4 | LVEF after cycle 4 |
| 14 | `clinicalTools.monitors.lvefAfterC4Detail` | Suspendre si chute > 10 pts ou LVEF < 50 % | Hold if drop > 10 points or LVEF < 50% |
| 15 | `clinicalTools.monitors.lvefEndOfTreatment` | LVEF en fin de traitement | LVEF at end of treatment |
| 16 | `clinicalTools.monitors.lvefM6` | LVEF à M6 post-traitement | LVEF at M6 post-treatment |
| 17 | `clinicalTools.monitors.cumulativeFollowup` | Suivi cumulatif | Cumulative tracking |
| 18 | `clinicalTools.monitors.cumDoseRegister` | Dose cumulée anthracycline — tenir un registre | Cumulative anthracycline dose — keep a log |
| 19 | `clinicalTools.monitors.nadirD14` | Évaluation nadir NFS à J14 | Nadir CBC assessment on D14 |
| 20 | `clinicalTools.monitors.mucositisEachCycle` | Mucite — grade NCI-CTCAE chaque cycle | Mucositis — NCI-CTCAE grade each cycle |
| 21 | `clinicalTools.monitors.taxanesName` | Taxanes (Docétaxel / Paclitaxel) | Taxanes (Docetaxel / Paclitaxel) |
| 22 | `clinicalTools.monitors.delayAnc` | Reporter si PNN < 1,5 G/L | Delay if ANC < 1.5 × 10⁹/L |
| 23 | `clinicalTools.monitors.lfts` | Bilan hépatique | LFTs |
| 24 | `clinicalTools.monitors.docetaxelReduceLfts` | Docétaxel : réduire si ALAT/ASAT > 1,5× LSN | Docetaxel: reduce if ALT/AST > 1.5× ULN |
| 25 | `clinicalTools.monitors.neuropathyScoreCtcae` | Score neuropathie périphérique (NCI-CTCAE) | Peripheral neuropathy score (NCI-CTCAE) |
| 26 | `clinicalTools.monitors.reduceOrStopG3` | Réduire ou arrêter si grade ≥ 3 | Reduce or discontinue if grade ≥ 3 |
| 27 | `clinicalTools.monitors.onychodystrophy` | Onychodystrophie (Docétaxel) | Nail changes (docetaxel) |
| 28 | `clinicalTools.monitors.duringInfusion` | Pendant la perfusion | During infusion |
| 29 | `clinicalTools.monitors.paclitaxelHsr` | Paclitaxel : surveiller hypersensibilité (30–60 min) | Paclitaxel: monitor for hypersensitivity (30–60 min) |
| 30 | `clinicalTools.monitors.paclitaxelHsrDetail` | Fièvre, frissons, rash, dyspnée — arrêter immédiatement | Fever, chills, rash, dyspnea — stop immediately |
| 31 | `clinicalTools.monitors.premedChecked` | Prémédication vérifiée (dexaméthasone, antihistaminique) | Premedication checked (dexamethasone, antihistamine) |
| 32 | `clinicalTools.monitors.longTermFollowup` | Suivi à distance | Long-term follow-up |
| 33 | `clinicalTools.monitors.sensoryNeuropathyLongTerm` | Neuropathie sensorielle — suivi à long terme | Sensory neuropathy — long-term follow-up |
| 34 | `clinicalTools.monitors.peripheralEdemaDocetaxel` | Œdème périphérique (Docétaxel q3w) | Peripheral edema (docetaxel q3w) |
| 35 | `clinicalTools.monitors.beforeEachInjection` | Avant chaque injection | Before each dose |
| 36 | `clinicalTools.monitors.cardiacSymptoms` | Symptômes cardiaques | Cardiac symptoms |
| 37 | `clinicalTools.monitors.cardiacSymptomsDetail` | Dyspnée d'effort, palpitations, œdèmes des membres inférieurs | Exertional dyspnea, palpitations, lower-limb edema |
| 38 | `clinicalTools.monitors.lvefIfSymptoms` | LVEF si symptômes cardiaques | LVEF if cardiac symptoms |
| 39 | `clinicalTools.monitors.every3Months` | Tous les 3 mois | Every 3 months |
| 40 | `clinicalTools.monitors.echoLvef` | Échocardiographie — LVEF | Echocardiogram — LVEF |
| 41 | `clinicalTools.monitors.trastuzumabHoldLvef` | Suspendre si LVEF < 50 % ou chute > 10 pts symptomatique | Hold if LVEF < 50% or symptomatic drop > 10 points |
| 42 | `clinicalTools.monitors.cbcIfChemo` | NFS (si combiné avec chimio) | CBC (if combined with chemo) |
| 43 | `clinicalTools.monitors.totalDuration` | Durée totale | Total duration |
| 44 | `clinicalTools.monitors.standardDuration12m` | Durée standard : 12 mois adjuvant | Standard duration: 12 months adjuvant |
| 45 | `clinicalTools.monitors.echoEndM6` | Écho fin de traitement + M6 post-arrêt | Echo at end of treatment + M6 after completion |
| 46 | `clinicalTools.monitors.urinalysis` | Analyse d'urines (bandelette) | Urinalysis (dipstick) |
| 47 | `clinicalTools.monitors.hematuriaDetail` | Hématurie → cystite hémorragique → arrêt + mesna | Hematuria → hemorrhagic cystitis → stop + mesna |
| 48 | `clinicalTools.monitors.duringAfterInfusion` | Pendant et après la perfusion | During and after infusion |
| 49 | `clinicalTools.monitors.hydration2L` | Hyperhydratation : boire > 2 L/j pendant le cycle | Hyperhydration: drink > 2 L/day during the cycle |
| 50 | `clinicalTools.monitors.reportHematuria` | Signaler hématurie, douleurs vésicales | Report hematuria, bladder pain |
| 51 | `clinicalTools.monitors.beforeEachCycleD1` | Avant chaque cycle (J1) | Before each cycle (D1) |
| 52 | `clinicalTools.monitors.lftsCreatinine` | Bilan hépatique + créatinine | LFTs + creatinine |
| 53 | `clinicalTools.monitors.adjustCrCl50` | Adapter dose si CrCl < 50 mL/min | Adjust dose if CrCl < 50 mL/min |
| 54 | `clinicalTools.monitors.hfsScore` | Score syndrome mains-pieds (HFS) | Hand-foot syndrome score (HFS) |
| 55 | `clinicalTools.monitors.hfsDetail` | Grade 2 → réduire 25 % ; Grade 3 → suspendre | Grade 2 → reduce 25%; Grade 3 → hold |
| 56 | `clinicalTools.monitors.diarrheaGrade` | Diarrhée — grade NCI-CTCAE | Diarrhea — NCI-CTCAE grade |
| 57 | `clinicalTools.monitors.diarrheaHold` | Grade ≥ 2 persistante → suspendre | Persistent grade ≥ 2 → hold |
| 58 | `clinicalTools.monitors.monthly` | Mensuel | Monthly |
| 59 | `clinicalTools.monitors.stomatitisNausea` | Évaluation stomatite, nausées | Assess stomatitis, nausea |
| 60 | `clinicalTools.monitors.tamoxifene` | Tamoxifène | Tamoxifen |
| 61 | `clinicalTools.monitors.annual` | Annuel | Annual |
| 62 | `clinicalTools.monitors.gynConsult` | Consultation gynécologique | Gynecology visit |
| 63 | `clinicalTools.monitors.endometrialDetail` | Surveillance endomètre — risque de cancer de l'endomètre ×2–3 | Endometrial surveillance — endometrial cancer risk ×2–3 |
| 64 | `clinicalTools.monitors.lipidPanel` | Bilan lipidique | Lipid panel |
| 65 | `clinicalTools.monitors.ophthalmology5y` | Ophtalmologie si > 5 ans de traitement | Ophthalmology exam if > 5 years of treatment |
| 66 | `clinicalTools.monitors.ifSymptoms` | Si symptômes | If symptomatic |
| 67 | `clinicalTools.monitors.vaginalBleeding` | Saignements vaginaux → URGENCE gynécologique | Vaginal bleeding → gynecologic EMERGENCY |
| 68 | `clinicalTools.monitors.vaginalBleedingDetail` | Echographie pelvienne + biopsie endomètre | Pelvic ultrasound + endometrial biopsy |
| 69 | `clinicalTools.monitors.dvtPeSigns` | Signes de TVP/EP → bilan thromboembolique | Signs of DVT/PE → thromboembolic workup |
| 70 | `clinicalTools.monitors.aiName` | Inhibiteurs d'Aromatase (Létrozole / Anastrozole / Exémestane) | Aromatase Inhibitors (Letrozole / Anastrozole / Exemestane) |
| 71 | `clinicalTools.monitors.dexaScan` | DEXA scan (densité osseuse) | DXA scan (bone density) |
| 72 | `clinicalTools.monitors.dexaBaselineDetail` | Référence — si T-score < –2,5 : bisphosphonate d'emblée | Baseline — if T-score < –2.5: start a bisphosphonate upfront |
| 73 | `clinicalTools.monitors.cbcLftsGlucose` | NFS, bilan hépatique, glycémie | CBC, LFTs, blood glucose |
| 74 | `clinicalTools.monitors.every6Months` | Tous les 6 mois | Every 6 months |
| 75 | `clinicalTools.monitors.arthralgiaAssessment` | Évaluation arthralgies / myalgies (NCI-CTCAE) | Arthralgia / myalgia assessment (NCI-CTCAE) |
| 76 | `clinicalTools.monitors.arthralgiaDetail` | Grade ≥ 2 : switch AI ou traitement symptomatique | Grade ≥ 2: switch AI or symptomatic treatment |
| 77 | `clinicalTools.monitors.adherenceTolerance` | Observance et tolérance | Adherence and tolerance |
| 78 | `clinicalTools.monitors.annual2y5y` | Annuel (à 2 ans et 5 ans) | Annual (at 2 and 5 years) |
| 79 | `clinicalTools.monitors.dexaRepeat` | DEXA scan repeat | Repeat DXA scan |
| 80 | `clinicalTools.monitors.dexaRepeatDetail` | Si T-score < –2,5 : Acide Zolédronique 4 mg IV/6 mois ou Denosumab 60 mg SC/6 mois | If T-score < –2.5: zoledronic acid 4 mg IV every 6 months or denosumab 60 mg SC every 6 months |
| 81 | `clinicalTools.monitors.electrolytesCreatinine` | Ionogramme + créatinine (si bisphosphonate) | Electrolytes + creatinine (if on a bisphosphonate) |
| 82 | `clinicalTools.monitors.monthlyFirst6` | Mensuel × 6 premiers mois | Monthly × first 6 months |
| 83 | `clinicalTools.monitors.fullCbc` | NFS complète | Complete CBC |
| 84 | `clinicalTools.monitors.anemiaReduceHb9` | Anémie fréquente — réduire si Hb < 9 g/dL | Anemia is common — reduce if Hb < 9 g/dL |
| 85 | `clinicalTools.monitors.quarterlyAfterM6` | Trimestriel (après M6) | Quarterly (after M6) |
| 86 | `clinicalTools.monitors.cbcLfts` | NFS + bilan hépatique | CBC + LFTs |
| 87 | `clinicalTools.monitors.giTolerance` | Évaluation tolérance digestive (nausées, vomissements) | GI tolerance assessment (nausea, vomiting) |
| 88 | `clinicalTools.monitors.mdsAmlScreen` | Recherche SMD/LAM (rare) | MDS/AML screening (rare) |
| 89 | `clinicalTools.monitors.mdsAmlDetail` | NFS + frottis sanguin si cytopénies inexpliquées | CBC + blood smear if unexplained cytopenias |
| 90 | `clinicalTools.monitors.tdm1MonitorName` | T-DM1 — Trastuzumab emtansine | T-DM1 — Trastuzumab emtansine |
| 91 | `clinicalTools.monitors.cbcPlatelets` | NFS + plaquettes | CBC + platelets |
| 92 | `clinicalTools.monitors.reducePlt75` | Réduire dose si plaquettes < 75 G/L | Reduce dose if platelets < 75 × 10⁹/L |
| 93 | `clinicalTools.monitors.lftsAstAltBili` | Bilan hépatique (ASAT, ALAT, bilirubine) | LFTs (AST, ALT, bilirubin) |
| 94 | `clinicalTools.monitors.g3ReduceOrStop` | Grade ≥ 3 → réduction ou arrêt | Grade ≥ 3 → dose reduction or discontinuation |
| 95 | `clinicalTools.monitors.neuropathyScore` | Score neuropathie périphérique | Peripheral neuropathy score |
| 96 | `clinicalTools.monitors.g3Reduce` | Grade ≥ 3 → réduction de dose | Grade ≥ 3 → dose reduction |
| 97 | `clinicalTools.monitors.every3Cycles` | Tous les 3 cycles | Every 3 cycles |
| 98 | `clinicalTools.monitors.lvefEcho` | LVEF (échocardiographie) | LVEF (echocardiogram) |
| 99 | `clinicalTools.monitors.tdm1HoldLvef` | Suspendre si LVEF < 40 % ou chute > 15 pts | Hold if LVEF < 40% or drop > 15 points |
| 100 | `clinicalTools.monitors.rtName` | Radiothérapie mammaire / pariétale | Breast / chest wall radiotherapy |
| 101 | `clinicalTools.monitors.rtAcute` | Toxicités aiguës — Pendant et ≤ 3 mois | Acute toxicities — During and ≤ 3 months |
| 102 | `clinicalTools.monitors.radiodermatitis` | Radiodermatite | Radiation dermatitis |
| 103 | `clinicalTools.monitors.radiodermatitisDetail` | G1 (érythème) : émollients, savon doux, éviter soleil → G2 (desquamation sèche) : crème à base d'urée 10 % ou calendula → G3 (desquamation humide, douleurs) : pansements hydrogel, arrêt transitoire RT, antidouleurs → G4 (ulcération, nécrose) : avis dermatologique urgent, arrêt RT | G1 (erythema): emollients, mild soap, avoid sun → G2 (dry desquamation): 10% urea cream or calendula → G3 (moist desquamation, pain): hydrogel dressings, temporary RT interruption, analgesics → G4 (ulceration, necrosis): urgent dermatology consult, stop RT |
| 104 | `clinicalTools.monitors.radiationFatigue` | Fatigue radique | Radiation-related fatigue |
| 105 | `clinicalTools.monitors.radiationFatigueDetail` | G1–2 : activité physique adaptée (marche 30 min/j), gestion du sommeil → G3 : bilan anémie (NFS), thyroïde, dépression — traiter la cause | G1–2: adapted physical activity (30-min walk/day), sleep management → G3: workup for anemia (CBC), thyroid, depression — treat the cause |
| 106 | `clinicalTools.monitors.breastEdema` | Œdème mammaire | Breast edema |
| 107 | `clinicalTools.monitors.breastEdemaDetail` | G1–2 : soutien-gorge adapté, drainage lymphatique manuel → G3 : échographie si douleurs pour éliminer collection — corticoïdes locaux discutés | G1–2: supportive bra, manual lymphatic drainage → G3: ultrasound if painful to rule out a collection — topical corticosteroids to be discussed |
| 108 | `clinicalTools.monitors.radiationPneumonitis` | Pneumopathie radique (si champ pulmonaire) | Radiation pneumonitis (if lung in field) |
| 109 | `clinicalTools.monitors.radiationPneumonitisDetail` | Apparition 1–3 mois : toux sèche, fièvre, dyspnée d'effort → TDM thorax → G2 : corticoïdes (prednisone 1 mg/kg/j, décroissance sur 6 semaines) → G3 : hospitalisation, O2, antibiothérapie si surinfection | Onset at 1–3 months: dry cough, fever, exertional dyspnea → chest CT → G2: corticosteroids (prednisone 1 mg/kg/day, taper over 6 weeks) → G3: hospitalization, O2, antibiotics if superinfection |
| 110 | `clinicalTools.monitors.esophagitis` | Œsophagite (irradiation sus-claviculaire) | Esophagitis (supraclavicular irradiation) |
| 111 | `clinicalTools.monitors.esophagitisDetail` | G1 : alimentation molle, antiacides, lidocaïne gel → G2 : IPP, bains de bouche, antalgiques → G3 : nutrition entérale, pause RT discutée | G1: soft diet, antacids, lidocaine gel → G2: PPI, mouthwashes, analgesics → G3: enteral nutrition, RT break to be discussed |
| 112 | `clinicalTools.monitors.earlyLymphedema` | Lymphœdème précoce du membre supérieur | Early upper-limb lymphedema |
| 113 | `clinicalTools.monitors.earlyLymphedemaDetail` | Mesure circonférentielle bras en début de RT — différence > 2 cm : drainage lymphatique manuel + compression → référer kinésithérapeute formé | Arm circumference measurement at start of RT — difference > 2 cm: manual lymphatic drainage + compression → refer to a trained physical therapist |
| 114 | `clinicalTools.monitors.duringRtWeekly` | Surveillance pendant la radiothérapie (J1 chaque semaine) | Monitoring during radiotherapy (D1 each week) |
| 115 | `clinicalTools.monitors.weeklySkinRtog` | Évaluation cutanée hebdomadaire — score RTOG | Weekly skin assessment — RTOG score |
| 116 | `clinicalTools.monitors.weeklySkinRtogDetail` | RTOG 0 (normal) → 1 (érythème léger) → 2 (érythème fort, desquamation sèche) → 3 (desquamation humide, œdème) → 4 (nécrose) | RTOG 0 (normal) → 1 (faint erythema) → 2 (bright erythema, dry desquamation) → 3 (moist desquamation, edema) → 4 (necrosis) |
| 117 | `clinicalTools.monitors.weightGeneral` | Pesée et état général | Weight and general condition |
| 118 | `clinicalTools.monitors.cbcIfAnemia` | NFS si anémie clinique (pâleur, tachycardie) | CBC if clinical anemia (pallor, tachycardia) |
| 119 | `clinicalTools.monitors.cbcIfAnemiaDetail` | Hb < 8 g/dL : transfusion à discuter avant de poursuivre RT | Hb < 8 g/dL: discuss transfusion before continuing RT |
| 120 | `clinicalTools.monitors.painVas` | Douleurs — EVA | Pain — VAS |
| 121 | `clinicalTools.monitors.painVasDetail` | EVA ≥ 5 : analgésie palier II (tramadol), antineuropathiques si douleur neuropathique | VAS ≥ 5: WHO step II analgesia (tramadol), neuropathic agents if neuropathic pain |
| 122 | `clinicalTools.monitors.leftBreastCardioprotection` | Cardioprotection sein gauche | Left-breast cardiac sparing |
| 123 | `clinicalTools.monitors.leftBreastCardioprotectionDetail` | Vérification paramètres dosimétrie : V30 cœur < 10 %, DMH < 2 Gy → Deep Inspiration Breath Hold (DIBH) recommandé si volume cardiaque > seuil | Check dosimetry parameters: heart V30 < 10%, MHD < 2 Gy → Deep Inspiration Breath Hold (DIBH) recommended if heart volume > threshold |
| 124 | `clinicalTools.monitors.rtLate` | Toxicités tardives — > 3 mois (à vie) | Late toxicities — > 3 months (lifelong) |
| 125 | `clinicalTools.monitors.fibrosis` | Fibrose sous-cutanée et rétraction | Subcutaneous fibrosis and retraction |
| 126 | `clinicalTools.monitors.fibrosisDetail` | G1–2 : massage, physiothérapie, pentoxifylline 400 mg × 3/j + vitamine E 400 UI/j (données PENTOCLO) → G3 (rétraction sévère) : avis chirurgical pour correction | G1–2: massage, physical therapy, pentoxifylline 400 mg TID + vitamin E 400 IU/day (PENTOCLO data) → G3 (severe retraction): surgical consult for correction |
| 127 | `clinicalTools.monitors.chronicLymphedema` | Lymphœdème chronique du bras | Chronic arm lymphedema |
| 128 | `clinicalTools.monitors.chronicLymphedemaDetail` | Dépistage : mesure circonférentielle à M3, M6, M12, M24 → G1 : drainage lymphatique, manchon de compression classe 2 → G2–3 : kinésithérapie intensive, prise en charge pluridisciplinaire | Screening: circumference measurement at M3, M6, M12, M24 → G1: lymphatic drainage, class 2 compression sleeve → G2–3: intensive physical therapy, multidisciplinary management |
| 129 | `clinicalTools.monitors.lateCardiotox` | Cardiotoxicité tardive (sein gauche) | Late cardiotoxicity (left breast) |
| 130 | `clinicalTools.monitors.lateCardiotoxDetail` | ECG + consultation cardiologie si symptômes → Contrôle facteurs de risque cardiovasculaires (HTA, diabète, dyslipidémie, tabac) — risque coronarien augmenté > 10–20 ans après RT | ECG + cardiology consult if symptomatic → Control cardiovascular risk factors (hypertension, diabetes, dyslipidemia, smoking) — increased coronary risk > 10–20 years after RT |
| 131 | `clinicalTools.monitors.pulmonaryFibrosis` | Pneumofibrose (rare) | Pulmonary fibrosis (rare) |
| 132 | `clinicalTools.monitors.pulmonaryFibrosisDetail` | TDM thorax si toux chronique, dyspnée → Corticoïdes si évolution progressive : prednisone 0,5 mg/kg/j décroissance lente | Chest CT if chronic cough, dyspnea → Corticosteroids if progressive: prednisone 0.5 mg/kg/day, slow taper |
| 133 | `clinicalTools.monitors.ribFractures` | Fractures costales (rare) | Rib fractures (rare) |
| 134 | `clinicalTools.monitors.ribFracturesDetail` | Douleurs thoraciques → TDM ou IRM (fracture de stress) → Repos, antalgiques, bisphosphonates si ostéoporose associée | Chest pain → CT or MRI (stress fracture) → Rest, analgesics, bisphosphonates if associated osteoporosis |
| 135 | `clinicalTools.monitors.brachialPlexopathy` | Plexopathie brachiale (rare, > 5 ans) | Brachial plexopathy (rare, > 5 years) |
| 136 | `clinicalTools.monitors.brachialPlexopathyDetail` | Paresthésies, faiblesse main/bras côté irradié → IRM plexus brachial → Avis neurologique — kinésithérapie, neuropathiques (prégabaline, amitriptyline) | Paresthesias, hand/arm weakness on the irradiated side → brachial plexus MRI → Neurology consult — physical therapy, neuropathic agents (pregabalin, amitriptyline) |
| 137 | `clinicalTools.monitors.secondaryCancer` | Cancer radio-induit secondaire (< 1 %) | Radiation-induced second cancer (< 1%) |
| 138 | `clinicalTools.monitors.secondaryCancerDetail` | Risque angiosarcome cutané (mammaire) > 5 ans : toute lésion cutanée évolutive → biopsie → Risque cancer poumon ipsilatéral (long terme, surtout si tabac) | Risk of cutaneous (breast) angiosarcoma > 5 years: any evolving skin lesion → biopsy → Risk of ipsilateral lung cancer (long term, especially in smokers) |
| 139 | `clinicalTools.monitors.postRtSchedule` | Suivi post-RT (calendrier) | Post-RT follow-up (schedule) |
| 140 | `clinicalTools.monitors.visitM1` | Consultation à M1 post-RT | Visit at M1 post-RT |
| 141 | `clinicalTools.monitors.visitM1Detail` | Évaluation cutanée, douleurs, lymphœdème — prescrire kinésithérapie si besoin | Skin, pain and lymphedema assessment — prescribe physical therapy if needed |
| 142 | `clinicalTools.monitors.annualBilateralMammo` | Mammographie annuelle bilatérale | Annual bilateral mammogram |
| 143 | `clinicalTools.monitors.annualBilateralMammoDetail` | + IRM si dense ou BRCA+ → Côté irradié : évaluation fibrose, œdème (peut masquer récidive) | + MRI if dense breasts or BRCA+ → Irradiated side: assess fibrosis, edema (may mask recurrence) |
| 144 | `clinicalTools.monitors.cardiologyLeft` | Consultation cardiologie (sein gauche) | Cardiology visit (left breast) |
| 145 | `clinicalTools.monitors.cardiologyLeftDetail` | À M6 et M12 si DMH cœur > 3 Gy — puis tous les 5 ans | At M6 and M12 if MHD > 3 Gy — then every 5 years |
| 146 | `clinicalTools.monitors.dexaIfMenoAi` | DEXA scan si ménopausée sous AI | DXA scan if postmenopausal on an AI |
| 147 | `clinicalTools.monitors.dexaIfMenoAiDetail` | RT + AI + ménopause = risque ostéoporose cumulé | RT + AI + menopause = cumulative osteoporosis risk |
| 148 | `clinicalTools.monitors.palboName` | Palbociclib (Ibrance) — CDK4/6i | Palbociclib (Ibrance) — CDK4/6i |
| 149 | `clinicalTools.monitors.beforeEachCycleD14` | Avant chaque cycle (J1) + J14 cycle 1–2 | Before each cycle (D1) + D14 of cycles 1–2 |
| 150 | `clinicalTools.monitors.palboCbcNeutropenia` | NFS complète — neutropénie (effet de classe) | Complete CBC — neutropenia (class effect) |
| 151 | `clinicalTools.monitors.palboNeutropeniaDetail` | G1 (PNN 1,5–2 G/L) : continuer · G2 (PNN 1,0–1,5) : continuer, surveiller J14 · G3 (PNN 0,5–1,0) : SUSPENDRE jusqu'à G1 → reprendre même dose (1er épisode) → réduire 100 mg bid (2ème épisode) → réduire 75 mg bid (3ème) → arrêter · G4 (PNN < 0,5 G/L) ou G3 fébrile : SUSPENDRE → réduire dose (palier –1) à reprise · Nadir typique J14 — vérifier NFS J14 cycle 1 et 2 | G1 (ANC 1.5–2 × 10⁹/L): continue · G2 (ANC 1.0–1.5): continue, monitor D14 · G3 (ANC 0.5–1.0): HOLD until G1 → resume same dose (1st episode) → reduce to 100 mg BID (2nd episode) → reduce to 75 mg BID (3rd) → discontinue · G4 (ANC < 0.5 × 10⁹/L) or febrile G3: HOLD → reduce dose (one level) on resumption · Typical nadir D14 — check CBC on D14 of cycles 1 and 2 |
| 152 | `clinicalTools.monitors.thrombocytopenia` | Thrombocytopénie | Thrombocytopenia |
| 153 | `clinicalTools.monitors.palboPltDetail` | G1–2 : continuer · G3 (plaquettes 25–50 G/L) : suspendre jusqu'à G1 → reprendre même dose · G4 (< 25 G/L) : suspendre → réduire dose à reprise | G1–2: continue · G3 (platelets 25–50 × 10⁹/L): hold until G1 → resume same dose · G4 (< 25 × 10⁹/L): hold → reduce dose on resumption |
| 154 | `clinicalTools.monitors.anemia` | Anémie | Anemia |
| 155 | `clinicalTools.monitors.palboAnemiaDetail` | G1–2 : continuer, supplémenter si carence martiale · G3 (Hb 8–10 g/dL) : transfusion si symptomatique, réduire dose si persistante | G1–2: continue, supplement if iron deficient · G3 (Hb 8–10 g/dL): transfuse if symptomatic, reduce dose if persistent |
| 156 | `clinicalTools.monitors.eachCycleClinical` | Chaque cycle — évaluation clinique | Each cycle — clinical assessment |
| 157 | `clinicalTools.monitors.partialAlopecia` | Alopécie partielle | Partial alopecia |
| 158 | `clinicalTools.monitors.partialAlopeciaDetail` | Information préalable obligatoire : alopécie diffuse légère à modérée (~25 %) — soins capillaires doux, pas de réduction de dose requise | Patient must be informed beforehand: mild-to-moderate diffuse alopecia (~25%) — gentle hair care, no dose reduction required |
| 159 | `clinicalTools.monitors.fatigue` | Fatigue | Fatigue |
| 160 | `clinicalTools.monitors.palboFatigueDetail` | G1–2 : activité physique adaptée, gestion du sommeil · G3 : bilan (anémie, hypothyroïdie, dépression) — réduire dose si aucune cause retrouvée | G1–2: adapted physical activity, sleep management · G3: workup (anemia, hypothyroidism, depression) — reduce dose if no cause found |
| 161 | `clinicalTools.monitors.nauseaVomiting` | Nausées / vomissements | Nausea / vomiting |
| 162 | `clinicalTools.monitors.palboNauseaDetail` | G1–2 : antiémétiques à la demande (métoclopramide, dompéridone) · G3 : 5HT3 antagoniste, réduire dose si persistant | G1–2: antiemetics as needed (metoclopramide, domperidone) · G3: 5-HT3 antagonist, reduce dose if persistent |
| 163 | `clinicalTools.monitors.stomatitis` | Stomatite / mucite | Stomatitis / mucositis |
| 164 | `clinicalTools.monitors.stomatitisDetail` | G1 : bains de bouche bicarbonate · G2 : bains de bouche chlorhexidine, antifongiques si suspicion candidose · G3 : suspendre jusqu'à G1 → réduire dose | G1: bicarbonate mouthwashes · G2: chlorhexidine mouthwashes, antifungals if candidiasis suspected · G3: hold until G1 → reduce dose |
| 165 | `clinicalTools.monitors.interactionsBeforeStart` | Interactions médicamenteuses — à vérifier avant initiation | Drug interactions — check before starting |
| 166 | `clinicalTools.monitors.cyp3a4Inhibitors` | Inhibiteurs CYP3A4 forts : CONTRE-INDIQUÉS | Strong CYP3A4 inhibitors: CONTRAINDICATED |
| 167 | `clinicalTools.monitors.palboInhibitorsDetail` | Clarithromycine, kétoconazole, itraconazole, ritonavir → augmentent concentration palbociclib × 5 → toxicité grave → substituer ou arrêter l'inhibiteur 5 demi-vies avant | Clarithromycin, ketoconazole, itraconazole, ritonavir → increase palbociclib concentration × 5 → severe toxicity → substitute or stop the inhibitor 5 half-lives before |
| 168 | `clinicalTools.monitors.cyp3a4Inducers` | Inducteurs CYP3A4 forts : ÉVITER | Strong CYP3A4 inducers: AVOID |
| 169 | `clinicalTools.monitors.palboInducersDetail` | Rifampicine, phénytoïne, carbamazépine, millepertuis → réduisent efficacité palbociclib de 85 % → changer antiépileptique si possible | Rifampin, phenytoin, carbamazepine, St John's wort → reduce palbociclib efficacy by 85% → switch antiepileptic if possible |
| 170 | `clinicalTools.monitors.stJohnsWort` | Millepertuis (automédication) : CONTRE-INDIQUÉ | St John's wort (self-medication): CONTRAINDICATED |
| 171 | `clinicalTools.monitors.stJohnsWortDetail` | Informer la patiente et ses proches — automédication très répandue | Inform the patient and family — self-medication is very common |
| 172 | `clinicalTools.monitors.riboName` | Ribociclib (Kisqali) — CDK4/6i | Ribociclib (Kisqali) — CDK4/6i |
| 173 | `clinicalTools.monitors.beforeStartBaseline` | Avant initiation (bilan de base obligatoire) | Before starting (baseline workup required) |
| 174 | `clinicalTools.monitors.ecgQtcBaseline` | ECG — intervalle QTc de base | ECG — baseline QTc interval |
| 175 | `clinicalTools.monitors.ecgQtcBaselineDetail` | QTc > 450 ms : CONTRE-INDICATION FORMELLE — ne pas initier · QTc 450–480 ms : réévaluer facteurs de risque (hypokaliémie, hypoMg, médicaments allongeant QTc) | QTc > 450 ms: ABSOLUTE CONTRAINDICATION — do not start · QTc 450–480 ms: reassess risk factors (hypokalemia, hypomagnesemia, QTc-prolonging drugs) |
| 176 | `clinicalTools.monitors.electrolytesKMgCa` | Ionogramme (K+, Mg²+, Ca²+) | Electrolytes (K+, Mg²+, Ca²+) |
| 177 | `clinicalTools.monitors.electrolytesKMgCaDetail` | Corriger toute hypokaliémie et hypomagnésémie AVANT initiation — risque QTc additif | Correct any hypokalemia and hypomagnesemia BEFORE starting — additive QTc risk |
| 178 | `clinicalTools.monitors.cbcLftsBaseline` | NFS + bilan hépatique de base | Baseline CBC + LFTs |
| 179 | `clinicalTools.monitors.qtDrugsList` | Liste des médicaments QT-prolongateurs | List of QT-prolonging drugs |
| 180 | `clinicalTools.monitors.qtDrugsListDetail` | Anti-arythmiques (amiodarone, sotalol), antipsychotiques, fluoroquinolones, azithromycine, hydroxychloroquine → CONTRE-INDIQUÉS ou à éviter — vérifier sur crediblemeds.org | Antiarrhythmics (amiodarone, sotalol), antipsychotics, fluoroquinolones, azithromycin, hydroxychloroquine → CONTRAINDICATED or to be avoided — check crediblemeds.org |
| 181 | `clinicalTools.monitors.d14C1Qtc` | J14 cycle 1 — surveillance QTc critique | D14 cycle 1 — critical QTc monitoring |
| 182 | `clinicalTools.monitors.ecgD14` | ECG à J14 cycle 1 (nadir QTc prévisible) | ECG on D14 of cycle 1 (expected QTc peak) |
| 183 | `clinicalTools.monitors.ecgD14Detail` | QTc < 480 ms : continuer · QTc 480–500 ms : SUSPENDRE → répéter ECG J7 → si retour ≤ 480 ms reprendre à dose réduite 400 mg/j · QTc > 500 ms : ARRÊT DÉFINITIF | QTc < 480 ms: continue · QTc 480–500 ms: HOLD → repeat ECG on D7 → if back to ≤ 480 ms, resume at reduced dose 400 mg/day · QTc > 500 ms: PERMANENT DISCONTINUATION |
| 184 | `clinicalTools.monitors.electrolytesD14` | Ionogramme J14 si QTc > 450 ms | Electrolytes on D14 if QTc > 450 ms |
| 185 | `clinicalTools.monitors.d1EachCycle` | J1 chaque cycle — surveillance continue | D1 each cycle — ongoing monitoring |
| 186 | `clinicalTools.monitors.riboCbcNeutropenia` | NFS — neutropénie (grade 3-4 : 59 %) | CBC — neutropenia (grade 3–4: 59%) |
| 187 | `clinicalTools.monitors.riboNeutropeniaDetail` | G3 (PNN 0,5–1,0) : suspendre → reprendre même dose si 1er épisode → 400 mg/j si 2ème → 200 mg/j si 3ème → arrêt · G4 ou G3 fébrile : suspendre → réduire dose (palier –1) à reprise | G3 (ANC 0.5–1.0): hold → resume same dose if 1st episode → 400 mg/day if 2nd → 200 mg/day if 3rd → discontinue · G4 or febrile G3: hold → reduce dose (one level) on resumption |
| 188 | `clinicalTools.monitors.lftsAltAst` | Bilan hépatique (ALAT, ASAT) | LFTs (ALT, AST) |
| 189 | `clinicalTools.monitors.riboLftsDetail` | G1–2 : continuer, surveillance rapprochée (J14) · G3 (3–20× LSN) : SUSPENDRE → surveiller hebdomadaire → si retour G1 reprendre 400 mg/j · G3 récidivant ou G4 (> 20× LSN) : ARRÊT DÉFINITIF | G1–2: continue, close monitoring (D14) · G3 (3–20× ULN): HOLD → monitor weekly → if back to G1, resume at 400 mg/day · Recurrent G3 or G4 (> 20× ULN): PERMANENT DISCONTINUATION |
| 190 | `clinicalTools.monitors.ecgD1Optional` | ECG J1 (facultatif sauf si antécédent QTc > 450 ms) | ECG on D1 (optional unless prior QTc > 450 ms) |
| 191 | `clinicalTools.monitors.ecgD1OptionalDetail` | À répéter si nouveau médicament QT-prolongateur ou symptôme cardiaque | Repeat if a new QT-prolonging drug or cardiac symptom |
| 192 | `clinicalTools.monitors.electrolytesIfDiuretic` | Ionogramme si traitement diurétique associé | Electrolytes if on a concomitant diuretic |
| 193 | `clinicalTools.monitors.specificAeManagement` | Effets indésirables spécifiques — gestion | Specific adverse effects — management |
| 194 | `clinicalTools.monitors.riboNausea` | Nausées / vomissements (49 %) | Nausea / vomiting (49%) |
| 195 | `clinicalTools.monitors.riboNauseaDetail` | Prendre ribociclib avec un repas léger · G1–2 : dompéridone, métoclopramide · G3 : 5HT3 antagoniste + réduire dose si persistant | Take ribociclib with a light meal · G1–2: domperidone, metoclopramide · G3: 5-HT3 antagonist + reduce dose if persistent |
| 196 | `clinicalTools.monitors.riboAlopecia` | Alopécie (33 %) | Alopecia (33%) |
| 197 | `clinicalTools.monitors.riboAlopeciaDetail` | Diffuse, non cicatricielle — réversible à l'arrêt · Soins capillaires doux, éviter chaleur | Diffuse, non-scarring — reversible after stopping · Gentle hair care, avoid heat |
| 198 | `clinicalTools.monitors.riboFatigue` | Fatigue (37 %) | Fatigue (37%) |
| 199 | `clinicalTools.monitors.riboFatigueDetail` | Bilan anémie, thyroïde · Activité physique adaptée · Réduire dose si grade ≥ 3 invalidante | Workup for anemia, thyroid · Adapted physical activity · Reduce dose if disabling grade ≥ 3 |
| 200 | `clinicalTools.monitors.abemaName` | Abemaciclib (Verzenios) — CDK4/6i | Abemaciclib (Verzenio) — CDK4/6i |
| 201 | `clinicalTools.monitors.abemaSchedule` | J1, J14, J28 cycle 1 — puis J1 chaque cycle | D1, D14, D28 of cycle 1 — then D1 of each cycle |
| 202 | `clinicalTools.monitors.abemaDiarrhea` | Diarrhée — TOXICITÉ PRINCIPALE (85 %, G3 : 9–13 %) | Diarrhea — MAIN TOXICITY (85%, G3: 9–13%) |
| 203 | `clinicalTools.monitors.abemaDiarrheaDetail` | INITIATION : lopéramide 4 mg à la première selle molle, puis 2 mg après chaque selle liquide (max 16 mg/j) · G1 (1–3 selles/j vs baseline) : lopéramide, régime pauvre en fibres, hydratation · G2 (4–6 selles/j) : lopéramide intensif + suspendre abémaciclib si persistance > 24 h malgré tt → reprendre même dose si résolution G1 sous 7 j · G3 (≥ 7 selles/j, hospitalisation) : SUSPENDRE → réduire palier –1 (150 → 100 → 50 mg bid) → racécadotril ou smectite en alternative · G4 (complications vitales) : ARRÊT DÉFINITIF | START: loperamide 4 mg at the first loose stool, then 2 mg after each liquid stool (max 16 mg/day) · G1 (1–3 stools/day over baseline): loperamide, low-fiber diet, hydration · G2 (4–6 stools/day): intensive loperamide + hold abemaciclib if persisting > 24 h despite treatment → resume same dose if resolved to G1 within 7 days · G3 (≥ 7 stools/day, hospitalization): HOLD → reduce one level (150 → 100 → 50 mg BID) → racecadotril or diosmectite as alternatives · G4 (life-threatening complications): PERMANENT DISCONTINUATION |
| 204 | `clinicalTools.monitors.abemaCbc` | NFS — neutropénie (grade 3-4 : 23 % — moindre que palbo/ribo) | CBC — neutropenia (grade 3–4: 23% — lower than palbo/ribo) |
| 205 | `clinicalTools.monitors.abemaNeutropeniaDetail` | G3 (PNN 0,5–1,0) : suspendre jusqu'à G1 → même dose 1er épisode → 100 mg bid 2ème → 50 mg bid 3ème · G4 ou fébrile : suspendre → réduire palier –1 | G3 (ANC 0.5–1.0): hold until G1 → same dose for 1st episode → 100 mg BID 2nd → 50 mg BID 3rd · G4 or febrile: hold → reduce one level |
| 206 | `clinicalTools.monitors.abemaLftsDetail` | G1–2 (< 5× LSN) : continuer, surveiller hebdomadairement · G3 (5–20× LSN) : SUSPENDRE → si retour G1 reprendre 100 mg bid · G3 récidivant ou G4 : ARRÊT DÉFINITIF | G1–2 (< 5× ULN): continue, monitor weekly · G3 (5–20× ULN): HOLD → if back to G1, resume at 100 mg BID · Recurrent G3 or G4: PERMANENT DISCONTINUATION |
| 207 | `clinicalTools.monitors.abemaVte` | Thromboembolie veineuse (TVE) — 5 % | Venous thromboembolism (VTE) — 5% |
| 208 | `clinicalTools.monitors.abemaVteDetail` | Abémaciclib SPÉCIFIQUE — risque TVP/EP : mobilisation active, hydratation · Symptômes (douleur mollet, dyspnée, tachycardie) → écho-Doppler ou angioscanner en urgence · TVE confirmée : anticoagulation HBPM ou AOD — continuer abémaciclib si TVE sous contrôle | SPECIFIC to abemaciclib — DVT/PE risk: active mobilization, hydration · Symptoms (calf pain, dyspnea, tachycardia) → urgent Doppler ultrasound or CT pulmonary angiography · Confirmed VTE: anticoagulation with LMWH or DOAC — continue abemaciclib if VTE is controlled |
| 209 | `clinicalTools.monitors.additionalAe` | Effets indésirables additionnels | Additional adverse effects |
| 210 | `clinicalTools.monitors.ild` | Pneumopathie interstitielle / ILD (rare, < 2 %) | Interstitial lung disease / ILD (rare, < 2%) |
| 211 | `clinicalTools.monitors.ildDetail` | Dyspnée nouvelle, toux sèche, hypoxémie → TDM thorax en urgence · G1 asymptomatique : surveillance étroite · G2 : SUSPENDRE + corticoïdes (prednisone 1 mg/kg/j) → reprendre si retour G1 · G3–4 : ARRÊT DÉFINITIF + corticoïdes haute dose | New dyspnea, dry cough, hypoxemia → urgent chest CT · Asymptomatic G1: close monitoring · G2: HOLD + corticosteroids (prednisone 1 mg/kg/day) → resume if back to G1 · G3–4: PERMANENT DISCONTINUATION + high-dose corticosteroids |
| 212 | `clinicalTools.monitors.abemaNausea` | Nausées / vomissements (45 %) | Nausea / vomiting (45%) |
| 213 | `clinicalTools.monitors.abemaNauseaDetail` | Prendre abémaciclib avec repas · G1–2 : antiémétiques à la demande · G3 : 5HT3 antagoniste + réduire dose | Take abemaciclib with food · G1–2: antiemetics as needed · G3: 5-HT3 antagonist + reduce dose |
| 214 | `clinicalTools.monitors.abemaFatigue` | Fatigue (40 %) | Fatigue (40%) |
| 215 | `clinicalTools.monitors.abemaFatigueDetail` | Bilan anémie, hypothyroïdie · Activité physique adaptée · G3 : réduire dose palier –1 | Workup for anemia, hypothyroidism · Adapted physical activity · G3: reduce dose one level |
| 216 | `clinicalTools.monitors.abemaAlopecia` | Alopécie (27 %) — plus faible que palbo/ribo | Alopecia (27%) — lower than palbo/ribo |
| 217 | `clinicalTools.monitors.abemaAlopeciaDetail` | Information préalable · Soins capillaires doux · Réversible à l'arrêt | Inform beforehand · Gentle hair care · Reversible after stopping |
| 218 | `clinicalTools.monitors.abemaInfection` | Infection (35 % — toutes grades) | Infection (35% — all grades) |
| 219 | `clinicalTools.monitors.abemaInfectionDetail` | Neutropénie modérée + ILD possible → risque infectieux · Vaccination antigrippale et pneumococcique recommandée avant initiation · Fièvre > 38,5 °C : NFS, hémocultures, antibioprophylaxie selon contexte | Moderate neutropenia + possible ILD → infection risk · Influenza and pneumococcal vaccination recommended before starting · Fever > 38.5 °C: CBC, blood cultures, antibiotic prophylaxis depending on context |
| 220 | `clinicalTools.monitors.drugInteractions` | Interactions médicamenteuses | Drug interactions |
| 221 | `clinicalTools.monitors.abemaInhibitorsDetail` | Clarithromycine, kétoconazole, itraconazole, ritonavir → augmentent exposition abémaciclib → substituer | Clarithromycin, ketoconazole, itraconazole, ritonavir → increase abemaciclib exposure → substitute |
| 222 | `clinicalTools.monitors.abemaInducersDetail` | Rifampicine, carbamazépine, phénytoïne → diminuent efficacité → changer antiépileptique | Rifampin, carbamazepine, phenytoin → reduce efficacy → switch antiepileptic |

### Dose formula fragments (`clinicalTools.dose.*`) — `{mg}` / `{auc}` are placeholders
| # | key | FR | EN |
|---|---|---|---|
| 1 | `clinicalTools.dose.cappedAt` |  (plafonné à {mg} mg) |  (capped at {mg} mg) |
| 2 | `clinicalTools.dose.seeNotesLoading` | Voir notes (charge vs maintenance) | See notes (loading vs maintenance) |
| 3 | `clinicalTools.dose.crclCapped` |  → plafonné à 125 mL/min |  → capped at 125 mL/min |
| 4 | `clinicalTools.dose.crclRequired` | AUC {auc} — CrCl requis | AUC {auc} — CrCl required |
| 5 | `clinicalTools.dose.fixedDose` | Dose fixe | Fixed dose |

### Prognosis stage labels (`clinicalTools.stage.*`); subtype labels reuse `subtypes.*`
| # | key | FR | EN |
|---|---|---|---|
| 1 | `clinicalTools.stage.I` | Stade I | Stage I |
| 2 | `clinicalTools.stage.II` | Stade II | Stage II |
| 3 | `clinicalTools.stage.III` | Stade III | Stage III |
| 4 | `clinicalTools.stage.IV` | Stade IV (Métastatique) | Stage IV (Metastatic) |
