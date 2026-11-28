import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileText,
  ShieldAlert,
  Clock,
} from 'lucide-react';
import { DEMO_LAB_REPORTS, AssayStatus, DigitalLabReport } from '../data/mockData';

export function downloadDemoReportText(report: DigitalLabReport) {
  const lines = [
    '====================================================================',
    'FOODSAFE BD — DIGITAL LABORATORY REPORT (DEMO DATA PROTOTYPE)',
    'Notice: Simulated prototype record for demonstration only.',
    '====================================================================',
    `Sample ID:             ${report.sampleId}`,
    `Sample Type:           ${report.sampleType}`,
    `Sample Source:         ${report.sampleSource}`,
    `Testing Date:          ${report.testingDate}`,
    `Service Category:      ${report.serviceCategory}`,
    `Verification Status:   ${report.verificationStatus}`,
    `Partner Facility:      ${report.partnerLabLabel}`,
    `Overall Assessment:    ${report.overallStatus}`,
    '',
    'TESTS PERFORMED & RESULTS (DEMO DATA):',
    '--------------------------------------------------------------------',
    ...report.testsPerformed.map(
      (row) =>
        `- ${row.parameter} (${row.method})\n  Result: ${row.result} ${row.unit} | Reference Limit: ${row.referenceLimit} | Status: ${row.status}`
    ),
    '',
    'INTERPRETATION NOTE:',
    report.summaryNote,
    '',
    'CHAIN OF CUSTODY LOG:',
    ...report.custodyTrail.map(
      (step) => `- [${step.timestamp}] ${step.step} (${step.location})`
    ),
    '====================================================================',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${report.sampleId}_DEMO_REPORT.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const StatusLabel: React.FC<{ status: AssayStatus }> = ({ status }) => {
  if (status === 'Within Limit') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#065f46] bg-[#e8f5ee] px-2.5 py-1 rounded-md whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" />
        Within Limit
      </span>
    );
  }
  if (status === 'Elevated') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#92400e] bg-[#fef3c7] px-2.5 py-1 rounded-md whitespace-nowrap">
        <AlertTriangle className="w-3.5 h-3.5 text-[#d97706]" />
        Elevated
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] bg-[#fff1f2] px-2.5 py-1 rounded-md whitespace-nowrap">
      <ShieldAlert className="w-3.5 h-3.5 text-[#e11d48]" />
      Flagged
    </span>
  );
};

