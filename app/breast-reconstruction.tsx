import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

const AC = '#BE185D';
const AL = '#BE185D12';
const AB = '#BE185D30';

const TABS = ['Timing', 'Techniques', 'Oncoplastie', 'CI'] as const;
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

function Alert({ text, level = 'info' }: { text: string; level?: 'warn' | 'info' | 'red' }) {
  const colors = useColors();
  const c = level === 'red' ? '#EF4444' : level === 'warn' ? '#F59E0B' : AC;
  return (
    <View style={[s.alert, { backgroundColor: c + '12', borderColor: c + '30' }]}>
      <Ionicons name={level === 'red' ? 'warning-outline' : 'information-circle-outline'} size={13} color={c} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={[s.alertTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{text}</Text>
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

export default function BreastReconstructionScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('Timing');
  const bp = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{
        title: t('nav.reconstruction'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: AC,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
        headerShadowVisible: false,
      }} />

      <ScrollView contentContainerStyle={[s.scroll, { paddingBottom: bp }]} showsVerticalScrollIndicator={false}>

        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="heart-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: 'Inter-Bold' }]}>Reconstruction Mammaire</Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              ESMO 2019 · ASBrS 2022 · Timing · Implant vs lambeau · Oncoplastie · Contraindications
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

        {tab === 'Timing' && (
          <>
            <Alert text="La reconstruction mammaire doit être discutée AVANT la mastectomie, idéalement en RCP pré-opératoire. Elle ne retarde pas la prise en charge oncologique si bien planifiée." level="info" />

            <SCard title="Reconstruction Immédiate vs Différée" icon="calendar">
              {[
                {
                  type: 'Reconstruction Immédiate (RI)',
                  color: '#16A34A',
                  avantages: ['Meilleur résultat esthétique (enveloppe cutanée préservée)', 'Une seule anesthésie générale', 'Meilleur vécu psychologique — pas d\'absence de sein', 'Skin-sparing mastectomy + RI : gold standard si possible'],
                  inconvenients: ['Nécessite planification chirurgicale conjointe', 'Complications peuvent retarder traitement adjuvant', 'RT post-mastectomie dégrade le résultat (surtout implant)'],
                },
                {
                  type: 'Reconstruction Différée (RD)',
                  color: '#F59E0B',
                  avantages: ['Permet RT sans compromettre la reconstruction', 'Décision après traitement complet', 'Tissu de meilleure qualité si RT terminée > 12 mois'],
                  inconvenients: ['Deux temps opératoires', 'Rétraction cutanée, cicatrices — résultat esthétique moins bon', 'Période sans sein (impact psychologique)'],
                },
              ].map((r, i) => (
                <View key={i} style={[s.typeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 12, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.typeTitle, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.type}</Text>
                  <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>Avantages :</Text>
                  {r.avantages.map((a, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: r.color }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{a}</Text>
                    </View>
                  ))}
                  <Text style={[s.subhead, { color: colors.text, fontFamily: 'Inter-SemiBold', marginTop: 6 }]}>Points d'attention :</Text>
                  {r.inconvenients.map((inc, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: '#F59E0B' }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{inc}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </SCard>

            <SCard title="Timing selon le Traitement Adjuvant" icon="time-outline">
              <Row label="Chimio adjuvante" value="Démarrer ≤ 6 sem" sub="Délai max post-chirurgie reconstr. → chimio adjuvante" />
              <Row label="RT adjuvante prévisible" value="Différer implant" sub="Préférer expander temporaire ou lambeau si PMRT prévue" warn />
              <Row label="Hormonothérapie" value="Compatible RI" sub="Pas de délai supplémentaire requis" />
              <Row label="Trastuzumab adjuvant" value="Compatible RI" sub="Pas d'impact sur reconstruction" />
              <Alert text="Si PMRT inévitable : reconstruction par lambeau autologue (DIEP/TRAM) préférable à l'implant. Le lambeau résiste mieux aux effets de la RT." level="warn" />
            </SCard>
          </>
        )}

        {tab === 'Techniques' && (
          <>
            <SCard title="Reconstruction Prothétique (Implant)" icon="layers">
              <Alert text="Technique la plus utilisée en 1ère intention. Chirurgie moins lourde que lambeau autologue. Résultats compromis par la radiothérapie." level="info" />
              <Bullet text="Expander / prothèse définitive : 1 ou 2 temps. Expansion progressive du tissu cutané" color="#16A34A" />
              <Bullet text="Prothèse directe (direct-to-implant) : si peau de qualité suffisante, conservation cutanée adéquate" color="#16A34A" />
              <Bullet text="Matrice dermique acellulaire (ADM) : améliore couverture inférieure, réduit contracture capsulaire" />
              <Bullet text="Reconstruction bilatérale synchrone : possibilité avec mastectomie prophylactique BRCA+" color="#8B5CF6" />
              <Alert text="RT sur prothèse : risque contracture capsulaire grade III–IV × 4. Résultat esthétique dégradé chez 40–60 % des patientes irradiées. Discuter DIEP si PMRT certaine." level="warn" />
            </SCard>

            <SCard title="Reconstruction Autologue — Lambeaux" icon="git-branch">
              {[
                {
                  name: 'Lambeau DIEP (Deep Inferior Epigastric Perforator)',
                  detail: 'Lambeau libre · Tissu abdominal · Microchirurgie obligatoire · Gold standard des reconstructions autologues · Résiste mieux à la RT',
                  indications: 'Si RT prévue/reçue · Sein ptôsé · Patiente avec abdomen disponible',
                  color: '#16A34A',
                },
                {
                  name: 'Lambeau TRAM (Transverse Rectus Abdominis Myocutaneous)',
                  detail: 'Pédicule (TRAM pédicule) ou libre (TRAM libre) · Prélève le muscle droit de l\'abdomen partiellement',
                  indications: 'Alternative DIEP · Moins de microchirurgie (pédicule) · Risque herniation abdominale',
                  color: '#F59E0B',
                },
                {
                  name: 'Lambeau Grand Dorsal (LD)',
                  detail: 'Lambeau pédiculé · Tissu dorsal · Souvent associé à une prothèse pour volume suffisant',
                  indications: 'Sein de petit volume · Contre-indication abdomen · Reconstruction partielle post-QT',
                  color: '#0EA5E9',
                },
                {
                  name: 'Lambeau PAP (Profunda Artery Perforator)',
                  detail: 'Lambeau libre · Face postérieure cuisse · Cicatrice moins visible que DIEP · Microchirurgie',
                  indications: 'Patientes minces / insuffisance volume abdominal',
                  color: '#8B5CF6',
                },
              ].map((r, i) => (
                <View key={i} style={[s.techBlock, { borderBottomColor: colors.border }]}>
                  <Text style={[s.techName, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.name}</Text>
                  <Text style={[s.techDetail, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.detail}</Text>
                  <Text style={[s.techInd, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Indications : {r.indications}</Text>
                </View>
              ))}
            </SCard>
          </>
        )}

        {tab === 'Oncoplastie' && (
          <>
            <Alert text="L'oncoplastie permet une chirurgie conservatrice élargie tout en maintenant un résultat esthétique satisfaisant. Elle est classée selon l'étendue du défect à combler." level="info" />

            <SCard title="Classification Oncoplastie — Grades" icon="layers">
              {[
                {
                  grade: 'Grade I — Reconstruction de Défect Minime',
                  color: '#16A34A',
                  desc: 'Exérèse < 20 % volume glandulaire. Glissement glandulaire simple. Plastie cutanée locale. Techniques : glanduloplastie, glissement glandulaire.',
                  ind: 'T1–T2 petits, marges étroites. Sein de volume modéré.',
                },
                {
                  grade: 'Grade II — Redistribution Glandulaire Majeure',
                  color: '#F59E0B',
                  desc: 'Exérèse 20–50 % volume. Rotation ou translation glandulaire importante. Pédicules dermoglandulaires.',
                  ind: 'T2 volumineux, localisation centrale ou jonction quadrants. Sym. controlatérale souvent nécessaire.',
                },
                {
                  grade: 'Grade III — Plastie de Réduction / Mastopexy',
                  color: '#F97316',
                  desc: 'Remodelage majeur du sein. Technique de réduction mammaire thérapeutique (Round Block, inverted-T). Cicatrice péri-aréolaire ± verticale.',
                  ind: 'Sein ptôsé volumineux. Tumeur centrale. Tumeur quadrant inférieur. Permet exérèse large avec beau résultat.',
                },
                {
                  grade: 'Grade IV — Mammectomie avec Skin-Sparing',
                  color: '#EF4444',
                  desc: 'Mastectomie avec préservation enveloppe cutanée. Couplée avec reconstruction immédiate (prothèse ou lambeau).',
                  ind: 'Tumeur multi-focale, BRCA+, CCIS étendu, T3–T4 après NAC. Décision RCP.',
                },
              ].map((r, i) => (
                <View key={i} style={[s.gradeBlock, { borderLeftColor: r.color, borderLeftWidth: 3, backgroundColor: r.color + '08', marginBottom: 10, borderRadius: 10, padding: 12 }]}>
                  <Text style={[s.gradeTitle, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.grade}</Text>
                  <Text style={[s.gradeDesc, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{r.desc}</Text>
                  <Text style={[s.gradeInd, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>Indications : {r.ind}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Symétrisations Controlatérales" icon="options-outline">
              <Alert text="La symétrie est un droit. La symétrisation du sein controlatéral (réduction, mastopexie, augmentation) est remboursée et recommandée si asymétrie post-reconstruction significative." level="info" />
              <Bullet text="Réduction controlatérale : si sein volumineux ptôsé (oncoplastie Gr II–III)" color={AC} />
              <Bullet text="Mastopexie controlatérale : correction ptôse pour symétriser" />
              <Bullet text="Augmentation controlatérale (implant) : si sein controlatéral trop petit vs reconstruction" />
              <Bullet text="Timing : immédiat (1 temps) ou différé après résultats définitifs de la reconstruction" color="#F59E0B" />
            </SCard>
          </>
        )}

        {tab === 'CI' && (
          <>
            <SCard title="Contre-Indications à la Reconstruction Immédiate" icon="close-circle-outline">
              {[
                { ci: 'Cancer du sein inflammatoire (T4d)', level: 'CI absolue', color: '#EF4444', note: 'Mastectomie de propreté possible mais reconstruction différée minimum 2 ans' },
                { ci: 'Marges de résection positives prévisibles', level: 'CI relative', color: '#F97316', note: 'Risque de ré-intervention — discuter en RCP' },
                { ci: 'Comorbidités cardio-vasculaires sévères', level: 'CI relative', color: '#F59E0B', note: 'Chirurgie lourde — évaluation cardiologique préopératoire obligatoire' },
                { ci: 'Diabète déséquilibré (HbA1c > 8 %)', level: 'CI relative', color: '#F59E0B', note: 'Risque de nécrose cutanée et infection. Contrôle glycémique avant chirurgie.' },
                { ci: 'Tabagisme actif', level: 'CI relative', color: '#F97316', note: 'Sevrage ≥ 4–6 semaines obligatoire. Risque nécrose cutanée, échec prothèse × 3.' },
                { ci: 'Obésité sévère (IMC > 35)', level: 'CI relative', color: '#F59E0B', note: 'Risque complication chirurgicale élevé. Discuter cas par cas en RCP.' },
                { ci: 'PMRT certaine (implant seul)', level: 'CI relative', color: '#F97316', note: 'Préférer expander ou lambeau autologue (DIEP) si RT post-mastectomie prévue.' },
              ].map((r, i) => (
                <View key={i} style={[s.ciRow, { borderBottomColor: colors.border }]}>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 3 }}>
                      <View style={[s.ciBadge, { backgroundColor: r.color + '18' }]}>
                        <Text style={[s.ciBadgeTxt, { color: r.color, fontFamily: 'Inter-Bold' }]}>{r.level}</Text>
                      </View>
                    </View>
                    <Text style={[s.ciTxt, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{r.ci}</Text>
                    <Text style={[s.ciNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.note}</Text>
                  </View>
                </View>
              ))}
            </SCard>

            <SCard title="Facteurs Péjoratifs — À Optimiser Avant Chirurgie" icon="checkbox-outline">
              <Row label="Sevrage tabac" value="≥ 4–6 semaines" sub="Réduit nécrose, infection, échec implant" />
              <Row label="HbA1c cible" value="< 7,5 %" sub="DT2 : contrôle strict avant chirurgie" />
              <Row label="Poids idéal" value="IMC < 30" sub="Perte 5–10 % si obèse améliore résultat" />
              <Row label="Albumine préopératoire" value="> 35 g/L" sub="Évaluation nutritionnelle — nutrition préopératoire si dénutrie" />
              <Row label="Arrêt anticoagulants" value="Selon protocole" sub="Relais HBPM selon risque thromboembolique individuel" />
              <Alert text="La reconstruction mammaire ne doit jamais retarder la prise en charge oncologique urgente. En cas de doute : RCP multi-disciplinaire avant décision." level="warn" />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                Ref : ASBrS 2022 Consensus · Institut Curie Recommendations · ANSM 2019 · Kronowitz SJ, Ann Surg Oncol 2017 · NCCN Breast Surgery v2.2024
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
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
  rowLabel: { fontSize: 12 },
  rowSub: { fontSize: 10, marginTop: 2 },
  rowVal: { fontSize: 13, marginLeft: 10 },
  alert: { flexDirection: 'row', padding: 11, borderRadius: 10, borderWidth: 1, marginBottom: 10, alignItems: 'flex-start' },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 9, flexShrink: 0 },
  bulletTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  typeBlock: {},
  typeTitle: { fontSize: 13, marginBottom: 6 },
  subhead: { fontSize: 11, marginBottom: 5 },
  techBlock: { paddingVertical: 11, borderBottomWidth: 1 },
  techName: { fontSize: 12, marginBottom: 3 },
  techDetail: { fontSize: 11, lineHeight: 17, marginBottom: 3 },
  techInd: { fontSize: 10 },
  gradeBlock: {},
  gradeTitle: { fontSize: 12, marginBottom: 4 },
  gradeDesc: { fontSize: 11, lineHeight: 17, marginBottom: 3 },
  gradeInd: { fontSize: 10 },
  ciRow: { paddingVertical: 11, borderBottomWidth: 1 },
  ciBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 5 },
  ciBadgeTxt: { fontSize: 10 },
  ciTxt: { fontSize: 12, marginBottom: 2 },
  ciNote: { fontSize: 11, lineHeight: 16 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backTxt: { fontSize: 15 },
});
