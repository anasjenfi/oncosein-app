# Translation Review — Batch 4 (final): Immunotherapy + Endocrine + Targeted

Source: `app/drug-doses.tsx` `buildDrugs()`. Agents in scope (12): Pembrolizumab
(`class: 'immuno'`); Tamoxifen, Letrozole, Anastrozole, Exemestane, Fulvestrant,
Leuprolide (`class: 'ht'`); Everolimus, Alpelisib, Sacituzumab govitecan, Zoledronic
acid, Denosumab (`class: 'cible'`).

This is the last batch of drug entries for this screen — after it, the `DRUGS` array
holds no French literals.

Rules: `TRANSLATION_GLOSSARY.md` v1.0, batches 1–3 conventions, including the post-batch-2
§8 correction (`interrompre` → interrupt / temporary; `arrêt définitif` → permanent
discontinuation; `stopper` → hold).
- §0 INN spelling → English: `Tamoxifène → Tamoxifen`, `Létrozole → Letrozole`, `Exémestane → Exemestane`, `Évérolimus → Everolimus`, `Dénosumab → Denosumab`, `Acide Zolédronique → Zoledronic acid`, `Fluoxétine → Fluoxetine`, `Paroxétine → Paroxetine`, `Lopéramide → Loperamide`, `Metformine → Metformin`, `Paracétamol → acetaminophen` (US register). Trial names never translated (KEYNOTE-522/-355, ATLAS, BCPT, ATAC, BIG 1-98, TEAM, IES, FALCON, CONFIRM, SOFT, TEXT, BOLERO-2, SOLAR-1, BYLieve, ASCENT, TROPiCS-02, AZURE, STUDY 20050136). Biomarkers unchanged (PD-L1, CPS, ESR1, PIK3CA, UGT1A1, HbA1c).
- §1: decimal comma → period (`HR 0,43 → 0.43`, `13,9 → 13.9`), thin-space/hyphen thousands → comma (`500-1000 → 500–1,000`), no space before `%` / `:`, en dash for ranges, `-2` → `−2` (minus).
- §2 abbrevs: NFS → CBC, Bilan hépatique → LFTs, TSH/T4L → TSH / free T4, Glycémie → blood glucose, DFG → GFR, RH+ → HR+, `HER2-` → `HER2−`, IA → AI, TDM → CT, SNC → CNS.
- §3 dosing: q3sem/q4sem/q6sem → q3w/q4w/q6w, `q12 sem` → q12w, `q3 mois` / `q6 mois` → every 3 / 6 months, J1/J8/J15/J29 → D1/D8/D15/D29, `mg/j` → mg/day, 2×/j → BID, Continu / en continu → Continuous / continuously, `Associé à` → In combination with, Jusqu'à progression → Until progression.
- §5 setting: néoadjuvant → neoadjuvant (spelled out), `1ère/2ème ligne` → first-/second-line, `stade II-III` → stage II–III, préménopause/postménopause → premenopausal/postmenopausal.
- §8 verbs: pauser / pause → hold, `Réduire à/si` → Reduce to / Reduce dose if, Surveiller → Monitor, Pneumopathie → Pneumonitis (+ Colite/Hépatite/Thyroïdite → Colitis/Hepatitis/Thyroiditis, Insuffisance surrénale → Adrenal insufficiency, Diabète auto-immun → Autoimmune diabetes), `Tout irAE grade ≥ 2 : pauser` → "Any grade ≥ 2 irAE: hold therapy".
- §9: obligatoire → required, `haut risque` → high-risk, Muté → mutated.
- Symbols `· → ± ≥ ≤ × ≠` preserved verbatim; emphasis caps preserved (`HYPERGLYCÉMIE SÉVÈRE` → `SEVERE HYPERGLYCEMIA`, `EXAMEN DENTAIRE OBLIGATOIRE` → `MANDATORY DENTAL EXAM`, `TOUTES LES SEMAINES` → `WEEKLY`, `CHAQUE` → `EVERY`).

Structural note: `buildDrugs(t)` / `useMemo` already exist. `monitoring` / `cautions`
stay `string[]`, one object subkey per element (camelCase), per convention.

