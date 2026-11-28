import React, { useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Download,
  FileArchive,
  History,
  Layers,
  PlusSquare,
  Search,
  Settings,
} from 'lucide-react';
import {
  BUSINESS_PACKAGES,
  BusinessBatchRecord,
  DEMO_LAB_REPORTS,
  INITIAL_BUSINESS_BATCHES,
  TESTING_SERVICES,
} from '../data/mockData';
import { StatusLabel, downloadDemoReportText } from './LabReportDemoSection';

type BusinessTab = 'packages' | 'submit' | 'history' | 'vault' | 'account';

export const BusinessDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<BusinessTab>('packages');
  const [activePackageId, setActivePackageId] = useState<string>('restaurant-standard');
  const [batches, setBatches] = useState<BusinessBatchRecord[]>(INITIAL_BUSINESS_BATCHES);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Sample submission form
  const [subForm, setSubForm] = useState({
    productName: '',
    supplierLot: '',
    branch: 'Banani Flagship Kitchen',
    panelName: TESTING_SERVICES[4].title,
  });
  const [subSuccess, setSubSuccess] = useState<string | null>(null);

  // Business account profile
  const [accountProfile, setAccountProfile] = useState({
    businessName: 'Dhaka Heritage Kitchen & Catering (Demo)',
    businessType: 'Multi-Branch Restaurant & Catering',
    registrationRef: 'DEMO-TRADE-2026-4419',
    contactPerson: 'Rafiqul Islam, QA Manager',
    contactEmail: 'qa.heritage@example.com',
    branches: 'Banani, Gulshan, Dhanmondi',
    consultationCadence: 'Quarterly Hygiene & Cold-Chain Review',
  });
  const [profileSaved, setProfileSaved] = useState<boolean>(false);

  const activePackage =
    BUSINESS_PACKAGES.find((p) => p.id === activePackageId) ?? BUSINESS_PACKAGES[1];

  const handleBatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subForm.productName.trim()) return;
    const nextSampleId = `FSB-2026-${Math.floor(450 + Math.random() * 500)}`;
    const nextBatchId = `DHK-LOT-${Math.floor(910 + Math.random() * 89)}`;
    const record: BusinessBatchRecord = {
      batchId: nextBatchId,
      sampleId: nextSampleId,
      productName: subForm.productName.trim(),
      supplierLot: subForm.supplierLot.trim() || 'Internal Lot',
      branch: subForm.branch,
      panelName: subForm.panelName,
      submittedDate: '2026-11-28',
      status: 'Queued',
    };
    setBatches((prev) => [record, ...prev]);
    setSubForm({ ...subForm, productName: '', supplierLot: '' });
    setSubSuccess(nextSampleId);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const filteredBatches = batches.filter(
    (b) =>
      b.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.branch.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const NAV_ITEMS: { id: BusinessTab; label: string; icon: React.ElementType }[] = [
    { id: 'packages', label: 'Monthly Packages', icon: Layers },
    { id: 'submit', label: 'Sample Submission', icon: PlusSquare },
    { id: 'history', label: 'Testing History', icon: History },
    { id: 'vault', label: 'Digital Report Storage', icon: FileArchive },
    { id: 'account', label: 'Account Management', icon: Settings },
  ];

  return (
    <section className="py-8 sm:py-10 bg-[#f7f9fb] min-h-[80vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* B2B Workspace Header */}
        <div className="bg-[#002318] text-white rounded-2xl p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#0f392b] border border-[#264e3f] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-[#6cf8bb]" />
            </div>
            <div>
              <div className="font-mono text-xs text-[#6cf8bb]">
                BUSINESS &amp; RESTAURANT PORTAL · DEMO ACCOUNT
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold mt-0.5">
                {accountProfile.businessName}
              </h1>
              <p className="text-xs text-[#c0ecd7] mt-1">
                {accountProfile.businessType} · Active Plan: {activePackage.name}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-lg bg-[#0f392b] border border-[#264e3f] text-xs">
              <span className="text-[#a5d0bc]">Monthly Allowance (Demo): </span>
              <span className="font-mono font-semibold text-white tabular-nums">
                {activePackage.includedScreenings} Screening / {activePackage.includedConfirmatory}{' '}
                Lab
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('submit')}
              className="px-4 py-2 text-xs font-semibold text-[#002318] bg-[#6cf8bb] hover:bg-[#4edea3] rounded-lg whitespace-nowrap cursor-pointer"
            >
              + Submit Batch Sample
            </button>
          </div>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-3">
            <nav aria-label="Business Dashboard Sections" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer ${
                      active
                        ? 'bg-[#e8f5ee] text-[#002318] font-semibold'
                        : 'text-[#414844] hover:bg-[#f7f9fb] hover:text-[#002318]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#006c49]' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-200 px-3 pb-2 space-y-1">
              <div className="text-xs text-slate-500">Demo QA Summary</div>
              <div className="font-mono text-sm font-semibold text-[#002318] tabular-nums">
                {batches.length} Batches Logged
              </div>
              <div className="text-xs text-[#0284c7]">
                Branches: {accountProfile.branches}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: MONTHLY TESTING PACKAGES */}
            {activeTab === 'packages' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-[#002318]">
                    Monthly Restaurant &amp; Business Testing Packages (Demo Pricing)
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Predictable recurring screening and confirmatory laboratory testing for
                    kitchens, grocery retailers, and food manufacturers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {BUSINESS_PACKAGES.map((pkg) => {
                    const isActive = pkg.id === activePackageId;
                    return (
                      <div
                        key={pkg.id}
                        className={`rounded-2xl p-5 border flex flex-col justify-between transition-colors ${
                          isActive
                            ? 'bg-[#f2fbf6] border-[#006c49]'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-xs text-[#006c49] font-semibold">
                              {pkg.turnaroundTarget}
                            </span>
                            {isActive && (
                              <span className="text-xs font-semibold text-[#006c49]">
                                Active Plan
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-semibold text-[#002318]">{pkg.name}</h3>
                          <p className="text-xs text-slate-500 mt-1">{pkg.audience}</p>

                          <div className="mt-4 pb-4 border-b border-slate-200 font-mono text-2xl font-bold text-[#002318] tabular-nums">
                            ৳{pkg.monthlyPriceBdt.toLocaleString()}
                            <span className="text-xs font-sans font-normal text-slate-500 ml-1">
                              / month
                            </span>
                          </div>

                          <ul className="mt-4 space-y-2.5 text-sm text-[#414844]">
                            {pkg.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#006c49] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActivePackageId(pkg.id)}
                          className={`mt-6 w-full py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#006c49] text-white'
                              : 'bg-[#0f392b] hover:bg-[#002318] text-white'
                          }`}
                        >
                          {isActive ? 'Current Selected Package' : 'Switch to This Package'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: SAMPLE SUBMISSION MANAGEMENT */}
            {activeTab === 'submit' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-[#002318]">
                  Commercial Sample Submission Management
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Log raw ingredients, cooking oils, spices, or drinking water batches for
                  scheduled courier pickup.
                </p>

                {subSuccess && (
                  <div className="mt-4 p-4 rounded-xl bg-[#e8f5ee] border border-[#10b981]/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-[#002318]">
                      <CheckCircle2 className="w-5 h-5 text-[#006c49]" />
                      <span>
                        Batch logged! Assigned Sample ID{' '}
                        <strong className="font-mono">{subSuccess}</strong>.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('history')}
                      className="text-xs font-semibold text-[#0f392b] underline cursor-pointer"
                    >
                      View Queue →
                    </button>
                  </div>
                )}

                <form onSubmit={handleBatchSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="biz-prod"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Product / Ingredient Name
                      </label>
                      <input
                        id="biz-prod"
                        type="text"
                        required
                        value={subForm.productName}
                        onChange={(e) =>
                          setSubForm({ ...subForm, productName: e.target.value })
                        }
                        placeholder="E.g. Bulk Mustard Oil or Paneer Lot"
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="biz-lot"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Supplier Lot / Batch Code
                      </label>
                      <input
                        id="biz-lot"
                        type="text"
                        value={subForm.supplierLot}
                        onChange={(e) =>
                          setSubForm({ ...subForm, supplierLot: e.target.value })
                        }
                        placeholder="E.g. SUP-DHAKA-112"
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="biz-branch"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Kitchen / Facility Branch
                      </label>
                      <select
                        id="biz-branch"
                        value={subForm.branch}
                        onChange={(e) => setSubForm({ ...subForm, branch: e.target.value })}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      >
                        <option value="Banani Flagship Kitchen">Banani Flagship Kitchen</option>
                        <option value="Gulshan Central Commissary">
                          Gulshan Central Commissary
                        </option>
                        <option value="Dhanmondi Outlet">Dhanmondi Outlet</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="biz-panel"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Testing Panel
                      </label>
                      <select
                        id="biz-panel"
                        value={subForm.panelName}
                        onChange={(e) => setSubForm({ ...subForm, panelName: e.target.value })}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      >
                        {TESTING_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title} ({svc.categoryLabel})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
                    >
                      Queue Commercial Sample
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: TESTING HISTORY */}
            {activeTab === 'history' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-semibold text-[#002318]">
                      Commercial Testing History (Demo Data)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Track submitted ingredient lots and branch water checks across locations.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter batch, branch, item..."
                      aria-label="Filter commercial testing history"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                    />
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pr-3">Batch / Sample ID</th>
                        <th className="py-2.5 px-3">Product &amp; Supplier Lot</th>
                        <th className="py-2.5 px-3">Branch</th>
                        <th className="py-2.5 px-3">Submitted</th>
                        <th className="py-2.5 pl-3 text-right">Status / Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredBatches.map((batch) => (
                        <tr key={batch.sampleId} className="hover:bg-[#f7f9fb]">
                          <td className="py-3 pr-3 font-mono text-xs">
                            <div className="font-semibold text-[#002318]">{batch.batchId}</div>
                            <div className="text-slate-500">{batch.sampleId}</div>
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-[#191c1e]">{batch.productName}</div>
                            <div className="text-xs text-slate-500">
                              {batch.panelName} · Lot {batch.supplierLot}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-xs text-[#414844]">{batch.branch}</td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600 tabular-nums">
                            {batch.submittedDate}
                          </td>
                          <td className="py-3 pl-3 text-right">
                            {batch.result ? (
                              <StatusLabel status={batch.result} />
                            ) : (
                              <span className="text-xs font-semibold text-[#0284c7]">
                                {batch.status}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: DIGITAL REPORT STORAGE */}
            {activeTab === 'vault' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-[#002318]">
                  Digital Report Storage Vault (Demo Data)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Centralized archive of verified partner lab and screening reports for internal
                  audits and supplier review.
                </p>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {DEMO_LAB_REPORTS.map((report) => (
                    <div
                      key={report.sampleId}
                      className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between bg-[#fcfdfd]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#002318]">
                            {report.sampleId}
                          </span>
                          <StatusLabel status={report.overallStatus} />
                        </div>
                        <h3 className="text-base font-semibold text-[#002318] mt-2">
                          {report.sampleType}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {report.testingDate} · {report.serviceCategory}
                        </p>
                        <p className="text-xs text-[#414844] mt-3 leading-relaxed">
                          {report.summaryNote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-slate-500">
                          {report.testsPerformed.length} Parameters
                        </span>
                        <button
                          type="button"
                          onClick={() => downloadDemoReportText(report)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download Report
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: BUSINESS ACCOUNT MANAGEMENT */}
            {activeTab === 'account' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-[#002318]">
                  Business Account Management
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Manage organization details, kitchen branches, and consultation preferences.
                </p>

                {profileSaved && (
                  <div className="mt-4 p-3 rounded-lg bg-[#e8f5ee] border border-[#10b981]/40 text-xs text-[#002318]">
                    Business profile settings saved for this prototype session.
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="acc-biz-name"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Business Name
                      </label>
                      <input
                        id="acc-biz-name"
                        type="text"
                        value={accountProfile.businessName}
                        onChange={(e) =>
                          setAccountProfile({ ...accountProfile, businessName: e.target.value })
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="acc-type"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Category
                      </label>
                      <input
                        id="acc-type"
                        type="text"
                        value={accountProfile.businessType}
                        onChange={(e) =>
                          setAccountProfile({ ...accountProfile, businessType: e.target.value })
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="acc-contact"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Primary QA Contact
                      </label>
                      <input
                        id="acc-contact"
                        type="text"
                        value={accountProfile.contactPerson}
                        onChange={(e) =>
                          setAccountProfile({ ...accountProfile, contactPerson: e.target.value })
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="acc-email"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Notification Email
                      </label>
                      <input
                        id="acc-email"
                        type="email"
                        value={accountProfile.contactEmail}
                        onChange={(e) =>
                          setAccountProfile({ ...accountProfile, contactEmail: e.target.value })
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="acc-branches"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Active Branches / Locations
                      </label>
                      <input
                        id="acc-branches"
                        type="text"
                        value={accountProfile.branches}
                        onChange={(e) =>
                          setAccountProfile({ ...accountProfile, branches: e.target.value })
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="acc-ref"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Demo Account Reference
                      </label>
                      <input
                        id="acc-ref"
                        type="text"
                        readOnly
                        value={accountProfile.registrationRef}
                        className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-[#f7f9fb] text-sm font-mono text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
                    >
                      Save Account Settings
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
