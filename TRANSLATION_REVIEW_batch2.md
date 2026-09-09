# Translation Review — Batch 2

**Status: APPLIED (2026-09-09)** — clinician review incorporated; all `[VERIFY]` flags
resolved as temporary. Keys written to `constants/translations/fr.ts` + `en.ts`;
`app/drug-doses.tsx` anti-HER2 entries and the 5 shared labels wired to `t()`.
`TRANSLATION_GLOSSARY.md` §8 updated (`interrompre` / `arrêt définitif` / `stopper`).
`npx tsc --noEmit` → clean. `npx tsx scripts/check-i18n.ts` → parity OK (0 missing / 0
orphaned); one new `fr-numeric` *warning* on `drugDoses.lapatinib.dose` (`1,250` /
`1,500` English thousands comma — known heuristic limitation, required by §1).

Source: `app/drug-doses.tsx`. Rules: `TRANSLATION_GLOSSARY.md` v1.0 (same as batch 1).
- §1 numbers: decimal comma → period, thin-space thousands → comma, no space before `%`, en dash `–` for ranges.
- §2 abbrevs: NFS → CBC, Bilan hépatique → LFTs, FEVG → LVEF, SNC → CNS, BHE → BBB, MC / métastases cérébrales → brain metastases.
- §3 dosing: q3sem → q3w, J1-21 → D1–21, 2×/j → BID, Charge → Loading dose, Entretien → Maintenance, Continu → Continuous, Jusqu'à progression → Until progression, 1 an → 1 year.
- §0: French INN spelling → English INN spelling (`déruxtécan → deruxtecan`, `Nératinib → Neratinib`, `Capécitabine → Capecitabine`, `Lopéramide → Loperamide`). Trial names (CLEOPATRA, KATHERINE, EMILIA, NeoSphere, BERENICE, DESTINY-Breast03/04, ExteNET, HER2CLIMB, EGF100151, DB06) never translated.
- §8 verbs: `pauser` → **hold**; `interrompre` → **interrupt (temporary)**; `arrêt définitif` → **permanent discontinuation**; `stopper` → **hold** (context-dependent); `Réduire si` → Reduce dose if.
- §9 `obligatoire` → **required** (never softened); emphasis capitalization preserved.
- Symbols `· → ± ≥ ≤ × ≠` preserved verbatim.
- Uncertain terms not resolvable by the glossary → `[VERIFY: <french>]` (see §10).

Structural note: `buildDrugs(t)` / `useMemo(() => buildDrugs(t), [t])` already exist from batch 1.
The seven `anti-her2` entries currently hold string literals; converting them is a
straight literal → `t('drugDoses.<id>.…')` swap, no structural change. `monitoring`
and `cautions` stay `string[]`, one key per element (camelCase subkeys, per convention).

---

## Task A — Shared card labels (`drugDoses.labels.*`)

These five labels are rendered by `Row` / `DrugCard` (`app/drug-doses.tsx:632`, `:634`,
`:638`, `:650`) and sit **outside** the `DRUGS` array — they appear on every card, once
per class. Currently hardcoded French string literals passed as the `label` prop and as
`<Text>` children. Proposed keys and glossary §4 values:

| # | key | FR | EN |
|---|---|---|---|
| 1 | `drugDoses.labels.dose` | Dose | Dose |
| 2 | `drugDoses.labels.schedule` | Rythme | Schedule |
| 3 | `drugDoses.labels.indication` | Indication | Indication |
| 4 | `drugDoses.labels.monitoring` | Surveillance | Monitoring |
| 5 | `drugDoses.labels.keyPoints` | Points clés / Précautions | Key Points / Precautions |

---

## Task B — Batch 2: anti-HER2 agents (`class: 'anti-her2'`)

Agents in scope (all 7 present): Trastuzumab, Pertuzumab, Trastuzumab emtansine (T-DM1),
Trastuzumab deruxtecan (T-DXd), Lapatinib, Tucatinib, Neratinib.

