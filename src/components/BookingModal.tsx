import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { TESTING_SERVICES, TestingService } from '../data/mockData';

export interface NewBookingPayload {
  service: TestingService;
  sampleType: string;
  collectionMethod: 'Doorstep Cold-Chain Pickup' | 'Collection Hub Drop-off';
  zone: string;
  preferredDate: string;
  paymentMethod: string;
  notes: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialService: TestingService | null;
  onClose: () => void;
  onSubmitBooking: (payload: NewBookingPayload) => string; // returns generated sampleId
  onGoToCustomerPortal: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialService,
  onClose,
  onSubmitBooking,
  onGoToCustomerPortal,
}) => {
  const [serviceId, setServiceId] = useState<string>(
    initialService?.id ?? TESTING_SERVICES[0].id
  );
  const [sampleType, setSampleType] = useState<string>('Household Raw Milk (250 mL)');
  const [collectionMethod, setCollectionMethod] = useState<
    'Doorstep Cold-Chain Pickup' | 'Collection Hub Drop-off'
  >('Doorstep Cold-Chain Pickup');
  const [zone, setZone] = useState<string>('Dhanmondi, Dhaka');
  const [preferredDate, setPreferredDate] = useState<string>('2026-11-30');
  const [paymentMethod, setPaymentMethod] = useState<string>('bKash (Demo)');
  const [notes, setNotes] = useState<string>('');
  const [confirmedSampleId, setConfirmedSampleId] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setServiceId(initialService.id);
      setSampleType(initialService.sampleRequirement);
    }
    setConfirmedSampleId(null);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const selectedService =
    TESTING_SERVICES.find((s) => s.id === serviceId) ?? TESTING_SERVICES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = onSubmitBooking({
      service: selectedService,
      sampleType: sampleType.trim() || selectedService.sampleRequirement,
      collectionMethod,
      zone,
      preferredDate,
      paymentMethod,
      notes,
    });
    setConfirmedSampleId(id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-[#006c49]">PROTOTYPE BOOKING FLOW</p>
            <h2 id="booking-modal-title" className="text-xl font-semibold text-[#002318] mt-1">
              Book a Food Safety Test
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedSampleId ? (
          <div className="py-6 space-y-5">
            <div className="p-5 rounded-xl bg-[#e8f5ee] border border-[#10b981]/40 flex items-start gap-3.5">
              <CheckCircle2 className="w-6 h-6 text-[#006c49] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-semibold text-[#002318]">
                  Demo Booking Registered
                </h3>
                <p className="text-sm text-[#414844] mt-1">
                  Your prototype sample booking has been logged and added to the Customer
                  Dashboard sample tracker.
                </p>
                <div className="mt-3 font-mono text-sm font-semibold text-[#002318]">
                  Assigned Sample ID: {confirmedSampleId}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#414844] border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Stay on Page
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCustomerPortal();
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
              >
                Track Sample in Customer Portal
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="modal-service"
                className="block text-xs font-semibold text-[#191c1e] mb-1.5"
              >
                Testing Service
              </label>
              <select
                id="modal-service"
                value={serviceId}
                onChange={(e) => {
                  const next = TESTING_SERVICES.find((s) => s.id === e.target.value);
                  setServiceId(e.target.value);
                  if (next) setSampleType(next.sampleRequirement);
                }}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
              >
                {TESTING_SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.title} — ৳{svc.priceBdt.toLocaleString()} ({svc.categoryLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-sample-type"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Sample Description &amp; Volume
                </label>
                <input
                  id="modal-sample-type"
                  type="text"
                  required
                  value={sampleType}
                  onChange={(e) => setSampleType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-date"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Preferred Pickup / Drop Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-mono text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-collection"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Sample Collection Method
                </label>
                <select
                  id="modal-collection"
                  value={collectionMethod}
                  onChange={(e) =>
                    setCollectionMethod(
                      e.target.value as
                        | 'Doorstep Cold-Chain Pickup'
                        | 'Collection Hub Drop-off'
                    )
                  }
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                >
                  <option value="Doorstep Cold-Chain Pickup">
                    Doorstep Cold-Chain Pickup
                  </option>
                  <option value="Collection Hub Drop-off">Collection Hub Drop-off</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-zone"
                  className="block text-xs font-semibold text-[#191c1e] mb-1.5"
                >
                  Collection Zone (Pilot Area)
                </label>
                <select
                  id="modal-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
                >
                  <option value="Dhanmondi, Dhaka">Dhanmondi, Dhaka</option>
                  <option value="Gulshan / Banani, Dhaka">Gulshan / Banani, Dhaka</option>
                  <option value="Uttara, Dhaka">Uttara, Dhaka</option>
                  <option value="Mirpur, Dhaka">Mirpur, Dhaka</option>
                  <option value="Motijheel / Old Dhaka">Motijheel / Old Dhaka</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-payment"
                className="block text-xs font-semibold text-[#191c1e] mb-1.5"
              >
                Payment Method (Demo Checkout)
              </label>
              <select
                id="modal-payment"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
              >
                <option value="bKash (Demo)">bKash (Demo)</option>
                <option value="Nagad (Demo)">Nagad (Demo)</option>
                <option value="Visa / Mastercard (Demo)">Visa / Mastercard (Demo)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-notes"
                className="block text-xs font-semibold text-[#191c1e] mb-1.5"
              >
                Optional Suspected Issue / Context
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="E.g. Purchased loose from neighborhood market; checking dye or moisture."
                className="w-full p-3 rounded-lg border border-slate-300 bg-white text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#10b981]"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#f7f9fb] border border-slate-200 flex items-center justify-between">
              <div className="text-xs text-[#414844]">
                Indicative Prototype Fee · Turnaround {selectedService.turnaround}
              </div>
              <div className="font-mono text-base font-bold text-[#002318] tabular-nums">
                ৳{selectedService.priceBdt.toLocaleString()}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#414844] border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0f392b] hover:bg-[#002318] rounded-lg cursor-pointer"
              >
                Confirm Prototype Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
