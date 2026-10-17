# Translation Review — Batch 10 (final): ctcae-grading, recurrence-decision

Continuous mode. Same rules and key scheme as batches 6–9. After this batch the checker reports **0 French
literals in every file of `app/` and `components/`**.

Notes:
- New namespaces `ctcae`, `recurrence`. `ctcae`: the `TOXICITIES` array became `buildTOXICITIES(t)` + `useMemo`
  in the screen (search/filter still work on the translated names).
- `recurrence`: the copy-to-clipboard plan text (`handleCopyPlan`) is localized too, including its section
  separators ("--- Supportive Care ---") and line labels ("Regimen:", "Duration:", "References:").
- "G/L" (French SI shorthand) → "× 10⁹/L"; "NAC" in the hepatotoxicity row = N-acetylcysteine.
- Typo fixes in FR under ruling 1: "Régimen" → "Schéma", "supression" → "suppression".


## `app/ctcae-grading.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 1 | `ctcae.toxicities.neutropenieNeutrophilCountDecreased` | Neutropénie — Neutrophil count decreased | Neutropenia — Neutrophil count decreased |
| 2 | `ctcae.toxicities.continuerTraitementAucuneModification` | Continuer traitement · Aucune modification · Surveillance NFS | Continue treatment · No dose modification · Monitor CBC |
| 3 | `ctcae.toxicities.continuerTraitementEnvisagerG` | Continuer traitement · Envisager G-CSF secondaire · Surveillance rapprochée NFS | Continue treatment · Consider secondary G-CSF · Close CBC monitoring |
| 4 | `ctcae.toxicities.differerCycleSiPnn` | Différer cycle si PNN < 1 G/L au J1 · G-CSF thérapeutique · Réduire dose si récidive grade 3-4 | Delay the cycle if ANC < 1 × 10⁹/L on D1 · Therapeutic G-CSF · Reduce dose if grade 3–4 recurs |
| 5 | `ctcae.toxicities.anc100Mm0` | ANC <100/mm³ ; <0,1 × 10⁹/L (CTCAE v6) — Neutropénie sévère ou fébrile (T° > 38,3°C) | ANC <100/mm³; <0.1 × 10⁹/L (CTCAE v6) — Severe or febrile neutropenia (T > 38.3°C) |
| 6 | `ctcae.toxicities.urgenceHospitalisationSiFebrile` | URGENCE : Hospitalisation si fébrile · Antibiothérapie empirique large spectre · G-CSF immédiat · Réduction dose cycle suivant · Envisager prophylaxie G-CSF primaire | EMERGENCY: hospitalize if febrile · Empiric broad-spectrum antibiotics · Immediate G-CSF · Dose reduction at the next cycle · Consider primary G-CSF prophylaxis |
| 7 | `ctcae.toxicities.k125Mg100Mg` | 125 mg → 100 mg → 75 mg · Arrêt si grade 4 récidivant | 125 mg → 100 mg → 75 mg · Discontinue if grade 4 recurs |
| 8 | `ctcae.toxicities.k600Mg400Mg` | 600 mg → 400 mg → 200 mg · J8 : reporter si PNN < 0,5 G/L | 600 mg → 400 mg → 200 mg · D8: postpone if ANC < 0.5 × 10⁹/L |
| 9 | `ctcae.toxicities.k150Mg2J` | 150 mg 2×/j → 100 mg 2×/j → 50 mg 2×/j · ≤ 3 réductions | 150 mg BID → 100 mg BID → 50 mg BID · ≤ 3 reductions |
| 10 | `ctcae.toxicities.k36MgKg` | 3,6 mg/kg → 3,0 mg/kg → 2,4 mg/kg · Arrêt si grade 4 | 3.6 mg/kg → 3.0 mg/kg → 2.4 mg/kg · Discontinue if grade 4 |
| 11 | `ctcae.toxicities.eribuline` | Éribuline | Eribulin |
| 12 | `ctcae.toxicities.anemieAnemia` | Anémie — Anemia | Anemia |
| 13 | `ctcae.toxicities.continuerSurveillanceMensuelleSupplementation` | Continuer · Surveillance mensuelle · Supplémentation en fer si carence | Continue · Monthly monitoring · Iron supplementation if deficient |
| 14 | `ctcae.toxicities.epoSiEligibleTransfusion` | EPO si éligible · Transfusion si symptômes · Différer si symptomatique important · Bilan étiologique (fer, folates, B12) | ESA if eligible · Transfusion if symptomatic · Delay if markedly symptomatic · Etiologic workup (iron, folate, B12) |
| 15 | `ctcae.toxicities.hgb80G` | Hgb <8,0 g/dL ; <4,9 mmol/L ; <80 g/L ; transfusion indiquée (CTCAE v6) | Hgb <8.0 g/dL; <4.9 mmol/L; <80 g/L; transfusion indicated (CTCAE v6) |
| 16 | `ctcae.toxicities.transfusionCgrPauseTraitement` | Transfusion CGR · Pause traitement jusqu'à Hb ≥ 8 g/dL · Réduire dose PARP inhibiteur (Olaparib : 300 → 250 mg 2×/j · Talazoparib : 1 → 0,75 mg/j) | Packed red cell transfusion · Hold treatment until Hb ≥ 8 g/dL · Reduce PARP inhibitor dose (Olaparib: 300 → 250 mg BID · Talazoparib: 1 → 0.75 mg/day) |
| 17 | `ctcae.toxicities.consequencesMenacantLePronostic` | Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6) | Life-threatening consequences; urgent intervention indicated (CTCAE v6) |
| 18 | `ctcae.toxicities.transfusionUrgenteArretTraitement` | Transfusion urgente · Arrêt traitement temporaire · Réduction dose obligatoire à reprise · Avis hématologique | Urgent transfusion · Temporary treatment interruption · Dose reduction required on resumption · Hematology consultation |
| 19 | `ctcae.toxicities.k300Mg2J` | 300 mg 2×/j → 250 mg 2×/j → 200 mg 2×/j · Arrêt si grade 4 récidivant | 300 mg BID → 250 mg BID → 200 mg BID · Discontinue if grade 4 recurs |
| 20 | `ctcae.toxicities.thrombopenieThrombocytopenia` | Thrombopénie — Thrombocytopenia | Thrombocytopenia — Platelet count decreased |
| 21 | `ctcae.toxicities.tDm1GemcitabineCarboplatine` | T-DM1 · Gemcitabine · Carboplatine · Éribuline · Chimio | T-DM1 · Gemcitabine · Carboplatin · Eribulin · Chemo |
| 22 | `ctcae.toxicities.continuerEviterAinsEt` | Continuer · Éviter AINS et aspirine · Surveillance NFS | Continue · Avoid NSAIDs and aspirin · Monitor CBC |
| 23 | `ctcae.toxicities.continuerSaufSiHemorragie` | Continuer sauf si hémorragie · Éviter gestes invasifs · Réduire si T-DM1 (→ 3,0 mg/kg) | Continue unless bleeding · Avoid invasive procedures · Reduce if T-DM1 (→ 3.0 mg/kg) |
| 24 | `ctcae.toxicities.plaquettes5000010` | Plaquettes <50 000 – 10 000/mm³ ; <50,0 – 10,0 × 10⁹/L ; transfusion indiquée (CTCAE v6) | Platelets <50,000–10,000/mm³; <50.0–10.0 × 10⁹/L; transfusion indicated (CTCAE v6) |
| 25 | `ctcae.toxicities.pauseTraitementTransfusionSi` | Pause traitement · Transfusion si < 20 G/L ou hémorragie · T-DM1 : 3,6 → 3,0 mg/kg à reprise | Hold treatment · Transfusion if < 20 × 10⁹/L or bleeding · T-DM1: 3.6 → 3.0 mg/kg on resumption |
| 26 | `ctcae.toxicities.plaquettes10000Mm` | Plaquettes <10 000/mm³ ; <10,0 × 10⁹/L ; conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6) | Platelets <10,000/mm³; <10.0 × 10⁹/L; life-threatening consequences; urgent intervention indicated (CTCAE v6) |
| 27 | `ctcae.toxicities.pauseObligatoireTransfusionPlaquettaire` | Pause obligatoire · Transfusion plaquettaire · T-DM1 : réduire à 2,4 mg/kg (3ème épisode : arrêt) | Mandatory hold · Platelet transfusion · T-DM1: reduce to 2.4 mg/kg (3rd episode: discontinue) |
| 28 | `ctcae.toxicities.grade336` | Grade 3 : 3,6 → 3,0 mg/kg · Grade 4 ou récidive gr3 : 3,0 → 2,4 mg/kg · 2ème grade 4 : ARRÊT DÉFINITIF | Grade 3: 3.6 → 3.0 mg/kg · Grade 4 or recurrent grade 3: 3.0 → 2.4 mg/kg · 2nd grade 4: PERMANENT DISCONTINUATION |
| 29 | `ctcae.toxicities.diarrheeDiarrhea` | Diarrhée — Diarrhea | Diarrhea |
| 30 | `ctcae.toxicities.capecitabineLapatinibTucatinibNeratinib` | Capécitabine · Lapatinib · Tucatinib · Nératinib · Abemaciclib · Sacituzumab · Alpelisib | Capecitabine · Lapatinib · Tucatinib · Neratinib · Abemaciclib · Sacituzumab · Alpelisib |
| 31 | `ctcae.toxicities.changementDeConsistanceOu` | Changement de consistance ou fréquence des selles (CTCAE v6) | Change in stool consistency or frequency (CTCAE v6) |
| 32 | `ctcae.toxicities.regimeSansResiduHydratation` | Régime sans résidu · Hydratation orale ++ · Lopéramide 4 mg dose de charge puis 2 mg après chaque selle molle (max 16 mg/j) | Low-residue diet · Plenty of oral fluids · Loperamide 4 mg loading dose, then 2 mg after each loose stool (max 16 mg/day) |
| 33 | `ctcae.toxicities.k4A6Selles` | +4 à 6 selles/j vs baseline ; augmentation modérée de stomie ; limitant les activités instrumentales (CTCAE v6) | Increase of 4–6 stools/day over baseline; moderate increase in ostomy output; limiting instrumental ADL (CTCAE v6) |
| 34 | `ctcae.toxicities.loperamideHydratationIvSi` | Lopéramide + Hydratation IV si nécessaire · Réduire dose si persistant > 48h sous traitement · Différer si déshydraté · Bilan ionique | Loperamide + IV hydration if needed · Reduce dose if persisting > 48 h on treatment · Delay if dehydrated · Electrolyte panel |
| 35 | `ctcae.toxicities.k7SellesJVs` | ≥ 7 selles/j vs baseline ; hospitalisation ; IV requise ; limitant les soins personnels (CTCAE v6) | Increase of ≥ 7 stools/day over baseline; hospitalization; IV fluids required; limiting self-care ADL (CTCAE v6) |
| 36 | `ctcae.toxicities.pauseTraitementHospitalisationSi` | Pause traitement · Hospitalisation si déshydratation · Lopéramide + Octréotide si réfractaire · Électrolytes IV · Reprendre à dose réduite après résolution ≤ grade 1 | Hold treatment · Hospitalize if dehydrated · Loperamide + Octreotide if refractory · IV electrolytes · Resume at a reduced dose after resolution to ≤ grade 1 |
| 37 | `ctcae.toxicities.urgenceHospitalisationUscReanimation` | URGENCE — Hospitalisation USC/réanimation · Réhydratation IV intensive · Octréotide 100-150 μg SC/IV 3×/j · Arrêt définitif si Nératinib · Réduction dose majeure ou arrêt selon agent | EMERGENCY — Admission to step-down/intensive care · Intensive IV rehydration · Octreotide 100–150 μg SC/IV TID · Permanent discontinuation if Neratinib · Major dose reduction or discontinuation depending on the agent |
| 38 | `ctcae.toxicities.capecitabine` | Capécitabine | Capecitabine |
| 39 | `ctcae.toxicities.k1250MgM` | 1 250 mg/m² → 1 000 mg/m² → 825 mg/m² · 3ème grade 3 : ARRÊT | 1,250 mg/m² → 1,000 mg/m² → 825 mg/m² · 3rd grade 3: DISCONTINUE |
| 40 | `ctcae.toxicities.neratinib` | Nératinib | Neratinib |
| 41 | `ctcae.toxicities.grade3Persistant5j` | Grade ≥ 3 persistant > 5j : 240 → 200 → 160 mg/j · Grade 4 : ARRÊT | Grade ≥ 3 persisting > 5 days: 240 → 200 → 160 mg/day · Grade 4: DISCONTINUE |
| 42 | `ctcae.toxicities.k150Mg2J2` | 150 mg 2×/j → 100 mg → 50 mg 2×/j · Grade 3 résolu < 24h : continuer | 150 mg BID → 100 mg → 50 mg BID · Grade 3 resolved < 24 h: continue |
| 43 | `ctcae.toxicities.lapat12501` | Lapat : 1 250 → 1 000 mg/j · Cape : voir réduction standard | Lapatinib: 1,250 → 1,000 mg/day · Capecitabine: see standard reduction |
| 44 | `ctcae.toxicities.diarrheeTardiveGrade3` | Diarrhée tardive grade ≥ 3 : 10 → 7,5 → 5 mg/kg | Late-onset grade ≥ 3 diarrhea: 10 → 7.5 → 5 mg/kg |
| 45 | `ctcae.toxicities.everolimusCapecitabineMethotrexate5` | Évérolimus · Capécitabine · Méthotrexate · 5-FU · Doxorubicine | Everolimus · Capecitabine · Methotrexate · 5-FU · Doxorubicin |
| 46 | `ctcae.toxicities.asymptomatiqueOuSymptomesLegers` | Asymptomatique ou symptômes légers ; intervention non indiquée (CTCAE v6) | Asymptomatic or mild symptoms; intervention not indicated (CTCAE v6) |
| 47 | `ctcae.toxicities.bainsDeBoucheAlcalins` | Bains de bouche alcalins (bicarbonate 1,4 %) 4-6×/j · Hygiène dentaire douce · Éviter alcool/tabac/aliments épicés | Alkaline mouthwashes (1.4% bicarbonate) 4–6×/day · Gentle dental hygiene · Avoid alcohol/tobacco/spicy foods |
| 48 | `ctcae.toxicities.douleurModereeOuUlcere` | Douleur modérée ou ulcère n'interférant pas avec l'ingestion orale ; régime modifié indiqué (CTCAE v6) | Moderate pain or ulcer that does not interfere with oral intake; modified diet indicated (CTCAE v6) |
| 49 | `ctcae.toxicities.bainsDeBoucheCorticoides` | Bains de bouche corticoïdes (Prednisolone, Dexaméthasone) · Antalgiques locaux · Alimentation mixée · Évérolimus : réduire 10 → 5 mg/j | Corticosteroid mouthwashes (Prednisolone, Dexamethasone) · Topical analgesics · Blended diet · Everolimus: reduce 10 → 5 mg/day |
| 50 | `ctcae.toxicities.douleurSevereInterferantAvec` | Douleur sévère ; interférant avec l'ingestion orale (CTCAE v6) | Severe pain; interfering with oral intake (CTCAE v6) |
| 51 | `ctcae.toxicities.pauseTraitementSupportNutritionnel` | Pause traitement · Support nutritionnel (entéral/parentéral) · Antalgiques systémiques (palier 2-3) · Traitement antifongique si surinfection Candida · Aciclovir si herpès · Reprendre à dose réduite | Hold treatment · Nutritional support (enteral/parenteral) · Systemic analgesics (WHO step 2–3) · Antifungal treatment if Candida superinfection · Acyclovir if herpes · Resume at a reduced dose |
| 52 | `ctcae.toxicities.consequencesMenacantLePronostic2` | Conséquences menaçant le pronostic vital ; nécrose tissulaire (CTCAE v6) | Life-threatening consequences; tissue necrosis (CTCAE v6) |
| 53 | `ctcae.toxicities.arretTraitementHospitalisationNutrition` | ARRÊT traitement · Hospitalisation · Nutrition parentérale · Antalgiques IV · Avis spécialisé stomatologie · Évérolimus : ARRÊT DÉFINITIF | DISCONTINUE treatment · Hospitalization · Parenteral nutrition · IV analgesics · Oral medicine specialist consultation · Everolimus: PERMANENT DISCONTINUATION |
| 54 | `ctcae.toxicities.everolimus` | Évérolimus | Everolimus |
| 55 | `ctcae.toxicities.grade2105` | Grade 2 : 10 → 5 mg/j · Grade 3 : pause → reprendre 5 mg/j · Grade 4 : ARRÊT | Grade 2: 10 → 5 mg/day · Grade 3: hold → resume at 5 mg/day · Grade 4: DISCONTINUE |
| 56 | `ctcae.toxicities.k1250MgM2` | 1 250 mg/m² → 1 000 mg/m² → 825 mg/m² (idem diarrhée) | 1,250 mg/m² → 1,000 mg/m² → 825 mg/m² (same as diarrhea) |
| 57 | `ctcae.toxicities.nauseesVomissementsNauseaVomiting` | Nausées / Vomissements — Nausea & Vomiting | Nausea / Vomiting |
| 58 | `ctcae.toxicities.chimioHautementEmetisanteT` | Chimio hautement émétisante · T-DXd · Olaparib · Talazoparib · Capécitabine | Highly emetogenic chemo · T-DXd · Olaparib · Talazoparib · Capecitabine |
| 59 | `ctcae.toxicities.nauseePerteDAppetit` | Nausée : perte d'appétit sans modification habitudes ; Vomissement : intervention non indiquée (CTCAE v6) | Nausea: loss of appetite without alteration in eating habits; Vomiting: intervention not indicated (CTCAE v6) |
| 60 | `ctcae.toxicities.metoclopramide10Mg3` | Métoclopramide 10 mg 3×/j ou Dompéridone · Repas fractionnés · Alimentation froide ou tiède (moins émétisante) | Metoclopramide 10 mg TID or Domperidone · Small frequent meals · Cold or lukewarm food (less emetogenic) |
| 61 | `ctcae.toxicities.nauseeApportOralDiminue` | Nausée : apport oral diminué sans perte de poids significative ; Vomissement : hydratation IV ambulatoire ; intervention médicale (CTCAE v6) | Nausea: decreased oral intake without significant weight loss; Vomiting: outpatient IV hydration; medical intervention (CTCAE v6) |
| 62 | `ctcae.toxicities.ondansetron8Mg2` | Ondansétron 8 mg 2×/j ou Granisétron · Métoclopramide · Corticoïdes si Chimio · Envisager Aprépitant (NK1) si réfractaire | Ondansetron 8 mg BID or Granisetron · Metoclopramide · Corticosteroids if chemo · Consider Aprepitant (NK1) if refractory |
| 63 | `ctcae.toxicities.nauseeApportOralInsuffisant` | Nausée : apport oral insuffisant ; nutrition IV ou sonde ; Vomissement : nutrition entérale/TPN ; hospitalisation (CTCAE v6) | Nausea: inadequate oral intake; IV fluids or tube feeding; Vomiting: enteral nutrition/TPN; hospitalization (CTCAE v6) |
| 64 | `ctcae.toxicities.pauseTraitementSiPersistant` | Pause traitement si persistant · Réhydratation IV · Triple antiémèse : 5-HT3 + NK1 (Aprépitant) + Dexaméthasone · T-DXd : réduire à 4,4 mg/kg si grade 3 récidivant | Hold treatment if persistent · IV rehydration · Triple antiemetic regimen: 5-HT3 + NK1 (Aprepitant) + Dexamethasone · T-DXd: reduce to 4.4 mg/kg if recurrent grade 3 |
| 65 | `ctcae.toxicities.consequencesMenacantLePronostic3` | Conséquences menaçant le pronostic vital ; déshydratation sévère (CTCAE v6) | Life-threatening consequences; severe dehydration (CTCAE v6) |
| 66 | `ctcae.toxicities.hospitalisationIvObligatoireReevaluer` | Hospitalisation · IV obligatoire · Réévaluer indication thérapeutique · Réduction dose ou arrêt selon agent | Hospitalization · IV required · Reassess the treatment indication · Dose reduction or discontinuation depending on the agent |
| 67 | `ctcae.toxicities.grade34Persistant` | Grade 3-4 persistant : 5,4 → 4,4 → 3,2 mg/kg · 3ème épisode gr4 : ARRÊT | Persistent grade 3–4: 5.4 → 4.4 → 3.2 mg/kg · 3rd grade 4 episode: DISCONTINUE |
| 68 | `ctcae.toxicities.envisagerReduction1Niveau` | Envisager réduction 1 niveau si nausées grade 3 persistantes > 7j | Consider a 1-level reduction if grade 3 nausea persists > 7 days |
| 69 | `ctcae.toxicities.trastuzumabPertuzumabTDm1` | Trastuzumab · Pertuzumab · T-DM1 · T-DXd · Doxorubicine · Épirubicine · Ribociclib | Trastuzumab · Pertuzumab · T-DM1 · T-DXd · Doxorubicin · Epirubicin · Ribociclib |
| 70 | `ctcae.toxicities.lvef50AvecDeclin` | LVEF ≥50 % avec déclin relatif GLS >15 % ou nouvelle élévation biomarqueurs cardiaques (CTCAE v6 — LV dysfunction) | LVEF ≥ 50% with relative GLS decline > 15% or new rise in cardiac biomarkers (CTCAE v6 — LV dysfunction) |
| 71 | `ctcae.toxicities.continuerTraitementRepeterEcho` | Continuer traitement · Répéter ECHO dans 4-6 semaines · Optimiser facteurs de risque cardiovasculaires | Continue treatment · Repeat echo in 4–6 weeks · Optimize cardiovascular risk factors |
| 72 | `ctcae.toxicities.lvef4049Avec` | LVEF 40-49 % avec déclin relatif GLS >15 % ou élévation biomarqueurs ; nouvelle baisse ≥10 pts (CTCAE v6) | LVEF 40–49% with relative GLS decline > 15% or rising biomarkers; new decline ≥ 10 points (CTCAE v6) |
| 73 | `ctcae.toxicities.pauseTrastuzumabTDm1` | PAUSE Trastuzumab/T-DM1 · Référer cardio-oncologue · Traitement cardioprotecteur (IEC/Bêtabloquant) · Répéter ECHO à 4-6 sem · Reprendre si LVEF ≥ 50 % et baisse < 10 pts | HOLD Trastuzumab/T-DM1 · Refer to cardio-oncology · Cardioprotective treatment (ACE inhibitor/beta-blocker) · Repeat echo at 4–6 weeks · Resume if LVEF ≥ 50% and decline < 10 points |
| 74 | `ctcae.toxicities.nouvelleLvef40Insuffisance` | Nouvelle LVEF <40 % ; insuffisance cardiaque symptomatique ; hospitalisation (CTCAE v6 — Heart failure G3) | New LVEF < 40%; symptomatic heart failure; hospitalization (CTCAE v6 — Heart failure G3) |
| 75 | `ctcae.toxicities.arretAntiHer2Referer` | ARRÊT anti-HER2 · Référer cardiologie urgence · Traitement de l'IC (IEC + Bêtabloquant + diurétique) · Anthracyclines : ARRÊT DÉFINITIF · Anti-HER2 : reprendre si récupération et discussion RCP | DISCONTINUE anti-HER2 therapy · Urgent cardiology referral · Heart failure treatment (ACE inhibitor + beta-blocker + diuretic) · Anthracyclines: PERMANENT DISCONTINUATION · Anti-HER2: resume if recovery and after MDT discussion |
| 76 | `ctcae.toxicities.icRefractaireInotropesSupport` | IC réfractaire ; inotropes/support circulatoire/transplantation ; conséquences menaçant le pronostic vital (CTCAE v6) | Refractory heart failure; inotropes/circulatory support/transplant; life-threatening consequences (CTCAE v6) |
| 77 | `ctcae.toxicities.arretDefinitifDeTout` | ARRÊT DÉFINITIF de tout cardiotoxique · Hospitalisation · Cardiologie urgente · Discuter RCP pour balance bénéfice/risque | PERMANENT DISCONTINUATION of all cardiotoxic agents · Hospitalization · Urgent cardiology · MDT discussion of benefit/risk |
| 78 | `ctcae.toxicities.pauseSiLvef45` | Pause si LVEF < 45 % ou baisse ≥ 10 pts sous LLN · Reprendre si LVEF ≥ 50 % à 4 sem · 3ème épisode : ARRÊT DÉFINITIF | Hold if LVEF < 45% or decline ≥ 10 points below LLN · Resume if LVEF ≥ 50% at 4 weeks · 3rd episode: PERMANENT DISCONTINUATION |
| 79 | `ctcae.toxicities.doseCumulative360Mg` | Dose cumulative ≤ 360 mg/m² (Doxorubicine) · ARRÊT définitif si LVEF < 45 % | Cumulative dose ≤ 360 mg/m² (Doxorubicin) · Permanent discontinuation if LVEF < 45% |
| 80 | `ctcae.toxicities.anthracyclinesEpirubicine` | Anthracyclines (Épirubicine) | Anthracyclines (Epirubicin) |
| 81 | `ctcae.toxicities.doseCumulative900Mg` | Dose cumulative ≤ 900 mg/m² · ARRÊT définitif si LVEF < 45 % | Cumulative dose ≤ 900 mg/m² · Permanent discontinuation if LVEF < 45% |
| 82 | `ctcae.toxicities.ribociclibLapatinibEribulineOndansetron` | Ribociclib · Lapatinib · Éribuline · Ondansétron · Haloperidol (co-prescriptions) | Ribociclib · Lapatinib · Eribulin · Ondansetron · Haloperidol (co-medications) |
| 83 | `ctcae.toxicities.continuerAvecSurveillanceEcg` | Continuer avec surveillance ECG rapprochée (J14 puis J1 cycle 2) · Corriger K+ (> 4,0 mEq/L) et Mg2+ (> 0,85 mmol/L) | Continue with close ECG monitoring (D14 then cycle 2 D1) · Correct K+ (> 4.0 mEq/L) and Mg2+ (> 0.85 mmol/L) |
| 84 | `ctcae.toxicities.pauseRibociclibCorrigerElectrolytes` | PAUSE Ribociclib · Corriger électrolytes · Réviser co-médications allongeant QTc · Répéter ECG · Reprendre à dose réduite si retour ≤ 480 ms | HOLD Ribociclib · Correct electrolytes · Review QTc-prolonging co-medications · Repeat ECG · Resume at a reduced dose if back to ≤ 480 ms |
| 85 | `ctcae.toxicities.arretRibociclibCorrigerElectrolytes` | ARRÊT Ribociclib · Corriger électrolytes en urgence · Éliminer torsade de pointes · ECG répété · Si reprise : dose réduite 600→400→200 mg/j seulement si retour ≤ 480 ms | DISCONTINUE Ribociclib · Correct electrolytes urgently · Rule out torsades de pointes · Repeat ECG · If restarted: reduced dose 600 → 400 → 200 mg/day only if back to ≤ 480 ms |
| 86 | `ctcae.toxicities.torsadeDePointesTachycardie` | Torsade de pointes ; tachycardie ventriculaire polymorphe ; conséquences menaçant le pronostic vital (CTCAE v6) | Torsades de pointes; polymorphic ventricular tachycardia; life-threatening consequences (CTCAE v6) |
| 87 | `ctcae.toxicities.arretDefinitifReanimationSi` | ARRÊT DÉFINITIF · Réanimation si nécessaire (Sulfate de magnésium IV · Défibrillation) · Cardiologue urgence · Ne pas reprendre | PERMANENT DISCONTINUATION · Resuscitation if needed (IV magnesium sulfate · Defibrillation) · Urgent cardiology · Do not restart |
| 88 | `ctcae.toxicities.qtcf481500Ms` | QTcF 481-500 ms : pause → reprendre 600 mg · 2ème épisode : 400 mg · 3ème épisode : 200 mg · QTcF > 500 ms : ARRÊT | QTcF 481–500 ms: hold → resume 600 mg · 2nd episode: 400 mg · 3rd episode: 200 mg · QTcF > 500 ms: DISCONTINUE |
| 89 | `ctcae.toxicities.neuropathiePeripheriquePeripheralSensory` | Neuropathie Périphérique — Peripheral sensory / motor neuropathy | Peripheral Neuropathy — Peripheral sensory / motor neuropathy |
| 90 | `ctcae.toxicities.paclitaxelDocetaxelVinorelbineEribuline` | Paclitaxel · Docétaxel · Vinorelbine · Éribuline · Capécitabine (modérée) | Paclitaxel · Docetaxel · Vinorelbine · Eribulin · Capecitabine (moderate) |
| 91 | `ctcae.toxicities.symptomesLegersObservationsCliniques` | Symptômes légers ; observations cliniques/diagnostiques uniquement ; intervention non indiquée (CTCAE v6) | Mild symptoms; clinical or diagnostic observations only; intervention not indicated (CTCAE v6) |
| 92 | `ctcae.toxicities.continuerSurveillanceAChaque` | Continuer · Surveillance à chaque cycle · Bilan neurologique de référence · Supplémentation B6 et B12 si carence | Continue · Monitor at each cycle · Baseline neurologic assessment · B6 and B12 supplementation if deficient |
| 93 | `ctcae.toxicities.symptomesModeresLimitantLes` | Symptômes modérés ; limitant les activités instrumentales ; impact modéré sur activité quotidienne (CTCAE v6) | Moderate symptoms; limiting instrumental ADL; moderate impact on daily activity (CTCAE v6) |
| 94 | `ctcae.toxicities.reduireDosePaclitaxelHebdo` | Réduire dose paclitaxel hebdo (80 → 65 mg/m²) · Duloxétine 30→60 mg/j (douleur neuropathique) · Gabapentine si douleur nocturne · Réévaluer à chaque cycle | Reduce weekly paclitaxel dose (80 → 65 mg/m²) · Duloxetine 30 → 60 mg/day (neuropathic pain) · Gabapentin if nocturnal pain · Reassess at each cycle |
| 95 | `ctcae.toxicities.symptomesSeveresLimitantLes` | Symptômes sévères ; limitant les soins personnels ; impact sévère sur activité quotidienne (CTCAE v6) | Severe symptoms; limiting self-care ADL; severe impact on daily activity (CTCAE v6) |
| 96 | `ctcae.toxicities.reduireDoseOuDifferer` | Réduire dose ou différer cycle · Éribuline : réduire 1,23 → 0,97 mg/m² · Paclitaxel hebdo : 65 mg/m² ou arrêt temporaire · Traitement neuropathique : Duloxétine + Gabapentine + Prégabaline | Reduce dose or delay the cycle · Eribulin: reduce 1.23 → 0.97 mg/m² · Weekly paclitaxel: 65 mg/m² or temporary interruption · Neuropathic treatment: Duloxetine + Gabapentin + Pregabalin |
| 97 | `ctcae.toxicities.arretTraitementCausalAvis` | ARRÊT traitement causal · Avis neurologique · Rééducation · Évaluation réversibilité avant toute reprise | DISCONTINUE the causative treatment · Neurology consultation · Rehabilitation · Assess reversibility before any rechallenge |
| 98 | `ctcae.toxicities.k80MgM65` | 80 mg/m² → 65 mg/m² → 55 mg/m² · Grade 3 : arrêt temporaire | 80 mg/m² → 65 mg/m² → 55 mg/m² · Grade 3: temporary interruption |
| 99 | `ctcae.toxicities.grade3123` | Grade 3 : 1,23 → 0,97 mg/m² · Grade 3 récidivant : 0,97 → 0,62 mg/m² | Grade 3: 1.23 → 0.97 mg/m² · Recurrent grade 3: 0.97 → 0.62 mg/m² |
| 100 | `ctcae.toxicities.grade32520` | Grade 3 : 25 → 20 mg/m²/sem · Grade 4 : ARRÊT | Grade 3: 25 → 20 mg/m²/week · Grade 4: DISCONTINUE |
| 101 | `ctcae.toxicities.capecitabine5FuSacituzumab` | Capécitabine · 5-FU · Sacituzumab · Éribuline (rare) | Capecitabine · 5-FU · Sacituzumab · Eribulin (rare) |
| 102 | `ctcae.toxicities.changementsCutanesMinimauxErytheme` | Changements cutanés minimaux (érythème, œdème, hyperkératose) sans douleur (CTCAE v6) | Minimal skin changes (erythema, edema, hyperkeratosis) without pain (CTCAE v6) |
| 103 | `ctcae.toxicities.continuerTraitementCremeEmolliente` | Continuer traitement · Crème émolliente riche (Dexpanthénol, Urée 10-20 %) 2-3×/j · Éviter friction, chaleur, chaussures serrées · Protéger avec chaussettes de coton | Continue treatment · Rich emollient cream (Dexpanthenol, 10–20% urea) 2–3×/day · Avoid friction, heat, tight shoes · Protect with cotton socks |
| 104 | `ctcae.toxicities.changementsCutanesDesquamationCloques` | Changements cutanés (desquamation, cloques, saignement, fissures, œdème, hyperkératose) avec douleur ; limitant les activités instrumentales (CTCAE v6) | Skin changes (peeling, blisters, bleeding, fissures, edema, hyperkeratosis) with pain; limiting instrumental ADL (CTCAE v6) |
| 105 | `ctcae.toxicities.reduireDoseCapecitabine1` | Réduire dose (Capécitabine → 1 000 mg/m² 2×/j) · Pause si persistant > 7j · Crème kératolytique (Urée 30-40 % zones hyperkératosiques) · Analgésiques (Paracétamol) · Reprendre après résolution ≤ grade 1 | Reduce dose (Capecitabine → 1,000 mg/m² BID) · Hold if persisting > 7 days · Keratolytic cream (30–40% urea on hyperkeratotic areas) · Analgesics (acetaminophen) · Resume after resolution to ≤ grade 1 |
| 106 | `ctcae.toxicities.changementsCutanesSeveresDesquamation` | Changements cutanés sévères (desquamation, cloques, saignement, fissures, œdème, hyperkératose) avec douleur ; limitant les soins personnels ; impact sévère sur activité quotidienne (CTCAE v6) | Severe skin changes (peeling, blisters, bleeding, fissures, edema, hyperkeratosis) with pain; limiting self-care ADL; severe impact on daily activity (CTCAE v6) |
| 107 | `ctcae.toxicities.pauseObligatoireReduire2` | PAUSE obligatoire · Réduire 2 paliers à reprise · Antalgiques palier 2-3 · Pansements gras · Avis dermatologique · 3ème épisode grade 3 : ARRÊT DÉFINITIF Capécitabine | Mandatory HOLD · Reduce by 2 levels on resumption · WHO step 2–3 analgesics · Greasy dressings · Dermatology consultation · 3rd grade 3 episode: PERMANENT DISCONTINUATION of Capecitabine |
| 108 | `ctcae.toxicities.arretDefinitifPriseEn` | ARRÊT DÉFINITIF · Prise en charge plaie · Antibiothérapie si surinfection · Ne jamais reprendre | PERMANENT DISCONTINUATION · Wound care · Antibiotics if superinfection · Never restart |
| 109 | `ctcae.toxicities.k1250MgM3` | 1 250 mg/m² → 1 000 mg/m² → 825 mg/m² (grade 2 récidivant = grade 3) | 1,250 mg/m² → 1,000 mg/m² → 825 mg/m² (recurrent grade 2 = grade 3) |
| 110 | `ctcae.toxicities.rashEruptionCutaneeRash` | Rash / Éruption cutanée — Rash maculo-papular | Rash — Rash maculo-papular |
| 111 | `ctcae.toxicities.alpelisibCdk46iLapatinib` | Alpelisib · CDK4/6i · Lapatinib · Évérolimus · Pembrolizumab (irAE) | Alpelisib · CDK4/6i · Lapatinib · Everolimus · Pembrolizumab (irAE) |
| 112 | `ctcae.toxicities.continuerTraitementEmollientsAntihistaminiques` | Continuer traitement · Émollients · Antihistaminiques per os · Éviter exposition solaire (photoprotection SPF50+) | Continue treatment · Emollients · Oral antihistamines · Avoid sun exposure (SPF 50+ photoprotection) |
| 113 | `ctcae.toxicities.symptomesLegersMaculesPapules` | Symptômes légers ; macules/papules ; prurit (CTCAE v6) | Mild symptoms; macules/papules; pruritus (CTCAE v6) |
| 114 | `ctcae.toxicities.dermocorticoidesLocauxClasseIii` | Dermocorticoïdes locaux (classe III-IV) · Antihistaminiques sédatifs (Hydroxyzine) · Continuer si tolérable · Alpelisib : réduire si cutané grade 2 persistant > 2 sem | Topical corticosteroids (class III–IV) · Sedating antihistamines (Hydroxyzine) · Continue if tolerable · Alpelisib: reduce if grade 2 skin toxicity persists > 2 weeks |
| 115 | `ctcae.toxicities.maculesPapulesCouvrant50` | Macules/papules couvrant >50 % BSA ; symptômes modérés à sévères (CTCAE v6) | Macules/papules covering > 50% BSA; moderate to severe symptoms (CTCAE v6) |
| 116 | `ctcae.toxicities.pauseTraitementDermatologueUrgence` | PAUSE traitement · Dermatologue urgence · Corticoïdes systémiques : Prednisone 0,5-1 mg/kg/j · Antihistaminiques · Éliminer SJS/TEN · Alpelisib : ARRÊT si bulleux (SJS suspicion) | HOLD treatment · Urgent dermatology · Systemic corticosteroids: Prednisone 0.5–1 mg/kg/day · Antihistamines · Rule out SJS/TEN · Alpelisib: DISCONTINUE if bullous (suspected SJS) |
| 117 | `ctcae.toxicities.arretDefinitifHospitalisationUsi` | ARRÊT DÉFINITIF · Hospitalisation USI/dermatologie · Soins locaux intensifs · Éviter corticoïdes si TEN (controversé) · Immunoglobulines IV pour TEN · Ne jamais réintroduire | PERMANENT DISCONTINUATION · ICU/dermatology admission · Intensive local care · Avoid corticosteroids in TEN (controversial) · IV immunoglobulin for TEN · Never reintroduce |
| 118 | `ctcae.toxicities.tDxdFatalEverolimus` | T-DXd (FATAL ++) · Évérolimus · Pembrolizumab (irAE) · Sacituzumab | T-DXd (FATAL ++) · Everolimus · Pembrolizumab (irAE) · Sacituzumab |
| 119 | `ctcae.toxicities.asymptomatiqueObservationsCliniquesDiagnostiques` | Asymptomatique ; observations cliniques/diagnostiques uniquement ; intervention non indiquée (CTCAE v6) | Asymptomatic; clinical or diagnostic observations only; intervention not indicated (CTCAE v6) |
| 120 | `ctcae.toxicities.tDxdPauseObligatoire` | T-DXd : PAUSE OBLIGATOIRE (même grade 1) · Bilan : TDM thorax, SpO2, EFR, lavage broncho-alvéolaire si doute infectieux · Réévaluer à 3-4 semaines · Reprendre T-DXd uniquement si résolution complète (TDM) | T-DXd: MANDATORY HOLD (even at grade 1) · Workup: chest CT, SpO2, PFTs, bronchoalveolar lavage if infection is suspected · Reassess at 3–4 weeks · Resume T-DXd only if complete resolution (CT) |
| 121 | `ctcae.toxicities.symptomatiqueInterventionMedicaleIndiquee` | Symptomatique ; intervention médicale indiquée ; limitant les activités instrumentales ; dyspnée d'effort (CTCAE v6) | Symptomatic; medical intervention indicated; limiting instrumental ADL; exertional dyspnea (CTCAE v6) |
| 122 | `ctcae.toxicities.pauseTraitementTdmThorax` | PAUSE traitement · TDM thorax + SpO2 + EFR · Éliminer infection (ECBC, BK, Pneumocystis) · Corticoïdes : Prednisone 1 mg/kg/j × minimum 4 sem puis décroissance progressive · T-DXd : reprise UNIQUEMENT si résolution complète + après discussion RCP | HOLD treatment · Chest CT + SpO2 + PFTs · Rule out infection (sputum culture, TB, Pneumocystis) · Corticosteroids: Prednisone 1 mg/kg/day for at least 4 weeks, then gradual taper · T-DXd: resume ONLY if complete resolution + after MDT discussion |
| 123 | `ctcae.toxicities.symptomesSeveresOxygeneIndique` | Symptômes sévères ; oxygène indiqué ; limitant les soins personnels (CTCAE v6) | Severe symptoms; oxygen indicated; limiting self-care ADL (CTCAE v6) |
| 124 | `ctcae.toxicities.arretDefinitifTDxd` | ARRÊT DÉFINITIF T-DXd (ne jamais reprendre grade 3-4) · Hospitalisation · Corticoïdes haute dose : Méthylprednisolone 1-2 mg/kg/j IV · ECBC + LBA · ATB empirique si doute infectieux · O2 · Avis pneumologie urgence | PERMANENT DISCONTINUATION of T-DXd (never restart after grade 3–4) · Hospitalization · High-dose corticosteroids: Methylprednisolone 1–2 mg/kg/day IV · Sputum culture + BAL · Empiric antibiotics if infection is suspected · O2 · Urgent pulmonology consultation |
| 125 | `ctcae.toxicities.compromisRespiratoireMenacantLe` | Compromis respiratoire menaçant le pronostic vital ; intervention urgente (trachéotomie/intubation) (CTCAE v6) | Life-threatening respiratory compromise; urgent intervention indicated (tracheotomy/intubation) (CTCAE v6) |
| 126 | `ctcae.toxicities.arretDefinitifDeTous` | ARRÊT DÉFINITIF de tous agents responsables · Réanimation · Bolus corticoïdes IV (1 g/j × 3j) · Immunosuppresseurs si réfractaires (Azathioprine, Cyclophosphamide, Rituximab) · Discussion transfert USR/réanimation | PERMANENT DISCONTINUATION of all responsible agents · Intensive care · IV corticosteroid pulses (1 g/day × 3 days) · Immunosuppressants if refractory (Azathioprine, Cyclophosphamide, Rituximab) · Discuss transfer to respiratory ICU/intensive care |
| 127 | `ctcae.toxicities.grade1PauseReprendre` | Grade 1 : PAUSE → reprendre si résolution complète (5,4 mg/kg) · Grade 2 : PAUSE → si résolution : 5,4 → 4,4 mg/kg · Grade 3-4 : ARRÊT DÉFINITIF IRRÉVERSIBLE | Grade 1: HOLD → resume if complete resolution (5.4 mg/kg) · Grade 2: HOLD → if resolved: 5.4 → 4.4 mg/kg · Grade 3–4: IRREVERSIBLE PERMANENT DISCONTINUATION |
| 128 | `ctcae.toxicities.grade2PauseCorticoides` | Grade 2 : pause + corticoïdes → reprendre 5 mg/j · Grade 3-4 : ARRÊT DÉFINITIF | Grade 2: hold + corticosteroids → resume at 5 mg/day · Grade 3–4: PERMANENT DISCONTINUATION |
| 129 | `ctcae.toxicities.effetsImmunoMediesIrae` | Effets Immuno-Médiés (irAE) — Allergic reaction / Infusion related reaction | Immune-Related Adverse Events (irAE) — Allergic reaction / Infusion related reaction |
| 130 | `ctcae.toxicities.pembrolizumabAtezolizumabToutIci` | Pembrolizumab · Atézolizumab (tout ICI) | Pembrolizumab · Atezolizumab (any ICI) |
| 131 | `ctcae.toxicities.reactionAllergiqueInterventionSystemique` | Réaction allergique : intervention systémique non indiquée ; Réaction à perfusion : réaction transitoire légère ; interruption non indiquée (CTCAE v6) | Allergic reaction: systemic intervention not indicated; Infusion reaction: mild transient reaction; infusion interruption not indicated (CTCAE v6) |
| 132 | `ctcae.toxicities.continuerImmunotherapieSurveillanceRenforcee` | Continuer immunothérapie · Surveillance renforcée : TSH, T4L, bilan hépatique, glycémie · Traitement symptomatique si nécessaire · Dermocorticoïdes topiques si rash grade 1 | Continue immunotherapy · Enhanced monitoring: TSH, free T4, LFTs, blood glucose · Symptomatic treatment if needed · Topical corticosteroids if grade 1 rash |
| 133 | `ctcae.toxicities.allergiqueInterventionOraleIndiquee` | Allergique : intervention orale indiquée ; Perfusion : interruption thérapeutique indiquée mais répond à traitement symptomatique ; hospitalisation ≤24h (CTCAE v6) | Allergic: oral intervention indicated; Infusion: therapy interruption indicated but responds promptly to symptomatic treatment; hospitalization ≤ 24 h (CTCAE v6) |
| 134 | `ctcae.toxicities.pausePembrolizumabPrednisone1` | PAUSE Pembrolizumab · Prednisone 1-2 mg/kg/j (ou équivalent) jusqu'à résolution ≤ grade 1 puis décroissance ≥ 4 semaines · Décroissance trop rapide = risque rebond · Reprendre si résolution ≤ grade 1 sous 12 semaines | HOLD Pembrolizumab · Prednisone 1–2 mg/kg/day (or equivalent) until resolution to ≤ grade 1, then taper over ≥ 4 weeks · Tapering too fast = risk of rebound · Resume if resolved to ≤ grade 1 within 12 weeks |
| 135 | `ctcae.toxicities.allergiqueBronchospasmeHospitalisationPour` | Allergique : bronchospasme ; hospitalisation pour séquelles cliniques ; IV indiquée ; Perfusion : prolongée non réactive médicamenteusement ; récurrence symptômes ; hospitalisation >24h (CTCAE v6) | Allergic: bronchospasm; hospitalization for clinical sequelae; IV indicated; Infusion: prolonged, not rapidly responsive to medication; recurrence of symptoms; hospitalization > 24 h (CTCAE v6) |
| 136 | `ctcae.toxicities.pausePembrolizumabHospitalisationMethylprednisolone` | PAUSE Pembrolizumab · Hospitalisation · Méthylprednisolone IV 1-2 mg/kg/j · Avis spécialisé (gastro, pneumo, hépatologie) · Infliximab 5 mg/kg si colite réfractaire corticoïdes (48h) · Mycophénolate mofétil si hépatite réfractaire | HOLD Pembrolizumab · Hospitalization · IV methylprednisolone 1–2 mg/kg/day · Specialist consultation (GI, pulmonology, hepatology) · Infliximab 5 mg/kg if colitis refractory to corticosteroids (48 h) · Mycophenolate mofetil if refractory hepatitis |
| 137 | `ctcae.toxicities.anaphylaxieConsequencesMenacantLe` | Anaphylaxie ; conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6) | Anaphylaxis; life-threatening consequences; urgent intervention indicated (CTCAE v6) |
| 138 | `ctcae.toxicities.arretDefinitifPembrolizumabHospitalisation` | ARRÊT DÉFINITIF Pembrolizumab · Hospitalisation USI · Méthylprednisolone IV 500-1000 mg/j × 3-5j · Immunosuppresseurs selon organe atteint · Myocardite : Abatacept ou Rituximab discuté · Encéphalite : IgIV + Mycophénolate | PERMANENT DISCONTINUATION of Pembrolizumab · ICU admission · IV methylprednisolone 500–1000 mg/day × 3–5 days · Immunosuppressants according to the organ involved · Myocarditis: consider Abatacept or Rituximab · Encephalitis: IVIG + Mycophenolate |
| 139 | `ctcae.toxicities.grade2PauseReprendre` | Grade 2 : PAUSE – reprendre si résolution ≤ grade 1 sous 12 sem · Grade 3 : PAUSE avec corticoïdes · Grade 4 ou myocardite/encéphalite grade ≥ 3 : ARRÊT DÉFINITIF | Grade 2: HOLD – resume if resolved to ≤ grade 1 within 12 weeks · Grade 3: HOLD with corticosteroids · Grade 4 or grade ≥ 3 myocarditis/encephalitis: PERMANENT DISCONTINUATION |
| 140 | `ctcae.toxicities.hepatotoxiciteAstAltIncreased` | Hépatotoxicité — AST/ALT increased + Bilirubin increased | Hepatotoxicity — AST/ALT increased + Bilirubin increased |
| 141 | `ctcae.toxicities.tDm1RibociclibAlpelisib` | T-DM1 · Ribociclib · Alpelisib · Lapatinib · Tucatinib · Nératinib · Pembrolizumab | T-DM1 · Ribociclib · Alpelisib · Lapatinib · Tucatinib · Neratinib · Pembrolizumab |
| 142 | `ctcae.toxicities.continuerTraitementSurveillanceBilan` | Continuer traitement · Surveillance bilan hépatique dans 2 semaines · Éviter alcool et hépatotoxiques · Rechercher causes alternatives (virus, ischémie) | Continue treatment · Repeat LFTs in 2 weeks · Avoid alcohol and hepatotoxic drugs · Look for alternative causes (viral, ischemia) |
| 143 | `ctcae.toxicities.maintenirOuReduireDose` | Maintenir ou réduire dose selon agent · Surveiller /semaine · T-DM1 : continuer si ASAT/ALAT < 5×LLN · Ribociclib : continuer mais surveiller · Tucatinib + Cape : réduire Tucatinib | Maintain or reduce dose depending on the agent · Monitor weekly · T-DM1: continue if AST/ALT < 5×LLN · Ribociclib: continue but monitor · Tucatinib + Cape: reduce Tucatinib |
| 144 | `ctcae.toxicities.pauseTraitementControleBilan` | PAUSE traitement · Contrôle bilan à 48-72h · Bilan hépatique complet + écho · T-DM1 : pause → reprendre si < 5×LLN (2ème grade 3 : réduire) · Ribociclib : pause → reprendre si résolution ≤ grade 1 (2ème : 400 mg → 200 mg) | HOLD treatment · Repeat tests at 48–72 h · Complete liver workup + ultrasound · T-DM1: hold → resume if < 5×LLN (2nd grade 3: reduce) · Ribociclib: hold → resume if resolved to ≤ grade 1 (2nd: 400 mg → 200 mg) |
| 145 | `ctcae.toxicities.astAlt200` | AST/ALT >20,0×ULN (baseline normal) ; Bilirubine >10,0×ULN (baseline normal) ; conséquences menaçant le pronostic vital ; critère Hy's Law (CTCAE v6) | AST/ALT > 20.0×ULN (normal baseline); Bilirubin > 10.0×ULN (normal baseline); life-threatening consequences; Hy's Law criterion (CTCAE v6) |
| 146 | `ctcae.toxicities.arretDefinitifTDm1` | ARRÊT DÉFINITIF (T-DM1, Ribociclib, Lapatinib, Tucatinib) · Urgence hépatologie · Bilan cause alternative (hépatite virale B/C, auto-immune) · Discuter NAC si insuffisance hépatique aiguë | PERMANENT DISCONTINUATION (T-DM1, Ribociclib, Lapatinib, Tucatinib) · Urgent hepatology · Workup for alternative causes (viral hepatitis B/C, autoimmune) · Consider N-acetylcysteine (NAC) if acute liver failure |
| 147 | `ctcae.toxicities.grade3PauseGrade` | Grade 3 : pause · grade 3 récidivant : 3,6 → 3,0 mg/kg · Grade 4 : ARRÊT | Grade 3: hold · Recurrent grade 3: 3.6 → 3.0 mg/kg · Grade 4: DISCONTINUE |
| 148 | `ctcae.toxicities.grade3Pause600` | Grade 3 : pause → 600 mg · 2ème gr3 : 400 mg · 3ème gr3 : 200 mg · Grade 4 : ARRÊT | Grade 3: hold → 600 mg · 2nd grade 3: 400 mg · 3rd grade 3: 200 mg · Grade 4: DISCONTINUE |
| 149 | `ctcae.toxicities.grade3300Mg` | Grade 3 : 300 mg → 250 mg · Grade 4 : ARRÊT | Grade 3: 300 mg → 250 mg · Grade 4: DISCONTINUE |
| 150 | `ctcae.toxicities.hyperglycemieAlpelisibBloodGlucose` | Hyperglycémie (Alpelisib) — Blood glucose increased | Hyperglycemia (Alpelisib) — Blood glucose increased |
| 151 | `ctcae.toxicities.alpelisibPrincipalEverolimusSteroides` | Alpelisib (PRINCIPAL) · Évérolimus · Stéroïdes concomitants | Alpelisib (MAIN) · Everolimus · Concomitant steroids |
| 152 | `ctcae.toxicities.glycemieAJeun5` | Glycémie à jeun 5,6–8,9 mmol/L (1,0–1,6 g/L) ; >ULN–8,9 mmol/L (CTCAE v6) | Fasting glucose 5.6–8.9 mmol/L (100–160 mg/dL); >ULN–8.9 mmol/L (CTCAE v6) |
| 153 | `ctcae.toxicities.continuerAlpelisibRegimeAlimentaire` | Continuer Alpelisib · Régime alimentaire (restriction glucides simples) · Activité physique · Surveiller glycémie /semaine | Continue Alpelisib · Diet (restrict simple sugars) · Physical activity · Monitor blood glucose weekly |
| 154 | `ctcae.toxicities.glycemieAJeun8` | Glycémie à jeun 8,9–13,9 mmol/L (1,6–2,5 g/L) (CTCAE v6) | Fasting glucose 8.9–13.9 mmol/L (160–250 mg/dL) (CTCAE v6) |
| 155 | `ctcae.toxicities.continuerAlpelisibDemarrerMetformine` | Continuer Alpelisib · DÉMARRER Metformine 500 mg/j → 1 000 mg/j si toléré · Régime strict · Endocrinologue si persistant · Surveiller HbA1c | Continue Alpelisib · START Metformin 500 mg/day → 1,000 mg/day if tolerated · Strict diet · Endocrinologist if persistent · Monitor HbA1c |
| 156 | `ctcae.toxicities.glycemieAJeun13` | Glycémie à jeun > 13,9 mmol/L (2,5 g/L) ; > 13,9–27,8 mmol/L ; hospitalisation ; IV indiquée (CTCAE v6) | Fasting glucose > 13.9 mmol/L (250 mg/dL); > 13.9–27.8 mmol/L; hospitalization; IV indicated (CTCAE v6) |
| 157 | `ctcae.toxicities.pauseAlpelisibMetformineInsuline` | PAUSE Alpelisib · Metformine + Insuline basale si > 16,7 mmol/L · Reprise à 250 mg/j après résolution ≤ grade 2 · 2ème épisode grade 3 : réduire 300 → 200 mg/j · Surveillance QUOTIDIENNE glycémie | HOLD Alpelisib · Metformin + basal insulin if > 16.7 mmol/L · Resume at 250 mg/day after resolution to ≤ grade 2 · 2nd grade 3 episode: reduce 300 → 200 mg/day · DAILY blood glucose monitoring |
| 158 | `ctcae.toxicities.glycemie278Mmol` | Glycémie > 27,8 mmol/L (5 g/L) ; conséquences menaçant le pronostic vital ; CAD ou état hyperosmolaire (CTCAE v6) | Glucose > 27.8 mmol/L (500 mg/dL); life-threatening consequences; DKA or hyperosmolar state (CTCAE v6) |
| 159 | `ctcae.toxicities.arretDefinitifAlpelisibUrgence` | ARRÊT DÉFINITIF Alpelisib · Urgence diabétologie/endocrinologie · Insulinothérapie intensive IV · Hydratation IV · Ne jamais reprendre | PERMANENT DISCONTINUATION of Alpelisib · Urgent diabetology/endocrinology · Intensive IV insulin · IV hydration · Never restart |
| 160 | `ctcae.toxicities.k300MgJ250` | 300 mg/j → 250 mg/j → 200 mg/j · Grade 4 ou grade 3 × 3 épisodes : ARRÊT | 300 mg/day → 250 mg/day → 200 mg/day · Grade 4 or grade 3 × 3 episodes: DISCONTINUE |
| 161 | `ctcae.toxicities.chimioTDm1Cdk4` | Chimio · T-DM1 · CDK4/6i · Sacituzumab · Olaparib · Talazoparib | Chemo · T-DM1 · CDK4/6i · Sacituzumab · Olaparib · Talazoparib |
| 162 | `ctcae.toxicities.anc15001` | ANC <1 500 – 1 000/mm³ ; <1,5 – 1,0 × 10⁹/L (CTCAE v6) | ANC <1,500–1,000/mm³; <1.5–1.0 × 10⁹/L (CTCAE v6) |
| 163 | `ctcae.toxicities.anc1000500` | ANC <1 000 – 500/mm³ ; <1,0 – 0,5 × 10⁹/L (CTCAE v6) | ANC <1,000–500/mm³; <1.0–0.5 × 10⁹/L (CTCAE v6) |
| 164 | `ctcae.toxicities.anc500100Mm` | ANC <500 – 100/mm³ ; <0,5 – 0,1 × 10⁹/L (CTCAE v6) | ANC <500–100/mm³; <0.5–0.1 × 10⁹/L (CTCAE v6) |
| 165 | `ctcae.toxicities.k123MgM` | 1,23 mg/m² → 0,97 mg/m² → 0,62 mg/m² | 1.23 mg/m² → 0.97 mg/m² → 0.62 mg/m² |
| 166 | `ctcae.toxicities.olaparibTalazoparibChimioT` | Olaparib · Talazoparib · Chimio · T-DM1 · Sacituzumab | Olaparib · Talazoparib · Chemo · T-DM1 · Sacituzumab |
| 167 | `ctcae.toxicities.hgbLln100` | Hgb <LLN – 10,0 g/dL ; <LLN – 6,2 mmol/L ; <LLN – 100 g/L (CTCAE v6) | Hgb <LLN–10.0 g/dL; <LLN–6.2 mmol/L; <LLN–100 g/L (CTCAE v6) |
| 168 | `ctcae.toxicities.hgb1008` | Hgb <10,0 – 8,0 g/dL ; <6,2 – 4,9 mmol/L ; <100 – 80 g/L (CTCAE v6) | Hgb <10.0–8.0 g/dL; <6.2–4.9 mmol/L; <100–80 g/L (CTCAE v6) |
| 169 | `ctcae.toxicities.k10MgJ` | 1,0 mg/j → 0,75 mg/j → 0,5 mg/j | 1.0 mg/day → 0.75 mg/day → 0.5 mg/day |
| 170 | `ctcae.toxicities.plaquettesLln75000` | Plaquettes <LLN – 75 000/mm³ ; <LLN – 75,0 × 10⁹/L (CTCAE v6) | Platelets <LLN–75,000/mm³; <LLN–75.0 × 10⁹/L (CTCAE v6) |
| 171 | `ctcae.toxicities.plaquettes7500050` | Plaquettes <75 000 – 50 000/mm³ ; <75,0 – 50,0 × 10⁹/L (CTCAE v6) | Platelets <75,000–50,000/mm³; <75.0–50.0 × 10⁹/L (CTCAE v6) |
| 172 | `ctcae.toxicities.gemcitabineJ8` | Gemcitabine J8 | Gemcitabine D8 |
| 173 | `ctcae.toxicities.plq50100G` | Plq 50–100 G/L : 75 % dose · < 50 G/L : reporter | Plt 50–100 × 10⁹/L: 75% dose · < 50 × 10⁹/L: postpone |
| 174 | `ctcae.toxicities.lapatinibCape` | Lapatinib + Cape | Lapatinib + Capecitabine |
| 175 | `ctcae.toxicities.muciteStomatiteMucositisOral` | Mucite / Stomatite — Mucositis oral | Mucositis / Stomatitis — Mucositis oral |
| 176 | `ctcae.toxicities.dysfonctionCardiaqueLvefLeft` | Dysfonction cardiaque (LVEF) — Left ventricular dysfunction / Heart failure | Cardiac dysfunction (LVEF) — Left ventricular dysfunction / Heart failure |
| 177 | `ctcae.toxicities.allongementQtcElectrocardiogramQt` | Allongement QTc — Electrocardiogram QT corrected interval prolonged | QTc prolongation — Electrocardiogram QT corrected interval prolonged |
| 178 | `ctcae.toxicities.qtcMoyen450480` | QTc moyen 450–480 ms (CTCAE v6) | Average QTc 450–480 ms (CTCAE v6) |
| 179 | `ctcae.toxicities.qtcMoyen481500` | QTc moyen 481–500 ms (CTCAE v6) | Average QTc 481–500 ms (CTCAE v6) |
| 180 | `ctcae.toxicities.qtc500Ms60` | QTc >500 ms ; >60 ms changement vs baseline (CTCAE v6) | QTc > 500 ms; > 60 ms change from baseline (CTCAE v6) |
| 181 | `ctcae.toxicities.paclitaxelHebdo` | Paclitaxel hebdo | Weekly paclitaxel |
| 182 | `ctcae.toxicities.syndromeMainPiedHfs` | Syndrome Main-Pied (HFS) — Palmar-plantar erythrodysesthesia syndrome | Hand-Foot Syndrome (HFS) — Palmar-plantar erythrodysesthesia syndrome |
| 183 | `ctcae.toxicities.asymptomatiqueCtcaeV6` | Asymptomatique (CTCAE v6) | Asymptomatic (CTCAE v6) |
| 184 | `ctcae.toxicities.pneumopathieInterstitielleIldPneumonitis` | Pneumopathie Interstitielle (ILD) — Pneumonitis | Interstitial Lung Disease (ILD) — Pneumonitis |
| 185 | `ctcae.toxicities.tDxdCritique` | T-DXd (CRITIQUE) | T-DXd (CRITICAL) |
| 186 | `ctcae.toxicities.astAltUln3` | AST/ALT >ULN–3,0×ULN (baseline normal) ; Bilirubine >ULN–1,5×ULN (baseline normal) (CTCAE v6) | AST/ALT >ULN–3.0×ULN (normal baseline); Bilirubin >ULN–1.5×ULN (normal baseline) (CTCAE v6) |
| 187 | `ctcae.toxicities.astAlt30` | AST/ALT >3,0–5,0×ULN (baseline normal) ; Bilirubine >1,5–3,0×ULN (baseline normal) (CTCAE v6) | AST/ALT >3.0–5.0×ULN (normal baseline); Bilirubin >1.5–3.0×ULN (normal baseline) (CTCAE v6) |
| 188 | `ctcae.toxicities.astAlt50` | AST/ALT >5,0–20,0×ULN (baseline normal) ; Bilirubine >3,0–10,0×ULN (baseline normal) (CTCAE v6) | AST/ALT >5.0–20.0×ULN (normal baseline); Bilirubin >3.0–10.0×ULN (normal baseline) (CTCAE v6) |

