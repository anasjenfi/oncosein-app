# Translation Review — Batch 5: Tools tab + Oncology emergencies + Stage calculator

Source: hardcoded-literal sweep (`scripts/check-hardcoded-fr.ts`). Screens in scope, smallest first:
`app/(tabs)/tools.tsx` (53), `app/oncology-emergency.tsx` (62), `app/stage-calculator.tsx` (67),
plus 4 stragglers the checker found in screens already marked done: `app/staging-tnm.tsx` (2),
`app/(tabs)/reference.tsx` (1), `app/dose-calculator.tsx` (1).

After this batch the checker reports **0** for all six files (2,567 → 2,384 total, 19 files left).

Rules: `TRANSLATION_GLOSSARY.md` v1.1, batches 1–4 conventions, `BATCH4_CORRECTIONS.md`.
- §1: decimal comma → period (`0,8 → 0.8`, `3,5 mmol/L → 3.5`, `7,5 mg → 7.5`, `4,5 g → 4.5`, `38,3°C → 38.3°C`), thousands comma (`1000/μl → 1,000/μL`), no space before `%` / `:`, en dash for ranges (`3-4 L → 3–4 L`, `T1-3 → T1–3`, `N0-2 → N0–2`), minus sign in the corrected-calcium formula (`4 – albumine → 4 − albumin`).
- §2: NFS → CBC, TDM TAP → chest/abdomen/pelvis CT, ionogramme → electrolytes, HBPM → LMWH, TVP/EP → DVT/PE, CI → contraindicated, RH+ → HR+, `HER2-` → `HER2−`, RCP → MDT (house term, as in `stagingTnm` / `exportPdf`), TEP-scan → PET-CT, scintigraphie osseuse → bone scan.
- §3: `2×/j` → BID, `/j` → daily or /day, `7j` / `21j` → "for 7 / 21 days". **New by analogy (not in glossary): `3×/j` → TID, `4×/j` → QID** — please confirm.
- §6 / §9: ganglion sentinelle → sentinel lymph node biopsy, curage axillaire → axillary (lymph node) dissection, chirurgie conservatrice / conservative / conservation → breast-conserving surgery / breast conservation, tumorectomie → lumpectomy, Cancer inflammatoire → Inflammatory carcinoma, obligatoire → required, indispensable → essential, à discuter → consider.
- §8: Neutropénie profonde → severe neutropenia, Surveillance → Monitoring, Envisager / à discuter → Consider.
- Symbols `· → ± ≥ ≤ × …` preserved verbatim.

Structural notes:
- **tools.tsx — no new keys.** All 53 literals were the `title` / `subtitle` / `badge` fields of the
  `TOOLS` array, which the screen **never read**: it already renders
  `t('tools_data.<id>.title|subtitle|badge')` for all 33 tools. The dead fields were removed. **But
  17 tools' dead text differed from what is displayed** (see the section after the table) — tell me
  if you want any of that wording ported into `tools_data`.
- **oncology-emergency.tsx**: `EMERGENCIES` → `buildEmergencies(t)` + `useMemo` (drug-doses pattern).
  `eval` / `treatment` stay `string[]`, one subkey per element (`e1…`, `t1…`). `urgency`
  (`'Urgence absolue'` / `'Urgence relative'`) stays a raw FR discriminant (DATA); the badge was
  already localized via `toolScreens.urgencyAbsolute/Relative`.
- **stage-calculator.tsx**: `computeStage(tumor, n, m, t)` (the T-stage param was named `t` and
  shadowed the translator; renamed `tumor`, logic unchanged). T/N/M picker options →
  `buildOptions(t)`. `stage` codes, colors, and `prognosis5yr` (`'~ 28 %'` … `'~ 99 %'`) stay
  literal as DATA, same as the `stagingTnm` `sg5` convention, so EN shows `~ 28 %` with the French
  space — flag if you want those moved into keys. Language-neutral descriptions
  (`'T3 (> 5 cm) · N0'`, `'T2 (2–5 cm) · N0'`, `'T1 (≤ 2 cm) · N0 · M0'`) stay literal. Label
  keys are shared where FR is identical (e.g. both IIIC branches use `labelIIIC`). "Retour" now
  uses the existing `toolScreens.back`.
- **Stragglers**: `staging-tnm` `tnm` column (`ou` / `Tout T`) → `stagingTnm.stages.tnm*`;
  `reference` AJCC-stage row labels (`Stade IA`…) and subtype labels (`HER2 enrichi`,
  `Triple négatif`) → optional `reference.sec.<id>.r<i>k` (a row without `k` takes its label from
  that key); `dose-calculator` age unit `"ans"` → existing `quickDose.agePlaceholder` (no new key).
- Checker: added `tout/toute/tous/aucun/aucune` to its French-word list (it was missing
  `Tout T · N3`). +3 hits in not-yet-done screens, so totals shift slightly from the Task 0 run.

## A. `app/oncology-emergency.tsx` — new namespace `oncologyEmergency`

