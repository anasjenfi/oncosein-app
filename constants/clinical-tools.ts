export interface ProtocolDrug {
  name: string;
  dose: number | null;
  doseUnit: 'mg/m²' | 'mg/kg' | 'mg' | 'AUC' | 'mg/m² bid';
  fixedMg?: number;
  route: 'IV' | 'PO' | 'SC' | 'IM';
  timing: string;
  capMg?: number;
  notes?: string;
}

export interface Protocol {
  id: string;
  name: string;
  shortName: string;
  indication: string;
  setting: 'neo' | 'adj' | 'both' | 'met' | 'endocrine';
  cycleInterval: number;
  totalCycles: string;
  drugs: ProtocolDrug[];
  premedication: string[];
  notes: string[];
  color: string;
}

export interface ComputedDrug {
  name: string;
  doseFormula: string;
  computedMg: number | null;
  route: string;
  timing: string;
  notes?: string;
  needsCrCl: boolean;
  isFixed: boolean;
}

export function buildPROTOCOLS(t: (key: string) => string): Protocol[] {
  return [
    {
      id: 'ac',
      name: t('clinicalTools.protocols.acName'),
      shortName: 'AC',
      indication: t('clinicalTools.protocols.acIndication'),
      setting: 'both',
      cycleInterval: 21,
      totalCycles: '4',
      color: '#8B5CF6',
      drugs: [
        { name: t('clinicalTools.protocols.doxorubicine'), dose: 60, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 120 },
        { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
      ],
      premedication: [t('clinicalTools.protocols.ondansetron8IvAvantChimio'), t('clinicalTools.protocols.dexamethasone8Iv'), t('clinicalTools.protocols.hyperhydratation')],
      notes: [t('clinicalTools.protocols.acCumDose'), t('clinicalTools.protocols.lvefBaselineMandatory'), t('clinicalTools.protocols.noConcurrentTrastuzumab')],
    },
    {
      id: 'ec',
      name: t('clinicalTools.protocols.ecName'),
      shortName: 'EC',
      indication: t('clinicalTools.protocols.ecIndication'),
      setting: 'both',
      cycleInterval: 21,
      totalCycles: '4',
      color: '#8B5CF6',
      drugs: [
        { name: t('clinicalTools.protocols.epirubicine'), dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
        { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
      ],
      premedication: [t('clinicalTools.protocols.ondansetron8Iv'), t('clinicalTools.protocols.dexamethasone8Iv'), t('clinicalTools.protocols.hyperhydratation')],
      notes: [t('clinicalTools.protocols.ecCumDose'), t('clinicalTools.protocols.lvefBaselineMandatory')],
    },
    {
      id: 'tc',
      name: t('clinicalTools.protocols.tcName'),
      shortName: 'TC',
      indication: t('clinicalTools.protocols.tcIndication'),
      setting: 'adj',
      cycleInterval: 21,
      totalCycles: '4–6',
      color: '#1A7B6E',
      drugs: [
        { name: t('clinicalTools.protocols.docetaxel'), dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
        { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
      ],
      premedication: [t('clinicalTools.protocols.dexa8PoBid'), t('clinicalTools.protocols.hyperhydrationCyclo')],
      notes: [t('clinicalTools.protocols.tcSameRiskReduction'), t('clinicalTools.protocols.tcLessCardiotox')],
    },
    {
      id: 'docetaxel',
      name: t('clinicalTools.protocols.docetaxelMonoName'),
      shortName: t('clinicalTools.protocols.docetaxel'),
      indication: t('clinicalTools.protocols.docetaxelIndication'),
      setting: 'adj',
      cycleInterval: 21,
      totalCycles: '4',
      color: '#3B82F6',
      drugs: [
        { name: t('clinicalTools.protocols.docetaxel'), dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
      ],
      premedication: [t('clinicalTools.protocols.dexa8PoBid')],
      notes: [t('clinicalTools.protocols.docetaxelNote')],
    },
    {
      id: 'paclitaxel_qw',
      name: t('clinicalTools.protocols.paclitaxelWeeklyName'),
      shortName: 'Paclitaxel qw',
      indication: t('clinicalTools.protocols.paclitaxelIndication'),
      setting: 'both',
      cycleInterval: 7,
      totalCycles: '12',
      color: '#3B82F6',
      drugs: [
        { name: 'Paclitaxel', dose: 80, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1Weekly'), capMg: 200 },
      ],
      premedication: [t('clinicalTools.protocols.dexamethasone10IvTaper'), t('clinicalTools.protocols.diphenhydramine50Iv'), t('clinicalTools.protocols.famotidine20Iv')],
      notes: [t('clinicalTools.protocols.paclitaxelLessNeuropathy'), t('clinicalTools.protocols.paclitaxelHypersensitivity')],
    },
    {
      id: 'tch',
      name: t('clinicalTools.protocols.tchName'),
      shortName: 'TCH',
      indication: t('clinicalTools.protocols.tchIndication'),
      setting: 'both',
      cycleInterval: 21,
      totalCycles: '6',
      color: '#F97316',
      drugs: [
        { name: t('clinicalTools.protocols.docetaxel'), dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
        { name: t('clinicalTools.protocols.carboplatine'), dose: 6, doseUnit: 'AUC', route: 'IV', timing: t('clinicalTools.protocols.jour1'), notes: 'Calvert: Dose (mg) = AUC × (CrCl + 25)' },
        { name: 'Trastuzumab', dose: null, doseUnit: 'mg/kg', route: 'IV', timing: t('clinicalTools.protocols.jour1'), notes: t('clinicalTools.protocols.trastuzumabLoadingC1') },
      ],
      premedication: [t('clinicalTools.protocols.dexa8PoBid'), t('clinicalTools.protocols.acetaminophenDiphenhydramine')],
      notes: [
        t('clinicalTools.protocols.trastuzumabLoadingQ21'),
        t('clinicalTools.protocols.carboCalvertNote'),
        t('clinicalTools.protocols.lvefBeforeEachCycle'),
        t('clinicalTools.protocols.tchAdjuvantFollowOn'),
      ],
    },
    {
      id: 'tchp',
      name: t('clinicalTools.protocols.tchpName'),
      shortName: 'TCHP',
      indication: t('clinicalTools.protocols.tchpIndication'),
      setting: 'neo',
      cycleInterval: 21,
      totalCycles: '6',
      color: '#EC4899',
      drugs: [
        { name: t('clinicalTools.protocols.docetaxel'), dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
        { name: t('clinicalTools.protocols.carboplatine'), dose: 6, doseUnit: 'AUC', route: 'IV', timing: t('clinicalTools.protocols.jour1'), notes: 'Calvert: Dose (mg) = AUC × (CrCl + 25)' },
        { name: 'Trastuzumab', dose: null, doseUnit: 'mg/kg', route: 'IV', timing: t('clinicalTools.protocols.jour1'), notes: t('clinicalTools.protocols.trastuzumabLoading') },
        { name: 'Pertuzumab', dose: null, fixedMg: 840, doseUnit: 'mg', route: 'IV', timing: t('clinicalTools.protocols.jour1'), notes: t('clinicalTools.protocols.pertuzumabLoading') },
      ],
      premedication: [t('clinicalTools.protocols.dexa8PoBid')],
      notes: [
        t('clinicalTools.protocols.tchpStandard'),
        t('clinicalTools.protocols.pertuzumabFixed'),
        t('clinicalTools.protocols.trastuzumabLoadingThen6'),
        t('clinicalTools.protocols.lvefEachCycle'),
      ],
    },
    {
      id: 'fec_d',
      name: t('clinicalTools.protocols.fecDName'),
      shortName: 'FEC-D',
      indication: t('clinicalTools.protocols.fecDIndication'),
      setting: 'both',
      cycleInterval: 21,
      totalCycles: '6 (3+3)',
      color: '#8B5CF6',
      drugs: [
        { name: t('clinicalTools.protocols.fluorouracilFec'), dose: 500, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
        { name: t('clinicalTools.protocols.epirubicineFec'), dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
        { name: 'Cyclophosphamide (FEC – cycles 1–3)', dose: 500, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1') },
        { name: t('clinicalTools.protocols.docetaxelCycles46'), dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 200 },
      ],
      premedication: [t('clinicalTools.protocols.fecPremed'), t('clinicalTools.protocols.docetaxelPremed')],
      notes: [t('clinicalTools.protocols.fecDSeparateDoses'), t('clinicalTools.protocols.fecDSwitch')],
    },
    {
      id: 'capecitabine',
      name: t('clinicalTools.protocols.capecitabineName'),
      shortName: t('clinicalTools.protocols.capecitabine'),
      indication: t('clinicalTools.protocols.capecitabineIndication'),
      setting: 'both',
      cycleInterval: 21,
      totalCycles: '8',
      color: '#F59E0B',
      drugs: [
        { name: t('clinicalTools.protocols.capecitabine'), dose: 1250, doseUnit: 'mg/m² bid', route: 'PO', timing: t('clinicalTools.protocols.capecitabineTiming'), capMg: 3000, notes: t('clinicalTools.protocols.capecitabinePerDose') },
      ],
      premedication: [],
      notes: [t('clinicalTools.protocols.takeWithMeals'), t('clinicalTools.protocols.capecitabineReduce'), t('clinicalTools.protocols.creatinineBeforeEachCycle'), t('clinicalTools.protocols.capecitabineCap')],
    },
    {
      id: 'tdm1',
      name: t('clinicalTools.protocols.tdm1Name'),
      shortName: 'T-DM1',
      indication: t('clinicalTools.protocols.tdm1Indication'),
      setting: 'adj',
      cycleInterval: 21,
      totalCycles: '14',
      color: '#EC4899',
      drugs: [
        { name: 'T-DM1 (Trastuzumab emtansine)', dose: 3.6, doseUnit: 'mg/kg', route: 'IV', timing: t('clinicalTools.protocols.jour1'), capMg: 360 },
      ],
      premedication: [],
      notes: [t('clinicalTools.protocols.lvefEvery3Cycles'), t('clinicalTools.protocols.cbcLftsBeforeEachCycle'), t('clinicalTools.protocols.neuropathyEachVisit')],
    },
    {
      id: 'olaparib',
      name: 'Olaparib (Lynparza)',
      shortName: 'Olaparib',
      indication: t('clinicalTools.protocols.olaparibIndication'),
      setting: 'adj',
      cycleInterval: 28,
      totalCycles: t('clinicalTools.protocols.olaparibCycles'),
      color: '#8B5CF6',
      drugs: [
        { name: 'Olaparib', dose: null, fixedMg: 300, doseUnit: 'mg', route: 'PO', timing: t('clinicalTools.protocols.olaparibTiming'), notes: t('clinicalTools.protocols.olaparibFixedDose') },
      ],
      premedication: [],
      notes: [t('clinicalTools.protocols.olaparibFixedNoBsa'), t('clinicalTools.protocols.olaparibDuration'), t('clinicalTools.protocols.olaparibCbc'), t('clinicalTools.protocols.olaparibMdsAml')],
    },
  ];
}

export function computeBSA(heightCm: number, weightKg: number): number {
  return Math.sqrt((heightCm * weightKg) / 3600);
}

export function computeCrCl(age: number, weightKg: number, creatMgDl: number, female: boolean): number {
  return ((140 - age) * weightKg * (female ? 0.85 : 1.0)) / (72 * creatMgDl);
}

export function computeProtocolDoses(
  t: (key: string) => string,
  protocol: Protocol,
  bsa: number,
  weightKg: number,
  crCl?: number
): ComputedDrug[] {
  return protocol.drugs.map((drug): ComputedDrug => {
    let computedMg: number | null = null;
    let doseFormula = '';

    if (drug.doseUnit === 'mg/m²' || drug.doseUnit === 'mg/m² bid') {
      if (drug.dose !== null) {
        const raw = drug.dose * bsa;
        computedMg = drug.capMg ? Math.min(raw, drug.capMg) : raw;
        doseFormula = `${drug.dose} ${drug.doseUnit} × ${bsa.toFixed(2)} m²${drug.capMg && raw > drug.capMg ? t('clinicalTools.dose.cappedAt').replace('{mg}', String(drug.capMg)) : ''}`;
      }
    } else if (drug.doseUnit === 'mg/kg') {
      if (drug.dose !== null) {
        const raw = drug.dose * weightKg;
        computedMg = drug.capMg ? Math.min(raw, drug.capMg) : raw;
        doseFormula = `${drug.dose} mg/kg × ${weightKg} kg`;
      } else {
        doseFormula = t('clinicalTools.dose.seeNotesLoading');
      }
    } else if (drug.doseUnit === 'AUC') {
      if (drug.dose !== null && crCl !== undefined) {
        const cappedCrCl = Math.min(crCl, 125);
        const wasCapped = crCl > 125;
        computedMg = drug.dose * (cappedCrCl + 25);
        doseFormula = `AUC ${drug.dose} × (CrCl ${Math.round(crCl)} + 25)${wasCapped ? t('clinicalTools.dose.crclCapped') : ''}`;
      } else {
        doseFormula = t('clinicalTools.dose.crclRequired').replace('{auc}', String(drug.dose));
      }
    } else if (drug.doseUnit === 'mg') {
      computedMg = drug.fixedMg ?? null;
      doseFormula = t('clinicalTools.dose.fixedDose');
    }

    return {
      name: drug.name,
      doseFormula,
      computedMg: computedMg !== null ? Math.round(computedMg) : null,
      route: drug.route,
      timing: drug.timing,
      notes: drug.notes,
      needsCrCl: drug.doseUnit === 'AUC',
      isFixed: drug.dose === null && drug.doseUnit !== 'AUC',
    };
  });
}

export function protocolNeedsCrCl(protocol: Protocol): boolean {
  return protocol.drugs.some((d) => d.doseUnit === 'AUC');
}

// ══ TOXICITY MONITORING ═══════════════════════════════════════════════════

export interface MonitoringItem {
  label: string;
  detail?: string;
  urgency: 'routine' | 'important' | 'critical';
}

export interface MonitoringPeriod {
  timing: string;
  icon: string;
  items: MonitoringItem[];
}

export interface TreatmentMonitor {
  id: string;
  name: string;
  colorHex: string;
  maxCumulativeDose?: string;
  schedule: MonitoringPeriod[];
}

export function buildTREATMENT_MONITORS(t: (key: string) => string): TreatmentMonitor[] {
  return [
    {
      id: 'anthracyclines',
      name: t('clinicalTools.monitors.anthraName'),
      colorHex: '#8B5CF6',
      maxCumulativeDose: t('clinicalTools.monitors.anthraMaxCum'),
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycle'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.cbcDiff'), detail: t('clinicalTools.monitors.delayAncPlt'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lftsAltAstBili'), detail: t('clinicalTools.monitors.reduceBili'), urgency: 'important' },
            { label: t('clinicalTools.monitors.creatinine'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.cardiacSymptomsDyspnea'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.cardiacMonitoringLvef'),
          icon: 'heart',
          items: [
            { label: t('clinicalTools.monitors.echoBaseline'), detail: t('clinicalTools.monitors.echoBaselineDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lvefAfterC4'), detail: t('clinicalTools.monitors.lvefAfterC4Detail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lvefEndOfTreatment'), urgency: 'important' },
            { label: t('clinicalTools.monitors.lvefM6'), urgency: 'important' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.cumulativeFollowup'),
          icon: 'bar-chart-2',
          items: [
            { label: t('clinicalTools.monitors.cumDoseRegister'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.nadirD14'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.mucositisEachCycle'), urgency: 'routine' },
          ],
        },
      ],
    },
    {
      id: 'taxanes',
      name: t('clinicalTools.monitors.taxanesName'),
      colorHex: '#3B82F6',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycle'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.cbcDiff'), detail: t('clinicalTools.monitors.delayAnc'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lfts'), detail: t('clinicalTools.monitors.docetaxelReduceLfts'), urgency: 'important' },
            { label: t('clinicalTools.monitors.neuropathyScoreCtcae'), detail: t('clinicalTools.monitors.reduceOrStopG3'), urgency: 'important' },
            { label: t('clinicalTools.monitors.onychodystrophy'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.duringInfusion'),
          icon: 'alert-triangle',
          items: [
            { label: t('clinicalTools.monitors.paclitaxelHsr'), detail: t('clinicalTools.monitors.paclitaxelHsrDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.premedChecked'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.longTermFollowup'),
          icon: 'activity',
          items: [
            { label: t('clinicalTools.monitors.sensoryNeuropathyLongTerm'), urgency: 'important' },
            { label: t('clinicalTools.monitors.peripheralEdemaDocetaxel'), urgency: 'routine' },
          ],
        },
      ],
    },
    {
      id: 'trastuzumab',
      name: 'Trastuzumab (Herceptin)',
      colorHex: '#EC4899',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachInjection'),
          icon: 'heart',
          items: [
            { label: t('clinicalTools.monitors.cardiacSymptoms'), detail: t('clinicalTools.monitors.cardiacSymptomsDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lvefIfSymptoms'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.every3Months'),
          icon: 'activity',
          items: [
            { label: t('clinicalTools.monitors.echoLvef'), detail: t('clinicalTools.monitors.trastuzumabHoldLvef'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.cbcIfChemo'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.totalDuration'),
          icon: 'calendar',
          items: [
            { label: t('clinicalTools.monitors.standardDuration12m'), detail: 'HERA, BCIRG006, BETH trials', urgency: 'important' },
            { label: t('clinicalTools.monitors.echoEndM6'), urgency: 'important' },
          ],
        },
      ],
    },
    {
      id: 'cyclophosphamide',
      name: 'Cyclophosphamide',
      colorHex: '#1A7B6E',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycle'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.cbcDiff'), detail: t('clinicalTools.monitors.delayAnc'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.urinalysis'), detail: t('clinicalTools.monitors.hematuriaDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.creatinine'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.duringAfterInfusion'),
          icon: 'droplet',
          items: [
            { label: t('clinicalTools.monitors.hydration2L'), urgency: 'important' },
            { label: t('clinicalTools.monitors.reportHematuria'), urgency: 'critical' },
          ],
        },
      ],
    },
    {
      id: 'capecitabine',
      name: t('clinicalTools.protocols.capecitabineName'),
      colorHex: '#F59E0B',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycleD1'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.cbcDiff'), urgency: 'important' },
            { label: t('clinicalTools.monitors.lftsCreatinine'), detail: t('clinicalTools.monitors.adjustCrCl50'), urgency: 'important' },
            { label: t('clinicalTools.monitors.hfsScore'), detail: t('clinicalTools.monitors.hfsDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.diarrheaGrade'), detail: t('clinicalTools.monitors.diarrheaHold'), urgency: 'important' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.monthly'),
          icon: 'bar-chart-2',
          items: [
            { label: t('clinicalTools.monitors.lfts'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.stomatitisNausea'), urgency: 'routine' },
          ],
        },
      ],
    },
    {
      id: 'tamoxifene',
      name: t('clinicalTools.monitors.tamoxifene'),
      colorHex: '#D64E7B',
      schedule: [
        {
          timing: t('clinicalTools.monitors.annual'),
          icon: 'calendar',
          items: [
            { label: t('clinicalTools.monitors.gynConsult'), detail: t('clinicalTools.monitors.endometrialDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.lipidPanel'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.ophthalmology5y'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.ifSymptoms'),
          icon: 'alert-triangle',
          items: [
            { label: t('clinicalTools.monitors.vaginalBleeding'), detail: t('clinicalTools.monitors.vaginalBleedingDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.dvtPeSigns'), urgency: 'critical' },
          ],
        },
      ],
    },
    {
      id: 'ai',
      name: t('clinicalTools.monitors.aiName'),
      colorHex: '#D64E7B',
      schedule: [
        {
          timing: 'Baseline',
          icon: 'shield',
          items: [
            { label: t('clinicalTools.monitors.dexaScan'), detail: t('clinicalTools.monitors.dexaBaselineDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lipidPanel'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.cbcLftsGlucose'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.every6Months'),
          icon: 'activity',
          items: [
            { label: t('clinicalTools.monitors.arthralgiaAssessment'), detail: t('clinicalTools.monitors.arthralgiaDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.adherenceTolerance'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.annual2y5y'),
          icon: 'calendar',
          items: [
            { label: t('clinicalTools.monitors.dexaRepeat'), detail: t('clinicalTools.monitors.dexaRepeatDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lipidPanel'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.electrolytesCreatinine'), urgency: 'important' },
          ],
        },
      ],
    },
    {
      id: 'olaparib',
      name: 'Olaparib (Lynparza)',
      colorHex: '#8B5CF6',
      schedule: [
        {
          timing: t('clinicalTools.monitors.monthlyFirst12'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.fullCbc'), detail: t('clinicalTools.monitors.anemiaHoldHb8'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lfts'), urgency: 'important' },
            { label: t('clinicalTools.monitors.creatinine'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.quarterlyAfterM12'),
          icon: 'bar-chart-2',
          items: [
            { label: t('clinicalTools.monitors.cbcLfts'), urgency: 'important' },
            { label: t('clinicalTools.monitors.giTolerance'), urgency: 'routine' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.annual'),
          icon: 'calendar',
          items: [
            { label: t('clinicalTools.monitors.mdsAmlScreen'), detail: t('clinicalTools.monitors.mdsAmlDetail'), urgency: 'critical' },
          ],
        },
      ],
    },
    {
      id: 'tdm1',
      name: t('clinicalTools.monitors.tdm1MonitorName'),
      colorHex: '#EC4899',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycleD1'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.cbcPlatelets'), detail: t('clinicalTools.monitors.reducePlt75'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.lftsAstAltBili'), detail: t('clinicalTools.monitors.g3ReduceOrStop'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.neuropathyScore'), detail: t('clinicalTools.monitors.g3Reduce'), urgency: 'important' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.every3Cycles'),
          icon: 'heart',
          items: [
            { label: t('clinicalTools.monitors.lvefEcho'), detail: t('clinicalTools.monitors.tdm1HoldLvef'), urgency: 'critical' },
          ],
        },
      ],
    },

    // ── RADIOTHÉRAPIE ────────────────────────────────────────────────────────
    {
      id: 'radiotherapy_breast',
      name: t('clinicalTools.monitors.rtName'),
      colorHex: '#F97316',
      schedule: [
        {
          timing: t('clinicalTools.monitors.rtAcute'),
          icon: 'zap',
          items: [
            {
              label: t('clinicalTools.monitors.radiodermatitis'),
              detail: t('clinicalTools.monitors.radiodermatitisDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.radiationFatigue'),
              detail: t('clinicalTools.monitors.radiationFatigueDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.breastEdema'),
              detail: t('clinicalTools.monitors.breastEdemaDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.radiationPneumonitis'),
              detail: t('clinicalTools.monitors.radiationPneumonitisDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.esophagitis'),
              detail: t('clinicalTools.monitors.esophagitisDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.earlyLymphedema'),
              detail: t('clinicalTools.monitors.earlyLymphedemaDetail'),
              urgency: 'important',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.duringRtWeekly'),
          icon: 'refresh-cw',
          items: [
            { label: t('clinicalTools.monitors.weeklySkinRtog'), detail: t('clinicalTools.monitors.weeklySkinRtogDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.weightGeneral'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.cbcIfAnemia'), detail: t('clinicalTools.monitors.cbcIfAnemiaDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.painVas'), detail: t('clinicalTools.monitors.painVasDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.leftBreastCardioprotection'), detail: t('clinicalTools.monitors.leftBreastCardioprotectionDetail'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.rtLate'),
          icon: 'calendar',
          items: [
            {
              label: t('clinicalTools.monitors.fibrosis'),
              detail: t('clinicalTools.monitors.fibrosisDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.chronicLymphedema'),
              detail: t('clinicalTools.monitors.chronicLymphedemaDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.lateCardiotox'),
              detail: t('clinicalTools.monitors.lateCardiotoxDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.pulmonaryFibrosis'),
              detail: t('clinicalTools.monitors.pulmonaryFibrosisDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.ribFractures'),
              detail: t('clinicalTools.monitors.ribFracturesDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.brachialPlexopathy'),
              detail: t('clinicalTools.monitors.brachialPlexopathyDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.secondaryCancer'),
              detail: t('clinicalTools.monitors.secondaryCancerDetail'),
              urgency: 'critical',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.postRtSchedule'),
          icon: 'activity',
          items: [
            { label: t('clinicalTools.monitors.visitM1'), detail: t('clinicalTools.monitors.visitM1Detail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.annualBilateralMammo'), detail: t('clinicalTools.monitors.annualBilateralMammoDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.cardiologyLeft'), detail: t('clinicalTools.monitors.cardiologyLeftDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.dexaIfMenoAi'), detail: t('clinicalTools.monitors.dexaIfMenoAiDetail'), urgency: 'routine' },
          ],
        },
      ],
    },

    // ── CDK4/6 INHIBITEURS ───────────────────────────────────────────────────
    {
      id: 'cdk46_palbociclib',
      name: t('clinicalTools.monitors.palboName'),
      colorHex: '#3B82F6',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeEachCycleD14'),
          icon: 'refresh-cw',
          items: [
            {
              label: t('clinicalTools.monitors.palboCbcNeutropenia'),
              detail: t('clinicalTools.monitors.palboNeutropeniaDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.thrombocytopenia'),
              detail: t('clinicalTools.monitors.palboPltDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.anemia'),
              detail: t('clinicalTools.monitors.palboAnemiaDetail'),
              urgency: 'routine',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.eachCycleClinical'),
          icon: 'activity',
          items: [
            {
              label: t('clinicalTools.monitors.partialAlopecia'),
              detail: t('clinicalTools.monitors.partialAlopeciaDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.fatigue'),
              detail: t('clinicalTools.monitors.palboFatigueDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.nauseaVomiting'),
              detail: t('clinicalTools.monitors.palboNauseaDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.stomatitis'),
              detail: t('clinicalTools.monitors.stomatitisDetail'),
              urgency: 'routine',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.interactionsBeforeStart'),
          icon: 'alert-triangle',
          items: [
            { label: t('clinicalTools.monitors.palboCyp3a4Inhibitors'), detail: t('clinicalTools.monitors.palboInhibitorsDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.cyp3a4Inducers'), detail: t('clinicalTools.monitors.palboInducersDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.stJohnsWort'), detail: t('clinicalTools.monitors.stJohnsWortDetail'), urgency: 'important' },
          ],
        },
      ],
    },
    {
      id: 'cdk46_ribociclib',
      name: t('clinicalTools.monitors.riboName'),
      colorHex: '#8B5CF6',
      schedule: [
        {
          timing: t('clinicalTools.monitors.beforeStartBaseline'),
          icon: 'shield',
          items: [
            { label: t('clinicalTools.monitors.ecgQtcBaseline'), detail: t('clinicalTools.monitors.ecgQtcBaselineDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.electrolytesKMgCa'), detail: t('clinicalTools.monitors.electrolytesKMgCaDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.cbcLftsBaseline'), urgency: 'important' },
            { label: t('clinicalTools.monitors.qtDrugsList'), detail: t('clinicalTools.monitors.qtDrugsListDetail'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.d14C1Qtc'),
          icon: 'heart',
          items: [
            { label: t('clinicalTools.monitors.ecgD14'), detail: t('clinicalTools.monitors.ecgD14Detail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.electrolytesD14'), urgency: 'critical' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.d1EachCycle'),
          icon: 'refresh-cw',
          items: [
            {
              label: t('clinicalTools.monitors.riboCbcNeutropenia'),
              detail: t('clinicalTools.monitors.riboNeutropeniaDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.lftsAltAst'),
              detail: t('clinicalTools.monitors.riboLftsDetail'),
              urgency: 'critical',
            },
            { label: t('clinicalTools.monitors.ecgD1Optional'), detail: t('clinicalTools.monitors.ecgD1OptionalDetail'), urgency: 'important' },
            { label: t('clinicalTools.monitors.electrolytesIfDiuretic'), urgency: 'important' },
          ],
        },
        {
          timing: t('clinicalTools.monitors.specificAeManagement'),
          icon: 'alert-triangle',
          items: [
            { label: t('clinicalTools.monitors.riboNausea'), detail: t('clinicalTools.monitors.riboNauseaDetail'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.riboAlopecia'), detail: t('clinicalTools.monitors.riboAlopeciaDetail'), urgency: 'routine' },
            { label: t('clinicalTools.monitors.riboFatigue'), detail: t('clinicalTools.monitors.riboFatigueDetail'), urgency: 'routine' },
          ],
        },
      ],
    },
    {
      id: 'cdk46_abemaciclib',
      name: t('clinicalTools.monitors.abemaName'),
      colorHex: '#F59E0B',
      schedule: [
        {
          timing: t('clinicalTools.monitors.abemaSchedule'),
          icon: 'refresh-cw',
          items: [
            {
              label: t('clinicalTools.monitors.abemaDiarrhea'),
              detail: t('clinicalTools.monitors.abemaDiarrheaDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.abemaCbc'),
              detail: t('clinicalTools.monitors.abemaNeutropeniaDetail'),
              urgency: 'important',
            },
            {
              label: t('clinicalTools.monitors.lftsAltAst'),
              detail: t('clinicalTools.monitors.abemaLftsDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.abemaVte'),
              detail: t('clinicalTools.monitors.abemaVteDetail'),
              urgency: 'critical',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.additionalAe'),
          icon: 'activity',
          items: [
            {
              label: t('clinicalTools.monitors.ild'),
              detail: t('clinicalTools.monitors.ildDetail'),
              urgency: 'critical',
            },
            {
              label: t('clinicalTools.monitors.abemaNausea'),
              detail: t('clinicalTools.monitors.abemaNauseaDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.abemaFatigue'),
              detail: t('clinicalTools.monitors.abemaFatigueDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.abemaAlopecia'),
              detail: t('clinicalTools.monitors.abemaAlopeciaDetail'),
              urgency: 'routine',
            },
            {
              label: t('clinicalTools.monitors.abemaInfection'),
              detail: t('clinicalTools.monitors.abemaInfectionDetail'),
              urgency: 'important',
            },
          ],
        },
        {
          timing: t('clinicalTools.monitors.drugInteractions'),
          icon: 'alert-triangle',
          items: [
            { label: t('clinicalTools.monitors.cyp3a4Inhibitors'), detail: t('clinicalTools.monitors.abemaInhibitorsDetail'), urgency: 'critical' },
            { label: t('clinicalTools.monitors.cyp3a4Inducers'), detail: t('clinicalTools.monitors.abemaInducersDetail'), urgency: 'critical' },
          ],
        },
      ],
    },
  ];
}

// ══ PROGNOSIS ESTIMATOR ════════════════════════════════════════════════════

export interface PrognosisEntry {
  os5: number;
  os10: number;
  dfs5: number;
  dfs10: number;
}

export type ProgStage = 'I' | 'II' | 'III' | 'IV';
export type ProgSubtype = 'luminal_a' | 'luminal_b_her2_neg' | 'luminal_b_her2_pos' | 'her2_enriched' | 'triple_negative';

const TABLE: Record<ProgStage, Record<ProgSubtype, PrognosisEntry>> = {
  I: {
    luminal_a:         { os5: 99, os10: 96, dfs5: 98, dfs10: 92 },
    luminal_b_her2_neg: { os5: 97, os10: 90, dfs5: 94, dfs10: 84 },
    luminal_b_her2_pos: { os5: 97, os10: 89, dfs5: 93, dfs10: 82 },
    her2_enriched:      { os5: 97, os10: 88, dfs5: 93, dfs10: 80 },
    triple_negative:    { os5: 93, os10: 83, dfs5: 89, dfs10: 78 },
  },
  II: {
    luminal_a:         { os5: 89, os10: 80, dfs5: 84, dfs10: 73 },
    luminal_b_her2_neg: { os5: 83, os10: 69, dfs5: 76, dfs10: 62 },
    luminal_b_her2_pos: { os5: 84, os10: 70, dfs5: 77, dfs10: 63 },
    her2_enriched:      { os5: 83, os10: 68, dfs5: 75, dfs10: 60 },
    triple_negative:    { os5: 79, os10: 63, dfs5: 71, dfs10: 54 },
  },
  III: {
    luminal_a:         { os5: 73, os10: 58, dfs5: 65, dfs10: 49 },
    luminal_b_her2_neg: { os5: 65, os10: 48, dfs5: 55, dfs10: 38 },
    luminal_b_her2_pos: { os5: 67, os10: 50, dfs5: 57, dfs10: 40 },
    her2_enriched:      { os5: 65, os10: 48, dfs5: 55, dfs10: 38 },
    triple_negative:    { os5: 61, os10: 42, dfs5: 49, dfs10: 30 },
  },
  IV: {
    luminal_a:         { os5: 32, os10: 10, dfs5: 0, dfs10: 0 },
    luminal_b_her2_neg: { os5: 26, os10: 7,  dfs5: 0, dfs10: 0 },
    luminal_b_her2_pos: { os5: 29, os10: 9,  dfs5: 0, dfs10: 0 },
    her2_enriched:      { os5: 27, os10: 8,  dfs5: 0, dfs10: 0 },
    triple_negative:    { os5: 20, os10: 4,  dfs5: 0, dfs10: 0 },
  },
};

export function getPrognosis(stage: ProgStage, subtype: ProgSubtype): PrognosisEntry {
  return TABLE[stage][subtype];
}

/** Translation keys; resolve with t(). */
export const PROG_STAGE_LABEL_KEYS: Record<ProgStage, string> = {
  I: 'clinicalTools.stage.I',
  II: 'clinicalTools.stage.II',
  III: 'clinicalTools.stage.III',
  IV: 'clinicalTools.stage.IV',
};

/** Translation keys (shared subtypes.* labels); resolve with t(). */
export const PROG_SUBTYPE_LABEL_KEYS: Record<ProgSubtype, string> = {
  luminal_a: 'subtypes.luminal_a',
  luminal_b_her2_neg: 'subtypes.luminal_b_her2_neg',
  luminal_b_her2_pos: 'subtypes.luminal_b_her2_pos',
  her2_enriched: 'subtypes.her2_enriched',
  triple_negative: 'subtypes.triple_negative',
};

export const PROG_SUBTYPE_COLORS: Record<ProgSubtype, string> = {
  luminal_a: '#22C55E',
  luminal_b_her2_neg: '#F59E0B',
  luminal_b_her2_pos: '#F97316',
  her2_enriched: '#8B5CF6',
  triple_negative: '#EF4444',
};