## `app/recurrence-decision.tsx`

| # | key | FR | EN |
|---|---|---|---|
| 189 | `recurrence.recurrence.traitementDeLaRecurrence` | Traitement de la Récurrence / Métastatique | Treatment of Recurrent / Metastatic Disease |
| 190 | `recurrence.recurrence.cleopatra1ereLigneStandard` | CLEOPATRA (1ère ligne standard) | CLEOPATRA (standard first line) |
| 191 | `recurrence.recurrence.pertuzumabTrastuzumabDocetaxelOu` | Pertuzumab + Trastuzumab + Docétaxel (ou Paclitaxel) q3w | Pertuzumab + Trastuzumab + Docetaxel (or Paclitaxel) q3w |
| 192 | `recurrence.recurrence.osMediane57Mois` | OS médiane > 57 mois (NEJM 2012/2019) — HR 0,66 vs placebo + H + T | Median OS > 57 months (NEJM 2012/2019) — HR 0.66 vs placebo + H + T |
| 193 | `recurrence.recurrence.jusquAProgressionOu` | Jusqu'à progression ou toxicité non gérable (sans limite à priori) | Until progression or unmanageable toxicity (no predefined limit) |
| 194 | `recurrence.recurrence.verifierFevgBaselineEt` | Vérifier FEVG baseline et à M3, M6, M9 puis q6m | Check baseline LVEF and at months 3, 6, 9, then every 6 months |
| 195 | `recurrence.recurrence.siToxiciteNeurosensoryGrade` | Si toxicité neurosensory grade ≥ 3 : arrêt taxane, maintenir double anti-HER2 | If grade ≥ 3 sensory neurotoxicity: stop the taxane, continue dual anti-HER2 therapy |
| 196 | `recurrence.recurrence.pertuzumabRemboursementAuMaroc` | Pertuzumab : remboursement au Maroc selon N+ initial ou T4d en néoadjuvant | Pertuzumab: reimbursed in Morocco depending on initial N+ status or T4d in the neoadjuvant setting |
| 197 | `recurrence.recurrence.trastuzumabTaxaneCriseViscerale` | Trastuzumab + Taxane (crise viscérale) | Trastuzumab + Taxane (visceral crisis) |
| 198 | `recurrence.recurrence.trastuzumabDocetaxel100Mg` | Trastuzumab + Docétaxel 100 mg/m² q3w — réponse rapide attendue | Trastuzumab + Docetaxel 100 mg/m² q3w — rapid response expected |
| 199 | `recurrence.recurrence.enCriseVisceraleChimiotherapie` | En crise viscérale : chimiothérapie rapide (taxane) avec anti-HER2 — éviter pertuzumab initial si instabilité | In visceral crisis: rapid chemotherapy (taxane) with anti-HER2 therapy — avoid upfront pertuzumab if unstable |
| 200 | `recurrence.recurrence.jusquAStabilisationPuis` | Jusqu'à stabilisation puis discuter ajout pertuzumab | Until stabilization, then consider adding pertuzumab |
| 201 | `recurrence.recurrence.pertuzumabPeutEtreAjoute` | Pertuzumab peut être ajouté après stabilisation si accessible | Pertuzumab can be added after stabilization if accessible |
| 202 | `recurrence.recurrence.fevgAM3M6` | FEVG à M3, M6, M9 puis q6m | LVEF at months 3, 6, 9, then every 6 months |
| 203 | `recurrence.recurrence.k1ereLigneHer2Metastatique` | 1ère ligne — HER2+ Métastatique | First Line — HER2+ Metastatic |
| 204 | `recurrence.recurrence.k2emeLigneHer2Metastatique` | 2ème ligne — HER2+ Métastatique | Second Line — HER2+ Metastatic |
| 205 | `recurrence.recurrence.pfsMediane288` | PFS médiane 28,8 mois vs 6,8 mois T-DM1 (HR 0,33) — OS médiane non atteinte vs 47,3 mois | Median PFS 28.8 months vs 6.8 months T-DM1 (HR 0.33) — median OS not reached vs 47.3 months |
| 206 | `recurrence.recurrence.jusquAProgressionOu2` | Jusqu'à progression ou toxicité | Until progression or toxicity |
| 207 | `recurrence.recurrence.ildPneumopathieSurveillanceClinique` | ILD/pneumopathie : surveillance clinique et radiographique à chaque cycle (toxicité dans 10–15%) | ILD/pneumonitis: clinical and radiologic monitoring at every cycle (toxicity in 10–15%) |
| 208 | `recurrence.recurrence.fevgBaselineEtA` | FEVG baseline et à M3, M6 puis q3m | Baseline LVEF and at months 3, 6, then every 3 months |
| 209 | `recurrence.recurrence.tDxdActifAussi` | T-DXd actif aussi en HER2-low (IHC 1+ ou 2+/ISH-) — DESTINY-Breast04 | T-DXd also active in HER2-low (IHC 1+ or 2+/ISH−) — DESTINY-Breast04 |
| 210 | `recurrence.recurrence.emiliaPfs96` | EMILIA — PFS 9,6 mois (HR 0,65 vs lapatinib + capécitabine) | EMILIA — PFS 9.6 months (HR 0.65 vs lapatinib + capecitabine) |
| 211 | `recurrence.recurrence.jusquAProgression` | Jusqu'à progression | Until progression |
| 212 | `recurrence.recurrence.alternativeSiTDxd` | Alternative si T-DXd indisponible ou contre-indiqué (ILD) | Alternative if T-DXd is unavailable or contraindicated (ILD) |
| 213 | `recurrence.recurrence.surveillanceThrombopenieGrade3` | Surveillance thrombopénie (grade 3 dans 10%) et neuropathie périphérique | Monitor for thrombocytopenia (grade 3 in 10%) and peripheral neuropathy |
| 214 | `recurrence.recurrence.tucatinibTrastuzumabCapecitabineHer2climb` | Tucatinib + Trastuzumab + Capécitabine — HER2CLIMB | Tucatinib + Trastuzumab + Capecitabine — HER2CLIMB |
| 215 | `recurrence.recurrence.tucatinib300Mg2` | Tucatinib 300 mg × 2/j PO + Trastuzumab 6 mg/kg IV q3w + Capécitabine 1000 mg/m² × 2/j J1-14/q3w | Tucatinib 300 mg BID PO + Trastuzumab 6 mg/kg IV q3w + Capecitabine 1000 mg/m² BID D1–14/q3w |
| 216 | `recurrence.recurrence.osMediane219` | OS médiane 21,9 mois vs 17,4 mois (HR 0,66) — bénéfice confirmé en métastases cérébrales | Median OS 21.9 months vs 17.4 months (HR 0.66) — benefit confirmed in brain metastases |
| 217 | `recurrence.recurrence.optionPrefereeSiT` | Option préférée si T-DXd épuisé ou indisponible | Preferred option if T-DXd has been exhausted or is unavailable |
| 218 | `recurrence.recurrence.diarrheeFrequenteGrade3` | Diarrhée fréquente (grade 3 dans 12%) — lopéramide prophylactique | Frequent diarrhea (grade 3 in 12%) — prophylactic loperamide |
| 219 | `recurrence.recurrence.pfsMediane99` | PFS médiane 9,9 mois vs 5,1 mois chimiothérapie (HR 0,50) — RH+ et RH- | Median PFS 9.9 months vs 5.1 months with chemotherapy (HR 0.50) — HR+ and HR− |
| 220 | `recurrence.recurrence.indicationHer2Ihc1` | Indication : HER2 IHC 1+ ou 2+/ISH- après échec 1ère ligne | Indication: HER2 IHC 1+ or 2+/ISH− after failure of first-line therapy |
| 221 | `recurrence.recurrence.ildSurveillanceIdentiqueA` | ILD surveillance identique à HER2+ | ILD monitoring identical to HER2+ |
| 222 | `recurrence.recurrence.neratinibCapecitabineHer2climbSummit` | Neratinib + Capécitabine — HER2CLIMB / SUMMIT | Neratinib + Capecitabine — HER2CLIMB / SUMMIT |
| 223 | `recurrence.recurrence.neratinib240MgJ` | Neratinib 240 mg/j + Capécitabine 1500 mg/m² × 2/j J1-14/q3w | Neratinib 240 mg/day + Capecitabine 1500 mg/m² BID D1–14/q3w |
| 224 | `recurrence.recurrence.phaseIiBeneficeEn` | Phase II — bénéfice en résistance multiple à trastuzumab | Phase II — benefit in multiple trastuzumab resistance |
| 225 | `recurrence.recurrence.diarrheeImportanteLoperamideObligatoire` | Diarrhée importante — lopéramide obligatoire les 2 premiers cycles | Marked diarrhea — loperamide required for the first 2 cycles |
| 226 | `recurrence.recurrence.k3emeLigneEtPlus` | 3ème ligne et plus — HER2+ | Third Line and Beyond — HER2+ |
| 227 | `recurrence.recurrence.metastasesCerebralesHer2` | Métastases cérébrales — HER2+ | Brain Metastases — HER2+ |
| 228 | `recurrence.recurrence.tucatinibTrastuzumabCapecitabine` | Tucatinib + Trastuzumab + Capécitabine | Tucatinib + Trastuzumab + Capecitabine |
| 229 | `recurrence.recurrence.schemaHer2climbTucatinibPenetre` | Schéma HER2CLIMB — tucatinib pénètre BHE | HER2CLIMB regimen — tucatinib crosses the BBB |
| 230 | `recurrence.recurrence.survieIntracrebrale99` | Survie intracrébrale 9,9 mois vs 4,2 mois (HR 0,32) | Intracranial survival 9.9 months vs 4.2 months (HR 0.32) |
| 231 | `recurrence.recurrence.srsOuWbrtSelon` | SRS ou WBRT selon taille/nombre si symptômes ou progression intracréniale | SRS or WBRT depending on size/number if symptoms or intracranial progression |
| 232 | `recurrence.recurrence.hormonotherapieHer2Rh` | Hormonothérapie (HER2+ / RH+) | Endocrine Therapy (HER2+ / HR+) |
| 233 | `recurrence.recurrence.htEnParalleleDe` | HT en parallèle de l'anti-HER2 | ET in parallel with anti-HER2 therapy |
| 234 | `recurrence.recurrence.inhibiteurDAromataseLetrozole` | Inhibiteur d'aromatase (létrozole/anastrozole/exémestane) en continu | Aromatase inhibitor (letrozole/anastrozole/exemestane) continuously |
| 235 | `recurrence.recurrence.tamoxifene20MgJ` | Tamoxifène 20 mg/j + supression ovarienne si préménopausée | Tamoxifen 20 mg/day + ovarian suppression if premenopausal |
| 236 | `recurrence.recurrence.combinaisonAntiHer2Ht` | Combinaison anti-HER2 + HT prolonge le PFS (BOLERO-1, EGF104900) | Anti-HER2 + ET combination prolongs PFS (BOLERO-1, EGF104900) |
| 237 | `recurrence.recurrence.jusquAProgressionDe` | Jusqu'à progression de l'HT ou de l'anti-HER2 | Until progression on ET or anti-HER2 therapy |
| 238 | `recurrence.recurrence.nePasArreterL` | Ne pas arrêter l'anti-HER2 quand on ajoute l'HT | Do not stop anti-HER2 therapy when adding ET |
| 239 | `recurrence.recurrence.siProgressionSousHt` | Si progression sous HT : fulvestrant + éverolimus (BOLERO-2) | If progression on ET: fulvestrant + everolimus (BOLERO-2) |
| 240 | `recurrence.recurrence.rechuteMetastatiqueHer2` | Rechute / Métastatique HER2+ | Recurrent / Metastatic HER2+ |
| 241 | `recurrence.recurrence.her2Her2LowTherapie` | HER2+ / HER2-Low — Thérapie Systémique | HER2+ / HER2-Low — Systemic Therapy |
| 242 | `recurrence.recurrence.chimiotherapieCriseViscerale` | Chimiothérapie (crise viscérale) | Chemotherapy (visceral crisis) |
| 243 | `recurrence.recurrence.taxaneDocetaxel75100` | Taxane (docétaxel 75–100 mg/m² q3w ou nab-paclitaxel 100 mg/m² q1w) ± endocrine si stabilisation | Taxane (docetaxel 75–100 mg/m² q3w or nab-paclitaxel 100 mg/m² q1w) ± endocrine therapy once stabilized |
| 244 | `recurrence.recurrence.criseVisceraleChimiotherapieRapide` | Crise viscérale : chimiothérapie rapide préférée — endocrine seul trop lent (2–3 mois avant réponse) | Visceral crisis: rapid chemotherapy preferred — endocrine therapy alone is too slow (2–3 months before response) |
| 245 | `recurrence.recurrence.k68CyclesPuis` | 6–8 cycles puis discuter transition endocrine + CDK4/6i si réponse | 6–8 cycles, then consider switching to endocrine therapy + CDK4/6i if response |
| 246 | `recurrence.recurrence.alternativeCapecitabineSiPatiente` | Alternative : capecitabine si patiente fragile (monothérapie orale) | Alternative: capecitabine if frail (oral monotherapy) |
| 247 | `recurrence.recurrence.biphosphonateDenosumabSiMo` | Biphosphonate/dénosumab si MO | Bisphosphonate/denosumab if bone metastases |
| 248 | `recurrence.recurrence.apresStabilisationDiscuterCdk4` | Après stabilisation : discuter CDK4/6i + IA (ou OFS + IA + CDK4/6i si pré-ménopausée) | After stabilization: consider CDK4/6i + AI (or OFS + AI + CDK4/6i if premenopausal) |
| 249 | `recurrence.recurrence.cdk46iInhibiteurD` | CDK4/6i + Inhibiteur d'aromatase (1ère ligne) | CDK4/6i + Aromatase Inhibitor (first line) |
| 250 | `recurrence.recurrence.palbociclib125Mg21j` | Palbociclib 125 mg × 21j/28j + Létrozole 2,5 mg/j (ou Anastrozole) | Palbociclib 125 mg × 21 days/28 + Letrozole 2.5 mg/day (or Anastrozole) |
| 251 | `recurrence.recurrence.paloma2Pfs24` | PALOMA-2 : PFS 24,8 mois (HR 0,58) — OS HR 0,78 (22,4 mois médiane) | PALOMA-2: PFS 24.8 months (HR 0.58) — OS HR 0.78 (median 22.4 months) |
| 252 | `recurrence.recurrence.jusquAProgressionOu3` | Jusqu'à progression ou toxicité (palbo) | Until progression or toxicity (palbo) |
| 253 | `recurrence.recurrence.alternativesCdk46iRibociclib` | Alternatives CDK4/6i : Ribociclib (MONALEESA-2, OS HR 0,76) ou Abemaciclib (MONARCH-3) | CDK4/6i alternatives: Ribociclib (MONALEESA-2, OS HR 0.76) or Abemaciclib (MONARCH-3) |
| 254 | `recurrence.recurrence.nfsJ14J21Du` | NFS J14/J21 du cycle 1 puis avant chaque cycle | CBC on D14/D21 of cycle 1, then before each cycle |
| 255 | `recurrence.recurrence.surveillanceQtcSiRibociclib` | Surveillance QTc si ribociclib (baseline, M1, M3, puis q3m) | QTc monitoring if ribociclib (baseline, month 1, month 3, then every 3 months) |
| 256 | `recurrence.recurrence.alpelisibFulvestrantPik3caMute` | Alpelisib + Fulvestrant (PIK3CA muté) — SOLAR-1 | Alpelisib + Fulvestrant (PIK3CA-mutated) — SOLAR-1 |
| 257 | `recurrence.recurrence.pfs110Mois` | PFS 11,0 mois vs 5,7 mois (HR 0,65) — PIK3CA muté après échec CDK4/6i | PFS 11.0 months vs 5.7 months (HR 0.65) — PIK3CA-mutated after CDK4/6i failure |
| 258 | `recurrence.recurrence.hyperglycemieFrequenteGrade3` | Hyperglycémie fréquente (grade 3 dans 25%) — surveillance glycémie à J1, J15, M1, M3 | Frequent hyperglycemia (grade 3 in 25%) — monitor blood glucose at D1, D15, month 1, month 3 |
| 259 | `recurrence.recurrence.rashCutaneGrade3` | Rash cutané (grade 3 dans 18%) — antihistaminiques prophylactiques | Skin rash (grade 3 in 18%) — prophylactic antihistamines |
| 260 | `recurrence.recurrence.contreIndiqueSiDi` | Contre-indiqué si DI antécédents graves | Contraindicated if serious history of DI |
| 261 | `recurrence.recurrence.gosereline36Mg` | Goséréline 3,6 mg SC q4w + Létrozole/Anastrozole + Ribociclib 600 mg × 21j/28j | Goserelin 3.6 mg SC q4w + Letrozole/Anastrozole + Ribociclib 600 mg × 21 days/28 |
| 262 | `recurrence.recurrence.osHr071` | OS HR 0,71 (préménopausées) — seul essai validé dans cette population | OS HR 0.71 (premenopausal) — the only trial validated in this population |
| 263 | `recurrence.recurrence.alternativeOfsTamoxifeneRibociclib` | Alternative : OFS + tamoxifène + ribociclib (si CI IA) | Alternative: OFS + tamoxifen + ribociclib (if AI contraindicated) |
| 264 | `recurrence.recurrence.ofsInjectableQ4wOu` | OFS injectable q4w ou implant q12m | Injectable OFS q4w or implant q12m |
| 265 | `recurrence.recurrence.surveillanceDensiteOsseuseTous` | Surveillance densité osseuse tous les 2 ans | Bone density monitoring every 2 years |
| 266 | `recurrence.recurrence.k1ereLigneRhHer2` | 1ère ligne — RH+/HER2- Métastatique | First Line — HR+/HER2− Metastatic |
| 267 | `recurrence.recurrence.elacestrantEmeraldEsr1Mute` | Elacestrant (EMERALD) — ESR1 muté | Elacestrant (EMERALD) — ESR1-mutated |
| 268 | `recurrence.recurrence.pfs38Mois` | PFS 3,8 mois vs 1,9 mois (HR 0,55) — ESR1 muté après échec CDK4/6i | PFS 3.8 months vs 1.9 months (HR 0.55) — ESR1-mutated after CDK4/6i failure |
| 269 | `recurrence.recurrence.premierSermOralSelectif` | Premier SERM oral sélectif (SERD) à durée d'action prolongée | First oral selective SERM (SERD) with prolonged action |
| 270 | `recurrence.recurrence.bilanLipidiqueAJ1` | Bilan lipidique à J1, M1, M3 — dyslipidémie fréquente | Lipid panel at D1, month 1, month 3 — dyslipidemia common |
| 271 | `recurrence.recurrence.alternativeFulvestrantImSi` | Alternative : fulvestrant IM si élécestrant indisponible | Alternative: IM fulvestrant if elacestrant is unavailable |
| 272 | `recurrence.recurrence.pfs110Mois2` | PFS 11,0 mois vs 5,7 mois (HR 0,65) — PIK3CA muté post-CDK4/6i | PFS 11.0 months vs 5.7 months (HR 0.65) — PIK3CA-mutated post-CDK4/6i |
| 273 | `recurrence.recurrence.hyperglycemieRashSurveillanceEtroite` | Hyperglycémie + rash — surveillance étroite | Hyperglycemia + rash — close monitoring |
| 274 | `recurrence.recurrence.chimiotherapieEndocrineEpuise` | Chimiothérapie (endocrine épuisé) | Chemotherapy (endocrine options exhausted) |
| 275 | `recurrence.recurrence.capecitabine1000MgM` | Capécitabine 1000 mg/m² × 2/j J1-14/q3w × 8 cycles (ou éribuline, vinorelbine) | Capecitabine 1000 mg/m² BID D1–14/q3w × 8 cycles (or eribulin, vinorelbine) |
| 276 | `recurrence.recurrence.chimiotherapieStandardApresEpuisement` | Chimiothérapie standard après épuisement des options endocrine | Standard chemotherapy after endocrine options are exhausted |
| 277 | `recurrence.recurrence.k68CyclesPuis2` | 6-8 cycles puis pause si réponse, ou continue selon tolérance | 6–8 cycles, then pause if response, or continue depending on tolerance |
| 278 | `recurrence.recurrence.alternativeEribuline14` | Alternative : éribuline 1,4 mg/m² J1, J8 q3w (EMBRACE) | Alternative: eribulin 1.4 mg/m² D1, D8 q3w (EMBRACE) |
| 279 | `recurrence.recurrence.siPatienteFragileVinorelbine` | Si patiente fragile : vinorelbine oral ou capecitabine dose réduite | If frail: oral vinorelbine or reduced-dose capecitabine |
| 280 | `recurrence.recurrence.chimiotherapiePostCdk46i` | Chimiothérapie (post-CDK4/6i ou échec rapide) | Chemotherapy (post-CDK4/6i or rapid failure) |
| 281 | `recurrence.recurrence.capecitabineEribulineVinorelbineOu` | Capécitabine, éribuline, vinorelbine, ou taxane selon historique | Capecitabine, eribulin, vinorelbine, or taxane depending on history |
| 282 | `recurrence.recurrence.postCdk46iChimiotherapie` | Post-CDK4/6i : chimiothérapie à discuter si progression rapide (< 6 mois) | Post-CDK4/6i: consider chemotherapy if rapid progression (< 6 months) |
| 283 | `recurrence.recurrence.selonAgentChoisi` | Selon agent choisi | Depending on the agent chosen |
| 284 | `recurrence.recurrence.premenopauseeMaintenirOfsHt` | Préménopausée : maintenir OFS + HT sous chimiothérapie si toléré | Premenopausal: maintain OFS + ET during chemotherapy if tolerated |
| 285 | `recurrence.recurrence.biphosphonateOuDenosumabSi` | Biphosphonate ou dénosumab si MO | Bisphosphonate or denosumab if bone metastases |
| 286 | `recurrence.recurrence.k2emeLigneRhHer2` | 2ème ligne — RH+/HER2- Métastatique | Second Line — HR+/HER2− Metastatic |
| 287 | `recurrence.recurrence.pfsMediane992` | PFS médiane 9,9 mois vs 5,1 mois chimiothérapie (HR 0,50) — post-endocrine + post-chimio | Median PFS 9.9 months vs 5.1 months with chemotherapy (HR 0.50) — post-endocrine + post-chemo |
| 288 | `recurrence.recurrence.indicationHer2LowIhc` | Indication : HER2-low (IHC 1+ ou 2+/ISH-) après échec endocrine + chimio | Indication: HER2-low (IHC 1+ or 2+/ISH−) after failure of endocrine therapy + chemo |
| 289 | `recurrence.recurrence.olaparib300Mg2` | Olaparib 300 mg × 2/j PO ou talazoparib 1 mg/j | Olaparib 300 mg BID PO or talazoparib 1 mg/day |
| 290 | `recurrence.recurrence.pfs70Mois` | PFS 7,0 mois vs 4,2 mois chimiothérapie (HR 0,58) — gBRCA+ métastatique (tous sous-types) | PFS 7.0 months vs 4.2 months with chemotherapy (HR 0.58) — metastatic gBRCA+ (all subtypes) |
| 291 | `recurrence.recurrence.indicationGbrca12Mute` | Indication : gBRCA1/2 muté — valable pour Luminal aussi (même réglementation EMA/FDA) | Indication: gBRCA1/2-mutated — also valid for luminal disease (same EMA/FDA labeling) |
| 292 | `recurrence.recurrence.nfsMensuelleSurveillanceHepatique` | NFS mensuelle, surveillance hépatique | Monthly CBC, liver monitoring |
| 293 | `recurrence.recurrence.alternativeTalazoparibSiIntolerance` | Alternative : talazoparib si intolérance olaparib | Alternative: talazoparib if olaparib intolerance |
| 294 | `recurrence.recurrence.sacituzumabGovitecanTrop2` | Sacituzumab Govitécan (TROP-2) — TROPiCS-02 | Sacituzumab Govitecan (TROP-2) — TROPiCS-02 |
| 295 | `recurrence.recurrence.pfs55Mois` | PFS 5,5 mois vs 4,0 mois chimiothérapie (HR 0,66) — post-CDK4/6i, post-chimio | PFS 5.5 months vs 4.0 months with chemotherapy (HR 0.66) — post-CDK4/6i, post-chemo |
| 296 | `recurrence.recurrence.toxicitesNeutropenieGrade3` | Toxicités : neutropénie (grade 3 dans 50%), diarrhée (10%), fatigue | Toxicities: neutropenia (grade 3 in 50%), diarrhea (10%), fatigue |
| 297 | `recurrence.recurrence.gCsfProphylaxieRecommandee` | G-CSF prophylaxie recommandée cycle 1-2 | G-CSF prophylaxis recommended in cycles 1–2 |
| 298 | `recurrence.recurrence.alternativeTrastuzumabDeruxtecanT` | Alternative : trastuzumab déruxtecan (T-DXd) en HER2-low si épuisement | Alternative: trastuzumab deruxtecan (T-DXd) in HER2-low if options are exhausted |
| 299 | `recurrence.recurrence.chimiotherapieSequentielle` | Chimiothérapie (séquentielle) | Chemotherapy (sequential) |
| 300 | `recurrence.recurrence.eribulineGemcitabineCapecitabineVinorelbine` | Éribuline, gemcitabine, capécitabine, vinorelbine, taxane selon historique | Eribulin, gemcitabine, capecitabine, vinorelbine, taxane depending on history |
| 301 | `recurrence.recurrence.sequenceMonoChimiotherapiePar` | Séquence mono-chimiothérapie par agent actif (non anthracycline si dose cumulée atteinte) | Sequential single-agent chemotherapy with active agents (no anthracycline if cumulative dose reached) |
| 302 | `recurrence.recurrence.k68CyclesPar` | 6-8 cycles par agent puis pause ou rotation | 6–8 cycles per agent, then pause or rotate |
| 303 | `recurrence.recurrence.biphosphonateDenosumabSiMo2` | Biphosphonate/dénosumab si MO continue | Bisphosphonate/denosumab if bone metastases, continued |
| 304 | `recurrence.recurrence.siHer2LowT` | Si HER2-low : T-DXd peut être envisagé (DESTINY-Breast04) | If HER2-low: T-DXd may be considered (DESTINY-Breast04) |
| 305 | `recurrence.recurrence.k3emeLigneEtPlus2` | 3ème ligne et plus — RH+/HER2- | Third Line and Beyond — HR+/HER2− |
| 306 | `recurrence.recurrence.rechuteMetastatiqueRhHer2` | Rechute / Métastatique RH+/HER2- | Recurrent / Metastatic HR+/HER2− |
| 307 | `recurrence.recurrence.rhHer2TherapieEndocrine` | RH+/HER2- — Thérapie Endocrine + Séquentielle | HR+/HER2− — Endocrine + Sequential Therapy |
| 308 | `recurrence.recurrence.pembrolizumabChimiotherapieKeynote355` | Pembrolizumab + Chimiothérapie — KEYNOTE-355 | Pembrolizumab + Chemotherapy — KEYNOTE-355 |
| 309 | `recurrence.recurrence.pembrolizumab200MgIv` | Pembrolizumab 200 mg IV q3w + nab-paclitaxel 100 mg/m² (ou paclitaxel, gemcitabine-carboplatine) | Pembrolizumab 200 mg IV q3w + nab-paclitaxel 100 mg/m² (or paclitaxel, gemcitabine-carboplatin) |
| 310 | `recurrence.recurrence.pdL1Cps10` | PD-L1 CPS ≥ 10 : PFS 9,7 mois vs 5,6 mois (HR 0,65) — OS HR 0,67 | PD-L1 CPS ≥ 10: PFS 9.7 months vs 5.6 months (HR 0.65) — OS HR 0.67 |
| 311 | `recurrence.recurrence.jusquAProgression2` | Jusqu'à progression (2 ans maximum pembrolizumab) | Until progression (pembrolizumab 2 years maximum) |
| 312 | `recurrence.recurrence.bilanCpsObligatoireAvant` | Bilan CPS obligatoire avant décision | CPS testing required before deciding |
| 313 | `recurrence.recurrence.nfsAvantChaqueCycle` | NFS avant chaque cycle, bilan immunologique (TSH, glycémie) q3m | CBC before each cycle, immune workup (TSH, blood glucose) every 3 months |
| 314 | `recurrence.recurrence.alternativeAtezolizumabNabPaclitaxel` | Alternative : atezolizumab + nab-paclitaxel (IMpassion130) — CPS ≥ 1 (sans AMM systématique) | Alternative: atezolizumab + nab-paclitaxel (IMpassion130) — CPS ≥ 1 (no systematic marketing authorization) |
| 315 | `recurrence.recurrence.chimiotherapie1ereLigne` | Chimiothérapie (1ère ligne) | Chemotherapy (first line) |
| 316 | `recurrence.recurrence.capecitabineEribulineNabPaclitaxel` | Capécitabine, éribuline, nab-paclitaxel, gemcitabine-carboplatine selon contexte | Capecitabine, eribulin, nab-paclitaxel, gemcitabine-carboplatin depending on context |
| 317 | `recurrence.recurrence.tnSansPdL1` | TN sans PD-L1 : chimiothérapie standard (pas de bénéfice immunothérapie démontré) | TNBC without PD-L1: standard chemotherapy (no demonstrated immunotherapy benefit) |
| 318 | `recurrence.recurrence.k68CyclesPuis3` | 6-8 cycles puis pause si réponse | 6–8 cycles, then pause if response |
| 319 | `recurrence.recurrence.siPdL1Inconnu` | Si PD-L1 inconnu : obtenir le bilan PD-L1 avant décision | If PD-L1 is unknown: obtain PD-L1 testing before deciding |
| 320 | `recurrence.recurrence.alternativeSacituzumabGovitecanAscent` | Alternative : sacituzumab govitecan (ASCENT) — 2ème ligne ou plus | Alternative: sacituzumab govitecan (ASCENT) — second line or later |
| 321 | `recurrence.recurrence.k1ereLigneTripleNegatif` | 1ère ligne — Triple Négatif Métastatique | First Line — Metastatic Triple-Negative |
| 322 | `recurrence.recurrence.olaparibGbrca12Mute` | Olaparib (gBRCA1/2 muté) — OlympiAD | Olaparib (gBRCA1/2-mutated) — OlympiAD |
| 323 | `recurrence.recurrence.pfs70Mois2` | PFS 7,0 mois vs 4,2 mois chimiothérapie (HR 0,58) — gBRCA+ TN métastatique | PFS 7.0 months vs 4.2 months with chemotherapy (HR 0.58) — metastatic gBRCA+ TNBC |
| 324 | `recurrence.recurrence.alternativeTalazoparib1Mg` | Alternative : talazoparib 1 mg/j (EMBRACA) — même classe, tolérance différente | Alternative: talazoparib 1 mg/day (EMBRACA) — same class, different tolerability |
| 325 | `recurrence.recurrence.siBrcaInconnuTester` | Si BRCA inconnu : tester obligatoirement avant décision | If BRCA status unknown: testing required before deciding |
| 326 | `recurrence.recurrence.priorPembrolizumabNAffecte` | Prior pembrolizumab n'affecte pas l'efficacité du PARP | Prior pembrolizumab does not affect PARP inhibitor efficacy |
| 327 | `recurrence.recurrence.sacituzumabGovitecanAscent` | Sacituzumab Govitécan — ASCENT | Sacituzumab Govitecan — ASCENT |
| 328 | `recurrence.recurrence.pfs56Mois` | PFS 5,6 mois vs 1,7 mois (HR 0,41) — OS HR 0,48 vs chimiothérapie | PFS 5.6 months vs 1.7 months (HR 0.41) — OS HR 0.48 vs chemotherapy |
| 329 | `recurrence.recurrence.optionPrefereeSiBrcawt` | Option préférée si BRCAwt ou olaparib indisponible | Preferred option if BRCA wild type or olaparib unavailable |
| 330 | `recurrence.recurrence.gCsfProphylaxieCycle` | G-CSF prophylaxie cycle 1-2, surveillance neutropénie | G-CSF prophylaxis in cycles 1–2, neutropenia monitoring |
| 331 | `recurrence.recurrence.priorPembrolizumabNAffecte2` | Prior pembrolizumab n'affecte pas l'efficacité | Prior pembrolizumab does not affect efficacy |
| 332 | `recurrence.recurrence.k2emeLigneTripleNegatif` | 2ème ligne — Triple Négatif | Second Line — Triple-Negative |
| 333 | `recurrence.recurrence.k3emeLigneEtPlus3` | 3ème ligne et plus — Triple Négatif | Third Line and Beyond — Triple-Negative |
| 334 | `recurrence.recurrence.chimiotherapieSequentielleAgentNon` | Chimiothérapie séquentielle (agent non utilisé) | Sequential chemotherapy (agent not yet used) |
| 335 | `recurrence.recurrence.eribulineVinorelbineGemcitabineTaxane` | Éribuline, vinorelbine, gemcitabine, taxane selon historique de traitement | Eribulin, vinorelbine, gemcitabine, taxane depending on treatment history |
| 336 | `recurrence.recurrence.sequenceMonoChimiotherapieA` | Séquence mono-chimiothérapie à agents actifs alternés | Sequential single-agent chemotherapy alternating active agents |
| 337 | `recurrence.recurrence.k68CyclesPar2` | 6-8 cycles par agent | 6–8 cycles per agent |
| 338 | `recurrence.recurrence.siTDxdDisponible` | Si T-DXd disponible : discuter en HER2-low (IHC 1+ ou 2+/ISH-) — DESTINY-Breast04 | If T-DXd available: consider in HER2-low (IHC 1+ or 2+/ISH−) — DESTINY-Breast04 |
| 339 | `recurrence.recurrence.rechuteMetastatiqueTripleNegatif` | Rechute / Métastatique Triple Négatif | Recurrent / Metastatic Triple-Negative |
| 340 | `recurrence.recurrence.tripleNegatifTherapieSystemique` | Triple Négatif — Thérapie Systémique | Triple-Negative — Systemic Therapy |
| 341 | `recurrence.recurrence.denosumab120MgSc` | Dénosumab 120 mg SC q4w ou acide zolédronique 4 mg IV q4w — prévention événements osseux (ONJ < 1%) | Denosumab 120 mg SC q4w or zoledronic acid 4 mg IV q4w — prevention of skeletal events (ONJ < 1%) |
| 342 | `recurrence.recurrence.calcium1000MgVit` | Calcium 1000 mg + Vit D 800 UI/j — supplémentation osseuse | Calcium 1000 mg + vitamin D 800 IU/day — bone supplementation |
| 343 | `recurrence.recurrence.radiotherapieOsseuseCibleeSi` | Radiothérapie osseuse ciblée si douleur ou risque de fracture | Targeted bone radiation therapy if pain or fracture risk |
| 344 | `recurrence.recurrence.antiEpileptiquesProphylactiquesNon` | Anti-épileptiques prophylactiques non systématiques — discuter si crises | Prophylactic antiepileptics not routine — consider if seizures |
| 345 | `recurrence.recurrence.corticoidesDexamethasone4Mg` | Corticoïdes (dexaméthasone 4 mg/j) si œdème péritumoral ou symptômes neurologiques | Corticosteroids (dexamethasone 4 mg/day) if peritumoral edema or neurologic symptoms |
| 346 | `recurrence.recurrence.criseVisceraleChimiotherapieDe` | Crise viscérale : chimiothérapie de préférence (réponse rapide attendue) — éviter l'endocrine seul | Visceral crisis: chemotherapy preferred (rapid response expected) — avoid endocrine therapy alone |
| 347 | `recurrence.recurrence.ecog2PrivilegierLes` | ECOG ≥ 2 : privilégier les schémas de monochimiothérapie — éviter les combinaisons agressives | ECOG ≥ 2: prefer single-agent regimens — avoid aggressive combinations |
| 348 | `recurrence.recurrence.k3SitesMetastatiquesMaladie` | ≥ 3 sites métastatiques : maladie de haut risque — discuter RCP multidisciplinaire et biopsie si possible | ≥ 3 metastatic sites: high-risk disease — discuss at a multidisciplinary MDT and biopsy if possible |
| 349 | `recurrence.recurrence.biphosphonateOuDenosumabSi2` | Biphosphonate ou dénosumab si MO à discuter en RCP | Bisphosphonate or denosumab if bone metastases, to be discussed at MDT |
| 350 | `recurrence.recurrence.examenCliniqueBilanBiologique` | Examen clinique + bilan biologique (NFS, bilan hépatique) tous les cycles | Physical exam + labs (CBC, LFTs) every cycle |
| 351 | `recurrence.recurrence.calciumPhosphoreCreatinineSurveillance` | Calcium, phosphore, créatinine — surveillance néphrotoxicité (zolédronique) | Calcium, phosphorus, creatinine — nephrotoxicity monitoring (zoledronic acid) |
| 352 | `recurrence.recurrence.bilanPdL1Et` | Bilan PD-L1 et BRCA si non réalisé — impacte directement les options thérapeutiques | PD-L1 and BRCA testing if not done — directly affects treatment options |
| 353 | `recurrence.recurrence.bilanEsr1EtPik3ca` | Bilan ESR1 et PIK3CA si progression sous CDK4/6i — guide la 2e ligne | ESR1 and PIK3CA testing if progression on CDK4/6i — guides the second line |
| 354 | `recurrence.ui.regimen` | Schéma: {0} | Regimen: {0} |
| 355 | `recurrence.ui.duree` | Durée: {0} | Duration: {0} |
| 356 | `recurrence.ui.references` | Références: {0} | References: {0} |
| 357 | `recurrence.ui.tripleNegatif` | Triple Négatif | Triple-negative |
| 358 | `recurrence.ui.ligneDeTraitementMetastatique` | Ligne de traitement métastatique | Line of metastatic therapy |
| 359 | `recurrence.ui.k1ereLigne` | 1ère ligne | First line |
| 360 | `recurrence.ui.debut` | Début | Start |
| 361 | `recurrence.ui.k2emeLigne` | 2ème ligne | Second line |
| 362 | `recurrence.ui.k1ereRechute` | 1ère rechute | 1st relapse |
| 363 | `recurrence.ui.k3eme` | 3ème+ | 3rd+ |
| 364 | `recurrence.ui.multirefractaire` | Multiréfractaire | Multirefractory |
| 365 | `recurrence.ui.ihc3Ou2` | IHC 3+ ou 2+/ISH+ | IHC 3+ or 2+/ISH+ |
| 366 | `recurrence.ui.ihc1Ou2` | IHC 1+ ou 2+/ISH- | IHC 1+ or 2+/ISH− |
| 367 | `recurrence.ui.statutMenopausique` | Statut ménopausique | Menopausal status |
| 368 | `recurrence.ui.premenopausee` | Préménopausée | Premenopausal |
| 369 | `recurrence.ui.postmenopausee` | Postménopausée | Postmenopausal |
| 370 | `recurrence.ui.criseVisceraleProgressionRapide` | Crise viscérale / Progression rapide | Visceral crisis / Rapid progression |
| 371 | `recurrence.ui.metastasesCerebrales` | Métastases cérébrales | Brain metastases |
| 372 | `recurrence.ui.associees` | Associées | Present |
| 373 | `recurrence.ui.uniquement` | Uniquement | Only |
| 374 | `recurrence.ui.metastasesOsseuses` | Métastases osseuses | Bone metastases |
| 375 | `recurrence.ui.traitementsAnterieursMetastatique` | Traitements antérieurs (métastatique) | Prior treatments (metastatic) |
| 376 | `recurrence.ui.trastuzumabDeruxtecan` | Trastuzumab déruxtecan | Trastuzumab deruxtecan |
| 377 | `recurrence.ui.metastatique` | Métastatique | Metastatic |
| 378 | `recurrence.ui.mutationEsr1SiProgression` | Mutation ESR1 (si progression sous CDK4/6i) | ESR1 mutation (if progression on CDK4/6i) |
| 379 | `recurrence.ui.mute` | Muté | Mutated |
| 380 | `recurrence.ui.nonMuteInconnu` | Non muté / Inconnu | Wild type / Unknown |
| 381 | `recurrence.ui.nonMute` | Non muté | Wild type |
| 382 | `recurrence.ui.alite` | Alité | Bedridden |
| 383 | `recurrence.ui.nombreDeSitesMetastatiques` | Nombre de sites métastatiques | Number of metastatic sites |
| 384 | `recurrence.ui.limite` | Limité | Limited |
| 385 | `recurrence.ui.dissemine` | Disseminé | Disseminated |
| 386 | `recurrence.ui.genererLePlanTherapeutique` | Générer le plan thérapeutique | Generate the treatment plan |
| 387 | `recurrence.recurrence.tDxd54` | T-DXd 5,4 mg/kg IV q3w | T-DXd 5.4 mg/kg IV q3w |
| 388 | `recurrence.recurrence.tDm1TrastuzumabEmtansine` | T-DM1 (Trastuzumab Emtansine) — historique | T-DM1 (Trastuzumab Emtansine) — historical |
| 389 | `recurrence.recurrence.tDm136` | T-DM1 3,6 mg/kg IV J1 = J21 | T-DM1 3.6 mg/kg IV D1 = D21 |
| 390 | `recurrence.recurrence.alpelisib300MgJ` | Alpelisib 300 mg/j + Fulvestrant 500 mg IM J1, J15, J29 puis q4w | Alpelisib 300 mg/day + Fulvestrant 500 mg IM D1, D15, D29, then q4w |
| 391 | `recurrence.recurrence.elacestrant345MgJ` | Elacestrant 345 mg/j PO | Elacestrant 345 mg/day PO |
| 392 | `recurrence.recurrence.alpelisib300MgJ2` | Alpelisib 300 mg/j + Fulvestrant 500 mg IM | Alpelisib 300 mg/day + Fulvestrant 500 mg IM |
| 393 | `recurrence.recurrence.sacituzumabGovitecan10Mg` | Sacituzumab govitecan 10 mg/kg IV J1, J8 q3w | Sacituzumab govitecan 10 mg/kg IV D1, D8 q3w |
| 394 | `recurrence.recurrence.olaparib300Mg22` | Olaparib 300 mg × 2/j PO | Olaparib 300 mg BID PO |
| 395 | `recurrence.recurrence.soinsDeSupportGestion` | Soins de support : gestion douleur, nutrition, psychologie, annonce | Supportive care: pain management, nutrition, psychology, breaking bad news |
| 396 | `recurrence.ui.soinsDeSupport` | --- Soins de Support --- | --- Supportive Care --- |
| 397 | `recurrence.ui.surveillance` | --- Surveillance --- | --- Monitoring --- |
| 398 | `recurrence.ui.exporterRcpQrCode` | Exporter RCP (QR Code) | Export MDT summary (QR Code) |
| 399 | `recurrence.ui.statutHer2Actuel` | Statut HER2 actuel | Current HER2 status |
| 400 | `recurrence.ui.cyclesActifs` | Cycles actifs | Active cycles |
| 401 | `recurrence.ui.stableLente` | Stable / Lente | Stable / Slow |
| 402 | `recurrence.ui.instableRapide` | Instable / Rapide | Unstable / Rapid |
| 403 | `recurrence.ui.seules` | Seules | Only |
| 404 | `recurrence.ui.chimio` | Chimio | Chemo |
| 405 | `recurrence.ui.mutationPik3ca` | Mutation PIK3CA | PIK3CA mutation |
| 406 | `recurrence.ui.inconnu` | Inconnu | Unknown |
| 407 | `recurrence.ui.autonome` | Autonome | Independent |
| 408 | `recurrence.ui.ambulatoire` | Ambulatoire | Ambulatory |
| 409 | `recurrence.ui.recalculer` | Recalculer | Recalculate |
