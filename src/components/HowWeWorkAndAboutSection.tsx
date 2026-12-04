import {
  FileEdit,
  FileText,
  Handshake,
  Headset,
  ReceiptText,
  Rocket,
  Wrench,
  Zap,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    icon: FileEdit,
    step: 'Step 1',
    title: 'Share Requirement',
    description:
      'Send your hardware specs, office supply list, or data workflow challenge via form, email, or WhatsApp.',
  },
  {
    icon: FileText,
    step: 'Step 2',
    title: 'Get Quote',
    description:
      'Receive a clear, itemized GST proposal with pricing, timelines, and warranty or scope details within 24 hours.',
  },
  {
    icon: Rocket,
    step: 'Step 3',
    title: 'Delivery or Execution',
    description:
      'We dispatch verified hardware to your office or build and deploy your MIS, CRM, or dashboard on schedule.',
  },
  {
    icon: Headset,
    step: 'Step 4',
    title: 'Ongoing Support',
    description:
      'Count on responsive post-delivery warranty coordination, report updates, and team training as you grow.',
  },
];

const WHY_REASONS = [
  {
    icon: ReceiptText,
    title: 'Transparent Pricing',
    description:
      'Itemized quotes with clear GST breakdowns, hardware part numbers, and fixed project milestones—no surprise add-ons.',
  },
  {
    icon: Zap,
    title: 'Quick Turnaround',
    description:
      'Same-day responses on urgent procurement requests and rapid sprint delivery for MIS and dashboard builds.',
  },
  {
    icon: Handshake,
    title: 'Single Partner',
    description:
      'Consolidate IT hardware, admin supplies, and data operations under one reliable vendor instead of juggling five agencies.',
  },
  {
    icon: Wrench,
    title: 'Practical Solutions',
    description:
      'Tools and configurations sized for real-world Indian business teams—easy to adopt without heavy IT overhead.',
  },
];

export function HowWeWorkAndAboutSection() {
  return (
    <>
      {/* How We Work */}
      <section
        id="how-we-work"
        className="bg-[#F5F7FA] py-14 lg:py-[72px] border-y border-[#CBD3E1]"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
              How We Work
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
              A straightforward four-step workflow designed to keep your procurement and data
              projects moving on schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="h-full bg-white rounded-xl border border-[#CBD3E1] p-6 flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0C1829] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-[#006A63]">{item.step}</span>
                    <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-[#0C1829]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#444B59]">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us / About */}
      <section id="about" className="bg-white py-14 lg:py-[72px]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
              Why Growing Teams Choose MarketTrace Data
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
              Built for Indian SMEs, corporate offices, and startups that value clarity, speed,
              and accountability over agency fluff.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {WHY_REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="h-full bg-[#F5F7FA] rounded-xl border border-[#CBD3E1] p-6 flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-2.5 text-[#006A63]">
                    <Icon className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#0C1829]">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[24px] text-[#444B59]">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
