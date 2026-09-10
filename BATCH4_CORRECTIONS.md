# Batch 4 — clinician corrections (apply to FR and EN both)

## Source-content fixes — FR value changes too, not just translation

- #5  pembro.indication: "pCR+24 %" is wrong (KEYNOTE-522: 64.8% vs 51.2%).
      FR: "pCR +13,6 points" / EN: "pCR +13.6 points"
- #11 pembro.cautions.grade2: prednisone 0.5-1 mg/kg/day (not 1-2)
- #12 pembro.cautions.grade3: "Grade 3: withhold; permanent discontinuation for
      grade 4, or grade 3 in myocarditis / neurologic / ocular toxicity"
- #25 tamox.cautions.hotFlashes: remove Veralipride (withdrawn EU 2007, never US).
      EN: "Hot flashes - treat if disabling (venlafaxine, citalopram; avoid
      fluoxetine and paroxetine - CYP2D6)". Mirror in FR.
- #30 letro.indication: remove "(TEAM)" - TEAM was adjuvant exemestane, not
      neoadjuvant letrozole. Drop the citation.
- #72 fulv.cautions.coagulopathy: NOT a contraindication.
      EN: "Use with caution in bleeding diatheses, thrombocytopenia, or on
      anticoagulants (IM route)". Mirror in FR.
- #75 leupro.brandName: "Lupron Depot" only - drop Eligard (no 3.75/11.25 mg form)
- #76 leupro.dose: route is IM, not SC, for both strengths
- #82 leupro.cautions.flare: REWRITE - current text contraindicates OFS in active
      hormone-sensitive MBC, which is standard of care.
      EN: "Initial flare (E2 rise in week 1) - transient; add an antiandrogen or
      delay AI start if symptomatic". Mirror in FR.
- #110 alpel.cautions.hyperglycemia: prophylaxis logic inverted.
      EN: "SEVERE HYPERGLYCEMIA is common - consider prophylactic Metformin in
      prediabetes/insulin resistance; Metformin is first-line if hyperglycemia
      develops". Mirror in FR.
- #120 + #124 sacitu G-CSF: align to the batch-1 resolution -
      "G-CSF not routinely indicated, but monitor for grade 3-4"
- #133 zol.monitoring.creatinine: threshold is CrCl < 35 mL/min, not GFR < 30

## Structural

- #108 alpel.monitoring.creatinine: split into two subkeys -
      `creatinine` = "Creatinine" ; `skinRash` = "Skin rash (SJS/TEN - assess any
      new rash)". Same split in FR.
- #91 evero.monitoring.mucositis: TRIM the trailing space in the FR value.
      Do not preserve it.

## Glossary overrides (apply to these rows AND amend the glossary)

- NSAI: never render bare. Expand to "non-steroidal aromatase inhibitor"
  (or "non-steroidal AI"). Affects #54, #58, #90. Reason: one character from
  NSAID, and NSAIDs are co-prescribed in this population.
- ≠ : render as "unlike" in prose. Affects #59, #148. This is the 3rd override
  of §11 - the rule is wrong, not the rows.

## [VERIFY] resolutions

- #51 Aromasin (US brand) - confirmed
- #74 Leuprolide (USAN / NCCN register) - confirmed
- #75 Lupron Depot - see #75 above

## Deferred to a separate sweep (do NOT touch in this batch)

- #146 denos.monitoring.calcium still contains "++"