export const LabReportDemoSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DEMO_LAB_REPORTS[0].sampleId);
  const activeReport =
    DEMO_LAB_REPORTS.find((r) => r.sampleId === selectedId) ?? DEMO_LAB_REPORTS[0];

  return (
    <section id="lab-report" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#0284c7] uppercase tracking-wider mb-2">
              Digital Laboratory Report · Interactive Preview
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#002318] text-balance">
              Transparent Digital Reporting With Clear Reference Limits
            </h2>
            <p className="text-sm sm:text-base text-[#414844] mt-3">
              Inspect how households and restaurants view quantitative assay values, reference
              benchmarks, and chain-of-custody verification online.
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadDemoReportText(activeReport)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0f392b] bg-[#e8f5ee] hover:bg-[#d7efe2] border border-[#10b981]/40 rounded-lg transition-colors self-start lg:self-auto whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Demo Report ({activeReport.sampleId})
          </button>
        </div>

        {/* Mandatory Explicit DEMO DATA Banner */}
        <div className="mb-6 rounded-xl bg-[#f0f8ff] border border-[#93ccff] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#003554]">
            <FileText className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span>
              <strong>DEMO DATA ONLY:</strong> All sample IDs, analytical measurements, and
              partner verification labels below are illustrative prototype examples—not actual
              laboratory findings.
            </span>
          </div>
          <span className="font-mono text-xs text-[#0284c7] shrink-0">PROTOTYPE RECORD</span>
        </div>

        {/* Sample Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Select demo laboratory report"
          className="flex flex-wrap gap-2 mb-6"
        >
          {DEMO_LAB_REPORTS.map((report) => {
            const active = report.sampleId === activeReport.sampleId;
            return (
              <button
                key={report.sampleId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(report.sampleId)}
                className={`px-4 py-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0f392b] text-white border-[#0f392b]'
                    : 'bg-[#f7f9fb] text-[#191c1e] border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-mono text-xs opacity-80">{report.sampleId}</div>
                <div className="text-sm font-semibold whitespace-nowrap">
                  {report.sampleType.split('(')[0].trim()}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Report Card (Single-level crisp border) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          {/* Top Metadata Grid */}
          <div className="bg-[#f7f9fb] border-b border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div>
              <div className="text-xs text-slate-500">Sample ID</div>
              <div className="font-mono text-base font-semibold text-[#002318] mt-1 tabular-nums">
                {activeReport.sampleId}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Demo Identifier</div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Sample Type</div>
              <div className="text-sm font-semibold text-[#191c1e] mt-1">
                {activeReport.sampleType}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{activeReport.sampleSource}</div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Testing Date</div>
              <div className="font-mono text-sm font-semibold text-[#191c1e] mt-1 tabular-nums">
                {activeReport.testingDate}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{activeReport.serviceCategory}</div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Lab Verification Status</div>
              <div className="text-sm font-semibold text-[#006c49] mt-1">
                {activeReport.verificationStatus}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{activeReport.partnerLabLabel}</div>
            </div>

            <div className="sm:text-left lg:text-right">
              <div className="text-xs text-slate-500 mb-1.5">Overall Demo Result</div>
              <StatusLabel status={activeReport.overallStatus} />
            </div>
          </div>

          {/* Tests Performed Table + Chain of Custody */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Assay Results Table */}
            <div className="lg:col-span-8 p-6 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-[#002318]">
                  Tests Performed &amp; Quantitative Readings (Demo Data)
                </h3>
                <span className="font-mono text-xs text-slate-500">
                  {activeReport.testsPerformed.length} Assays
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-2.5 pr-4">Parameter</th>
                      <th className="py-2.5 px-3">Method</th>
                      <th className="py-2.5 px-3 text-right">Result</th>
                      <th className="py-2.5 px-3 text-right">Reference Limit</th>
                      <th className="py-2.5 pl-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {activeReport.testsPerformed.map((row) => (
                      <tr key={row.parameter} className="hover:bg-[#f7f9fb] transition-colors">
                        <td className="py-3 pr-4 font-medium text-[#191c1e]">{row.parameter}</td>
                        <td className="py-3 px-3 text-xs text-[#414844]">{row.method}</td>
                        <td className="py-3 px-3 text-right font-mono font-semibold text-[#002318] tabular-nums whitespace-nowrap">
                          {row.result}{' '}
                          <span className="text-xs font-normal text-slate-500">{row.unit}</span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {row.referenceLimit}
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <StatusLabel status={row.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 p-4 rounded-xl bg-[#f7f9fb] border border-slate-200 text-sm text-[#414844]">
                <span className="font-semibold text-[#002318]">Interpretation Summary: </span>
                {activeReport.summaryNote}
              </div>
            </div>

            {/* Chain of Custody Timeline */}
            <div className="lg:col-span-4 p-6 bg-[#fcfdfd]">
              <h3 className="text-base font-semibold text-[#002318] mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#006c49]" />
                Sample Chain of Custody (Demo)
              </h3>

              <ol className="space-y-5 relative">
                {activeReport.custodyTrail.map((step, idx) => (
                  <li key={step.step} className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-6 h-6 rounded-full bg-[#e8f5ee] border border-[#10b981] text-[#006c49] font-mono text-xs font-semibold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      {idx < activeReport.custodyTrail.length - 1 && (
                        <span className="w-px h-7 border-l border-dashed border-[#10b981]/60 mt-1" />
                      )}
                    </div>
                    <div className="pb-1">
                      <div className="text-sm font-semibold text-[#191c1e]">{step.step}</div>
                      <div className="font-mono text-xs text-slate-500 tabular-nums mt-0.5">
                        {step.timestamp}
                      </div>
                      <div className="text-xs text-[#414844] mt-0.5">{step.location}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
