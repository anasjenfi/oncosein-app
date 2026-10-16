# OncoSein — French → Medical English Glossary

**Target register:** US clinical oncology, NCCN/ASCO-aligned.
**Audience:** practising oncologists, radiation oncologists, oncology residents.
**Status:** authoritative. The agent may not improvise terms outside this file.
**Version:** 1.2 — 2026-10-16 (batch 5: TID/QID)

---

## 0. NEVER TRANSLATE — hard block list

These are identical in every language. Modifying them corrupts clinical meaning.

| Category | Examples |
|---|---|
| Trial names | KEYNOTE-522, KEYNOTE-355, OlympiA, OlympiAD, KATHERINE, CLEOPATRA, EMILIA, PALOMA-2, PALOMA-3, monarchE, NeoSphere, BERENICE, CREATE-X, ATLAS, aTTom |
| Drug INNs | Pembrolizumab, Olaparib, Trastuzumab, Pertuzumab, Doxorubicin*, Palbociclib, Abemaciclib, Capecitabine*, Letrozole*, Anastrozole*, Tamoxifen*, Fulvestrant, Goserelin* |
| Brand names | Keytruda, Lynparza, Kadcyla, Perjeta, Herceptin, Verzenio, Ibrance |
| Genes / biomarkers | BRCA1, BRCA2, gBRCA, HER2, PD-L1, CPS, Ki-67, ER, PR |
| Classifications | TNM, AJCC, BI-RADS, ACR, CTCAE, MedDRA, SBR, Scarff-Bloom-Richardson |
| Bodies | NCCN, ESMO, ASCO, SENOREF, ACR |
| Stage/grade codes | T1a, T4d, N2, M0, ypT0, Tis, Grade 3, ACR 4B, CPS ≥ 10 |

\* French spelling differs slightly — apply the English INN spelling:
`Doxorubicine → Doxorubicin` · `Capécitabine → Capecitabine` · `Létrozole → Letrozole` ·
`Anastrozole → Anastrozole` · `Tamoxifène → Tamoxifen` · `Goséréline → Goserelin` ·
`Kétoconazole → Ketoconazole` · `Prednisone → Prednisone` · `Lopéramide → Loperamide`

**INN spelling follows the US register.** Where USAN and rINN differ, use the USAN
form: `Leuproréline → Leuprolide` (**not** *leuprorelin*). Likewise `paracétamol →
acetaminophen` (not *paracetamol*).

**Brand names are the US brand.** `Farmorubicine → Ellence` · `Endoxan → Cytoxan` ·
`Paraplatine → Paraplatin` · `Aromasine → Aromasin` · `Verzenios → Verzenio` ·
`Enantone → Lupron Depot`. The French dictionary keeps the French brand; only the
English value takes the US brand.

---

## 1. NUMBER AND UNIT NORMALIZATION — highest clinical risk

French typographic conventions are misread by anglophone clinicians. These are
**mandatory transformations**, not stylistic preferences.

| Rule | French (current) | English (required) |
|---|---|---|
| Decimal separator: comma → period | `HR 0,50` · `3,6 mg/kg` · `<1,5 × 10⁹/L` | `HR 0.50` · `3.6 mg/kg` · `<1.5 × 10⁹/L` |
| Thousands: thin space → comma | `<1 500/mm³` · `1 000 – 500/mm³` | `<1,500/mm³` · `1,000–500/mm³` |
| No space before percent sign | `24 %` · `LVEF < 50 %` | `24%` · `LVEF < 50%` |
| Difference of two percentages → **points** | `pCR +13,6 points` · `écart de 24 points` | `pCR +13.6 percentage points` · never `+13.6%` |
| No space before colon/semicolon | `Dose : 200 mg` | `Dose: 200 mg` |
| Range dash | `1-3 ganglions` · `4-6 mois` | `1–3 nodes` · `4–6 months` (en dash) |
| Keep the space in units | `200 mg` · `60 mg/m²` | unchanged — `200 mg`, `60 mg/m²` |
| Preserve superscripts | `mm³` · `mg/m²` · `10⁹/L` | unchanged |

**Worked examples:**

- `KATHERINE iDFS HR 0,50` → `KATHERINE iDFS HR 0.50`
- `ANC <1 500 – 1 000/mm³ ; <1,5 – 1,0 × 10⁹/L` → `ANC <1,500–1,000/mm³; <1.5–1.0 × 10⁹/L`
- `écart de 1 250,5` → `a difference of 1,250.5` (thin-space thousands → comma; decimal comma → period)
- `Dose cumulative ≤ 360 mg/m²` → `Cumulative dose ≤ 360 mg/m²`

