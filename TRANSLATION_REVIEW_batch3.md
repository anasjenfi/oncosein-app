# Translation Review — Batch 3: CDK4/6 + PARP inhibitors

**Status: APPLIED (2026-09-09)** — clinician review incorporated; all 3 `[VERIFY]` flags
resolved. Keys written to `constants/translations/fr.ts` + `en.ts`; `app/drug-doses.tsx`
`cdk46` + `parp` entries wired to `t()` (immunotherapy + endocrine left as French
literals). `npx tsc --noEmit` → clean. `npx tsx scripts/check-i18n.ts` → parity OK
(0 missing / 0 orphaned); no new `fr-numeric` warnings from this batch.

Source: `app/drug-doses.tsx` `buildDrugs()`. Agents in scope (all 5 present):
Palbociclib, Ribociclib, Abemaciclib (`class: 'cdk46'`); Olaparib, Talazoparib
(`class: 'parp'`).

Rules: `TRANSLATION_GLOSSARY.md` v1.0 (same as batches 1–2), **including the post-batch-2
§8 correction**:
- `interrompre` / `interruption` → **interrupt (temporary)** — resume after recovery, NOT permanent.
- `arrêt définitif` → **permanent discontinuation**.
- `stopper` → **hold** (context-dependent).
- §1 numbers: decimal comma → period (`0,75 → 0.75`, `HR 0,66 → HR 0.66`), thin-space thousands → comma, no space before `%` / `:`, en dash `–` for ranges.
- §2 abbrevs: NFS → CBC, Bilan hépatique → LFTs, DFG → GFR, RH+ / RH− → HR+ / HR−, `HER2-` → `HER2−` (minus), TN → TNBC, IA → AI, Ionogramme → Electrolytes, SNC → CNS.
- §3 dosing: q4sem → q4w, J1-21 → D1–21, J14 → D14, 2×/j → BID, `7j pause` → 7-day break, cp → tablet, Continu → Continuous, jusqu'à progression → until progression, `1 an` → 1 year.
- §5 setting: `1ère ligne` → first-line, `2ème ligne` → second-line, `stade II-III` → stage II–III, adj → adjuvant.
- §8 verbs: Réduire si → Reduce dose if, Surveiller → Monitor, Neutropénie profonde → Severe neutropenia, Symptômes pulmonaires → Pulmonary symptoms, Pneumopathie → Pneumonitis, `Pas d'effet cardiotoxique direct` → No direct cardiotoxicity.
- §0: French INN spelling → English (`Létrozole → Letrozole`, `Kétoconazole → Ketoconazole`, `Lopéramide → Loperamide`). Trial names (PALOMA-2/3, MONALEESA-2/3/7, NATALEE, MONARCH-2/3, monarchE, OlympiA, OlympiAD, EMBRACA) never translated.
- Symbols `· → ± ≥ ≤ × ≠ →` preserved verbatim. Emphasis caps (`HÉPATOTOXICITÉ`) preserved.
- §10 unresolved-intent terms → `[VERIFY: <french>]`.

Structural note: `buildDrugs(t)` / `useMemo` already exist (batch 1). `monitoring` /
`cautions` stay `string[]`, one object subkey per element (camelCase), per convention.

