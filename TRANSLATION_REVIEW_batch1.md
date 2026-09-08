# Translation Review — Batch 1: Chemotherapy agents (`class: 'chimio'`)

Source: `app/drug-doses.tsx` `DRUGS[]`. Agents in scope: Doxorubicin, Epirubicin,
Cyclophosphamide, Paclitaxel (weekly), Paclitaxel (q3w), Docetaxel, Capecitabine,
Gemcitabine, Vinorelbine, Eribulin, Carboplatin.

Rules applied: `TRANSLATION_GLOSSARY.md` v1.0.
- §1 numbers: decimal comma → period, thin-space thousands → comma, no space before `%`, en dash `–` for ranges.
- §2 abbrevs: NFS → CBC, Bilan hépatique → LFTs, FEVG/LVEF → LVEF.
- §3 dosing: q3sem → q3w, J1 → D1, J1-21 → D1–21, 2×/j → BID, cp → tablet.
- §0: French INN spelling → English INN spelling. Trial names never translated.
- Symbols `· → ± ≥ ≤ × ≠` preserved verbatim.
- Uncertain terms not in glossary → `[VERIFY: <french>]`.

Structural note (not a string): `DRUGS` is a module-level `const`, so it cannot
call `t()` in place. It must become `const buildDrugs = (t) => [ ... ]` invoked via
`useMemo(() => buildDrugs(t), [t])` inside `DrugDosesScreen`. `monitoring` /
`cautions` are `string[]`; `t()` returns only strings, so each element gets its
own key (descriptive camelCase subkeys, per the en.ts convention).