---

## 2. Abbreviations — French shorthand → international standard

**`NFS` is the single most dangerous term in the app.** It looks like an English
acronym and is not one. It must never survive into English output.

| French | English | Note |
|---|---|---|
| NFS | CBC | complete blood count — NEVER leave as NFS |
| NFS avant chaque cycle | CBC before each cycle | |
| Bilan hépatique | LFTs | liver function tests |
| Glycémie | Blood glucose | |
| TSH / T4L | TSH / free T4 | `T4L` = *T4 libre* |
| PNN / ANC | ANC | absolute neutrophil count |
| ECG | ECG | unchanged |
| FEVG | LVEF | left ventricular ejection fraction |
| Échocardiographie | Echocardiogram | |
| SNC | CNS | |
| BHE | BBB | blood-brain barrier |
| MC | brain metastases | *métastases cérébrales* — expand, do not abbreviate |
| MBC | MBC | metastatic breast cancer — unchanged |
| CI | Contraindicated / Contraindication | expand; `CI` alone is ambiguous in English |
| IA | AI (aromatase inhibitor) | expand on first use per screen |
| NSAI | non-steroidal aromatase inhibitor / non-steroidal AI | **never leave bare in English** — one character from `NSAID`, which is co-prescribed in this population |
| HT | ET (endocrine therapy) | |
| RH+ / RH− | HR+ / HR− | hormone receptor |
| TN | TNBC | triple-negative breast cancer |
| irAE | irAE | unchanged — already the English term |
| pCR | pCR | unchanged |
| SRS | SRS | unchanged |
| G-CSF | G-CSF | unchanged |

---

## 3. Dosing and schedule notation

| French | English |
|---|---|
| q3sem / q4sem / q6sem | q3w / q4w / q6w |
| J1 / J8 / J14 | D1 / D8 / D14 |
| J1-21 | D1–21 |
| J1 q3sem | D1 q3w |
| 2×/j | BID |
| 1×/j | daily |
| 3×/j | TID |
| 4×/j | QID |
| cp 150 mg × 2 | 150 mg tablets × 2 |
| cp | tablet |
| 7j pause | 7-day break |
| Charge | Loading dose |
| Entretien | Maintenance |
| Dose cumulative | Cumulative dose |
| Continu | Continuous |
| Jusqu'à progression | Until progression |
| 1 an | 1 year |
| 4–6 cycles | 4–6 cycles |
| PO / IV | PO / IV — unchanged |

---

## 4. Section headers and UI labels

| French | English |
|---|---|
| Dose | Dose |
| Rythme | Schedule |
| Indication | Indication |
| Surveillance | Monitoring |
| Points clés / Précautions | Key Points / Precautions |
| Effets indésirables | Adverse effects |
| Conduite à tenir | Management |
| Définition | Definition |
| Protocoles de chimiothérapie | Chemotherapy protocols |
| Classifications & tableaux cliniques | Classifications & clinical tables |
| Sous-types moléculaires | Molecular subtypes |
| Épidémiologie & Particularités | Epidemiology & Distinguishing Features |
| Bilan d'extension | Staging workup |
| Sources | References |

---

## 5. Treatment setting and line of therapy

| French | English |
|---|---|
| néoadjuvant / néo | neoadjuvant — spell out, never `neo` |
| adjuvant / adj | adjuvant |
| 1ère ligne | first-line |
| 2ème ligne | second-line |
| stade II-III | stage II–III |
| localement avancé | locally advanced |
| métastatique | metastatic |
| en association avec | in combination with |
| en monothérapie | as monotherapy |
| Ne pas utiliser en monothérapie | Not for use as monotherapy |
| traitement local | local therapy |
| chimio systémique | systemic chemotherapy |
| hormonothérapie | endocrine therapy | *(preferred over "hormone therapy" in oncology)* |
| Hormonothérapie adjuvante standard | Standard adjuvant endocrine therapy |
| Radiothérapie | Radiation therapy |
| Radiothérapie du sein entier | Whole-breast irradiation |
| Boost sur lit tumoral | Tumor bed boost |
| Irradiation ganglionnaire | Regional nodal irradiation |

---

## 6. Surgery and pathology