| # | key | FR | EN |
|---|---|---|---|
| 1 | `oncologyEmergency.smc.title` | Syndrome Médullaire Compressif (SMC) | Malignant Spinal Cord Compression (MSCC) |
| 2 | `oncologyEmergency.smc.eval.e1` | Bilan clinique : force motrice des 4 membres, sensibilité (lésionnelle), sphinctériens (vessie/rectum) | Clinical assessment: motor strength in all 4 limbs, sensory level, sphincter function (bladder/bowel) |
| 3 | `oncologyEmergency.smc.eval.e2` | IRM rachis entier (cervical + dorsal + lombaire) avec injection — à faire dans les 24h | Whole-spine MRI (cervical + thoracic + lumbar) with contrast — within 24 h |
| 4 | `oncologyEmergency.smc.eval.e3` | TDM TAP si suspicion métastatique non documentée | Chest/abdomen/pelvis CT if metastatic disease is suspected but not documented |
| 5 | `oncologyEmergency.smc.eval.e4` | Calcium émie, NFS, créatinine, ionogramme | Serum calcium, CBC, creatinine, electrolytes **[VERIFY: FR "Calcium émie" is a typo for "Calcémie"]** |
| 6 | `oncologyEmergency.smc.treatment.t1` | Dexaméthasone 10 mg IV/PO 4×/j — dose de charge puis 4 mg 4×/j | Dexamethasone 10 mg IV/PO QID — loading dose, then 4 mg QID **[VERIFY: loading dose 10 mg ×4/day? usual: 10 mg IV once, then 4 mg q6h]** |
| 7 | `oncologyEmergency.smc.treatment.t2` | Radiothérapie externe : 20 Gy/5 fr ou 30 Gy/10 fr (délai < 24h) | External beam radiation therapy: 20 Gy/5 fr or 30 Gy/10 fr (start within 24 h) |
| 8 | `oncologyEmergency.smc.treatment.t3` | Chirurgie de décompression si compression unique, stade précoce, ou antécédent de RT | Decompressive surgery if single-level compression, early stage, or prior RT |
| 9 | `oncologyEmergency.smc.treatment.t4` | Biphosphonate/dénosumab si atteinte osseuse sous-jacente | Bisphosphonate/denosumab if underlying bone involvement |
| 10 | `oncologyEmergency.smc.treatment.t5` | Antalgiques palier III (morphine PCA si nécessaire) | WHO step III analgesics (morphine PCA if needed) |
| 11 | `oncologyEmergency.smc.warning` | Retard > 48h = risque de paraplégie irréversible | Delay > 48 h = risk of irreversible paraplegia |
| 12 | `oncologyEmergency.smc.prognosis` | Si ambulatoire présent = récupération motrice dans 80% après traitement | If ambulatory at presentation: motor recovery in 80% after treatment |
| 13 | `oncologyEmergency.hypercalcemia.title` | Hypercalcémie Maligne | Hypercalcemia of Malignancy |
| 14 | `oncologyEmergency.hypercalcemia.eval.e1` | Calcium corrigé = Ca mesuré + 0,8 × (4 – albumine) | Corrected calcium = measured Ca + 0.8 × (4 − albumin) **[VERIFY: mg/dL formula, next row uses mmol/L]** |
| 15 | `oncologyEmergency.hypercalcemia.eval.e2` | Si Ca corrigé > 3,5 mmol/L = urgence absolue | If corrected Ca > 3.5 mmol/L = absolute emergency |
| 16 | `oncologyEmergency.hypercalcemia.eval.e3` | NFS, créatinine, ionogramme, phosphore, magnésium | CBC, creatinine, electrolytes, phosphorus, magnesium |
| 17 | `oncologyEmergency.hypercalcemia.eval.e4` | TDM TAP si bilan d'extension incomplet | Chest/abdomen/pelvis CT if staging workup is incomplete |
| 18 | `oncologyEmergency.hypercalcemia.treatment.t1` | Hydratation IV : NaCl 0,9% 3-4 L/j — surveillance diurèse, poids, œdème | IV hydration: 0.9% NaCl 3–4 L/day — monitor urine output, weight, edema |
| 19 | `oncologyEmergency.hypercalcemia.treatment.t2` | Acide zolédronique 4 mg IV en 15 min (ou ibandronate 6 mg) | Zoledronic acid 4 mg IV over 15 min (or ibandronate 6 mg) |
| 20 | `oncologyEmergency.hypercalcemia.treatment.t3` | Si Ca > 3,5 mmol/L : élévation franche → calcitonine 4-8 UI/kg SC/IM | If Ca > 3.5 mmol/L (marked elevation) → calcitonin 4–8 IU/kg SC/IM |
| 21 | `oncologyEmergency.hypercalcemia.treatment.t4` | Dénosumab 120 mg SC (alternative si insuffisance rénale) | Denosumab 120 mg SC (alternative in renal impairment) |
| 22 | `oncologyEmergency.hypercalcemia.treatment.t5` | Corticoïdes si lymphome/sarcélose (dexaméthasone 4-8 mg/j) | Corticosteroids if lymphoma/sarcoidosis (dexamethasone 4–8 mg/day) **[VERIFY: FR "sarcélose" read as "sarcoïdose"]** |
| 23 | `oncologyEmergency.hypercalcemia.warning` | Surveillance : diurèse > 2 L/j, ionogramme q12h, éviter loop diurétiques en 1ère intention | Monitoring: urine output > 2 L/day, electrolytes q12h, avoid loop diuretics as first-line |
| 24 | `oncologyEmergency.hypercalcemia.prognosis` | Calcium normalisé dans 2-4 jours avec zolédronique | Calcium normalizes within 2–4 days with zoledronic acid |
| 25 | `oncologyEmergency.pleural.title` | Effusion Pleurale Maligne | Malignant Pleural Effusion |
| 26 | `oncologyEmergency.pleural.eval.e1` | Radiographie thorax + échographie pleurale | Chest X-ray + pleural ultrasound |
| 27 | `oncologyEmergency.pleural.eval.e2` | Ponction pleurale à visée diagnostique : cytologie, biochimie (LDH, protéines) | Diagnostic thoracentesis: cytology, chemistry (LDH, protein) |
| 28 | `oncologyEmergency.pleural.eval.e3` | TDM thorax si épaississement pleural ou masse | Chest CT if pleural thickening or mass |
| 29 | `oncologyEmergency.pleural.treatment.t1` | Drainage thoracique (petit cathéter) si dyspnée significative | Chest drainage (small-bore catheter) if significant dyspnea |
| 30 | `oncologyEmergency.pleural.treatment.t2` | Pleurodèse chimique si récidive après 2 drainages : talc 4-5 g (efficacité 80-90%) | Chemical pleurodesis if recurrence after 2 drainages: talc 4–5 g (80–90% efficacy) |
| 31 | `oncologyEmergency.pleural.treatment.t3` | Alternatives : drain pleural à domicile (PleurX) ou cathéter à domicile | Alternatives: home pleural drain (PleurX) or home catheter |
| 32 | `oncologyEmergency.pleural.treatment.t4` | Traitement systémique de la tumeur sous-jacente | Systemic therapy for the underlying tumor |
| 33 | `oncologyEmergency.pleural.warning` | Contre-indication pleurodèse si expectoration de vie < 1 mois, trapped lung | Pleurodesis contraindicated if life expectancy < 1 month or trapped lung **[VERIFY: FR "expectoration de vie" read as "espérance de vie"]** |
| 34 | `oncologyEmergency.pleural.prognosis` | Pleurodèse talc : 90% de succès à 1 mois | Talc pleurodesis: 90% success at 1 month |
| 35 | `oncologyEmergency.thrombosis.title` | Thrombose Veineuse / Trousseau | Venous Thrombosis / Trousseau Syndrome |
| 36 | `oncologyEmergency.thrombosis.eval.e1` | Score de Wells (TVP) ou Geneva (EP) — clinique + D-dimères | Wells score (DVT) or Geneva score (PE) — clinical + D-dimer |
| 37 | `oncologyEmergency.thrombosis.eval.e2` | Échographie veineuse si membre inférieur suspect | Venous ultrasound if lower-limb DVT is suspected |
| 38 | `oncologyEmergency.thrombosis.eval.e3` | TDM thoracique si suspicion d'EP (embolie pulmonaire) | Chest CT if PE (pulmonary embolism) is suspected |
| 39 | `oncologyEmergency.thrombosis.eval.e4` | NFS, bilan hémostase (INR, aPTT, fibrinogène) | CBC, coagulation panel (INR, aPTT, fibrinogen) |
| 40 | `oncologyEmergency.thrombosis.treatment.t1` | Héparine de bas poids moléculaire (HBPM) : enoxaparine 1 mg/kg SC 2×/j | Low-molecular-weight heparin (LMWH): enoxaparin 1 mg/kg SC BID |
| 41 | `oncologyEmergency.thrombosis.treatment.t2` | Alternative : fondaparinux 7,5 mg SC/j (si HIT) | Alternative: fondaparinux 7.5 mg SC daily (if HIT) |
| 42 | `oncologyEmergency.thrombosis.treatment.t3` | Anticoagulation orale : apixaban 10 mg 2×/j 7j puis 5 mg 2×/j | Oral anticoagulation: apixaban 10 mg BID for 7 days, then 5 mg BID |
| 43 | `oncologyEmergency.thrombosis.treatment.t4` | Alternative : rivaroxaban 15 mg 2×/j 21j puis 20 mg/j | Alternative: rivaroxaban 15 mg BID for 21 days, then 20 mg daily |
| 44 | `oncologyEmergency.thrombosis.treatment.t5` | Filtre cave si CI anticoagulation (saignement actif) | IVC filter if anticoagulation is contraindicated (active bleeding) |
| 45 | `oncologyEmergency.thrombosis.warning` | Surveillance : hémorragie, thrombopénie (HIT), intervalle QT si apixaban | Monitoring: bleeding, thrombocytopenia (HIT), QT interval if apixaban **[VERIFY: apixaban is not known to prolong QT]** |
| 46 | `oncologyEmergency.thrombosis.prognosis` | Risque récidive TVP 30% en 10 ans sans traitement prolongé | DVT recurrence risk 30% at 10 years without extended treatment |
| 47 | `oncologyEmergency.sepsis.title` | Neutropénie Fébrile / Sepsis | Febrile Neutropenia / Sepsis |
| 48 | `oncologyEmergency.sepsis.eval.e1` | Température > 38,3°C une fois ou > 38,0°C à 2 reprises à 1h d'intervalle | Temperature > 38.3°C once or > 38.0°C on 2 readings 1 h apart |
| 49 | `oncologyEmergency.sepsis.eval.e2` | NFS — neutrophiles < 500/μl ou < 1000/μl avec déclin prévu < 500 | CBC — neutrophils < 500/μL or < 1,000/μL with expected decline to < 500 |
| 50 | `oncologyEmergency.sepsis.eval.e3` | Hémocultures × 2 (aérobies + anaérobies) — avant antibiotiques | Blood cultures × 2 (aerobic + anaerobic) — before antibiotics |
| 51 | `oncologyEmergency.sepsis.eval.e4` | ECBU, PCR, cultures selon site (peau, cathéter) | Urinalysis with urine culture, CRP, site-directed cultures (skin, catheter) **[VERIFY: FR "PCR" read as protéine C réactive = CRP]** |
| 52 | `oncologyEmergency.sepsis.treatment.t1` | Antibiothérapie empirique dans l'heure : céfépime 2 g IV 3×/j ou piperacilline-tazobactam 4,5 g IV 4×/j | Empiric antibiotics within 1 hour: cefepime 2 g IV TID or piperacillin-tazobactam 4.5 g IV QID |
| 53 | `oncologyEmergency.sepsis.treatment.t2` | Si choc septique : ajout vancomycine 1 g IV 2×/j | If septic shock: add vancomycin 1 g IV BID |
| 54 | `oncologyEmergency.sepsis.treatment.t3` | G-CSF (filgrastim 300 μg SC/j) si neutropénie profonde prévue > 7 jours | G-CSF (filgrastim 300 μg SC daily) if severe neutropenia is expected to last > 7 days |
| 55 | `oncologyEmergency.sepsis.treatment.t4` | Cultures dirigées après 48h puis adaptation antibiothérapie | Directed cultures at 48 h, then adjust antibiotic therapy |
| 56 | `oncologyEmergency.sepsis.warning` | Toute fièvre en chimiothérapie = neutropénie fébrile jusqu'à preuve contraire | Any fever during chemotherapy = febrile neutropenia until proven otherwise |
| 57 | `oncologyEmergency.sepsis.prognosis` | Mortalité 5-10% si traitement précoce, 50% si retard > 24h | Mortality 5–10% with early treatment, 50% if delayed > 24 h |
| 58 | `oncologyEmergency.pericardial.title` | Tamponnade Cardiaque | Cardiac Tamponade |
| 59 | `oncologyEmergency.pericardial.eval.e1` | Clinique : dyspnée, tachycardie, hypotension, pouls paradoxal > 10 mmHg | Clinical: dyspnea, tachycardia, hypotension, pulsus paradoxus > 10 mmHg |
| 60 | `oncologyEmergency.pericardial.eval.e2` | Échographie cardiaque (urgence) : épanchement péricardique + signes de compression | Emergency echocardiogram: pericardial effusion + signs of compression |
| 61 | `oncologyEmergency.pericardial.eval.e3` | ECG : microvoltage, alternance électrique | ECG: low voltage, electrical alternans |
| 62 | `oncologyEmergency.pericardial.treatment.t1` | Ponction péricardique évacuatrice (sous échographie) — à faire dans l'heure | Therapeutic pericardiocentesis (echo-guided) — within 1 hour |
| 63 | `oncologyEmergency.pericardial.treatment.t2` | Drainage cathéter péricardique (1-2 jours) si récidive | Pericardial catheter drainage (1–2 days) if recurrence |
| 64 | `oncologyEmergency.pericardial.treatment.t3` | Péricardectomie subxiphoïdienne si épanchement récidivant | Subxiphoid pericardiectomy if recurrent effusion **[VERIFY: pericardiectomy vs pericardial window]** |
| 65 | `oncologyEmergency.pericardial.treatment.t4` | Traitement systémique de la maladie sous-jacente | Systemic therapy for the underlying disease |
| 66 | `oncologyEmergency.pericardial.warning` | Toute dyspnée aiguë chez patiente cancéreuse = éliminer tamponnade | Any acute dyspnea in a patient with cancer: rule out tamponade |
| 67 | `oncologyEmergency.pericardial.prognosis` | Récupération hémodynamique immédiate après ponction dans 90% | Immediate hemodynamic recovery after pericardiocentesis in 90% |