| # | key | FR | EN |
|---|---|---|---|
| 1 | `drugDoses.doxo.name` | Doxorubicine | Doxorubicin |
| 2 | `drugDoses.doxo.brandName` | Adriamycin | Adriamycin |
| 3 | `drugDoses.doxo.dose` | 60 mg/m² (AC) · 50 mg/m² (FAC/CAF) | 60 mg/m² (AC) · 50 mg/m² (FAC/CAF) |
| 4 | `drugDoses.doxo.schedule` | J1 q3sem · 4–6 cycles | D1 q3w · 4–6 cycles |
| 5 | `drugDoses.doxo.indication` | Adjuvant/néoadjuvant — protocoles AC, FEC, FAC | Adjuvant/neoadjuvant — AC, FEC, FAC protocols |
| 6 | `drugDoses.doxo.monitoring.lvef` | LVEF avant (échocardiographie) | LVEF at baseline (echocardiogram) |
| 7 | `drugDoses.doxo.monitoring.cumDose` | Dose cumulative ≤ 360 mg/m² | Cumulative dose ≤ 360 mg/m² |
| 8 | `drugDoses.doxo.monitoring.cbc` | NFS avant chaque cycle | CBC before each cycle |
| 9 | `drugDoses.doxo.monitoring.lfts` | Bilan hépatique | LFTs |
| 10 | `drugDoses.doxo.cautions.cardiotox` | Cardiotoxicité dose-dépendante irréversible | Dose-dependent irreversible cardiotoxicity |
| 11 | `drugDoses.doxo.cautions.vesicant` | Vésicant — voie centrale recommandée | Vesicant — central venous access recommended |
| 12 | `drugDoses.doxo.cautions.ciLvef` | CI si LVEF < 50 % ou cardiomyopathie | Contraindicated if LVEF < 50% or cardiomyopathy |
| 13 | `drugDoses.doxo.cautions.photo` | Photosensibilité — urines rouge-orangé (normal) | Photosensitivity — red-orange urine discoloration (expected) |
| 14 | `drugDoses.epi.name` | Épirubicine | Epirubicin |
| 15 | `drugDoses.epi.brandName` | Farmorubicine | Ellence |
| 16 | `drugDoses.epi.dose` | 100 mg/m² (FEC 100) · 90 mg/m² (EC90) | 100 mg/m² (FEC 100) · 90 mg/m² (EC90) |
| 17 | `drugDoses.epi.schedule` | J1 q3sem · 3–6 cycles | D1 q3w · 3–6 cycles |
| 18 | `drugDoses.epi.indication` | Adjuvant/néoadjuvant — protocoles FEC, EC | Adjuvant/neoadjuvant — FEC, EC protocols |
| 19 | `drugDoses.epi.monitoring.lvef` | LVEF avant traitement | LVEF before treatment |
| 20 | `drugDoses.epi.monitoring.cumDose` | Dose cumulative ≤ 900 mg/m² | Cumulative dose ≤ 900 mg/m² |
| 21 | `drugDoses.epi.monitoring.cbcLft` | NFS + hépatique J1 | CBC + LFTs on D1 |
| 22 | `drugDoses.epi.monitoring.cardiac` | Surveillance cardiaque si ≥ 450 mg/m² | Cardiac monitoring if ≥ 450 mg/m² |
| 23 | `drugDoses.epi.cautions.cardiotox` | Cardiotoxicité (moins qu'Adriamycin à doses équivalentes) | Cardiotoxicity (less than Adriamycin at equivalent doses) |
| 24 | `drugDoses.epi.cautions.vesicant` | Vésicant — voie centrale | Vesicant — central venous access |
| 25 | `drugDoses.epi.cautions.ciHepatic` | CI si insuffisance hépatique sévère | Contraindicated if severe hepatic impairment |
| 26 | `drugDoses.epi.cautions.mucositis` | Mucite dose-limitante | Mucositis is dose-limiting |
| 27 | `drugDoses.cyclo.name` | Cyclophosphamide | Cyclophosphamide |
| 28 | `drugDoses.cyclo.brandName` | Endoxan | Cytoxan |
| 29 | `drugDoses.cyclo.dose` | 600 mg/m² (AC/FEC/TC) · 500 mg/m² (CMF) | 600 mg/m² (AC/FEC/TC) · 500 mg/m² (CMF) |
| 30 | `drugDoses.cyclo.schedule` | J1 q3sem avec protocole associé | D1 q3w with the companion regimen |
| 31 | `drugDoses.cyclo.indication` | Base des protocoles adjuvants AC, FEC, TC, TCH | Backbone of adjuvant AC, FEC, TC, TCH regimens |
| 32 | `drugDoses.cyclo.monitoring.cbc` | NFS avant chaque cycle | CBC before each cycle |
| 33 | `drugDoses.cyclo.monitoring.nadir` | Nadir J10-14 | Nadir D10–14 |
| 34 | `drugDoses.cyclo.monitoring.renal` | Fonction rénale (élimination rénale) | Renal function (renal elimination) |
| 35 | `drugDoses.cyclo.monitoring.lfts` | Bilan hépatique | LFTs |
| 36 | `drugDoses.cyclo.cautions.cystitis` | Cystite hémorragique — hydratation ≥ 2 L/j · Mesna si haute dose | Hemorrhagic cystitis — hydration ≥ 2 L/day · Mesna if high-dose |
| 37 | `drugDoses.cyclo.cautions.leukemia` | Risque de leucémie secondaire (long terme) | Risk of secondary leukemia (long term) |
| 38 | `drugDoses.cyclo.cautions.amenorrhea` | Aménorrhée / insuffisance ovarienne prématurée | Amenorrhea / premature ovarian insufficiency |
| 39 | `drugDoses.cyclo.cautions.nausea` | Nausées fréquentes — prévention antiémétique | Nausea is common — antiemetic prophylaxis |
| 40 | `drugDoses.ptxHeb.name` | Paclitaxel hebdomadaire | Paclitaxel weekly |
| 41 | `drugDoses.ptxHeb.brandName` | Taxol | Taxol |
| 42 | `drugDoses.ptxHeb.dose` | 80 mg/m²/semaine × 12 | 80 mg/m²/week × 12 |
| 43 | `drugDoses.ptxHeb.schedule` | Hebdomadaire × 12 doses (3 mois) | Weekly × 12 doses (3 months) |
| 44 | `drugDoses.ptxHeb.indication` | Adjuvant post-AC (protocole AC × 4 → P × 12) · Néoadjuvant TNBC/HER2+ | Adjuvant after AC (AC × 4 → P × 12) · Neoadjuvant TNBC/HER2+ |
| 45 | `drugDoses.ptxHeb.monitoring.neuropathy` | Neuropathie périphérique (NCI-CTCAE) avant chaque dose | Peripheral neuropathy (NCI-CTCAE) before each dose |
| 46 | `drugDoses.ptxHeb.monitoring.cbc` | NFS hebdomadaire · G-CSF si nécessaire | Weekly CBC · G-CSF if needed |
| 47 | `drugDoses.ptxHeb.monitoring.hypersensitivity` | Réactions hypersensibilité — prémédication obligatoire | Hypersensitivity reactions — premedication required |
| 48 | `drugDoses.ptxHeb.cautions.premed` | Prémédication: Dexaméthasone 20 mg PO 12h + 6h avant + Antihistaminiques | Premedication: Dexamethasone 20 mg PO 12 h + 6 h before + antihistamines |
| 49 | `drugDoses.ptxHeb.cautions.neuropathy` | Neuropathie dose-limitante — réduire si grade ≥ 2 | Dose-limiting neuropathy — reduce dose if grade ≥ 2 |
| 50 | `drugDoses.ptxHeb.cautions.alopecia` | Alopécie universelle | Universal alopecia |
| 51 | `drugDoses.ptxHeb.cautions.arthralgia` | Arthralgies/myalgies (pic J3-5) | Arthralgias/myalgias (peak D3–5) |
| 52 | `drugDoses.ptxQ3.name` | Paclitaxel q3 sem | Paclitaxel q3w |
| 53 | `drugDoses.ptxQ3.brandName` | Taxol | Taxol |
| 54 | `drugDoses.ptxQ3.dose` | 175 mg/m² | 175 mg/m² |
| 55 | `drugDoses.ptxQ3.schedule` | J1 q3sem · 4–6 cycles | D1 q3w · 4–6 cycles |
| 56 | `drugDoses.ptxQ3.indication` | Métastatique · Associations (+ Gemcitabine, + Carboplatine TNBC) | Metastatic · Combinations (+ Gemcitabine, + Carboplatin TNBC) |
| 57 | `drugDoses.ptxQ3.monitoring.neuropathy` | Neuropathie périphérique cumulative | Cumulative peripheral neuropathy |
| 58 | `drugDoses.ptxQ3.monitoring.cbc` | NFS avant chaque cycle | CBC before each cycle |
| 59 | `drugDoses.ptxQ3.monitoring.hypersensitivity` | Réactions hypersensibilité (perf 3h — risque > hebdo) | Hypersensitivity reactions (3 h infusion — risk > weekly) |
| 60 | `drugDoses.ptxQ3.cautions.premed` | Prémédication renforcée (Dexaméthasone 20 mg IV, Diphénhydramine, Ranitidine) | Intensified premedication (Dexamethasone 20 mg IV, Diphenhydramine, Ranitidine) |
| 61 | `drugDoses.ptxQ3.cautions.neuropathy` | Neuropathie plus fréquente qu'hebdomadaire | Neuropathy more frequent than with weekly dosing |
| 62 | `drugDoses.ptxQ3.cautions.alopecia` | Alopécie | Alopecia |
| 63 | `drugDoses.ptxQ3.cautions.myelosuppression` | Myélosuppression grade 3-4 fréquente | Grade 3–4 myelosuppression is common |
| 64 | `drugDoses.doce.name` | Docétaxel | Docetaxel |
| 65 | `drugDoses.doce.brandName` | Taxotère | Taxotere |
| 66 | `drugDoses.doce.dose` | 75 mg/m² (TC/TCH) · 100 mg/m² (monothérapie) | 75 mg/m² (TC/TCH) · 100 mg/m² (monotherapy) |
| 67 | `drugDoses.doce.schedule` | J1 q3sem · 3–6 cycles | D1 q3w · 3–6 cycles |
| 68 | `drugDoses.doce.indication` | Adjuvant : TC × 4, TCH × 6 · Néoadjuvant/métastatique | Adjuvant: TC × 4, TCH × 6 · Neoadjuvant/metastatic |
| 69 | `drugDoses.doce.monitoring.cbc` | NFS avant chaque cycle (neutropénie grade 4 fréquente) | CBC before each cycle (grade 4 neutropenia is common) |
| 70 | `drugDoses.doce.monitoring.lvef` | LVEF si TCH | LVEF if TCH |
| 71 | `drugDoses.doce.monitoring.lfts` | Bilan hépatique | LFTs |
| 72 | `drugDoses.doce.monitoring.fluidRetention` | Rétention hydrique cumulative | Cumulative fluid retention |
| 73 | `drugDoses.doce.cautions.premed` | Prémédication: Dexaméthasone 8 mg 2×/j × 3 jours (J-1, J0, J+1) | Premedication: Dexamethasone 8 mg BID × 3 days (D−1, D0, D+1) |
| 74 | `drugDoses.doce.cautions.fluidRetention` | Rétention hydrique : œdèmes, épanchements (cumulatif) | Fluid retention: edema, effusions (cumulative) |
| 75 | `drugDoses.doce.cautions.neuropathy` | Neuropathie périphérique | Peripheral neuropathy |
| 76 | `drugDoses.doce.cautions.nailChanges` | Onychodystrophie | Nail changes (onychodystrophy) |
| 77 | `drugDoses.cape.name` | Capécitabine | Capecitabine |
| 78 | `drugDoses.cape.brandName` | Xeloda | Xeloda |
| 79 | `drugDoses.cape.dose` | 1 250 mg/m² 2×/j (standard) · 1 000 mg/m² 2×/j (réduit) | 1,250 mg/m² BID (standard) · 1,000 mg/m² BID (reduced) |
| 80 | `drugDoses.cape.schedule` | J1-J14 q3sem · 6-8 cycles (adj CREATE-X) | D1–14 q3w · 6–8 cycles (adjuvant CREATE-X) |
| 81 | `drugDoses.cape.indication` | Post-néoadjuvant non-pCR HER2- (CREATE-X) · Métastatique ± Lapatinib/Tucatinib | Post-neoadjuvant non-pCR HER2− (CREATE-X) · Metastatic ± Lapatinib/Tucatinib |
| 82 | `drugDoses.cape.monitoring.handFoot` | Syndrome main-pied (tous cycles — interruption si grade ≥ 2) | Hand-foot syndrome (every cycle — hold if grade ≥ 2) |
| 83 | `drugDoses.cape.monitoring.crCl` | Clairance créatinine (ajustement DFG < 50) | Creatinine clearance (dose adjustment if GFR < 50) |
| 84 | `drugDoses.cape.monitoring.lfts` | Bilan hépatique | LFTs |
| 85 | `drugDoses.cape.monitoring.inr` | INR si AVK (potentialisation) | INR if on a vitamin K antagonist (potentiation) |
| 86 | `drugDoses.cape.cautions.handFoot` | Syndrome main-pied dose-limitant — crème émolliente préventive | Hand-foot syndrome is dose-limiting — prophylactic emollient cream |
| 87 | `drugDoses.cape.cautions.ciGfr` | CI si DFG < 30 mL/min | Contraindicated if GFR < 30 mL/min |
| 88 | `drugDoses.cape.cautions.warfarin` | Interaction Warfarine/AVK (surveiller INR) | Warfarin / vitamin K antagonist interaction (monitor INR) |
| 89 | `drugDoses.cape.cautions.withFood` | À prendre avec repas (2×/j — matin et soir) | Take with food (BID — morning and evening) |
| 90 | `drugDoses.gemci.name` | Gemcitabine | Gemcitabine |
| 91 | `drugDoses.gemci.brandName` | Gemzar | Gemzar |
| 92 | `drugDoses.gemci.dose` | 1 250 mg/m² J1, J8 (+ Paclitaxel) · 1 000 mg/m² J1, J8 (+ Carboplatine) | 1,250 mg/m² D1, D8 (+ Paclitaxel) · 1,000 mg/m² D1, D8 (+ Carboplatin) |
| 93 | `drugDoses.gemci.schedule` | J1, J8 q3sem | D1, D8 q3w |
| 94 | `drugDoses.gemci.indication` | Métastatique 2ème ligne+ (TNBC, RH+) · Protocoles Gem-Taxol, Gem-Carbo | Metastatic second-line and beyond (TNBC, HR+) · Gem-Taxol, Gem-Carbo regimens |
| 95 | `drugDoses.gemci.monitoring.cbc` | NFS avant J1 et J8 (thrombopénie fréquente) | CBC before D1 and D8 (thrombocytopenia is common) |
| 96 | `drugDoses.gemci.monitoring.hepRenal` | Bilan hépatique et rénal | LFTs and renal function |
| 97 | `drugDoses.gemci.monitoring.ild` | Pneumopathie interstitielle (rare) | Interstitial pneumonitis (rare) |
| 98 | `drugDoses.gemci.cautions.thrombocytopenia` | Thrombopénie dose-limitante — réduire J8 si < 50 G/L | Dose-limiting thrombocytopenia — reduce D8 dose if < 50 × 10⁹/L |
| 99 | `drugDoses.gemci.cautions.ild` | Pneumopathie interstitielle — stopper si toux + dyspnée | Interstitial pneumonitis — discontinue if cough + dyspnea |
| 100 | `drugDoses.gemci.cautions.flush` | Flush cutané réactionnel (bénin) | Transient cutaneous flushing (benign) |
| 101 | `drugDoses.gemci.cautions.fluLike` | Syndrome pseudo-grippal J3-5 | Flu-like syndrome D3–5 |
| 102 | `drugDoses.vino.name` | Vinorelbine | Vinorelbine |
| 103 | `drugDoses.vino.brandName` | Navelbine | Navelbine |
| 104 | `drugDoses.vino.dose` | IV : 25–30 mg/m²/sem · PO : 60 mg/m²/sem (×3) puis 80 mg/m²/sem | IV: 25–30 mg/m²/week · PO: 60 mg/m²/week (×3) then 80 mg/m²/week |
| 105 | `drugDoses.vino.schedule` | Hebdomadaire · Perfusion IV rapide (6-10 min) | Weekly · Rapid IV infusion (6–10 min) |
| 106 | `drugDoses.vino.indication` | Métastatique 2ème ligne+ · Patiente âgée (tolérance acceptable) | Metastatic second-line and beyond · Older patients (acceptable tolerability) |
| 107 | `drugDoses.vino.monitoring.cbc` | NFS hebdomadaire (neutropénie dose-limitante) | Weekly CBC (dose-limiting neutropenia) |
| 108 | `drugDoses.vino.monitoring.constipation` | Constipation — surveillance occlusion | Constipation — monitor for bowel obstruction |
| 109 | `drugDoses.vino.monitoring.neurotoxicity` | Neurotoxicité (moindre que taxanes) | Neurotoxicity (less than taxanes) |
| 110 | `drugDoses.vino.cautions.vesicant` | Vésicant — voie centrale ou voie veineuse de bon calibre | Vesicant — central line or large-bore peripheral vein |
| 111 | `drugDoses.vino.cautions.constipation` | Constipation sévère pouvant évoluer en occlusion | Severe constipation that can progress to bowel obstruction |
| 112 | `drugDoses.vino.cautions.poForm` | Forme PO : à avaler entier avec eau (ne pas croquer) | PO form: swallow whole with water (do not chew) |
| 113 | `drugDoses.vino.cautions.neutropenia` | Neutropénie fréquente — G-CSF si nécessaire | Neutropenia is common — G-CSF if needed |
| 114 | `drugDoses.erib.name` | Éribuline | Eribulin |
| 115 | `drugDoses.erib.brandName` | Halaven | Halaven |
| 116 | `drugDoses.erib.dose` | 1.23 mg/m² J1, J8 | 1.4 mg/m² D1, D8 (EU label: 1.23 mg/m² as free base) |
| 117 | `drugDoses.erib.schedule` | J1, J8 q3sem · ≥ 2 lignes MBC | D1, D8 q3w · ≥ 2 prior lines in MBC |
| 118 | `drugDoses.erib.indication` | Métastatique ≥ 2 lignes prétraitées (EMBRACE) · TNBC : bénéfice OS | Metastatic, ≥ 2 prior lines (EMBRACE) · TNBC: OS benefit |
| 119 | `drugDoses.erib.monitoring.cbc` | NFS avant J1 et J8 | CBC before D1 and D8 |
| 120 | `drugDoses.erib.monitoring.ecg` | ECG (allongement QT) | ECG (QT prolongation) |
| 121 | `drugDoses.erib.monitoring.neuropathy` | Neuropathie périphérique cumulatif | Cumulative peripheral neuropathy |
| 122 | `drugDoses.erib.monitoring.lfts` | Bilan hépatique (ajustement si hépatique) | LFTs (dose adjustment in hepatic impairment) |
| 123 | `drugDoses.erib.cautions.qt` | Allongement QT — corriger K+ et Mg2+ avant traitement | QT prolongation — correct potassium and magnesium before treatment |
| 124 | `drugDoses.erib.cautions.neuropathy` | Neuropathie périphérique cumulative (dose-limitante) | Cumulative peripheral neuropathy (dose-limiting) |
| 125 | `drugDoses.erib.cautions.neutropenia` | Neutropénie grade 3-4 fréquente — G-CSF prophylactique possible | Grade 3–4 neutropenia is common — prophylactic G-CSF may be considered |
| 126 | `drugDoses.erib.cautions.doseAdjust` | Ajustement dose si DFG 15-49 ou hépatique modéré | Dose adjustment if GFR 15–49 mL/min or moderate hepatic impairment |
| 127 | `drugDoses.carbo.name` | Carboplatine | Carboplatin |
| 128 | `drugDoses.carbo.brandName` | Paraplatine | Paraplatin |
| 129 | `drugDoses.carbo.dose` | AUC 5-6 q3sem · AUC 2 hebdo (TNBC néo) | AUC 5–6 q3w · AUC 2 weekly (neoadjuvant TNBC) |
| 130 | `drugDoses.carbo.schedule` | Dose = AUC × (DFG + 25) — Formule de Calvert | Dose = AUC × (GFR + 25) — Calvert formula |
| 131 | `drugDoses.carbo.indication` | TNBC néoadjuvant (+ Paclitaxel ± Pembrolizumab) · gBRCA+ (BRCA1/2 muté) | Neoadjuvant TNBC (+ Paclitaxel ± Pembrolizumab) · gBRCA+ (BRCA1/2 mutated) |
| 132 | `drugDoses.carbo.monitoring.gfr` | DFG avant chaque cycle (formule Cockcroft ou MDRD) | GFR before each cycle (Cockcroft-Gault or MDRD) |
| 133 | `drugDoses.carbo.monitoring.thrombocytopenia` | Thrombopénie cumulative (nadir J21) | Cumulative thrombocytopenia (nadir D21) |
| 134 | `drugDoses.carbo.monitoring.audiogram` | Audiogramme (ototoxicité) | Audiogram (ototoxicity) |
| 135 | `drugDoses.carbo.monitoring.cbc` | NFS complète | CBC |
| 136 | `drugDoses.carbo.cautions.auc` | Ajuster AUC selon DFG (Formule Calvert indispensable) | Adjust AUC to GFR (Calvert formula is essential) |
| 137 | `drugDoses.carbo.cautions.thrombocytopenia` | Thrombopénie dose-limitante — AUC 2 si hebdo | Dose-limiting thrombocytopenia — AUC 2 if weekly |
| 138 | `drugDoses.carbo.cautions.allergy` | Allergie platines (croisée Cisplatine) — risque augmenté après 7 cycles | Platinum allergy (cross-reactive with Cisplatin) — increased risk after 7 cycles |
| 139 | `drugDoses.carbo.cautions.ototoxicity` | Ototoxicité cumulative | Cumulative ototoxicity |

## Clinician review — RESOLVED

All three brand-name flags resolved to the US brand name (FR values unchanged):
`#15 epi.brandName → Ellence` · `#28 cyclo.brandName → Cytoxan` · `#128 carbo.brandName → Paraplatin`.

Additional corrections from review:
- `#76 doce.cautions.nailChanges` EN → "Nail changes (onychodystrophy)"
- `#116 erib.dose` EN → "1.4 mg/m² D1, D8 (EU label: 1.23 mg/m² as free base)" (FDA label states 1.4 mg/m² eribulin mesylate; 1.23 mg/m² is the EMA free-base figure)
- `#117 erib.schedule` EN → "D1, D8 q3w · ≥ 2 prior lines in MBC"
- `#123 erib.cautions.qt` EN → "…correct potassium and magnesium before treatment"
- `#126 erib.cautions.doseAdjust` EN → "…GFR 15–49 mL/min or moderate hepatic impairment"
- `#135 carbo.monitoring.cbc` EN → "CBC" (matches the other NFS rows)

## Notes

- **#98** `< 50 G/L` rendered as `< 50 × 10⁹/L` (French hematology giga/L → SI per glossary §1 superscript style).
- **Brand names identical in both languages** (Adriamycin, Taxol, Xeloda, Gemzar, Navelbine, Halaven) are still given an `en` key with an identical value, to keep fr/en key sets aligned.
- **check-i18n** will emit `fr-numeric` *warnings* (not failures) on English thousands separators like `1,250` — its `/\d,\d/` heuristic cannot distinguish an English thousands comma from a French decimal comma. The comma form is required by glossary §1.
- Out-of-scope fix also applied: `en.ts` `searchIndex.doce.subtitle` "Taxotère" → "Taxotere".