| # | key | FR | EN |
|---|---|---|---|
| 1 | `drugDoses.palbo.name` | Palbociclib | Palbociclib |
| 2 | `drugDoses.palbo.brandName` | Ibrance | Ibrance |
| 3 | `drugDoses.palbo.dose` | 125 mg/j J1-21 | 125 mg/day D1–21 |
| 4 | `drugDoses.palbo.schedule` | J1-21 q4sem (7j pause) + Létrozole ou Fulvestrant | D1–21 q4w (7-day break) + Letrozole or Fulvestrant |
| 5 | `drugDoses.palbo.indication` | RH+/HER2- MBC 1ère ligne + AI · 2ème ligne + Fulvestrant (PALOMA-2/3) | First-line HR+/HER2− MBC + AI · Second-line + Fulvestrant (PALOMA-2/3) |
| 6 | `drugDoses.palbo.monitoring.cbcC1` | NFS J14 cycle 1 (neutropénie dose-limitante) | CBC on D14 of cycle 1 (dose-limiting neutropenia) |
| 7 | `drugDoses.palbo.monitoring.cbcEachCycle` | NFS avant chaque cycle (J1) | CBC before each cycle (D1) |
| 8 | `drugDoses.palbo.monitoring.infection` | Signes d'infection | Signs of infection |
| 9 | `drugDoses.palbo.cautions.neutropenia` | Neutropénie profonde — pas d'épargne G-CSF mais surveiller grade 3-4 | Severe neutropenia — G-CSF not routinely indicated, but monitor for grade 3–4 |
| 10 | `drugDoses.palbo.cautions.doseReduce` | Réduire si neutropénie grade 4 récurrente (100 mg → 75 mg) | Reduce dose if recurrent grade 4 neutropenia (100 mg → 75 mg) |
| 11 | `drugDoses.palbo.cautions.cyp3a4` | Inhibiteur CYP3A4 fort CI (Kétoconazole etc.) | Strong CYP3A4 inhibitors contraindicated (Ketoconazole, etc.) |
| 12 | `drugDoses.palbo.cautions.noCardiotox` | Pas d'effet cardiotoxique direct | No direct cardiotoxicity |
| 13 | `drugDoses.ribo.name` | Ribociclib | Ribociclib |
| 14 | `drugDoses.ribo.brandName` | Kisqali | Kisqali |
| 15 | `drugDoses.ribo.dose` | MBC : 600 mg/j J1-21 · Adjuvant NATALEE : 400 mg/j J1-21 | MBC: 600 mg/day D1–21 · Adjuvant NATALEE: 400 mg/day D1–21 |
| 16 | `drugDoses.ribo.schedule` | J1-21 q4sem (7j pause) + IA (MBC) ou Létrozole (Adj NATALEE) | D1–21 q4w (7-day break) + AI (MBC) or Letrozole (adjuvant NATALEE) |
| 17 | `drugDoses.ribo.indication` | RH+/HER2- MBC 1ère ligne (MONALEESA-2/3/7) · Adjuvant NATALEE (stade II-III) | First-line HR+/HER2− MBC (MONALEESA-2/3/7) · Adjuvant NATALEE (stage II–III) |
| 18 | `drugDoses.ribo.monitoring.ecg` | ECG avant et à J14 cycle 1 et 2 (allongement QTc) | ECG at baseline and on D14 of cycles 1 and 2 (QTc prolongation) |
| 19 | `drugDoses.ribo.monitoring.cbc` | NFS (neutropénie) | CBC (neutropenia) |
| 20 | `drugDoses.ribo.monitoring.lfts` | Bilan hépatique (hépatotoxicité) | LFTs (hepatotoxicity) |
| 21 | `drugDoses.ribo.monitoring.electrolytes` | Ionogramme (QTc) | Electrolytes (QTc) |
| 22 | `drugDoses.ribo.cautions.qtc` | QTc > 500 ms : interrompre · Corriger K+ et Mg2+ | QTc > 500 ms: interrupt · Correct potassium and magnesium |
| 23 | `drugDoses.ribo.cautions.hepatotox` | HÉPATOTOXICITÉ possible — bilirubine + transaminases | HEPATOTOXICITY possible — bilirubin + transaminases |
| 24 | `drugDoses.ribo.cautions.cyp3a4` | Inhibiteurs CYP3A4 augmentent exposition | CYP3A4 inhibitors increase exposure |
| 25 | `drugDoses.ribo.cautions.qtDrugs` | Interaction médicaments allongeant QT (liste nombreuse) | Interaction with QT-prolonging drugs (extensive list) |
| 26 | `drugDoses.abema.name` | Abemaciclib | Abemaciclib |
| 27 | `drugDoses.abema.brandName` | Verzenios | Verzenio |
| 28 | `drugDoses.abema.dose` | MBC : 150 mg 2×/j · Adj monarchE : 150 mg 2×/j × 2 ans | MBC: 150 mg BID · Adjuvant monarchE: 150 mg BID × 2 years |
| 29 | `drugDoses.abema.schedule` | Continu (sans pause) + IA ou Fulvestrant | Continuous (no break) + AI or Fulvestrant |
| 30 | `drugDoses.abema.indication` | RH+/HER2- MBC (MONARCH-2/3) · Adjuvant N+ HR/Ki67 élevé (monarchE iDFS HR 0,66) | HR+/HER2− MBC (MONARCH-2/3) · Adjuvant N+, high-risk features or Ki-67 ≥ 20% (monarchE iDFS HR 0.66) |
| 31 | `drugDoses.abema.monitoring.diarrhea` | Diarrhée (traitement précoce — Lopéramide) | Diarrhea (treat early — Loperamide) |
| 32 | `drugDoses.abema.monitoring.cbc` | NFS (neutropénie, moins fréquente) | CBC (neutropenia, less frequent) |
| 33 | `drugDoses.abema.monitoring.lfts` | Bilan hépatique | LFTs |
| 34 | `drugDoses.abema.monitoring.vte` | Thromboembolie veineuse | Venous thromboembolism |
| 35 | `drugDoses.abema.cautions.diarrhea` | Diarrhée fréquente grade 1-2 — lopéramide dès les 1ers épisodes liquides | Frequent grade 1–2 diarrhea — Loperamide from the first loose stools |
| 36 | `drugDoses.abema.cautions.doseReduce` | Réduire si diarrhée grade 3 persistante (100 mg 2×/j) | Reduce dose if persistent grade 3 diarrhea (100 mg BID) |
| 37 | `drugDoses.abema.cautions.vte` | Risque TVP/EP : surveiller, anticoagulation si ATCD | DVT/PE risk: monitor, anticoagulation if prior history |
| 38 | `drugDoses.abema.cautions.continuous` | Administration continue sans pause de 7j (≠ Palbo/Ribo) | Continuous dosing, no 7-day break (unlike Palbociclib/Ribociclib) |
| 39 | `drugDoses.olap.name` | Olaparib | Olaparib |
| 40 | `drugDoses.olap.brandName` | Lynparza | Lynparza |
| 41 | `drugDoses.olap.dose` | 300 mg 2×/j (cp 150 mg × 2) | 300 mg BID (150 mg tablets × 2) |
| 42 | `drugDoses.olap.schedule` | Continu · Adjuvant OlympiA : 1 an · MBC OlympiAD : jusqu'à progression | Continuous · Adjuvant OlympiA: 1 year · MBC OlympiAD: until progression |
| 43 | `drugDoses.olap.indication` | gBRCA1/2+ adj post-chimiothérapie TN ou RH+/HER2- N+ (OlympiA) · MBC gBRCA+ (OlympiAD) | gBRCA1/2+ adjuvant after chemotherapy — TNBC or HR+/HER2− N+ (OlympiA) · MBC gBRCA+ (OlympiAD) |
| 44 | `drugDoses.olap.monitoring.cbc` | NFS (anémie, neutropénie) | CBC (anemia, neutropenia) |
| 45 | `drugDoses.olap.monitoring.lfts` | Bilan hépatique | LFTs |
| 46 | `drugDoses.olap.monitoring.pulmonary` | Symptômes pulmonaires (pneumopathie rare) | Pulmonary symptoms (pneumonitis is rare) |
| 47 | `drugDoses.olap.cautions.anemia` | Anémie fréquente — NFS avant chaque cycle mensuel | Anemia is common — CBC before each monthly cycle |
| 48 | `drugDoses.olap.cautions.aml` | Leucémie myéloïde aiguë/myélodysplasie (rare, long terme) | Acute myeloid leukemia / myelodysplastic syndrome (rare, long term) |
| 49 | `drugDoses.olap.cautions.cyp3a4` | CI inhibiteurs/inducteurs CYP3A4 forts | Strong CYP3A4 inhibitors/inducers contraindicated |
| 50 | `drugDoses.olap.cautions.pregnancy` | CI grossesse — contraception efficace × 6 mois après arrêt | Contraindicated in pregnancy — effective contraception for 6 months after stopping |
| 51 | `drugDoses.talaz.name` | Talazoparib | Talazoparib |
| 52 | `drugDoses.talaz.brandName` | Talzenna | Talzenna |
| 53 | `drugDoses.talaz.dose` | 1 mg/j · (0,75 mg/j si DFG 30-59 mL/min) | 1 mg/day · (0.75 mg/day if GFR 30–59 mL/min) |
| 54 | `drugDoses.talaz.schedule` | Continu jusqu'à progression | Continuous until progression |
| 55 | `drugDoses.talaz.indication` | gBRCA1/2+ MBC HER2- prétraité (EMBRACA PFS HR 0,54) | gBRCA1/2+ HER2− MBC, previously treated (EMBRACA PFS HR 0.54) |
| 56 | `drugDoses.talaz.monitoring.cbc` | NFS (anémie grade 3-4 fréquente — peut nécessiter transfusion) | CBC (grade 3–4 anemia is common — may require transfusion) |
| 57 | `drugDoses.talaz.monitoring.fatigue` | Fatigue cumulative | Cumulative fatigue |
| 58 | `drugDoses.talaz.monitoring.nausea` | Nausées | Nausea |
| 59 | `drugDoses.talaz.cautions.anemia` | Anémie sévère : réduire à 0,75 mg ou 0,5 mg selon grade | Severe anemia: reduce to 0.75 mg or 0.5 mg by grade |
| 60 | `drugDoses.talaz.cautions.myelosuppression` | Plus myélosuppresseur qu'Olaparib (anémie +++) | Markedly more myelosuppressive than Olaparib — anemia in particular |
| 61 | `drugDoses.talaz.cautions.renal` | Ajustement rénal (DFG < 60 → 0,75 mg) | Renal dose adjustment (GFR < 60 → 0.75 mg) |
| 62 | `drugDoses.talaz.cautions.pregnancy` | CI grossesse | Contraindicated in pregnancy |