| # | key | FR | EN |
|---|---|---|---|
| 1 | `drugDoses.pembro.name` | Pembrolizumab | Pembrolizumab |
| 2 | `drugDoses.pembro.brandName` | Keytruda | Keytruda |
| 3 | `drugDoses.pembro.dose` | 200 mg q3sem (ou 400 mg q6sem) | 200 mg q3w (or 400 mg q6w) |
| 4 | `drugDoses.pembro.schedule` | KEYNOTE-522 : 8 cycles néo + 9 cycles adj · KEYNOTE-355 : MBC 1ère ligne PD-L1+ | KEYNOTE-522: 8 neoadjuvant cycles + 9 adjuvant cycles · KEYNOTE-355: first-line MBC, PD-L1+ |
| 5 | `drugDoses.pembro.indication` | TNBC néoadjuvant stade II-III (KEYNOTE-522 pCR+24 %) · TNBC MBC PD-L1 CPS ≥ 10 (K-355) | Neoadjuvant TNBC, stage II–III (KEYNOTE-522, pCR +24%) · TNBC MBC, PD-L1 CPS ≥ 10 (K-355) |
| 6 | `drugDoses.pembro.monitoring.iraeSymptoms` | Symptômes irAE (thyroïde, poumon, foie, côlon, rein, peau, SNC) | irAE symptoms (thyroid, lung, liver, colon, kidney, skin, CNS) |
| 7 | `drugDoses.pembro.monitoring.thyroid` | TSH / T4L (baseline puis q3 mois) | TSH / free T4 (baseline then every 3 months) |
| 8 | `drugDoses.pembro.monitoring.lfts` | Bilan hépatique | LFTs |
| 9 | `drugDoses.pembro.monitoring.glucose` | Glycémie (diabète auto-immun) | Blood glucose (autoimmune diabetes) |
| 10 | `drugDoses.pembro.cautions.iraeTypes` | irAE : pneumopathie, colite, hépatite, thyroïdite, insuffisance surrénale | irAE: pneumonitis, colitis, hepatitis, thyroiditis, adrenal insufficiency |
| 11 | `drugDoses.pembro.cautions.grade2` | Tout irAE grade ≥ 2 : pauser + Prednisone 1-2 mg/kg/j | Any grade ≥ 2 irAE: hold therapy + Prednisone 1–2 mg/kg/day |
| 12 | `drugDoses.pembro.cautions.grade3` | Grade ≥ 3 : arrêt définitif + Prednisone forte dose | Grade ≥ 3: permanent discontinuation + high-dose Prednisone |
| 13 | `drugDoses.pembro.cautions.contraindications` | CI maladies auto-immunes actives sévères · Greffés organes solides | Contraindicated in severe active autoimmune disease · Solid organ transplant recipients |
| 14 | `drugDoses.tamox.name` | Tamoxifène | Tamoxifen |
| 15 | `drugDoses.tamox.brandName` | Nolvadex | Nolvadex |
| 16 | `drugDoses.tamox.dose` | 20 mg/j | 20 mg/day |
| 17 | `drugDoses.tamox.schedule` | 5 ans (adjuvant standard) · 10 ans (haut risque — ATLAS) | 5 years (standard adjuvant) · 10 years (high-risk — ATLAS) |
| 18 | `drugDoses.tamox.indication` | Adjuvant RH+ préménopause · MBC RH+ · Prévention (BCPT) | Adjuvant HR+ premenopausal · HR+ MBC · Prevention (BCPT) |
| 19 | `drugDoses.tamox.monitoring.gyn` | Gynécologie annuelle (risque cancer endomètre) | Annual gynecologic exam (endometrial cancer risk) |
| 20 | `drugDoses.tamox.monitoring.eye` | Bilan ophtalmologique si symptômes (cataracte/rétinopathie rare) | Eye exam if symptomatic (cataract/retinopathy are rare) |
| 21 | `drugDoses.tamox.monitoring.vte` | TVP/EP — signes cliniques | DVT/PE — clinical signs |
| 22 | `drugDoses.tamox.cautions.vte` | Thromboembolie veineuse — CI si ATCD · Antifibrinolytiques CI | Venous thromboembolism — contraindicated if prior history · Antifibrinolytics contraindicated |
| 23 | `drugDoses.tamox.cautions.endometrial` | Cancer de l'endomètre (x2-3) — signaler tout saignement vaginal | Endometrial cancer (×2–3) — report any vaginal bleeding |
| 24 | `drugDoses.tamox.cautions.cyp2d6` | Éviter inhibiteurs CYP2D6 forts (Fluoxétine, Paroxétine → réduit efficacité) | Avoid strong CYP2D6 inhibitors (Fluoxetine, Paroxetine → reduced efficacy) |
| 25 | `drugDoses.tamox.cautions.hotFlashes` | Bouffées de chaleur — traitement si invalidantes (Véralipride, ISRS autorisés) | Hot flashes — treat if disabling (Veralipride, SSRIs permitted) |
| 26 | `drugDoses.letro.name` | Létrozole | Letrozole |
| 27 | `drugDoses.letro.brandName` | Femara | Femara |
| 28 | `drugDoses.letro.dose` | 2.5 mg/j | 2.5 mg/day |
| 29 | `drugDoses.letro.schedule` | Continu · 5 ans (adjuvant standard) · ± Extension jusqu'à 10 ans | Continuous · 5 years (standard adjuvant) · ± extension to 10 years |
| 30 | `drugDoses.letro.indication` | Adjuvant RH+ postménopause · MBC RH+/HER2- ± CDK4/6i · Néoadjuvant (TEAM) | Adjuvant HR+ postmenopausal · HR+/HER2− MBC ± CDK4/6i · Neoadjuvant (TEAM) |
| 31 | `drugDoses.letro.monitoring.dexa` | Ostéodensitométrie (DEXA) baseline puis /2 ans | Bone density (DEXA) at baseline then every 2 years |
| 32 | `drugDoses.letro.monitoring.lipids` | Bilan lipidique annuel | Annual lipid panel |
| 33 | `drugDoses.letro.monitoring.joints` | Symptômes articulaires/myalgies | Joint symptoms/myalgias |
| 34 | `drugDoses.letro.cautions.msSyndrome` | Syndrome articulaire (myalgies, arthralgies) — très fréquent | Musculoskeletal syndrome (myalgias, arthralgias) — very common |
| 35 | `drugDoses.letro.cautions.osteoporosis` | Ostéoporose cumulative — supplémenter Ca2+ + Vitamine D · Bisphosphonates si T-score ≤ -2 | Cumulative osteoporosis — supplement calcium + vitamin D · Bisphosphonates if T-score ≤ −2 |
| 36 | `drugDoses.letro.cautions.pregnancy` | CI si grossesse (tératogène) | Contraindicated in pregnancy (teratogenic) |
| 37 | `drugDoses.letro.cautions.vaginalDryness` | Sécheresse vaginale — traitement local autorisé | Vaginal dryness — topical treatment permitted |
| 38 | `drugDoses.anast.name` | Anastrozole | Anastrozole |
| 39 | `drugDoses.anast.brandName` | Arimidex | Arimidex |
| 40 | `drugDoses.anast.dose` | 1 mg/j | 1 mg/day |
| 41 | `drugDoses.anast.schedule` | Continu · 5 ans adjuvant · Postménopause | Continuous · 5 years adjuvant · Postmenopausal |
| 42 | `drugDoses.anast.indication` | Adjuvant RH+ postménopause (ATAC) · MBC RH+/HER2- 1ère ligne | Adjuvant HR+ postmenopausal (ATAC) · First-line HR+/HER2− MBC |
| 43 | `drugDoses.anast.monitoring.dexa` | DEXA baseline puis /2 ans | DEXA at baseline then every 2 years |
| 44 | `drugDoses.anast.monitoring.lfts` | Bilan hépatique si symptômes | LFTs if symptomatic |
| 45 | `drugDoses.anast.monitoring.joints` | Symptômes articulaires | Joint symptoms |
| 46 | `drugDoses.anast.cautions.profile` | Profil similaire Létrozole (ATAC vs BIG 1-98) | Profile similar to Letrozole (ATAC vs. BIG 1-98) |
| 47 | `drugDoses.anast.cautions.osteoporosis` | Ostéoporose — supplémentation Ca2+/Vit D systématique | Osteoporosis — routine calcium/vitamin D supplementation |
| 48 | `drugDoses.anast.cautions.arthralgia` | Arthralgie fréquente | Arthralgia is common |
| 49 | `drugDoses.anast.cautions.premenopause` | CI si préménopause sans suppression ovarienne | Contraindicated in premenopausal patients without ovarian suppression |
| 50 | `drugDoses.exemest.name` | Exémestane | Exemestane |
| 51 | `drugDoses.exemest.brandName` | Aromasine | Aromasin **[VERIFY: brand — FR "Aromasine" vs US "Aromasin"]** |
| 52 | `drugDoses.exemest.dose` | 25 mg/j | 25 mg/day |
| 53 | `drugDoses.exemest.schedule` | Continu · Séquentiel après Tamoxifène (2-3 ans → 2-3 ans Exemestane) | Continuous · Sequential after Tamoxifen (2–3 years → 2–3 years Exemestane) |
| 54 | `drugDoses.exemest.indication` | Adjuvant séquentiel post-Tamoxifène (IES) · MBC après NSAI · + Évérolimus (BOLERO-2) | Sequential adjuvant after Tamoxifen (IES) · MBC after a NSAI · + Everolimus (BOLERO-2) |
| 55 | `drugDoses.exemest.monitoring.dexa` | DEXA | DEXA |
| 56 | `drugDoses.exemest.monitoring.glucose` | Glycémie (légère insulinorésistance) | Blood glucose (mild insulin resistance) |
| 57 | `drugDoses.exemest.monitoring.joints` | Symptômes articulaires | Joint symptoms |
| 58 | `drugDoses.exemest.cautions.arthralgia` | Moins d'arthralgie que NSAI (anastrozole/létrozole) selon certaines études | Less arthralgia than NSAIs (anastrozole/letrozole) in some studies |
| 59 | `drugDoses.exemest.cautions.steroidal` | Stéroïdien (≠ non-stéroïdien) — pas de résistance croisée complète | Steroidal (≠ non-steroidal) — no complete cross-resistance |
| 60 | `drugDoses.exemest.cautions.osteoporosis` | Ostéoporose : supplémenter | Osteoporosis: supplement |
| 61 | `drugDoses.exemest.cautions.withEverolimus` | Association Évérolimus : surveiller mucite, pneumopathie, glycémie | With Everolimus: monitor for mucositis, pneumonitis, blood glucose |
| 62 | `drugDoses.fulv.name` | Fulvestrant | Fulvestrant |
| 63 | `drugDoses.fulv.brandName` | Faslodex | Faslodex |
| 64 | `drugDoses.fulv.dose` | 500 mg IM (2 injections de 250 mg dans chaque fessier) | 500 mg IM (two 250 mg injections, one in each buttock) |
| 65 | `drugDoses.fulv.schedule` | J1, J15, J29 puis q4sem | D1, D15, D29 then q4w |
| 66 | `drugDoses.fulv.indication` | MBC RH+ postménopause (FALCON, CONFIRM) · + CDK4/6i 2ème ligne · MBC ESR1 muté | HR+ postmenopausal MBC (FALCON, CONFIRM) · + CDK4/6i second-line · ESR1-mutated MBC |
| 67 | `drugDoses.fulv.monitoring.injectionSite` | Réaction locale injection (fréquente — rotation sites) | Injection-site reaction (common — rotate sites) |
| 68 | `drugDoses.fulv.monitoring.lfts` | Bilan hépatique | LFTs |
| 69 | `drugDoses.fulv.monitoring.bone` | Tolérance osseuse (moins d'effet sur os vs IA) | Bone tolerability (less bone effect than AIs) |
| 70 | `drugDoses.fulv.cautions.administration` | Administration IM lente (1-2 min par injection) par professionnel | Slow IM administration (1–2 min per injection) by a healthcare professional |
| 71 | `drugDoses.fulv.cautions.twoInjections` | Deux injections en même temps (500 mg total) | Two injections at the same visit (500 mg total) |
| 72 | `drugDoses.fulv.cautions.coagulopathy` | Contre-indication si coagulopathie/anticoagulants (IM) | Contraindicated in coagulopathy / on anticoagulants (IM route) |
| 73 | `drugDoses.fulv.cautions.noOral` | Pas de forme PO disponible | No oral formulation available |
| 74 | `drugDoses.leupro.name` | Leuproréline (OFS) | Leuprolide (OFS) **[VERIFY: INN — "leuprolide" (US/USAN) vs "leuprorelin" (rINN)]** |
| 75 | `drugDoses.leupro.brandName` | Enantone / Eligard | Lupron Depot / Eligard **[VERIFY: brand — "Enantone" not marketed in the US]** |
| 76 | `drugDoses.leupro.dose` | 3.75 mg SC q4sem · 11.25 mg SC q3 mois | 3.75 mg SC q4w · 11.25 mg SC every 3 months |
| 77 | `drugDoses.leupro.schedule` | Injections régulières + Tamoxifène ou IA · Durée : 2-5 ans selon risque | Regular injections + Tamoxifen or an AI · Duration: 2–5 years by risk |
| 78 | `drugDoses.leupro.indication` | OFS (Ovarian Function Suppression) préménopause RH+ N+ · + Tamoxifène (SOFT) · + IA (SOFT/TEXT) | OFS (ovarian function suppression), premenopausal HR+ N+ · + Tamoxifen (SOFT) · + an AI (SOFT/TEXT) |
| 79 | `drugDoses.leupro.monitoring.hormones` | FSH/LH/E2 (confirmer castration — E2 < 2.72 pg/mL) | FSH/LH/E2 (confirm castration — E2 < 2.72 pg/mL) |
| 80 | `drugDoses.leupro.monitoring.dexa` | DEXA (ostéoporose accélérée + IA) | DEXA (accelerated osteoporosis with an AI) |
| 81 | `drugDoses.leupro.monitoring.menopausal` | Symptômes climatériques | Menopausal symptoms |
| 82 | `drugDoses.leupro.cautions.flare` | Flare initial (augmentation E2 semaine 1) — éviter si MBC hormonosensible active | Initial flare (E2 rise in week 1) — avoid in active hormone-sensitive MBC |
| 83 | `drugDoses.leupro.cautions.hotFlashes` | Bouffées de chaleur très fréquentes et sévères | Hot flashes, very frequent and severe |
| 84 | `drugDoses.leupro.cautions.boneLoss` | Perte osseuse rapide si associé aux IA — biphosphonates systématiques | Rapid bone loss when combined with an AI — routine bisphosphonates |
| 85 | `drugDoses.leupro.cautions.confirmCastration` | Confirmer castration biologique (E2 mesuré) | Confirm biochemical castration (measured E2) |
| 86 | `drugDoses.evero.name` | Évérolimus | Everolimus |
| 87 | `drugDoses.evero.brandName` | Afinitor | Afinitor |
| 88 | `drugDoses.evero.dose` | 10 mg/j en continu | 10 mg/day continuously |
| 89 | `drugDoses.evero.schedule` | Associé à Exémestane 25 mg/j · Jusqu'à progression | In combination with Exemestane 25 mg/day · Until progression |
| 90 | `drugDoses.evero.indication` | RH+/HER2- MBC après récidive sous NSAI (BOLERO-2 — PFS HR 0,43) | HR+/HER2− MBC after recurrence on a NSAI (BOLERO-2 — PFS HR 0.43) |
| 91 | `drugDoses.evero.monitoring.mucositis` | Mucite (très fréquente — grade 1-2 : bains de bouche)&nbsp; | Mucositis (very common — grade 1–2: mouthwash) |
| 92 | `drugDoses.evero.monitoring.pneumonitis` | Pneumopathie interstitielle non-infectieuse (TDM si toux/dyspnée) | Non-infectious interstitial pneumonitis (CT if cough/dyspnea) |
| 93 | `drugDoses.evero.monitoring.glucose` | Glycémie et HbA1c (diabète fréquent) | Blood glucose and HbA1c (diabetes is common) |
| 94 | `drugDoses.evero.monitoring.lipids` | Bilan lipidique (triglycérides, cholestérol) | Lipid panel (triglycerides, cholesterol) |
| 95 | `drugDoses.evero.monitoring.cbc` | NFS (cytopénies) | CBC (cytopenias) |
| 96 | `drugDoses.evero.cautions.stomatitis` | Mucite stomatite grade ≥ 3 : réduire à 5 mg/j | Grade ≥ 3 stomatitis/mucositis: reduce to 5 mg/day |
| 97 | `drugDoses.evero.cautions.pneumonitis` | Pneumopathie : pause + corticoïdes si confirmée | Pneumonitis: hold + corticosteroids if confirmed |
| 98 | `drugDoses.evero.cautions.cyp3a4` | Interactions CYP3A4 nombreuses (inhibiteurs doublent exposition) | Numerous CYP3A4 interactions (inhibitors double exposure) |
| 99 | `drugDoses.evero.cautions.infection` | Risque infectieux accru (immunosuppresseur) | Increased infection risk (immunosuppressant) |
| 100 | `drugDoses.evero.cautions.woundHealing` | Cicatrisation altérée — arrêter avant chirurgie | Impaired wound healing — stop before surgery |
| 101 | `drugDoses.alpel.name` | Alpelisib | Alpelisib |
| 102 | `drugDoses.alpel.brandName` | Piqray | Piqray |
| 103 | `drugDoses.alpel.dose` | 300 mg/j + Fulvestrant 500 mg | 300 mg/day + Fulvestrant 500 mg |
| 104 | `drugDoses.alpel.schedule` | Continu · PIK3CA muté (tissu ou cfDNA) | Continuous · PIK3CA-mutated (tissue or cfDNA) |
| 105 | `drugDoses.alpel.indication` | RH+/HER2- MBC PIK3CA muté après CDK4/6i (SOLAR-1) · cfDNA BYLieve | HR+/HER2− MBC, PIK3CA-mutated, after CDK4/6i (SOLAR-1) · cfDNA (BYLieve) |
| 106 | `drugDoses.alpel.monitoring.glucose` | Glycémie à jeun (et postprandiale) — TOUTES LES SEMAINES le 1er mois puis mensuel | Fasting blood glucose (and postprandial) — WEEKLY for the first month, then monthly |
| 107 | `drugDoses.alpel.monitoring.hba1c` | HbA1c baseline | HbA1c at baseline |
| 108 | `drugDoses.alpel.monitoring.creatinine` | Créatinine (SJS/TEN cutané — chercher rash) | Creatinine (cutaneous SJS/TEN — check for rash) |
| 109 | `drugDoses.alpel.monitoring.cbcLfts` | NFS, bilan hépatique | CBC, LFTs |
| 110 | `drugDoses.alpel.cautions.hyperglycemia` | HYPERGLYCÉMIE SÉVÈRE fréquente — Metformine prophylactique si glycémie normale à baseline | SEVERE HYPERGLYCEMIA is common — prophylactic Metformin if blood glucose normal at baseline |
| 111 | `drugDoses.alpel.cautions.doseReduce` | Réduire à 250 mg si hyperglycémie grade 3 (> 13,9 mmol/L) | Reduce to 250 mg if grade 3 hyperglycemia (> 13.9 mmol/L) |
| 112 | `drugDoses.alpel.cautions.rash` | Rash cutané (éruption maculopapuleuse) — antihistaminiques | Skin rash (maculopapular eruption) — antihistamines |
| 113 | `drugDoses.alpel.cautions.sjsTen` | SJS/TEN rare mais grave — arrêt immédiat si bulleux | SJS/TEN rare but serious — stop immediately if blistering |
| 114 | `drugDoses.alpel.cautions.giEffects` | Diarrhée, nausées fréquentes | Diarrhea, nausea are common |
| 115 | `drugDoses.sacitu.name` | Sacituzumab govitecan | Sacituzumab govitecan |
| 116 | `drugDoses.sacitu.brandName` | Trodelvy | Trodelvy |
| 117 | `drugDoses.sacitu.dose` | 10 mg/kg J1, J8 | 10 mg/kg D1, D8 |
| 118 | `drugDoses.sacitu.schedule` | J1, J8 q3sem · Jusqu'à progression | D1, D8 q3w · Until progression |
| 119 | `drugDoses.sacitu.indication` | TNBC MBC ≥ 2 lignes (ASCENT OS HR 0,48) · RH+/HER2-Low MBC (TROPiCS-02) | TNBC MBC, ≥ 2 prior lines (ASCENT OS HR 0.48) · HR+/HER2-low MBC (TROPiCS-02) |
| 120 | `drugDoses.sacitu.monitoring.cbc` | NFS (neutropénie grade 3-4 — G-CSF prophylactique recommandé) | CBC (grade 3–4 neutropenia — prophylactic G-CSF recommended) |
| 121 | `drugDoses.sacitu.monitoring.diarrhea` | Diarrhée (grade 3-4 fréquente — Lopéramide précoce) | Diarrhea (grade 3–4 common — early Loperamide) |
| 122 | `drugDoses.sacitu.monitoring.infusion` | Réactions perfusion | Infusion reactions |
| 123 | `drugDoses.sacitu.monitoring.ugt1a1` | Génotypage UGT1A1*28 si disponible | UGT1A1*28 genotyping if available |
| 124 | `drugDoses.sacitu.cautions.neutropenia` | Neutropénie sévère — G-CSF primaire recommandé (filgrastim) | Severe neutropenia — primary G-CSF recommended (filgrastim) |
| 125 | `drugDoses.sacitu.cautions.diarrhea` | Diarrhée précoce : Atropine prophylactique · Tardive : Lopéramide | Early diarrhea: prophylactic Atropine · Late: Loperamide |
| 126 | `drugDoses.sacitu.cautions.hypersensitivity` | Hypersensibilité perf — prémédication (antihistaminiques, corticoïdes) | Infusion hypersensitivity — premedication (antihistamines, corticosteroids) |
| 127 | `drugDoses.sacitu.cautions.ugt1a1` | Réduire si UGT1A1*28 homozygote (métabolisme SN-38 ralenti) | Reduce dose if UGT1A1*28 homozygous (slowed SN-38 metabolism) |
| 128 | `drugDoses.zol.name` | Acide Zolédronique | Zoledronic acid |
| 129 | `drugDoses.zol.brandName` | Zometa | Zometa |
| 130 | `drugDoses.zol.dose` | 4 mg IV en 15 min | 4 mg IV over 15 min |
| 131 | `drugDoses.zol.schedule` | MO : q4sem × 12 puis q12 sem · Adjuvant : q6 mois × 3-5 ans | Bone metastases: q4w × 12 then q12w · Adjuvant: every 6 months × 3–5 years |
| 132 | `drugDoses.zol.indication` | Métastases osseuses (SRE) · Adjuvant postménopause (AZURE OS HR 0,74) | Bone metastases (SREs) · Adjuvant postmenopausal (AZURE OS HR 0.74) |
| 133 | `drugDoses.zol.monitoring.creatinine` | Créatinine avant chaque injection (CI si DFG < 30 mL/min) | Creatinine before each injection (contraindicated if GFR < 30 mL/min) |
| 134 | `drugDoses.zol.monitoring.dental` | Bilan dentaire obligatoire avant traitement et /6 mois (ONJ) | Dental evaluation required before treatment and every 6 months (ONJ) |
| 135 | `drugDoses.zol.monitoring.calciumPhosphate` | Calcémie + Phosphorémie | Serum calcium + phosphate |
| 136 | `drugDoses.zol.monitoring.boneChem` | Bilan phosphocalcique (hypocalcémie post-injection) | Calcium-phosphate panel (post-injection hypocalcemia) |
| 137 | `drugDoses.zol.cautions.dentalExam` | EXAMEN DENTAIRE OBLIGATOIRE avant traitement · Pas d'implant, pas de chirurgie dentaire invasive sous traitement | MANDATORY DENTAL EXAM before treatment · No implants, no invasive dental surgery during treatment |
| 138 | `drugDoses.zol.cautions.onj` | ONJ (ostéonécrose de la mâchoire) — urgence dentaire spécialisée | ONJ (osteonecrosis of the jaw) — specialist dental emergency |
| 139 | `drugDoses.zol.cautions.fluLike` | Syndrome pseudogrippal J1-3 (fièvre, myalgies) — traitement : Paracétamol · Surtout 1ère injection | Flu-like syndrome D1–3 (fever, myalgias) — treatment: acetaminophen · Especially after the first injection |
| 140 | `drugDoses.zol.cautions.hypocalcemia` | Hypocalcémie : supplémenter Ca2+ + Vit D avant CHAQUE injection | Hypocalcemia: supplement calcium + vitamin D before EVERY injection |
| 141 | `drugDoses.denos.name` | Dénosumab | Denosumab |
| 142 | `drugDoses.denos.brandName` | Xgeva (MO) / Prolia (ostéoporose) | Xgeva (bone metastases) / Prolia (osteoporosis) |
| 143 | `drugDoses.denos.dose` | Xgeva 120 mg SC q4sem (MO) · Prolia 60 mg SC q6 mois (prévention) | Xgeva 120 mg SC q4w (bone metastases) · Prolia 60 mg SC every 6 months (prevention) |
| 144 | `drugDoses.denos.schedule` | Mensuel (Xgeva) · Semestriel (Prolia) | Monthly (Xgeva) · Every 6 months (Prolia) |
| 145 | `drugDoses.denos.indication` | Métastases osseuses (SRE) supérieur à Zometa (STUDY 20050136) · Prévention ostéoporose sous IA | Bone metastases (SREs), superior to Zometa (STUDY 20050136) · Osteoporosis prevention on an AI |
| 146 | `drugDoses.denos.monitoring.calcium` | Calcémie (hypocalcémie fréquente — surveiller ++) · Ca2+ + Mg2+ + Ph | Serum calcium (hypocalcemia is common — monitor ++) · calcium + magnesium + phosphate |
| 147 | `drugDoses.denos.monitoring.dental` | Bilan dentaire /6 mois (ONJ) | Dental evaluation every 6 months (ONJ) |
| 148 | `drugDoses.denos.monitoring.noRenalAdjust` | Pas d'ajustement rénal requis (≠ Zometa) | No renal dose adjustment required (≠ Zometa) |
| 149 | `drugDoses.denos.cautions.hypocalcemia` | HYPOCALCÉMIE SÉVÈRE — supplémenter Ca2+ 500-1000 mg/j + Vit D 400-800 UI/j systématiquement | SEVERE HYPOCALCEMIA — routinely supplement calcium 500–1,000 mg/day + vitamin D 400–800 IU/day |
| 150 | `drugDoses.denos.cautions.onj` | ONJ : même risque que Zolédronate — soins dentaires préventifs | ONJ: same risk as Zoledronate — preventive dental care |
| 151 | `drugDoses.denos.cautions.rebound` | Rebond après arrêt (SRE accrus) — ne pas arrêter brutalement | Rebound after stopping (increased SREs) — do not stop abruptly |
| 152 | `drugDoses.denos.cautions.noRenalCI` | Pas de CI rénale (contrairement Zometa) | No renal contraindication (unlike Zometa) |

> Row 91 FR value: the source string ends with a trailing space (`… bains de bouche) `).
> The `&nbsp;` above marks it; extract the FR value **verbatim including the space**,
> EN value trimmed.

## Flags for clinician sign-off (`[VERIFY]`)

| # | key | Issue |
|---|---|---|
| 51 | `drugDoses.exemest.brandName` | FR `Aromasine` is the EU spelling; US brand is `Aromasin`. Rendered `Aromasin` to match batch 1–3 brand handling (FR value unchanged). Confirm. |
| 74 | `drugDoses.leupro.name` | FR `Leuproréline`. The rINN is *leuprorelin*; US/USAN and NCCN usage is *leuprolide*. Glossary §0 says "English INN spelling" but the target register is US oncology. Rendered `Leuprolide`. Confirm which the app wants. |
| 75 | `drugDoses.leupro.brandName` | FR `Enantone / Eligard`. `Enantone` (Takeda, EU) is not marketed in the US — the US depot leuprolide brands are `Lupron Depot` and `Eligard`. Rendered `Lupron Depot / Eligard`. Confirm. |

## `≠` symbol — reviewer precedent (not flagged, listed for awareness)

Batches 2 (#10) and 3 (#38) were corrected on review from `≠` to the word "unlike"
because "the ≠ symbol does not read as prose in English". Glossary §11 still says to
preserve `≠` verbatim, so the extraction keeps it. Two rows here are the same pattern —
apply the same fix if desired:
- **#59** `exemest.cautions.steroidal` — "Steroidal (≠ non-steroidal) …" → "Steroidal (unlike the non-steroidal AIs) …"
- **#148** `denos.monitoring.noRenalAdjust` — "… (≠ Zometa)" → "… (unlike Zometa)"

## French string literals remaining in `app/drug-doses.tsx` after this batch

**User-facing (1):**

| location | literal | note |
|---|---|---|
| `DrugDosesScreen` empty state (`{t('toolScreens.noResultsFor')} « {query} »`) | the French guillemets **`«`** and **`»`** wrapping the search query | The surrounding label is already translated via `toolScreens.noResultsFor`; only the quote glyphs are hardcoded. English convention is curly doubles `"…"` (or none). Needs either a locale-aware quote pair or moving the whole "No results for «x»" phrase into one `t()` call with an interpolation slot. |

**Non-user-facing (not counted):**

- Seven French section-divider **code comments** in the `buildDrugs` array:
  `// ── CHIMIOTHÉRAPIE ──`, `// ── ANTI-HER2 ──`, `// ── CDK4/6 INHIBITEURS ──`,
  `// ── PARP INHIBITEURS ──`, `// ── IMMUNOTHÉRAPIE ──`, `// ── HORMONOTHÉRAPIE ──`,
  `// ── THÉRAPIES CIBLÉES ──`. Comments only — never rendered.
- `route` values (`'IV' | 'PO' | 'SC' | 'IM'`) and `RouteChip` — clinical route codes,
  identical in both languages, not translatable.

Everything else outside `DRUGS` — screen title (`nav.drugDoses`), subtitle
(`toolScreens.drugDosesSub`), the 8 filter chips (`toolScreens.filter*`), the two
`CLASS_LABELS` maps (`toolScreens.class*`), search placeholder
(`toolScreens.searchDrugPlaceholder`), the 5 row/section labels (`drugDoses.labels.*`) —
already routes through `t()`. No `accessibilityLabel` props exist in the file.

## Notes

- **#5** uses the glossary §1 worked-example rendering verbatim ("Neoadjuvant TNBC,
  stage II–III (KEYNOTE-522, pCR +24%)").
- **#25** `Véralipride` — kept as the INN; the drug was withdrawn and never marketed in
  the US, so a US reader may not recognize it. Flag if a note or removal is wanted.
- **#139** `Paracétamol` → `acetaminophen` (US register per glossary intro), not
  "paracetamol".
- **`NSAI`** (#54, #58, #90, #92-context) kept verbatim — non-steroidal aromatase
  inhibitor; used identically in French and English oncology text.
- **`q3 mois` / `q6 mois` / `/2 ans` / `/6 mois`** rendered "every N months / years" —
  glossary §3 only defines weekly abbreviations.
- **`MO`** (métastases osseuses, #131, #142, #143) expanded to "bone metastases".
- **`SRE`/`SRE accrus`** rendered "SREs" / "increased SREs" (skeletal-related events —
  already the English term).
- **check-i18n**: expect one new `fr-numeric` *warning* on
  `drugDoses.denos.cautions.hypocalcemia` (`500–1,000` English thousands comma) — same
  known heuristic limitation as batches 1–3; required by §1. No other new warnings.
- **name / brandName** get an `en` value even when identical to `fr`, to keep the fr/en
  key sets aligned (batches 1–3 convention).
