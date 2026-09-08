import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type Option<T extends string> = { value: T; label: string };

function RadioGroup<T extends string>({
  label,
  sublabel,
  options,
  value,
  onChange,
  colors,
  accent,
}: {
  label: string;
  sublabel?: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accent?: string;
}) {
  const a = accent ?? colors.primary;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[rg.label, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      {sublabel && (
        <Text style={[rg.sublabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {sublabel}
        </Text>
      )}
      <View style={rg.row}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <TouchableOpacity
              key={o.value}
              style={[
                rg.btn,
                { borderColor: sel ? a : colors.border, backgroundColor: sel ? a + '18' : colors.card },
              ]}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              activeOpacity={0.75}
            >
              <Text style={[rg.btnText, { color: sel ? a : colors.mutedForeground, fontFamily: sel ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const rg = StyleSheet.create({
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 4, textTransform: 'uppercase' },
  sublabel: { fontSize: 11, marginBottom: 8, lineHeight: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  btnText: { fontSize: 13 },
});

const ACCENT = '#06B6D4';

type Her2 = 'negative' | 'positive';
type TripleNeg = 'yes' | 'no';
type Setting = 'neoadjuvant' | 'adjuvant_only';
type Stage = 'eligible' | 'small_node_neg' | 'ineligible';
type Ecog = 'zero_one' | 'two_plus';
type AutoImmune = 'none' | 'controlled' | 'active';
type PcrStatus = 'pcr' | 'non_pcr' | 'unknown';

interface Result {
  eligible: boolean;
  partial?: boolean;
  title: string;
  subtitle: string;
  color: string;
  sections: { heading: string; items: string[] }[];
  evidence: string;
  warning?: string;
}

function compute(
  her2: Her2 | null,
  tn: TripleNeg | null,
  setting: Setting | null,
  stage: Stage | null,
  ecog: Ecog | null,
  autoimmune: AutoImmune | null,
  pcr: PcrStatus | null,
): Result | null {
  if (!her2 || !tn) return null;

  if (her2 === 'positive' || tn === 'no') {
    return {
      eligible: false,
      title: 'Non éligible — sous-type non triple négatif',
      subtitle: 'KEYNOTE-522 est spécifique au cancer du sein triple négatif (RE− RP− HER2−)',
      color: '#6B7280',
      sections: [
        {
          heading: 'Alternatives selon le sous-type',
          items: [
            'HER2+ → Trastuzumab ± pertuzumab (néoadjuvant + adjuvant)',
            'HER2+ non-pCR → T-DM1 adjuvant (KATHERINE)',
            'Luminal → Hormonothérapie ± CDK4/6 inhibiteur',
            'RH+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA)',
          ],
        },
      ],
      evidence: 'KEYNOTE-522 (Schmid, NEJM 2022) — triple négatif uniquement',
    };
  }

  if (!setting) return null;

  if (setting === 'adjuvant_only') {
    return {
      eligible: false,
      title: 'Non indiqué en adjuvant seul',
      subtitle: 'KEYNOTE-522 a étudié le pembrolizumab en néoadjuvant ET adjuvant — le bénéfice de l\'adjuvant seul n\'est pas établi',
      color: '#F59E0B',
      sections: [
        {
          heading: 'Contexte KEYNOTE-522',
          items: [
            'Le pembrolizumab est initié avec la chimiothérapie néoadjuvante',
            '8 cycles néoadjuvants (4 pembro+taxane/carboplatine puis 4 pembro+AC/EC)',
            'Adjuvant : 9 cycles de pembrolizumab (total 1 an environ)',
            'Pas de données pour initier le pembrolizumab uniquement en adjuvant',
          ],
        },
        {
          heading: 'Alternative pour TN adjuvant pur (sans néoadjuvant)',
          items: [
            'Capécitabine si haut risque résiduel (CREATE-X)',
            'gBRCA+ → Olaparib adjuvant (OlympiA)',
            'Essai clinique pour pembrolizumab adjuvant seul à privilégier',
          ],
        },
      ],
      evidence: 'KEYNOTE-522 (Schmid, NEJM 2022) — schéma néoadjuvant + adjuvant',
    };
  }

  if (!stage) return null;

  if (stage === 'small_node_neg') {
    return {
      eligible: false,
      title: 'Hors critères KEYNOTE-522',
      subtitle: 'KEYNOTE-522 n\'a inclus que cT1c N+ ou cT2+ N0 ou cT2+ N+ — tumeur < cT1c N0 exclue',
      color: '#6B7280',
      sections: [
        {
          heading: 'Stades non couverts par KEYNOTE-522',
          items: [
            'cT1a N0, cT1b N0 : risque faible — chimiothérapie souvent non indiquée',
            'TNBC cT1c N0 : données limitées — discuter pembrolizumab en RCP selon le profil',
            'Certains centres utilisent le pembrolizumab hors-AMM pour cT1c N0 haut risque',
          ],
        },
      ],
      evidence: 'KEYNOTE-522 — critères d\'inclusion : cT1c N1+ ou cT2+ N0/N1+',
    };
  }

  if (stage === 'ineligible') {
    return {
      eligible: false,
      title: 'Non éligible — stade non adapté',
      subtitle: 'Stade métastatique d\'emblée ou micro-invasif — KEYNOTE-522 ne s\'applique pas',
      color: '#EF4444',
      sections: [
        {
          heading: 'TNBC métastatique',
          items: [
            'Pembrolizumab 200 mg Q3W + chimiothérapie (KEYNOTE-355) si PD-L1 CPS ≥ 10',
            'Sacituzumab govitecan (ASCENT) — 2ème ligne et au-delà',
            'gBRCA+ → Olaparib ou talazoparib (EMBRACA/OlympiAD)',
          ],
        },
      ],
      evidence: 'KEYNOTE-355 (Cortes, Lancet 2022) — métastatique TN PD-L1+',
    };
  }

  if (!ecog || !autoimmune) return null;

  if (ecog === 'two_plus') {
    return {
      eligible: false,
      title: 'Non éligible — PS ECOG ≥ 2',
      subtitle: 'KEYNOTE-522 a requis ECOG PS 0–1. PS ≥ 2 contre-indique la chimiothérapie intensive associée.',
      color: '#EF4444',
      sections: [
        {
          heading: 'Prise en charge',
          items: [
            'Optimiser le statut général (nutrition, anémie, douleur)',
            'Réévaluer l\'éligibilité après amélioration du PS',
            'Si PS ne s\'améliore pas : chimiothérapie adaptée (moins intensive) sans pembrolizumab',
          ],
        },
      ],
      evidence: 'KEYNOTE-522 — critères d\'inclusion : ECOG PS 0–1',
    };
  }

  if (autoimmune === 'active') {
    return {
      eligible: false,
      title: 'Contre-indication relative — Maladie auto-immune active',
      subtitle: 'Maladie auto-immune active sous immunosuppresseurs ≥ 10 mg prednisone/j — risque d\'exacerbation sévère sous anti-PD-1',
      color: '#EF4444',
      sections: [
        {
          heading: 'Évaluation et alternatives',
          items: [
            'Avis immunologue / rhumatologique avant décision',
            'Si maladie contrôlée ≤ 10 mg prednisone/j : pembrolizumab peut être envisagé avec surveillance renforcée',
            'Contre-indications absolues : transplantation d\'organe, pneumopathie interstitielle active',
            'En cas de contre-indication : chimiothérapie néoadjuvante seule + capécitabine adjuvante si non-pCR',
          ],
        },
      ],
      evidence: 'KEYNOTE-522 — exclusion des maladies auto-immunes actives',
      warning: 'Contre-indication — avis multidisciplinaire obligatoire',
    };
  }

  if (!pcr) return null;

  const pcrNote = pcr === 'pcr'
    ? 'pCR atteinte (64,8 % avec pembrolizumab vs 51,2 % sans) — poursuivre 9 cycles adjuvants'
    : pcr === 'non_pcr'
    ? 'Non-pCR — continuer pembrolizumab adjuvant × 9 cycles (bénéfice EFS maintenu dans les 2 bras de réponse)'
    : 'Réponse pathologique non encore évaluée (en cours de traitement néoadjuvant)';

  return {
    eligible: true,
    title: 'Éligible — Pembrolizumab (KEYNOTE-522)',
    subtitle: 'Triple Négatif stade II–III · Néoadjuvant + Adjuvant pembrolizumab',
    color: ACCENT,
    sections: [
      {
        heading: 'Schéma Néoadjuvant — 8 cycles',
        items: [
          'Cycles 1–4 : Pembrolizumab 200 mg J1 Q3W',
          '  + Paclitaxel 80 mg/m² IV hebdomadaire (3 sem/4) + Carboplatine AUC 5 Q3W',
          '  (Alternative carboplatine : AUC 1,5 hebdomadaire)',
          'Cycles 5–8 : Pembrolizumab 200 mg J1 Q3W',
          '  + Doxorubicine 60 mg/m² IV (ou Épirubicine 90 mg/m²) + Cyclophosphamide 600 mg/m² Q3W',
          'Puis : Chirurgie — mastectomie ou tumorectomie selon réponse',
        ],
      },
      {
        heading: 'Schéma Adjuvant — 9 cycles',
        items: [
          'Pembrolizumab 200 mg IV Q3W × 9 cycles (après chirurgie)',
          `Note : ${pcrNote}`,
          'Total pembrolizumab : ≈ 17 cycles (néoadjuvant + adjuvant) = 1 an',
          'gBRCA+ non-pCR : Olaparib adjuvant peut être envisagé séquentiellement après pembrolizumab',
        ],
      },
      {
        heading: 'Efficacité KEYNOTE-522',
        items: [
          'Taux de pCR : 64,8 % pembrolizumab vs 51,2 % placebo (Δ +13,6 %)',
          'EFS HR 0,63 (95 % IC 0,48–0,82, p < 0,001) — bénéfice significatif',
          'Survie globale à 5 ans : HR 0,66 (p = 0,003) — bénéfice OS confirmé',
          'Bénéfice EFS homogène quel que soit le statut PD-L1',
        ],
      },
      {
        heading: 'Surveillance des toxicités immuno-médiées',
        items: [
          'Pneumopathie interstitielle : TDM thorax si dyspnée / toux → arrêt si grade ≥ 2',
          'Endocrinopathies : TSH, glycémie à jeun avant chaque cycle',
          'Hépatite : ASAT/ALAT avant chaque cycle → arrêt si grade ≥ 3',
          'Colite : diarrhée > grade 1 → bilan + coloscopie si persistante',
          'Rash : dermatologie si ≥ grade 2',
          'Tout irAE grade ≥ 3 : arrêt définitif + corticothérapie 1–2 mg/kg/j méthylprednisolone',
        ],
      },
      {
        heading: 'Points pratiques',
        items: [
          'PD-L1 (CPS) : non requis pour l\'éligibilité adjuvante (contrairement au cadre métastatique)',
          'Corticoïdes systémiques > 10 mg/j prednisone : à éviter — risque d\'atténuer l\'efficacité',
          'Vaccins vivants atténués : contre-indiqués sous pembrolizumab',
          'Grossesse : contraception efficace obligatoire pendant et 4 mois après traitement',
        ],
      },
    ],
    evidence: 'KEYNOTE-522 — Schmid et al., NEJM 2020 · mise à jour OS 2024 · AMM EMA 2021',
  };
}

export default function PembrolizumabCalculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [her2, setHer2] = useState<Her2 | null>(null);
  const [tn, setTn] = useState<TripleNeg | null>(null);
  const [setting, setSetting] = useState<Setting | null>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [ecog, setEcog] = useState<Ecog | null>(null);
  const [autoimmune, setAutoimmune] = useState<AutoImmune | null>(null);
  const [pcr, setPcr] = useState<PcrStatus | null>(null);

  const result = compute(her2, tn, setting, stage, ecog, autoimmune, pcr);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showTn = her2 === 'negative';
  const showSetting = showTn && tn === 'yes';
  const showStage = showSetting && setting === 'neoadjuvant';
  const showEcog = showStage && stage === 'eligible';
  const showAutoimmune = showEcog && ecog === 'zero_one';
  const showPcr = showAutoimmune && (autoimmune === 'none' || autoimmune === 'controlled');

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.pembrolizumab'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: Platform.OS === 'web' ? topPad + 16 : 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="shield-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Pembrolizumab Adjuvant — KEYNOTE-522
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Triple Négatif stade II–III · Schmid et al., NEJM 2022 · pCR 64,8 % · EFS HR 0,63
            </Text>
          </View>
        </View>

        <View style={[s.statsRow]}>
          {[
            { label: 'pCR', value: '64,8 %', sub: 'vs 51,2 %', color: ACCENT },
            { label: 'EFS HR', value: '0,63', sub: 'p < 0,001', color: '#22C55E' },
            { label: 'OS HR', value: '0,66', sub: '5 ans', color: '#8B5CF6' },
          ].map((stat, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[s.statValue, { color: stat.color, fontFamily: 'Inter-Bold' }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.tdm1Criteria')}
          </Text>

          <RadioGroup
            label={t('toolScreens.olapHER2')}
            options={[
              { value: 'negative' as Her2, label: 'HER2− (IHC 1+/2+ FISH−, ou IHC 0)' },
              { value: 'positive' as Her2, label: 'HER2+' },
            ]}
            value={her2}
            onChange={setHer2}
            colors={colors}
            accent={ACCENT}
          />

          {showTn && (
            <RadioGroup
              label={t('toolScreens.pembroRH')}
              sublabel="Triple négatif = RE− ET RP− (seuil ≤ 1 % recommandé)"
              options={[
                { value: 'yes' as TripleNeg, label: 'RE− / RP− (Triple Négatif)' },
                { value: 'no' as TripleNeg, label: 'RE+ ou RP+ (non TN)' },
              ]}
              value={tn}
              onChange={setTn}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showSetting && (
            <RadioGroup
              label={t('toolScreens.pembroClinCtx')}
              options={[
                { value: 'neoadjuvant' as Setting, label: 'Traitement néoadjuvant prévu ou en cours' },
                { value: 'adjuvant_only' as Setting, label: 'Adjuvant pur (chirurgie première)' },
              ]}
              value={setting}
              onChange={setSetting}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showStage && (
            <RadioGroup
              label="Stade clinique (TNM)"
              sublabel="KEYNOTE-522 : cT1c N1+ ou cT2+ N0 ou cT2+ N+"
              options={[
                { value: 'eligible' as Stage, label: 'cT1c N+ ou cT2–4 (tout N)' },
                { value: 'small_node_neg' as Stage, label: 'cT1a/b N0 ou cT1c N0' },
                { value: 'ineligible' as Stage, label: 'Métastatique (stade IV)' },
              ]}
              value={stage}
              onChange={setStage}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showEcog && (
            <RadioGroup
              label="Performance status ECOG"
              options={[
                { value: 'zero_one' as Ecog, label: 'ECOG 0–1' },
                { value: 'two_plus' as Ecog, label: 'ECOG ≥ 2' },
              ]}
              value={ecog}
              onChange={setEcog}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showAutoimmune && (
            <RadioGroup
              label="Maladie auto-immune connue"
              sublabel="Lupus, PR, MICI, thyroïdite, myasthénie, etc."
              options={[
                { value: 'none' as AutoImmune, label: 'Aucune' },
                { value: 'controlled' as AutoImmune, label: 'Contrôlée ≤ 10 mg prednisone/j' },
                { value: 'active' as AutoImmune, label: 'Active ou immunosuppr. > 10 mg/j' },
              ]}
              value={autoimmune}
              onChange={setAutoimmune}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPcr && (
            <RadioGroup
              label={t('toolScreens.pembroPathResponse')}
              sublabel="Si chirurgie déjà réalisée"
              options={[
                { value: 'unknown' as PcrStatus, label: 'Pré-opératoire / inconnue' },
                { value: 'pcr' as PcrStatus, label: 'pCR obtenue' },
                { value: 'non_pcr' as PcrStatus, label: 'Non-pCR (maladie résiduelle)' },
              ]}
              value={pcr}
              onChange={setPcr}
              colors={colors}
              accent={ACCENT}
            />
          )}
        </View>

        {result && (
          <View style={[s.resultCard, { backgroundColor: result.color + '10', borderColor: result.color + '40' }]}>
            <View style={[s.resultHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.resultIconWrap, { backgroundColor: result.color }]}>
                <Ionicons
                  name={result.eligible ? 'checkmark-circle-outline' : 'close-circle-outline'}
                  size={18}
                  color="#FFFFFF"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.resultSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>

            {result.warning && (
              <View style={[s.warningBanner, { backgroundColor: '#EF444415', borderColor: '#EF444435' }]}>
                <Ionicons name="warning-outline" size={14} color="#EF4444" style={{ marginRight: 8 }} />
                <Text style={[s.warningText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
                  {result.warning}
                </Text>
              </View>
            )}

            {result.sections.map((sec, si) => (
              <View key={si} style={s.sectionBlock}>
                <Text style={[s.sectionHeading, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                  {sec.heading}
                </Text>
                {sec.items.map((item, ii) => (
                  <View key={ii} style={s.itemRow}>
                    {!item.startsWith('  ') && (
                      <View style={[s.bullet, { backgroundColor: result.color }]} />
                    )}
                    <Text style={[
                      s.itemText,
                      { color: colors.text, fontFamily: 'Inter-Regular' },
                      item.startsWith('  ') && { color: colors.mutedForeground, paddingLeft: 16, fontSize: 12 },
                    ]}>
                      {item.startsWith('  ') ? item.trim() : item}
                    </Text>
                  </View>
                ))}
              </View>
            ))}

            <View style={[s.evidenceRow, { borderTopColor: result.color + '25' }]}>
              <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[s.evidenceText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.evidence}
              </Text>
            </View>
          </View>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute décision doit être validée en RCP. Le pembrolizumab peut être soumis à des restrictions d'accès selon le système de santé.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.tdm1BackBtn')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  heroCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  statsRow: { flexDirection: 'row', marginBottom: 14 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'center', marginRight: 8 },
  statValue: { fontSize: 18 },
  statLabel: { fontSize: 11, marginTop: 2 },
  statSub: { fontSize: 10, marginTop: 1 },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  resultCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  resultHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  resultIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  resultTitle: { fontSize: 15 },
  resultSubtitle: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  warningBanner: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginTop: 12, padding: 10, borderRadius: 10, borderWidth: 1 },
  warningText: { fontSize: 12, flex: 1, lineHeight: 17 },
  sectionBlock: { paddingHorizontal: 16, paddingTop: 14 },
  sectionHeading: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidenceRow: { flexDirection: 'row', alignItems: 'flex-start', margin: 16, paddingTop: 12, borderTopWidth: 1 },
  evidenceText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