## B. `app/stage-calculator.tsx` — new namespace `stageCalculator`

| # | key | FR | EN |
|---|---|---|---|
| 68 | `stageCalculator.heroTitle` | Classificateur de Stade TNM | TNM Stage Classifier |
| 69 | `stageCalculator.stageBadge` | STADE | STAGE |
| 70 | `stageCalculator.stageWord` | Stade | Stage |
| 71 | `stageCalculator.nccnPrefix` | NCCN :  | NCCN:  |
| 72 | `stageCalculator.os5` | Survie globale à 5 ans (SEER) :  | 5-year overall survival (SEER):  |
| 73 | `stageCalculator.empty` | Sélectionnez T, N et M pour calculer le stade automatiquement | Select T, N, and M to calculate the stage automatically |
| 74 | `stageCalculator.refTitle` | Tableau AJCC 8e Éd. — Correspondances TNM → Stade | AJCC 8th Ed. Table — TNM → Stage Mapping |
| 75 | `stageCalculator.disclaimer` | Classification anatomique AJCC 8e édition (2018). Le stade pronostique intègre également RE/RP/HER2/grade/Oncotype DX et peut différer du stade anatomique. Valider en RCP. | AJCC 8th edition anatomic classification (2018). The prognostic stage also incorporates ER/PR/HER2/grade/Oncotype DX and may differ from the anatomic stage. Confirm at MDT. |
| 76 | `stageCalculator.labelIV` | Stade IV — Métastatique | Stage IV — Metastatic |
| 77 | `stageCalculator.labelIIIC` | Stade IIIC — Localement avancé | Stage IIIC — Locally Advanced |
| 78 | `stageCalculator.labelIIIB` | Stade IIIB — Localement avancé | Stage IIIB — Locally Advanced |
| 79 | `stageCalculator.labelIIIA` | Stade IIIA — Localement avancé | Stage IIIA — Locally Advanced |
| 80 | `stageCalculator.labelIIB` | Stade IIB — Localement non avancé | Stage IIB — Not Locally Advanced |
| 81 | `stageCalculator.labelIIA` | Stade IIA — Précoce | Stage IIA — Early |
| 82 | `stageCalculator.labelIA` | Stade IA — Très précoce | Stage IA — Very Early |
| 83 | `stageCalculator.iv.description` | Maladie métastatique à distance (poumon, foie, os, cerveau…) | Distant metastatic disease (lung, liver, bone, brain…) |
| 84 | `stageCalculator.iv.kp1` | Traitement systémique à visée palliative/curative | Systemic therapy with palliative/curative intent |
| 85 | `stageCalculator.iv.kp2` | Décision en RCP multi-disciplinaire obligatoire | Multidisciplinary tumor board (MDT) decision required |
| 86 | `stageCalculator.iv.kp3` | Biopsie métastase recommandée si accessible (discordance biologique possible) | Biopsy of a metastasis recommended if accessible (biological discordance possible) |
| 87 | `stageCalculator.iv.kp4` | Test BRCA si non fait — PARP inhibiteur si muté | BRCA testing if not already done — PARP inhibitor if mutated |
| 88 | `stageCalculator.iv.kp5` | Dépistage métastases cérébrales (IRM cérébrale si HER2+ ou TNBC) | Screening for brain metastases (brain MRI if HER2+ or TNBC) |
| 89 | `stageCalculator.iv.nccn` | Maladie à distance (M1) | Distant disease (M1) |
| 90 | `stageCalculator.iiicT4N3.description` | T4 (paroi/peau/inflammatoire) + N3 (≥10 gg / sus-claviculaire) | T4 (chest wall/skin/inflammatory) + N3 (≥10 nodes / supraclavicular) |
| 91 | `stageCalculator.iiicT4N3.kp1` | Chimiothérapie néoadjuvante systématiquement recommandée | Neoadjuvant chemotherapy recommended in all cases |
| 92 | `stageCalculator.iiicT4N3.kp2` | Cancer inflammatoire (T4d) : mastectomie obligatoire si chirurgie | Inflammatory carcinoma (T4d): mastectomy required if surgery is performed |
| 93 | `stageCalculator.iiicT4N3.kp3` | PMRT (RT post-mastectomie) obligatoire — Grade A | PMRT (post-mastectomy RT) required — Grade A |
| 94 | `stageCalculator.iiicT4N3.kp4` | Réponse complète à la NAC : meilleur pronostic | Complete response to NAC: better prognosis |
| 95 | `stageCalculator.iiicT4N3.nccn` | Localement avancé — T4 N3 M0 | Locally advanced — T4 N3 M0 |
| 96 | `stageCalculator.iiib.description` | T4 (paroi thoracique / peau / inflammatoire) | T4 (chest wall / skin / inflammatory) |
| 97 | `stageCalculator.iiib.kp1` | Chimiothérapie néoadjuvante indiquée — préférable avant chirurgie | Neoadjuvant chemotherapy indicated — preferred before surgery |
| 98 | `stageCalculator.iiib.kp2` | T4d (inflammatoire) : mastectomie après NAC — jamais chirurgie conservatrice | T4d (inflammatory): mastectomy after NAC — never breast-conserving surgery |
| 99 | `stageCalculator.iiib.kp3` | PMRT obligatoire quelle que soit la réponse tumorale | PMRT required regardless of tumor response |
| 100 | `stageCalculator.iiib.kp4` | Bilan extension complet : TDM TAP + scintigraphie osseuse ou TEP-scan | Complete staging workup: chest/abdomen/pelvis CT + bone scan or PET-CT |
| 101 | `stageCalculator.iiib.nccn` | Localement avancé — T4 N0-2 M0 | Locally advanced — T4 N0–2 M0 |
| 102 | `stageCalculator.iiicN3.description` | N3 (≥ 10 ganglions axillaires ou sus-claviculaires) | N3 (≥ 10 axillary or supraclavicular lymph nodes) |
| 103 | `stageCalculator.iiicN3.kp1` | NAC fortement recommandée — évalue chimiosensibilité | NAC strongly recommended — assesses chemosensitivity |
| 104 | `stageCalculator.iiicN3.kp2` | PMRT obligatoire si mastectomie — Grade A ESMO | PMRT required after mastectomy — ESMO Grade A |
| 105 | `stageCalculator.iiicN3.kp3` | Bilan extension obligatoire avant traitement | Staging workup required before treatment |
| 106 | `stageCalculator.iiicN3.kp4` | RCP pré-thérapeutique indispensable | Pre-treatment MDT review essential |
| 107 | `stageCalculator.iiicN3.nccn` | Localement avancé — Tx N3 M0 | Locally advanced — Tx N3 M0 |
| 108 | `stageCalculator.iiiaN2.description` | N2 (4–9 ganglions axillaires) | N2 (4–9 axillary lymph nodes) |
| 109 | `stageCalculator.iiiaN2.kp1` | NAC à discuter selon biologie (TNBC, HER2+ : indiquée) | Consider NAC based on tumor biology (TNBC, HER2+: indicated) |
| 110 | `stageCalculator.iiiaN2.kp2` | PMRT recommandée (N2 = ≥ 4 gg) — Grade A | PMRT recommended (N2 = ≥ 4 nodes) — Grade A |
| 111 | `stageCalculator.iiiaN2.kp3` | Si chirurgie première : curage axillaire niveaux I–II obligatoire | If upfront surgery: level I–II axillary lymph node dissection required |
| 112 | `stageCalculator.iiiaN2.kp4` | Bilan extension : TDM TAP + scintigraphie si symptômes | Staging workup: chest/abdomen/pelvis CT + bone scan if symptomatic |
| 113 | `stageCalculator.iiiaN2.nccn` | Localement avancé — T1-3 N2 M0 | Locally advanced — T1–3 N2 M0 |
| 114 | `stageCalculator.iiiaT3N1.description` | T3 (> 5 cm) · N1 (1–3 ganglions) | T3 (> 5 cm) · N1 (1–3 nodes) |
| 115 | `stageCalculator.iiiaT3N1.kp1` | NAC recommandée si TNBC ou HER2+ — évalue chimiosensibilité | NAC recommended if TNBC or HER2+ — assesses chemosensitivity |
| 116 | `stageCalculator.iiiaT3N1.kp2` | PMRT recommandée (T3 + N1) selon RCP | PMRT recommended (T3 + N1) per MDT |
| 117 | `stageCalculator.iiiaT3N1.kp3` | Conservation possible si réponse NAC excellente | Breast conservation possible if excellent response to NAC |
| 118 | `stageCalculator.iiiaT3N1.kp4` | Bilan extension si doute clinique | Staging workup if clinical suspicion |
| 119 | `stageCalculator.iiiaT3N1.nccn` | Localement avancé — T3 N1 M0 | Locally advanced — T3 N1 M0 |
| 120 | `stageCalculator.iib.descriptionT2N1` | T2 (2–5 cm) · N1 (1–3 ganglions) | T2 (2–5 cm) · N1 (1–3 nodes) |
| 121 | `stageCalculator.iib.kp1` | NAC à discuter (TNBC, HER2+ — bénéfice démontré) | Consider NAC (TNBC, HER2+ — proven benefit) |
| 122 | `stageCalculator.iib.kp2` | Conservation possible selon réponse et localisation | Breast conservation possible depending on response and tumor location |
| 123 | `stageCalculator.iib.kp3` | Si N1 : ganglion sentinelle puis curage si positif | If N1: sentinel lymph node biopsy, then axillary dissection if positive |
| 124 | `stageCalculator.iib.kp4` | PMRT selon N définitif et biologie (N+ sur pièce) | PMRT based on final N status and biology (N+ on surgical specimen) |
| 125 | `stageCalculator.iib.nccn` | Non avancé — T2N1 ou T3N0 M0 | Not advanced — T2N1 or T3N0 M0 |
| 126 | `stageCalculator.iia.descriptionT1N1` | T1 (≤ 2 cm) · N1 (1–3 ganglions) | T1 (≤ 2 cm) · N1 (1–3 nodes) |
| 127 | `stageCalculator.iia.kp1` | Chirurgie conservative possible dans la plupart des cas | Breast-conserving surgery possible in most cases |
| 128 | `stageCalculator.iia.kp2` | NAC si TNBC ou HER2+ — permet chirurgie conservatrice T2 volumineuse | NAC if TNBC or HER2+ — enables breast-conserving surgery for large T2 tumors |
| 129 | `stageCalculator.iia.kp3` | Ganglion sentinelle recommandé si N0 clinique | Sentinel lymph node biopsy recommended if clinically N0 |
| 130 | `stageCalculator.iia.kp4` | RT après conservation obligatoire | RT required after breast-conserving surgery |
| 131 | `stageCalculator.iia.kp5` | Chimiothérapie adjuvante selon biologie et Ki67 | Adjuvant chemotherapy based on biology and Ki-67 |
| 132 | `stageCalculator.iia.nccn` | Précoce — T1N1 ou T2N0 M0 | Early — T1N1 or T2N0 M0 |
| 133 | `stageCalculator.ia.kp1` | Conservation mammaire préférentielle (tumorectomie + RT) | Breast conservation preferred (lumpectomy + RT) |
| 134 | `stageCalculator.ia.kp2` | Ganglion sentinelle en première intention | Sentinel lymph node biopsy as the first-line approach |
| 135 | `stageCalculator.ia.kp3` | Chimiothérapie selon biologie : souvent évitée si Luminal A | Chemotherapy based on biology: often omitted if Luminal A |
| 136 | `stageCalculator.ia.kp4` | Oncotype DX / Mammaprint si RH+ HER2- N0 pour décision chimio | Oncotype DX / MammaPrint if HR+ HER2− N0 to guide the chemotherapy decision |
| 137 | `stageCalculator.ia.kp5` | Pronostic excellent — survie à 10 ans > 90 % | Excellent prognosis — 10-year survival > 90% |
| 138 | `stageCalculator.ia.nccn` | Très précoce — T1 N0 M0 | Very early — T1 N0 M0 |
| 139 | `stageCalculator.opt.t4` | Paroi / peau / inflamm. | Chest wall / skin / inflamm. |
| 140 | `stageCalculator.opt.n0` | Aucun ganglion | No nodes |
| 141 | `stageCalculator.opt.n1` | 1–3 ganglions | 1–3 nodes |
| 142 | `stageCalculator.opt.n2` | 4–9 ganglions | 4–9 nodes |
| 143 | `stageCalculator.opt.n3` | ≥10 / sus-clav. | ≥10 / supraclav. |
| 144 | `stageCalculator.opt.m0` | Sans métastase | No metastasis |
| 145 | `stageCalculator.opt.m1` | Métastase à distance | Distant metastasis |
| 146 | `stageCalculator.ref.iia` | T1 · N1 · M0 ou T2 · N0 · M0 | T1 · N1 · M0 or T2 · N0 · M0 |
| 147 | `stageCalculator.ref.iib` | T2 · N1 · M0 ou T3 · N0 · M0 | T2 · N1 · M0 or T3 · N0 · M0 |
| 148 | `stageCalculator.ref.iiia` | T3 · N1 · M0 ou T1–T3 · N2 · M0 | T3 · N1 · M0 or T1–T3 · N2 · M0 |
| 149 | `stageCalculator.ref.iiic` | Tout T · N3 · M0 | Any T · N3 · M0 |
| 150 | `stageCalculator.ref.iv` | Tout T · Tout N · M1 | Any T · Any N · M1 |

