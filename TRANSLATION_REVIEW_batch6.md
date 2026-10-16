# Translation Review — Batch 6: tdm1-calculator, breast-reconstruction, cardiotoxicity, cdk46-metastatic-calculator, radiotherapy

Source: `scripts/check-hardcoded-fr.ts` sweep, smallest screens first. Run in continuous mode
(NEXT_BATCH_PROMPT.md RULE 1) — no stop for review; every doubt is in `VERIFY_QUEUE.md` under "Batch 6".

Rules: `TRANSLATION_GLOSSARY.md` v1.2, batch 1–5 conventions, standing rulings 1–10.
- §1 decimal comma → period, thousands comma (`75 000/μL → 75,000/μL`), no space before `%`/`:`, en dash ranges, `Δ x %` between two percentages → "percentage points".
- §2 NFS → CBC, FEVG → LVEF, ASAT/ALAT → AST/ALT, PNN → ANC, TDM → CT, ETT → TTE, IEC → ACE inhibitor, ARA2 → ARB, BB → beta-blocker, HTA → hypertension, DT2 → T2DM, IMC → BMI, DFG → GFR, IRC → CKD, MTEV → VTE, AVC/AIT → stroke/TIA, AOMI → PAD, ICC → CHF, greffe CSH → HSCT, RH → HR, IA → AI, CI → contraindication, RCP → MDT (but "RCP du médicament" → prescribing information), CBS → breast cancer.
- §3 J1/J14 → D1/D14, `/j` → /day, `× 2/j` → BID, `q3 mois` → every 3 months, `/28j` → q28d.
- §5/§8 hormonothérapie → endocrine therapy, arrêt temporaire → temporary interruption, arrêt définitif → permanent discontinuation, suspendre → hold, palier → dose level.

Structural notes:
- New namespaces `tdm1Calc`, `breastRecon`, `cardiotox`, `cdk46Met`, `radiotherapy`. Keys are `<ns>.<group>.<firstWordsCamel>` where group is the top-level function the literal lives in (`compute`, `computeResult`, `buildFirstLineDrugs`, …) or `ui` for the component; identical FR strings share one key.
- Result builders (`compute`, `computeResult`, `buildFirstLineDrugs`, `buildSecondLineDrugs`) take `t` as a last parameter; call sites pass the component's `t`. No logic changed.
- The checker's French-word list was extended (oui, ganglion(s), sein, femme/homme, risque, haut, essai, clinique, conduite, envisager, uniquement, prise, sous, normale, protocole, chirurgie, ligne, seuil, surveiller, discuter, nouveau/nouvelle, bilan, suivi, hormonothérapie, chimiothérapie, radiothérapie), and it now ignores route paths and JSX `id`/`name`/`key` attributes. French strings it still cannot see (no accent, no listed word — e.g. "CI relative", "IMC < 30", "< 7,5 %", "Cardiaques") were found by a second scan of each file and translated too.
- DATA left untranslated: radiotherapy `TABS` (labels identical in English).


## `app/tdm1-calculator.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 1 | `tdm1Calc.compute.nonEligibleHer2Negatif` | Non éligible — HER2 négatif | Not eligible — HER2-negative |
| 2 | `tdm1Calc.compute.tDm1TrastuzumabEmtansine` | T-DM1 (trastuzumab emtansine) est réservé aux tumeurs HER2+ | T-DM1 (trastuzumab emtansine) is reserved for HER2+ tumors |
| 3 | `tdm1Calc.compute.alternativeSelonLeSous` | Alternative selon le sous-type | Alternative by subtype |
| 4 | `tdm1Calc.compute.tripleNegatifNonPcr` | Triple Négatif non-pCR → Capécitabine adjuvante (CREATE-X) | Triple-negative non-pCR → adjuvant Capecitabine (CREATE-X) |
| 5 | `tdm1Calc.compute.rhHer2Cdk46` | RH+/HER2− → CDK4/6 inhibiteur adjuvant si haut risque (monarchE) | HR+/HER2− → adjuvant CDK4/6 inhibitor if high-risk (monarchE) |
| 6 | `tdm1Calc.compute.katherineVonMinckwitzNejm` | KATHERINE (von Minckwitz, NEJM 2019) — HER2+ uniquement | KATHERINE (von Minckwitz, NEJM 2019) — HER2+ only |
| 7 | `tdm1Calc.compute.nonEligiblePcrAtteinte` | Non éligible — pCR atteinte | Not eligible — pCR achieved |
| 8 | `tdm1Calc.compute.katherineConcerneLaMaladie` | KATHERINE concerne la maladie résiduelle invasive après néoadjuvant | KATHERINE applies to invasive residual disease after neoadjuvant therapy |
| 9 | `tdm1Calc.compute.conduitePourHer2En` | Conduite pour HER2+ en pCR | Management for HER2+ with pCR |
| 10 | `tdm1Calc.compute.trastuzumabAdjuvantPourCompleter` | Trastuzumab adjuvant pour compléter 1 an total (± pertuzumab si haut risque) | Adjuvant trastuzumab to complete 1 year in total (± pertuzumab if high-risk) |
| 11 | `tdm1Calc.compute.aphinityAjoutPertuzumabAdjuvant` | APHINITY : ajout pertuzumab adjuvant si pN+ ou RH− → iDFS HR 0.72 | APHINITY: add adjuvant pertuzumab if pN+ or HR− → iDFS HR 0.72 |
| 12 | `tdm1Calc.compute.rhHormonotherapieAdjuvanteStandard` | RH+ : hormonothérapie adjuvante standard | HR+: standard adjuvant endocrine therapy |
| 13 | `tdm1Calc.compute.neratinibAdjuvantEtenduExtenet` | Nératinib adjuvant étendu (ExteNET) : HER2+ RH+ HR− après 1 an trastuzumab | Extended adjuvant neratinib (ExteNET): HER2+ HR+ HR− after 1 year of trastuzumab |
| 14 | `tdm1Calc.compute.nonEligiblePasDe` | Non éligible — pas de trastuzumab en néoadjuvant | Not eligible — no trastuzumab in the neoadjuvant regimen |
| 15 | `tdm1Calc.compute.katherineRequiertUnTraitement` | KATHERINE requiert un traitement néoadjuvant incluant le trastuzumab | KATHERINE requires a neoadjuvant regimen that includes trastuzumab |
| 16 | `tdm1Calc.compute.conduiteAlternative` | Conduite alternative | Alternative management |
| 17 | `tdm1Calc.compute.initierTrastuzumabAdjuvantPour` | Initier trastuzumab adjuvant pour compléter 1 an | Start adjuvant trastuzumab to complete 1 year |
| 18 | `tdm1Calc.compute.her2HautRisquePn` | HER2+ haut risque pN+ : envisager pertuzumab (APHINITY) | High-risk HER2+ pN+: consider pertuzumab (APHINITY) |
| 19 | `tdm1Calc.compute.rhHormonotherapieAdjuvante` | RH+ : hormonothérapie adjuvante | HR+: adjuvant endocrine therapy |
| 20 | `tdm1Calc.compute.nonEligibleTDm1` | Non éligible — T-DM1 déjà reçu en néoadjuvant | Not eligible — T-DM1 already received in the neoadjuvant setting |
| 21 | `tdm1Calc.compute.katherineAExcluLes` | KATHERINE a exclu les patients ayant reçu T-DM1 dans le schéma néoadjuvant | KATHERINE excluded patients who received T-DM1 in the neoadjuvant regimen |
| 22 | `tdm1Calc.compute.alternativesADiscuterEn` | Alternatives à discuter en RCP | Alternatives to consider at MDT |
| 23 | `tdm1Calc.compute.trastuzumabAdjuvantPourCompleter2` | Trastuzumab adjuvant pour compléter la durée totale si non atteinte | Adjuvant trastuzumab to complete the total duration if not reached |
| 24 | `tdm1Calc.compute.essaiCliniqueTdm1Tucatinib` | Essai clinique (TDM1 + tucatinib, lapatinib, etc.) | Clinical trial (T-DM1 + tucatinib, lapatinib, etc.) |
| 25 | `tdm1Calc.compute.rhHormonotherapieCdk46` | RH+ : hormonothérapie ± CDK4/6 inhibiteur | HR+: endocrine therapy ± CDK4/6 inhibitor |
| 26 | `tdm1Calc.compute.katherineVonMinckwitzNejm2` | KATHERINE (von Minckwitz, NEJM 2019) — critère d'exclusion | KATHERINE (von Minckwitz, NEJM 2019) — exclusion criterion |
| 27 | `tdm1Calc.compute.fevg45OuDysfonction` | FEVG < 45 % ou dysfonction cardiaque symptomatique contre-indique T-DM1 | LVEF < 45% or symptomatic cardiac dysfunction contraindicates T-DM1 |
| 28 | `tdm1Calc.compute.priseEnChargeCardiologique` | Prise en charge cardiologique | Cardiac management |
| 29 | `tdm1Calc.compute.evaluationCardiologiqueUrgenteOptimiser` | Évaluation cardiologique urgente — optimiser traitement insuffisance cardiaque | Urgent cardiology evaluation — optimize heart failure treatment |
| 30 | `tdm1Calc.compute.reevaluerFevgApres4` | Réévaluer FEVG après 4–8 semaines de traitement optimal | Reassess LVEF after 4–8 weeks of optimal treatment |
| 31 | `tdm1Calc.compute.siFevg50Apres` | Si FEVG ≥ 50 % après récupération : réévaluer l'éligibilité T-DM1 | If LVEF ≥ 50% after recovery: reassess T-DM1 eligibility |
| 32 | `tdm1Calc.compute.trastuzumabIvSeulSi` | Trastuzumab IV seul si FEVG 45–49 % avec surveillance rapprochée | Trastuzumab IV alone if LVEF 45–49% with close monitoring |
| 33 | `tdm1Calc.compute.katherineVonMinckwitzNejm3` | KATHERINE (von Minckwitz, NEJM 2019) — critère d'exclusion FEVG < 45 % | KATHERINE (von Minckwitz, NEJM 2019) — exclusion criterion LVEF < 45% |
| 34 | `tdm1Calc.compute.contreIndicationCardiologiqueAvis` | Contre-indication cardiologique — avis cardio-oncologie recommandé | Cardiac contraindication — cardio-oncology consultation recommended |
| 35 | `tdm1Calc.compute.eligibleTDm1Initiation` | Éligible T-DM1 — Initiation retardée | Eligible for T-DM1 — Delayed Start |
| 36 | `tdm1Calc.compute.katherineDemarrageIdealement12` | KATHERINE : démarrage idéalement ≤ 12 semaines post-chirurgie. Délai dépassé — bénéfice probable maintenu mais données limitées. | KATHERINE: start ideally ≤ 12 weeks after surgery. Window exceeded — benefit probably maintained, but data are limited. |
| 37 | `tdm1Calc.compute.protocoleTDm1Katherine` | Protocole T-DM1 — KATHERINE | T-DM1 Protocol — KATHERINE |
| 38 | `tdm1Calc.compute.tDm1TrastuzumabEmtansine2` | T-DM1 (trastuzumab emtansine) 3,6 mg/kg IV toutes les 3 semaines | T-DM1 (trastuzumab emtansine) 3.6 mg/kg IV every 3 weeks |
| 39 | `tdm1Calc.compute.k14CyclesAuTotal` | 14 cycles au total (≈ 42 semaines) | 14 cycles in total (≈ 42 weeks) |
| 40 | `tdm1Calc.compute.initiationDesQuePossible` | Initiation dès que possible — discuter le rapport bénéfice/risque du délai en RCP | Start as soon as possible — discuss the benefit/risk of the delay at MDT |
| 41 | `tdm1Calc.compute.reductionDosePalier1` | Réduction dose : Palier 1 → 3,0 mg/kg · Palier 2 → 2,4 mg/kg · Arrêt si nouveau palier requis | Dose reduction: Level 1 → 3.0 mg/kg · Level 2 → 2.4 mg/kg · Discontinue if a further reduction is required |
| 42 | `tdm1Calc.compute.surveillanceSousTDm1` | Surveillance sous T-DM1 | Monitoring on T-DM1 |
| 43 | `tdm1Calc.compute.thrombocytopenieNfsAvantChaque` | Thrombocytopénie : NFS avant chaque cycle — dose hold si plaquettes < 75 000/μL | Thrombocytopenia: CBC before each cycle — hold dose if platelets < 75,000/μL |
| 44 | `tdm1Calc.compute.hepatotoxiciteAsatAlatAvant` | Hépatotoxicité : ASAT/ALAT avant chaque cycle — réduire si grade ≥ 2 | Hepatotoxicity: AST/ALT before each cycle — reduce dose if grade ≥ 2 |
| 45 | `tdm1Calc.compute.neuropathieEvaluationCliniqueChaque` | Neuropathie : évaluation clinique chaque cycle | Neuropathy: clinical assessment every cycle |
| 46 | `tdm1Calc.compute.fevgEchocardiographieAM3` | FEVG : échocardiographie à M3, M6, M12 et fin de traitement | LVEF: echocardiogram at months 3, 6, and 12 and at end of treatment |
| 47 | `tdm1Calc.compute.pneumopathieInterstitielleTdmThorax` | Pneumopathie interstitielle : TDM thorax si dyspnée inexpliquée | Interstitial pneumonitis: chest CT if unexplained dyspnea |
| 48 | `tdm1Calc.compute.efficaciteKatherine` | Efficacité KATHERINE | KATHERINE Efficacy |
| 49 | `tdm1Calc.compute.idfsA3Ans` | iDFS à 3 ans : 88,3 % T-DM1 vs 77,0 % trastuzumab (Δ 11,3 %) | 3-year iDFS: 88.3% T-DM1 vs 77.0% trastuzumab (Δ 11.3 percentage points) |
| 50 | `tdm1Calc.compute.survieGlobaleA7` | Survie globale à 7 ans : HR 0,66 (analyse finale, ESMO 2023) | 7-year overall survival: HR 0.66 (final analysis, ESMO 2023) |
| 51 | `tdm1Calc.compute.beneficeMaintenuQuelQue` | Bénéfice maintenu quel que soit le statut RH, pN ou pertuzumab | Benefit maintained regardless of HR status, pN, or pertuzumab |
| 52 | `tdm1Calc.compute.katherineVonMinckwitzEt` | KATHERINE — von Minckwitz et al., NEJM 2019 · mise à jour ESMO 2023 | KATHERINE — von Minckwitz et al., NEJM 2019 · ESMO 2023 update |
| 53 | `tdm1Calc.compute.eligibleTDm1Adjuvant` | Éligible T-DM1 adjuvant (KATHERINE) | Eligible for Adjuvant T-DM1 (KATHERINE) |
| 54 | `tdm1Calc.compute.maladieResiduelleInvasiveHer2` | Maladie résiduelle invasive HER2+ après chimiothérapie néoadjuvante à base de trastuzumab | HER2+ invasive residual disease after trastuzumab-based neoadjuvant chemotherapy |
| 55 | `tdm1Calc.compute.demarrerDansLes12` | Démarrer dans les 12 semaines suivant la chirurgie | Start within 12 weeks after surgery |
| 56 | `tdm1Calc.compute.reductionDosePalier12` | Réduction dose : Palier 1 → 3,0 mg/kg · Palier 2 → 2,4 mg/kg · Arrêt si 3ème palier requis | Dose reduction: Level 1 → 3.0 mg/kg · Level 2 → 2.4 mg/kg · Discontinue if a 3rd reduction is required |
| 57 | `tdm1Calc.compute.pasDePreparationBsa` | Pas de préparation BSA — dosage en mg/kg (poids réel si ≤ 100 kg) | No BSA calculation — dosing in mg/kg (actual body weight if ≤ 100 kg) |
| 58 | `tdm1Calc.compute.thrombocytopenieToxiciteLaPlus` | Thrombocytopénie (toxicité la plus spécifique) : NFS avant chaque cycle | Thrombocytopenia (the most specific toxicity): CBC before each cycle |
| 59 | `tdm1Calc.compute.interruptionSiPlaquettes75` | · Interruption si Plaquettes < 75 000/μL (grade ≥ 3) | · Interrupt if platelets < 75,000/μL (grade ≥ 3) |
| 60 | `tdm1Calc.compute.repriseADoseReduite` | · Reprise à dose réduite après récupération ≥ grade 1 | · Resume at a reduced dose after recovery to ≤ grade 1 |
| 61 | `tdm1Calc.compute.hepatotoxiciteAsatAlatAvant2` | Hépatotoxicité : ASAT/ALAT avant chaque cycle | Hepatotoxicity: AST/ALT before each cycle |
| 62 | `tdm1Calc.compute.palier1SiGrade` | · Palier −1 si grade 2 ; interruption si grade ≥ 3 | · Dose level −1 if grade 2; interrupt if grade ≥ 3 |
| 63 | `tdm1Calc.compute.neuropathiePeripheriqueEvaluationClinique` | Neuropathie périphérique : évaluation clinique à chaque cycle | Peripheral neuropathy: clinical assessment at every cycle |
| 64 | `tdm1Calc.compute.fevgEttAM3` | FEVG : ETT à M3, M6, M12 (fin du traitement) | LVEF: TTE at months 3, 6, and 12 (end of treatment) |
| 65 | `tdm1Calc.compute.pneumopathieInterstitielleTdmSi` | Pneumopathie interstitielle : TDM si dyspnée inexpliquée → arrêt si confirmé | Interstitial pneumonitis: CT if unexplained dyspnea → discontinue if confirmed |
| 66 | `tdm1Calc.compute.idfsA3Ans2` | iDFS à 3 ans : 88,3 % T-DM1 vs 77,0 % trastuzumab seul (Δ +11,3 %) | 3-year iDFS: 88.3% T-DM1 vs 77.0% trastuzumab alone (Δ +11.3 percentage points) |
| 67 | `tdm1Calc.compute.survieGlobaleA72` | Survie globale à 7 ans : HR 0,66 — bénéfice OS confirmé (ESMO 2023) | 7-year overall survival: HR 0.66 — OS benefit confirmed (ESMO 2023) |
| 68 | `tdm1Calc.compute.beneficeHomogeneRhEt` | Bénéfice homogène : RH+ et RH−, pN0 et pN+, ±pertuzumab en néoadjuvant | Consistent benefit: HR+ and HR−, pN0 and pN+, ± neoadjuvant pertuzumab |
| 69 | `tdm1Calc.compute.combinaisonsEtAssociations` | Combinaisons et associations | Combinations |
| 70 | `tdm1Calc.compute.rhHormonotherapieAdjuvanteApres` | RH+ : hormonothérapie adjuvante après complétion T-DM1 (séquentielle) | HR+: adjuvant endocrine therapy after completing T-DM1 (sequential) |
| 71 | `tdm1Calc.compute.pertuzumabNePasAssocier` | Pertuzumab : ne pas associer T-DM1 + pertuzumab (KAITLIN — absence de bénéfice) | Pertuzumab: do not combine T-DM1 + pertuzumab (KAITLIN — no benefit) |
| 72 | `tdm1Calc.compute.radiotherapiePeutEtreAdministree` | Radiothérapie : peut être administrée en concurrence avec T-DM1 (données limitées) | Radiation therapy: may be given concurrently with T-DM1 (limited data) |
| 73 | `tdm1Calc.compute.gbrcaTesterSiNon` | gBRCA+ : tester si non fait — olaparib adjuvant après T-DM1 possible (OlympiA) | gBRCA+: test if not already done — adjuvant olaparib after T-DM1 possible (OlympiA) |
| 74 | `tdm1Calc.compute.katherineVonMinckwitzEt2` | KATHERINE — von Minckwitz et al., NEJM 2019 · mise à jour 7 ans ESMO 2023 | KATHERINE — von Minckwitz et al., NEJM 2019 · 7-year update ESMO 2023 |
| 75 | `tdm1Calc.ui.her2MaladieResiduelleApres` | HER2+ · Maladie résiduelle après néoadjuvant · von Minckwitz, NEJM 2019 | HER2+ · Residual disease after neoadjuvant therapy · von Minckwitz, NEJM 2019 |
| 76 | `tdm1Calc.ui.her2Ihc3Ou` | HER2+ (IHC 3+ ou FISH+) | HER2+ (IHC 3+ or FISH+) |
| 77 | `tdm1Calc.ui.nonPcrMaladieResiduelle` | Non-pCR (maladie résiduelle invasive) | Non-pCR (invasive residual disease) |
| 78 | `tdm1Calc.ui.pcrAbsenceDeMaladie` | pCR (absence de maladie résiduelle) | pCR (no residual disease) |
| 79 | `tdm1Calc.ui.ouiPertuzumab` | Oui (±pertuzumab) | Yes (± pertuzumab) |
| 80 | `tdm1Calc.ui.fevg50Normale` | FEVG ≥ 50 % — normale | LVEF ≥ 50% — normal |
| 81 | `tdm1Calc.ui.fevg50OuDysfonction` | FEVG < 50 % ou dysfonction sympt. | LVEF < 50% or symptomatic dysfunction |
| 82 | `tdm1Calc.ui.k12Semaines` | ≤ 12 semaines | ≤ 12 weeks |
| 83 | `tdm1Calc.ui.k12Semaines2` | > 12 semaines | > 12 weeks |
| 84 | `tdm1Calc.ui.outilDAideA` | Outil d'aide à la décision — toute décision doit être validée en RCP. Vérifier les contre-indications complètes dans le RCP du médicament. | Decision-support tool — every decision must be confirmed at MDT. Check the full contraindications in the drug's prescribing information. |
| 85 | `tdm1Calc.compute.rhHer2GbrcaNon` | RH+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA) | HR+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA) |
| 86 | `tdm1Calc.compute.contreIndicationFevgInsuffisante` | Contre-indication — FEVG insuffisante | Contraindication — Inadequate LVEF |
| 87 | `tdm1Calc.compute.idfsHr050` | iDFS HR 0,50 (95 % IC 0,39–0,64) vs trastuzumab adjuvant | iDFS HR 0.50 (95% CI 0.39–0.64) vs adjuvant trastuzumab |
| 88 | `tdm1Calc.compute.idfsHr0502` | iDFS HR 0,50 (95 % IC 0,39–0,64, p < 0,001) | iDFS HR 0.50 (95% CI 0.39–0.64, p < 0.001) |

