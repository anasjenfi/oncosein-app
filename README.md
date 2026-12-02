# OncoSein

**A free breast cancer clinical decision-support app for oncology professionals, in French and US English.**

OncoSein is developed and published by **OncoDev**, a non-profit developer name. It is free, has no ads, and is open source under the MIT License.

<p align="center">
  <a href="https://anasjenfi.github.io/oncosein-landing/"><strong>Download OncoSein →</strong></a>
</p>

---

> [!WARNING]
> **Medical disclaimer.** OncoSein is a decision-support tool for **qualified healthcare professionals only**. It does **not** replace clinical judgment, multidisciplinary team (MDT/RCP) discussion, official guidelines, or drug labeling. Always check doses, indications and contraindications against the current product information (SmPC/label) and your institution's protocols. **It is not intended for patients or for self-diagnosis or self-treatment.** The authors accept no liability for clinical decisions made using this app.

---

## Who it's for

- Medical and radiation oncologists
- Oncology residents and fellows
- Other healthcare professionals in breast cancer care (surgeons, gynecologists, oncology pharmacists and nurses) who need fast bedside access to staging, protocols and calculators

## Main features

All screens live in [`app/`](app/). Calculation logic lives in [`utils/clinicalCalc.ts`](utils/clinicalCalc.ts), [`utils/seerSurvival.ts`](utils/seerSurvival.ts), [`constants/clinical-tools.ts`](constants/clinical-tools.ts) and [`constants/clinical.ts`](constants/clinical.ts).

### Diagnosis, staging and pathology
- **TNM stage calculator (AJCC 8th edition).** See `stage-calculator.tsx`, `staging-tnm.tsx` and `constants/staging.ts`.
- **Guided clinical assessment** with a summary result. See `assessment.tsx` and `result.tsx`.
- **Molecular subtypes.** See `sous-types.tsx`.
- **Pathology guide.** See `anatomopathologie.tsx`.
- **Imaging guide, including BI-RADS.** See `imaging-guide.tsx`.

### Prognosis
- **Nottingham Prognostic Index (NPI).** See `npi-calculator.tsx` and `computeNPI` in `utils/clinicalCalc.ts`.
- **5-year relative survival by SEER summary stage (SEER 2016–2022).** See `utils/seerSurvival.ts`.
- **PREDICT Breast v3.** `predict-breast.tsx` opens the official external tool (breast.v3.predict.cam). The model is not reimplemented in the app.
- **Prognosis overview.** See `prognosis.tsx`.

### Treatment and dosing
- **Chemotherapy dose calculator:**
  - BSA uses the Mosteller formula.
  - Creatinine clearance uses Cockcroft–Gault.
  - Carboplatin dosing uses the Calvert formula, with CrCl capped at 125 mL/min.
  - Creatinine can be entered in mg/dL, mg/L or µmol/L.
  - See `dose-calculator.tsx` and `constants/clinical-tools.ts`.
- **Protocol library:** AC, EC, TC, docetaxel, weekly paclitaxel, TCH, TCHP, FEC-D, capecitabine, T-DM1 and olaparib. See `protocoles.tsx` and `constants/clinical-tools.ts`.
- **Drug-specific calculators:**
  - Capecitabine with renal adjustment: `capecitabine-calculator.tsx`
  - Adjuvant CDK4/6 inhibitors: `cdk46-calculator.tsx`
  - Metastatic CDK4/6 inhibitors: `cdk46-metastatic-calculator.tsx`
  - HER2-positive metastatic disease: `her2-metastatic-calculator.tsx`
  - Olaparib, including the CPS+EG score: `olaparib-calculator.tsx`
  - T-DM1: `tdm1-calculator.tsx`
  - Pembrolizumab: `pembrolizumab-calculator.tsx`
- **Neoadjuvant response** (pCR / RCB class): `neoadjuvant-response.tsx`
- **Radiotherapy guide and RT dose calculator:** `radiotherapy.tsx` and `rt-dose-calculator.tsx`
- **Breast reconstruction:** `breast-reconstruction.tsx`
- **Recurrence decision support:** `recurrence-decision.tsx`

### Toxicity and safety
- **CTCAE v6 toxicity grading:** `ctcae-grading.tsx`
- **Adverse effects and toxicity management:** `adverse-effects.tsx` and `toxicity.tsx`
- **Cardiotoxicity monitoring (ESC 2022 cardio-oncology):** `cardiotoxicity.tsx`
- **Drug interactions:** `drug-interactions.tsx`
- **Drug dose reference:** `drug-doses.tsx`
- **Oncologic emergencies:** `oncology-emergency.tsx`

