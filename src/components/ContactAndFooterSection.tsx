import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageSquare, Phone, X } from 'lucide-react';
import type { RequirementType } from '../data/marketTraceData';

interface ContactAndFooterSectionProps {
  prefillRequirement: RequirementType;
  prefillMessage: string;
  prefillTrigger: number;
}

const REQUIREMENT_LABELS: Record<RequirementType, string> = {
  'it-hardware': 'IT Hardware Procurement',
  'admin-supply': 'Corporate Admin Supply',
  'mis-excel': 'MIS Reporting & Excel Automation',
  'crm-ai': 'Custom CRM & AI Dashboards',
  website: 'Business Website',
  other: 'Combined / Multiple Services',
};

function isValidContact(input: string): boolean {
  const trimmed = input.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[\s\-+()]/g, '');
  const phonePattern = /^\d{10,15}$/;
  return emailPattern.test(trimmed) || phonePattern.test(digitsOnly);
}

export function ContactAndFooterSection({
  prefillRequirement,
  prefillMessage,
  prefillTrigger,
}: ContactAndFooterSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [requirement, setRequirement] = useState<RequirementType>(prefillRequirement);
  const [message, setMessage] = useState(prefillMessage);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    contact: string;
    requirementLabel: string;
  } | null>(null);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    if (prefillTrigger > 0) {
      setRequirement(prefillRequirement);
      if (prefillMessage) {
        setMessage(prefillMessage);
      }
      setSubmittedRecord(null);
      setErrorMsg(null);
    }
  }, [prefillRequirement, prefillMessage, prefillTrigger]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!isValidContact(trimmedContact)) {
      setErrorMsg('Please enter a valid 10-digit phone number or business email address.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setErrorMsg('Please share a brief summary of your hardware or data requirement.');
      return;
    }

    setErrorMsg(null);
    setSubmittedRecord({
      name: trimmedName,
      contact: trimmedContact,
      requirementLabel: REQUIREMENT_LABELS[requirement],
    });
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="bg-white py-14 lg:py-[72px] border-t border-[#CBD3E1]"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
                Tell Us What You Need
              </h2>
              <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
                Share your hardware quantity, admin supply list, or data reporting goal. We will
                reply with a clear quote within one business day.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@markettracedata.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[#0C1829] text-white text-[14px] font-semibold hover:bg-[#101C2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1829] transition-colors duration-150"
              >
                <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Email hello@markettracedata.com</span>
              </a>

              <a
                href="https://wa.me/919820000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[#006A63] text-white text-[14px] font-semibold hover:bg-[#003733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] transition-colors duration-150"
              >
                <MessageSquare className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-[#CBD3E1] p-6 sm:p-8 shadow-sm">
            {submittedRecord ? (
              <div
                role="status"
                className="flex flex-col gap-4 py-4"
              >
                <div className="flex items-start gap-3 text-[#006A63]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[20px] font-semibold text-[#0C1829]">
                      Requirement Received
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#444B59]">
                      Thank you, <strong className="text-[#0C1829]">{submittedRecord.name}</strong>.
                      We have logged your request for{' '}
                      <strong className="text-[#0C1829]">
                        {submittedRecord.requirementLabel}
                      </strong>{' '}
                      and will reach out via{' '}
                      <span className="font-mono text-[13px] text-[#0C1829]">
                        {submittedRecord.contact}
                      </span>{' '}
                      within 1 business day.
                    </p>
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-2 rounded border border-[#CBD3E1] bg-[#F5F7FA] text-[14px] font-semibold text-[#0C1829] hover:bg-[#EDF1F7] transition-colors duration-150"
                  >
                    Submit Another Requirement
                  </button>
                </div>
              </div>
            ) : (
              <form id="quote-form" className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-[#0C1829]">Full Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full rounded border border-[#CBD3E1] bg-white px-3.5 py-2.5 text-[15px] text-[#0C1829] placeholder:text-[#6C7587] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-[#0C1829]">Phone or Email</span>
                    <div className="relative flex items-center">
                      <Phone
                        className="w-[18px] h-[18px] text-[#6C7587] absolute left-3.5 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        name="contact"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98200 00000 or name@company.in"
                        className="w-full rounded border border-[#CBD3E1] bg-white pl-10 pr-3.5 py-2.5 text-[15px] text-[#0C1829] placeholder:text-[#6C7587] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#0C1829]">Requirement</span>
                  <select
                    name="requirement"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value as RequirementType)}
                    className="w-full rounded border border-[#CBD3E1] bg-white px-3.5 py-2.5 text-[15px] text-[#0C1829] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                  >
                    <option value="it-hardware">IT Hardware Procurement</option>
                    <option value="admin-supply">Corporate Admin Supply</option>
                    <option value="mis-excel">MIS Reporting &amp; Excel Automation</option>
                    <option value="crm-ai">Custom CRM &amp; AI Dashboards</option>
                    <option value="website">Business Website</option>
                    <option value="other">Combined / Multiple Services</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#0C1829]">Message</span>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share quantity, city, or a brief summary of your reporting or software need..."
                    className="w-full rounded border border-[#CBD3E1] bg-white px-3.5 py-2.5 text-[15px] text-[#0C1829] placeholder:text-[#6C7587] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  {errorMsg ? (
                    <span role="alert" className="text-[13px] font-medium text-[#BA1A1A]">
                      {errorMsg}
                    </span>
                  ) : (
                    <span className="text-[13px] text-[#6C7587]">
                      GST tax invoice included on all hardware &amp; retainer engagements.
                    </span>
                  )}

                  <button
                    type="submit"
                    className="ml-auto inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#006A63] text-white text-[14px] font-semibold shadow-sm hover:bg-[#003733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Send Requirement
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0C1829] text-white py-12 border-t border-[#3C475A]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-sm">
              <span className="font-headline text-[20px] font-semibold text-white">
                MarketTrace Data
              </span>
              <p className="text-[13px] leading-[20px] text-[#D7E3FB]">
                Reliable IT hardware procurement, corporate admin supply, and practical data
                solutions for growing Indian businesses.
              </p>
            </div>

            <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="#services"
                className="text-[12px] font-semibold text-[#D7E3FB] hover:text-white transition-colors"
              >
                Services
              </a>
              <a
                href="#how-we-work"
                className="text-[12px] font-semibold text-[#D7E3FB] hover:text-white transition-colors"
              >
                How We Work
              </a>
              <a
                href="#about"
                className="text-[12px] font-semibold text-[#D7E3FB] hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-[12px] font-semibold text-[#D7E3FB] hover:text-white transition-colors"
              >
                Contact
              </a>
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="text-[12px] font-semibold text-[#D7E3FB] hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                Terms &amp; Conditions
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#3C475A] flex flex-wrap items-center justify-between gap-4">
            <span className="text-[13px] text-[#D7E3FB]">
              © 2026 MarketTrace Data. All rights reserved.
            </span>
            <span className="font-mono text-[13px] font-medium text-[#D7E3FB]">
              GST-Compliant B2B Partner • India
            </span>
          </div>
        </div>
      </footer>

      {/* Terms & Conditions Modal */}
      {termsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0C1829]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
        >
          <div className="bg-white rounded-xl border border-[#CBD3E1] max-w-xl w-full p-6 shadow-xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#CBD3E1] pb-3">
              <h3
                id="terms-modal-title"
                className="font-headline text-[20px] font-semibold text-[#0C1829]"
              >
                Terms &amp; Conditions
              </h3>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close terms modal"
                className="w-8 h-8 rounded flex items-center justify-center text-[#444B59] hover:bg-[#F5F7FA]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-3 text-[14px] leading-[22px] text-[#444B59]">
              <p>
                <strong className="text-[#0C1829]">1. Procurement &amp; GST Invoicing:</strong> All
                IT hardware and corporate admin supply quotes are issued with itemized HSN codes,
                applicable GST rates, and OEM warranty terms valid across India.
              </p>
              <p>
                <strong className="text-[#0C1829]">2. Delivery &amp; Payment Terms:</strong>{' '}
                Standard dispatch timelines range from 24 hours to 5 business days depending on SKU
                availability and city. Retainer invoices carry Net-15 PO or monthly advance terms
                via UPI, NEFT/RTGS, or corporate card.
              </p>
              <p>
                <strong className="text-[#0C1829]">3. Data &amp; MIS Confidentiality:</strong>{' '}
                Client sales ledgers, Tally exports, and operational data shared for MIS reporting,
                Excel automation, or CRM setup remain strictly confidential and are governed by
                mutual NDA upon onboarding.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                className="px-4 py-2 rounded bg-[#0C1829] text-white text-[13px] font-semibold hover:bg-[#101C2D]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