## Flags for clinician sign-off (`[VERIFY]`) — RESOLVED

Clinician review (2026-09-09): all three resolved. No open flags remain.

| # | key | Resolution |
|---|---|---|
| 9 | `drugDoses.palbo.cautions.neutropenia` | `pas d'épargne G-CSF` = "G-CSF not routinely indicated" (glossary §2 rendering; CDK4/6 neutropenia is mechanistic, not myeloablative). EN → "Severe neutropenia — G-CSF not routinely indicated, but monitor for grade 3–4". |
| 27 | `drugDoses.abema.brandName` | US brand confirmed as `Verzenio` (FR value `Verzenios` unchanged). |
| 30 | `drugDoses.abema.indication` | `HR/Ki67 élevé` = high-risk clinicopathologic features (monarchE cohort 1) or Ki-67 ≥ 20% (cohort 2). EN → "…Adjuvant N+, high-risk features or Ki-67 ≥ 20% (monarchE iDFS HR 0.66)". |

## Clinician review — other corrections applied

- **#31** `abema.monitoring.diarrhea` EN → "Diarrhea (treat early — Loperamide)".
- **#38** `abema.cautions.continuous` EN → "…no 7-day break (unlike Palbociclib/Ribociclib)" (`≠` does not read as prose, same as batch 2 #10).
- **#60** `talaz.cautions.myelosuppression` EN → "Markedly more myelosuppressive than Olaparib — anemia in particular" (`+++` intensity shorthand spelled out).