### Specific situations
- **Geriatric breast cancer and the G8 screening tool:** `geriatric-breast-cancer.tsx` and `g8-calculator.tsx`
- **Triple-negative hub:** `tnbc-hub.tsx`
- **BRCA pathway:** `brca-pathway.tsx`
- **Male breast cancer:** `male-breast-cancer.tsx`
- **Pregnancy-associated breast cancer:** `pregnancy-breast-cancer.tsx`
- **Brain metastases:** `brain-metastasis.tsx`
- **Bone metastases:** `bone-metastasis.tsx`
- **Follow-up and surveillance:** `followup-surveillance.tsx`
- **Clinical trials:** `trials.tsx`
- **Self-assessment quiz:** `quiz.tsx`

### App features
- **French and US English**, switchable in the app. See `constants/translations/` and `context/LanguageContext.tsx`.
- **Clinical content works without a connection.** All content and calculators are bundled in the app, and the app has no backend or API calls. An internet connection is needed only for:
  - external links (PREDICT Breast, the MD Anderson CPS+EG calculator, CTS5)
  - email contact
  - the web font in exported PDFs

  See `context/OfflineContext.tsx`.
- **Case history stored only on the device**:
  - Data is encrypted with AES-256-GCM.
  - The key is kept in the platform's secure storage.
  - See `utils/encryption.ts` and `utils/encryption-core.ts`.
- **PDF export**, including an MDT (RCP) summary: `utils/exportPDF.ts` and `export-data.tsx`
- **Global search, dark mode, adjustable font size and accessibility settings.** See `components/GlobalSearchModal.tsx`, `context/ThemeContext.tsx` and `accessibility.tsx`.

## Guideline sources and references

The sources below are the ones cited in the app's code and content. Each screen shows its own references.

| Source | Used for |
|---|---|
| **NCCN** Breast Cancer Guidelines (2024 cited) | Treatment pathways, metastatic disease, BRCA, special populations |
| **ESMO** Clinical Practice Guidelines (2019–2025 editions cited across screens) | Early and metastatic disease, follow-up, geriatrics, pregnancy, metastases |
| **ASCO** guidelines | Geriatric oncology, TNBC |
| **St. Gallen** International Consensus (2023) | Early breast cancer treatment |
| **AJCC Cancer Staging Manual, 8th edition** | TNM staging (`constants/staging.ts`) |
| **NCI CTCAE v6.0** | Toxicity grading and absolute count thresholds |
| **SEER** (2016–2022) | 5-year survival by summary stage (`utils/seerSurvival.ts`) |
| **PREDICT Breast v3** (Grootes et al., 2024) | External prognostic tool (link only) |
| **ESC 2022** Cardio-Oncology Guidelines | Cardiotoxicity monitoring |
| **ACR BI-RADS** | Imaging classification |
| Nottingham Prognostic Index | `utils/clinicalCalc.ts` |
| G8 geriatric screening tool | `app/g8-calculator.tsx` |
| CPS+EG staging system (MD Anderson) | `app/olaparib-calculator.tsx` |
| Mosteller, Cockcroft–Gault, Calvert formulas | `constants/clinical-tools.ts`, `utils/clinicalCalc.ts` |
| Drug labels (SmPC / prescribing information) | Doses, renal adjustment, toxicity and interaction rules |

Guideline content is summarized for quick reference. Always check the original publication for the current version.

## Tech stack

- [Expo](https://expo.dev) SDK 54 with [Expo Router](https://docs.expo.dev/router/introduction/) for file-based routing
- React Native 0.81 (New Architecture), React 19, TypeScript
- `expo-secure-store` and `@noble/ciphers` (AES-256-GCM) for on-device encryption
- `expo-print` and `expo-sharing` for PDF export
- `@react-native-community/netinfo` for offline detection
- pnpm for package management, and EAS (`eas.json`) for store builds

## Run locally

Prerequisites: Node.js (tested with Node 24.15.0), [pnpm](https://pnpm.io) (tested with 11.12.0), and either the Expo Go app on a phone or an Android/iOS emulator.

```bash
git clone https://github.com/anasjenfi/oncosein-app.git
cd oncosein-app
pnpm install
pnpm start
```

Then scan the QR code with Expo Go, or press `a` for Android or `i` for iOS.

### Checks

```bash
pnpm typecheck                         # TypeScript
pnpm dlx expo-doctor                   # Expo project health checks
npx tsx scripts/test-calculators.ts    # regression tests for every calculator
npx tsx scripts/check-i18n.ts          # FR/EN translation key parity
```

## Download

Get the app here: **https://anasjenfi.github.io/oncosein-landing/**

## License

[MIT](LICENSE) © 2026 Anas Jenfi (OncoDev)

## Medical disclaimer

OncoSein has not been evaluated, certified or approved by any regulatory authority. It is decision support for healthcare professionals, not a substitute for clinical judgment, and not intended for patient self-use. Content may contain errors or become out of date as guidelines change. Every treatment decision is the responsibility of the treating clinician and should follow current guidelines, drug labeling and, where appropriate, MDT discussion.

## Contact

Bug reports, corrections and suggestions: **dr.anasjenfi@gmail.com**
