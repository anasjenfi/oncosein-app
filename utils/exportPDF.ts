import { Platform, Share } from 'react-native';
import type { SavedCase } from '@/context/PatientContext';
import type { ClinicalResult } from '@/constants/clinical';

type T = (key: string) => string;

/**
 * Generate a simple QR code as SVG string using data URI.
 * Uses a 21x21 QR pattern for short URLs/data.
 */
function generateQRCodeSVG(data: string): string {
  // For medical reports, encode a short summary with patient ref + date hash
  const encoded = encodeURIComponent(data).substring(0, 80);
  // Use Google Chart API QR code generator (reliable, no external dep needed)
  const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chs=120x120&chld=M|0&chl=${encoded}`;
  return `<img src="${qrUrl}" width="100" height="100" style="border-radius:8px;" alt="QR Code" />`;
}

// Colors are data (not localized). Subtype labels reuse the shared `subtypes.*`
// namespace; the other label sets live under `exportPdf.*`.
const SUB_COLORS: Record<string, string> = {
  luminal_a: '#22C55E',
  luminal_b_her2_neg: '#F59E0B',
  luminal_b_her2_pos: '#F97316',
  her2_enriched: '#8B5CF6',
  triple_negative: '#EF4444',
};
const TREAT_COLORS: Record<string, string> = {
  surgery: '#1A7B6E',
  chemo: '#8B5CF6',
  radio: '#F59E0B',
  hormone: '#EC4899',
  targeted: '#3B82F6',
  immuno: '#06B6D4',
  supportive: '#6B7280',
};
const PHASE_COLORS: Record<string, string> = {
  treatment: '#8B5CF6',
  early: '#F59E0B',
  mid: '#3B82F6',
  late: '#1A7B6E',
  longterm: '#6B7280',
};
const URGENCY_COLORS: Record<string, string> = {
  urgent: '#EF4444',
  semi_urgent: '#F59E0B',
  routine: '#22C55E',
};

const SUB_KEYS = ['luminal_a', 'luminal_b_her2_neg', 'luminal_b_her2_pos', 'her2_enriched', 'triple_negative'];
const TREAT_KEYS = ['surgery', 'chemo', 'radio', 'hormone', 'targeted', 'immuno', 'supportive'];
const CAT_KEYS = ['imaging', 'biology', 'pathology', 'cardio', 'genetics', 'fertility'];
const URGENCY_KEYS = ['urgent', 'semi_urgent', 'routine'];

const subLabel = (s: string | null | undefined, t: T): string | null =>
  s && SUB_KEYS.includes(s) ? t('subtypes.' + s) : null;
const subColor = (s: string | null | undefined): string =>
  (s && SUB_COLORS[s]) || '#6B7280';
const treatLabel = (ty: string, t: T): string =>
  TREAT_KEYS.includes(ty) ? t('exportPdf.treat.' + ty) : ty;
const catLabel = (c: string, t: T): string =>
  CAT_KEYS.includes(c) ? t('exportPdf.cat.' + c) : c;
const urgencyLabel = (u: string, t: T): string =>
  URGENCY_KEYS.includes(u) ? t('exportPdf.urgency.' + u) : u;

function fmtDate(ds: string, t: T) {
  return new Date(ds).toLocaleDateString(t('exportPdf.dateLocale'), { day: '2-digit', month: 'long', year: 'numeric' });
}
function hex(col: string, alpha: string) {
  return col + alpha;
}

export function generateReportHTML(sc: SavedCase, result: ClinicalResult, t: T): string {
  const sLabel = subLabel(result.molecularSubtype, t);
  const sColor = subColor(result.molecularSubtype);
  const now = new Date().toLocaleString(t('exportPdf.dateLocale'), { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const badgesHtml = `
    ${sLabel ? `<span style="display:inline-flex;align-items:center;background:${sColor}18;border:1px solid ${sColor}40;border-radius:20px;padding:4px 12px;margin-right:8px;margin-bottom:6px;">
      <span style="width:8px;height:8px;border-radius:50%;background:${sColor};display:inline-block;margin-right:6px;"></span>
      <span style="font-size:12px;font-weight:600;color:${sColor};">${sLabel}${result.stage ? ` — ${result.stage}` : ''}</span>
    </span>` : ''}
    ${result.brcaPositive ? `<span style="display:inline-flex;align-items:center;background:#8B5CF618;border:1px solid #8B5CF640;border-radius:20px;padding:4px 12px;margin-right:8px;margin-bottom:6px;">
      <span style="font-size:12px;font-weight:700;color:#8B5CF6;">⌥ ${t('exportPdf.badge.brca')}</span>
    </span>` : ''}
    ${result.youngPatientRisk ? `<span style="display:inline-flex;align-items:center;background:#EF444418;border:1px solid #EF444440;border-radius:20px;padding:4px 12px;margin-right:8px;margin-bottom:6px;">
      <span style="font-size:12px;font-weight:700;color:#EF4444;">⚠ ${t('exportPdf.badge.highRisk')}</span>
    </span>` : ''}
    ${result.multidisciplinaryRequired ? `<span style="display:inline-flex;align-items:center;background:#EC489918;border:1px solid #EC489940;border-radius:20px;padding:4px 12px;margin-bottom:6px;">
      <span style="font-size:12px;font-weight:700;color:#EC4899;">${t('exportPdf.badge.rcpRequired')}</span>
    </span>` : ''}
  `;

  const examsHtml = result.additionalExams.length > 0 ? `
    <div class="section">
      <div class="section-title">${t('exportPdf.sec.exams')}</div>
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr style="background:#F9FAFB;">
            <th style="text-align:left;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.exam')}</th>
            <th style="text-align:left;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.indication')}</th>
            <th style="text-align:center;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.category')}</th>
            <th style="text-align:center;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.urgency')}</th>
          </tr>
        </thead>
        <tbody>
          ${result.additionalExams.map((e, i) => `
            <tr style="background:${i % 2 === 0 ? 'white' : '#F9FAFB'};">
              <td style="padding:8px 10px;font-size:11px;font-weight:600;color:#111827;border-bottom:1px solid #F3F4F6;">${e.name}</td>
              <td style="padding:8px 10px;font-size:11px;color:#374151;border-bottom:1px solid #F3F4F6;">${e.indication}</td>
              <td style="padding:8px 10px;text-align:center;border-bottom:1px solid #F3F4F6;">
                <span style="font-size:10px;background:#F3F4F6;border-radius:10px;padding:2px 8px;color:#374151;">${catLabel(e.category, t)}</span>
              </td>
              <td style="padding:8px 10px;text-align:center;border-bottom:1px solid #F3F4F6;">
                <span style="font-size:10px;font-weight:600;color:${URGENCY_COLORS[e.urgency]};">${urgencyLabel(e.urgency, t)}</span>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  ` : '';

  const treatmentHtml = result.treatmentPlan.length > 0 ? `
    <div class="section">
      <div class="section-title">${t('exportPdf.sec.plan')}</div>
      <div style="font-size:10px;color:#6B7280;margin-bottom:10px;">${t('result.sequenceNote')}</div>
      ${result.treatmentPlan.map((item, i) => {
        const tc = TREAT_COLORS[item.type] ?? '#6B7280';
        const tl = treatLabel(item.type, t);
        return `
          <div style="display:flex;margin-bottom:12px;align-items:stretch;">
            <div style="display:flex;flex-direction:column;align-items:center;width:32px;margin-right:10px;flex-shrink:0;">
              <div style="width:26px;height:26px;border-radius:50%;background:${i === 0 ? tc : 'white'};border:2px solid ${tc};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:${i === 0 ? 'white' : tc};">${i + 1}</div>
              ${i < result.treatmentPlan.length - 1 ? `<div style="width:2px;flex:1;min-height:12px;background:${tc}30;margin-top:4px;"></div>` : ''}
            </div>
            <div style="flex:1;border:1px solid ${hex(tc, '30')};border-radius:10px;overflow:hidden;">
              ${i === 0 ? `<div style="background:${hex(tc, '12')};border-bottom:1px solid ${hex(tc, '25')};padding:5px 12px;display:flex;align-items:center;"><span style="width:5px;height:5px;border-radius:50%;background:${tc};display:inline-block;margin-right:6px;"></span><span style="font-size:10px;font-weight:600;color:${tc};letter-spacing:0.5px;">${t('exportPdf.priority')}</span></div>` : `<div style="background:#F9FAFB;border-bottom:1px solid #E5E7EB;padding:4px 12px;"><span style="font-size:10px;color:#9CA3AF;">${t('exportPdf.step')} ${i + 1}</span></div>`}
              <div style="padding:10px 12px;background:${hex(tc, '08')};">
                <div style="font-size:10px;font-weight:600;color:${tc};text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px;">${tl}</div>
                <div style="font-size:12px;font-weight:600;color:#111827;margin-bottom:8px;">${item.title}</div>
                ${item.details.map(d => `<div style="display:flex;align-items:flex-start;margin-bottom:5px;"><span style="width:4px;height:4px;border-radius:50%;background:${tc};display:inline-block;margin-top:5px;margin-right:8px;flex-shrink:0;"></span><span style="font-size:11px;color:#374151;line-height:1.6;">${d}</span></div>`).join('')}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  ` : '';

  const followUpHtml = result.followUpSchedule && result.followUpSchedule.length > 0 ? `
    <div class="section page-break-before">
      <div class="section-title">${t('exportPdf.sec.followUpDoctor')}</div>
      ${result.followUpSchedule.map(p => {
        const pc = PHASE_COLORS[p.phase] ?? '#6B7280';
        return `
          <div style="border:1px solid ${hex(pc, '30')};border-radius:10px;overflow:hidden;margin-bottom:10px;">
            <div style="background:${hex(pc, '0D')};border-bottom:1px solid ${hex(pc, '25')};padding:8px 12px;display:flex;align-items:center;">
              <span style="width:9px;height:9px;border-radius:50%;background:${pc};display:inline-block;margin-right:8px;flex-shrink:0;"></span>
              <div>
                <span style="font-size:12px;font-weight:700;color:#111827;">${p.period}</span>
                <span style="font-size:10px;font-weight:500;color:${pc};margin-left:10px;">${p.interval}</span>
              </div>
            </div>
            <div style="padding:10px 12px;">
              ${p.doctorTasks.map(task => `<div style="display:flex;align-items:flex-start;margin-bottom:5px;"><span style="width:4px;height:4px;border-radius:50%;background:#1A7B6E;display:inline-block;margin-top:5px;margin-right:8px;flex-shrink:0;"></span><span style="font-size:11px;color:#374151;line-height:1.6;">${task}</span></div>`).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="section">
      <div class="section-title">${t('exportPdf.sec.followUpPatient')}</div>
      ${result.followUpSchedule.map(p => {
        const pc = PHASE_COLORS[p.phase] ?? '#6B7280';
        return `
          <div style="border:1px solid ${hex(pc, '30')};border-radius:10px;overflow:hidden;margin-bottom:10px;">
            <div style="background:${hex(pc, '0D')};border-bottom:1px solid ${hex(pc, '25')};padding:8px 12px;display:flex;align-items:center;">
              <span style="width:9px;height:9px;border-radius:50%;background:${pc};display:inline-block;margin-right:8px;flex-shrink:0;"></span>
              <div>
                <span style="font-size:12px;font-weight:700;color:#111827;">${p.period}</span>
                <span style="font-size:10px;font-weight:500;color:${pc};margin-left:10px;">${p.interval}</span>
              </div>
            </div>
            <div style="padding:10px 12px;">
              ${p.patientAlerts.map(task => `<div style="display:flex;align-items:flex-start;margin-bottom:5px;"><span style="width:4px;height:4px;border-radius:50%;background:#EC4899;display:inline-block;margin-top:5px;margin-right:8px;flex-shrink:0;"></span><span style="font-size:11px;color:#374151;line-height:1.6;">${task}</span></div>`).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  ` : '';

  const notesHtml = result.notes.length > 0 ? `
    <div class="section">
      <div class="section-title">${t('exportPdf.sec.notes')}</div>
      <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:12px 16px;">
        ${result.notes.map(n => `<div style="display:flex;align-items:flex-start;margin-bottom:7px;"><span style="color:#3B82F6;font-size:14px;line-height:1;margin-right:8px;flex-shrink:0;">ℹ</span><span style="font-size:11px;color:#1E40AF;line-height:1.6;">${n}</span></div>`).join('')}
      </div>
    </div>
  ` : '';

  return `<!DOCTYPE html>
<html lang="${t('exportPdf.htmlLang')}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t('exportPdf.reportTitle')} — ${sc.patientRef}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #111827; background: #F3F4F6; font-size: 12px; line-height: 1.5; }
    .page { max-width: 820px; margin: 0 auto; background: white; padding: 36px 40px; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 11px; font-weight: 700; color: #1A7B6E; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid #1A7B6E20; }
    .print-btn { position: fixed; top: 16px; right: 16px; background: #1A7B6E; color: white; border: none; border-radius: 10px; padding: 10px 20px; font-size: 13px; font-family: inherit; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(26,123,110,0.3); z-index: 999; }
    .print-btn:hover { background: #15665c; }
    @media print {
      body { background: white; }
      .print-btn { display: none !important; }
      .page { padding: 0; max-width: 100%; }
      .page-break-before { page-break-before: always; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    @media screen {
      body { padding: 24px 0 48px; }
    }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨&nbsp; ${t('exportPdf.printButton')}</button>
  <div class="page">

    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #1A7B6E;padding-bottom:16px;margin-bottom:24px;">
      <div>
        <div style="font-size:22px;font-weight:700;color:#1A7B6E;letter-spacing:-0.5px;">OncoSein</div>
        <div style="font-size:10px;color:#6B7280;margin-top:3px;">${t('exportPdf.brandTagline')}</div>
        <div style="font-size:9px;color:#9CA3AF;margin-top:2px;font-style:italic;">${t('exportPdf.brandRef')}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:17px;font-weight:700;color:#111827;">${sc.patientRef}</div>
        <div style="font-size:11px;color:#6B7280;margin-top:3px;">${fmtDate(sc.date, t)}</div>
        <div style="font-size:9px;color:#9CA3AF;margin-top:2px;">${t('exportPdf.generatedOn')} ${now}</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t('exportPdf.sec.summary')}</div>
      <div style="margin-bottom:12px;">${badgesHtml}</div>
      ${result.imagingManagement ? `
        <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:12px 14px;margin-top:8px;">
          <div style="font-size:10px;font-weight:600;color:#3B82F6;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">${t('exportPdf.management')}</div>
          <div style="font-size:12px;color:#1E40AF;">${result.imagingManagement}</div>
          ${result.followUpRecommendation ? `<div style="font-size:11px;color:#6B7280;margin-top:4px;">${result.followUpRecommendation}</div>` : ''}
        </div>
      ` : ''}
    </div>

    ${examsHtml}
    ${treatmentHtml}
    ${followUpHtml}
    ${notesHtml}

    <div style="background:#F9FAFB;border-radius:10px;padding:10px 14px;border:1px solid #E5E7EB;margin-top:8px;">
      <span style="font-size:9px;color:#9CA3AF;line-height:1.6;">${result.reference}</span>
    </div>

    <div style="margin-top:16px;padding:10px 14px;background:#FEF2F2;border:1px solid #FECACA;border-radius:10px;">
      <span style="font-size:9px;color:#B91C1C;font-style:italic;">⚠ ${t('exportPdf.disclaimer')}</span>
    </div>

  </div>
</body>
</html>`;
}

// ─── RCP (Réunion de Concertation Pluridisciplinaire) structured report ───

export function generateRCPHTML(sc: SavedCase, result: ClinicalResult, t: T): string {
  const sLabel = subLabel(result.molecularSubtype, t);
  const sColor = subColor(result.molecularSubtype);
  const now = new Date().toLocaleString(t('exportPdf.dateLocale'), { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const qrCode = generateQRCodeSVG(`OncoSein-RCP-${sc.patientRef}-${sc.date.substring(0,10)}`);

  const rcpHeader = `
    <div style="border:2px solid #1A7B6E;border-radius:12px;padding:16px 20px;margin-bottom:24px;background:#F0FDFA;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <div style="font-size:12px;font-weight:700;color:#1A7B6E;letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;">✈ ${t('exportPdf.rcp.header')}</div>
          <div style="font-size:18px;font-weight:700;color:#111827;">${sc.patientRef}</div>
          <div style="font-size:11px;color:#6B7280;margin-top:3px;">${t('exportPdf.rcp.evalDate')} ${fmtDate(sc.date, t)} · ${t('exportPdf.generatedOn')} ${now}</div>
        </div>
        <div style="text-align:center;">
          ${qrCode}
          <div style="font-size:8px;color:#9CA3AF;margin-top:4px;">${t('exportPdf.rcp.scanToShare')}</div>
        </div>
      </div>
    </div>
  `;

  const rcpSummary = `
    <div class="section">
      <div class="section-title">${t('exportPdf.rcp.sec1')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        ${sLabel ? `<span style="background:${sColor}18;border:1px solid ${sColor}40;border-radius:20px;padding:4px 12px;font-size:12px;font-weight:600;color:${sColor};">${sLabel}${result.stage ? ` — ${result.stage}` : ''}</span>` : ''}
        ${result.brcaPositive ? `<span style="background:#8B5CF618;border:1px solid #8B5CF640;border-radius:20px;padding:4px 12px;font-size:12px;font-weight:700;color:#8B5CF6;">⌖ ${t('exportPdf.badge.brca')}</span>` : ''}
        ${result.youngPatientRisk ? `<span style="background:#EF444418;border:1px solid #EF444440;border-radius:20px;padding:4px 12px;font-size:12px;font-weight:700;color:#EF4444;">⚠ ${t('exportPdf.badge.under40')}</span>` : ''}
      </div>
      ${result.imagingManagement ? `
        <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:10px 14px;">
          <div style="font-size:10px;font-weight:600;color:#3B82F6;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:3px;">${t('exportPdf.managementRcp')}</div>
          <div style="font-size:12px;color:#1E40AF;">${result.imagingManagement}</div>
        </div>
      ` : ''}
    </div>
  `;

  const rcpExams = result.additionalExams.length > 0 ? `
    <div class="section">
      <div class="section-title">${t('exportPdf.rcp.sec2')}</div>
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr style="background:#F9FAFB;">
            <th style="text-align:left;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.exam')}</th>
            <th style="text-align:left;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.indication')}</th>
            <th style="text-align:center;padding:7px 10px;font-size:10px;color:#6B7280;font-weight:600;border-bottom:1px solid #E5E7EB;">${t('exportPdf.th.urgency')}</th>
          </tr>
        </thead>
        <tbody>
          ${result.additionalExams.map((e, i) => `
            <tr style="background:${i % 2 === 0 ? 'white' : '#F9FAFB'};">
              <td style="padding:8px 10px;font-size:11px;font-weight:600;color:#111827;border-bottom:1px solid #F3F4F6;">${e.name}</td>
              <td style="padding:8px 10px;font-size:11px;color:#374151;border-bottom:1px solid #F3F4F6;">${e.indication}</td>
              <td style="padding:8px 10px;text-align:center;border-bottom:1px solid #F3F4F6;">
                <span style="font-size:10px;font-weight:600;color:${URGENCY_COLORS[e.urgency]};">${urgencyLabel(e.urgency, t)}</span>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  ` : '';

  const rcpPlan = result.treatmentPlan.length > 0 ? `
    <div class="section">
      <div class="section-title">${t('exportPdf.rcp.sec3')}</div>
      ${result.treatmentPlan.map((item, i) => {
        const tc = TREAT_COLORS[item.type] ?? '#6B7280';
        const tl = treatLabel(item.type, t);
        return `
          <div style="border:1px solid ${hex(tc, '30')};border-radius:10px;overflow:hidden;margin-bottom:12px;">
            <div style="background:${hex(tc, '12')};border-bottom:1px solid ${hex(tc, '25')};padding:8px 12px;display:flex;align-items:center;">
              <span style="width:6px;height:6px;border-radius:50%;background:${tc};display:inline-block;margin-right:8px;"></span>
              <span style="font-size:10px;font-weight:600;color:${tc};letter-spacing:0.5px;">${t('exportPdf.stepUpper')} ${i + 1} — ${tl.toUpperCase()}</span>
            </div>
            <div style="padding:10px 12px;">
              <div style="font-size:12px;font-weight:600;color:#111827;margin-bottom:6px;">${item.title}</div>
              ${item.details.map(d => `<div style="display:flex;align-items:flex-start;margin-bottom:4px;"><span style="width:4px;height:4px;border-radius:50%;background:${tc};display:inline-block;margin-top:5px;margin-right:8px;flex-shrink:0;"></span><span style="font-size:11px;color:#374151;line-height:1.5;">${d}</span></div>`).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  ` : '';

  const rcpFooter = `
    <div class="section">
      <div class="section-title">${t('exportPdf.rcp.sec4')}</div>
      <div style="border:1px dashed #1A7B6E;border-radius:10px;padding:14px;background:#F0FDFA;">
        <div style="font-size:11px;color:#1A7B6E;font-weight:600;margin-bottom:6px;">${t('exportPdf.rcp.checkboxes')}</div>
        <div style="font-size:10px;color:#6B7280;line-height:1.6;">
          <b>${t('exportPdf.rcp.participantsLabel')}</b> ${t('exportPdf.rcp.participants')}<br/>
          <b>${t('exportPdf.rcp.dateLabel')}</b> ________________ &nbsp;&nbsp; <b>${t('exportPdf.rcp.signatureLabel')}</b> ________________
        </div>
      </div>
    </div>

    <div style="background:#F9FAFB;border-radius:10px;padding:10px 14px;border:1px solid #E5E7EB;margin-top:8px;">
      <span style="font-size:9px;color:#9CA3AF;line-height:1.6;">${result.reference}</span>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="${t('exportPdf.htmlLang')}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t('exportPdf.rcpTitle')} — ${sc.patientRef}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #111827; background: #F3F4F6; font-size: 12px; line-height: 1.5; }
    .page { max-width: 820px; margin: 0 auto; background: white; padding: 36px 40px; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 11px; font-weight: 700; color: #1A7B6E; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid #1A7B6E20; }
    .print-btn { position: fixed; top: 16px; right: 16px; background: #1A7B6E; color: white; border: none; border-radius: 10px; padding: 10px 20px; font-size: 13px; font-family: inherit; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(26,123,110,0.3); z-index: 999; }
    .print-btn:hover { background: #15665c; }
    @media print {
      body { background: white; }
      .print-btn { display: none !important; }
      .page { padding: 0; max-width: 100%; }
      .page-break-before { page-break-before: always; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    @media screen {
      body { padding: 24px 0 48px; }
    }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨&nbsp; ${t('exportPdf.printButton')}</button>
  <div class="page">
    ${rcpHeader}
    ${rcpSummary}
    ${rcpExams}
    ${rcpPlan}
    ${rcpFooter}
  </div>
</body>
</html>`;
}

export async function exportCaseAsPDF(sc: SavedCase, result: ClinicalResult, t: T): Promise<void> {
  if (Platform.OS !== 'web') {
    return;
  }
  const html = generateReportHTML(sc, result, t);
  const win = window.open('', '_blank');
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

export async function exportRCPAsPDF(sc: SavedCase, result: ClinicalResult, t: T): Promise<void> {
  if (Platform.OS !== 'web') {
    return;
  }
  const html = generateRCPHTML(sc, result, t);
  const win = window.open('', '_blank');
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

function line(char: string, len = 42) {
  return char.repeat(len);
}
function section(title: string) {
  return `\n${line('━')} ${title} ${line('━', Math.max(0, 40 - title.length))}\n`;
}

export function generateReportText(sc: SavedCase, result: ClinicalResult, t: T): string {
  const sLabel = subLabel(result.molecularSubtype, t);
  const dateStr = fmtDate(sc.date, t);
  const now = new Date().toLocaleString(t('exportPdf.dateLocale'), { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const lines: string[] = [];

  lines.push(line('═'));
  lines.push('   ' + t('exportPdf.text.reportHeader'));
  lines.push(line('═'));
  lines.push('');
  lines.push(`${t('exportPdf.text.patient')} : ${sc.patientRef}`);
  lines.push(`${t('exportPdf.text.date')} : ${dateStr}`);
  lines.push(`${t('exportPdf.generatedOn')} : ${now}`);

  lines.push(section(t('exportPdf.text.secSummary')));
  if (sLabel) lines.push(`${t('exportPdf.text.subtype')} : ${sLabel}${result.stage ? `  |  ${result.stage}` : ''}`);
  if (result.brcaPositive) lines.push(t('exportPdf.text.brcaLine'));
  if (result.youngPatientRisk) lines.push(t('exportPdf.text.youngLine'));
  if (result.multidisciplinaryRequired) lines.push(t('exportPdf.text.rcpLine'));
  if (result.imagingManagement) {
    lines.push('');
    lines.push(`${t('exportPdf.text.conduite')} : ${result.imagingManagement}`);
    if (result.followUpRecommendation) lines.push(`${t('exportPdf.text.suivi')} : ${result.followUpRecommendation}`);
  }

  if (result.additionalExams.length > 0) {
    lines.push(section(t('exportPdf.text.secExams')));
    const byUrgency: Record<string, typeof result.additionalExams> = {};
    for (const e of result.additionalExams) {
      (byUrgency[e.urgency] ??= []).push(e);
    }
    for (const [urg, exams] of Object.entries(byUrgency)) {
      lines.push(`[${urgencyLabel(urg, t)}]`);
      for (const e of exams) {
        lines.push(`• ${e.name}`);
        lines.push(`  → ${e.indication}`);
      }
      lines.push('');
    }
  }

  if (result.treatmentPlan.length > 0) {
    lines.push(section(t('exportPdf.text.secPlan')));
    result.treatmentPlan.forEach((item, i) => {
      const tl = treatLabel(item.type, t);
      lines.push(`${t('exportPdf.step')} ${i + 1} — ${tl.toUpperCase()}`);
      lines.push(item.title);
      for (const d of item.details) {
        lines.push(`  • ${d}`);
      }
      lines.push('');
    });
  }

  if (result.followUpSchedule && result.followUpSchedule.length > 0) {
    lines.push(section(t('exportPdf.text.secFollowDoctor')));
    for (const p of result.followUpSchedule) {
      lines.push(`[ ${p.period}  |  ${p.interval} ]`);
      for (const task of p.doctorTasks) {
        lines.push(`  • ${task}`);
      }
      lines.push('');
    }

    lines.push(section(t('exportPdf.text.secFollowPatient')));
    for (const p of result.followUpSchedule) {
      lines.push(`[ ${p.period}  |  ${p.interval} ]`);
      for (const task of p.patientAlerts) {
        lines.push(`  • ${task}`);
      }
      lines.push('');
    }
  }

  if (result.notes.length > 0) {
    lines.push(section(t('exportPdf.text.secNotes')));
    for (const n of result.notes) {
      lines.push(`ℹ ${n}`);
    }
    lines.push('');
  }

  lines.push(line('─'));
  lines.push(result.reference);
  lines.push('');
  lines.push(t('exportPdf.text.disclaimer1'));
  lines.push(t('exportPdf.text.disclaimer2'));
  lines.push(line('─'));

  return lines.join('\n');
}

export async function shareCase(sc: SavedCase, result: ClinicalResult, t: T): Promise<void> {
  if (Platform.OS === 'web') return;

  const html = generateReportHTML(sc, result, t);
  const reportTitle = `${t('exportPdf.reportTitle')} — ${sc.patientRef}`;
  const shareTitle = `${t('exportPdf.share')} — ${sc.patientRef}`;

  try {
    const Print = await import('expo-print');
    const Sharing = await import('expo-sharing');

    const { uri } = await Print.printToFileAsync({ html, base64: false });

    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: reportTitle,
        UTI: 'com.adobe.pdf',
      });
    } else {
      const text = generateReportText(sc, result, t);
      await Share.share(
        { title: reportTitle, message: text },
        { dialogTitle: shareTitle }
      );
    }
  } catch {
    const text = generateReportText(sc, result, t);
    await Share.share(
      { title: reportTitle, message: text },
      { dialogTitle: shareTitle }
    );
  }
}