## `app/breast-reconstruction.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 89 | `breastRecon.ui.laReconstructionMammaireDoit` | La reconstruction mammaire doit être discutée AVANT la mastectomie, idéalement en RCP pré-opératoire. Elle ne retarde pas la prise en charge oncologique si bien planifiée. | Breast reconstruction should be discussed BEFORE mastectomy, ideally at a preoperative MDT. When well planned, it does not delay oncologic management. |
| 90 | `breastRecon.ui.reconstructionImmediateVsDifferee` | Reconstruction Immédiate vs Différée | Immediate vs Delayed Reconstruction |
| 91 | `breastRecon.ui.reconstructionImmediateRi` | Reconstruction Immédiate (RI) | Immediate Reconstruction (IR) |
| 92 | `breastRecon.ui.meilleurResultatEsthetiqueEnveloppe` | Meilleur résultat esthétique (enveloppe cutanée préservée) | Best aesthetic outcome (skin envelope preserved) |
| 93 | `breastRecon.ui.uneSeuleAnesthesieGenerale` | Une seule anesthésie générale | A single general anesthetic |
| 94 | `breastRecon.ui.meilleurVecuPsychologiquePas` | Meilleur vécu psychologique — pas d'absence de sein | Better psychological experience — no period without a breast |
| 95 | `breastRecon.ui.skinSparingMastectomyRi` | Skin-sparing mastectomy + RI : gold standard si possible | Skin-sparing mastectomy + IR: gold standard when feasible |
| 96 | `breastRecon.ui.necessitePlanificationChirurgicaleConjointe` | Nécessite planification chirurgicale conjointe | Requires joint surgical planning |
| 97 | `breastRecon.ui.complicationsPeuventRetarderTraitement` | Complications peuvent retarder traitement adjuvant | Complications may delay adjuvant treatment |
| 98 | `breastRecon.ui.rtPostMastectomieDegrade` | RT post-mastectomie dégrade le résultat (surtout implant) | Post-mastectomy RT degrades the result (especially with implants) |
| 99 | `breastRecon.ui.reconstructionDiffereeRd` | Reconstruction Différée (RD) | Delayed Reconstruction (DR) |
| 100 | `breastRecon.ui.permetRtSansCompromettre` | Permet RT sans compromettre la reconstruction | Allows RT without compromising the reconstruction |
| 101 | `breastRecon.ui.decisionApresTraitementComplet` | Décision après traitement complet | Decision after treatment is complete |
| 102 | `breastRecon.ui.tissuDeMeilleureQualite` | Tissu de meilleure qualité si RT terminée > 12 mois | Better tissue quality if RT was completed > 12 months earlier |
| 103 | `breastRecon.ui.deuxTempsOperatoires` | Deux temps opératoires | Two surgical stages |
| 104 | `breastRecon.ui.retractionCutaneeCicatricesResultat` | Rétraction cutanée, cicatrices — résultat esthétique moins bon | Skin retraction, scarring — poorer aesthetic outcome |
| 105 | `breastRecon.ui.periodeSansSeinImpact` | Période sans sein (impact psychologique) | Period without a breast (psychological impact) |
| 106 | `breastRecon.ui.timingSelonLeTraitement` | Timing selon le Traitement Adjuvant | Timing by Adjuvant Treatment |
| 107 | `breastRecon.ui.demarrer6Sem` | Démarrer ≤ 6 sem | Start ≤ 6 wk |
| 108 | `breastRecon.ui.delaiMaxPostChirurgie` | Délai max post-chirurgie reconstr. → chimio adjuvante | Maximum interval from reconstructive surgery → adjuvant chemo |
| 109 | `breastRecon.ui.rtAdjuvantePrevisible` | RT adjuvante prévisible | Anticipated adjuvant RT |
| 110 | `breastRecon.ui.differerImplant` | Différer implant | Defer implant |
| 111 | `breastRecon.ui.prefererExpanderTemporaireOu` | Préférer expander temporaire ou lambeau si PMRT prévue | Prefer a temporary expander or a flap if PMRT is planned |
| 112 | `breastRecon.ui.hormonotherapie` | Hormonothérapie | Endocrine therapy |
| 113 | `breastRecon.ui.pasDeDelaiSupplementaire` | Pas de délai supplémentaire requis | No additional delay required |
| 114 | `breastRecon.ui.pasDImpactSur` | Pas d'impact sur reconstruction | No impact on reconstruction |
| 115 | `breastRecon.ui.siPmrtInevitableReconstruction` | Si PMRT inévitable : reconstruction par lambeau autologue (DIEP/TRAM) préférable à l'implant. Le lambeau résiste mieux aux effets de la RT. | If PMRT is unavoidable: autologous flap reconstruction (DIEP/TRAM) is preferable to an implant. Flaps tolerate RT better. |
| 116 | `breastRecon.ui.reconstructionProthetiqueImplant` | Reconstruction Prothétique (Implant) | Implant-Based Reconstruction |
| 117 | `breastRecon.ui.techniqueLaPlusUtilisee` | Technique la plus utilisée en 1ère intention. Chirurgie moins lourde que lambeau autologue. Résultats compromis par la radiothérapie. | The most widely used first-line technique. Less extensive surgery than an autologous flap. Results compromised by radiation therapy. |
| 118 | `breastRecon.ui.expanderProtheseDefinitive1` | Expander / prothèse définitive : 1 ou 2 temps. Expansion progressive du tissu cutané | Expander / permanent implant: 1 or 2 stages. Progressive expansion of the skin envelope |
| 119 | `breastRecon.ui.protheseDirecteDirectTo` | Prothèse directe (direct-to-implant) : si peau de qualité suffisante, conservation cutanée adéquate | Direct-to-implant: if skin quality is sufficient and skin preservation is adequate |
| 120 | `breastRecon.ui.matriceDermiqueAcellulaireAdm` | Matrice dermique acellulaire (ADM) : améliore couverture inférieure, réduit contracture capsulaire | Acellular dermal matrix (ADM): improves lower-pole coverage, reduces capsular contracture |
| 121 | `breastRecon.ui.reconstructionBilateraleSynchronePossibilite` | Reconstruction bilatérale synchrone : possibilité avec mastectomie prophylactique BRCA+ | Synchronous bilateral reconstruction: an option with prophylactic mastectomy in BRCA+ patients |
| 122 | `breastRecon.ui.rtSurProtheseRisque` | RT sur prothèse : risque contracture capsulaire grade III–IV × 4. Résultat esthétique dégradé chez 40–60 % des patientes irradiées. Discuter DIEP si PMRT certaine. | RT on an implant: risk of grade III–IV capsular contracture × 4. Aesthetic outcome degraded in 40–60% of irradiated patients. Consider DIEP if PMRT is certain. |
| 123 | `breastRecon.ui.lambeauLibreTissuAbdominal` | Lambeau libre · Tissu abdominal · Microchirurgie obligatoire · Gold standard des reconstructions autologues · Résiste mieux à la RT | Free flap · Abdominal tissue · Microsurgery required · Gold standard of autologous reconstruction · Tolerates RT better |
| 124 | `breastRecon.ui.siRtPrevueRecue` | Si RT prévue/reçue · Sein ptôsé · Patiente avec abdomen disponible | If RT planned/received · Ptotic breast · Patient with available abdominal tissue |
| 125 | `breastRecon.ui.pediculeTramPediculeOu` | Pédicule (TRAM pédicule) ou libre (TRAM libre) · Prélève le muscle droit de l'abdomen partiellement | Pedicled (pedicled TRAM) or free (free TRAM) · Partially harvests the rectus abdominis muscle |
| 126 | `breastRecon.ui.alternativeDiepMoinsDe` | Alternative DIEP · Moins de microchirurgie (pédicule) · Risque herniation abdominale | Alternative to DIEP · Less microsurgery (pedicled) · Risk of abdominal hernia |
| 127 | `breastRecon.ui.lambeauPediculeTissuDorsal` | Lambeau pédiculé · Tissu dorsal · Souvent associé à une prothèse pour volume suffisant | Pedicled flap · Back tissue · Often combined with an implant for adequate volume |
| 128 | `breastRecon.ui.seinDePetitVolume` | Sein de petit volume · Contre-indication abdomen · Reconstruction partielle post-QT | Small breast · Abdominal contraindication · Partial reconstruction after quadrantectomy |
| 129 | `breastRecon.ui.lambeauLibreFacePosterieure` | Lambeau libre · Face postérieure cuisse · Cicatrice moins visible que DIEP · Microchirurgie | Free flap · Posterior thigh · Less visible scar than DIEP · Microsurgery |
| 130 | `breastRecon.ui.patientesMincesInsuffisanceVolume` | Patientes minces / insuffisance volume abdominal | Thin patients / insufficient abdominal volume |
| 131 | `breastRecon.ui.lOncoplastiePermetUne` | L'oncoplastie permet une chirurgie conservatrice élargie tout en maintenant un résultat esthétique satisfaisant. Elle est classée selon l'étendue du défect à combler. | Oncoplastic surgery allows extended breast-conserving surgery while maintaining a satisfactory aesthetic result. It is classified by the extent of the defect to be filled. |
| 132 | `breastRecon.ui.gradeIReconstructionDe` | Grade I — Reconstruction de Défect Minime | Grade I — Minimal Defect Reconstruction |
| 133 | `breastRecon.ui.exerese20VolumeGlandulaire` | Exérèse < 20 % volume glandulaire. Glissement glandulaire simple. Plastie cutanée locale. Techniques : glanduloplastie, glissement glandulaire. | Excision < 20% of glandular volume. Simple glandular advancement. Local skin plasty. Techniques: glanduloplasty, glandular advancement. |
| 134 | `breastRecon.ui.t1T2PetitsMarges` | T1–T2 petits, marges étroites. Sein de volume modéré. | Small T1–T2, narrow margins. Moderate breast volume. |
| 135 | `breastRecon.ui.exerese2050Volume` | Exérèse 20–50 % volume. Rotation ou translation glandulaire importante. Pédicules dermoglandulaires. | Excision of 20–50% of volume. Major glandular rotation or translation. Dermoglandular pedicles. |
| 136 | `breastRecon.ui.t2VolumineuxLocalisationCentrale` | T2 volumineux, localisation centrale ou jonction quadrants. Sym. controlatérale souvent nécessaire. | Large T2, central location or at a quadrant junction. Contralateral symmetrization often needed. |
| 137 | `breastRecon.ui.gradeIiiPlastieDe` | Grade III — Plastie de Réduction / Mastopexy | Grade III — Reduction Mammoplasty / Mastopexy |
| 138 | `breastRecon.ui.remodelageMajeurDuSein` | Remodelage majeur du sein. Technique de réduction mammaire thérapeutique (Round Block, inverted-T). Cicatrice péri-aréolaire ± verticale. | Major breast reshaping. Therapeutic reduction mammoplasty techniques (Round Block, inverted-T). Periareolar ± vertical scar. |
| 139 | `breastRecon.ui.seinPtoseVolumineuxTumeur` | Sein ptôsé volumineux. Tumeur centrale. Tumeur quadrant inférieur. Permet exérèse large avec beau résultat. | Large ptotic breast. Central tumor. Lower-quadrant tumor. Allows wide excision with a good result. |
| 140 | `breastRecon.ui.gradeIvMammectomieAvec` | Grade IV — Mammectomie avec Skin-Sparing | Grade IV — Skin-Sparing Mastectomy |
| 141 | `breastRecon.ui.mastectomieAvecPreservationEnveloppe` | Mastectomie avec préservation enveloppe cutanée. Couplée avec reconstruction immédiate (prothèse ou lambeau). | Mastectomy preserving the skin envelope. Combined with immediate reconstruction (implant or flap). |
| 142 | `breastRecon.ui.tumeurMultiFocaleBrca` | Tumeur multi-focale, BRCA+, CCIS étendu, T3–T4 après NAC. Décision RCP. | Multifocal tumor, BRCA+, extensive DCIS, T3–T4 after NAC. MDT decision. |
| 143 | `breastRecon.ui.symetrisationsControlaterales` | Symétrisations Controlatérales | Contralateral Symmetrization |
| 144 | `breastRecon.ui.laSymetrieEstUn` | La symétrie est un droit. La symétrisation du sein controlatéral (réduction, mastopexie, augmentation) est remboursée et recommandée si asymétrie post-reconstruction significative. | Symmetry is a right. Symmetrization of the contralateral breast (reduction, mastopexy, augmentation) is reimbursed and recommended if there is significant post-reconstruction asymmetry. |
| 145 | `breastRecon.ui.reductionControlateraleSiSein` | Réduction controlatérale : si sein volumineux ptôsé (oncoplastie Gr II–III) | Contralateral reduction: if the breast is large and ptotic (oncoplastic Gr II–III) |
| 146 | `breastRecon.ui.mastopexieControlateraleCorrectionPtose` | Mastopexie controlatérale : correction ptôse pour symétriser | Contralateral mastopexy: correction of ptosis to restore symmetry |
| 147 | `breastRecon.ui.augmentationControlateraleImplantSi` | Augmentation controlatérale (implant) : si sein controlatéral trop petit vs reconstruction | Contralateral augmentation (implant): if the contralateral breast is too small relative to the reconstruction |
| 148 | `breastRecon.ui.timingImmediat1Temps` | Timing : immédiat (1 temps) ou différé après résultats définitifs de la reconstruction | Timing: immediate (single stage) or delayed after the final reconstruction result |
| 149 | `breastRecon.ui.contreIndicationsALa` | Contre-Indications à la Reconstruction Immédiate | Contraindications to Immediate Reconstruction |
| 150 | `breastRecon.ui.cancerDuSeinInflammatoire` | Cancer du sein inflammatoire (T4d) | Inflammatory breast cancer (T4d) |
| 151 | `breastRecon.ui.mastectomieDePropretePossible` | Mastectomie de propreté possible mais reconstruction différée minimum 2 ans | Toilet mastectomy possible, but reconstruction delayed for at least 2 years |
| 152 | `breastRecon.ui.margesDeResectionPositives` | Marges de résection positives prévisibles | Anticipated positive resection margins |
| 153 | `breastRecon.ui.risqueDeReIntervention` | Risque de ré-intervention — discuter en RCP | Risk of re-operation — discuss at MDT |
| 154 | `breastRecon.ui.comorbiditesCardioVasculairesSeveres` | Comorbidités cardio-vasculaires sévères | Severe cardiovascular comorbidities |
| 155 | `breastRecon.ui.chirurgieLourdeEvaluationCardiologique` | Chirurgie lourde — évaluation cardiologique préopératoire obligatoire | Major surgery — preoperative cardiac evaluation required |
| 156 | `breastRecon.ui.diabeteDesequilibreHba1c8` | Diabète déséquilibré (HbA1c > 8 %) | Uncontrolled diabetes (HbA1c > 8%) |
| 157 | `breastRecon.ui.risqueDeNecroseCutanee` | Risque de nécrose cutanée et infection. Contrôle glycémique avant chirurgie. | Risk of skin necrosis and infection. Glycemic control before surgery. |
| 158 | `breastRecon.ui.sevrage46Semaines` | Sevrage ≥ 4–6 semaines obligatoire. Risque nécrose cutanée, échec prothèse × 3. | Smoking cessation ≥ 4–6 weeks required. Risk of skin necrosis, implant failure × 3. |
| 159 | `breastRecon.ui.obesiteSevereImc35` | Obésité sévère (IMC > 35) | Severe obesity (BMI > 35) |
| 160 | `breastRecon.ui.risqueComplicationChirurgicaleEleve` | Risque complication chirurgicale élevé. Discuter cas par cas en RCP. | High risk of surgical complications. Discuss case by case at MDT. |
| 161 | `breastRecon.ui.prefererExpanderOuLambeau` | Préférer expander ou lambeau autologue (DIEP) si RT post-mastectomie prévue. | Prefer an expander or an autologous flap (DIEP) if post-mastectomy RT is planned. |
| 162 | `breastRecon.ui.facteursPejoratifsAOptimiser` | Facteurs Péjoratifs — À Optimiser Avant Chirurgie | Adverse Factors — Optimize Before Surgery |
| 163 | `breastRecon.ui.k46Semaines` | ≥ 4–6 semaines | ≥ 4–6 weeks |
| 164 | `breastRecon.ui.reduitNecroseInfectionEchec` | Réduit nécrose, infection, échec implant | Reduces necrosis, infection, implant failure |
| 165 | `breastRecon.ui.dt2ControleStrictAvant` | DT2 : contrôle strict avant chirurgie | T2DM: strict control before surgery |
| 166 | `breastRecon.ui.poidsIdeal` | Poids idéal | Ideal weight |
| 167 | `breastRecon.ui.perte510Si` | Perte 5–10 % si obèse améliore résultat | 5–10% weight loss in obese patients improves the outcome |
| 168 | `breastRecon.ui.albuminePreoperatoire` | Albumine préopératoire | Preoperative albumin |
| 169 | `breastRecon.ui.evaluationNutritionnelleNutritionPreoperatoire` | Évaluation nutritionnelle — nutrition préopératoire si dénutrie | Nutritional assessment — preoperative nutrition if malnourished |
| 170 | `breastRecon.ui.arretAnticoagulants` | Arrêt anticoagulants | Stopping anticoagulants |
| 171 | `breastRecon.ui.selonProtocole` | Selon protocole | Per protocol |
| 172 | `breastRecon.ui.relaisHbpmSelonRisque` | Relais HBPM selon risque thromboembolique individuel | LMWH bridging according to individual thromboembolic risk |
| 173 | `breastRecon.ui.laReconstructionMammaireNe` | La reconstruction mammaire ne doit jamais retarder la prise en charge oncologique urgente. En cas de doute : RCP multi-disciplinaire avant décision. | Breast reconstruction must never delay urgent oncologic management. When in doubt: multidisciplinary MDT before deciding. |
| 174 | `breastRecon.ui.esmo2019Asbrs2022` | ESMO 2019 · ASBrS 2022 · Timing · Implant vs lambeau · Oncoplastie · Contraindications | ESMO 2019 · ASBrS 2022 · Timing · Implant vs flap · Oncoplastic surgery · Contraindications |
| 175 | `breastRecon.ui.avantages` | Avantages : | Advantages: |
| 176 | `breastRecon.ui.pointsDAttention` | Points d'attention : | Considerations: |
| 177 | `breastRecon.ui.chimioAdjuvante` | Chimio adjuvante | Adjuvant chemo |
| 178 | `breastRecon.ui.compatibleRi` | Compatible RI | Compatible with IR |
| 179 | `breastRecon.ui.trastuzumabAdjuvant` | Trastuzumab adjuvant | Adjuvant trastuzumab |
| 180 | `breastRecon.ui.reconstructionAutologueLambeaux` | Reconstruction Autologue — Lambeaux | Autologous Reconstruction — Flaps |
| 181 | `breastRecon.ui.lambeauDiepDeepInferior` | Lambeau DIEP (Deep Inferior Epigastric Perforator) | DIEP Flap (Deep Inferior Epigastric Perforator) |
| 182 | `breastRecon.ui.lambeauTramTransverseRectus` | Lambeau TRAM (Transverse Rectus Abdominis Myocutaneous) | TRAM Flap (Transverse Rectus Abdominis Myocutaneous) |
| 183 | `breastRecon.ui.lambeauGrandDorsalLd` | Lambeau Grand Dorsal (LD) | Latissimus Dorsi Flap (LD) |
| 184 | `breastRecon.ui.lambeauPapProfundaArtery` | Lambeau PAP (Profunda Artery Perforator) | PAP Flap (Profunda Artery Perforator) |
| 185 | `breastRecon.ui.indications` | Indications : | Indications: |
| 186 | `breastRecon.ui.classificationOncoplastieGrades` | Classification Oncoplastie — Grades | Oncoplastic Classification — Grades |
| 187 | `breastRecon.ui.gradeIiRedistributionGlandulaire` | Grade II — Redistribution Glandulaire Majeure | Grade II — Major Glandular Redistribution |
| 188 | `breastRecon.ui.ciAbsolue` | CI absolue | Absolute contraindication |
| 189 | `breastRecon.ui.ciRelative` | CI relative | Relative contraindication |
| 190 | `breastRecon.ui.tabagismeActif` | Tabagisme actif | Active smoking |
| 191 | `breastRecon.ui.pmrtCertaineImplantSeul` | PMRT certaine (implant seul) | Certain PMRT (implant alone) |
| 192 | `breastRecon.ui.sevrageTabac` | Sevrage tabac | Smoking cessation |
| 193 | `breastRecon.ui.hba1cCible` | HbA1c cible | Target HbA1c |
| 194 | `breastRecon.ui.k75` | < 7,5 % | < 7.5% |
| 195 | `breastRecon.ui.imc30` | IMC < 30 | BMI < 30 |
| 196 | `breastRecon.ui.refAsbrs2022Consensus` | Ref : ASBrS 2022 Consensus · Institut Curie Recommendations · ANSM 2019 · Kronowitz SJ, Ann Surg Oncol 2017 · NCCN Breast Surgery v2.2024 | Ref: ASBrS 2022 Consensus · Institut Curie Recommendations · ANSM 2019 · Kronowitz SJ, Ann Surg Oncol 2017 · NCCN Breast Surgery v2.2024 |