## Notes

- **`AI` / `IA`**: source uses bare `IA` (ribo, abema) and bare `AI` (palbo — likely a
  source typo). Rendered as bare `AI` throughout; glossary §2 permits expansion to
  "AI (aromatase inhibitor)" on first use per screen if a fuller form is wanted.
- **#22** `ribo.cautions.qtc`: `interrompre` rendered "interrupt" (temporary) per the
  corrected §8 — this is a transient hold for QTc recovery, not permanent
  discontinuation. (Pre-correction this line would have read "discontinue".)
- **#9** the same drug's `arrêt`-type language is absent; only `pas d'épargne` is flagged.
- **K+ / Mg2+** (#22): spelled out to "potassium and magnesium", matching batch 1
  `erib.cautions.qt`.
- **`monarchE`** (#28, #30): trial name — lowercase-m and internal capital preserved
  verbatim (§0).
- **check-i18n**: no `fr-numeric` warnings expected from this batch — all doses use
  decimal points and no thousands separators (`600`, `400`, `125`, `150`, `500`, `300`).
- **name / brandName** given an `en` value even when identical to `fr` (Palbociclib,
  Ibrance, Ribociclib, Kisqali, Abemaciclib, Olaparib, Lynparza, Talazoparib, Talzenna),
  to keep fr/en key sets aligned — same convention as batches 1–2.
