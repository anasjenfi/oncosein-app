# OncoSein Google Play Release Checklist

This checklist is the handoff for the first manual Google Play Console submission.

## 1. Release identity

- [x] App name: **OncoSein – Breast Cancer Clinical Guide**
- [x] Android package ID: **com.oncosein.app** — do not change after the first Play release
- [x] Public version: **1.3.1**
- [x] Android version code: **1**
- [x] Adaptive launcher icon configured with the existing 1024×1024 artwork
- [ ] For every later upload, increase `android.versionCode` even when the public version text is unchanged
- [ ] Confirm the Play Console app name and default language before creating the first release

## 2. Build and technical checks

- [x] TypeScript typecheck passes
- [x] App configuration resolves successfully
- [x] Camera, location, microphone, contacts, media-library, and notification permissions are blocked because the app does not use them
- [x] Unused location and image-picker native packages have been removed
- [ ] Resolve every warning from `CI=1 pnpm exec expo install --check` before the final store build; the current dependency cleanup is tracked separately
- [ ] Run the production Android build using the current Replit Google Play publication guide
- [ ] Install the release build on a physical Android phone from a clean install
- [ ] Confirm first launch, relaunch, and recovery after force-closing the app
- [ ] Test at 400×720 and on at least one larger Android screen
- [ ] Confirm French and English, dark mode, large text, high contrast, and screen-reader labels
- [ ] Complete Task #32 (offline testing), Task #40 (English translation), Task #24 (dark-mode review), Task #37 (first-launch tutorial), and Task #46 (missing-asset guard)
- [ ] Confirm Task #19 (dependency vulnerabilities) and Task #31 (unused `expo-network`) are complete before generating the final bundle

## 3. Functional smoke test

- [ ] Complete and save a sample assessment without direct patient identifiers
- [ ] Reopen, edit, export, share, and delete the sample case
- [ ] Verify the app remains usable in airplane mode
- [ ] Verify PREDICT Breast, Ko-fi, email, and other external links show a useful offline message
- [ ] Verify the Contact tab shows the privacy/data disclosure in French and English
- [ ] Open `/privacy` on the published app domain and confirm the policy is publicly accessible without signing in
- [ ] Confirm the final app version badge matches the Play release

## 4. Draft Google Play declarations

Review these answers in Play Console; they describe the current app, but the publisher remains responsible for the final declaration.

- **Category:** Medical
- **Target audience:** Healthcare professionals / adults; not designed for children
- **Ads:** No
- **Account required:** No
- **Data collection by OncoSein:** No server-side collection
- **Data stored locally:** Patient references, assessment inputs, generated clinical results, and notes are encrypted with AES-256-GCM using a device-protected key; preferences, favorites, and recent tools also remain local
- **Device backup:** Android cloud backup is disabled; uninstall/reinstall does not restore saved clinical cases
- **User-initiated sharing:** Clipboard exports, PDF/system share sheet, email, Ko-fi, and external clinical links
- **Location, camera, microphone, contacts, photos/videos, notifications:** Not requested
- **Privacy-policy URL:** `https://YOUR-PUBLISHED-DOMAIN/privacy`
- **Support email:** `anas.jenfi@gmail.com`
- **Health-app declaration:** Clinical decision-support/reference app; not an electronic health record and not a replacement for clinician judgment
- **Content rating:** Declare medical/health information honestly; review any questionnaire warnings about treatment and disease content

## 5. Store listing copy

### Short description

**EN:** Offline breast cancer clinical guidance, calculators, protocols, and references.

**FR:** Guide clinique hors ligne du cancer du sein : outils, protocoles et référentiels.

### Full-description points

- Intended for healthcare professionals
- Offline-first access to breast cancer assessment and decision-support tools
- French and English interface
- Clinical calculators, staging, treatment protocols, toxicity and follow-up references
- Saved cases remain on the device; no account, advertising, analytics, or cloud sync
- Clinical disclaimer: the app supports, but never replaces, multidisciplinary medical judgment

## 6. Required listing assets

- [ ] High-resolution app icon: 512×512 PNG, no transparency
- [ ] Feature graphic: 1024×500 JPG or PNG
- [ ] At least 2 phone screenshots; recommended set:
  - Home/tools overview
  - Assessment workflow
  - Clinical result with disclaimer
  - Offline mode
  - French/English and accessibility settings
  - Privacy/data controls
- [ ] Verify no screenshot contains real or identifiable patient data
- [ ] Provide a support URL and the published privacy-policy URL

## 7. Final release gate

Do not submit until every unchecked item above that applies to the release is complete, the privacy URL is live, and the final Android App Bundle has been tested from a clean install.