## `app/cardiotoxicity.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 197 | `cardiotox.ui.cardiotoxiciteOncologique` | Cardiotoxicité Oncologique | Oncologic Cardiotoxicity |
| 198 | `cardiotox.ui.hfaIcos2020Esc` | HFA-ICOS 2020 · ESC 2022 · ESMO 2020 · Surveillance LVEF et QTc selon le traitement | HFA-ICOS 2020 · ESC 2022 · ESMO 2020 · LVEF and QTc monitoring by treatment |
| 199 | `cardiotox.ui.evaluerLaFevgBasale` | Évaluer la FEVG basale avant tout traitement cardiotoxique. Échocardiographie de référence obligatoire avant anthracyclines, trastuzumab, T-DXd ou pertuzumab. | Assess baseline LVEF before any cardiotoxic treatment. A baseline echocardiogram is required before anthracyclines, trastuzumab, T-DXd, or pertuzumab. |
| 200 | `cardiotox.ui.seuilsLvefDecisionsTherapeutiques` | Seuils LVEF — Décisions Thérapeutiques | LVEF Thresholds — Treatment Decisions |
| 201 | `cardiotox.ui.lvefNormale` | LVEF normale | Normal LVEF |
| 202 | `cardiotox.ui.seuilDeDemarrageDu` | Seuil de démarrage du traitement | Threshold for starting treatment |
| 203 | `cardiotox.ui.memeSiLvefReste` | Même si LVEF reste > 50 % → surveillance rapprochée | Even if LVEF remains > 50% → close monitoring |
| 204 | `cardiotox.ui.arretTemporaire` | Arrêt temporaire | Temporary interruption |
| 205 | `cardiotox.ui.arreterLeTraitementReevaluer` | Arrêter le traitement · réévaluer à 4–6 semaines | Interrupt treatment · reassess at 4–6 weeks |
| 206 | `cardiotox.ui.arretDefinitif` | Arrêt définitif | Permanent discontinuation |
| 207 | `cardiotox.ui.arretDefinitifTrastuzumabPertuzumab` | Arrêt définitif trastuzumab/pertuzumab | Permanent discontinuation of trastuzumab/pertuzumab |
| 208 | `cardiotox.ui.intervallesDEchocardiographie` | Intervalles d'Échocardiographie | Echocardiogram Intervals |
| 209 | `cardiotox.ui.schemaDeSurveillance` | Schéma de surveillance | Monitoring schedule |
| 210 | `cardiotox.ui.basaleApresFinDe` | Basale · Après fin de traitement · Puis annuelle × 5 ans | Baseline · After end of treatment · Then annually × 5 years |
| 211 | `cardiotox.ui.basaleQ3MoisPendant` | Basale · q3 mois pendant traitement · 6 mois après fin | Baseline · every 3 months during treatment · 6 months after completion |
| 212 | `cardiotox.ui.basaleQ3MoisFin` | Basale · q3 mois · Fin de traitement · +6 mois | Baseline · every 3 months · End of treatment · +6 months |
| 213 | `cardiotox.ui.basaleTousLes2` | Basale · Tous les 2 cycles si LVEF < 60 % baseline · q4 cycles sinon | Baseline · Every 2 cycles if baseline LVEF < 60% · every 4 cycles otherwise |
| 214 | `cardiotox.ui.basaleApresAnthracyQ3` | Basale · Après anthracy. · q3 mois trastuzumab · 1 an post-fin | Baseline · After anthracyclines · every 3 months on trastuzumab · 1 year after completion |
| 215 | `cardiotox.ui.pasDeSurveillanceLvef` | Pas de surveillance LVEF systématique (cardiotox. < 1 %) | No routine LVEF monitoring (cardiotoxicity < 1%) |
| 216 | `cardiotox.ui.capecitabine` | Capécitabine | Capecitabine |
| 217 | `cardiotox.ui.surveillanceSiCardiopathiePreexistante` | Surveillance si cardiopathie préexistante (vasospasme) | Monitoring if pre-existing heart disease (vasospasm) |
| 218 | `cardiotox.ui.conduiteATenirSelon` | Conduite à Tenir selon la Baisse de LVEF | Management by LVEF Decline |
| 219 | `cardiotox.ui.lvef4049Chute` | LVEF 40–49 % (chute ≥ 10 pts vs baseline) : arrêt temporaire + traitement cardiologique (BB, IEC) + rééval. à 4–6 semaines. Reprendre si retour ≥ 50 % et asymptomatique. | LVEF 40–49% (drop ≥ 10 points from baseline): temporary interruption + cardiac treatment (beta-blocker, ACE inhibitor) + reassessment at 4–6 weeks. Resume if LVEF returns to ≥ 50% and asymptomatic. |
| 220 | `cardiotox.ui.lvef40ArretDefinitif` | LVEF < 40 % : arrêt définitif trastuzumab/pertuzumab envisagé (ESC 2022). Maintenir T-DXd uniquement si bénéfice > risque — décision en RCP cardio-oncologique. | LVEF < 40%: consider permanent discontinuation of trastuzumab/pertuzumab (ESC 2022). Continue T-DXd only if benefit > risk — decision at a cardio-oncology MDT. |
| 221 | `cardiotox.ui.iecEnalaprilOuAra2` | IEC (énalapril) ou ARA2 : initier dès LVEF < 50 % | ACE inhibitor (enalapril) or ARB: start as soon as LVEF < 50% |
| 222 | `cardiotox.ui.betabloquantsCarvedilolProtecteursA` | Bêtabloquants (carvédilol) : protecteurs, à associer si LVEF < 45 % | Beta-blockers (carvedilol): protective, add if LVEF < 45% |
| 223 | `cardiotox.ui.avisCardiologiqueSystematiqueSi` | Avis cardiologique systématique si LVEF < 50 % | Routine cardiology consultation if LVEF < 50% |
| 224 | `cardiotox.ui.nbLaCardiotoxiciteAu` | NB : la cardiotoxicité au trastuzumab est généralement RÉVERSIBLE (≠ anthracyclines) | NB: trastuzumab cardiotoxicity is usually REVERSIBLE, unlike anthracyclines |
| 225 | `cardiotox.ui.cardiotoxiciteCumuleeAnthracyclines` | Cardiotoxicité Cumulée — Anthracyclines | Cumulative Cardiotoxicity — Anthracyclines |
| 226 | `cardiotox.ui.risqueCardiaqueCumulatif` | Risque cardiaque cumulatif | Cumulative cardiac risk |
| 227 | `cardiotox.ui.epirubicine` | Épirubicine | Epirubicin |
| 228 | `cardiotox.ui.risqueA360Mg` | Risque à 360 mg/m² | Risk at 360 mg/m² |
| 229 | `cardiotox.ui.doxoAugmenteAvecDose` | Doxo · augmente avec dose, âge, RT médiastin | Doxorubicin · increases with dose, age, mediastinal RT |
| 230 | `cardiotox.ui.risqueA550Mg` | Risque à 550 mg/m² | Risk at 550 mg/m² |
| 231 | `cardiotox.ui.risqueCardiotoxSevereCumulatif` | Risque cardiotox. sévère cumulatif | Cumulative risk of severe cardiotoxicity |
| 232 | `cardiotox.ui.facteursDeRisqueAdditionnels` | Facteurs de risque additionnels : HTA, DT2, obésité, tabagisme, irradiation médiastinale préalable, âge > 65 ans, ATCD cardiaques. | Additional risk factors: hypertension, T2DM, obesity, smoking, prior mediastinal irradiation, age > 65 years, cardiac history. |
| 233 | `cardiotox.ui.mesurerLEcgBasal` | Mesurer l'ECG basal avant ribociclib et tucatinib. Utiliser la formule de Fridericia (QTcF = QT / ∛RR). Seuil d'arrêt : QTcF > 500 ms ou allongement > 60 ms vs baseline. | Obtain a baseline ECG before ribociclib and tucatinib. Use the Fridericia formula (QTcF = QT / ∛RR). Discontinuation threshold: QTcF > 500 ms or prolongation > 60 ms from baseline. |
| 234 | `cardiotox.ui.rrEnSecondesRr` | RR en secondes (RR = 60 / FC) · QT en ms · Résultat en ms | RR in seconds (RR = 60 / HR) · QT in ms · Result in ms |
| 235 | `cardiotox.ui.normaleQtcf450Ms` | Normale : QTcF ≤ 450 ms (homme) / ≤ 470 ms (femme) | Normal: QTcF ≤ 450 ms (men) / ≤ 470 ms (women) |
| 236 | `cardiotox.ui.ribociclibKisqaliSchemaDe` | Ribociclib (Kisqali) — Schéma de Surveillance QTc | Ribociclib (Kisqali) — QTc Monitoring Schedule |
| 237 | `cardiotox.ui.avantPremiereDoseDoit` | Avant première dose · doit être ≤ 450 ms | Before the first dose · must be ≤ 450 ms |
| 238 | `cardiotox.ui.apres14JoursDe` | Après 14 jours de traitement | After 14 days of treatment |
| 239 | `cardiotox.ui.debutCycle2` | Début cycle 2 | Start of cycle 2 |
| 240 | `cardiotox.ui.avantDoseDuCycle` | Avant dose du cycle 2 | Before the cycle 2 dose |
| 241 | `cardiotox.ui.siQtcfStable` | Si QTcF stable | If QTcF stable |
| 242 | `cardiotox.ui.siQtcf481500` | Si QTcF 481–500 ms | If QTcF 481–500 ms |
| 243 | `cardiotox.ui.reduireDoseD1` | Réduire dose d'1 palier si réintroduction · ECG répété | Reduce dose by 1 level on rechallenge · Repeat ECG |
| 244 | `cardiotox.ui.siQtcf500Ms` | Si QTcF > 500 ms | If QTcF > 500 ms |
| 245 | `cardiotox.ui.ouAllongement60Ms` | Ou allongement > 60 ms vs baseline | Or prolongation > 60 ms from baseline |
| 246 | `cardiotox.ui.eviterMedicamentsAllongeantLe` | Éviter médicaments allongeant le QT (azithromycine, halopéridol, méthadone, antimycotiques azolés, antiémétiques : ondansétron > 32 mg IV). | Avoid QT-prolonging drugs (azithromycin, haloperidol, methadone, azole antifungals, antiemetics: ondansetron > 32 mg IV). |
| 247 | `cardiotox.ui.recommande` | Recommandé | Recommended |
| 248 | `cardiotox.ui.surtoutSiFacteursDe` | Surtout si facteurs de risque QTc | Especially if QTc risk factors |
| 249 | `cardiotox.ui.faibleRisque` | Faible risque | Low risk |
| 250 | `cardiotox.ui.k1EnMonotherapieAttention` | < 1 % en monothérapie · attention si association cape | < 1% as monotherapy · caution when combined with capecitabine |
| 251 | `cardiotox.ui.evaluationCardiologiqueAvantReintroduction` | Évaluation cardiologique avant réintroduction | Cardiology evaluation before rechallenge |
| 252 | `cardiotox.ui.capecitabineSeulePeutAllonger` | Capécitabine seule peut allonger légèrement le QTc. Surveiller ECG si association tucatinib + capécitabine chez patiente à risque. | Capecitabine alone may slightly prolong QTc. Monitor ECG with tucatinib + capecitabine in at-risk patients. |
| 253 | `cardiotox.ui.medicamentsAEviterInteractions` | Médicaments à Éviter / Interactions QTc | Drugs to Avoid / QTc Interactions |
| 254 | `cardiotox.ui.azithromycineClarithromycineFluoroquinolonesCiproflox` | Azithromycine, clarithromycine, fluoroquinolones (ciproflox, lévoflox) | Azithromycin, clarithromycin, fluoroquinolones (ciprofloxacin, levofloxacin) |
| 255 | `cardiotox.ui.antiemetiques` | Antiémétiques | Antiemetics |
| 256 | `cardiotox.ui.ondansetron16MgIv` | Ondansétron > 16 mg IV, dropéridol, halopéridol | Ondansetron > 16 mg IV, droperidol, haloperidol |
| 257 | `cardiotox.ui.antidepresseurs` | Antidépresseurs | Antidepressants |
| 258 | `cardiotox.ui.risperidoneOlanzapineSurveillerEcg` | Rispéridone, olanzapine — surveiller ECG | Risperidone, olanzapine — monitor ECG |
| 259 | `cardiotox.ui.stratificationDuRisqueCardiaque` | Stratification du risque cardiaque AVANT traitement (HFA-ICOS 2020). Évaluation systématique recommandée pour tout traitement potentiellement cardiotoxique. | Cardiac risk stratification BEFORE treatment (HFA-ICOS 2020). Routine assessment recommended for any potentially cardiotoxic treatment. |
| 260 | `cardiotox.ui.facteursDeRisqueBaseline` | Facteurs de Risque Baseline — HFA-ICOS | Baseline Risk Factors — HFA-ICOS |
| 261 | `cardiotox.ui.categorie` | Catégorie | Category |
| 262 | `cardiotox.ui.insuffisanceCardiaqueLvef50` | Insuffisance cardiaque, LVEF < 50 %, cardiomyopathie, coronaropathie active, arythmie, valvulopathie sévère | Heart failure, LVEF < 50%, cardiomyopathy, active coronary artery disease, arrhythmia, severe valvular disease |
| 263 | `cardiotox.ui.htaNonControleeMtev` | HTA non contrôlée, MTEV, AVC/AIT < 12 mois, AOMI | Uncontrolled hypertension, VTE, stroke/TIA < 12 months, PAD |
| 264 | `cardiotox.ui.metaboliques` | Métaboliques | Metabolic |
| 265 | `cardiotox.ui.diabeteType2Dyslipidemie` | Diabète type 2, dyslipidémie, obésité (IMC > 30), IRC (DFG < 60) | Type 2 diabetes, dyslipidemia, obesity (BMI > 30), CKD (GFR < 60) |
| 266 | `cardiotox.ui.tabagismeActifSedentariteAlcool` | Tabagisme actif, sédentarité, alcool > 14U/sem | Active smoking, sedentary lifestyle, alcohol > 14 units/week |
| 267 | `cardiotox.ui.traitement` | Traitement | Treatment |
| 268 | `cardiotox.ui.atcdAnthracyclinesRtMediastin` | ATCD anthracyclines, RT médiastin/thoracique gauche, greffe CSH | Prior anthracyclines, mediastinal/left chest RT, HSCT |
| 269 | `cardiotox.ui.demographiques` | Démographiques | Demographic |
| 270 | `cardiotox.ui.age65AnsSexe` | Âge ≥ 65 ans, sexe masculin (cancer du sein chez l'homme : plus rare mais plus grave) | Age ≥ 65 years, male sex (male breast cancer: rarer but more severe) |
| 271 | `cardiotox.ui.scoreDeRisqueHfa` | Score de Risque HFA-ICOS | HFA-ICOS Risk Score |
| 272 | `cardiotox.ui.tresBas` | Très bas | Very low |
| 273 | `cardiotox.ui.k0FacteurDeRisque` | 0 facteur de risque · Pas d'ATCD cardiaque · Traitement de faible cardiotox. | 0 risk factors · No cardiac history · Low-cardiotoxicity treatment |
| 274 | `cardiotox.ui.echocardiographieBasaleRecommandeeSurveillance` | Échocardiographie basale recommandée. Surveillance standard. | Baseline echocardiogram recommended. Standard monitoring. |
| 275 | `cardiotox.ui.k12FacteursDe` | 1–2 facteurs de risque mineurs · Pas d'ATCD cardiaque | 1–2 minor risk factors · No cardiac history |
| 276 | `cardiotox.ui.echocardiographieBasaleObligatoireSurveillance` | Échocardiographie basale obligatoire. Surveillance renforcée. | Baseline echocardiogram required. Enhanced monitoring. |
| 277 | `cardiotox.ui.modere` | Modéré | Moderate |
| 278 | `cardiotox.ui.k3FacteursMineursOu` | ≥ 3 facteurs mineurs OU 1 facteur majeur · Ou ATCD cardiaque stable | ≥ 3 minor factors OR 1 major factor · Or stable cardiac history |
| 279 | `cardiotox.ui.avisCardiologiqueAvantTraitement` | Avis cardiologique avant traitement. Optimisation CV. Surveillance rapprochée. | Cardiology consultation before treatment. Cardiovascular optimization. Close monitoring. |
| 280 | `cardiotox.ui.eleve` | Élevé | High |
| 281 | `cardiotox.ui.k2FacteursMajeursAtcd` | ≥ 2 facteurs majeurs · ATCD ICC · LVEF < 50 % · Cardiotox. préalable | ≥ 2 major factors · History of CHF · LVEF < 50% · Prior cardiotoxicity |
| 282 | `cardiotox.ui.avisCardioOncologiqueObligatoire` | Avis cardio-oncologique OBLIGATOIRE. RCP. Bénéfice/risque individuel. Traitement cardioprotecteur. | Cardio-oncology consultation REQUIRED. MDT. Individual benefit/risk. Cardioprotective treatment. |
| 283 | `cardiotox.ui.cardioprotectionMesuresPreventives` | Cardioprotection — Mesures Préventives | Cardioprotection — Preventive Measures |
| 284 | `cardiotox.ui.iecEnalapril25` | IEC (énalapril 2,5 → 10 mg/j) : indiqué si dose anthracy. élevée ou risque modéré-élevé | ACE inhibitor (enalapril 2.5 → 10 mg/day): indicated if high anthracycline dose or moderate-to-high risk |
| 285 | `cardiotox.ui.betabloquantCarvedilol3125` | Bêtabloquant (carvédilol 3,125 → 12,5 mg × 2/j) : si LVEF borderline ou cardiopathie préexistante | Beta-blocker (carvedilol 3.125 → 12.5 mg BID): if borderline LVEF or pre-existing heart disease |
| 286 | `cardiotox.ui.statinesEffetCardioprotecteurDocumente` | Statines : effet cardioprotecteur documenté (études PREVENT, OVERCOME) | Statins: documented cardioprotective effect (PREVENT, OVERCOME studies) |
| 287 | `cardiotox.ui.dexrazoxaneReducteurDeCardiotoxicite` | Dexrazoxane : réducteur de cardiotoxicité anthracyclines en rechute (usage limité) | Dexrazoxane: reduces anthracycline cardiotoxicity in the relapsed setting (limited use) |
| 288 | `cardiotox.ui.controleStrictHtaDt2` | Contrôle strict HTA, DT2, dyslipidémie avant démarrage | Strict control of hypertension, T2DM, and dyslipidemia before starting |
| 289 | `cardiotox.ui.k55` | ≥ 55 % | ≥ 55% |
| 290 | `cardiotox.ui.baisseSignificative` | Baisse significative | Significant decline |
| 291 | `cardiotox.ui.k10Pts` | ≥ 10 pts | ≥ 10 points |
| 292 | `cardiotox.ui.k50` | < 50 % | < 50% |
| 293 | `cardiotox.ui.k40` | < 40 % | < 40% |
| 294 | `cardiotox.ui.anthracyTras` | Anthracy. + Tras. | Anthracyclines + Tras. |
| 295 | `cardiotox.ui.cdk46Inhibiteurs` | CDK4/6 inhibiteurs | CDK4/6 inhibitors |
| 296 | `cardiotox.ui.doxorubicine` | Doxorubicine | Doxorubicin |
| 297 | `cardiotox.ui.doseCumulativeMaximale` | Dose cumulative maximale | Maximum cumulative dose |
| 298 | `cardiotox.ui.k7` | ~ 7 % | ~7% |
| 299 | `cardiotox.ui.k26` | ~ 26 % | ~26% |
| 300 | `cardiotox.ui.formuleDeFridericia` | Formule de Fridericia | Fridericia Formula |
| 301 | `cardiotox.ui.ecgBasal` | ECG Basal | Baseline ECG |
| 302 | `cardiotox.ui.obligatoire` | Obligatoire | Required |
| 303 | `cardiotox.ui.cycle1J15` | Cycle 1 J15 | Cycle 1 D15 |
| 304 | `cardiotox.ui.puisChaque2Cycles` | Puis chaque 2 cycles | Then every 2 cycles |
| 305 | `cardiotox.ui.tucatinibTukysaSurveillanceQtc` | Tucatinib (Tukysa) — Surveillance QTc | Tucatinib (Tukysa) — QTc Monitoring |
| 306 | `cardiotox.ui.allongementQtc` | Allongement QTc | QTc prolongation |
| 307 | `cardiotox.ui.suspension` | Suspension | Hold |
| 308 | `cardiotox.ui.antibiotiques` | Antibiotiques | Antibiotics |
| 309 | `cardiotox.ui.antifongiques` | Antifongiques | Antifungals |
| 310 | `cardiotox.ui.fluconazoleItraconazoleVoriconazoleInh` | Fluconazole, itraconazole, voriconazole (+ inh. CYP3A4) | Fluconazole, itraconazole, voriconazole (+ CYP3A4 inhibition) |
| 311 | `cardiotox.ui.antipsychotiques` | Antipsychotiques | Antipsychotics |
| 312 | `cardiotox.ui.antiarythmiques` | Antiarythmiques | Antiarrhythmics |
| 313 | `cardiotox.ui.amiodaroneSotalolQuinidineCi` | Amiodarone, sotalol, quinidine — CI relative | Amiodarone, sotalol, quinidine — relative contraindication |
| 314 | `cardiotox.ui.facteurs` | Facteurs | Factors |
| 315 | `cardiotox.ui.cardiaques` | Cardiaques | Cardiac |
| 316 | `cardiotox.ui.vasculaires` | Vasculaires | Vascular |
| 317 | `cardiotox.ui.comportementaux` | Comportementaux | Behavioral |
| 318 | `cardiotox.ui.bas` | Bas | Low |
| 319 | `cardiotox.ui.refLyonArEt` | Ref : Lyon AR, et al. ESC 2022 Cardio-Oncology Guidelines · Lancellotti P, et al. HFA-ICOS 2020 · Zamorano JL, et al. ESC Position Paper 2016 | Ref: Lyon AR, et al. ESC 2022 Cardio-Oncology Guidelines · Lancellotti P, et al. HFA-ICOS 2020 · Zamorano JL, et al. ESC Position Paper 2016 |

## `app/cdk46-metastatic-calculator.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 320 | `cdk46Met.firstlinedrugs.letrozoleOuAnastrozole1` | Létrozole ou Anastrozole 1 mg/j | Letrozole or Anastrozole 1 mg/day |
| 321 | `cdk46Met.firstlinedrugs.letrozole25Mg` | Létrozole 2,5 mg/j + OFS (Goséréline 3,6 mg SC/28j) | Letrozole 2.5 mg/day + OFS (Goserelin 3.6 mg SC q28d) |
| 322 | `cdk46Met.firstlinedrugs.cycle28Jours3` | Cycle 28 jours (3 sem ON / 1 sem OFF) | 28-day cycle (3 weeks on / 1 week off) |
| 323 | `cdk46Met.firstlinedrugs.pfsHr056` | PFS HR 0,56 (25,3 vs 16,0 mois) | PFS HR 0.56 (25.3 vs 16.0 months) |
| 324 | `cdk46Met.firstlinedrugs.pfsHr055` | PFS HR 0,55 (23,8 vs 13,0 mois) | PFS HR 0.55 (23.8 vs 13.0 months) |
| 325 | `cdk46Met.firstlinedrugs.osHr076` | OS HR 0,76 (p = 0,008) — 63,9 vs 51,4 mois | OS HR 0.76 (p = 0.008) — 63.9 vs 51.4 months |
| 326 | `cdk46Met.firstlinedrugs.neutropenieGr3459` | Neutropénie gr3-4 (59 %), prolongation QTc | Grade 3–4 neutropenia (59%), QTc prolongation |
| 327 | `cdk46Met.firstlinedrugs.ecgQtcAvantInitiation` | ECG (QTc) avant initiation et J14 C1 · puis J1 chaque cycle | ECG (QTc) before initiation and at C1 D14 · then D1 of each cycle |
| 328 | `cdk46Met.firstlinedrugs.qtc480MsSuspendre` | QTc > 480 ms : suspendre · > 500 ms : arrêt définitif | QTc > 480 ms: hold · > 500 ms: permanent discontinuation |
| 329 | `cdk46Met.firstlinedrugs.eviterInhibiteursCyp3a4Forts` | Éviter inhibiteurs CYP3A4 forts (clarithromycine, kétoconazole) | Avoid strong CYP3A4 inhibitors (clarithromycin, ketoconazole) |
| 330 | `cdk46Met.firstlinedrugs.letrozole25Mg2` | Létrozole 2,5 mg/j + OFS (Goséréline) | Letrozole 2.5 mg/day + OFS (Goserelin) |
| 331 | `cdk46Met.firstlinedrugs.continuSansSemaineD` | Continu (sans semaine d'arrêt) | Continuous (no break week) |
| 332 | `cdk46Met.firstlinedrugs.pfsHr054` | PFS HR 0,54 (28,2 vs 14,8 mois) | PFS HR 0.54 (28.2 vs 14.8 months) |
| 333 | `cdk46Met.firstlinedrugs.diarrheeGr3913` | Diarrhée gr3 (9–13 %), neutropénie modérée | Grade 3 diarrhea (9–13%), moderate neutropenia |
| 334 | `cdk46Met.firstlinedrugs.loperamidePreventifDes1ere` | Lopéramide préventif dès 1ère selle molle | Prophylactic loperamide at the first loose stool |
| 335 | `cdk46Met.firstlinedrugs.doseHoldSiDiarrhee` | Dose hold si diarrhée persistante gr ≥ 2 malgré lopéramide | Hold dose if persistent grade ≥ 2 diarrhea despite loperamide |
| 336 | `cdk46Met.firstlinedrugs.asatAlatHepatotoxiciteGrade` | ASAT/ALAT · hépatotoxicité grade 3 : arrêt temporaire | AST/ALT · grade 3 hepatotoxicity: temporary interruption |
| 337 | `cdk46Met.firstlinedrugs.pfsHr058` | PFS HR 0,58 (27,6 vs 14,5 mois) | PFS HR 0.58 (27.6 vs 14.5 months) |
| 338 | `cdk46Met.firstlinedrugs.osNonSignificatifDonnees` | OS non significatif (données matures) | OS not significant (mature data) |
| 339 | `cdk46Met.firstlinedrugs.neutropenieGr3466` | Neutropénie gr3-4 (66 %), fatigue | Grade 3–4 neutropenia (66%), fatigue |
| 340 | `cdk46Met.firstlinedrugs.doseHoldSiPlaquettes` | Dose hold si Plaquettes < 50 000/μL ou PNN < 1 000/μL gr4 | Hold dose if platelets < 50,000/μL or ANC < 1,000/μL grade 4 |
| 341 | `cdk46Met.firstlinedrugs.pasDeBeneficeOs` | Pas de bénéfice OS démontré — à noter si choix entre ribociclib/abemaciclib disponibles | No OS benefit demonstrated — note this if ribociclib/abemaciclib are available alternatives |
| 342 | `cdk46Met.secondlinedrugs.cycle28Jours` | Cycle 28 jours | 28-day cycle |
| 343 | `cdk46Met.secondlinedrugs.pfsHr059` | PFS HR 0,59 (20,5 vs 12,8 mois) — 1ère et 2ème ligne | PFS HR 0.59 (20.5 vs 12.8 months) — first and second line |
| 344 | `cdk46Met.secondlinedrugs.osHr072` | OS HR 0,72 (p = 0,002) — 53,7 vs 41,5 mois | OS HR 0.72 (p = 0.002) — 53.7 vs 41.5 months |
| 345 | `cdk46Met.secondlinedrugs.neutropenieGr3457` | Neutropénie gr3-4 (57 %), QTc | Grade 3–4 neutropenia (57%), QTc |
| 346 | `cdk46Met.secondlinedrugs.ecgQtcAvantInitiation` | ECG (QTc) avant initiation et J14 C1 · puis J1 chaque cycle | ECG (QTc) before initiation and at C1 D14 · then D1 of each cycle |
| 347 | `cdk46Met.secondlinedrugs.qtc480MsPause` | QTc > 480 ms : pause · > 500 ms : arrêt | QTc > 480 ms: hold · > 500 ms: discontinue |
| 348 | `cdk46Met.secondlinedrugs.pfsHr055` | PFS HR 0,55 (16,4 vs 9,3 mois) | PFS HR 0.55 (16.4 vs 9.3 months) |
| 349 | `cdk46Met.secondlinedrugs.osHr076` | OS HR 0,76 (p = 0,01) — 46,7 vs 37,3 mois | OS HR 0.76 (p = 0.01) — 46.7 vs 37.3 months |
| 350 | `cdk46Met.secondlinedrugs.diarrheeGr313Neutropenie` | Diarrhée gr3 (13 %), neutropénie modérée | Grade 3 diarrhea (13%), moderate neutropenia |
| 351 | `cdk46Met.secondlinedrugs.loperamidePreventifDes1ere` | Lopéramide préventif dès 1ère selle molle | Prophylactic loperamide at the first loose stool |
| 352 | `cdk46Met.secondlinedrugs.reduireDoseSiDiarrhee` | Réduire dose si diarrhée gr ≥ 2 persistante | Reduce dose if persistent grade ≥ 2 diarrhea |
| 353 | `cdk46Met.secondlinedrugs.asatAlatAvantInitiation` | ASAT/ALAT avant initiation et chaque cycle | AST/ALT before initiation and each cycle |
| 354 | `cdk46Met.secondlinedrugs.pfsHr053` | PFS HR 0,53 (9,5 vs 4,6 mois) | PFS HR 0.53 (9.5 vs 4.6 months) |
| 355 | `cdk46Met.secondlinedrugs.neutropenieGr3466` | Neutropénie gr3-4 (66 %), fatigue | Grade 3–4 neutropenia (66%), fatigue |
| 356 | `cdk46Met.secondlinedrugs.doseHoldSiPnn` | Dose hold si PNN < 1 000/μL grade 4 | Hold dose if ANC < 1,000/μL grade 4 |
| 357 | `cdk46Met.result.nonEligibleRecepteursHormonaux` | Non éligible — Récepteurs hormonaux négatifs | Not Eligible — Hormone Receptor-Negative |
| 358 | `cdk46Met.result.lesCdk46Inhibiteurs` | Les CDK4/6 inhibiteurs ne sont indiqués qu'en association avec l'hormonothérapie (RH+) | CDK4/6 inhibitors are indicated only in combination with endocrine therapy (HR+) |
| 359 | `cdk46Met.result.tripleNegatifChimiotherapiePembrolizumab` | Triple Négatif → Chimiothérapie ± Pembrolizumab (KEYNOTE-522/355) | Triple-negative → Chemotherapy ± Pembrolizumab (KEYNOTE-522/355) |
| 360 | `cdk46Met.result.tn2emeLigneSacituzumab` | TN 2ème ligne → Sacituzumab govitecan (ASCENT) | Second-line TNBC → Sacituzumab govitecan (ASCENT) |
| 361 | `cdk46Met.result.cdk46iIndiquesUniquement` | CDK4/6i indiqués uniquement en RH+/HER2- | CDK4/6i indicated only in HR+/HER2− |
| 362 | `cdk46Met.result.indicationSpecifiqueHer2` | Indication spécifique HER2+ | HER2+ — Specific Indication |
| 363 | `cdk46Met.result.enHer2LesCdk4` | En HER2+, les CDK4/6i ne sont pas l'approche standard de première intention | In HER2+ disease, CDK4/6i are not the standard first-line approach |
| 364 | `cdk46Met.result.k1ereLigneHer2Pertuzumab` | 1ère ligne HER2+ : Pertuzumab + Trastuzumab + Taxane (CLEOPATRA) | First-line HER2+: Pertuzumab + Trastuzumab + Taxane (CLEOPATRA) |
| 365 | `cdk46Met.result.k2emeLigneHer2T` | 2ème ligne HER2+ : T-DM1 (EMILIA) ou Tucatinib + Trastuzumab + Capécitabine (HER2CLIMB) | Second-line HER2+: T-DM1 (EMILIA) or Tucatinib + Trastuzumab + Capecitabine (HER2CLIMB) |
| 366 | `cdk46Met.result.k3emeLigneHer2Trastuzumab` | 3ème ligne+ HER2+ : Trastuzumab Deruxtecan (DESTINY-Breast03) | Third-line+ HER2+: Trastuzumab Deruxtecan (DESTINY-Breast03) |
| 367 | `cdk46Met.result.her2RhAbemaciclibFulvestrant` | HER2+ RH+ : Abemaciclib + fulvestrant possible en monTrAL mais hors schéma standard | HER2+ HR+: Abemaciclib + fulvestrant possible in monTrAL, but outside the standard regimen |
| 368 | `cdk46Met.result.elacestrantEmeraldDegradeurEr` | Elacestrant (EMERALD) : dégradeur ER oral · OS HR 0,75 dans ESR1-muté · 345 mg/j en continu | Elacestrant (EMERALD): oral ER degrader · OS HR 0.75 in ESR1-mutated · 345 mg/day continuously |
| 369 | `cdk46Met.result.capivasertibFulvestrantCapitello291` | Capivasertib + Fulvestrant (CAPItello-291) : si AKT1 muté ou PTEN perdu · PFS HR 0,50 | Capivasertib + Fulvestrant (CAPItello-291): if AKT1-mutated or PTEN loss · PFS HR 0.50 |
| 370 | `cdk46Met.result.fulvestrantSeulOuExemestane` | Fulvestrant seul ou Exemestane ± Everolimus (BOLERO-2) | Fulvestrant alone or Exemestane ± Everolimus (BOLERO-2) |
| 371 | `cdk46Met.result.capivasertibFulvestrantSiAkt1` | Capivasertib + Fulvestrant si AKT1 muté ou PTEN perdu (CAPItello-291) | Capivasertib + Fulvestrant if AKT1-mutated or PTEN loss (CAPItello-291) |
| 372 | `cdk46Met.result.effectuerSequencageEsr1Ctdna` | Effectuer séquençage ESR1 (ctDNA plasmatique — ddPCR ou NGS) | Perform ESR1 sequencing (plasma ctDNA — ddPCR or NGS) |
| 373 | `cdk46Met.result.siEsr1MuteElacestrant` | Si ESR1 muté → Elacestrant (EMERALD) ou Capivasertib + Fulvestrant | If ESR1-mutated → Elacestrant (EMERALD) or Capivasertib + Fulvestrant |
| 374 | `cdk46Met.result.siEsr1NonMute` | Si ESR1 non muté → Everolimus + Exemestane ou Capivasertib | If ESR1 wild type → Everolimus + Exemestane or Capivasertib |
| 375 | `cdk46Met.result.alpelisib300MgJ` | Alpelisib 300 mg/j + Fulvestrant (SOLAR-1) : PIK3CA muté · PFS HR 0,65 · contrôle glycémie obligatoire | Alpelisib 300 mg/day + Fulvestrant (SOLAR-1): PIK3CA-mutated · PFS HR 0.65 · blood glucose monitoring required |
| 376 | `cdk46Met.result.testerPik3caTissuOu` | Tester PIK3CA (tissu ou ctDNA) — détermine éligibilité alpelisib | Test PIK3CA (tissue or ctDNA) — determines alpelisib eligibility |
| 377 | `cdk46Met.result.chimiotherapieSiProgressionRapide` | Chimiothérapie : si progression rapide ou crise viscérale — Capécitabine, Vinorelbine, Eribuline | Chemotherapy: if rapid progression or visceral crisis — Capecitabine, Vinorelbine, Eribulin |
| 378 | `cdk46Met.result.gbrcaNonTesteTester` | gBRCA+ non testé → tester — éligible Olaparib/Talazoparib en métastatique | gBRCA+ not tested → test — eligible for Olaparib/Talazoparib in the metastatic setting |
| 379 | `cdk46Met.result.progressionSousCdk46` | Progression sous CDK4/6 inhibiteur | Progression on a CDK4/6 Inhibitor |
| 380 | `cdk46Met.result.strategiesApresCdk46i` | Stratégies après CDK4/6i — selon biologie moléculaire | Strategies after CDK4/6i — by molecular profile |
| 381 | `cdk46Met.result.mutationEsr1ConfirmeeElacestrant` | Mutation ESR1 confirmée — Elacestrant en priorité si disponible | ESR1 mutation confirmed — Elacestrant first if available |
| 382 | `cdk46Met.result.esr1NonMuteVoie` | ESR1 non muté — voie PIK3CA/AKT à explorer | ESR1 wild type — explore the PIK3CA/AKT pathway |
| 383 | `cdk46Met.result.profilMoleculaireIncompletRealiser` | Profil moléculaire incomplet — réaliser NGS/ctDNA avant décision | Incomplete molecular profile — perform NGS/ctDNA before deciding |
| 384 | `cdk46Met.result.k1ereLigne` | 1ère ligne | First line |
| 385 | `cdk46Met.result.k2emeLigneApresIa` | 2ème ligne (après IA) | Second line (after AI) |
| 386 | `cdk46Met.result.preMenopauseeSuppressionOvarienne` | Pré-ménopausée : suppression ovarienne (OFS) obligatoire — Goséréline 3,6 mg SC J1 chaque cycle | Premenopausal: ovarian function suppression (OFS) required — Goserelin 3.6 mg SC D1 of each cycle |
| 387 | `cdk46Met.result.cdk46InhibiteursRh` | CDK4/6 Inhibiteurs — RH+/HER2- Métastatique · {0} | CDK4/6 Inhibitors — HR+/HER2− Metastatic · {0} |
| 388 | `cdk46Met.result.k3AgentsDisponiblesDonnees` | 3 agents disponibles — données d'OS disponibles pour ribociclib et abemaciclib | 3 agents available — OS data available for ribociclib and abemaciclib |
| 389 | `cdk46Met.ui.rhReEtOu` | RH+ (RE+ et/ou RP+) | HR+ (ER+ and/or PR+) |
| 390 | `cdk46Met.ui.her2Ihc01` | HER2− (IHC 0–1+ ou FISH−) | HER2− (IHC 0–1+ or FISH−) |
| 391 | `cdk46Met.ui.her2Ihc3Ou` | HER2+ (IHC 3+ ou FISH+) | HER2+ (IHC 3+ or FISH+) |
| 392 | `cdk46Met.ui.postMenopausee` | Post-ménopausée | Postmenopausal |
| 393 | `cdk46Met.ui.prePeriMenopausee` | Pré / peri-ménopausée | Pre-/perimenopausal |
| 394 | `cdk46Met.ui.k1ereLigneMetastatique` | 1ère ligne métastatique | First-line metastatic |
| 395 | `cdk46Met.ui.k2emeLigneApresIa` | 2ème ligne — après IA (sans CDK4/6i préalable) | Second line — after AI (no prior CDK4/6i) |
| 396 | `cdk46Met.ui.progressionSousCdk46` | Progression sous CDK4/6 inhibiteur | Progression on a CDK4/6 inhibitor |
| 397 | `cdk46Met.ui.esr1MuteD538gY537s` | ESR1 muté (D538G, Y537S, etc.) | ESR1-mutated (D538G, Y537S, etc.) |
| 398 | `cdk46Met.ui.esr1NonMute` | ESR1 non muté | ESR1 wild type |
| 399 | `cdk46Met.ui.nonTesteResultatInconnu` | Non testé / résultat inconnu | Not tested / result unknown |
| 400 | `cdk46Met.ui.pik3caMute` | PIK3CA muté | PIK3CA-mutated |
| 401 | `cdk46Met.ui.pik3caNonMutePten` | PIK3CA non muté / PTEN perte | PIK3CA wild type / PTEN loss |
| 402 | `cdk46Met.ui.nonTeste` | Non testé | Not tested |
| 403 | `cdk46Met.ui.prefereDonneesOsLes` | PRÉFÉRÉ — Données OS les plus robustes | PREFERRED — Most robust OS data |
| 404 | `cdk46Met.ui.efficacite` | EFFICACITÉ | EFFICACY |
| 405 | `cdk46Met.ui.outilDAideA` | Outil d'aide à la décision — toute décision doit être validée en RCP. Vérifier la disponibilité et le remboursement de chaque agent au Maroc. | Decision-support tool — every decision must be confirmed at MDT. Check the availability and reimbursement of each agent in Morocco. |
| 406 | `cdk46Met.firstlinedrugs.osHr071` | OS HR 0,71 (p = 0,003) | OS HR 0.71 (p = 0.003) |
| 407 | `cdk46Met.firstlinedrugs.nfsJ1J14Cycle` | NFS J1, J14 cycle 1 · puis J1 cycles suivants | CBC D1, D14 of cycle 1 · then D1 of subsequent cycles |
| 408 | `cdk46Met.firstlinedrugs.osHr075` | OS HR 0,75 (ESMO 2023, p = 0,0137) | OS HR 0.75 (ESMO 2023, p = 0.0137) |
| 409 | `cdk46Met.firstlinedrugs.nfsJ1J14J28` | NFS J1, J14, J28 cycle 1 · puis J1 cycles suivants | CBC D1, D14, D28 of cycle 1 · then D1 of subsequent cycles |
| 410 | `cdk46Met.firstlinedrugs.nfsJ1J14J21` | NFS J1, J14, J21 cycle 1 · puis J1, J14 cycle 2 · puis J1 cycles suivants | CBC D1, D14, D21 of cycle 1 · then D1, D14 of cycle 2 · then D1 of subsequent cycles |
| 411 | `cdk46Met.firstlinedrugs.pasDeMonitoringEcg` | Pas de monitoring ECG requis | No ECG monitoring required |
| 412 | `cdk46Met.secondlinedrugs.fulvestrant500MgIm` | Fulvestrant 500 mg IM J1, J15 C1 · puis J1 chaque cycle | Fulvestrant 500 mg IM D1, D15 of C1 · then D1 of each cycle |
| 413 | `cdk46Met.secondlinedrugs.nfsJ1J14Cycle` | NFS J1, J14 cycle 1 · puis J1 chaque cycle | CBC D1, D14 of cycle 1 · then D1 of each cycle |
| 414 | `cdk46Met.secondlinedrugs.injectionFulvestrantSiteFessier` | Injection fulvestrant site fessier IM lente — 2 injections × 2,5 mL | Fulvestrant: slow IM gluteal injection — 2 injections × 2.5 mL |
| 415 | `cdk46Met.secondlinedrugs.continu` | Continu | Continuous |
| 416 | `cdk46Met.secondlinedrugs.nfsJ1J14J28` | NFS J1, J14, J28 C1 · puis J1 cycles suivants | CBC D1, D14, D28 of C1 · then D1 of subsequent cycles |
| 417 | `cdk46Met.secondlinedrugs.osHr081` | OS HR 0,81 (non significatif) | OS HR 0.81 (not significant) |
| 418 | `cdk46Met.secondlinedrugs.nfsJ1J14J21` | NFS J1, J14, J21 C1 · puis J1, J14 C2 · puis J1 | CBC D1, D14, D21 of C1 · then D1, D14 of C2 · then D1 |
| 419 | `cdk46Met.secondlinedrugs.pasDeMonitoringEcg` | Pas de monitoring ECG requis | No ECG monitoring required |
| 420 | `cdk46Met.result.inavolisibPalbociclibFulvestrantInavo120` | Inavolisib + Palbociclib + Fulvestrant (INAVO120) : PFS HR 0,43 · en attente approbation EMA | Inavolisib + Palbociclib + Fulvestrant (INAVO120): PFS HR 0.43 · EMA approval pending |
| 421 | `cdk46Met.ui.rhHer2PalbociclibRibociclib` | RH+/HER2- · Palbociclib · Ribociclib · Abemaciclib · Post-CDK4/6i | HR+/HER2− · Palbociclib · Ribociclib · Abemaciclib · Post-CDK4/6i |
| 422 | `cdk46Met.ui.hr076` | HR 0,76 | HR 0.76 |
| 423 | `cdk46Met.ui.hr075` | HR 0,75 | HR 0.75 |
| 424 | `cdk46Met.ui.hr058` | HR 0,58 | HR 0.58 |

## `app/radiotherapy.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 425 | `radiotherapy.ui.radiotherapieCancerDuSein` | Radiothérapie — Cancer du Sein | Radiation Therapy — Breast Cancer |
| 426 | `radiotherapy.ui.traitementConservateurIndicationsRt` | Traitement Conservateur — Indications RT | Breast-Conserving Treatment — RT Indications |
| 427 | `radiotherapy.ui.rtDuSeinEntier` | RT du sein entier OBLIGATOIRE après chirurgie conservatrice (tumorectomie). Non optionnelle. Réduit risque de rechute locale de ~70 %. | Whole-breast RT is REQUIRED after breast-conserving surgery (lumpectomy). Not optional. Reduces the risk of local recurrence by ~70%. |
| 428 | `radiotherapy.ui.touteChirurgieConservatriceTumorectomie` | Toute chirurgie conservatrice (tumorectomie, quadrantectomie) → RT sein entier | Any breast-conserving surgery (lumpectomy, quadrantectomy) → whole-breast RT |
| 429 | `radiotherapy.ui.dcisTraiteChirurgicalementRt` | DCIS traité chirurgicalement → RT obligatoire si conservation | Surgically treated DCIS → RT required if breast-conserving |
| 430 | `radiotherapy.ui.margesSainesR0Boost` | Marges saines (R0) : boost lit tumoral si facteurs de risque (âge < 50, grade III, TNBC) | Clear margins (R0): tumor bed boost if risk factors (age < 50, grade III, TNBC) |
| 431 | `radiotherapy.ui.margesPositivesApresConservation` | Marges positives après conservation : ré-intervention préférable à RT seule | Positive margins after breast-conserving surgery: re-excision preferred over RT alone |
| 432 | `radiotherapy.ui.pmrtPostMastectomyRadiation` | PMRT (Post-Mastectomy Radiation Therapy) : réduction rechute locoregionale de 50–60 %, survie +5–10 %. Décision en RCP. | PMRT (Post-Mastectomy Radiation Therapy): 50–60% reduction in locoregional recurrence, survival +5–10%. MDT decision. |
| 433 | `radiotherapy.ui.t3T4Tumeur5` | T3–T4 (tumeur > 5 cm ou envahissement paroi/peau) | T3–T4 (tumor > 5 cm or chest wall/skin involvement) |
| 434 | `radiotherapy.ui.k4GanglionsAxillairesPositifs` | ≥ 4 ganglions axillaires positifs (pN2–pN3) | ≥ 4 positive axillary lymph nodes (pN2–pN3) |
| 435 | `radiotherapy.ui.k13GanglionsPositifs` | 1–3 ganglions positifs (pN1) si facteurs de risque additionnels | 1–3 positive nodes (pN1) if additional risk factors |
| 436 | `radiotherapy.ui.margesChirurgicalesEnvahiesR1` | Marges chirurgicales envahies (R1) sans ré-exérèse possible | Involved surgical margins (R1) with no possible re-excision |
| 437 | `radiotherapy.ui.cancerDuSeinInflammatoire` | Cancer du sein inflammatoire (T4d) après chimiothérapie | Inflammatory breast cancer (T4d) after chemotherapy |
| 438 | `radiotherapy.ui.reconstructionProthetiquePossibleAvec` | Reconstruction prothétique : possible avec expander, coordination chirurgien plastique | Implant reconstruction: possible with an expander, in coordination with the plastic surgeon |
| 439 | `radiotherapy.ui.rtGanglionnaireIrradiationRegionale` | RT Ganglionnaire — Irradiation Régionale | Nodal RT — Regional Nodal Irradiation |
| 440 | `radiotherapy.ui.susClaviculaireChaineMammaire` | Sus-claviculaire + chaîne mammaire interne : si N2–N3 ou risque ganglionnaire élevé | Supraclavicular + internal mammary chain: if N2–N3 or high nodal risk |
| 441 | `radiotherapy.ui.axillaireNiveauIiiSi` | Axillaire (niveau III) : si curage insuffisant ou envahissement massif | Axillary (level III): if dissection inadequate or extensive involvement |
| 442 | `radiotherapy.ui.chaineMammaireInterneControverse` | Chaîne mammaire interne : controverse — EORTC 22922 : bénéfice OS marginal (+1,6 %) | Internal mammary chain: controversial — EORTC 22922: marginal OS benefit (+1.6%) |
| 443 | `radiotherapy.ui.rtSusClaviculaireSystematique` | RT sus-claviculaire systématique si ≥ 4 ganglions positifs | Routine supraclavicular RT if ≥ 4 positive nodes |
| 444 | `radiotherapy.ui.contreIndicationsALa` | Contre-Indications à la RT | Contraindications to RT |
| 445 | `radiotherapy.ui.ciAbsolueGrossesseSurtout` | CI absolue : grossesse (surtout 1er trimestre), lupus érythémateux actif, sclérodermie | Absolute contraindication: pregnancy (especially 1st trimester), active systemic lupus erythematosus, scleroderma |
| 446 | `radiotherapy.ui.ciRelativeIrradiationThoracique` | CI relative : irradiation thoracique préalable (dosimétrie additionnelle requise) | Relative contraindication: prior thoracic irradiation (additional dosimetry required) |
| 447 | `radiotherapy.ui.maladieConnectiveActivePrudence` | Maladie connective active : prudence · dermatomyosite, connectivite mixte | Active connective tissue disease: caution · dermatomyositis, mixed connective tissue disease |
| 448 | `radiotherapy.ui.lHypofractionationEstDesormais` | L'hypofractionation est désormais le standard (START B, FAST-Forward). Elle est équivalente en contrôle local et toxicité, avec moins de séances. | Hypofractionation is now the standard (START B, FAST-Forward). It is equivalent for local control and toxicity, with fewer sessions. |
| 449 | `radiotherapy.ui.schemasDoseSeinEntier` | Schémas Dose — Sein Entier | Dose Schedules — Whole Breast |
| 450 | `radiotherapy.ui.protocole` | Protocole | Protocol |
| 451 | `radiotherapy.ui.seances` | Séances | Sessions |
| 452 | `radiotherapy.ui.fastForward2020Nouveau` | FAST-Forward (2020) ★ Nouveau standard | FAST-Forward (2020) ★ New standard |
| 453 | `radiotherapy.ui.k3Semaines` | 3 semaines | 3 weeks |
| 454 | `radiotherapy.ui.normofractionneHistorique` | Normofractionné (historique) | Conventional fractionation (historical) |
| 455 | `radiotherapy.ui.k5Semaines` | 5 semaines | 5 weeks |
| 456 | `radiotherapy.ui.boostLitTumoralIndications` | Boost Lit Tumoral — Indications et Doses | Tumor Bed Boost — Indications and Doses |
| 457 | `radiotherapy.ui.leBoostReduitLe` | Le boost réduit le risque de rechute locale de 50 % supplémentaire. Surtout bénéfique chez les patientes jeunes (< 50 ans) et grade III. | The boost reduces the risk of local recurrence by a further 50%. Most beneficial in young patients (< 50 years) and grade III. |
| 458 | `radiotherapy.ui.apresNormofractionne50Gy` | Après normofractionné 50 Gy → total 66 Gy | After conventional 50 Gy → total 66 Gy |
| 459 | `radiotherapy.ui.boostApresHypo` | Boost après hypo | Boost after hypofractionation |
| 460 | `radiotherapy.ui.synchroneOuSequentielEn` | Synchrone ou séquentiel — en cours d'évaluation | Simultaneous or sequential — under evaluation |
| 461 | `radiotherapy.ui.boostSimultaneSib` | Boost simultané (SIB) | Simultaneous integrated boost (SIB) |
| 462 | `radiotherapy.ui.techniqueAvanceeImrtCentres` | Technique avancée IMRT — centres experts | Advanced IMRT technique — expert centers |
| 463 | `radiotherapy.ui.age50AnsFort` | Âge < 50 ans → fort bénéfice | Age < 50 years → strong benefit |
| 464 | `radiotherapy.ui.tnbcHer2Ki67Eleve` | TNBC · HER2+ · Ki67 élevé | TNBC · HER2+ · high Ki-67 |
| 465 | `radiotherapy.ui.hypofractionnePossible40Gy` | Hypofractionné possible (40 Gy/15 fx) — données émergentes | Hypofractionation possible (40 Gy/15 fx) — emerging data |
| 466 | `radiotherapy.ui.regionsGanglionnaires` | Régions ganglionnaires | Nodal regions |
| 467 | `radiotherapy.ui.susClaviculaireChaineMammaire2` | Sus-claviculaire ± chaîne mammaire interne | Supraclavicular ± internal mammary chain |
| 468 | `radiotherapy.ui.siMargesMicroscopiquementEnvahies` | Si marges microscopiquement envahies | If margins are microscopically involved |
| 469 | `radiotherapy.ui.interactionsRtSystemique` | Interactions RT — Systémique | RT — Systemic Therapy Interactions |
| 470 | `radiotherapy.ui.trastuzumabPeutEtreMaintenu` | Trastuzumab : peut être maintenu pendant RT (données HERA). Capécitabine en même temps que RT : toxicité cutanée accrue — ÉVITER. Anthracyclines et RT simultanées : CI (toxicité cardiaque). | Trastuzumab: may be continued during RT (HERA data). Capecitabine concurrently with RT: increased skin toxicity — AVOID. Concurrent anthracyclines and RT: contraindicated (cardiac toxicity). |
| 471 | `radiotherapy.ui.toxiciteCardiaqueCumuleeSequencer` | Toxicité cardiaque cumulée — séquencer | Cumulative cardiac toxicity — sequence them |
| 472 | `radiotherapy.ui.capecitabineRtSein` | Capécitabine + RT sein | Capecitabine + breast RT |
| 473 | `radiotherapy.ui.eviter` | Éviter | Avoid |
| 474 | `radiotherapy.ui.radiodermiteSevereMucite` | Radiodermite sévère, mucite | Severe radiation dermatitis, mucositis |
| 475 | `radiotherapy.ui.laDecisionDeRt` | La décision de RT après chimiothérapie néoadjuvante (NAC) est basée sur le statut ganglionnaire INITIAL (cN) et la réponse pathologique. Pas uniquement sur le ypN (post-NAC). | The RT decision after neoadjuvant chemotherapy (NAC) is based on the INITIAL nodal status (cN) and the pathologic response — not on ypN (post-NAC) alone. |
| 476 | `radiotherapy.ui.algorithmeRtPostNac` | Algorithme RT Post-NAC — Sein Conservateur | Post-NAC RT Algorithm — Breast-Conserving |
| 477 | `radiotherapy.ui.rtSeinEntierBoost` | RT sein entier ± boost | Whole-breast RT ± boost |
| 478 | `radiotherapy.ui.cnYpn0ReponseGanglionnaire` | cN+ → ypN0 (réponse ganglionnaire complète) | cN+ → ypN0 (complete nodal response) |
| 479 | `radiotherapy.ui.rtSeinRtGanglionnaire` | RT sein + RT ganglionnaire | Breast RT + nodal RT |
| 480 | `radiotherapy.ui.irradiationRegionaleRecommandeeEsmo` | Irradiation régionale recommandée (ESMO Grade B) · bénéfice démontré | Regional irradiation recommended (ESMO Grade B) · proven benefit |
| 481 | `radiotherapy.ui.cnYpnGanglionsResiduels` | cN+ → ypN+ (ganglions résiduels) | cN+ → ypN+ (residual nodes) |
| 482 | `radiotherapy.ui.rtSeinRtGanglionnaire2` | RT sein + RT ganglionnaire extensive | Breast RT + extensive nodal RT |
| 483 | `radiotherapy.ui.indicationFormellePmrtSi` | Indication formelle · PMRT si mastectomie · Grade A | Firm indication · PMRT if mastectomy · Grade A |
| 484 | `radiotherapy.ui.rtGanglionnaireADiscuter` | RT ganglionnaire à discuter | Consider nodal RT |
| 485 | `radiotherapy.ui.rcpSelonNombreGanglions` | RCP selon nombre ganglions, biologie, EFS espérée | MDT decision based on number of nodes, biology, expected EFS |
| 486 | `radiotherapy.ui.postMastectomieApresNac` | Post-Mastectomie après NAC — Indications PMRT | Post-Mastectomy after NAC — PMRT Indications |
| 487 | `radiotherapy.ui.leStatutGanglionnaireInitial` | Le statut ganglionnaire INITIAL (cN au diagnostic) guide la décision de PMRT, même si pCR axillaire après NAC. | The INITIAL nodal status (cN at diagnosis) guides the PMRT decision, even with an axillary pCR after NAC. |
| 488 | `radiotherapy.ui.ct3Ct4AuDiagnostic` | cT3–cT4 au diagnostic → PMRT obligatoire (quelle que soit la réponse) | cT3–cT4 at diagnosis → PMRT required (regardless of response) |
| 489 | `radiotherapy.ui.cnInitialementPmrtRecommandee` | cN+ initialement → PMRT recommandée même si ypN0 pCR | Initially cN+ → PMRT recommended even if ypN0 pCR |
| 490 | `radiotherapy.ui.ypn1N3ResiduGanglionnaire` | ypN1–N3 (résidu ganglionnaire) → PMRT formellement indiquée | ypN1–N3 (residual nodal disease) → PMRT firmly indicated |
| 491 | `radiotherapy.ui.ct1Ct2Cn0Pas` | cT1–cT2 cN0 → pas de PMRT systématique (évaluer selon réponse) | cT1–cT2 cN0 → no routine PMRT (assess by response) |
| 492 | `radiotherapy.ui.timingRtChirurgieSystemique` | Timing RT / Chirurgie / Systémique | Timing RT / Surgery / Systemic Therapy |
| 493 | `radiotherapy.ui.rtApresChirurgieConservatrice` | RT après chirurgie conservatrice | RT after breast-conserving surgery |
| 494 | `radiotherapy.ui.k8Semaines` | ≤ 8 semaines | ≤ 8 weeks |
| 495 | `radiotherapy.ui.apresCicatrisationComplete` | Après cicatrisation complète | After complete wound healing |
| 496 | `radiotherapy.ui.rtChimiotherapieAdjuvante` | RT + chimiothérapie adjuvante | RT + adjuvant chemotherapy |
| 497 | `radiotherapy.ui.sequentiel` | Séquentiel | Sequential |
| 498 | `radiotherapy.ui.rtApresChimioAdj` | RT après chimio adj. complète (sauf capé → éviter concomitant) | RT after completing adjuvant chemo (except capecitabine → avoid concurrent use) |
| 499 | `radiotherapy.ui.maintienTrastuzumabPendantRt` | Maintien trastuzumab pendant RT — données solides | Trastuzumab continued during RT — solid data |
| 500 | `radiotherapy.ui.rtHormonotherapie` | RT + hormonothérapie | RT + endocrine therapy |
| 501 | `radiotherapy.ui.tamoxifeneOuIaPendant` | Tamoxifène ou IA pendant RT : aucune interaction | Tamoxifen or AI during RT: no interaction |
| 502 | `radiotherapy.ui.repriseApresFinRt` | Reprise après fin RT — risque radiosensibilisation | Resume after RT completion — risk of radiosensitization |
| 503 | `radiotherapy.ui.ctvVolumesCiblesCliniques` | CTV — Volumes Cibles Cliniques | CTV — Clinical Target Volumes |
| 504 | `radiotherapy.ui.ctvSeinEntier` | CTV Sein entier | Whole-breast CTV |
| 505 | `radiotherapy.ui.tissuGlandulaireMammaireVisible` | Tissu glandulaire mammaire visible en TDM de simulation · Limites : sternum, muscle grand dentelé, 4ème EIC, sillon sous-mammaire, 5 mm sous peau | Glandular breast tissue visible on simulation CT · Borders: sternum, serratus anterior muscle, 4th intercostal space, inframammary fold, 5 mm below the skin |
| 506 | `radiotherapy.ui.postMastectomiePeauAnterieure` | Post-mastectomie : peau antérieure thorax + cicatrice + éventuel drain · Limites similaires au sein | Post-mastectomy: anterior chest wall skin + scar + any drain site · Borders similar to the breast |
| 507 | `radiotherapy.ui.clipsChirurgicauxSeromeLit` | Clips chirurgicaux + sérome + lit visible TDM · Marge 1,5–2 cm sur clip pour CTV boost | Surgical clips + seroma + bed visible on CT · 1.5–2 cm margin around clips for the boost CTV |
| 508 | `radiotherapy.ui.noeudsSclNiveauxI` | Nœuds SCL niveaux I–III axillaires + sus-claviculaires · Vaisseaux sous-claviers ± jugulaires | SCL nodes: axillary levels I–III + supraclavicular · Subclavian ± jugular vessels |
| 509 | `radiotherapy.ui.vaisseauxMammairesInternesEspaces` | Vaisseaux mammaires internes · espaces intercostaux 1–3 · côté concerné seulement | Internal mammary vessels · intercostal spaces 1–3 · ipsilateral side only |
| 510 | `radiotherapy.ui.noeudsAxillairesResiduelsSi` | Nœuds axillaires résiduels si curage incomplet · Niveaux I–II ± III si N2–N3 | Residual axillary nodes if dissection incomplete · Levels I–II ± III if N2–N3 |
| 511 | `radiotherapy.ui.organesARisqueOar` | Organes à Risque (OAR) — Contraintes Dosimètriques | Organs at Risk (OAR) — Dosimetric Constraints |
| 512 | `radiotherapy.ui.contrainteNormofractionne` | Contrainte (normofractionné) | Constraint (conventional fractionation) |
| 513 | `radiotherapy.ui.coeurCbsGauche` | Cœur (CBS gauche) | Heart (left-sided breast cancer) |
| 514 | `radiotherapy.ui.poumonIpsilateral` | Poumon ipsilatéral | Ipsilateral lung |
| 515 | `radiotherapy.ui.seinControlateral` | Sein controlatéral | Contralateral breast |
| 516 | `radiotherapy.ui.dmean3GyEviter` | Dmean < 3 Gy · éviter dose directe | Dmean < 3 Gy · avoid direct dose |
| 517 | `radiotherapy.ui.moelleEpiniere` | Moelle épinière | Spinal cord |
| 518 | `radiotherapy.ui.thyroide` | Thyroïde | Thyroid |
| 519 | `radiotherapy.ui.dmean25GySi` | Dmean < 25 Gy si RT sus-claviculaire | Dmean < 25 Gy if supraclavicular RT |
| 520 | `radiotherapy.ui.cbsGaucheRtAvec` | CBS gauche : RT avec Deep Inspiration Breath Hold (DIBH) recommandée pour réduire la dose cardiaque. Disponibilité limitée au Maroc — mentionner en RCP. | Left-sided breast cancer: RT with Deep Inspiration Breath Hold (DIBH) recommended to reduce cardiac dose. Limited availability in Morocco — mention at MDT. |
| 521 | `radiotherapy.ui.esmo2019Nccn2024` | ESMO 2019 · NCCN 2024 · START B · FAST-Forward · RT post-mastectomie · POST-NAC | ESMO 2019 · NCCN 2024 · START B · FAST-Forward · Post-mastectomy RT · POST-NAC |
| 522 | `radiotherapy.ui.postMastectomiePmrtIndications` | Post-Mastectomie — PMRT : Indications Formelles | Post-Mastectomy — PMRT: Firm Indications |
| 523 | `radiotherapy.ui.k5Fx1Sem` | 5 fx · 1 sem. | 5 fx · 1 wk |
| 524 | `radiotherapy.ui.startBStandardEsmo` | START B ★ Standard ESMO/NCCN | START B ★ ESMO/NCCN Standard |
| 525 | `radiotherapy.ui.importLowPartiel` | IMPORT LOW (partiel) | IMPORT LOW (partial) |
| 526 | `radiotherapy.ui.k3640GyPartiel` | 36–40 Gy partiel | 36–40 Gy partial |
| 527 | `radiotherapy.ui.k15Fx3Sem` | 15 fx · 3 sem. | 15 fx · 3 wk |
| 528 | `radiotherapy.ui.doseBoostStandard` | Dose boost standard | Standard boost dose |
| 529 | `radiotherapy.ui.indicationsBoostEortc22881` | Indications boost (EORTC 22881) | Boost indications (EORTC 22881) |
| 530 | `radiotherapy.ui.gradeSbrIii` | Grade SBR III | SBR grade III |
| 531 | `radiotherapy.ui.margesR0Proches2` | Marges R0 proches (< 2 mm) | Close R0 margins (< 2 mm) |
| 532 | `radiotherapy.ui.rtPostMastectomieDoses` | RT Post-Mastectomie — Doses | Post-Mastectomy RT — Doses |
| 533 | `radiotherapy.ui.paroiThoracique` | Paroi thoracique | Chest wall |
| 534 | `radiotherapy.ui.boostParoiR1` | Boost paroi (R1) | Chest wall boost (R1) |
| 535 | `radiotherapy.ui.heraMaintienPossible` | HERA — maintien possible | HERA — may be continued |
| 536 | `radiotherapy.ui.suspendre` | Suspendre | Hold |
| 537 | `radiotherapy.ui.suspendreCdk46iPendant` | Suspendre CDK4/6i pendant RT (radiosensibilisation) | Hold CDK4/6i during RT (radiosensitization) |
| 538 | `radiotherapy.ui.cn0Ypn0PcrAxillaire` | cN0 → ypN0 (pCR axillaire) | cN0 → ypN0 (axillary pCR) |
| 539 | `radiotherapy.ui.standardVolumesHabituelsConservation` | Standard · volumes habituels conservation | Standard · usual breast-conserving volumes |
| 540 | `radiotherapy.ui.cn0YpnUpgradeInattendu` | cN0 → ypN+ (upgrade inattendu) | cN0 → ypN+ (unexpected upstaging) |
| 541 | `radiotherapy.ui.concomitantOk` | Concomitant OK | Concurrent OK |
| 542 | `radiotherapy.ui.suspendreCdk46i` | Suspendre CDK4/6i | Hold CDK4/6i |
| 543 | `radiotherapy.ui.ctvParoiThoracique` | CTV Paroi thoracique | Chest wall CTV |
| 544 | `radiotherapy.ui.ctvLitTumoral` | CTV Lit tumoral | Tumor bed CTV |
| 545 | `radiotherapy.ui.ctvSusClaviculaire` | CTV Sus-claviculaire | Supraclavicular CTV |
| 546 | `radiotherapy.ui.ctvMammaireInterne` | CTV Mammaire interne | Internal mammary CTV |
| 547 | `radiotherapy.ui.ctvAxillaireRare` | CTV Axillaire (rare) | Axillary CTV (rare) |
| 548 | `radiotherapy.ui.dmean48Gy` | Dmean < 4–8 Gy · V20 < 10 % · V5 < 30 % | Dmean < 4–8 Gy · V20 < 10% · V5 < 30% |
| 549 | `radiotherapy.ui.v2020V1035` | V20 < 20 % · V10 < 35 % | V20 < 20% · V10 < 35% |
| 550 | `radiotherapy.ui.plexusBrachial` | Plexus brachial | Brachial plexus |
| 551 | `radiotherapy.ui.refMurrayBruntA` | Ref : Murray Brunt A, et al. FAST-Forward LANCET 2020 · Haviland J, et al. START B Lancet Oncol 2013 · Kunkler IH, et al. Lancet 2023 · NCCN Breast v3.2024 · ESMO Early Breast Guidelines 2019 | Ref: Murray Brunt A, et al. FAST-Forward LANCET 2020 · Haviland J, et al. START B Lancet Oncol 2013 · Kunkler IH, et al. Lancet 2023 · NCCN Breast v3.2024 · ESMO Early Breast Guidelines 2019 |