## C. Stragglers — `staging-tnm.tsx`, `(tabs)/reference.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 151 | `stagingTnm.stages.tnmIIA` | T1N1 ou T2N0 · M0 | T1N1 or T2N0 · M0 |
| 152 | `stagingTnm.stages.tnmIIB` | T2N1 ou T3N0 · M0 | T2N1 or T3N0 · M0 |
| 153 | `stagingTnm.stages.tnmIIIC` | Tout T · N3 · M0 | Any T · N3 · M0 |
| 154 | `stagingTnm.stages.tnmIV` | Tout T · Tout N · M1 | Any T · Any N · M1 |
| 155 | `reference.sec.ajcc_stages.r0k` | Stade IA | Stage IA |
| 156 | `reference.sec.ajcc_stages.r1k` | Stade IIA | Stage IIA |
| 157 | `reference.sec.ajcc_stages.r2k` | Stade IIB | Stage IIB |
| 158 | `reference.sec.ajcc_stages.r3k` | Stade IIIA | Stage IIIA |
| 159 | `reference.sec.ajcc_stages.r4k` | Stade IIIB | Stage IIIB |
| 160 | `reference.sec.ajcc_stages.r5k` | Stade IIIC | Stage IIIC |
| 161 | `reference.sec.ajcc_stages.r6k` | Stade IV | Stage IV |
| 162 | `reference.sec.subtypes.r3k` | HER2 enrichi | HER2-enriched |
| 163 | `reference.sec.subtypes.r4k` | Triple négatif | Triple-negative |