| # | key | FR | EN |
|---|---|---|---|
| 1 | `drugDoses.trast.name` | Trastuzumab | Trastuzumab |
| 2 | `drugDoses.trast.brandName` | Herceptin | Herceptin |
| 3 | `drugDoses.trast.dose` | Dose de charge 8 mg/kg · Entretien 6 mg/kg q3sem\nou 4 mg/kg · Entretien 2 mg/kg/sem | Loading dose 8 mg/kg · Maintenance 6 mg/kg q3w\nor loading dose 4 mg/kg · Maintenance 2 mg/kg/week |
| 4 | `drugDoses.trast.schedule` | q3sem ou hebdomadaire · 1 an (adjuvant) | q3w or weekly · 1 year (adjuvant) |
| 5 | `drugDoses.trast.indication` | HER2+ adjuvant (1 an) · Néoadjuvant ± Pertuzumab · 1ère ligne MBC (CLEOPATRA) | HER2+ adjuvant (1 year) · Neoadjuvant ± Pertuzumab · First-line MBC (CLEOPATRA) |
| 6 | `drugDoses.trast.monitoring.lvef` | LVEF à M0, M3, M6, M9, M12 (échocardiographie) | LVEF at baseline, months 3, 6, 9, 12 (echocardiogram) |
| 7 | `drugDoses.trast.monitoring.infusionReaction` | Réaction perfusion (1ère dose ++) | Infusion reaction (first dose ++) |
| 8 | `drugDoses.trast.cautions.ciLvef` | CI si LVEF < 50 % ou chute ≥ 10 pts et < LLN | Contraindicated if LVEF < 50% or a ≥ 10-point drop to below LLN |
| 9 | `drugDoses.trast.cautions.holdLvef` | Pause si LVEF < 45 % (reprendre si > 50 % à M4) | Hold if LVEF < 45% (resume if > 50% at month 4) |
| 10 | `drugDoses.trast.cautions.reversible` | Cardiotoxicité réversible (≠ Anthracyclines) | Reversible cardiotoxicity (unlike anthracyclines) |
| 11 | `drugDoses.trast.cautions.infusion` | Fièvre/frissons perf — ralentir débit · Prémédication si ATCD | Fever/chills with infusion — slow the infusion rate · Premedication if prior reaction |
| 12 | `drugDoses.pertu.name` | Pertuzumab | Pertuzumab |
| 13 | `drugDoses.pertu.brandName` | Perjeta | Perjeta |
| 14 | `drugDoses.pertu.dose` | Charge 840 mg · Entretien 420 mg q3sem | Loading dose 840 mg · Maintenance 420 mg q3w |
| 15 | `drugDoses.pertu.schedule` | En association avec Trastuzumab + Taxane | In combination with Trastuzumab + taxane |
| 16 | `drugDoses.pertu.indication` | HER2+ MBC 1ère ligne (CLEOPATRA) · Néoadjuvant HER2+ (NeoSphere/BERENICE) | First-line HER2+ MBC (CLEOPATRA) · Neoadjuvant HER2+ (NeoSphere/BERENICE) |
| 17 | `drugDoses.pertu.monitoring.lvef` | LVEF q3 mois (idem Trastuzumab) | LVEF every 3 months (as for Trastuzumab) |
| 18 | `drugDoses.pertu.monitoring.diarrhea` | Diarrhée (traitement symptomatique — Lopéramide) | Diarrhea (symptomatic management — Loperamide) |
| 19 | `drugDoses.pertu.monitoring.cbc` | NFS (additivité chimio) | CBC (additive myelosuppression with chemotherapy) |
| 20 | `drugDoses.pertu.cautions.diarrhea34` | Diarrhée grade 3-4 : réduire ou interrompre | Grade 3–4 diarrhea: reduce dose or interrupt |
| 21 | `drugDoses.pertu.cautions.notMono` | Ne pas utiliser en monothérapie | Not for use as monotherapy |
| 22 | `drugDoses.pertu.cautions.ciLvef` | CI si LVEF < 50 % | Contraindicated if LVEF < 50% |
| 23 | `drugDoses.pertu.cautions.pregnancy` | Données grossesse insuffisantes — CI | Insufficient pregnancy safety data — contraindicated |
| 24 | `drugDoses.tdm1.name` | Trastuzumab emtansine (T-DM1) | Trastuzumab emtansine (T-DM1) |
| 25 | `drugDoses.tdm1.brandName` | Kadcyla | Kadcyla |
| 26 | `drugDoses.tdm1.dose` | 3.6 mg/kg q3sem | 3.6 mg/kg q3w |
| 27 | `drugDoses.tdm1.schedule` | q3sem · 14 cycles (adjuvant KATHERINE) · Jusqu'à progression (MBC) | q3w · 14 cycles (adjuvant KATHERINE) · Until progression (MBC) |
| 28 | `drugDoses.tdm1.indication` | Adjuvant HER2+ non-pCR (KATHERINE iDFS HR 0,50) · MBC 2ème ligne (EMILIA) | Adjuvant HER2+ non-pCR (KATHERINE iDFS HR 0.50) · Second-line MBC (EMILIA) |
| 29 | `drugDoses.tdm1.monitoring.thrombocytopenia` | Thrombopénie (NFS avant chaque cycle — nadir J8) | Thrombocytopenia (CBC before each cycle — nadir at D8) |
| 30 | `drugDoses.tdm1.monitoring.lfts` | Transaminases/bilirubine (hépatotoxicité — peut être sévère) | Transaminases/bilirubin (hepatotoxicity — may be severe) |
| 31 | `drugDoses.tdm1.monitoring.lvef` | LVEF q3 mois | LVEF every 3 months |
| 32 | `drugDoses.tdm1.monitoring.neuropathy` | Neuropathie périphérique | Peripheral neuropathy |
| 33 | `drugDoses.tdm1.cautions.thrombocytopenia34` | Thrombopénie grade 3-4 : réduire (2.4 mg/kg) ou stopper | Grade 3–4 thrombocytopenia: reduce dose (2.4 mg/kg) or hold |
| 34 | `drugDoses.tdm1.cautions.hepatotox` | Hépatotoxicité — NCI-CTCAE grade ≥ 3 → arrêt définitif | Hepatotoxicity — NCI-CTCAE grade ≥ 3 → permanent discontinuation |
| 35 | `drugDoses.tdm1.cautions.noSubstitute` | Ne pas substituer au Trastuzumab (doses différentes) | Do not substitute for Trastuzumab (different dosing) |
| 36 | `drugDoses.tdm1.cautions.ild` | Interstitiopathie pulmonaire (rare mais grave) | Interstitial lung disease (rare but serious) |
| 37 | `drugDoses.tdxd.name` | Trastuzumab déruxtécan (T-DXd) | Trastuzumab deruxtecan (T-DXd) |
| 38 | `drugDoses.tdxd.brandName` | Enhertu | Enhertu |
| 39 | `drugDoses.tdxd.dose` | 5.4 mg/kg q3sem | 5.4 mg/kg q3w |
| 40 | `drugDoses.tdxd.schedule` | q3sem · Jusqu'à progression ou toxicité inacceptable | q3w · Until progression or unacceptable toxicity |
| 41 | `drugDoses.tdxd.indication` | HER2+ MBC 2ème ligne (DESTINY-Breast03) · HER2-Low MBC (DESTINY-Breast04) · TNBC HER2-Ultralow (DB06) | Second-line HER2+ MBC (DESTINY-Breast03) · HER2-low MBC (DESTINY-Breast04) · TNBC HER2-ultralow (DB06) |
| 42 | `drugDoses.tdxd.monitoring.ild` | Pneumopathie interstitielle (ILD) — TOMODENSITOMÉTRIE si symptômes respiratoires | Interstitial lung disease (ILD) — CT SCAN if respiratory symptoms |
| 43 | `drugDoses.tdxd.monitoring.cbcNausea` | NFS · Nausées (antiémétiques systématiques) | CBC · Nausea (routine antiemetics) |
| 44 | `drugDoses.tdxd.monitoring.lfts` | Bilan hépatique | LFTs |
| 45 | `drugDoses.tdxd.cautions.ildFatal` | ILD/pneumopathie interstitielle FATALE — diagnostic précoce impératif | ILD/interstitial lung disease can be FATAL — early diagnosis essential |
| 46 | `drugDoses.tdxd.cautions.ildGrades` | Grade 1 ILD : pause · Grade ≥ 2 : arrêt définitif + Corticostéroïdes | Grade 1 ILD: hold · Grade ≥ 2: permanent discontinuation + corticosteroids |
| 47 | `drugDoses.tdxd.cautions.nausea` | Nausées souvent sévères — antiémétiques 5-HT3 + NK1 | Nausea is often severe — 5-HT3 + NK1 antiemetics |
| 48 | `drugDoses.tdxd.cautions.pregnancy` | CI grossesse — contraception efficace obligatoire | Contraindicated in pregnancy — effective contraception required |
| 49 | `drugDoses.lapatinib.name` | Lapatinib | Lapatinib |
| 50 | `drugDoses.lapatinib.brandName` | Tykerb | Tykerb |
| 51 | `drugDoses.lapatinib.dose` | 1 250 mg/j + Capécitabine · 1 500 mg/j + Trastuzumab | 1,250 mg/day + Capecitabine · 1,500 mg/day + Trastuzumab |
| 52 | `drugDoses.lapatinib.schedule` | J1-21 continu · À jeun (1h avant ou après repas) | D1–21 continuous · On an empty stomach (1 h before or after a meal) |
| 53 | `drugDoses.lapatinib.indication` | HER2+ MBC après Trastuzumab (EGF100151) · Métastases cérébrales HER2+ | HER2+ MBC after Trastuzumab (EGF100151) · HER2+ brain metastases |
| 54 | `drugDoses.lapatinib.monitoring.diarrhea` | Diarrhée (grade 3-4 : réduire/interrompre) | Diarrhea (grade 3–4: reduce dose/interrupt) |
| 55 | `drugDoses.lapatinib.monitoring.lvef` | LVEF avant et pendant | LVEF before and during treatment |
| 56 | `drugDoses.lapatinib.monitoring.qtc` | Allongement QTc — ECG | QTc prolongation — ECG |
| 57 | `drugDoses.lapatinib.monitoring.lfts` | Bilan hépatique (hépatotoxicité) | LFTs (hepatotoxicity) |
| 58 | `drugDoses.lapatinib.cautions.diarrhea` | Diarrhée sévère — lopéramide préventif · Hydratation | Severe diarrhea — prophylactic Loperamide · Hydration |
| 59 | `drugDoses.lapatinib.cautions.qtc` | Allongement QTc — corriger électrolytes | QTc prolongation — correct electrolytes |
| 60 | `drugDoses.lapatinib.cautions.cyp3a4` | Éviter inhibiteurs/inducteurs CYP3A4 forts | Avoid strong CYP3A4 inhibitors/inducers |
| 61 | `drugDoses.lapatinib.cautions.rash` | Rash acnéiforme cutané fréquent | Acneiform rash is common |
| 62 | `drugDoses.tucatinib.name` | Tucatinib | Tucatinib |
| 63 | `drugDoses.tucatinib.brandName` | Tukysa | Tukysa |
| 64 | `drugDoses.tucatinib.dose` | 300 mg 2×/j + Trastuzumab + Capécitabine | 300 mg BID + Trastuzumab + Capecitabine |
| 65 | `drugDoses.tucatinib.schedule` | Continu (cycles de 21j) — HER2CLIMB | Continuous (21-day cycles) — HER2CLIMB |
| 66 | `drugDoses.tucatinib.indication` | HER2+ MBC ≥ 1 ligne anti-HER2 (HER2CLIMB) · Métastases cérébrales (activité SNC) | HER2+ MBC, ≥ 1 prior anti-HER2 line (HER2CLIMB) · Brain metastases (CNS activity) |
| 67 | `drugDoses.tucatinib.monitoring.lfts` | Bilan hépatique (hépatotoxicité — AST/ALT ++ avec Capécitabine) | LFTs (hepatotoxicity — marked AST/ALT rise with Capecitabine) |
| 68 | `drugDoses.tucatinib.monitoring.diarrhea` | Diarrhée grade 3-4 | Grade 3–4 diarrhea |
| 69 | `drugDoses.tucatinib.monitoring.cbc` | Surveillance NFS (Capécitabine) | CBC monitoring (Capecitabine) |
| 70 | `drugDoses.tucatinib.cautions.hepatotox` | Hépatotoxicité : AST/ALT grade ≥ 3 → réduire dose | Hepatotoxicity: AST/ALT grade ≥ 3 → reduce dose |
| 71 | `drugDoses.tucatinib.cautions.diarrhea` | Diarrhée ++ sévère : antidiarrhéiques précoces | Frequent severe diarrhea — start antidiarrheals early |
| 72 | `drugDoses.tucatinib.cautions.cyp3a4` | Inhibiteur CYP3A4 — interactions médicamenteuses nombreuses | CYP3A4 inhibitor — numerous drug interactions |
| 73 | `drugDoses.tucatinib.cautions.bbb` | Pénétrance BHE : efficace sur métastases cérébrales actives | BBB penetration: effective against active brain metastases |
| 74 | `drugDoses.neratinib.name` | Nératinib | Neratinib |
| 75 | `drugDoses.neratinib.brandName` | Nerlynx | Nerlynx |
| 76 | `drugDoses.neratinib.dose` | 240 mg/j × 12 mois | 240 mg/day × 12 months |
| 77 | `drugDoses.neratinib.schedule` | Continu × 1 an · Après Trastuzumab adjuvant (ExteNET) | Continuous × 1 year · After adjuvant Trastuzumab (ExteNET) |
| 78 | `drugDoses.neratinib.indication` | HER2+ adjuvant étendu après Trastuzumab 1 an (ExteNET iDFS HR 0,73) | Extended adjuvant HER2+ after 1 year of Trastuzumab (ExteNET iDFS HR 0.73) |
| 79 | `drugDoses.neratinib.monitoring.diarrhea` | Diarrhée (jusqu'à 40 % grade 3 — prophylaxie OBLIGATOIRE) | Diarrhea (up to 40% grade 3 — prophylaxis REQUIRED) |
| 80 | `drugDoses.neratinib.monitoring.lfts` | Bilan hépatique (mensuel les 3 premiers mois) | LFTs (monthly for the first 3 months) |
| 81 | `drugDoses.neratinib.monitoring.nauseaVomiting` | Nausées/vomissements | Nausea/vomiting |
| 82 | `drugDoses.neratinib.cautions.prophylaxis` | PROPHYLAXIE DIARRHÉE OBLIGATOIRE : Lopéramide 4 mg J1 puis 2 mg × 2/j × 2 sem puis ajuster | MANDATORY DIARRHEA PROPHYLAXIS: Loperamide 4 mg on D1, then 2 mg BID × 2 weeks, then adjust |
| 83 | `drugDoses.neratinib.cautions.dehydration` | Diarrhée profuse — déshydratation à prévenir | Profuse diarrhea — prevent dehydration |
| 84 | `drugDoses.neratinib.cautions.doseReduce` | Réduire dose si diarrhée grade ≥ 3 persistante | Reduce dose if persistent grade ≥ 3 diarrhea |
| 85 | `drugDoses.neratinib.cautions.withFood` | À prendre avec repas (améliore tolérance digestive) | Take with food (improves GI tolerability) |

---

## Flags for clinician sign-off (`[VERIFY]`) — RESOLVED

Clinician review (2026-09-09): all three resolve as **temporary**, not permanent.
No open flags remain.

| # | key | Resolution |
|---|---|---|
| 20 | `drugDoses.pertu.cautions.diarrhea34` | `interrompre` = temporary interruption. EN → "Grade 3–4 diarrhea: reduce dose or interrupt". |
| 33 | `drugDoses.tdm1.cautions.thrombocytopenia34` | `stopper` = withhold, then resume at reduced dose. EN → "Grade 3–4 thrombocytopenia: reduce dose (2.4 mg/kg) or hold". |
| 54 | `drugDoses.lapatinib.monitoring.diarrhea` | `interrompre` = temporary interruption. EN → "Diarrhea (grade 3–4: reduce dose/interrupt)". |

Glossary §8 updated to make the distinction explicit:
`interrompre` → interrupt (temporary) · `arrêt définitif` → permanent discontinuation ·
`stopper` → hold (context-dependent).

## Clinician review — other corrections applied

- **#3** `trast.dose` EN → "…q3w\nor loading dose 4 mg/kg · Maintenance 2 mg/kg/week" (second regimen made self-standing).
- **#10** `trast.cautions.reversible` EN → "Reversible cardiotoxicity (unlike anthracyclines)" (`≠` does not read as prose in English).
- **#42** `tdxd.monitoring.ild` EN → "…— CT SCAN if respiratory symptoms" (source caps preserved, §9).
- **#67** `tucatinib.monitoring.lfts` EN → "LFTs (hepatotoxicity — marked AST/ALT rise with Capecitabine)".
- **#71** `tucatinib.cautions.diarrhea` EN → "Frequent severe diarrhea — start antidiarrheals early".

## Notes

- **#3 `trast.dose`** contains a literal newline (`\n` in the source single-quoted
  string). Preserved in the EN value at the same position (`q3w\nor 4 mg/kg`).
