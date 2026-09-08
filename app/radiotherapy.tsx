import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#EA580C';
const AL = '#EA580C12';
const AB = '#EA580C30';

const TABS = ['Indications', 'Doses', 'Post-NAC', 'Volumes'] as const;
type Tab = typeof TABS[number];

function SCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  const colors = useColors();
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[s.cardHead, { borderBottomColor: colors.border }]}>
        <Ionicons name={icon as any} size={13} color={AC} style={{ marginRight: 7 }} />
        <Text style={[s.cardTitle, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{title}</Text>
      </View>
      <View style={s.cardBody}>{children}</View>
    </View>
  );
}

function Alert({ text, level = 'warn' }: { text: string; level?: 'warn' | 'info' | 'red' }) {
  const colors = useColors();
  const c = level === 'red' ? '#EF4444' : level === 'warn' ? '#F59E0B' : AC;
  return (
    <View style={[s.alert, { backgroundColor: c + '12', borderColor: c + '30' }]}>
      <Ionicons name={level === 'red' ? 'warning-outline' : 'information-circle-outline'} size={13} color={c} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={[s.alertTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
    </View>
  );
}

function Row({ label, value, sub, warn }: { label: string; value: string; sub?: string; warn?: boolean }) {
  const colors = useColors();
  return (
    <View style={[s.row, { borderBottomColor: colors.border }]}>
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{label}</Text>
        {sub ? <Text style={[s.rowSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{sub}</Text> : null}
      </View>
      <Text style={[s.rowVal, { color: warn ? '#EF4444' : colors.text, fontFamily: 'Inter-Bold' }]}>{value}</Text>
    </View>
  );
}

function Bullet({ text, color }: { text: string; color?: string }) {
  const colors = useColors();
  return (
    <View style={s.bullet}>
      <View style={[s.dot, { backgroundColor: color ?? AC }]} />
      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
    </View>
  );
}

export default function RadiotherapyScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('Indications');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.radiotherapy'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="radio-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>Radiothérapie — Cancer du Sein</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              ESMO 2019 · NCCN 2024 · START B · FAST-Forward · RT post-mastectomie · POST-NAC
            </Text>
          </View>
        </View>

        <View style={[s.tabBar, { backgroundColor: colors.muted }]}>
          {TABS.map((t) => (
            <TouchableOpacity key={t} style={[s.tabBtn, tab === t && { backgroundColor: colors.card }]}
              onPress={() => setTab(t)} activeOpacity={0.75}>
              <Text style={[s.tabTxt, { color: tab === t ? AC : colors.mutedForeground, fontFamily: tab === t ? 'Inter-Bold' : 'Inter-Medium' }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Indications ─── */}
        {tab === 'Indications' && (
          <>
            <SCard title="Traitement Conservateur — Indications RT" icon="checkmark-circle-outline">
              <Alert text="RT du sein entier OBLIGATOIRE après chirurgie conservatrice (tumorectomie). Non optionnelle. Réduit risque de rechute locale de ~70 %." level="warn" />
              <Bullet text="Toute chirurgie conservatrice (tumorectomie, quadrantectomie) → RT sein entier" color="#16A34A" />
              <Bullet text="DCIS traité chirurgicalement → RT obligatoire si conservation" color="#16A34A" />
              <Bullet text="Marges saines (R0) : boost lit tumoral si facteurs de risque (âge < 50, grade III, TNBC)" />
              <Bullet text="Marges positives après conservation : ré-intervention préférable à RT seule" color="#F59E0B" />
            </SCard>

            <SCard title="Post-Mastectomie — PMRT : Indications Formelles" icon="layers">
              <Alert text="PMRT (Post-Mastectomy Radiation Therapy) : réduction rechute locoregionale de 50–60 %, survie +5–10 %. Décision en RCP." level="info" />
              {[
                { ind: 'T3–T4 (tumeur > 5 cm ou envahissement paroi/peau)', level: 'Grade A', color: '#16A34A' },
                { ind: '≥ 4 ganglions axillaires positifs (pN2–pN3)', level: 'Grade A', color: '#16A34A' },
                { ind: '1–3 ganglions positifs (pN1) si facteurs de risque additionnels', level: 'Grade B', color: '#F59E0B' },
                { ind: 'Marges chirurgicales envahies (R1) sans ré-exérèse possible', level: 'Grade A', color: '#16A34A' },
                { ind: 'Cancer du sein inflammatoire (T4d) après chimiothérapie', level: 'Grade A', color: '#16A34A' },
                { ind: 'Reconstruction prothétique : possible avec expander, coordination chirurgien plastique', level: 'Info', color: '#0EA5E9' },
              ].map((r, i) => (
                <View key={i} style={[s.indRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.indTxt, { color: colors.text, fontFamily: 'Inter-Regular', flex: 1 }]}>{r.ind}</Text>
                  <View style={[s.gradeBadge, { backgroundColor: r.color + '20' }]}>
                    <Text style={[s.gradeTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.level}</Text>
                  </View>
                </View>
              ))}
            </SCard>

            <SCard title="RT Ganglionnaire — Irradiation Régionale" icon="git-branch">
              <Bullet text="Sus-claviculaire + chaîne mammaire interne : si N2–N3 ou risque ganglionnaire élevé" color="#16A34A" />
              <Bullet text="Axillaire (niveau III) : si curage insuffisant ou envahissement massif" color="#F59E0B" />
              <Bullet text="Chaîne mammaire interne : controverse — EORTC 22922 : bénéfice OS marginal (+1,6 %)" />
              <Bullet text="RT sus-claviculaire systématique si ≥ 4 ganglions positifs" color="#16A34A" />
            </SCard>

            <SCard title="Contre-Indications à la RT" icon="close-circle-outline">
              <Bullet text="CI absolue : grossesse (surtout 1er trimestre), lupus érythémateux actif, sclérodermie" color="#EF4444" />
              <Bullet text="CI relative : irradiation thoracique préalable (dosimétrie additionnelle requise)" color="#F59E0B" />
              <Bullet text="Maladie connective active : prudence · dermatomyosite, connectivite mixte" color="#F59E0B" />
            </SCard>
          </>
        )}

        {/* ── Doses ─── */}
        {tab === 'Doses' && (
          <>
            <Alert text="L'hypofractionation est désormais le standard (START B, FAST-Forward). Elle est équivalente en contrôle local et toxicité, avec moins de séances." level="info" />

            <SCard title="Schémas Dose — Sein Entier" icon="layers">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Protocole</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Dose</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Séances</Text>
              </View>
              {[
                ['FAST-Forward (2020) ★ Nouveau standard', '26 Gy', '5 fx · 1 sem.'],
                ['START B ★ Standard ESMO/NCCN', '40 Gy/15 fx', '3 semaines'],
                ['Normofractionné (historique)', '50 Gy/25 fx', '5 semaines'],
                ['IMPORT LOW (partiel)', '36–40 Gy partiel', '15 fx · 3 sem.'],
              ].map(([proto, dose, fx], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
                  <Text style={[s.td, { color: colors.text, fontFamily: i < 2 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 2 }]}>{proto}</Text>
                  <Text style={[s.td, { color: i < 2 ? AC : colors.text, fontFamily: 'Inter-Bold', flex: 1 }]}>{dose}</Text>
                  <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>{fx}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Boost Lit Tumoral — Indications et Doses" icon="locate-outline">
              <Alert text="Le boost réduit le risque de rechute locale de 50 % supplémentaire. Surtout bénéfique chez les patientes jeunes (< 50 ans) et grade III." level="info" />
              <Row label="Dose boost standard" value="16 Gy / 8 fx" sub="Après normofractionné 50 Gy → total 66 Gy" />
              <Row label="Boost après hypo" value="10–16 Gy / 4–8 fx" sub="Synchrone ou séquentiel — en cours d'évaluation" />
              <Row label="Boost simultané (SIB)" value="48–50 Gy + 57–60 Gy" sub="Technique avancée IMRT — centres experts" />
              <View style={{ marginTop: 10 }}>
                <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>Indications boost (EORTC 22881)</Text>
                <Bullet text="Âge < 50 ans → fort bénéfice" color="#16A34A" />
                <Bullet text="Grade SBR III" color="#F59E0B" />
                <Bullet text="TNBC · HER2+ · Ki67 élevé" color="#F59E0B" />
                <Bullet text="Marges R0 proches (< 2 mm)" color="#EF4444" />
              </View>
            </SCard>

            <SCard title="RT Post-Mastectomie — Doses" icon="layers">
              <Row label="Paroi thoracique" value="40–50 Gy" sub="Hypofractionné possible (40 Gy/15 fx) — données émergentes" />
              <Row label="Régions ganglionnaires" value="40–50 Gy" sub="Sus-claviculaire ± chaîne mammaire interne" />
              <Row label="Boost paroi (R1)" value="+10–16 Gy" sub="Si marges microscopiquement envahies" warn />
            </SCard>

            <SCard title="Interactions RT — Systémique" icon="warning-outline">
              <Alert text="Trastuzumab : peut être maintenu pendant RT (données HERA). Capécitabine en même temps que RT : toxicité cutanée accrue — ÉVITER. Anthracyclines et RT simultanées : CI (toxicité cardiaque)." level="warn" />
              <Row label="Trastuzumab + RT" value="Compatible" sub="HERA — maintien possible" />
              <Row label="Anthracyclines + RT" value="CI" sub="Toxicité cardiaque cumulée — séquencer" warn />
              <Row label="Capécitabine + RT sein" value="Éviter" sub="Radiodermite sévère, mucite" warn />
              <Row label="CDK4/6i + RT" value="Suspendre" sub="Suspendre CDK4/6i pendant RT (radiosensibilisation)" warn />
            </SCard>
          </>
        )}

        {/* ── Post-NAC ─── */}
        {tab === 'Post-NAC' && (
          <>
            <Alert text="La décision de RT après chimiothérapie néoadjuvante (NAC) est basée sur le statut ganglionnaire INITIAL (cN) et la réponse pathologique. Pas uniquement sur le ypN (post-NAC)." level="warn" />

            <SCard title="Algorithme RT Post-NAC — Sein Conservateur" icon="git-branch">
              {[
                { scenario: 'cN0 → ypN0 (pCR axillaire)', rt: 'RT sein entier ± boost', note: 'Standard · volumes habituels conservation' },
                { scenario: 'cN+ → ypN0 (réponse ganglionnaire complète)', rt: 'RT sein + RT ganglionnaire', note: 'Irradiation régionale recommandée (ESMO Grade B) · bénéfice démontré' },
                { scenario: 'cN+ → ypN+ (ganglions résiduels)', rt: 'RT sein + RT ganglionnaire extensive', note: 'Indication formelle · PMRT si mastectomie · Grade A' },
                { scenario: 'cN0 → ypN+ (upgrade inattendu)', rt: 'RT ganglionnaire à discuter', note: 'RCP selon nombre ganglions, biologie, EFS espérée' },
              ].map((r, i) => (
                <View key={i} style={[s.scenRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.scenTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.scenario}</Text>
                  <Text style={[s.scenRT, { color: AC, fontFamily: 'Inter-Bold' }]}>{r.rt}</Text>
                  <Text style={[s.scenNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Post-Mastectomie après NAC — Indications PMRT" icon="layers">
              <Alert text="Le statut ganglionnaire INITIAL (cN au diagnostic) guide la décision de PMRT, même si pCR axillaire après NAC." level="info" />
              <Bullet text="cT3–cT4 au diagnostic → PMRT obligatoire (quelle que soit la réponse)" color="#16A34A" />
              <Bullet text="cN+ initialement → PMRT recommandée même si ypN0 pCR" color="#16A34A" />
              <Bullet text="ypN1–N3 (résidu ganglionnaire) → PMRT formellement indiquée" color="#EF4444" />
              <Bullet text="cT1–cT2 cN0 → pas de PMRT systématique (évaluer selon réponse)" color="#F59E0B" />
            </SCard>

            <SCard title="Timing RT / Chirurgie / Systémique" icon="calendar">
              <Row label="RT après chirurgie conservatrice" value="≤ 8 semaines" sub="Après cicatrisation complète" />
              <Row label="RT + chimiothérapie adjuvante" value="Séquentiel" sub="RT après chimio adj. complète (sauf capé → éviter concomitant)" />
              <Row label="RT + trastuzumab" value="Concomitant OK" sub="Maintien trastuzumab pendant RT — données solides" />
              <Row label="RT + hormonothérapie" value="Concomitant OK" sub="Tamoxifène ou IA pendant RT : aucune interaction" />
              <Row label="RT + CDK4/6i" value="Suspendre CDK4/6i" sub="Reprise après fin RT — risque radiosensibilisation" warn />
            </SCard>
          </>
        )}

        {/* ── Volumes ─── */}
        {tab === 'Volumes' && (
          <>
            <SCard title="CTV — Volumes Cibles Cliniques" icon="scan-outline">
              {[
                { vol: 'CTV Sein entier', def: 'Tissu glandulaire mammaire visible en TDM de simulation · Limites : sternum, muscle grand dentelé, 4ème EIC, sillon sous-mammaire, 5 mm sous peau' },
                { vol: 'CTV Paroi thoracique', def: 'Post-mastectomie : peau antérieure thorax + cicatrice + éventuel drain · Limites similaires au sein' },
                { vol: 'CTV Lit tumoral', def: 'Clips chirurgicaux + sérome + lit visible TDM · Marge 1,5–2 cm sur clip pour CTV boost' },
                { vol: 'CTV Sus-claviculaire', def: 'Nœuds SCL niveaux I–III axillaires + sus-claviculaires · Vaisseaux sous-claviers ± jugulaires' },
                { vol: 'CTV Mammaire interne', def: 'Vaisseaux mammaires internes · espaces intercostaux 1–3 · côté concerné seulement' },
                { vol: 'CTV Axillaire (rare)', def: 'Nœuds axillaires résiduels si curage incomplet · Niveaux I–II ± III si N2–N3' },
              ].map((r, i) => (
                <View key={i} style={[s.volRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.volTitle, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{r.vol}</Text>
                  <Text style={[s.volDef, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.def}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Organes à Risque (OAR) — Contraintes Dosimètriques" icon="shield">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>OAR</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Contrainte (normofractionné)</Text>
              </View>
              {[
                ['Cœur (CBS gauche)', 'Dmean < 4–8 Gy · V20 < 10 % · V5 < 30 %'],
                ['Poumon ipsilatéral', 'V20 < 20 % · V10 < 35 %'],
                ['Sein controlatéral', 'Dmean < 3 Gy · éviter dose directe'],
                ['Moelle épinière', 'Dmax < 45 Gy'],
                ['Plexus brachial', 'Dmax < 60 Gy (ALARA)'],
                ['Thyroïde', 'Dmean < 25 Gy si RT sus-claviculaire'],
              ].map(([oar, constraint], i) => (
                <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
                  <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 1 }]}>{oar}</Text>
                  <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 2 }]}>{constraint}</Text>
                </View>
              ))}
              <Alert text="CBS gauche : RT avec Deep Inspiration Breath Hold (DIBH) recommandée pour réduire la dose cardiaque. Disponibilité limitée au Maroc — mentionner en RCP." level="warn" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Ref : Murray Brunt A, et al. FAST-Forward LANCET 2020 · Haviland J, et al. START B Lancet Oncol 2013 · Kunkler IH, et al. Lancet 2023 · NCCN Breast v3.2024 · ESMO Early Breast Guidelines 2019
              </Text>
            </View>
          </>
        )}

        <TouchableOpacity style={[s.backBtn, { borderColor: AB, backgroundColor: AL }]} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back-outline" size={15} color={AC} style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: AC, fontFamily: 'Inter-SemiBold' }]}>Retour</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 14 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 10, marginTop: 2, lineHeight: 15 },
  tabBar: { flexDirection: 'row', borderRadius: 12, padding: 4, marginBottom: 16 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 9 },
  tabTxt: { fontSize: 12 },
  card: { borderRadius: 14, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  cardHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  cardTitle: { fontSize: 12, letterSpacing: 0.3 },
  cardBody: { padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  rowLabel: { fontSize: 12 },
  rowSub: { fontSize: 10, marginTop: 2 },
  rowVal: { fontSize: 13, marginLeft: 10 },
  alert: { flexDirection: 'row', padding: 11, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 9, flexShrink: 0 },
  bulletTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  tableHead: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 7, borderRadius: 6, marginBottom: 4 },
  th: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 9, borderBottomWidth: 1 },
  td: { fontSize: 11, lineHeight: 16 },
  indRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  indTxt: { fontSize: 11, lineHeight: 16 },
  gradeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginLeft: 8 },
  gradeTxt: { fontSize: 10 },
  scenRow: { paddingVertical: 11, borderBottomWidth: 1 },
  scenTitle: { fontSize: 12, marginBottom: 3 },
  scenRT: { fontSize: 13, marginBottom: 2 },
  scenNote: { fontSize: 11, lineHeight: 16 },
  subhead: { fontSize: 12, marginBottom: 8, marginTop: 4 },
  volRow: { paddingVertical: 10, borderBottomWidth: 1 },
  volTitle: { fontSize: 12, marginBottom: 4 },
  volDef: { fontSize: 11, lineHeight: 17 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