## Suspected source errors — translated, NOT corrected (FR left verbatim)

Per "log it, don't correct". Where the FR is a plain typo, the EN renders the evident meaning
and the row is marked **[VERIFY]**; nothing else is changed. All are also in `VERIFY_QUEUE.md`.

- **#5** `smc.eval.e4` — "Calcium émie" is a typo for "Calcémie". EN: "Serum calcium".
- **#6** `smc.treatment.t1` — "Dexaméthasone 10 mg IV/PO 4×/j — dose de charge puis 4 mg 4×/j"
  reads as a loading dose of 10 mg **four times a day**. The usual MSCC regimen is a single
  10 mg IV load, then 4 mg q6h (or 16 mg/day). Translated literally ("10 mg IV/PO QID — loading
  dose, then 4 mg QID").
- **#14 / #15** `hypercalcemia.eval.e1/e2` — the corrected-calcium formula
  `Ca + 0.8 × (4 − albumin)` is the **mg/dL + g/dL** form, but the next line's threshold is in
  **mmol/L** (3.5). The mmol/L form is `Ca + 0.02 × (40 − albumin g/L)`. Units mixed in the source.
- **#22** `hypercalcemia.treatment.t5` — "sarcélose" is a typo for "sarcoïdose". EN: "sarcoidosis".
- **#33** `pleural.warning` — "expectoration de vie" is a typo for "espérance de vie". EN: "life
  expectancy". The literal ("expectoration") would be meaningless.
- **#45** `thrombosis.warning` — "intervalle QT si apixaban": apixaban is not known to prolong QT.
- **#51** `sepsis.eval.e4` — French "PCR" here = *protéine C réactive*, so EN "CRP". (Rendering
  it as "PCR" would read as polymerase chain reaction.) "ECBU" → "urinalysis with urine culture".
