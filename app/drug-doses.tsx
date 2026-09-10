import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type DrugClass = 'chimio' | 'anti-her2' | 'cdk46' | 'parp' | 'immuno' | 'ht' | 'cible';

type DrugEntry = {
  id: string;
  name: string;
  brandName: string;
  class: DrugClass;
  route: 'IV' | 'PO' | 'SC' | 'IM';
  dose: string;
  schedule: string;
  indication: string;
  monitoring: string[];
  cautions: string[];
};

const CLASS_COLORS: Record<DrugClass, string> = {
  chimio: '#1A7B6E',
  'anti-her2': '#0EA5E9',
  cdk46: '#8B5CF6',
  parp: '#D946EF',
  immuno: '#DC2626',
  ht: '#D64E7B',
  cible: '#F59E0B',
};

const buildDrugs = (t: (key: string) => string): DrugEntry[] => [
  // ── CHIMIOTHÉRAPIE ──────────────────────────────────────────────────────────
  {
    id: 'doxo',
    name: t('drugDoses.doxo.name'),
    brandName: t('drugDoses.doxo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.doxo.dose'),
    schedule: t('drugDoses.doxo.schedule'),
    indication: t('drugDoses.doxo.indication'),
    monitoring: [
      t('drugDoses.doxo.monitoring.lvef'),
      t('drugDoses.doxo.monitoring.cumDose'),
      t('drugDoses.doxo.monitoring.cbc'),
      t('drugDoses.doxo.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.doxo.cautions.cardiotox'),
      t('drugDoses.doxo.cautions.vesicant'),
      t('drugDoses.doxo.cautions.ciLvef'),
      t('drugDoses.doxo.cautions.photo'),
    ],
  },
  {
    id: 'epi',
    name: t('drugDoses.epi.name'),
    brandName: t('drugDoses.epi.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.epi.dose'),
    schedule: t('drugDoses.epi.schedule'),
    indication: t('drugDoses.epi.indication'),
    monitoring: [
      t('drugDoses.epi.monitoring.lvef'),
      t('drugDoses.epi.monitoring.cumDose'),
      t('drugDoses.epi.monitoring.cbcLft'),
      t('drugDoses.epi.monitoring.cardiac'),
    ],
    cautions: [
      t('drugDoses.epi.cautions.cardiotox'),
      t('drugDoses.epi.cautions.vesicant'),
      t('drugDoses.epi.cautions.ciHepatic'),
      t('drugDoses.epi.cautions.mucositis'),
    ],
  },
  {
    id: 'cyclo',
    name: t('drugDoses.cyclo.name'),
    brandName: t('drugDoses.cyclo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.cyclo.dose'),
    schedule: t('drugDoses.cyclo.schedule'),
    indication: t('drugDoses.cyclo.indication'),
    monitoring: [
      t('drugDoses.cyclo.monitoring.cbc'),
      t('drugDoses.cyclo.monitoring.nadir'),
      t('drugDoses.cyclo.monitoring.renal'),
      t('drugDoses.cyclo.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.cyclo.cautions.cystitis'),
      t('drugDoses.cyclo.cautions.leukemia'),
      t('drugDoses.cyclo.cautions.amenorrhea'),
      t('drugDoses.cyclo.cautions.nausea'),
    ],
  },
  {
    id: 'ptx-heb',
    name: t('drugDoses.ptxHeb.name'),
    brandName: t('drugDoses.ptxHeb.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.ptxHeb.dose'),
    schedule: t('drugDoses.ptxHeb.schedule'),
    indication: t('drugDoses.ptxHeb.indication'),
    monitoring: [
      t('drugDoses.ptxHeb.monitoring.neuropathy'),
      t('drugDoses.ptxHeb.monitoring.cbc'),
      t('drugDoses.ptxHeb.monitoring.hypersensitivity'),
    ],
    cautions: [
      t('drugDoses.ptxHeb.cautions.premed'),
      t('drugDoses.ptxHeb.cautions.neuropathy'),
      t('drugDoses.ptxHeb.cautions.alopecia'),
      t('drugDoses.ptxHeb.cautions.arthralgia'),
    ],
  },
  {
    id: 'ptx-q3',
    name: t('drugDoses.ptxQ3.name'),
    brandName: t('drugDoses.ptxQ3.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.ptxQ3.dose'),
    schedule: t('drugDoses.ptxQ3.schedule'),
    indication: t('drugDoses.ptxQ3.indication'),
    monitoring: [
      t('drugDoses.ptxQ3.monitoring.neuropathy'),
      t('drugDoses.ptxQ3.monitoring.cbc'),
      t('drugDoses.ptxQ3.monitoring.hypersensitivity'),
    ],
    cautions: [
      t('drugDoses.ptxQ3.cautions.premed'),
      t('drugDoses.ptxQ3.cautions.neuropathy'),
      t('drugDoses.ptxQ3.cautions.alopecia'),
      t('drugDoses.ptxQ3.cautions.myelosuppression'),
    ],
  },
  {
    id: 'doce',
    name: t('drugDoses.doce.name'),
    brandName: t('drugDoses.doce.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.doce.dose'),
    schedule: t('drugDoses.doce.schedule'),
    indication: t('drugDoses.doce.indication'),
    monitoring: [
      t('drugDoses.doce.monitoring.cbc'),
      t('drugDoses.doce.monitoring.lvef'),
      t('drugDoses.doce.monitoring.lfts'),
      t('drugDoses.doce.monitoring.fluidRetention'),
    ],
    cautions: [
      t('drugDoses.doce.cautions.premed'),
      t('drugDoses.doce.cautions.fluidRetention'),
      t('drugDoses.doce.cautions.neuropathy'),
      t('drugDoses.doce.cautions.nailChanges'),
    ],
  },
  {
    id: 'cape',
    name: t('drugDoses.cape.name'),
    brandName: t('drugDoses.cape.brandName'),
    class: 'chimio',
    route: 'PO',
    dose: t('drugDoses.cape.dose'),
    schedule: t('drugDoses.cape.schedule'),
    indication: t('drugDoses.cape.indication'),
    monitoring: [
      t('drugDoses.cape.monitoring.handFoot'),
      t('drugDoses.cape.monitoring.crCl'),
      t('drugDoses.cape.monitoring.lfts'),
      t('drugDoses.cape.monitoring.inr'),
    ],
    cautions: [
      t('drugDoses.cape.cautions.handFoot'),
      t('drugDoses.cape.cautions.ciGfr'),
      t('drugDoses.cape.cautions.warfarin'),
      t('drugDoses.cape.cautions.withFood'),
    ],
  },
  {
    id: 'gemci',
    name: t('drugDoses.gemci.name'),
    brandName: t('drugDoses.gemci.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.gemci.dose'),
    schedule: t('drugDoses.gemci.schedule'),
    indication: t('drugDoses.gemci.indication'),
    monitoring: [
      t('drugDoses.gemci.monitoring.cbc'),
      t('drugDoses.gemci.monitoring.hepRenal'),
      t('drugDoses.gemci.monitoring.ild'),
    ],
    cautions: [
      t('drugDoses.gemci.cautions.thrombocytopenia'),
      t('drugDoses.gemci.cautions.ild'),
      t('drugDoses.gemci.cautions.flush'),
      t('drugDoses.gemci.cautions.fluLike'),
    ],
  },
  {
    id: 'vino',
    name: t('drugDoses.vino.name'),
    brandName: t('drugDoses.vino.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.vino.dose'),
    schedule: t('drugDoses.vino.schedule'),
    indication: t('drugDoses.vino.indication'),
    monitoring: [
      t('drugDoses.vino.monitoring.cbc'),
      t('drugDoses.vino.monitoring.constipation'),
      t('drugDoses.vino.monitoring.neurotoxicity'),
    ],
    cautions: [
      t('drugDoses.vino.cautions.vesicant'),
      t('drugDoses.vino.cautions.constipation'),
      t('drugDoses.vino.cautions.poForm'),
      t('drugDoses.vino.cautions.neutropenia'),
    ],
  },
  {
    id: 'erib',
    name: t('drugDoses.erib.name'),
    brandName: t('drugDoses.erib.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.erib.dose'),
    schedule: t('drugDoses.erib.schedule'),
    indication: t('drugDoses.erib.indication'),
    monitoring: [
      t('drugDoses.erib.monitoring.cbc'),
      t('drugDoses.erib.monitoring.ecg'),
      t('drugDoses.erib.monitoring.neuropathy'),
      t('drugDoses.erib.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.erib.cautions.qt'),
      t('drugDoses.erib.cautions.neuropathy'),
      t('drugDoses.erib.cautions.neutropenia'),
      t('drugDoses.erib.cautions.doseAdjust'),
    ],
  },
  {
    id: 'carbo',
    name: t('drugDoses.carbo.name'),
    brandName: t('drugDoses.carbo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.carbo.dose'),
    schedule: t('drugDoses.carbo.schedule'),
    indication: t('drugDoses.carbo.indication'),
    monitoring: [
      t('drugDoses.carbo.monitoring.gfr'),
      t('drugDoses.carbo.monitoring.thrombocytopenia'),
      t('drugDoses.carbo.monitoring.audiogram'),
      t('drugDoses.carbo.monitoring.cbc'),
    ],
    cautions: [
      t('drugDoses.carbo.cautions.auc'),
      t('drugDoses.carbo.cautions.thrombocytopenia'),
      t('drugDoses.carbo.cautions.allergy'),
      t('drugDoses.carbo.cautions.ototoxicity'),
    ],
  },
  // ── ANTI-HER2 ───────────────────────────────────────────────────────────────
  {
    id: 'trast',
    name: t('drugDoses.trast.name'),
    brandName: t('drugDoses.trast.brandName'),
    class: 'anti-her2',
    route: 'IV',
    dose: t('drugDoses.trast.dose'),
    schedule: t('drugDoses.trast.schedule'),
    indication: t('drugDoses.trast.indication'),
    monitoring: [
      t('drugDoses.trast.monitoring.lvef'),
      t('drugDoses.trast.monitoring.infusionReaction'),
    ],
    cautions: [
      t('drugDoses.trast.cautions.ciLvef'),
      t('drugDoses.trast.cautions.holdLvef'),
      t('drugDoses.trast.cautions.reversible'),
      t('drugDoses.trast.cautions.infusion'),
    ],
  },
  {
    id: 'pertu',
    name: t('drugDoses.pertu.name'),
    brandName: t('drugDoses.pertu.brandName'),
    class: 'anti-her2',
    route: 'IV',
    dose: t('drugDoses.pertu.dose'),
    schedule: t('drugDoses.pertu.schedule'),
    indication: t('drugDoses.pertu.indication'),
    monitoring: [
      t('drugDoses.pertu.monitoring.lvef'),
      t('drugDoses.pertu.monitoring.diarrhea'),
      t('drugDoses.pertu.monitoring.cbc'),
    ],
    cautions: [
      t('drugDoses.pertu.cautions.diarrhea34'),
      t('drugDoses.pertu.cautions.notMono'),
      t('drugDoses.pertu.cautions.ciLvef'),
      t('drugDoses.pertu.cautions.pregnancy'),
    ],
  },
  {
    id: 'tdm1',
    name: t('drugDoses.tdm1.name'),
    brandName: t('drugDoses.tdm1.brandName'),
    class: 'anti-her2',
    route: 'IV',
    dose: t('drugDoses.tdm1.dose'),
    schedule: t('drugDoses.tdm1.schedule'),
    indication: t('drugDoses.tdm1.indication'),
    monitoring: [
      t('drugDoses.tdm1.monitoring.thrombocytopenia'),
      t('drugDoses.tdm1.monitoring.lfts'),
      t('drugDoses.tdm1.monitoring.lvef'),
      t('drugDoses.tdm1.monitoring.neuropathy'),
    ],
    cautions: [
      t('drugDoses.tdm1.cautions.thrombocytopenia34'),
      t('drugDoses.tdm1.cautions.hepatotox'),
      t('drugDoses.tdm1.cautions.noSubstitute'),
      t('drugDoses.tdm1.cautions.ild'),
    ],
  },
  {
    id: 'tdxd',
    name: t('drugDoses.tdxd.name'),
    brandName: t('drugDoses.tdxd.brandName'),
    class: 'anti-her2',
    route: 'IV',
    dose: t('drugDoses.tdxd.dose'),
    schedule: t('drugDoses.tdxd.schedule'),
    indication: t('drugDoses.tdxd.indication'),
    monitoring: [
      t('drugDoses.tdxd.monitoring.ild'),
      t('drugDoses.tdxd.monitoring.cbcNausea'),
      t('drugDoses.tdxd.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.tdxd.cautions.ildFatal'),
      t('drugDoses.tdxd.cautions.ildGrades'),
      t('drugDoses.tdxd.cautions.nausea'),
      t('drugDoses.tdxd.cautions.pregnancy'),
    ],
  },
  {
    id: 'lapatinib',
    name: t('drugDoses.lapatinib.name'),
    brandName: t('drugDoses.lapatinib.brandName'),
    class: 'anti-her2',
    route: 'PO',
    dose: t('drugDoses.lapatinib.dose'),
    schedule: t('drugDoses.lapatinib.schedule'),
    indication: t('drugDoses.lapatinib.indication'),
    monitoring: [
      t('drugDoses.lapatinib.monitoring.diarrhea'),
      t('drugDoses.lapatinib.monitoring.lvef'),
      t('drugDoses.lapatinib.monitoring.qtc'),
      t('drugDoses.lapatinib.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.lapatinib.cautions.diarrhea'),
      t('drugDoses.lapatinib.cautions.qtc'),
      t('drugDoses.lapatinib.cautions.cyp3a4'),
      t('drugDoses.lapatinib.cautions.rash'),
    ],
  },
  {
    id: 'tucatinib',
    name: t('drugDoses.tucatinib.name'),
    brandName: t('drugDoses.tucatinib.brandName'),
    class: 'anti-her2',
    route: 'PO',
    dose: t('drugDoses.tucatinib.dose'),
    schedule: t('drugDoses.tucatinib.schedule'),
    indication: t('drugDoses.tucatinib.indication'),
    monitoring: [
      t('drugDoses.tucatinib.monitoring.lfts'),
      t('drugDoses.tucatinib.monitoring.diarrhea'),
      t('drugDoses.tucatinib.monitoring.cbc'),
    ],
    cautions: [
      t('drugDoses.tucatinib.cautions.hepatotox'),
      t('drugDoses.tucatinib.cautions.diarrhea'),
      t('drugDoses.tucatinib.cautions.cyp3a4'),
      t('drugDoses.tucatinib.cautions.bbb'),
    ],
  },
  {
    id: 'neratinib',
    name: t('drugDoses.neratinib.name'),
    brandName: t('drugDoses.neratinib.brandName'),
    class: 'anti-her2',
    route: 'PO',
    dose: t('drugDoses.neratinib.dose'),
    schedule: t('drugDoses.neratinib.schedule'),
    indication: t('drugDoses.neratinib.indication'),
    monitoring: [
      t('drugDoses.neratinib.monitoring.diarrhea'),
      t('drugDoses.neratinib.monitoring.lfts'),
      t('drugDoses.neratinib.monitoring.nauseaVomiting'),
    ],
    cautions: [
      t('drugDoses.neratinib.cautions.prophylaxis'),
      t('drugDoses.neratinib.cautions.dehydration'),
      t('drugDoses.neratinib.cautions.doseReduce'),
      t('drugDoses.neratinib.cautions.withFood'),
    ],
  },
  // ── CDK4/6 INHIBITEURS ───────────────────────────────────────────────────────
  {
    id: 'palbo',
    name: t('drugDoses.palbo.name'),
    brandName: t('drugDoses.palbo.brandName'),
    class: 'cdk46',
    route: 'PO',
    dose: t('drugDoses.palbo.dose'),
    schedule: t('drugDoses.palbo.schedule'),
    indication: t('drugDoses.palbo.indication'),
    monitoring: [
      t('drugDoses.palbo.monitoring.cbcC1'),
      t('drugDoses.palbo.monitoring.cbcEachCycle'),
      t('drugDoses.palbo.monitoring.infection'),
    ],
    cautions: [
      t('drugDoses.palbo.cautions.neutropenia'),
      t('drugDoses.palbo.cautions.doseReduce'),
      t('drugDoses.palbo.cautions.cyp3a4'),
      t('drugDoses.palbo.cautions.noCardiotox'),
    ],
  },
  {
    id: 'ribo',
    name: t('drugDoses.ribo.name'),
    brandName: t('drugDoses.ribo.brandName'),
    class: 'cdk46',
    route: 'PO',
    dose: t('drugDoses.ribo.dose'),
    schedule: t('drugDoses.ribo.schedule'),
    indication: t('drugDoses.ribo.indication'),
    monitoring: [
      t('drugDoses.ribo.monitoring.ecg'),
      t('drugDoses.ribo.monitoring.cbc'),
      t('drugDoses.ribo.monitoring.lfts'),
      t('drugDoses.ribo.monitoring.electrolytes'),
    ],
    cautions: [
      t('drugDoses.ribo.cautions.qtc'),
      t('drugDoses.ribo.cautions.hepatotox'),
      t('drugDoses.ribo.cautions.cyp3a4'),
      t('drugDoses.ribo.cautions.qtDrugs'),
    ],
  },
  {
    id: 'abema',
    name: t('drugDoses.abema.name'),
    brandName: t('drugDoses.abema.brandName'),
    class: 'cdk46',
    route: 'PO',
    dose: t('drugDoses.abema.dose'),
    schedule: t('drugDoses.abema.schedule'),
    indication: t('drugDoses.abema.indication'),
    monitoring: [
      t('drugDoses.abema.monitoring.diarrhea'),
      t('drugDoses.abema.monitoring.cbc'),
      t('drugDoses.abema.monitoring.lfts'),
      t('drugDoses.abema.monitoring.vte'),
    ],
    cautions: [
      t('drugDoses.abema.cautions.diarrhea'),
      t('drugDoses.abema.cautions.doseReduce'),
      t('drugDoses.abema.cautions.vte'),
      t('drugDoses.abema.cautions.continuous'),
    ],
  },
  // ── PARP INHIBITEURS ─────────────────────────────────────────────────────────
  {
    id: 'olap',
    name: t('drugDoses.olap.name'),
    brandName: t('drugDoses.olap.brandName'),
    class: 'parp',
    route: 'PO',
    dose: t('drugDoses.olap.dose'),
    schedule: t('drugDoses.olap.schedule'),
    indication: t('drugDoses.olap.indication'),
    monitoring: [
      t('drugDoses.olap.monitoring.cbc'),
      t('drugDoses.olap.monitoring.lfts'),
      t('drugDoses.olap.monitoring.pulmonary'),
    ],
    cautions: [
      t('drugDoses.olap.cautions.anemia'),
      t('drugDoses.olap.cautions.aml'),
      t('drugDoses.olap.cautions.cyp3a4'),
      t('drugDoses.olap.cautions.pregnancy'),
    ],
  },
  {
    id: 'talaz',
    name: t('drugDoses.talaz.name'),
    brandName: t('drugDoses.talaz.brandName'),
    class: 'parp',
    route: 'PO',
    dose: t('drugDoses.talaz.dose'),
    schedule: t('drugDoses.talaz.schedule'),
    indication: t('drugDoses.talaz.indication'),
    monitoring: [
      t('drugDoses.talaz.monitoring.cbc'),
      t('drugDoses.talaz.monitoring.fatigue'),
      t('drugDoses.talaz.monitoring.nausea'),
    ],
    cautions: [
      t('drugDoses.talaz.cautions.anemia'),
      t('drugDoses.talaz.cautions.myelosuppression'),
      t('drugDoses.talaz.cautions.renal'),
      t('drugDoses.talaz.cautions.pregnancy'),
    ],
  },
  // ── IMMUNOTHÉRAPIE ───────────────────────────────────────────────────────────
  {
    id: 'pembro',
    name: t('drugDoses.pembro.name'),
    brandName: t('drugDoses.pembro.brandName'),
    class: 'immuno',
    route: 'IV',
    dose: t('drugDoses.pembro.dose'),
    schedule: t('drugDoses.pembro.schedule'),
    indication: t('drugDoses.pembro.indication'),
    monitoring: [
      t('drugDoses.pembro.monitoring.iraeSymptoms'),
      t('drugDoses.pembro.monitoring.thyroid'),
      t('drugDoses.pembro.monitoring.lfts'),
      t('drugDoses.pembro.monitoring.glucose'),
    ],
    cautions: [
      t('drugDoses.pembro.cautions.iraeTypes'),
      t('drugDoses.pembro.cautions.grade2'),
      t('drugDoses.pembro.cautions.grade3'),
      t('drugDoses.pembro.cautions.contraindications'),
    ],
  },
  // ── HORMONOTHÉRAPIE ──────────────────────────────────────────────────────────
  {
    id: 'tamox',
    name: t('drugDoses.tamox.name'),
    brandName: t('drugDoses.tamox.brandName'),
    class: 'ht',
    route: 'PO',
    dose: t('drugDoses.tamox.dose'),
    schedule: t('drugDoses.tamox.schedule'),
    indication: t('drugDoses.tamox.indication'),
    monitoring: [
      t('drugDoses.tamox.monitoring.gyn'),
      t('drugDoses.tamox.monitoring.eye'),
      t('drugDoses.tamox.monitoring.vte'),
    ],
    cautions: [
      t('drugDoses.tamox.cautions.vte'),
      t('drugDoses.tamox.cautions.endometrial'),
      t('drugDoses.tamox.cautions.cyp2d6'),
      t('drugDoses.tamox.cautions.hotFlashes'),
    ],
  },
  {
    id: 'letro',
    name: t('drugDoses.letro.name'),
    brandName: t('drugDoses.letro.brandName'),
    class: 'ht',
    route: 'PO',
    dose: t('drugDoses.letro.dose'),
    schedule: t('drugDoses.letro.schedule'),
    indication: t('drugDoses.letro.indication'),
    monitoring: [
      t('drugDoses.letro.monitoring.dexa'),
      t('drugDoses.letro.monitoring.lipids'),
      t('drugDoses.letro.monitoring.joints'),
    ],
    cautions: [
      t('drugDoses.letro.cautions.msSyndrome'),
      t('drugDoses.letro.cautions.osteoporosis'),
      t('drugDoses.letro.cautions.pregnancy'),
      t('drugDoses.letro.cautions.vaginalDryness'),
    ],
  },
  {
    id: 'anast',
    name: t('drugDoses.anast.name'),
    brandName: t('drugDoses.anast.brandName'),
    class: 'ht',
    route: 'PO',
    dose: t('drugDoses.anast.dose'),
    schedule: t('drugDoses.anast.schedule'),
    indication: t('drugDoses.anast.indication'),
    monitoring: [
      t('drugDoses.anast.monitoring.dexa'),
      t('drugDoses.anast.monitoring.lfts'),
      t('drugDoses.anast.monitoring.joints'),
    ],
    cautions: [
      t('drugDoses.anast.cautions.profile'),
      t('drugDoses.anast.cautions.osteoporosis'),
      t('drugDoses.anast.cautions.arthralgia'),
      t('drugDoses.anast.cautions.premenopause'),
    ],
  },
  {
    id: 'exemest',
    name: t('drugDoses.exemest.name'),
    brandName: t('drugDoses.exemest.brandName'),
    class: 'ht',
    route: 'PO',
    dose: t('drugDoses.exemest.dose'),
    schedule: t('drugDoses.exemest.schedule'),
    indication: t('drugDoses.exemest.indication'),
    monitoring: [
      t('drugDoses.exemest.monitoring.dexa'),
      t('drugDoses.exemest.monitoring.glucose'),
      t('drugDoses.exemest.monitoring.joints'),
    ],
    cautions: [
      t('drugDoses.exemest.cautions.arthralgia'),
      t('drugDoses.exemest.cautions.steroidal'),
      t('drugDoses.exemest.cautions.osteoporosis'),
      t('drugDoses.exemest.cautions.withEverolimus'),
    ],
  },
  {
    id: 'fulv',
    name: t('drugDoses.fulv.name'),
    brandName: t('drugDoses.fulv.brandName'),
    class: 'ht',
    route: 'IM',
    dose: t('drugDoses.fulv.dose'),
    schedule: t('drugDoses.fulv.schedule'),
    indication: t('drugDoses.fulv.indication'),
    monitoring: [
      t('drugDoses.fulv.monitoring.injectionSite'),
      t('drugDoses.fulv.monitoring.lfts'),
      t('drugDoses.fulv.monitoring.bone'),
    ],
    cautions: [
      t('drugDoses.fulv.cautions.administration'),
      t('drugDoses.fulv.cautions.twoInjections'),
      t('drugDoses.fulv.cautions.coagulopathy'),
      t('drugDoses.fulv.cautions.noOral'),
    ],
  },
  {
    id: 'leupro',
    name: t('drugDoses.leupro.name'),
    brandName: t('drugDoses.leupro.brandName'),
    class: 'ht',
    route: 'IM',
    dose: t('drugDoses.leupro.dose'),
    schedule: t('drugDoses.leupro.schedule'),
    indication: t('drugDoses.leupro.indication'),
    monitoring: [
      t('drugDoses.leupro.monitoring.hormones'),
      t('drugDoses.leupro.monitoring.dexa'),
      t('drugDoses.leupro.monitoring.menopausal'),
    ],
    cautions: [
      t('drugDoses.leupro.cautions.flare'),
      t('drugDoses.leupro.cautions.hotFlashes'),
      t('drugDoses.leupro.cautions.boneLoss'),
      t('drugDoses.leupro.cautions.confirmCastration'),
    ],
  },
  // ── THÉRAPIES CIBLÉES ────────────────────────────────────────────────────────
  {
    id: 'evero',
    name: t('drugDoses.evero.name'),
    brandName: t('drugDoses.evero.brandName'),
    class: 'cible',
    route: 'PO',
    dose: t('drugDoses.evero.dose'),
    schedule: t('drugDoses.evero.schedule'),
    indication: t('drugDoses.evero.indication'),
    monitoring: [
      t('drugDoses.evero.monitoring.mucositis'),
      t('drugDoses.evero.monitoring.pneumonitis'),
      t('drugDoses.evero.monitoring.glucose'),
      t('drugDoses.evero.monitoring.lipids'),
      t('drugDoses.evero.monitoring.cbc'),
    ],
    cautions: [
      t('drugDoses.evero.cautions.stomatitis'),
      t('drugDoses.evero.cautions.pneumonitis'),
      t('drugDoses.evero.cautions.cyp3a4'),
      t('drugDoses.evero.cautions.infection'),
      t('drugDoses.evero.cautions.woundHealing'),
    ],
  },
  {
    id: 'alpel',
    name: t('drugDoses.alpel.name'),
    brandName: t('drugDoses.alpel.brandName'),
    class: 'cible',
    route: 'PO',
    dose: t('drugDoses.alpel.dose'),
    schedule: t('drugDoses.alpel.schedule'),
    indication: t('drugDoses.alpel.indication'),
    monitoring: [
      t('drugDoses.alpel.monitoring.glucose'),
      t('drugDoses.alpel.monitoring.hba1c'),
      t('drugDoses.alpel.monitoring.creatinine'),
      t('drugDoses.alpel.monitoring.skinRash'),
      t('drugDoses.alpel.monitoring.cbcLfts'),
    ],
    cautions: [
      t('drugDoses.alpel.cautions.hyperglycemia'),
      t('drugDoses.alpel.cautions.doseReduce'),
      t('drugDoses.alpel.cautions.rash'),
      t('drugDoses.alpel.cautions.sjsTen'),
      t('drugDoses.alpel.cautions.giEffects'),
    ],
  },
  {
    id: 'sacitu',
    name: t('drugDoses.sacitu.name'),
    brandName: t('drugDoses.sacitu.brandName'),
    class: 'cible',
    route: 'IV',
    dose: t('drugDoses.sacitu.dose'),
    schedule: t('drugDoses.sacitu.schedule'),
    indication: t('drugDoses.sacitu.indication'),
    monitoring: [
      t('drugDoses.sacitu.monitoring.cbc'),
      t('drugDoses.sacitu.monitoring.diarrhea'),
      t('drugDoses.sacitu.monitoring.infusion'),
      t('drugDoses.sacitu.monitoring.ugt1a1'),
    ],
    cautions: [
      t('drugDoses.sacitu.cautions.neutropenia'),
      t('drugDoses.sacitu.cautions.diarrhea'),
      t('drugDoses.sacitu.cautions.hypersensitivity'),
      t('drugDoses.sacitu.cautions.ugt1a1'),
    ],
  },
  {
    id: 'zol',
    name: t('drugDoses.zol.name'),
    brandName: t('drugDoses.zol.brandName'),
    class: 'cible',
    route: 'IV',
    dose: t('drugDoses.zol.dose'),
    schedule: t('drugDoses.zol.schedule'),
    indication: t('drugDoses.zol.indication'),
    monitoring: [
      t('drugDoses.zol.monitoring.creatinine'),
      t('drugDoses.zol.monitoring.dental'),
      t('drugDoses.zol.monitoring.calciumPhosphate'),
      t('drugDoses.zol.monitoring.boneChem'),
    ],
    cautions: [
      t('drugDoses.zol.cautions.dentalExam'),
      t('drugDoses.zol.cautions.onj'),
      t('drugDoses.zol.cautions.fluLike'),
      t('drugDoses.zol.cautions.hypocalcemia'),
    ],
  },
  {
    id: 'denos',
    name: t('drugDoses.denos.name'),
    brandName: t('drugDoses.denos.brandName'),
    class: 'cible',
    route: 'SC',
    dose: t('drugDoses.denos.dose'),
    schedule: t('drugDoses.denos.schedule'),
    indication: t('drugDoses.denos.indication'),
    monitoring: [
      t('drugDoses.denos.monitoring.calcium'),
      t('drugDoses.denos.monitoring.dental'),
      t('drugDoses.denos.monitoring.noRenalAdjust'),
    ],
    cautions: [
      t('drugDoses.denos.cautions.hypocalcemia'),
      t('drugDoses.denos.cautions.onj'),
      t('drugDoses.denos.cautions.rebound'),
      t('drugDoses.denos.cautions.noRenalCI'),
    ],
  },
];


