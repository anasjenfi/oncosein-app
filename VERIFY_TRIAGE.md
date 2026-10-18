# VERIFY_TRIAGE — clinician decision sheet (2026-10-17)

Triage of VERIFY_QUEUE.md (81 SUSPECTED SOURCE ERROR + 29 DECISION NEEDED).
Most of these errors are ALREADY LIVE in the French app, not only in English.

How to use: change `[ ]` to `[x]` to approve the proposed fix as written,
`[-]` to reject, or write your own wording after "->". Then tell Claude Code:
"Apply every [x] item in VERIFY_TRIAGE.md to FR and EN, log each change,
commit, never push."

Confidence: C = Confirmed (label / primary publication), L = Likely,
S = Speculation (check before approving).

---

## TIER 1 — Dosing / toxicity management (patient-harm risk). Fix first.

- [x] T1.1 `geriatricBc` palbociclib "125 mg bid" -> "125 mg once daily, D1–21 q28d" (C)
  APPLIED d7868b7
- [x] T1.2 `tnbcHub` T-DXd "5,4 mg/kg q3j" -> "q3w" / FR "q3sem" (C)
  APPLIED d7868b7
- [x] T1.3 `her2Met` (3 cards) + `ctcae` (2 rows) T-DXd ILD -> "Grade 1: interrupt until resolved (resume same dose if resolved ≤ 28 days, else reduce one level). Grade ≥ 2: permanently discontinue + corticosteroids." Remove "reprise si résolution / 5,4 → 4,4 mg/kg after grade 2" (C, US/EU label)
  APPLIED d7868b7
- [x] T1.4 `recurrence` neratinib + capecitabine "HER2CLIMB/SUMMIT · capécitabine 1500 mg/m² × 2/j · Phase II" -> "NALA (phase III) · neratinib 240 mg/day + capecitabine 750 mg/m² BID D1–14 q21d" (C)
  APPLIED d7868b7
