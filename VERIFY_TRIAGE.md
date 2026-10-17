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
- [ ] D3 CTCAE neutropenia/platelet bands: CTCAE **v6.0 changed neutrophil grading**, so the "shifted" bands may be correct v6 values. Check the NCI v6.0 PDF, then align the management text to whichever version the app cites. (C that v6 changed; exact values NOT verified)
- [x] D4 Eribulin: show "1.23 mg/m² (eribulin, EU) = 1.4 mg/m² (mesylate, US)" everywhere (L)
  APPLIED 8d42d17
- [ ] D5 Brain MRI screening in asymptomatic HER2+/TNBC MBC: keep as "consider" or remove (S)
- [ ] D6 Stage IIB axilla text covers cN0 only; add a cN1 line? (your wording)
- [x] D7 Zoledronic acid "CrCl > 35" (that is the 5 mg osteoporosis rule) -> use the 4 mg oncology renal table, not recommended < 30 (L)
  APPLIED 8d42d17
- [x] D8 Time-sensitive regulatory lines ("en attente EMA", "résultats 2025–2026", T-DXd HER2-low "AMM août 2023" -> EMA Jan 2023): update or delete (C for the Jan 2023 date)
  APPLIED 8d42d17
- [ ] D9 monarchE Ki-67 ≥ 20% (`followup`): cohort 1 did not require it; FDA removed the restriction (L)
- [ ] D10 Talazoparib CBC weekly × 3 months vs monthly (label) (L)
- [ ] D11 Oktay protocol letrozole 5 mg/day throughout stimulation (L); SLNB fetal dose 5 mGy -> < 0.5 mGy (L)
- [ ] D12 Unclear abbreviations: "MH", "DI", "J1 IRM", "Cap 1500 mg (BSA > 1,43)", "QT" = quadrantectomy

## TIER 4 — Citations / wording (low risk, approve in bulk)

- [x] T4 (bulk) SOLO-1 -> OlympiA; TNT -> Nat Med 2018; denosumab -> study 20050136, Stopeck JCO 2010; LANDSCAPE -> Bachelot, Lancet Oncol 2013; OlympiAD/SOLO -> OlympiAD; Xofigo = radium-223 only (samarium-153 = Quadramet); OVERCOME = enalapril + carvedilol (not statin); NeoALTTO removed from TNBC platinum (use GeparSixto, CALGB 40603, BrighTNess); EVER-132 -> SASCIA / ASCENT-05; "monTrAL" -> monarcHER; RESPECT = adjuvant trastuzumab in older HER2+ (Sawaki, JCO 2020), not PET; PROMISE-GIM6 -> JAMA 2011 / JCO 2015; POSITIVE -> Partridge, NEJM 2023; Holmes MD JAMA 2005, Holick CN JCO 2008; WHEL is diet, PAL is lymphedema exercise; "AMM ESMO" -> "ESMO guideline"; T4d "mastectomie de propreté" -> "modified radical mastectomy"; PleurX duplicate; DB03 PFS HR 0.28 and CLEOPATRA OS HR 0.68 unified across screens.
  APPLIED 66d3b9d

## Sources for Confirmed items added after the queue
- monarchE OS: OncLive, Oct 17 2025 — HR 0.842 (0.722–0.981), p = .0273, median FU 76 months.
- MONARCH 3 final OS: Goetz, Ann Oncol 2024 — HR 0.804, NS.
- CTCAE v6 neutrophil change: "A paradigm shift in neutrophil adverse event grading" (PMC12558435, PMC12745037); NCI CTCAE v6 PDF.
