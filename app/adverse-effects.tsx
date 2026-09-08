import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#B45309';
const AL = '#B4530912';
const AB = '#B4530930';

const TABS = ['CDK4/6i', 'HT', 'Anti-HER2', 'Immuno'] as const;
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

type GradeColor = '1' | '2' | '3' | '4';
const GC: Record<GradeColor, string> = { '1': '#16A34A', '2': '#F59E0B', '3': '#F97316', '4': '#EF4444' };

function ToxTable({ rows }: {
  rows: { tox: string; freq: string; grade: GradeColor; management: string }[]
}) {
  const colors = useColors();
  return (
    <View>
      <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Toxicité</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Fréq.</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Grade</Text>
      </View>
      {rows.map((r, i) => (
        <View key={i}>
          <View style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
            <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 2 }]}>{r.tox}</Text>
            <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>{r.freq}</Text>
            <View style={[s.gradePill, { backgroundColor: GC[r.grade] + '20', flex: 1 }]}>
              <Text style={[s.gradeTxt, { color: GC[r.grade], fontFamily: 'Inter-Bold' }]}>Gr {r.grade}</Text>
            </View>
          </View>
          <View style={[s.mgmtRow, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
            <Ionicons name="arrow-forward-outline" size={10} color={AC} style={{ marginRight: 6, marginTop: 2 }} />
            <Text style={[s.mgmtTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.management}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export default function AdverseEffectsScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('CDK4/6i');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.adverse'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="shield-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>Effets Indésirables — Gestion Ciblée</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              NCI-CTCAE v6 · CDK4/6i · Hormonothérapie · Anti-HER2 · Immunothérapie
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

        {tab === 'CDK4/6i' && (
          <>
            <SCard title="Palbociclib (Ibrance) — Toxicités" icon="pulse-outline" >
              <ToxTable rows={[
                { tox: 'Neutropénie', freq: '~80 %', grade: '3', management: 'NFS J1 C1, J14–15 C1-C2, puis J1 chaque cycle. Grade 3 : pause 7j → reprendre dose identique. Grade 4 : réduire d\'1 palier (125→100→75 mg)' },
                { tox: 'Fatigue', freq: '~40 %', grade: '2', management: 'Activité physique adaptée. Grade 3 : TSH, NFS, glycémie. Réduire si impact vie quotidienne' },
                { tox: 'Nausées / Vomissements', freq: '~25 %', grade: '1', management: 'Prendre avec nourriture. Antiémétique si nécessaire. Rarement dose-limitant' },
                { tox: 'Alopécie', freq: '~18 %', grade: '1', management: 'Soins capillaires. Pas de réduction de dose. Réversible à l\'arrêt' },
                { tox: 'Infection', freq: '~5 %', grade: '3', management: 'Neutropénie fébrile grade 3–4 : hospitalisation + G-CSF + antibiotiques empiriques' },
              ]} />
            </SCard>

            <SCard title="Ribociclib (Kisqali) — Toxicités Spécifiques" icon="pulse-outline" >
              <Alert text="Ribociclib : risque QTc supérieur aux autres CDK4/6i. Surveillance ECG obligatoire (J15 C1, C2, puis si symptômes). NE PAS INITIER si QTcF > 450 ms au baseline (SmPC/FDA). Seuils d'interruption en cours de traitement : 481–500 ms = réduire ; > 500 ms = arrêt définitif." level="warn" />
              <ToxTable rows={[
                { tox: 'Allongement QTc', freq: '~5 % Gr ≥3', grade: '3', management: 'ECG J15 C1 · Arrêt si QTcF > 500 ms ou Δ > 60 ms. Éviter médicaments allongeant QT' },
                { tox: 'Neutropénie', freq: '~75 %', grade: '3', management: 'Identique palbociclib. Dose 600→400→200 mg si réduction nécessaire' },
                { tox: 'Élévation transaminases', freq: '~10 %', grade: '2', management: 'Bilan hépatique J1 C1, q2 semaines C1-C2, puis q2 cycles. Arrêt si Gr 3 persistant > 2 semaines' },
                { tox: 'Éruption cutanée', freq: '~20 %', grade: '2', management: 'Dermocorticoïdes topiques grade 1–2. Antihistaminiques. Grade 3 : pause + corticoïdes oraux' },
              ]} />
            </SCard>

            <SCard title="Abemaciclib (Verzenios) — Toxicités Spécifiques" icon="pulse-outline" >
              <Alert text="Abemaciclib : diarrhée grade 3 chez 10–20 % des patientes. Prophylaxie lopéramide recommandée dès J1. Principal effet limitant l'adhérence." level="warn" />
              <ToxTable rows={[
                { tox: 'Diarrhée', freq: '~90 % Gr 1-2, ~10–20 % Gr 3', grade: '3', management: 'Lopéramide 4 mg dès 1ère selle molle → 2 mg après chaque selle non formée (max 16 mg/j). Grade 3 : pause traitement + hydratation IV si nécessaire' },
                { tox: 'Neutropénie', freq: '~40 %', grade: '2', management: 'Moins sévère qu\'avec palbociclib/ribociclib. NFS régulière. Réduction paliers : 150→100→50 mg × 2' },
                { tox: 'Thromboembolie veineuse', freq: '~3 %', grade: '3', management: 'Sensibiliser la patiente. En cas de TVP/EP : anticoagulation + maintien abemaciclib si bénéfice > risque' },
                { tox: 'Pneumopathie interstitielle', freq: '~3 %', grade: '2', management: 'Toute dyspnée : TDM thoracique. Arrêt si ILD grade 2+ confirmée · Corticoïdes si modérée' },
                { tox: 'Élévation créatinine', freq: '~98 %', grade: '1', management: 'Faux positif : abemaciclib inhibe sécrétion tubulaire créatinine. Vérifier clairance réelle (cystatine C). Pas de modification dose nécessaire si DFG stable' },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'HT' && (
          <>
            <SCard title="Tamoxifène — Effets Indésirables Spécifiques" icon="thermometer-outline" >
              <ToxTable rows={[
                { tox: 'Bouffées de chaleur', freq: '~50 %', grade: '2', management: 'Venlafaxine 37,5–75 mg/j (1er choix). Éviter paroxétine/fluoxétine (inhib. CYP2D6). Acupuncture.' },
                { tox: 'Cancer endomètre', freq: 'x2–3 risque', grade: '3', management: 'Écho pelvienne si saignements post-méno. Pas de dépistage systématique si asymptomatique.' },
                { tox: 'Thromboembolie (TVP/EP)', freq: '~0,5 %/an', grade: '4', management: 'ATCD TVP = évaluer switch vers IA. Mobilisation, bas de contention pendant voyages.' },
                { tox: 'Troubles de la libido', freq: '~30 %', grade: '2', management: 'Lubrifiant vaginal. Hyaluronate vaginal topique. Ospémifène (attention : SERM).' },
                { tox: 'Troubles visuels (rare)', freq: '< 1 %', grade: '2', management: 'Bilan ophtalmologique si symptômes (rétinopathie tamoxifène rare > 5 ans).' },
              ]} />
            </SCard>

            <SCard title="Inhibiteurs d'Aromatase — Effets Indésirables" icon="thermometer-outline" >
              <ToxTable rows={[
                { tox: 'Arthralgies / Myalgies', freq: '~47 %', grade: '2', management: 'Activité physique +++ . Acupuncture (SWOG S0927). Switch autre IA ou tamoxifène si invalidant. AINS ponctuels.' },
                { tox: 'Ostéoporose / Fractures', freq: 'T-score annuel', grade: '2', management: 'DXA basale + /2 ans. Si T < −2,5 : ZA 4 mg/6 mois ou alendronate hebdo. Ca + VitD systématique.' },
                { tox: 'Sécheresse vaginale', freq: '~40 %', grade: '2', management: 'Lubrifiants non hormonaux. Laser Er:YAG vaginal. Ospémifène si symptômes sévères.' },
                { tox: 'Bouffées de chaleur', freq: '~35 %', grade: '1', management: 'Venlafaxine. Désvenlafaxine. Moins sévères que tamoxifène en général.' },
                { tox: 'Dyslipidémie', freq: '~20 % anastrozole', grade: '1', management: 'Bilan lipidique annuel. Statine si indiqué. Létrozole légèrement moins lipidotoxique.' },
              ]} />
            </SCard>

            <SCard title="OFS — Suppression Ovarienne (GnRH agoniste)" icon="flash-outline" >
              <Alert text="Goséréline / leuproréline : ménopause chimique complète. Effets indésirables plus sévères que tamoxifène seul chez la femme jeune." level="warn" />
              <ToxTable rows={[
                { tox: 'Bouffées de chaleur sévères', freq: '~70 %', grade: '3', management: 'Venlafaxine 75 mg (1er choix). Gabapentine 300–900 mg/j nocturne. Acupuncture.' },
                { tox: 'Ostéoporose accélérée', freq: '~20 %', grade: '2', management: 'DXA au démarrage puis /1–2 ans. Supplémentation Ca + VitD. ZA si T < −2.' },
                { tox: 'Dépression / Humeur', freq: '~25 %', grade: '2', management: 'Évaluation PHQ-9 régulière. Soutien psychologique. Venlafaxine (double bénéfice).' },
                { tox: 'Douleur injection site', freq: '~30 %', grade: '1', management: 'Alternance sites. Application glace locale. EMLA préalable si besoin.' },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'Anti-HER2' && (
          <>
            <SCard title="Trastuzumab — Toxicités Principales" icon="flash-outline" >
              <ToxTable rows={[
                { tox: 'Cardiotoxicité (LVEF)', freq: '~4–7 %', grade: '3', management: 'LVEF q3 mois. Arrêt si < 50 % ou chute ≥ 10 pts < 55 %. Réversible à l\'arrêt dans ~70 %. IEC + BB si nécessaire.' },
                { tox: 'Réaction perfusion', freq: '~40 % C1', grade: '2', management: 'Surtout 1ère perfusion. Ralentir débit. Paracétamol + antihistaminique prophylactique. SC si IV non toléré.' },
                { tox: 'Fatigue', freq: '~25 %', grade: '1', management: 'Activité physique adaptée. Traiter anémie concomitante.' },
              ]} />
            </SCard>

            <SCard title="T-DXd (Trastuzumab Déruxtécan) — ILD : Urgence" icon="warning-outline" >
              <Alert text="ILD/pneumopathie interstitielle : toxicité dose-limitante du T-DXd. Peut être fatale. Surveillance pulmonaire à chaque cycle obligatoire." level="red" />
              <ToxTable rows={[
                { tox: 'ILD (Pneumopathie interstitielle)', freq: '~15 % tout grade · 1–2 % fatal', grade: '4', management: 'Gr1 : pause + corticoïdes 0,5–1 mg/kg/j × 4 semaines min. Gr 2+ : arrêt définitif + corticoïdes 1 mg/kg/j. Gr3–4 : hospitalisation, méthylprednisolone IV.' },
                { tox: 'Nausées', freq: '~75 %', grade: '2', management: 'Ondansétron prophylactique. Dexaméthasone + métoclopramide. Adapter selon profil patient.' },
                { tox: 'Alopécie', freq: '~25 %', grade: '2', management: 'Casque réfrigérant (scalp cooling) à proposer. Réversible à l\'arrêt.' },
                { tox: 'Fatigue', freq: '~45 %', grade: '2', management: 'NFS + bilan thyroïde si sévère. Activité physique adaptée.' },
                { tox: 'Thrombopénie', freq: '~20 %', grade: '2', management: 'NFS avant chaque cycle. Grade 3 : pause. Grade 4 : arrêt ou réduction dose.' },
              ]} />
            </SCard>

            <SCard title="Tucatinib + Trastuzumab + Capécitabine" icon="locate-outline" >
              <ToxTable rows={[
                { tox: 'Diarrhée', freq: '~81 %', grade: '3', management: 'Lopéramide préventif + curatif. Hydratation. Grade 3 persistant > 24h : hospitalisation. Attention déshydratation + HER2CLIMB.' },
                { tox: 'Syndrome mains-pieds (capé)', freq: '~63 %', grade: '3', management: 'Crème urée 10–20 % prophylactique. Éviter pression mécanique. Gr3 : pause capécitabine 1–2 semaines. Réduction 25 % à reprise.' },
                { tox: 'Élévation bilirubine', freq: '~15 %', grade: '2', management: 'Tucatinib inhibe OATP1B1/1B3. Faux positif biliaire. Pas de dose-modification si hyperbilirubinémie isolée sans autre signe hépatique.' },
                { tox: 'Nausées', freq: '~58 %', grade: '1', management: 'Antiémétiques. Prendre capécitabine avec repas. Fractionner les prises.' },
              ]} />
            </SCard>
          </>
        )}

        {tab === 'Immuno' && (
          <>
            <Alert text="Les effets indésirables immuno-médiés (irAE) peuvent survenir à tout moment — pendant le traitement et jusqu'à 12 mois après l'arrêt. Toujours y penser." level="warn" />

            <SCard title="Pembrolizumab — irAE Fréquents" icon="shield" >
              <ToxTable rows={[
                { tox: 'Hypothyroïdie', freq: '~13 %', grade: '2', management: 'TSH + T4L à chaque cycle. Grade 2 : lévothyroxine. Pas d\'arrêt pembrolizumab nécessaire.' },
                { tox: 'Éruption / Prurit cutané', freq: '~20 %', grade: '2', management: 'Dermocorticoïdes topiques. Antihistaminiques. Grade 3 : corticoïdes oraux 1 mg/kg/j + suspension pembro.' },
                { tox: 'Colite (diarrhée)', freq: '~5 %', grade: '3', management: 'Coloscopie si grade 2+. Grade 2 : corticoïdes 1 mg/kg. Grade 3–4 : méthylprednisolone IV + infliximab si réfractaire.' },
                { tox: 'Pneumopathie immuno-médiée', freq: '~5 %', grade: '3', management: 'TDM thoracique si dyspnée. Arrêt pembro + méthylprednisolone 1–2 mg/kg. Bronchoscopie si diagnostic incertain.' },
                { tox: 'Hépatite auto-immune', freq: '~3 %', grade: '2', management: 'Bilan hépatique à chaque cycle. Gr 3 : arrêt définitif + corticoïdes. Gr 4 : MMF si corticorésistant.' },
                { tox: 'Insuffisance surrénale', freq: '~1 %', grade: '3', management: 'Dosage cortisol basal + ACTH si fatigue intense, hypotension, hyponatrémie. Hydrocortisone substitutive à vie.' },
              ]} />
            </SCard>

            <SCard title="Algorithme irAE — Gradation et Action" icon="git-branch" >
              {[
                { grade: 'Grade 1', action: 'Continuer pembrolizumab. Surveillance rapprochée. Traitement symptomatique.', color: '#16A34A' },
                { grade: 'Grade 2', action: 'Suspendre pembrolizumab. Prednisone 1 mg/kg/j. Reprendre si amélioration ≤ Grade 1 et corticoïdes ≤ 10 mg/j prednisone.', color: '#F59E0B' },
                { grade: 'Grade 3', action: 'Arrêt pembrolizumab (temporaire ou définitif selon organe). Méthylprednisolone IV 1–2 mg/kg/j. Avis spécialiste organe concerné.', color: '#F97316' },
                { grade: 'Grade 4', action: 'ARRÊT DÉFINITIF. Méthylprednisolone IV haute dose. Immunosuppresseurs additionnels (infliximab, MMF, cyclophosphamide). Hospitalisation.', color: '#EF4444' },
              ].map((r, i) => (
                <View key={i} style={[s.gradeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 8, borderRadius: 10, padding: 11 }]}>
                  <Text style={[s.gradeLabel, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.grade}</Text>
                  <Text style={[s.gradeAction, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.action}</Text>
                </View>
              ))}
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Ref : NCI-CTCAE v6.0 (MedDRA 28.0, juillet 2025) · prescribing info Kisqali/Ibrance/Verzenios · ESMO iO Toxicity Guidelines 2017 · Haanen JBAG, et al. Ann Oncol 2022
              </Text>
            </View>
          </>
        )}

        <TouchableOpacity style={[s.backBtn, { borderColor: AB, backgroundColor: AL }]} onPress={() => router.back()} activeOpacity={0.8}>
          <Ionicons name="arrow-back-outline" size={15} color={AC} style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: AC, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.back')}</Text>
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
  alert: { flexDirection: 'row', padding: 11, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  tableHead: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 7, borderRadius: 6, marginBottom: 4 },
  th: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 8, borderBottomWidth: 0 },
  td: { fontSize: 11 },
  gradePill: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8, alignItems: 'center' },
  gradeTxt: { fontSize: 10 },
  mgmtRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 7, borderBottomWidth: 1 },
  mgmtTxt: { flex: 1, fontSize: 10, lineHeight: 15, fontStyle: 'italic' },
  gradeBlock: {},
  gradeLabel: { fontSize: 12, marginBottom: 3 },
  gradeAction: { fontSize: 11, lineHeight: 17 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