- [x] T1.5 `pembroCalc` "irAE grade ≥ 3 : arrêt définitif" -> "Grade 3: withhold + methylprednisolone 1–2 mg/kg/day; permanent discontinuation for grade 4, or grade 3 myocarditis / neurologic / ocular toxicity" (C, same as BATCH4 #12)
  APPLIED d7868b7
- [x] T1.6 `pembroCalc` pneumonitis "arrêt si grade ≥ 2" -> "Grade 2: withhold; permanently discontinue for grade 3–4 or recurrent grade 2" (C)
  APPLIED d7868b7
- [x] T1.7 `ctcae` irAE grade 2 "prednisone 1–2 mg/kg/j" -> "0.5–1 mg/kg/day" (C, BATCH4 #11)
  APPLIED d7868b7
- [x] T1.8 `ctcae` T-DM1 hepatotoxicity "5×LLN" -> "5×ULN" (FR "LSN") (C)
  APPLIED d7868b7
- [x] T1.9 `ctcae` T-DM1 thrombocytopenia "Grade 3 : 3,6 → 3,0" -> "Grade 3: hold until ≤ grade 1, resume same dose; grade 4: hold, then reduce one level" (L, label)
  APPLIED d7868b7
- [x] T1.10 `ctcae` ribociclib QTcF > 500 ms (two rows disagree) -> "QTcF > 500 ms: interrupt until < 481 ms, resume at the next lower dose; if it recurs, discontinue" (L, label)
  APPLIED d7868b7
- [x] T1.11 `ctcae` alpelisib grade 3 ladder -> use 300 → 250 → 200 mg/day consistently (C)
  APPLIED d7868b7
- [x] T1.12 `ctcae` capecitabine HFS grade 2 -> "1st occurrence: interrupt until grade 0–1, resume at 100%; 2nd: 75%; 3rd: 50%" (C, label)
  APPLIED d7868b7
- [x] T1.13 `pembroCalc` KEYNOTE-522 paclitaxel "hebdomadaire (3 sem/4)" -> "weekly × 12, no break" (C)
  APPLIED d7868b7
- [x] T1.14 `tnbcHub` oral vinorelbine "60–80 mg PO" -> "60–80 mg/m² PO weekly" (C)
  APPLIED d7868b7
- [x] T1.15 `recurrence` goserelin "implant q12m" -> "10.8 mg implant q12w" / FR "q12sem" (C)
  APPLIED d7868b7
- [x] T1.16 `cardiotox` ondansetron "> 32 mg IV" -> "> 16 mg IV (single dose)" to match the other row (C, FDA 2012)
  APPLIED d7868b7
- [x] T1.17 `brainMets` DepoCyte (withdrawn 2017) -> remove; MTX IT "15 mg" -> "12 mg" (C withdrawn / L dose)
  APPLIED d7868b7
- [x] T1.18 `tnbcHub` sacituzumab UGT1A1*28/*28 "débuter à 7,5 mg/kg" -> "no mandatory starting-dose reduction; monitor closely for neutropenia/diarrhea" (L, US label)
  APPLIED d7868b7
- [x] T1.19 `geriatricBc` olaparib "réduire à 200 mg bid si Hb < 9" -> "hold until recovery, resume 250 mg BID (1st level), 200 mg BID (2nd)" (L)
  APPLIED d7868b7
- [x] T1.20 `geriatricBc` "CDK4/6i débuter à 80 %" -> remove (no labeled 80% start dose) or reword "consider early dose reduction per tolerance" (L)
  APPLIED d7868b7
- [x] T1.21 `geriatricBc` "G-CSF systématique ≥ 65 ans toute chimio" -> "primary prophylaxis if regimen FN risk ≥ 20%, or 10–20% with age ≥ 65 as a risk factor (ASCO)" (C)
  APPLIED d7868b7
- [x] T1.22 `onc-emergency` fondaparinux 7.5 mg -> add "(< 50 kg: 5 mg; > 100 kg: 10 mg)" (C)
  APPLIED d7868b7
- [x] T1.23 Capecitabine renal rule, unify on 3 screens (`capeCalc`, `tnbcHub`, `geriatricBc`) -> "CrCl 30–50 mL/min: 75% of starting dose (e.g. 950 mg/m² BID if 1250); < 30: contraindicated" (C, label)
  APPLIED d7868b7
- [x] T1.24 `capeCalc` "radiosensibilisation 825 mg/m² × 2/j" vs `radiotherapy` "éviter" -> remove the radiosensitization line for breast; keep "avoid concurrent capecitabine with breast RT" (L)
  APPLIED d7868b7
- [x] T1.25 `brainMets` PCP prophylaxis -> "if ≥ 20 mg prednisone-equivalent for ≥ 4 weeks" (both lines) (L)
  APPLIED d7868b7

## TIER 2 — Wrong trial facts (efficacy / eligibility shown to clinicians)

- [x] T2.1 `tnbcHub` + `brcaPathway` DESTINY-Breast06 is HR+ only (TNBC excluded); DB04 included a small HR− cohort. Rewrite the TN cards accordingly (C)
  APPLIED 9985e1f
- [x] T2.2 `cdk46Met` MONARCH 3 "OS HR 0,75 (ESMO 2023, p = 0,0137)" -> "final OS HR 0.804 (NS; 66.8 vs 53.7 months)" to match trials screen (C)
  APPLIED 9985e1f
- [x] T2.3 `olaparibCalc` "absence de données OS monarchE" -> "monarchE OS: HR 0.842 (95% CI 0.722–0.981, p = 0.027) at 6.3 years median follow-up (ESMO 2025)"; drop "privilégier olaparib (OS démontrée)" or reword as both having OS benefit (C, ESMO 2025)
  APPLIED 9985e1f
- [x] T2.4 `recurrence` PALOMA-2 "OS HR 0,78" -> "final OS HR 0.956 (NS; 53.9 vs 51.2 months)" (C)
  APPLIED 9985e1f
- [x] T2.5 `recurrence` KEYNOTE-355 OS HR 0.67 -> 0.73 (CPS ≥ 10); `tnbcHub` "FDA étendu à CPS ≥ 1" -> "FDA approval: CPS ≥ 10" (C)
  APPLIED 9985e1f
- [x] T2.6 `recurrence` "fulvestrant + éverolimus (BOLERO-2)" -> "exemestane + everolimus (BOLERO-2)" (C)
  APPLIED 9985e1f
- [x] T2.7 `recurrence` elacestrant "SERM" -> "SERD" (C)
  APPLIED 9985e1f
- [x] T2.8 `cdk46Met` + `geriatricBc` EMERALD: remove OS claims ("OS HR 0,75", "OS 8,6 vs 5,0"); use "PFS HR 0.55 in ESR1-mutated (3.8 vs 1.9 months)" (C)
  APPLIED 9985e1f
- [x] T2.9 `cdk46Met` CAPItello-291 eligibility -> "PIK3CA, AKT1 or PTEN alteration" (C)
  APPLIED 9985e1f
- [x] T2.10 `recurrence` IMpassion130 "CPS ≥ 1" -> "PD-L1 IC ≥ 1% (SP142)" (C)
  APPLIED 9985e1f
- [x] T2.11 `recurrence` SOLAR-1 "après échec CDK4/6i" -> "few patients had prior CDK4/6i; post-CDK4/6i data: BYLieve" (C)
  APPLIED 9985e1f
- [x] T2.12 `recurrence` alpelisib toxicity -> "grade 3–4 hyperglycemia 36.6%, grade 3 rash ~10%" (C)
  APPLIED 9985e1f
- [x] T2.13 `her2Met` T-DXd "ILD grade ≥ 2 : 10,5 % / 12,1 %" -> "ILD any grade: 10.5% (DB03) / 12.1% (DB04)" (C)
  APPLIED 9985e1f
- [x] T2.14 `her2Met` tucatinib "diarrhée 41 % grade 3" -> "grade ≥ 3 diarrhea ~13%" (C)
  APPLIED 9985e1f
- [x] T2.15 `brainMets` HER2CLIMB -> "CNS-PFS HR 0.32; OS in brain-mets HR 0.58; overall OS HR 0.66" (C)
  APPLIED 9985e1f
- [x] T2.16 `pregnancyBc` POSITIVE -> "74% had ≥ 1 pregnancy, 64% ≥ 1 live birth"; remove "DFS HR 0,81"; ET interrupted after 18–30 months of ET, for up to 2 years, resumed after delivery/breastfeeding (fix tamoxifen card and `followup` table) (C)
  APPLIED 9985e1f
- [x] T2.17 `pregnancyBc` POEMS -> "4-yr DFS 89% vs 78%; 4-yr OS 92% vs 82%"; population ER/PR-negative (L)
  APPLIED 9985e1f
- [x] T2.18 `pembroCalc` + `tnbcHub` KEYNOTE-522 eligibility -> "T1c N1–2 or T2–4 N0–2"; TNBC definition "ER and PR < 1%" (C, ASCO/CAP 2020)
  APPLIED 9985e1f
- [x] T2.19 `tnbcHub` GeparNuevo -> "pCR 53.4% vs 44.2%; durvalumab 1.5 g q4w; significant iDFS and OS benefit"; remove "58% vs 41%" and "DFS pas significative" (C)
  APPLIED 9985e1f
- [x] T2.20 `tnbcHub` olaparib "Durée : 1–2 ans" -> "1 year" (C)
  APPLIED 9985e1f
- [x] T2.21 `capeCalc` CREATE-X TNBC "OS HR 0,41" -> "OS HR 0.52, DFS HR 0.58" (match tnbcHub) (C)
  APPLIED 9985e1f
- [x] T2.22 `geriatricBc` "ATAC : supériorité AI en OS" -> "AI superior in DFS; no significant OS difference (ATAC)" (C)
  APPLIED 9985e1f
- [x] T2.23 `radiotherapy` boost "réduit de 50 %" -> "~35% relative reduction (EORTC 22881, HR ≈ 0.65)" (L)
  APPLIED 9985e1f
- [x] T2.24 `radiotherapy` lupus/scleroderma -> "relative contraindication (caution)" (L)
  APPLIED 9985e1f
- [x] T2.25 `olaparibCalc` "42 % (HR 0,57)" -> "42% (HR 0.58)" (C)
  APPLIED 9985e1f
- [x] T2.26 `tdm1Calc` ExteNET "HER2+ RH+ HR−" -> "HER2+, benefit mainly in HR+" (C)
  APPLIED 9985e1f
- [x] T2.27 `followup` "V20 poumon > 20 Gy" -> "lung V20 > 30%" (L; confirm your house constraint, 20–30%)
  APPLIED 9985e1f
- [x] T2.28 `bone-mets` cinacalcet "si PTHrP élevé" -> remove (acts on PTH, not PTHrP) (C)
  APPLIED 9985e1f
- [x] T2.29 `brainMets` "WBRT focale" -> "focal RT" (C)
  APPLIED 9985e1f
- [x] T2.30 Quiz q11 T-DXd "toxicité cardiaque" -> "pulmonary (ILD)" (C)
  APPLIED 9985e1f
- [x] T2.31 BI-RADS 4C label -> "high suspicion (50–95%)" (C, ACR)
  APPLIED 9985e1f

## TIER 3 — Decisions only you can make

- [x] D1 Calcium unit: mmol/L (current) or mg/L (Moroccan labs) -> mmol/L
  APPLIED 8d42d17 (no text change: app already uses mmol/L)
- [x] D2 Hypercalcemia threshold: unify `bone-mets` 2.75 and emergency 2.6 -> 2.6 mmol/L (approved)
  APPLIED 8d42d17
- [x] D3 CTCAE neutropenia/platelet bands: CTCAE **v6.0 changed neutrophil grading**, so the "shifted" bands may be correct v6 values. Check the NCI v6.0 PDF, then align the management text to whichever version the app cites. (C that v6 changed; exact values NOT verified)
  APPLIED (verified: app uses CTCAE v6.0; label rules carry absolute counts — T7.9)
- [x] D4 Eribulin: show "1.23 mg/m² (eribulin, EU) = 1.4 mg/m² (mesylate, US)" everywhere (L)
  APPLIED 8d42d17
- [x] D5 Brain MRI screening in asymptomatic HER2+/TNBC MBC: keep as "consider" or remove (S)
  APPLIED 55d8953 (stageCalculator.iv.kp5: "may be considered (ESMO) — not routine (ASCO)")
- [x] D6 Stage IIB axilla text covers cN0 only; add a cN1 line? (your wording)
  APPLIED 55d8953 (stageCalculator.iib.kp5 cN1 line + screen)
- [x] D7 Zoledronic acid "CrCl > 35" (that is the 5 mg osteoporosis rule) -> use the 4 mg oncology renal table, not recommended < 30 (L)
  APPLIED 8d42d17
- [x] D8 Time-sensitive regulatory lines ("en attente EMA", "résultats 2025–2026", T-DXd HER2-low "AMM août 2023" -> EMA Jan 2023): update or delete (C for the Jan 2023 date)
  APPLIED 8d42d17
- [x] D9 monarchE Ki-67 ≥ 20% (`followup`): cohort 1 did not require it; FDA removed the restriction (L)
  APPLIED earlier (T6.41)
- [x] D10 Talazoparib CBC weekly × 3 months vs monthly (label) (L)
  APPLIED 55d8953 (brcaPathway nfsHebdomadaireLes3 -> monthly)
- [x] D11 Oktay protocol letrozole 5 mg/day throughout stimulation (L); SLNB fetal dose 5 mGy -> < 0.5 mGy (L)
  APPLIED 55d8953 (pregnancyBc letrozole255); fetal dose done in T6.79
- [x] D12 Unclear abbreviations: "MH", "DI", "J1 IRM", "Cap 1500 mg (BSA > 1,43)", "QT" = quadrantectomy
  APPLIED (MH/DI T7.10–T7.11, cap T7.15, "J1 IRM" 55d8953; "QT = quadrantectomy" no longer present)

## TIER 4 — Citations / wording (low risk, approve in bulk)

- [x] T4 (bulk) SOLO-1 -> OlympiA; TNT -> Nat Med 2018; denosumab -> study 20050136, Stopeck JCO 2010; LANDSCAPE -> Bachelot, Lancet Oncol 2013; OlympiAD/SOLO -> OlympiAD; Xofigo = radium-223 only (samarium-153 = Quadramet); OVERCOME = enalapril + carvedilol (not statin); NeoALTTO removed from TNBC platinum (use GeparSixto, CALGB 40603, BrighTNess); EVER-132 -> SASCIA / ASCENT-05; "monTrAL" -> monarcHER; RESPECT = adjuvant trastuzumab in older HER2+ (Sawaki, JCO 2020), not PET; PROMISE-GIM6 -> JAMA 2011 / JCO 2015; POSITIVE -> Partridge, NEJM 2023; Holmes MD JAMA 2005, Holick CN JCO 2008; WHEL is diet, PAL is lymphedema exercise; "AMM ESMO" -> "ESMO guideline"; T4d "mastectomie de propreté" -> "modified radical mastectomy"; PleurX duplicate; DB03 PFS HR 0.28 and CLEOPATRA OS HR 0.68 unified across screens.
  APPLIED 66d3b9d

## Sources for Confirmed items added after the queue
- monarchE OS: OncLive, Oct 17 2025 — HR 0.842 (0.722–0.981), p = .0273, median FU 76 months.
- MONARCH 3 final OS: Goetz, Ann Oncol 2024 — HR 0.804, NS.
- CTCAE v6 neutrophil change: "A paradigm shift in neutrophil adverse event grading" (PMC12558435, PMC12745037); NCI CTCAE v6 PDF.

---

## TIER 5 — Batch 11 (constants/ data files) — added 2026-10-17

Items pre-marked [x] repeat a fix you ALREADY approved above (same error in
another file); untick any you disagree with. Unmarked items are new.

### Same as already-approved items (pre-marked for consistency)
- [x] T5.1 Olaparib protocol "Durée : 2 ans / 24 cycles" -> "1 year (12 months)" (same as T2.20) (C)
  APPLIED aea09ae (clinicalTools.protocols.olaparibCycles "12 (1 an)", olaparibDuration "Durée : 1 an")
- [x] T5.2 Ribociclib ECG: "start only if QTcF < 450 ms; QTcF > 500 ms: interrupt, resume one dose level lower once ≤ 480 ms; if it recurs, discontinue" (same as T1.10) (C)
  APPLIED aea09ae (monitors.ecgQtcBaselineDetail: contradictory "450–480 ms" line removed; ecgD14Detail: > 500 ms rule; the 480–500 ms row left as is)
- [x] T5.3 Capecitabine HFS grade 2 "réduire 25 %" -> label rule as T1.12 (C)
  APPLIED aea09ae (protocols.capecitabineReduce, monitors.hfsDetail; grade 3 "suspendre" unchanged)
- [x] T5.4 Olaparib monitor "réduire si Hb < 9" -> as T1.19 (hold until recovery, resume 250 mg BID) (L)
  APPLIED aea09ae (monitors.anemiaReduceHb9; the "Hb < 9" trigger kept verbatim)
- [x] T5.5 T-DM1 "réduire si plaquettes < 75" -> as T1.9 (hold until ≥ 75, resume same dose; reduce only for grade 4) (L)
  APPLIED aea09ae (monitors.reducePlt75)
- [x] T5.6 "Arrêt si irAE grade ≥ 3" -> as T1.5 (withhold grade 3; permanent for grade 4 or selected grade 3) (C)
  APPLIED aea09ae (clinical.neo.pembroStop, full T1.5 wording incl. methylprednisolone 1–2 mg/kg/day)

### New
- [x] T5.7 CREATE-X "HR 0.61" -> "overall DFS HR 0.70, OS HR 0.59; TNBC DFS HR 0.58, OS HR 0.52" (C)
  APPLIED 9888cc1 (clinical.neo.capeBenefit)
- [x] T5.8 TN pCR branch "Olaparib adjuvant (OlympiA) : discuter" -> "Not applicable after pCR (OlympiA post-neoadjuvant eligibility = residual invasive disease)" (C)
  APPLIED 9888cc1 (clinical.neo.tnPcrOlaparib)
- [x] T5.9 Palbociclib + strong CYP3A4 inhibitors "× 5, CONTRE-INDIQUÉS" -> "AUC ↑ ~87%: avoid; if unavoidable, reduce palbociclib to 75 mg/day" (C, label)
  APPLIED 9888cc1 (monitors.palboInhibitorsDetail + new palbociclib-only label palboCyp3a4Inhibitors "ÉVITER (si inévitable : 75 mg/j)"; the shared cyp3a4Inhibitors label stays "CONTRE-INDIQUÉS" on the abemaciclib card (see T5.26))
- [x] T5.10 Palbociclib + inducers "efficacité -85 %" -> "exposure (AUC) -85%: avoid" (C)
  APPLIED 9888cc1 (monitors.palboInducersDetail)
- [x] T5.11 Palbociclib anemia "G3 (Hb 8–10)" -> "G2 (Hb 8–10); G3 = Hb < 8 g/dL" (C, CTCAE v5; L for v6)
  APPLIED 9888cc1 (monitors.palboAnemiaDetail)
- [x] T5.12 Ribociclib hepatotoxicity "G3 (3–20× LSN)" -> "G3 (> 5–20× ULN)" (C, CTCAE v5)
  APPLIED 9888cc1 (monitors.riboLftsDetail)
- [x] T5.13 Palbociclib grade 3 neutropenia "suspendre jusqu'à G1" -> "D1: hold, recheck within 1 week, resume same dose when ≤ grade 2 (ANC ≥ 1,000/mm³); D15 of cycles 1–2: continue current dose, recheck CBC on D22" (C, label)
  APPLIED 9888cc1 (monitors.palboNeutropeniaDetail; the recurrence ladder after G3 kept as is (see T5.25))
- [x] T5.14 Abemaciclib fever "antibioprophylaxie" -> "empiric antibiotics per febrile neutropenia protocol" (C)
  APPLIED 9888cc1 (monitors.abemaInfectionDetail)
- [x] T5.15 monarchE criteria -> "≥ 4 N+, or 1–3 N+ with grade 3 or tumor ≥ 5 cm (cohort 1); Ki-67 ≥ 20% counts only with 1–3 N+ (cohort 2)" (C)
  APPLIED 9888cc1 (clinical.neo.noteAbemaEligibility + hormStdAbema ("si N+ initial" -> monarchE criteria); hormOptAbema ("fortement recommandé si N+ ou haut risque Ki67") unchanged)
- [x] T5.16 Weekly paclitaxel premedication -> "dexamethasone 10 mg IV (taper per tolerance); famotidine 20 mg IV (ranitidine withdrawn 2020)" (C withdrawal / L dose)
  APPLIED 9888cc1 (protocols.dexamethasone20Iv -> dexamethasone10IvTaper; untranslated "Ranitidine 50 mg IV" -> new key famotidine20Iv)
- [x] T5.17 RT fibrosis -> "pentoxifylline 800 mg/day + vitamin E 1,000 IU/day (Delanian; + clodronate in PENTOCLO)" (L)
  APPLIED 9888cc1 (monitors.fibrosisDetail)
- [x] T5.18 Doxorubicin cumulative dose, unify "450–500" vs "≤ 360" -> "cardiotoxicity risk rises above 400 mg/m²; usual lifetime maximum 450–550 mg/m² (lower if mediastinal RT or other cardiotoxic drugs)" (L)
  APPLIED 9888cc1 (unified in 4 places: protocols.acCumDose, monitors.anthraMaxCum, drugDoses.doxo.monitoring.cumDose, ctcae.toxicities.doseCumulative360Mg -> doseCumulativeDoxo; cardiotox "Risque à 360 mg/m²" risk-table row left (a data point, not a maximum))
- [x] T5.19 Pembrolizumab monitoring, unify -> "before each cycle: LFTs, creatinine, glucose; TSH every 6 weeks" (L)
  APPLIED 9888cc1 (clinical.neo.pembroMonitor + monImmuno)
- [x] T5.20 Pembrolizumab + capecitabine -> "sequential; concurrent combination not evaluated in phase III" (L)
  APPLIED 9888cc1 (clinical.neo.pembroContSeq)
- [x] T5.21 DECISION: "(RCB II)" shown for every non-RCB III case -> show the actual RCB class computed (logic fix) ______
  APPLIED 55d8953 (clinical.ts: RCB I / II / III / not reported)
- [x] T5.22 DECISION: capecitabine note "cap 1500 mg per intake" vs code cap 3,000 mg -> which cap? ______ (S: no standard per-intake cap; BSA-based dosing)
  APPLIED (T7.2 + T7.15: no per-dose cap)
- [x] T5.23 Ribociclib QTcF 481–500 ms "resume at reduced 400 mg/day" -> "interrupt; resume at the SAME dose once ≤ 480 ms; if it recurs, resume one dose level lower" (L, label)
  APPLIED 9888cc1 (monitors.ecgD14Detail)
- [x] T5.24 Olaparib anemia trigger "Hb < 9 g/dL" -> "Hb < 8 g/dL: hold until recovery; resume 250 mg BID, then 200 mg BID; CBC monthly for the first 12 months" (L, label)
  APPLIED 9888cc1 (monitors.anemiaReduceHb9 -> anemiaHoldHb8; monthlyFirst6 -> monthlyFirst12 "Mensuel × 12 premiers mois"; quarterlyAfterM6 -> quarterlyAfterM12 "Trimestriel (après M12)"; protocols.olaparibCbc)
- [x] T5.25 NEW (found while applying T5.13): palbociclib neutropenia ladder "réduire 100 mg bid → 75 mg bid" -> "100 mg/day → 75 mg/day" (palbociclib is once daily, 125 → 100 → 75 mg/day) (C, label)
  APPLIED b2d5651 (monitors.palboNeutropeniaDetail: "réduire à 100 mg/j → 75 mg/j")
- [x] T5.26 NEW (found while applying T5.9): abemaciclib card reuses "Inhibiteurs CYP3A4 forts : CONTRE-INDIQUÉS" -> "avoid; if unavoidable, reduce abemaciclib to 100 mg BID (from 150) or 50 mg BID (from 100); avoid ketoconazole" (L, label)
  APPLIED b2d5651 (monitors.cyp3a4Inhibitors -> abemaCyp3a4Inhibitors "ÉVITER"; abemaInhibitorsDetail)
- [x] T5.27 Olaparib monitor: remove the quarterly CBC step "after month 12" (olaparib stops at 12 months) (C)
  APPLIED b2d5651 (olaparib monitor: "Trimestriel (après M12)" step removed (NFS + bilan hépatique, tolérance digestive) and its keys quarterlyAfterM12 / cbcLfts / giTolerance deleted; annual SMD/LAM step kept)

## TIER 6 — Full-app audit (every screen + all 6,528 English strings) — added 2026-10-17
Labels: C = Confirmed (label / trial / guideline), L = Likely, S = Speculation (verify before changing).
Each change applies to fr.ts AND en.ts. Key paths are given so Claude Code can find them.

### Already fixed (code / mechanical, commit d1e610c)
- [x] T6.0a NPI calculator: size typed in mm but formula used 0.2 × mm (score ×10 too high, almost every patient fell in "poor prognosis") -> 0.2 × cm; header text now says cm (C, Galea 1992)
- [x] T6.0b NPI nodal labels "N1-N3 (1-9 nodes)" / "N>3 (≥ 10)" -> score 2 = 1–3 nodes, 3 = ≥ 4 nodes (C)
- [x] T6.0c QuickDose widget Calvert had no CrCl cap -> capped at 125 mL/min like the main calculator (C)
- [x] T6.0d Capecitabine screen called missing keys common.showCriteria/hideCriteria (raw key shown) -> toolScreens.* ; French "× 2/j", CDK4/6 dose strings and "ex :" placeholders moved to translation keys; T-DM1 "J1 = J21" -> "J1 q21d"

### 6A — HIGH RISK (new, needs your approval) — fix first
- [x] T6.1 !! anatomopath.her2.d1 HER2 IHC 1+ "faint incomplete staining (< 10% of cells)" -> "> 10% of cells"; ≤ 10% = IHC 0 (ultralow) (C, ASCO/CAP 2023) — drives T-DXd eligibility
  APPLIED ae36354 (anatomopath.her2.d1)
- [x] T6.2 !! anatomopath.fish.r2/i2 ISH ratio ≥ 2.0 with < 4 copies called "amplified POSITIVE" -> ASCO/CAP 2018 group 2 = NEGATIVE unless concurrent IHC 3+ (C)
  APPLIED ae36354 (anatomopath.fish.i2, ISH group 3 row (ratio < 2.0, ≥ 6 copies) unchanged)
- [x] T6.3 anatomopath.her2.d2 IHC 2+ wording -> "weak-to-moderate complete membrane staining in > 10% of cells" (C)
  APPLIED ae36354 (anatomopath.her2.d2)
- [x] T6.4 !! quiz q12 T2N1M0 marks "Stage IIA" correct (QUIZ_CORRECT[11] = 0) -> IIB (index 1) + explanation; the app's own staging table says IIB (C, AJCC)
  APPLIED ae36354 (quiz.q12.exp, app/quiz.tsx QUIZ_CORRECT[11] 0 -> 1)
- [x] T6.5 !! tnbcHub.ui.incidenceDb04G12 T-DXd ILD "G1: continue · G2: HOLD + steroids" -> G1 interrupt (resume if resolved ≤ 28 d); G ≥ 2 PERMANENT discontinuation — as her2Met/ctcae already say (C, Enhertu label)
  APPLIED ae36354 (tnbcHub.ui.incidenceDb04G12)
- [x] T6.6 !! followup.ui.olaparibOlympiaGbrca12 "… / high-risk TNBC pCR" -> OlympiA excluded pCR; neoadjuvant patients eligible only if non-pCR (C)
  APPLIED ae36354 (followup.ui.olaparibOlympiaGbrca12)
- [x] T6.7 !! cdk46Met.result HER2+: "2nd line T-DM1 (EMILIA)… 3rd line+ T-DXd (DB-03)" -> 2nd line T-DXd (DB-03, superior to T-DM1); T-DM1 / tucatinib later (C)
  APPLIED ae36354 (cdk46Met.result.k2emeLigneHer2T, cdk46Met.result.k3emeLigneHer2Trastuzumab, key names unchanged (k2eme… now holds T-DXd, k3eme… holds HER2CLIMB / T-DM1))
- [x] T6.8 !! geriatricBc.ui.ganglionSentinelleSlnbStandard "SLNB: standard even at ≥ 70 (SOUND, INSEMA)" -> "SLNB can be omitted at ≥ 70 if cT1 cN0 HR+/HER2− (SOUND, INSEMA; Choosing Wisely)" — the detail line under it already says this (C)
  APPLIED ae36354 (geriatricBc.ui.ganglionSentinelleSlnbStandard)
- [x] T6.9 imagingGuide.sentinel.d6 "ALND if ≥ 2 positive SLN" (l6 says "> 2") -> ALND if ≥ 3 positive SLN (Z0011) (C)
  APPLIED ae36354 (imagingGuide.sentinel.d6)
- [x] T6.10 KEYNOTE-522 shown as requiring PD-L1 CPS ≥ 10: clinical.tx.tn.targetedDNoPembro, maleBc.sections.pronosticMoinsFavorableTraitement, maleBc.sections.acTOuFec -> "regardless of PD-L1" (C)
  APPLIED ae36354 (clinical.tx.tn.targetedDNoPembro, maleBc.sections.pronosticMoinsFavorableTraitement, maleBc.sections.acTOuFec)
- [x] T6.11 TNBC non-pCR after KEYNOTE-522 omits continuing pembrolizumab: reference.nccn.s3.i2, sousTypes.tnbc.x3 -> "continue pembrolizumab × 9 (+ capecitabine or olaparib if gBRCA)" (C)
  APPLIED ae36354 (reference.nccn.s3.i2, sousTypes.tnbc.x3)
- [x] T6.12 reference.nccn.s3.i3 "Systematic tumor BRCA testing" -> germline BRCA testing (C)
  APPLIED ae36354 (reference.nccn.s3.i3)
- [x] T6.13 ctcae capecitabine ladders "1,250 → 1,000 → 825 mg/m²" (k1250MgM, k1250MgM2, k1250MgM3) -> 100% → 75% → 50% (1,250 → 950 → 625); HFS row on the same screen already uses 75/50 (C, Xeloda label)
  APPLIED ae36354 (ctcae.toxicities.k1250MgM, ctcae.toxicities.k1250MgM2, ctcae.toxicities.k1250MgM3)
- [x] T6.14 Abemaciclib diarrhea: clinicalTools.monitors.abemaDiarrheaDetail "G4 permanent discontinuation", ctcae k150Mg2J2 "Grade 3 resolved < 24 h: continue", geriatricBc monarcheAdjuvantNHaut "reduce if grade ≥ 2" -> label: G2 not resolving in 24 h: hold until ≤ G1, same dose; recurrent G2 or G3–4: hold, resume one level lower (C)
  APPLIED ae36354 (clinicalTools.monitors.abemaDiarrheaDetail, ctcae.toxicities.k150Mg2J2, geriatricBc.ui.monarcheAdjuvantNHaut)
- [x] T6.15 clinicalTools.monitors.riboLftsDetail "G1–2: continue" -> G2: interrupt until ≤ baseline grade, resume same dose (recurrent: lower); G3 interrupt, resume lower; G4 discontinue. Same family: ctcae grade3Pause600 "G3 hold → 600 mg" -> resume at next lower dose (C, Kisqali label)
  APPLIED ae36354 (clinicalTools.monitors.riboLftsDetail, ctcae.toxicities.grade3Pause600, grade3Pause600 is the ribociclib row of the CTCAE hepatotoxicity card; G2 rule added from the same label)
- [x] T6.16 T-DM1 early-breast-cancer rules in tdm1Calc.compute (interruptionSiPlaquettes75, repriseADoseReduite, palier1SiGrade, hepatotoxiciteAsatAlatAvant, her2Met asatAlatAvantChaque) -> platelets 25–< 75k: hold until ≥ 75k, SAME dose; < 25k: hold then reduce; AST/ALT G2: no change; G3: hold until ≤ G1 then reduce; G4: stop (L, Kadcyla EBC label) — consistent with approved T1.9
  APPLIED ae36354 (tdm1Calc.compute.interruptionSiPlaquettes75, tdm1Calc.compute.repriseADoseReduite, tdm1Calc.compute.palier1SiGrade, tdm1Calc.compute.hepatotoxiciteAsatAlatAvant, her2Met.secondlineher2pos.asatAlatAvantChaque, her2Met.firstlineher2pos.asatAlatAvantChaque (incidence only, no rule) unchanged)
- [x] T6.17 drugInteractions.urg.u5 "T-DXd + strong CYP3A4 inhibitors → accelerated ILD, avoid absolutely" -> no dose adjustment required per label; monitor (L)
  APPLIED ae36354 (drugInteractions.urg.u5r, drugInteractions.urg.u5a, title u5t still sits in the 'Life-Threatening Interactions' list)
- [x] T6.18 cardiotox statins "cardioprotective (PREVENT study)" -> PREVENT negative; STOP-CA (2023) positive (C)
  APPLIED ae36354 (cardiotox.ui.statinesEffetCardioprotecteurDocumente)
- [x] T6.19 recurrence "Anti-HER2 + ET prolongs PFS (BOLERO-1, EGF104900)" -> TAnDEM, eLEcTRA, EGF30008, PERTAIN (C)
  APPLIED ae36354 (recurrence.recurrence.combinaisonAntiHer2Ht)
- [x] T6.20 cdk46Met fulvestrant "2 injections × 2.5 mL" -> 2 × 5 mL (C)
  APPLIED ae36354 (cdk46Met.secondlinedrugs.injectionFulvestrantSiteFessier)
- [x] T6.21 radiotherapy post-NAC "cN+ → ypN0: nodal RT, proven benefit" / "PMRT recommended even if ypN0" -> NSABP B-51: no benefit of regional RT for cN1 → ypN0 (C trial; L wording)
  APPLIED ae36354 (radiotherapy.ui.rtSeinRtGanglionnaire, radiotherapy.ui.irradiationRegionaleRecommandeeEsmo, radiotherapy.ui.cnInitialementPmrtRecommandee)
- [x] T6.22 geriatricBc abemaciclib "Monitor creatinine (often reduced)" -> abemaciclib RAISES creatinine (tubular secretion, not true GFR loss) (C)
  APPLIED ae36354 (geriatricBc.ui.monarcheAdjuvantNHaut (same key as T6.14))
- [x] T6.23 drugDoses.carbo.dose "AUC 2 weekly (neoadjuvant TNBC)" -> AUC 1.5 weekly or AUC 5 q3w (KEYNOTE-522) (C)
  APPLIED ae36354 (drugDoses.carbo.dose)
- [x] T6.24 pregnancyBc 5-FU "avoid in T1 (antifolate)" -> pyrimidine analog (C wording)
  APPLIED ae36354 (pregnancyBc.ui.composantDuProtocoleFec)

### 6B — Same rule you already approved, still old text elsewhere (pre-marked: approve as a block)
- [x] T6.25 Ribociclib QTcF (T1.10 / T5.23): reference.esmo.s3.i3, adverseEffects.ribo.alert + r1m, cardiotox.ui.mesurerLEcgBasal / reduireDoseD1 / siQtcf500Ms, cdk46Met qtc480MsSuspendre / qtc480MsPause, ctcae pauseRibociclibCorrigerElectrolytes, recurrence surveillanceQtcSiRibociclib (schedule -> baseline, C1 D14, C2 D1)
  APPLIED 511129c (reference.esmo.s3.i3, adverseEffects.ribo.alert, adverseEffects.ribo.r1m, cardiotox.ui.mesurerLEcgBasal, cardiotox.ui.reduireDoseD1, cardiotox.ui.riboQtc500Action (new), cardiotox.ui.riboQtc500Detail (new), cdk46Met.firstlinedrugs.qtc480MsSuspendre, cdk46Met.secondlinedrugs.qtc480MsPause, ctcae.toxicities.pauseRibociclibCorrigerElectrolytes, recurrence.recurrence.surveillanceQtcSiRibociclib; app/cardiotoxicity.tsx > 500 ms row now uses riboQtc500Action / riboQtc500Detail (unused ouAllongement60Ms removed); cardiotox "Cycle 1 J15" / "Puis chaque 2 cycles" schedule rows not listed, unchanged)
- [x] T6.26 monarchE iDFS + OS HR 0.842 (T2.3): reference.esmo.s4.i3, protocoles.tgt.abe.note, clinical.tx.lumBNeg.parpD5 "no OS data"
  APPLIED 511129c (reference.esmo.s4.i3, protocoles.tgt.abe.note, clinical.tx.lumBNeg.parpD5)
- [x] T6.27 OlympiA iDFS HR 0.58 (T2.25): clinical.tx.tn.targetedDbrca
  APPLIED 511129c (clinical.tx.tn.targetedDbrca)
- [x] T6.28 Pembro + capecitabine sequential (T5.20): clinical.tx.neoadj.tnD6
  APPLIED 511129c (clinical.tx.neoadj.tnD6)
- [x] T6.29 Capecitabine HFS rule (T1.12): clinical.neo.capeReduce; ctcae pauseObligatoireReduire2 "reduce by 2 levels"
  APPLIED 511129c (clinical.neo.capeReduce, ctcae.toxicities.pauseObligatoireReduire2; grade 3: resume at 75% then 50% (label))
- [x] T6.30 Palbo/abema neutropenia resume at ≤ G2 (T5.13): monitors.palboPltDetail, abemaNeutropeniaDetail; cdk46Met doseHoldSiPlaquettes / doseHoldSiPnn grade wording
  APPLIED 511129c (clinicalTools.monitors.palboPltDetail, clinicalTools.monitors.abemaNeutropeniaDetail, cdk46Met.firstlinedrugs.doseHoldSiPlaquettes, cdk46Met.secondlinedrugs.doseHoldSiPnn)
- [x] T6.31 Weekly paclitaxel premed dexamethasone 10 mg IV + famotidine (T5.16): drugDoses.ptxHeb.cautions.premed, drugDoses.ptxQ3.cautions.premed (ranitidine)
  APPLIED 511129c (drugDoses.ptxHeb.cautions.premed, drugDoses.ptxQ3.cautions.premed; q3w paclitaxel keeps dexamethasone 20 mg (only ranitidine replaced))
- [x] T6.32 T-DM1 thrombocytopenia (T1.9): drugDoses.tdm1.cautions.thrombocytopenia34
  APPLIED 511129c (drugDoses.tdm1.cautions.thrombocytopenia34)
- [x] T6.33 CYP3A4 "avoid / reduce" not "contraindicated" (T5.9 / T5.26): drugDoses.palbo.cautions.cyp3a4, drugDoses.olap.cautions.cyp3a4 (olaparib 100 mg BID strong / 150 mg BID moderate), drugInteractions.urg.u3a / u4a, drugInteractions.cyp3a4.i3e "AUC × 3.7" -> ~+87%, abemaAlert both steps
  APPLIED 511129c (drugDoses.palbo.cautions.cyp3a4, drugDoses.olap.cautions.cyp3a4, drugInteractions.urg.u3a, drugInteractions.urg.u4a, drugInteractions.cyp3a4.i3e, drugInteractions.cyp3a4.abemaAlert)
- [x] T6.34 Pembrolizumab TSH every 6 weeks (T5.19): drugDoses.pembro.monitoring.thyroid, recurrence nfsAvantChaqueCycle "every 3 months"
  APPLIED 511129c (drugDoses.pembro.monitoring.thyroid, recurrence.recurrence.nfsAvantChaqueCycle)
- [x] T6.35 Alpelisib wording (T2.11): drugDoses.alpel.indication
  APPLIED 511129c (drugDoses.alpel.indication)
- [x] T6.36 Sacituzumab UGT1A1 no mandatory reduction (T1.18): drugDoses.sacitu.cautions.ugt1a1
  APPLIED 511129c (drugDoses.sacitu.cautions.ugt1a1)
- [x] T6.37 Zoledronic acid renal table, not recommended < 30 (D7): drugDoses.zol.monitoring.creatinine "< 35"
  APPLIED 511129c (drugDoses.zol.monitoring.creatinine)
- [x] T6.38 Olaparib CBC monthly × 12 (T5.24): protocoles.tgt.ola.note "× 6 months"
  APPLIED 511129c (protocoles.tgt.ola.note)
- [x] T6.39 MSCC dexamethasone 10 mg bolus then 4 mg q6h (ruling 2): quiz.q7.exp "QID"
  APPLIED 511129c (quiz.q7.exp)
- [x] T6.40 irAE grade 2 prednisone 0.5–1 mg/kg (T1.7): adverseEffects.irae.a2
  APPLIED 511129c (adverseEffects.irae.a2)
- [x] T6.41 monarchE criteria (T5.15): quiz.q9, trials.luminal.monarche.res, clinical.neo.hormOptAbema, followup abemaciclibMonarcheRhHer2 "N+, Ki-67 ≥ 20%"
  APPLIED 511129c (quiz.q9.o2, quiz.q9.exp, trials.luminal.monarche.res, clinical.neo.hormOptAbema, followup.ui.abemaciclibMonarcheRhHer2)
- [x] T6.42 Loperamide at first loose stool, not prophylactic (label): adverseEffects.abema.alert, cdk46Met loperamidePreventifDes1ere (×2)
  APPLIED 511129c (adverseEffects.abema.alert, cdk46Met.firstlinedrugs.loperamidePreventifDes1ere, cdk46Met.secondlinedrugs.loperamidePreventifDes1ere; also protocoles.tgt.abe.note (edited under T6.26))
- [x] T6.43 KEYNOTE-355 not "522/355" in metastatic lines: clinical.tx.meta.tnD2, cdk46Met tripleNegatifChimiotherapiePembrolizumab
  APPLIED 511129c (clinical.tx.meta.tnD2, cdk46Met.result.tripleNegatifChimiotherapiePembrolizumab)
- [x] T6.44 BI-RADS 4C = 50–95%: reference.sec.birads, clinical.birads.management4c
  APPLIED 511129c (reference.sec.birads.r6r, clinical.birads.management4c)
- [x] T6.45 Capivasertib only if PIK3CA/AKT1/PTEN altered: cdk46Met siEsr1NonMute, siEsr1MuteElacestrant
  APPLIED 511129c (cdk46Met.result.siEsr1NonMute, cdk46Met.result.siEsr1MuteElacestrant)
- [x] T6.46 Pembrolizumab only CPS ≥ 10 in metastatic: tnbcHub k1lGbrcaPdL1 "2L … or Pembro + Chemo"
  APPLIED 511129c (tnbcHub.ui.k1lGbrcaPdL1)
- [x] T6.47 Internal number mismatches: her2Met DB04 HR− OS 0.46 -> 0.48; ASCENT OS 0.59 -> 0.48 (brcaPathway, her2Met); tnbcHub olaparib eligibility "stage III" -> ≥ pT2 or ≥ pN1; geriatricBc capecitabine "CrCl < 60" -> < 50; tnbcHub "test TROP-2" (same screen says not required)
  APPLIED 511129c (her2Met.result.osHr046, brcaPathway.result.sacituzumabGovitecanAscentEn, her2Met.result.tn2emeLigneSacituzumab, tnbcHub.ui.eligibiliteTnGbrca12, geriatricBc.ui.utiliserCockcroftGaultAvec, tnbcHub.ui.decisionDe1ereLigne)

### 6C — Trial facts / citations / wording (low risk, approve in bulk)
- [x] T6.48 reference.esmo.s2.i4 "(MAIA)" -> postMONARCH (C)
  APPLIED d79d810 (reference.esmo.s2.i4)
- [x] T6.49 reference.nccn.s0.i1 / sousTypes.genomic.i1 "RS < 26 → no chemo" -> add: premenopausal ≤ 50 with RS 16–25 may benefit (TAILORx) (C)
  APPLIED d79d810 (reference.nccn.s0.i1, sousTypes.genomic.i1)
- [x] T6.50 reference.nccn.s1.i3 / sousTypes.lumBm capecitabine for Luminal B residual disease -> TNBC only (C)
  APPLIED d79d810 (reference.nccn.s1.i3, sousTypes.lumBm.x4)
- [x] T6.51 APHINITY: targetedDNodePos "1.6% at 6 years in N+" -> 87.9% vs 83.4%; trials.her2.aphinity 6-yr ITT -> 90.6% vs 87.8% (C / L)
  APPLIED d79d810 (clinical.tx.her2plus.targetedDNodePos, trials.her2.aphinity.res)
- [x] T6.52 clinical.neo.tdm1Dose "14 cycles (about 14 months)" -> ≈ 42 weeks (C)
  APPLIED d79d810 (clinical.neo.tdm1Dose)
- [x] T6.53 Pembro "× 9 cycles (~1 year)": protocoles.chemo.kn.c3p, sousTypes.tnbc.x2 -> 9 cycles ≈ 27 weeks (≈ 1 year incl. neoadjuvant) (C)
  APPLIED d79d810 (protocoles.chemo.kn.c3p, sousTypes.tnbc.x2)
- [x] T6.54 searchIndex: evero "BOLERO-3" -> BOLERO-2; predict-breast "v2.2" -> v3; marget "FCyRn" -> FcγR; predictBreast.refText add Grootes 2024 (C)
  APPLIED d79d810 (searchIndex.evero.subtitle, searchIndex.predict-breast.title, searchIndex.marget.subtitle, predictBreast.refText, PREDICT citation given without volume/pages (verify: NPJ Breast Cancer 2024))
- [x] T6.55 monitors.abemaInducersDetail "reduce efficacy" -> reduce exposure (C)
  APPLIED d79d810 (clinicalTools.monitors.abemaInducersDetail)
- [x] T6.56 trials.brca.embraca "better hematologic toxicity" -> more anemia (G3–4 ~39%) (C)
  APPLIED d79d810 (trials.brca.embraca.res)
- [x] T6.57 sousTypes.her2low.p2 DB04 "doubling of survival" -> PFS nearly doubled; OS HR 0.64 (C)
  APPLIED d79d810 (sousTypes.her2low.p2)
- [x] T6.58 quiz.q8.o1 "40 Gy / 15 fx (FAST-Forward)" -> START B (C)
  APPLIED d79d810 (quiz.q8.o1)
- [x] T6.59 drugInteractions.cyp2d6.r6e venlafaxine "SSRI" -> SNRI (C)
  APPLIED d79d810 (drugInteractions.cyp2d6.r6e)
- [x] T6.60 PALOMA-3 PFS HR 0.53 -> 0.46 (L)
  APPLIED d79d810 (cdk46Met.secondlinedrugs.pfsHr053)
- [x] T6.61 her2Met "IHC 2+ FISH− ≈ 40% of breast cancers" -> HER2-low (1+ and 2+/ISH−) ≈ 45–55% (L)
  APPLIED d79d810 (her2Met.result.her2LowEntiteRedefinie)
- [x] T6.62 NALA loperamide "4 mg QID × 14 d" -> 4 mg TID d1–14, then BID d15–56 (L, Nerlynx label)
  APPLIED d79d810 (her2Met.thirdpluslineher2pos.loperamideProphylactiqueSemaines1)
- [x] T6.63 boneMets denosumab "D1, D8 loading" for SRE prevention -> no loading (D8/D15 only for hypercalcemia) (L); stop -> bisphosphonate ~4 weeks after last 120 mg dose (L)
  APPLIED d79d810 (boneMets.ui.k1ereInjectionD1J8, boneMets.ui.arretDenosumabSansRelais)
- [x] T6.64 tucatinib QTc monitoring / baseline ECG (cardiotox) -> not required per label (L)
  APPLIED d79d810 (cardiotox.ui.nonRequisRcp (new), cardiotox.ui.surtoutSiFacteursDe, cardiotox.ui.mesurerLEcgBasal, app/cardiotoxicity.tsx tucatinib baseline-ECG row now shows nonRequisRcp; unused cardiotox.ui.recommande removed; the tucatinib QTc card itself (title, > 500 ms row) unchanged)
- [x] T6.65 Pembrolizumab skin G3 "permanent discontinuation" -> G3 withhold, G4/SJS-TEN discontinue (L)
  APPLIED d79d810 (followup.ui.toxiciteCutaneeGrade3)
- [x] T6.66 Tucatinib triplet listed as FIRST line (her2Met.firstlineher2pos) -> HER2CLIMB was after trastuzumab/pertuzumab/T-DM1 (L)
  APPLIED d79d810 (her2Met.firstlineher2pos.activiteIntracranienneDemontreeHer2climb, her2Met.firstlineher2pos.aConsidererEnPriorite, text only: the tucatinib card still appears in the first-line list when brain metastases = yes (code logic unchanged))
- [x] T6.67 Loperamide "prophylactic" with pertuzumab (her2Met) -> treat when it occurs (L)
  APPLIED d79d810 (her2Met.firstlineher2pos.diarrheeLoperamidePreventifSous)
- [x] T6.68 brainMets T-DXd "second line after tucatinib" -> DESTINY-Breast12 supports T-DXd with brain mets (L)
  APPLIED d79d810 (brainMets.ui.destinyBreast03OrrIntracranienne)
- [x] T6.69 brcaPathway BRCA2 risk "45–65%" -> ~69% by 80; BRCA2 "HR+ 50%" -> ~70–80%; contralateral "3–4%/yr" -> ~2%/yr (L, Kuchenbaecker 2017)
  APPLIED d79d810 (brcaPathway.riskitems.cancerDuSeinRisque2, brcaPathway.riskitems.phenotypeTumoralBrca2Souvent, brcaPathway.riskitems.cancerDuSeinContro)
- [x] T6.70 brcaPathway olaparib "combined with capecitabine … beyond trastuzumab in parallel" -> concurrent use not studied; HER2+ excluded (L)
  APPLIED d79d810 (brcaPathway.result.peutEtreCombineA)
- [x] T6.71 BRCA2 men "annual breast MRI from 40" vs "annual mammography" -> clinical exam from 35, consider mammography (L)
  APPLIED d79d810 (brcaPathway.result.hommeBrca2IrmMammaire)
- [x] T6.72 tdm1Calc "actual body weight if ≤ 100 kg" -> actual body weight, no cap (L); KATHERINE OS "ESMO 2023" -> SABCS 2023 / NEJM 2025 (L)
  APPLIED d79d810 (tdm1Calc.compute.pasDePreparationBsa, tdm1Calc.compute.survieGlobaleA7, tdm1Calc.compute.katherineVonMinckwitzEt, tdm1Calc.compute.survieGlobaleA72, tdm1Calc.compute.katherineVonMinckwitzEt2, NOTE: the main dose calculator still caps T-DM1 at 360 mg (capMg: 360 = 100 kg) in constants/clinical-tools.ts — code not changed)
- [x] T6.73 breastRecon inflammatory BC "MRM possible … ≥ 2 years" -> MRM is standard; delayed reconstruction (no fixed 2-year rule) (L)
  APPLIED d79d810 (breastRecon.ui.mastectomieDePropretePossible)
- [x] T6.74 GeparNuevo nab-paclitaxel "×8" -> ×12; ASCENT eligibility "≥ 2 prior lines" -> ≥ 2 prior systemic therapies, ≥ 1 metastatic (L)
  APPLIED d79d810 (tnbcHub.ui.durvalumab750MgQ2w, tnbcHub.ui.eligibiliteAscent2Lignes, drugDoses.sacitu.indication)
- [x] T6.75 pembroCalc "EMA approval 2021" -> 2022 (L); followup IDEAL "JCO 2019" -> JNCI 2018 (L)
  APPLIED d79d810 (pembroCalc.compute.keynote522SchmidEt, followup.ui.pasDeDifferenceSignificative, IDEAL citation lives in followup.ui.pasDeDifferenceSignificative ('J Clin Oncol 2019'))
- [x] T6.76 oncologyEmergency.sepsis.t2 vancomycin "1 g BID" -> 15–20 mg/kg q8–12 h (L)
  APPLIED d79d810 (oncologyEmergency.sepsis.treatment.t2)
- [x] T6.77 rtDose START B "≥ 50 y", FAST-Forward "postmenopausal" -> no such trial restriction (L); radiotherapy "whole-breast RT REQUIRED, not optional" -> omission acceptable ≥ 65–70 low-risk HR+ on ET (PRIME II) (L)
  APPLIED d79d810 (rtDose.p2.ind, rtDose.p3.ind, radiotherapy.ui.rtDuSeinEntier)
- [x] T6.78 capeCalc "anthracycline ± taxane in 74% … all had taxanes" contradicts itself (L); C9 neratinib after T-DM1 not studied in ExteNET (L); Luminal B "NAC if ≥ 2 cm" (L)
  APPLIED d79d810 (capeCalc.capecitabine.createXAnthracyclineTaxane, clinical.neo.noteNeratinib, reference.nccn.s1.i2, sousTypes.lumBm.x3, CREATE-X wording made non-contradictory without a percentage; 'C9' = clinical.neo.noteNeratinib (only neratinib-after-T-DM1 text); Luminal B NAC reworded in reference.nccn.s1.i2 + sousTypes.lumBm.x3 (no wording was given in the item))
- [x] T6.79 pregnancyBc 99mTc SLNB "fetal dose 5 mGy" -> ≤ 0.05 mGy (L)
  APPLIED d79d810 (pregnancyBc.ui.bleuPatenteIsosulfanBlue)

### 6D — Questions only you can answer
- [x] T6.80 "MH" in your French source (followup examenNeurologiqueSiAntecedent, hticMhSymptomatic) — brain metastases (MC)? ______
- [x] T6.81 "DI" in recurrence contreIndiqueSiDi (alpelisib) — insulin-dependent diabetes? ______
- [x] T6.82 Geriatric title "≥ 60 years" vs ≥ 65 everywhere else ______
- [x] T6.83 Zoledronic acid adjuvant 3 years vs 5 years (two screens) ______
- [x] T6.84 Heart dose constraints: clinicalTools "V30 < 10%, MHD < 2 Gy" vs radiotherapy "Dmean < 4–8 Gy" — which one? ______
- [x] T6.85 Sources still cite "ANAM/SMSM 2022" (reference.sourcesText) — keep or remove? ______
  see T7.19
- [x] T6.86 tnbcHub capecitabine "cap 1500 mg per intake" = same question as T5.22 ______
- [x] T6.87 S: CTCAE grade thresholds labelled "v6" (ANC G4 < 100; platelets G3 50–10k) differ from v5 — check against the official v6.0 table before release ______
- [x] T6.88 S: CREATE-X HR+ subgroup "HR 0.79 (0.58–1.08)" and PROMISE "pregnancy 10% vs 2%" — verify against the papers ______
- [x] T6.89 BRCA MRI from age 30 (INCa) vs 25 (NCCN) — keep INCa? ______

## TIER 7 — Leftovers + 6D answers (approved in chat 2026-10-17: "approve all as recommended")
All pre-marked [x]. Apply in fr.ts AND en.ts (and code where stated). C = Confirmed, L = Likely.

### Code
- [x] T7.1 constants/clinical-tools.ts line ~205: delete `capMg: 360` on T-DM1 — label doses 3.6 mg/kg actual body weight, no maximum (C, Kadcyla label)
  APPLIED 205b4a8 (constants/clinical-tools.ts: capMg 360 removed from T-DM1)
- [x] T7.2 constants/clinical-tools.ts: remove all BSA-based capMg values (doxorubicin 120, epirubicin 200, docetaxel 200, paclitaxel 200, capecitabine 3000). Show the full computed dose and add a note key under the dose result: "Full weight-based dose recommended in obesity (ASCO); any cap is a clinician decision" (C, ASCO obesity dosing guideline). Keep the Calvert CrCl cap of 125 (different rule). Remove the then-unused cappedAt key only if nothing else uses it. Covers T5.22.
  APPLIED 205b4a8 (capMg removed from doxorubicin 120, epirubicin 200, docetaxel 200 (×5), paclitaxel 200, capecitabine 3000 and from the ProtocolDrug type + compute code; new key clinicalTools.dose.obesityNote shown under the dose table (app/dose-calculator.tsx); clinicalTools.dose.cappedAt removed (no other use); Calvert CrCl 125 cap kept; also keyed the hardcoded 'fixe' badge (toolScreens.fixedShort). Covers T5.22)
- [x] T7.3 app/quiz.tsx: nothing — already done in T6.4 (verify QUIZ_CORRECT[11] = 1)
  APPLIED 205b4a8 (verified: app/quiz.tsx QUIZ_CORRECT[11] = 1 (since ae36354); no change)

### HER2 ISH table (anatomopath.fish) (C, ASCO/CAP 2018)
- [x] T7.4 r3/i3 (ratio < 2.0, ≥ 6 copies = group 3) -> "IHC 3+: POSITIVE · IHC 2+: recount by a second observer — POSITIVE if still group 3 · IHC 0–1+: NEGATIVE"
  APPLIED 00c7e59 (anatomopath.fish.i3 (group 3 rule by IHC))
- [x] T7.5 add a missing row for group 4: "HER2/CEP17 ratio < 2.0 AND HER2 copies ≥ 4 and < 6 signals/cell" -> "NEGATIVE unless concurrent IHC 3+ (with comment)". Existing r4 (< 4 copies) becomes group 5, NEGATIVE. Add the row in the screen code too, in order 1–5.
  APPLIED 00c7e59 (anatomopath.fish.r4/i4 now group 4 (≥ 4 and < 6 copies); former row moved to new keys r5/i5 (group 5, NEGATIVE); app/anatomopathologie.tsx buildFish renders rows 1–5)

### Text leftovers
- [x] T7.6 drugInteractions.urg.u5 (T-DXd + CYP3A4): move out of the "Life-Threatening Interactions" list into the moderate/monitor list (or remove the row); its text already says no dose adjustment (C, Enhertu label)
  APPLIED eda7e10 (row removed from app/drug-interactions.tsx Urgences list and keys drugInteractions.urg.u5t/u5r/u5a deleted (no moderate list fits: the CYP3A4 inhibitor table is titled 'AVOID with CDK4/6i'))
- [x] T7.7 cdk46Met.secondlinedrugs.reduireDoseSiDiarrhee -> "Grade 2 not resolving in 24 h: hold until ≤ grade 1, resume same dose; recurrent grade 2 or grade 3–4: resume one dose level lower" (C, Verzenio label)
  APPLIED eda7e10 (cdk46Met.secondlinedrugs.reduireDoseSiDiarrhee)

### New findings from the guideline check
- [x] T7.8 pregnancyBc.ui.insuffisanceOvariennePrecoce8 (PROMISE-GIM6): "goserelin" -> "triptorelin"; keep 8.9% vs 25.9%; "Pregnancy: 10% vs 2%" -> "Pregnancies: 8 vs 4 (5.4% vs 3.0%, NS)" (C, Del Mastro JAMA 2011; Lambertini JCO 2015). Also check partridgeAhEtAl reference text says triptorelin for PROMISE.
  APPLIED 0b81044 (pregnancyBc.ui.insuffisanceOvariennePrecoce8; pregnancyBc.ui.partridgeAhEtAl (JAMA 2011 now credited to Del Mastro L, with triptorelin))
- [x] T7.9 CTCAE v5/v6 mismatch: the ctcae screen uses v6 (ANC G2 1,000–500, G3 500–100, G4 < 100) but drug-label dose rules use v4/v5 grades. In every label-based dose rule that names a neutropenia or thrombocytopenia GRADE (palbociclib, ribociclib, abemaciclib, olaparib, talazoparib, T-DM1, sacituzumab, capecitabine; monitors.*, drugDoses.*, cdk46Met.*, tdm1Calc.*, ctcae k125Mg100Mg/k600Mg400Mg etc.), add the absolute count in brackets, e.g. "grade 3 (ANC 500–< 1,000/mm³)", "grade 4 (ANC < 500/mm³)", "platelets < 25,000/mm³". Add one note on the ctcae screen: "Drug labels use CTCAE v4/v5 thresholds — follow the counts written in each dose rule." (C v6 values; L wording)
  APPLIED 0b81044 (counts added to 17 rules: clinicalTools.monitors.reducePlt75, palboPltDetail, riboNeutropeniaDetail, abemaNeutropeniaDetail; drugDoses.tdm1.cautions.thrombocytopenia34, palbo.cautions.doseReduce, palbo.cautions.neutropenia, sacitu.monitoring.cbc, sacitu.cautions.neutropenia; adverseEffects.palbo.r1m, palbo.r5m; cdk46Met.firstlinedrugs.doseHoldSiPlaquettes, secondlinedrugs.doseHoldSiPnn; brcaPathway.parpcards.thrombocytopenieGrade3Suspendre; ctcae.toxicities.k125Mg100Mg, k36MgKg, grade336. New key toolScreens.labelGradesNote shown in the dose-reduction box of hematologic CTCAE cards. Already had counts (unchanged): monitors.palboNeutropeniaDetail, ctcae k600Mg400Mg, tdm1Calc platelet rules, geriatricBc plaquettesFrequemmentBassesChez. Incidence figures (e.g. 'G3–4: 59%') not changed. No neutropenia/platelet grade rule found for olaparib, talazoparib or capecitabine)

### 6D answers
- [x] T7.10 (T6.80) "MH" -> French "MC", English "brain metastases" (followup examenNeurologiqueSiAntecedent, hticMhSymptomatic)
  APPLIED 3187bd4 (followup.ui.examenNeurologiqueSiAntecedent, followup.ui.hticMhSymptomatic (FR also had English 'symptomatic'))
- [x] T7.11 (T6.81) recurrence contreIndiqueSiDi -> EN "Not recommended in type 1 or uncontrolled type 2 diabetes (excluded from SOLAR-1); avoid after a severe skin reaction (SJS/TEN)" / FR equivalent (C, SOLAR-1 + label)
  APPLIED 3187bd4 (recurrence.recurrence.contreIndiqueSiDi)
- [x] T7.12 (T6.82) geriatric title "≥ 60" -> "≥ 65" (geriatricBc.ui.cancerDuSein60, tools_data.geriatric and any search/tool title); keep "SIOG ≥ 70, or ≥ 65 with comorbidities" detail (C, ASCO geriatric oncology 2018)
  APPLIED 3187bd4 (geriatricBc.ui.cancerDuSein60, tools_data.geriatric-breast-cancer.title + badge, searchIndex.geriatric-breast-cancer.title; the SIOG detail unchanged)
- [x] T7.13 (T6.83) adjuvant zoledronic acid everywhere (lumA/lumBNeg/her2plus, clinical.neo.hormOptBisphos) -> "4 mg IV every 6 months for 3 years (ABCSG-12; ASCO–OH 2017); up to 5 years acceptable (AZURE)" (L)
  APPLIED 3187bd4 (clinical.tx.lumA.hormoneD3Bisphos, lumBNeg.hormoneDBisphos, her2plus.hormoneDBisphos, clinical.neo.hormOptBisphos, drugDoses.zol.schedule)
- [x] T7.14 (T6.84) heart constraint — unify clinicalTools constraint and radiotherapy dmean48Gy -> "Mean heart dose as low as reasonably achievable (≈ +7% major coronary events per Gy, no safe threshold — Darby 2013) · target < 4 Gy, ideally ≤ 2 Gy without IMN irradiation · conventional fractionation: V25 < 10% (QUANTEC)" (L)
  APPLIED 3187bd4 (radiotherapy.ui.dmean48Gy (V20/V5 dropped, replaced by the unified text), clinicalTools.monitors.leftBreastCardioprotectionDetail (DIBH sentence kept); cardiologyLeftDetail follow-up threshold 'MHD > 3 Gy' unchanged)
- [x] T7.15 (T6.86) remove "Cap per dose: 1500 mg (BSA > 1.43 m²)" from tnbcHub.ui.reduireA1000Mg and the per-dose cap from clinicalTools.protocols.capecitabinePerDose (C, Xeloda label: BSA-based, no per-dose cap)
  APPLIED 3187bd4 (tnbcHub.ui.reduireA1000Mg; the per-intake cap was in protocol note clinicalTools.protocols.capecitabineCap (capecitabinePerDose had none): note removed from the capecitabine protocol and key deleted)
- [x] T7.16 (T6.87) CTCAE v6 table: no change (verified correct) — see T7.9
  APPLIED 3187bd4 (no change (CTCAE v6 table verified); counts handled in T7.9)
- [x] T7.17 (T6.88) CREATE-X HR+ subgroup (capeCalc createXSousGroupe, capeCalc.ui.dfsHr079, evaluerLeBeneficeEn): remove the HR/CI numbers -> "HR+ subgroup: smaller benefit, not statistically significant" (S on exact numbers, so do not print them)
  APPLIED 3187bd4 (capeCalc.capecitabine.createXSousGroupe, capeCalc.ui.dfsHr079, capeCalc.capecitabine.evaluerLeBeneficeEn (key names keep '079'))
- [x] T7.18 (T6.89) BRCA MRI start (brcaPathway.result.irmMammaireAnnuelleA, maleBc testCascadeProposeA) -> "annual breast MRI from age 25–30 (NCCN/ESMO: 25; INCa: 30)" (C)
  APPLIED 3187bd4 (brcaPathway.result.irmMammaireAnnuelleA, maleBc.sections.testCascadeProposeA)

### Still open (your input)
- [x] T7.19 (T6.85) "ANAM/SMSM 2022" in reference.sourcesText — keep only if you have the document ______
  APPLIED 9cb1066 (removed by author decision: ANAM/SMSM 2022 and ALD39 citations)
- [x] T7.20 "SENOREF 2026 (National Breast Guideline)" vs "SENORIF 2026" — which name and source is right? ______
  APPLIED c637742 (SENOREF does not exist -> SENORIF 2025-2026, Île-de-France référentiel AP-HP; the "Moroccan guideline" glosses removed)

### Extra fixes outside the tiers (Claude, 2026-10-18)
- [x] B4 clinical.tx.meta.tnDwild wording (wild type said 'if gBRCA mutated') — APPLIED 55d8953
- [x] K9 tnbcHub sacituzumab pneumonitis row carried T-DXd ILD rules — APPLIED 55d8953
- [x] Stage 5-year survival -> SEER summary stage (localized 100 / regional 87.5 / distant 33.8 %, 2016–2022) — APPLIED 9cb1066