function RouteChip({ route }: { route: DrugEntry['route'] }) {
  const bg = route === 'IV' ? '#0EA5E920' : route === 'PO' ? '#16A34A20' : route === 'SC' ? '#F59E0B20' : '#D64E7B20';
  const tc = route === 'IV' ? '#0369A1' : route === 'PO' ? '#16A34A' : route === 'SC' ? '#B45309' : '#BE185D';
  return (
    <View style={[s.routeChip, { backgroundColor: bg }]}>
      <Text style={[s.routeChipTxt, { color: tc, fontFamily: 'Inter-Bold' }]}>{route}</Text>
    </View>
  );
}

function DrugCard({ drug }: { drug: DrugEntry }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const { t } = useLanguage();
  const ac = CLASS_COLORS[drug.class];
  const CLASS_LABELS: Record<DrugClass, string> = {
    chimio: t('toolScreens.classChem'),
    'anti-her2': t('toolScreens.classAntiHer2'),
    cdk46: t('toolScreens.classCdk46'),
    parp: t('toolScreens.classParp'),
    immuno: t('toolScreens.classImmuno'),
    ht: t('toolScreens.classHt'),
    cible: t('toolScreens.classCible'),
  };

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card, borderColor: open ? ac + '60' : colors.border }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.85}
    >
      <View style={s.cardHeader}>
        <View style={[s.classBar, { backgroundColor: ac }]} />
        <View style={{ flex: 1 }}>
          <View style={s.nameRow}>
            <Text style={[s.drugName, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{drug.name}</Text>
            <RouteChip route={drug.route} />
          </View>
          <Text style={[s.brandName, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.brandName}</Text>
          <View style={[s.classTag, { backgroundColor: ac + '18' }]}>
            <Text style={[s.classTagTxt, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{CLASS_LABELS[drug.class]}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.mutedForeground} style={{ marginLeft: 4 }} />
      </View>

      {!open && (
        <Text style={[s.dosePreview, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={1}>
          {drug.dose}
        </Text>
      )}

      {open && (
        <View style={[s.detail, { borderTopColor: colors.border }]}>
          <Row label={t('drugDoses.labels.dose')} value={drug.dose} ac={ac} colors={colors} />
          <Row label={t('drugDoses.labels.schedule')} value={drug.schedule} ac={ac} colors={colors} />
          <Row label={t('drugDoses.labels.indication')} value={drug.indication} ac={ac} colors={colors} />

          <View style={s.section}>
            <Text style={[s.sectionLabel, { color: ac, fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="eye-outline" size={11} color={ac} /> {t('drugDoses.labels.monitoring')}
            </Text>
            {drug.monitoring.map((m, i) => (
              <View key={i} style={s.bullet}>
                <View style={[s.dot, { backgroundColor: ac }]} />
                <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{m}</Text>
              </View>
            ))}
          </View>

          <View style={[s.section, s.cautionBox, { backgroundColor: '#EF444410', borderColor: '#EF444430' }]}>
            <Text style={[s.sectionLabel, { color: '#DC2626', fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="warning-outline" size={11} color="#DC2626" /> {t('drugDoses.labels.keyPoints')}
            </Text>
            {drug.cautions.map((c, i) => (
              <View key={i} style={s.bullet}>
                <View style={[s.dot, { backgroundColor: '#DC2626' }]} />
                <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{c}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

function Row({ label, value, ac, colors }: { label: string; value: string; ac: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={s.row}>
      <Text style={[s.rowLabel, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{label}</Text>
      <Text style={[s.rowValue, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{value}</Text>
    </View>
  );
}

export default function DrugDosesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<DrugClass | 'all'>('all');

  const DRUGS = useMemo(() => buildDrugs(t), [t]);

  const FILTERS: { key: DrugClass | 'all'; label: string }[] = [
    { key: 'all', label: t('toolScreens.filterAll') },
    { key: 'chimio', label: t('toolScreens.filterChimio') },
    { key: 'anti-her2', label: t('toolScreens.filterAntiHer2') },
    { key: 'cdk46', label: t('toolScreens.filterCdk46') },
    { key: 'parp', label: t('toolScreens.filterParp') },
    { key: 'immuno', label: t('toolScreens.filterImmuno') },
    { key: 'ht', label: t('toolScreens.filterHT') },
    { key: 'cible', label: t('toolScreens.filterCible') },
  ];

  const classLabels: Record<DrugClass, string> = {
    chimio: t('toolScreens.classChem'),
    'anti-her2': t('toolScreens.classAntiHer2'),
    cdk46: t('toolScreens.classCdk46'),
    parp: t('toolScreens.classParp'),
    immuno: t('toolScreens.classImmuno'),
    ht: t('toolScreens.classHt'),
    cible: t('toolScreens.classCible'),
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return DRUGS.filter(d => {
      if (activeFilter !== 'all' && d.class !== activeFilter) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.brandName.toLowerCase().includes(q) ||
        d.indication.toLowerCase().includes(q) ||
        d.dose.toLowerCase().includes(q) ||
        classLabels[d.class].toLowerCase().includes(q)
      );
    });
  }, [query, activeFilter, classLabels, DRUGS]);

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={[s.topBar, { paddingTop: insets.top + 8, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[s.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {t('nav.drugDoses')}
        </Text>
        <Text style={[s.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {DRUGS.length} {t('toolScreens.drugDosesSub')}
        </Text>
        <View style={[s.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 8 }} />
          <TextInput
            style={[s.searchInput, { color: colors.text, fontFamily: 'Inter-Regular' }]}
            placeholder={t('toolScreens.searchDrugPlaceholder')}
            placeholderTextColor={colors.mutedForeground}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[s.filterBar, { borderBottomColor: colors.border }]}
        contentContainerStyle={{ paddingHorizontal: 14, paddingVertical: 10 }}
      >
        {FILTERS.map(f => {
          const isActive = activeFilter === f.key;
          const ac = f.key === 'all' ? colors.primary : CLASS_COLORS[f.key as DrugClass];
          return (
            <TouchableOpacity
              key={f.key}
              style={[s.filterPill, { backgroundColor: isActive ? ac : ac + '18', borderColor: isActive ? ac : 'transparent' }]}
              onPress={() => setActiveFilter(f.key as DrugClass | 'all')}
            >
              <Text style={[s.filterPillTxt, { color: isActive ? '#fff' : ac, fontFamily: isActive ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[s.list, { paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="search-outline" size={32} color={colors.mutedForeground} />
            <Text style={[s.emptyTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.noResultsFor')} « {query} »
            </Text>
          </View>
        ) : (
          filtered.map(drug => <DrugCard key={drug.id} drug={drug} />)
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  title: { fontSize: 20, marginBottom: 2 },
  subtitle: { fontSize: 11, marginBottom: 10 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
  },
  searchInput: { flex: 1, fontSize: 14 },
  filterBar: { flexGrow: 0, borderBottomWidth: 1 },
  filterPill: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1.5,
  },
  filterPillTxt: { fontSize: 13 },
  list: { padding: 14 },
  card: {
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 10,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
  },
  classBar: { width: 4, borderRadius: 2, marginRight: 10, marginTop: 2, alignSelf: 'stretch', minHeight: 36 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  drugName: { fontSize: 15, flex: 1, marginRight: 8 },
  brandName: { fontSize: 12, marginBottom: 5 },
  classTag: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  classTagTxt: { fontSize: 11 },
  routeChip: { borderRadius: 5, paddingHorizontal: 6, paddingVertical: 2 },
  routeChipTxt: { fontSize: 11 },
  dosePreview: { fontSize: 12, paddingHorizontal: 12, paddingBottom: 10, paddingLeft: 26, marginTop: -4 },
  detail: { borderTopWidth: 1, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12 },
  row: { marginBottom: 8 },
  rowLabel: { fontSize: 11, marginBottom: 2 },
  rowValue: { fontSize: 13, lineHeight: 19 },
  section: { marginTop: 10 },
  sectionLabel: { fontSize: 11, marginBottom: 6 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 6, marginRight: 8, flexShrink: 0 },
  bulletTxt: { fontSize: 12.5, lineHeight: 18, flex: 1 },
  cautionBox: { borderRadius: 8, borderWidth: 1, padding: 10 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTxt: { fontSize: 14, marginTop: 12 },
});