- **`M0 / M3…M12`** (#6): `M` = *mois*. `M0` rendered "baseline", the rest "months N".
- **`q3 mois`** (#17, #31): rendered "every 3 months" — the glossary §3 table only
  covers weekly abbreviations (`q3sem → q3w`), no month form is defined.
- **`HER2-Low` / `HER2-Ultralow`** (#41): rendered as the standard field terms
  "HER2-low" / "HER2-ultralow" (hyphen kept; these are compound adjectives, not the
  `+/−` receptor-status notation that glossary §2 maps to the minus sign).
- **`DB06`** (#41): kept verbatim — shorthand for the DESTINY-Breast06 trial (trial
  names are never translated, §0).
- **ILD wording**: batch 1 rendered `pneumopathie interstitielle` as "interstitial
  pneumonitis" (#97 there). Here the source itself glosses it as "(ILD)" (#42, #45) and
  spells `Interstitiopathie pulmonaire` (#36), so these are rendered "interstitial lung
  disease". Flag if a single term is preferred app-wide.
- **Emphasis caps** (`OBLIGATOIRE`, `FATALE`): preserved as `REQUIRED` / `MANDATORY` /
  `FATAL` per glossary §9 / §11 (do not soften clinical imperatives).
- **check-i18n** will emit `fr-numeric` *warnings* on `1,250` / `1,500` (#51) — same
  known heuristic limitation noted in batch 1; the comma form is required by §1.
- **name / brandName keys** given an `en` value even when identical to `fr`
  (Trastuzumab, Herceptin, Perjeta, Kadcyla, Enhertu, Tykerb, Tucatinib, Tukysa,
  Nerlynx…), to keep the fr/en key sets aligned — same convention as batch 1.
