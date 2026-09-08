import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#7C3AED';
const AL = '#7C3AED12';
const AB = '#7C3AED30';

const TABS = ['CYP3A4', 'CYP2D6', 'Tamox.', 'Urgences'] as const;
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

type RLevel = 'CI' | 'Éviter' | 'Précaution' | 'OK';
const RL_COLOR: Record<RLevel, string> = {
  CI: '#EF4444', Éviter: '#F97316', Précaution: '#F59E0B', OK: '#16A34A',
};

function InterTable({ rows }: {
  rows: { drug: string; molecule: string; effect: string; action: RLevel }[]
}) {
  const colors = useColors();
  return (
    <View>
      <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 2 }]}>Médicament</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 3 }]}>Effet</Text>
        <Text style={[s.th, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', flex: 1 }]}>Action</Text>
      </View>
      {rows.map((r, i) => (
        <View key={i} style={[s.tableRow, { borderBottomColor: colors.border }, i % 2 === 0 ? { backgroundColor: colors.muted + '40' } : {}]}>
          <View style={{ flex: 2 }}>
            <Text style={[s.td, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.drug}</Text>
            <Text style={[s.tdSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.molecule}</Text>
          </View>
          <Text style={[s.td, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 3, lineHeight: 16 }]}>{r.effect}</Text>
          <View style={[s.actionBadge, { backgroundColor: RL_COLOR[r.action] + '20' }]}>
            <Text style={[s.actionTxt, { color: RL_COLOR[r.action], fontFamily: 'Inter-Bold' }]}>{r.action}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export default function DrugInteractionsScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('CYP3A4');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.interactions'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="flash-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>Interactions Médicamenteuses</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              CYP3A4 · CYP2D6 · Tamoxifène · Interactions urgentes · Oncologie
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

        {/* ── CYP3A4 ─── */}
        {tab === 'CYP3A4' && (
          <>
            <Alert text="Palbociclib, ribociclib et abemaciclib sont des substrats CYP3A4. Les inhibiteurs augmentent leur exposition plasmatique (toxicité) · les inducteurs la réduisent (perte d'efficacité)." level="warn" />

            <SCard title="Inhibiteurs Puissants CYP3A4 — À ÉVITER avec CDK4/6i" icon="warning-outline" >
              <InterTable rows={[
                { drug: 'Azithromycine', molecule: 'Macrolide antibiotique', effect: 'Allongement QTc ADDITIF avec ribociclib (pharmacodynamique, pas CYP3A4) → risque torsades de pointes. Alternative : amoxicilline.', action: 'Éviter' },
                { drug: 'Clarithromycine', molecule: 'Macrolide — Inhib. CYP3A4 puissant', effect: 'Inhib. CYP3A4 puissant ET allongement QTc → double interaction avec ribociclib : accumulation + QTc', action: 'CI' },
                { drug: 'Kétoconazole / Itraconazole', molecule: 'Antifongique azolé', effect: 'Augmente AUC palbociclib × 3,7 → neutropénie sévère', action: 'CI' },
                { drug: 'Voriconazole', molecule: 'Antifongique', effect: 'Inhibiteur CYP3A4/2C19 — accumulation majeure', action: 'CI' },
                { drug: 'Ritonavir / Cobicistat', molecule: 'Antirétroviral', effect: 'Inhibiteur puissant, combinaisons HIV fréquentes', action: 'CI' },
                { drug: 'Fluconazole', molecule: 'Antifongique', effect: 'Inhibiteur modéré, surveiller — candidose vaginale fréquente', action: 'Précaution' },
                { drug: 'Vérapamil / Diltiazem', molecule: 'Cardio Ca²⁺', effect: 'Inhibiteur modéré + allongement QTc (ribociclib)', action: 'Éviter' },
                { drug: 'Pamplemousse', molecule: 'Aliment', effect: 'Inhibiteur furanocoumarines → accumulation variable', action: 'Éviter' },
              ]} />
            </SCard>

            <SCard title="Inducteurs Puissants CYP3A4 — Réduction Efficacité" icon="trending-down-outline" >
              <InterTable rows={[
                { drug: 'Rifampicine', molecule: 'Antibiotique', effect: 'Réduit AUC palbociclib de 85 % — perte totale efficacité', action: 'CI' },
                { drug: 'Phénytoïne / Carbamazépine', molecule: 'Antiépileptique', effect: 'Inducteur puissant — sous-exposition CDK4/6i', action: 'Éviter' },
                { drug: 'Phénobarbital', molecule: 'Antiépileptique', effect: 'Inducteur puissant — préférer lévétiracétam (non inducteur)', action: 'Éviter' },
                { drug: 'Millepertuis (St. John)', molecule: 'Phytothérapie', effect: 'Inducteur CYP3A4 — souvent non déclaré par le patient', action: 'CI' },
                { drug: 'Dexaméthasone (haute dose)', molecule: 'Corticoïde', effect: 'Inducteur modéré à haute dose > 2 semaines', action: 'Précaution' },
              ]} />
              <Alert text="Toujours interroger sur les antiépileptiques : préférer lévétiracétam, lacosamide ou valproate (vérifier interactions) chez les patientes avec métastases cérébrales." level="info" />
            </SCard>

            <SCard title="Abemaciclib — Particularités" icon="pulse-outline" >
              <Alert text="Abemaciclib est aussi substrat CYP3A4 mais dose ajustée recommandée si inhibiteur puissant inévitable : réduire à 100 mg × 2/j (dose adulte pleine : 150 mg × 2/j)." level="info" />
            </SCard>
          </>
        )}

        {/* ── CYP2D6 ─── */}
        {tab === 'CYP2D6' && (
          <>
            <Alert text="Le tamoxifène nécessite un métabolisme CYP2D6 pour être activé en endoxifène (métabolite actif). Les inhibiteurs CYP2D6 réduisent significativement l'efficacité du tamoxifène." level="warn" />

            <SCard title="Inhibiteurs CYP2D6 — Impact sur Tamoxifène" icon="warning-outline" >
              <InterTable rows={[
                { drug: 'Paroxétine', molecule: 'ISRS antidépresseur', effect: 'Inhibiteur puissant CYP2D6 → endoxifène -64 % → perte efficacité tamox.', action: 'CI' },
                { drug: 'Fluoxétine', molecule: 'ISRS antidépresseur', effect: 'Inhibiteur puissant · récupération endoxifène < 50 % après arrêt', action: 'CI' },
                { drug: 'Bupropion', molecule: 'Antidépresseur NDRI', effect: 'Inhibiteur modéré-puissant CYP2D6', action: 'Éviter' },
                { drug: 'Duloxétine', molecule: 'IRSNA', effect: 'Inhibiteur modéré · préférer venlafaxine (substrat, pas inhibiteur)', action: 'Précaution' },
                { drug: 'Sertraline', molecule: 'ISRS', effect: 'Inhibiteur modéré · alternativement citalopram (faible inhibiteur)', action: 'Précaution' },
                { drug: 'Venlafaxine', molecule: 'IRSNA', effect: 'Substrat CYP2D6, pas inhibiteur → ISRS de choix avec tamox.', action: 'OK' },
                { drug: 'Citalopram / Escitalopram', molecule: 'ISRS', effect: 'Faible inhibiteur CYP2D6 · surveiller QTc (allongement léger)', action: 'Précaution' },
                { drug: 'Métoclopramide', molecule: 'Antiémétique', effect: 'Inhibiteur modéré CYP2D6 · usage chronique à éviter', action: 'Précaution' },
                { drug: 'Cinacalcet', molecule: 'Calcimimétique', effect: 'Inhibiteur puissant CYP2D6', action: 'Éviter' },
                { drug: 'Tamoxifène + Codéine', molecule: 'Opioïde', effect: 'Codéine pro-drogue CYP2D6 → analgésie réduite', action: 'Précaution' },
              ]} />
            </SCard>

            <SCard title="Antidépresseurs Recommandés Sous Tamoxifène" icon="checkmark-circle-outline" >
              {[
                { drug: 'Venlafaxine 37,5–75 mg/j', note: '1er choix · non inhibiteur CYP2D6 · efficace sur bouffées de chaleur', color: '#16A34A' },
                { drug: 'Désvenlafaxine', note: 'Non inhibiteur · bonne tolérance', color: '#16A34A' },
                { drug: 'Mirtazapine', note: 'Non inhibiteur CYP2D6 · utile si insomnie et perte de poids', color: '#16A34A' },
                { drug: 'Citalopram / Escitalopram', note: 'Acceptables si nécessaire · surveiller QTc', color: '#F59E0B' },
              ].map((r, i) => (
                <View key={i} style={[s.recRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.recDot, { backgroundColor: r.color }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[s.recDrug, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.drug}</Text>
                    <Text style={[s.recNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                  </View>
                </View>
              ))}
            </SCard>
          </>
        )}

        {/* ── Tamoxifène ─── */}
        {tab === 'Tamox.' && (
          <>
            <Alert text="Le tamoxifène est métabolisé en N-desmethyltamoxifène (CYP3A4/2C9) puis en endoxifène (CYP2D6). L'endoxifène est 30–100 × plus actif. Les gènes CYP2D6 PM (poor metabolizer) réduisent l'efficacité." level="info" />

            <SCard title="Interactions Spécifiques au Tamoxifène" icon="layers" >
              <InterTable rows={[
                { drug: 'Anticoagulants AVK (warfarine)', molecule: 'Anticoagulant', effect: 'Tamoxifène inhibe CYP2C9 → augmentation INR → hémorragie', action: 'Précaution' },
                { drug: 'Létrozole / Anastrozole', molecule: 'Inhibiteur aromatase', effect: 'Association déconseillée (antagonisme potentiel — ATAC trial)', action: 'CI' },
                { drug: 'Contraceptifs oraux', molecule: 'Hormones', effect: 'Oestrogènes exogènes contre-indiqués avec tamoxifène', action: 'CI' },
                { drug: 'Rifampicine', molecule: 'Antibiotique', effect: 'Inducteur CYP3A4 → réduction tamoxifène + endoxifène', action: 'CI' },
                { drug: 'AINS (ibuprofène, kétoprofène)', molecule: 'AINS', effect: 'Risque thromboembolique additif — surveillance', action: 'Précaution' },
                { drug: 'Médicaments sérotoninergiques', molecule: 'Divers', effect: 'Syndrome sérotoninergique si association ISRS à fortes doses', action: 'Précaution' },
              ]} />
            </SCard>

            <SCard title="Inhibiteurs d'Aromatase — Interactions" icon="pulse-outline" >
              <InterTable rows={[
                { drug: 'Tamoxifène', molecule: 'Anti-oestrogène', effect: 'Association antagoniste — pas de bénéfice démontré, perte efficacité IA', action: 'CI' },
                { drug: 'Oestrogènes (THM)', molecule: 'Hormones exogènes', effect: 'Contre-indication absolue — antagonisme thérapeutique direct', action: 'CI' },
                { drug: 'Rifampicine', molecule: 'Antibiotique', effect: 'Réduit AUC létrozole 37 % — sous-exposition', action: 'Éviter' },
                { drug: 'Raloxifène', molecule: 'SERM', effect: 'Association déconseillée — pas de données, risque concurrence récepteurs', action: 'Éviter' },
              ]} />
            </SCard>
          </>
        )}

        {/* ── Urgences ─── */}
        {tab === 'Urgences' && (
          <>
            <Alert text="Ces interactions nécessitent une décision rapide et une modification immédiate du traitement. À vérifier systématiquement à l'initiation de tout nouveau médicament." level="red" />

            <SCard title="Interactions à Risque Vital — Action Immédiate" icon="warning-outline" >
              {[
                {
                  title: 'Ribociclib + Azithromycine / Clarithromycine',
                  risk: 'Torsades de pointes — QTcF > 500 ms',
                  action: 'ARRÊTER ribociclib jusqu\'à résolution. ECG. Alternative antibiotique : amoxicilline, ceftriaxone.',
                  color: '#EF4444',
                },
                {
                  title: 'Tamoxifène + Paroxétine / Fluoxétine',
                  risk: 'Endoxifène < 30 % valeur normale → perte efficacité anti-tumorale',
                  action: 'CHANGER antidépresseur : venlafaxine ou mirtazapine en 1er choix.',
                  color: '#EF4444',
                },
                {
                  title: 'CDK4/6i + Rifampicine / Phénytoïne',
                  risk: 'Sous-exposition majeure → absence d\'effet anti-tumoral',
                  action: 'CI absolue. Changer antibiotique ou antiépileptique (lévétiracétam, lacosamide).',
                  color: '#EF4444',
                },
                {
                  title: 'CDK4/6i + Kétoconazole / Itraconazole',
                  risk: 'Toxicité hématologique sévère — neutropénie grade 4',
                  action: 'CI absolue. Alternative antifongique : fluconazole avec surveillance renforcée NFS.',
                  color: '#EF4444',
                },
                {
                  title: 'T-DXd + Inhibiteurs CYP3A4 puissants',
                  risk: 'Accumulation deruxtecan libre → ILD accélérée',
                  action: 'Éviter absolument. Surveillance pulmonaire renforcée si exposition inévitable.',
                  color: '#F97316',
                },
                {
                  title: 'Tamoxifène + AVK (warfarine)',
                  risk: 'Augmentation INR significative → hémorragie',
                  action: 'Contrôle INR hebdomadaire au début + ajustement dose AVK. Préférer HBPM si anticoagulation nécessaire.',
                  color: '#F59E0B',
                },
              ].map((item, i) => (
                <View key={i} style={[s.urgCard, { borderLeftColor: item.color, borderLeftWidth: 4, backgroundColor: item.color + '08', marginBottom: 10, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.urgTitle, { color: item.color, fontFamily: 'Inter-Bold' }]}>{item.title}</Text>
                  <Text style={[s.urgRisk, { color: colors.text, fontFamily: 'Inter-Medium' }]}>Risque : {item.risk}</Text>
                  <Text style={[s.urgAction, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>Action : {item.action}</Text>
                </View>
              ))}
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Ref : Lim SH, et al. — Drugs 2019 · Sideras K, et al. J Natl Cancer Inst 2010 · Prescribing Information Palbociclib/Ribociclib/Abemaciclib FDA/EMA · Credible Meds QTdrugs.org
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
  tableRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 8, paddingVertical: 9, borderBottomWidth: 1 },
  td: { fontSize: 11 },
  tdSub: { fontSize: 10, marginTop: 1 },
  actionBadge: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8, alignSelf: 'center', minWidth: 60, alignItems: 'center' },
  actionTxt: { fontSize: 10 },
  recRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 10, borderBottomWidth: 1 },
  recDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10, flexShrink: 0 },
  recDrug: { fontSize: 12 },
  recNote: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  urgCard: {},
  urgTitle: { fontSize: 12, marginBottom: 4 },
  urgRisk: { fontSize: 11, marginBottom: 3 },
  urgAction: { fontSize: 11, lineHeight: 16 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
