import { useState } from 'react';
import { Navbar, AppView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LabReportDemoSection } from './components/LabReportDemoSection';
import { AwarenessSection } from './components/AwarenessSection';
import { BusinessModelAndFutureSection } from './components/BusinessModelAndFutureSection';
import { CustomerDashboard } from './components/CustomerDashboard';
import { BusinessDashboard } from './components/BusinessDashboard';
import { BookingModal, NewBookingPayload } from './components/BookingModal';
import { Footer } from './components/Footer';
import {
  CustomerSampleRecord,
  INITIAL_CUSTOMER_SAMPLES,
  TestingService,
} from './data/mockData';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<TestingService | null>(null);
  const [customerSamples, setCustomerSamples] = useState<CustomerSampleRecord[]>(
    INITIAL_CUSTOMER_SAMPLES
  );

  const handleNavigateView = (view: AppView, sectionId?: string) => {
    setCurrentView(view);
    if (view === 'home') {
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (service?: TestingService) => {
    setPreselectedService(service ?? null);
    setBookingOpen(true);
  };

  const handleAddBooking = (payload: NewBookingPayload): string => {
    const num = Math.floor(440 + Math.random() * 550);
    const sampleId = `FSB-2026-0${num}`;
    const txnId = `TXN-DM-${Math.floor(100000 + Math.random() * 899999)}`;

    const newRecord: CustomerSampleRecord = {
      sampleId,
      serviceId: payload.service.id,
      serviceName: payload.service.title,
      sampleType: payload.sampleType,
      collectionMethod: payload.collectionMethod,
      zone: payload.zone,
      bookedDate: payload.preferredDate,
      stageIndex: 0,
      statusLabel: 'Booked',
      amountBdt: payload.service.priceBdt,
      paymentMethod: payload.paymentMethod,
      transactionId: txnId,
    };

    setCustomerSamples((prev) => [newRecord, ...prev]);
    return sampleId;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb] text-[#191c1e]">
      <Navbar
        currentView={currentView}
        onNavigateView={handleNavigateView}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroSection
              onExploreServices={() => handleNavigateView('home', 'services')}
              onBookTest={() => handleOpenBooking()}
              onNavigateView={(view) => handleNavigateView(view)}
            />
            <ServicesSection
              onSelectServiceToBook={(service) => handleOpenBooking(service)}
            />
            <HowItWorksSection />
            <LabReportDemoSection />
            <AwarenessSection />
            <BusinessModelAndFutureSection
              onNavigateView={(view) => handleNavigateView(view)}
              onOpenBooking={() => handleOpenBooking()}
            />
          </>
        )}

        {currentView === 'customer' && (
          <CustomerDashboard
            samples={customerSamples}
            onAddBooking={handleAddBooking}
          />
        )}

        {currentView === 'business' && <BusinessDashboard />}
      </main>

      <Footer onNavigateView={handleNavigateView} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={preselectedService}
        onClose={() => setBookingOpen(false)}
        onSubmitBooking={handleAddBooking}
        onGoToCustomerPortal={() => handleNavigateView('customer')}
      />
    </div>
  );
}