| French | English |
|---|---|
| Conservatrice | Breast-conserving surgery |
| Tumorectomie | Lumpectomy |
| Mastectomie / Totale | Mastectomy / Total |
| Chirurgie conservatrice | Breast-conserving surgery |
| Maladie Résiduelle | Residual disease |
| Réponse Complète Pathologique (pCR) | Pathologic Complete Response (pCR) |
| Réponse complète pathologique obtenue | Pathologic complete response achieved |
| Résidu / résidu ganglionnaire | Residual disease / residual nodal disease |
| Ganglion / ganglions axillaires | Lymph node / axillary lymph nodes |
| Mammaire interne | Internal mammary |
| Sus-claviculaire | Supraclavicular |
| Tumeur primitive | Primary tumor |
| Tumeur primitive non évaluable | Primary tumor cannot be assessed |
| Pas de tumeur primitive décelable | No evidence of primary tumor |
| Micro-invasion | Microinvasion |
| Carcinome in situ | Carcinoma in situ |
| Carcinome Canalaire In Situ | Ductal Carcinoma In Situ |
| Carcinome Lobulaire In Situ | Lobular Carcinoma In Situ |
| maladie de Paget sans tumeur associée | Paget disease without associated tumor |
| Extension à la paroi thoracique | Extension to chest wall |
| ulcération ou nodules cutanés | ulceration or skin nodules |
| hors muscle pectoral | excluding pectoralis muscle |
| Cancer inflammatoire | Inflammatory carcinoma |
| Pas de ganglion | No regional lymph node metastasis |
| Pas de métastase | No distant metastasis |
| Métastase à distance | Distant metastasis |

---

## 7. BI-RADS / ACR assessment

| French | English |
|---|---|
| Évaluation incomplète | Incomplete assessment |
| Imagerie complémentaire | Additional imaging needed |
| Normal | Negative |
| Bénin | Benign |
| Probablement bénin | Probably benign |
| Suspect faible | Low suspicion |
| Suspect intermédiaire | Moderate suspicion |
| Suspect fort | High suspicion |
| Malin probable | Highly suggestive of malignancy |
| Malignité prouvée | Biopsy-proven malignancy |
| Surveillance annuelle | Annual screening |
| Contrôle à 4-6 mois | Follow-up at 4–6 months |
| Biopsie recommandée | Biopsy recommended |
| Biopsie urgente / en urgence | Biopsy indicated without delay |

---

## 8. Toxicity and management verbs — precision-critical

Mistranslation here changes clinical instruction. Note `pauser`.

| French | English | Why |
|---|---|---|
| pauser | **hold** | "pause" is not the clinical verb |
| Tout irAE grade ≥ 2 : pauser | Any grade ≥ 2 irAE: hold therapy | |
| Réduire si | Reduce dose if | |
| interrompre / interruption | interrupt (temporary) | resume after recovery — NOT permanent; distinct from `arrêt définitif` |
| arrêt définitif | permanent discontinuation | stop for good |
| stopper | hold | context-dependent — flag if ambiguous |
| Continuer traitement | Continue treatment | |
| Aucune modification | No dose modification | |
| Envisager | Consider | |
| Surveillance rapprochée | Close monitoring | |
| Surveiller | Monitor | |
| Vésicant | Vesicant | |
| voie centrale recommandée | central venous access recommended | |
| Pas d'épargne G-CSF | G-CSF not routinely indicated | ⚠ VERIFY INTENT — see §10 |
| Cardiotoxicité dose-dépendante irréversible | Dose-dependent irreversible cardiotoxicity | |
| Photosensibilité | Photosensitivity | |
| urines rouge-orangé (normal) | red-orange urine discoloration (expected) | |
| Neutropénie profonde | Severe neutropenia | |
| dose-limitante | dose-limiting | |
| Anémie fréquente | Anemia is common | |
| Thrombopénie | Thrombocytopenia | |
| nadir J8 | nadir at D8 | |
| Transaminases/bilirubine | Transaminases/bilirubin | |
| hépatotoxicité — peut être sévère | hepatotoxicity — may be severe | |
| Neuropathie périphérique | Peripheral neuropathy | |
| Pneumopathie | Pneumonitis | NOT "pneumopathy" |
| Colite | Colitis |
| Hépatite | Hepatitis |
| Thyroïdite | Thyroiditis |
| Insuffisance surrénale | Adrenal insufficiency |
| Diabète auto-immun | Autoimmune diabetes |
| Symptômes pulmonaires | Pulmonary symptoms |
| Signes d'infection | Signs of infection |
| Diarrhée (traitement symptomatique) | Diarrhea (symptomatic management) |
| Inhibiteur CYP3A4 fort | Strong CYP3A4 inhibitor |
| Données grossesse insuffisantes | Insufficient pregnancy safety data |
| Pas d'effet cardiotoxique direct | No direct cardiotoxicity |
| additivité chimio | additive myelosuppression with chemotherapy |
| pas de pénétrance BHE cliniquement significative | no clinically significant BBB penetration |
| ne franchit pas la BHE | does not cross the BBB |
| pas d'activité CNS démontrée | no demonstrated CNS activity |
| privilégier | prefer |
| indispensable | essential |