- **#64** `pericardial.treatment.t3` — "Péricardectomie subxiphoïdienne": the subxiphoid procedure
  is usually a pericardial window / pericardiotomy, not a pericardiectomy. Translated literally.

Also worth a look (wording, not errors):
- **#30 / #34** pleurodesis efficacy "80–90%" (t2) vs "90% success at 1 month" (prognosis).
- **#31** `pleural.treatment.t3` — "drain pleural à domicile (PleurX) ou cathéter à domicile" lists
  the same thing twice. Literal EN: "home pleural drain (PleurX) or home catheter". Standard EN term:
  "indwelling pleural catheter (IPC)".
- **#12** `smc.prognosis` — "Si ambulatoire présent" rendered "If ambulatory at presentation".
- **#123** `iib.kp3` — "Si N1 : ganglion sentinelle puis curage si positif": SLNB for cN1 and routine
  ALND for a positive SLN predate Z0011 / AMAROS / SENOMAC. Translated literally.
- **#88** `iv.kp5` — routine brain-MRI screening in asymptomatic HER2+/TNBC MBC: guidelines are
  divided. Translated literally.

## Dead `tools.tsx` text that differed from what the screen shows (removed, not ported)

The displayed text is `tools_data.<id>.*`, unchanged by this batch. The removed fields held these
differing FR versions. If you want any of them, say which and I'll port them into `tools_data`
(FR + EN):

