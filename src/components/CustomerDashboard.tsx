import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  HelpCircle,
  LogIn,
  LogOut,
  PackageCheck,
  PlusCircle,
  Search,
  Send,
  UserPlus,
  X,
} from 'lucide-react';
import {
  CustomerSampleRecord,
  DEMO_LAB_REPORTS,
  DigitalLabReport,
  TESTING_SERVICES,
} from '../data/mockData';
import { NewBookingPayload } from './BookingModal';
import { StatusLabel, downloadDemoReportText } from './LabReportDemoSection';

type CustomerTab = 'tracking' | 'book' | 'history' | 'payments' | 'support';

interface CustomerDashboardProps {
  samples: CustomerSampleRecord[];
  onAddBooking: (payload: NewBookingPayload) => string;
}

interface SupportTicket {
  id: string;
  subject: string;
  sampleId: string;
  message: string;
  date: string;
  status: string;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  samples,
  onAddBooking,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [userName, setUserName] = useState<string>('Nusrat Jahan');
  const [userEmail, setUserEmail] = useState<string>('nusrat.demo@example.com');
  const [userPhone, setUserPhone] = useState<string>('+880 1700-000123');
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<CustomerTab>('tracking');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewedReport, setViewedReport] = useState<DigitalLabReport | null>(null);

  // Inline booking form state
  const [bookServiceId, setBookServiceId] = useState<string>(TESTING_SERVICES[0].id);
  const [bookSampleType, setBookSampleType] = useState<string>(
    TESTING_SERVICES[0].sampleRequirement
  );
  const [bookMethod, setBookMethod] = useState<
    'Doorstep Cold-Chain Pickup' | 'Collection Hub Drop-off'
  >('Doorstep Cold-Chain Pickup');
  const [bookZone, setBookZone] = useState<string>('Dhanmondi, Dhaka');
  const [bookDate, setBookDate] = useState<string>('2026-11-30');
  const [bookPayment, setBookPayment] = useState<string>('bKash (Demo)');
  const [bookSuccessId, setBookSuccessId] = useState<string | null>(null);

  // Support state
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([
    {
      id: 'SUP-1042',
      subject: 'Question on turmeric screening follow-up',
      sampleId: 'FSB-2026-0421',
      message: 'Would like guidance on booking confirmatory HPLC testing for spice dye.',
      date: '2026-11-25',
      status: 'Responded (Demo)',
    },
  ]);
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    sampleId: '',
    message: '',
  });
  const [ticketSaved, setTicketSaved] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!authForm.email.includes('@')) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    if (authMode === 'register' && authForm.fullName.trim().length < 2) {
      setAuthError('Please enter your full name to register.');
      return;
    }
    setUserEmail(authForm.email.trim());
    if (authMode === 'register') {
      setUserName(authForm.fullName.trim());
      if (authForm.phone.trim()) setUserPhone(authForm.phone.trim());
    }
    setIsAuthenticated(true);
  };

  const handleInlineBook = (e: React.FormEvent) => {
    e.preventDefault();
    const svc = TESTING_SERVICES.find((s) => s.id === bookServiceId) ?? TESTING_SERVICES[0];
    const id = onAddBooking({
      service: svc,
      sampleType: bookSampleType.trim() || svc.sampleRequirement,
      collectionMethod: bookMethod,
      zone: bookZone,
      preferredDate: bookDate,
      paymentMethod: bookPayment,
      notes: '',
    });
    setBookSuccessId(id);
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketForm.subject.trim() || !ticketForm.message.trim()) return;
    const nextTicket: SupportTicket = {
      id: `SUP-${Math.floor(1050 + Math.random() * 8900)}`,
      subject: ticketForm.subject.trim(),
      sampleId: ticketForm.sampleId.trim() || 'General Inquiry',
      message: ticketForm.message.trim(),
      date: '2026-11-28',
      status: 'Submitted (Demo)',
    };
    setSupportTickets((prev) => [nextTicket, ...prev]);
    setTicketForm({ subject: '', sampleId: '', message: '' });
    setTicketSaved(true);
    setTimeout(() => setTicketSaved(false), 3000);
  };

  if (!isAuthenticated) {
    return (
      <section className="py-12 sm:py-16 bg-[#f7f9fb] min-h-[75vh]">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="text-xs font-mono text-[#006c49] mb-1">
              CUSTOMER PORTAL · PROTOTYPE AUTH
            </div>
            <h1 className="text-2xl font-semibold text-[#002318]">
              {authMode === 'login' ? 'Customer Sign In' : 'Create Household Account'}
            </h1>
            <p className="text-sm text-[#414844] mt-1.5">
              Access sample tracking, book new food tests, and download digital reports.
            </p>

            {/* Auth Mode Switch */}
            <div className="mt-5 grid grid-cols-2 gap-1 p-1 bg-[#f2f4f6] rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError(null);
                }}
                className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-white text-[#002318] shadow-xs'
                    : 'text-[#414844] hover:text-[#002318]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError(null);
                }}
                className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-white text-[#002318] shadow-xs'
                    : 'text-[#414844] hover:text-[#002318]'
                }`}
              >
                Register Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
              {authMode === 'register' && (
                <>
                  <div>
                    <label
                      htmlFor="cust-name"
                      className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      value={authForm.fullName}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, fullName: e.target.value })
                      }
                      placeholder="e.g. Tariqul Islam"
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cust-phone"
                      className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                    >
                      Mobile Number (Bangladesh)
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      value={authForm.phone}
                      onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="cust-email"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="cust-email"
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                />
              </div>

              <div>
                <label
                  htmlFor="cust-pass"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="cust-pass"
                  type="password"
                  required
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                />
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-[#fff1f2] border border-[#e11d48]/30 text-xs text-[#9f1239]">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#0f392b] hover:bg-[#002318] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                {authMode === 'login' ? (
                  <>
                    <LogIn className="w-4 h-4" /> Sign In to Customer Dashboard
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" /> Create Prototype Account
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500">Quick demo preview</span>
              <button
                type="button"
                onClick={() => {
                  setUserName('Nusrat Jahan');
                  setUserEmail('nusrat.demo@example.com');
                  setIsAuthenticated(true);
                }}
                className="text-xs font-semibold text-[#006c49] hover:underline cursor-pointer"
              >
                Continue as Demo Customer →
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const completedReports = samples.filter((s) => s.statusLabel === 'Report Ready');
  const filteredHistory = samples.filter(
    (s) =>
      s.sampleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sampleType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedService =
    TESTING_SERVICES.find((s) => s.id === bookServiceId) ?? TESTING_SERVICES[0];

  const NAV_ITEMS: { id: CustomerTab; label: string; icon: React.ElementType }[] = [
    { id: 'tracking', label: 'Sample Tracking', icon: PackageCheck },
    { id: 'book', label: 'Book New Test', icon: PlusCircle },
    { id: 'history', label: 'Testing History & Reports', icon: FileText },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'support', label: 'Customer Support', icon: HelpCircle },
  ];

  const STAGES = ['Booked', 'Sample Collected', 'In Partner Lab', 'Report Ready'];

  return (
    <section className="py-8 sm:py-10 bg-[#f7f9fb] min-h-[80vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Portal Breadcrumb & Account Strip */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#006c49]">
              CUSTOMER DASHBOARD · DEMO WORKSPACE
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-[#002318] mt-1">
              Welcome, {userName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">
              {userEmail} · {userPhone}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg whitespace-nowrap cursor-pointer"
            >
              + Book New Test
            </button>
            <button
              type="button"
              onClick={() => setIsAuthenticated(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#414844] bg-[#f7f9fb] hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Test Login / Register
            </button>
          </div>
        </div>

        {/* Workspace Grid: Left Sidebar + Main Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-3">
            <nav aria-label="Customer Dashboard Sections" className="space-y-1">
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

            <div className="mt-4 pt-4 border-t border-slate-200 px-3 pb-2">
              <div className="text-xs text-slate-500">Account Snapshot (Demo)</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div>
                  <div className="font-mono text-lg font-bold text-[#002318] tabular-nums">
                    {samples.length}
                  </div>
                  <div className="text-xs text-slate-500">Total Tests</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[#006c49] tabular-nums">
                    {completedReports.length}
                  </div>
                  <div className="text-xs text-slate-500">Reports Ready</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Viewport */}
          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: SAMPLE TRACKING */}
            {activeTab === 'tracking' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-semibold text-[#002318]">
                      Active &amp; Recent Sample Tracking (Demo Data)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Monitor collection status, partner lab intake, and report availability.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#0284c7]">
                    {samples.length} Tracked Samples
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {samples.map((sample) => (
                    <div
                      key={sample.sampleId}
                      className="border border-slate-200 rounded-xl p-5 bg-[#fcfdfd]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono font-semibold text-[#002318]">
                              {sample.sampleId}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{sample.bookedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span>{sample.collectionMethod}</span>
                          </div>
                          <h3 className="text-base font-semibold text-[#002318] mt-1">
                            {sample.serviceName} — {sample.sampleType}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          {sample.overallResult && <StatusLabel status={sample.overallResult} />}
                          {sample.statusLabel === 'Report Ready' && (
                            <button
                              type="button"
                              onClick={() =>
                                setViewedReport(sample.reportData ?? DEMO_LAB_REPORTS[0])
                              }
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer whitespace-nowrap"
                            >
                              View Report
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 4-Step Chain Tracker */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200">
                        {STAGES.map((stage, idx) => {
                          const done = idx <= sample.stageIndex;
                          const current = idx === sample.stageIndex;
                          return (
                            <div key={stage} className="flex items-center gap-2">
                              <span
                                className={`w-6 h-6 rounded-full text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${
                                  done
                                    ? 'bg-[#006c49] text-white'
                                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <div className="min-w-0">
                                <div
                                  className={`text-xs truncate ${
                                    current
                                      ? 'font-semibold text-[#002318]'
                                      : done
                                      ? 'font-medium text-[#006c49]'
                                      : 'text-slate-400'
                                  }`}
                                >
                                  {stage}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: BOOK A NEW TEST */}
            {activeTab === 'book' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-[#002318]">
                  Book a New Food Safety Test
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Submit a prototype test booking to see it appear immediately in Sample Tracking
                  and Payment History.
                </p>

                {bookSuccessId && (
                  <div className="mt-4 p-4 rounded-xl bg-[#e8f5ee] border border-[#10b981]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-[#002318]">
                      <CheckCircle2 className="w-5 h-5 text-[#006c49] shrink-0" />
                      <span>
                        Booking confirmed! Sample{' '}
                        <strong className="font-mono">{bookSuccessId}</strong> is now in Sample
                        Tracking.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('tracking')}
                      className="text-xs font-semibold text-[#0f392b] underline cursor-pointer shrink-0"
                    >
                      View in Tracker →
                    </button>
                  </div>
                )}

                <form onSubmit={handleInlineBook} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="dash-service"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Select Testing Service
                      </label>
                      <select
                        id="dash-service"
                        value={bookServiceId}
                        onChange={(e) => {
                          const next = TESTING_SERVICES.find((s) => s.id === e.target.value);
                          setBookServiceId(e.target.value);
                          if (next) setBookSampleType(next.sampleRequirement);
                        }}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      >
                        {TESTING_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.title} — ৳{svc.priceBdt.toLocaleString()}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="dash-sample"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Sample Type &amp; Quantity
                      </label>
                      <input
                        id="dash-sample"
                        type="text"
                        required
                        value={bookSampleType}
                        onChange={(e) => setBookSampleType(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="dash-method"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Collection Option
                      </label>
                      <select
                        id="dash-method"
                        value={bookMethod}
                        onChange={(e) =>
                          setBookMethod(
                            e.target.value as
                              | 'Doorstep Cold-Chain Pickup'
                              | 'Collection Hub Drop-off'
                          )
                        }
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      >
                        <option value="Doorstep Cold-Chain Pickup">
                          Doorstep Cold-Chain Pickup
                        </option>
                        <option value="Collection Hub Drop-off">Collection Hub Drop-off</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="dash-zone"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Area / Zone
                      </label>
                      <input
                        id="dash-zone"
                        type="text"
                        required
                        value={bookZone}
                        onChange={(e) => setBookZone(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dash-date"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="dash-date"
                        type="date"
                        required
                        value={bookDate}
                        onChange={(e) => setBookDate(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label
                        htmlFor="dash-pay"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Payment Method (Demo)
                      </label>
                      <select
                        id="dash-pay"
                        value={bookPayment}
                        onChange={(e) => setBookPayment(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      >
                        <option value="bKash (Demo)">bKash (Demo)</option>
                        <option value="Nagad (Demo)">Nagad (Demo)</option>
                        <option value="Card (Demo)">Visa / Mastercard (Demo)</option>
                      </select>
                    </div>

                    <div className="h-11 px-4 rounded-lg bg-[#f7f9fb] border border-slate-200 flex items-center justify-between text-sm">
                      <span className="text-[#414844]">Estimated Fee (Demo)</span>
                      <span className="font-mono font-bold text-[#002318] tabular-nums">
                        ৳{selectedService.priceBdt.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
                    >
                      Submit Sample Booking
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: TESTING HISTORY & REPORT DOWNLOADS */}
            {activeTab === 'history' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-semibold text-[#002318]">
                      Previous Testing History &amp; Digital Reports (Demo Data)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Inspect completed screening/laboratory records or download report summaries.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Sample ID or food..."
                      aria-label="Search testing history"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                    />
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pr-3">Sample ID</th>
                        <th className="py-2.5 px-3">Service &amp; Sample</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 pl-3 text-right">Digital Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredHistory.map((row) => (
                        <tr key={row.sampleId} className="hover:bg-[#f7f9fb]">
                          <td className="py-3 pr-3 font-mono text-xs font-semibold text-[#002318] tabular-nums">
                            {row.sampleId}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-[#191c1e]">{row.serviceName}</div>
                            <div className="text-xs text-slate-500">{row.sampleType}</div>
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600 tabular-nums">
                            {row.bookedDate}
                          </td>
                          <td className="py-3 px-3">
                            {row.overallResult ? (
                              <StatusLabel status={row.overallResult} />
                            ) : (
                              <span className="text-xs font-medium text-[#0284c7]">
                                {row.statusLabel}
                              </span>
                            )}
                          </td>
                          <td className="py-3 pl-3 text-right">
                            {row.statusLabel === 'Report Ready' ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setViewedReport(row.reportData ?? DEMO_LAB_REPORTS[0])
                                  }
                                  className="px-2.5 py-1.5 text-xs font-semibold text-[#0f392b] bg-[#e8f5ee] rounded-md hover:bg-[#d7efe2] cursor-pointer"
                                >
                                  Inspect
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    downloadDemoReportText(
                                      row.reportData ?? DEMO_LAB_REPORTS[0]
                                    )
                                  }
                                  aria-label={`Download report ${row.sampleId}`}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0f392b] rounded-md hover:bg-[#002318] cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Download
                                </button>
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400">Pending assay</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: PAYMENT HISTORY */}
            {activeTab === 'payments' && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-[#002318]">
                  Payment History (Demo Ledger)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Simulated billing records for individual screening and confirmatory lab bookings.
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[560px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pr-3">Transaction ID</th>
                        <th className="py-2.5 px-3">Sample &amp; Service</th>
                        <th className="py-2.5 px-3">Method</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 pl-3 text-right">Amount (BDT)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {samples.map((s) => (
                        <tr key={s.transactionId} className="hover:bg-[#f7f9fb]">
                          <td className="py-3 pr-3 font-mono text-xs font-semibold text-[#002318]">
                            {s.transactionId}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-[#191c1e]">{s.serviceName}</div>
                            <div className="font-mono text-xs text-slate-500">{s.sampleId}</div>
                          </td>
                          <td className="py-3 px-3 text-xs text-[#414844]">{s.paymentMethod}</td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600 tabular-nums">
                            {s.bookedDate}
                          </td>
                          <td className="py-3 pl-3 text-right font-mono font-semibold text-[#002318] tabular-nums">
                            ৳{s.amountBdt.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: CUSTOMER SUPPORT */}
            {activeTab === 'support' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6">
                  <h2 className="text-lg font-semibold text-[#002318]">
                    Contact FoodSafe BD Support
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Need help packaging a sample or interpreting a demo report? Submit an inquiry.
                  </p>

                  {ticketSaved && (
                    <div className="mt-4 p-3 rounded-lg bg-[#e8f5ee] border border-[#10b981]/40 text-xs text-[#002318]">
                      Support inquiry logged in prototype queue.
                    </div>
                  )}

                  <form onSubmit={handleTicketSubmit} className="mt-4 space-y-4">
                    <div>
                      <label
                        htmlFor="sup-subject"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        id="sup-subject"
                        type="text"
                        required
                        value={ticketForm.subject}
                        onChange={(e) =>
                          setTicketForm({ ...ticketForm, subject: e.target.value })
                        }
                        placeholder="E.g. Sample collection rescheduling"
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sup-sample"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Related Sample ID (Optional)
                      </label>
                      <input
                        id="sup-sample"
                        type="text"
                        value={ticketForm.sampleId}
                        onChange={(e) =>
                          setTicketForm({ ...ticketForm, sampleId: e.target.value })
                        }
                        placeholder="FSB-2026-0421"
                        className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sup-msg"
                        className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="sup-msg"
                        rows={3}
                        required
                        value={ticketForm.message}
                        onChange={(e) =>
                          setTicketForm({ ...ticketForm, message: e.target.value })
                        }
                        placeholder="Describe your question..."
                        className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Send Inquiry
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-[#002318]">
                    Recent Support Tickets (Demo)
                  </h3>
                  <div className="mt-4 space-y-3">
                    {supportTickets.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 rounded-xl bg-[#f7f9fb] border border-slate-200"
                      >
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono font-semibold text-[#002318]">{t.id}</span>
                          <span>{t.status}</span>
                        </div>
                        <div className="text-sm font-semibold text-[#191c1e] mt-1">
                          {t.subject}
                        </div>
                        <p className="text-xs text-[#414844] mt-1">{t.message}</p>
                        <div className="text-[11px] font-mono text-slate-500 mt-2">
                          Sample: {t.sampleId} · {t.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      {viewedReport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cust-report-title"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="text-xs font-mono text-[#0284c7]">
                  DEMO DATA · DIGITAL LAB REPORT
                </div>
                <h3 id="cust-report-title" className="text-xl font-semibold text-[#002318] mt-1">
                  {viewedReport.sampleId} — {viewedReport.sampleType}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewedReport(null)}
                aria-label="Close report preview"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-[#f7f9fb] p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500">Testing Date</span>
                <div className="font-mono font-semibold text-[#002318] mt-0.5">
                  {viewedReport.testingDate}
                </div>
              </div>
              <div>
                <span className="text-slate-500">Verification</span>
                <div className="font-semibold text-[#006c49] mt-0.5">
                  {viewedReport.verificationStatus}
                </div>
              </div>
              <div>
                <span className="text-slate-500">Overall Status</span>
                <div className="mt-0.5">
                  <StatusLabel status={viewedReport.overallStatus} />
                </div>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-3">Parameter</th>
                    <th className="py-2 px-3 text-right">Result</th>
                    <th className="py-2 px-3 text-right">Reference Limit</th>
                    <th className="py-2 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {viewedReport.testsPerformed.map((row) => (
                    <tr key={row.parameter}>
                      <td className="py-2.5 pr-3 font-medium text-[#191c1e]">
                        {row.parameter}
                        <div className="text-xs text-slate-500 font-normal">{row.method}</div>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#002318] tabular-nums">
                        {row.result} {row.unit}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-xs text-slate-600">
                        {row.referenceLimit}
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        <StatusLabel status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm text-[#414844] bg-[#f7f9fb] p-3.5 rounded-lg border border-slate-200">
              {viewedReport.summaryNote}
            </p>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => downloadDemoReportText(viewedReport)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download TXT Report
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