---

## 9. Status, risk and general clinical prose

| French | English |
|---|---|
| Non muté | Wild type |
| Muté | Mutated |
| Non connu / En attente | Unknown / Pending |
| si connu | if known |
| à haut risque | high-risk |
| réduit risque récidive de 30% | reduces recurrence risk by 30% |
| récidive | recurrence |
| Discuter | Consider |
| obligatoire | required |
| âge < 50 ans | age < 50 years |
| Âge moyen au diagnostic | Median age at diagnosis |
| Incidence chez l'homme | Incidence in men |
| des cas | of cases |
| Taux plus élevé / femme | Higher rate vs. women |
| portent | carry |
| Présentation plus avancée | More advanced stage at presentation |
| Dépistage systématique absent | No routine screening programme |
| Absence de dépistage mammographique systématique | No routine mammographic screening |
| Moins bien documenté en Afrique du Nord | Less well documented in North Africa |
| Guide clinique complet | Complete clinical guide |
| Particularités diagnostiques et thérapeutiques | Diagnostic and therapeutic considerations |
| Cancer du Sein Masculin | Male Breast Cancer |
| Toujours associer | Always combine with |
| SEUL = INSUFFISANT | alone is INADEQUATE |
| reste le traitement hormonal de 1ère intention | remains first-line endocrine therapy |
| Calculateurs avancés | Advanced calculators |
| Recommandations par sous-type | Recommendations by subtype |
| Entrer le résultat anatomopathologique post-chirurgical | Enter the post-surgical pathology result |
| Type de chirurgie réalisée | Type of surgery performed |
| Réponse pathologique | Pathologic response |
| Plan adjuvant adapté | Adapted adjuvant plan |
| Surveiller la tolérance | Monitor tolerance |

---

## 10. Terms requiring clinician sign-off before the agent commits

The agent MUST leave these as `[VERIFY: <french>]` and stop. Do not guess.

| French | Ambiguity |
|---|---|
| `Pas d'épargne G-CSF` | Reads as "no G-CSF-sparing effect" (palbociclib neutropenia is not the same as chemo neutropenia — G-CSF not required) OR "do not use G-CSF". Clinically these differ. **Confirm intent before writing.** |
| `Non muté` | "Wild type" vs literal "Not mutated" — chosen: **Wild type**. Reconfirm this matches your UI intent for an untested patient. |
| `Bilan d'extension` (in ACR 6 row) | "Staging workup" vs "Metastatic workup" — context-dependent. |
| `MC` | Expands to *métastases cérébrales* in brain-metastasis.tsx, but verify it is never *maladie cardiaque* elsewhere. |
| `Suspect fort >50%` | BI-RADS 4C official ACR wording differs slightly from a literal translation — using ACR lexicon wording. |

---

## 11. Style rules

- Sentence case for card body text; Title Case for screen titles and section headers.
- Use the serial (Oxford) comma.
- Spell out an abbreviation on first use within a screen, then abbreviate.
- Do not soften clinical imperatives. `obligatoire` → `required`, not `recommended`.
- Do not add hedging the French does not contain.
- Preserve all `·` separators, `→` arrows, `±`, `≥`, `≤`, `×` exactly.
- **`≠` renders as the word "unlike"** in a clinical sentence
  (`Cardiotoxicité réversible (≠ anthracyclines)` → `Reversible cardiotoxicity, unlike anthracyclines`).
  Keep the `≠` glyph only in a genuinely mathematical or side-by-side comparative
  expression (e.g. a table cell `A ≠ B`), never in prose.
- Preserve emoji/icon props, colour props, and all non-text JSX attributes untouched.