| tool | field | removed (dead) FR | currently displayed FR (`tools_data`) |
|---|---|---|---|
| brain-metastasis | subtitle | SRS vs WBRT · GPA Breast · Tucatinib HER2+ · T-DXd · LMC · Pénétrance BHE | SRS vs WBRT · GPA Breast · Tucatinib HER2+ |
| brca-pathway | title / subtitle / badge | Voie BRCA — PARP Inhibiteurs / gBRCA1/2 · Olaparib · Talazoparib · Cascade familiale · Risques cumulatifs / gBRCA+ | BRCA & PARP Inhibiteurs / Olaparib · Talazoparib · OlympiA · EMBRACA · Germinal vs Somatique / BRCA |
| olaparib-calculator | title / subtitle / badge | Olaparib Adjuvant — OlympiA / Éligibilité iPARP · gBRCA1/2 · TN et RH+/HER2- · pCR · CPS-EG · pT/pN / gBRCA+ | Olaparib Adjuvant / OlympiA · Éligibilité gBRCA · Dose · Durée · Effets secondaires / OlympiA |
| capecitabine-calculator | title / subtitle / badge | Capécitabine Post-Néoadjuvant / CREATE-X · CBCSG010 · HER2- non-pCR · Dose BSA + ajustement CrCl / non-pCR | Capécitabine Post-Néoadj. / CREATE-X · Non-pCR · Dose · BSA · Effets HFS / CREATE-X |
| tdm1-calculator | title / subtitle / badge | T-DM1 Adjuvant — KATHERINE / HER2+ non-pCR · iDFS HR 0,50 · 14 cycles · Surveillance thrombo/hépato / HER2+ | T-DM1 Adjuvant / KATHERINE · HER2+ · Non-pCR · Dose · Tolérance / KATHERINE |
| pembrolizumab-calculator | title / subtitle / badge | Pembrolizumab — KEYNOTE-522 / Triple Négatif stade II–III · pCR 64,8 % · EFS HR 0,63 · OS HR 0,66 / Triple Négatif | Pembrolizumab Adjuvant / KEYNOTE-522 · TNBC · pCR et non-pCR · irAE · Dose / KEYNOTE-522 |
| cardiotoxicity | subtitle / badge | LVEF · QTcF Fridericia · Ribociclib · T-DXd · Anthracyclines · HFA-ICOS · ESC 2022 / LVEF + QTc | Anthracyclines · HER2 · ECHO · FEVG · AI cardiaque · Prévention / Cœur |
| drug-interactions | subtitle / badge | CYP3A4 CDK4/6i · CYP2D6 Tamoxifène · QTc · Antifongiques · Antiépileptiques / CYP3A4/2D6 | CDK4/6i · PARP · HT · CYP3A4 · P-gp · Contre-indications / Interactions |
| radiotherapy | subtitle | FAST-Forward 26 Gy · START B · PMRT · Post-NAC · Boost · OAR · DIBH | Techniques · Volumes · Fractions · OAR · FAST-Forward · PMRT |
| followup-surveillance | subtitle | Calendrier par sous-type · HT prolongée MA.17R/ATLAS · Signaux alarme · Nutrition | Calendrier ESMO · Mammographie annuelle · Surveillance endocrinienne · Signaux d'alarme |
| adverse-effects | subtitle / badge | CDK4/6i · HT ostéoporose · T-DXd ILD · Pembro irAE · NCI-CTCAE v6 / Par agent | CDK4/6i · PARP · HER2 · HT · Chimio · Gestion pratique · Gradation / EI |
| breast-reconstruction | subtitle / badge | Immédiate vs différée · Implant vs DIEP/TRAM · Oncoplastie Gr I–IV · RT impact / Chirurgie | DIEP · Prothèse · Latissimus dorsi · Timing · RT · Résultats / Reconstruction |
| toxicity | subtitle / badge | 9 agents · Schéma de surveillance · NCI-CTCAE · Cardiaque, osseux, hématologique / Par traitement | Grader les effets selon NCI-CTCAE · Alertes grade 3-4 / Toxicité |
| stage-calculator | title / subtitle / badge | Classificateur de Stade TNM / AJCC 8e éd. · T+N+M → Stade I–IV automatique · Survie 5 ans · NCCN/ESMO / AJCC Stade | Classificateur TNM — Stade AJCC / T + N + M → Stade AJCC 8e · Survie à 5 ans · Recommandations / TNM |
| predict-breast | title / subtitle / badge | PREDICT Breast v3 / Pronostic 5 et 10 ans · Bénéfice thérapeutique · Cambridge BCSP · SG / SSP / PREDICT | PREDICT Breast / Bénéfice chimio/HT/HER2 · Survie à 5/10/15 ans · Grootes 2024 / PREDICT v3 |
| prognosis | subtitle / badge | SG et SSP à 5 et 10 ans selon stade et sous-type moléculaire · Données SEER / EBCTCG / 5-yr / 10-yr | SG et SSP à 5 et 10 ans · Stade · Sous-type · Traitement / Pronostic |
| rt-dose-calculator | badge | RT dosimétrie | RT Doses |

The other 16 tools' dead text was identical to `tools_data`.

## French string literals remaining in batch-5 files after this batch

**User-facing: none** (checker reports 0 for all six files).

**Not counted (DATA):** `urgency: 'Urgence absolue' | 'Urgence relative'` discriminant in
`oncology-emergency.tsx` (no accent / FR function word, so the checker does not see it either);
`prognosis5yr` `'~ NN %'` strings in `stage-calculator.tsx` (numbers only).

## Notes

- **#1 / #13 / #25 titles**: "Effusion Pleurale" (FR anglicism) → "Malignant Pleural Effusion";
  "Hypercalcémie Maligne" → "Hypercalcemia of Malignancy"; "SMC" → "MSCC".
- **`fr`** kept for fractions in "20 Gy/5 fr", matching `cdk46Calc.seq3detail` ("40.05 Gy/15 fr").
- **μl → μL** (SI capitalization) in #49.
- **"Antalgiques palier III"** → "WHO step III analgesics" (the palier = WHO analgesic ladder step).
- **"Tx N3 M0"** (#107 `iiicN3.nccn`) kept verbatim; here `Tx` means "any T", not the AJCC "cannot be assessed".
- check-i18n: no missing / orphaned keys; no new warnings (the 7 listed are pre-existing).

## Clinician rulings applied (2026-10-16) — FR and EN both

| # | key | ruling | FR (now) | EN (now) |
|---|---|---|---|---|
| 5 | `oncologyEmergency.smc.eval.e4` | 1 — typo | Calcémie, NFS, créatinine, ionogramme | Serum calcium, CBC, creatinine, electrolytes |
| 6 | `oncologyEmergency.smc.treatment.t1` | 2 | Dexaméthasone 10 mg IV en bolus, puis 4 mg toutes les 6 h (16 mg/j) | Dexamethasone 10 mg IV bolus, then 4 mg every 6 hours (16 mg/day) |
| 14 | `oncologyEmergency.hypercalcemia.eval.e1` | 3 — DECISION NEEDED (unit) | Calcium corrigé (mmol/L) = Ca mesuré + 0,02 × (40 – albumine g/L) — hypercalcémie si > 2,6 mmol/L | Corrected calcium (mmol/L) = measured Ca + 0.02 × (40 − albumin g/L) — hypercalcemia if > 2.6 mmol/L |
| 22 | `oncologyEmergency.hypercalcemia.treatment.t5` | 1 — hypercalcemia context | Corticoïdes si lymphome/sarcoïdose (dexaméthasone 4-8 mg/j) | Corticosteroids if lymphoma/sarcoidosis (dexamethasone 4–8 mg/day) |
| 33 | `oncologyEmergency.pleural.warning` | 1 — typo | Contre-indication pleurodèse si espérance de vie < 1 mois, trapped lung | Pleurodesis contraindicated if life expectancy < 1 month or trapped lung |
| 45 | `oncologyEmergency.thrombosis.warning` | 4 — attributed to apixaban itself → removed | Surveillance : hémorragie, thrombopénie (HIT) | Monitoring: bleeding, thrombocytopenia (HIT) |
| 51 | `oncologyEmergency.sepsis.eval.e4` | 5 — approved | (unchanged) | (unchanged — CRP) |
| 64 | `oncologyEmergency.pericardial.treatment.t3` | 6 | Fenêtre péricardique sous-xiphoïdienne si épanchement récidivant | Subxiphoid pericardial window if recurrent effusion |
| 123 | `stageCalculator.iib.kp3` | 7 — final review | cN0 : ganglion sentinelle ; si 1–2 GS positifs avec chirurgie conservatrice + RT du sein entier, le curage peut être omis (Z0011) ou remplacé par une RT axillaire (AMAROS) ; sinon curage axillaire | cN0: SLNB; if 1–2 positive SLNs with breast-conserving surgery + whole-breast RT, ALND can be omitted (Z0011) or replaced by axillary RT (AMAROS); otherwise ALND |
| — | glossary §3 | 8 | `3×/j`, `4×/j` | TID, QID (glossary v1.2) |
| — | `stageCalculator.pctSuffix` (new) | 9 — one-line display change | ' %' | '%' — `result.prognosis5yr.replace(' %', t('stageCalculator.pctSuffix'))` |
