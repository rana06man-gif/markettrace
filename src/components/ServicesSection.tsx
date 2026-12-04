import {
  BarChart2,
  Database,
  FileSpreadsheet,
  Globe,
  Laptop,
  Network,
  Package,
  TrendingUp,
} from 'lucide-react';

const PROCUREMENT_SERVICES = [
  {
    icon: Laptop,
    title: 'IT Hardware Procurement',
    subtitle: 'Laptops, workstations, servers & networking',
    description:
      'Commercial-grade laptops, desktops, monitors, routers, and firewall appliances sourced from authorized Indian distributors with manufacturer warranty.',
  },
  {
    icon: Package,
    title: 'Corporate Admin Supply',
    subtitle: 'Office electronics, UPS, printers & consumables',
    description:
      'Consolidated procurement for office printers, conference room AV, power backup systems, accessories, and recurring workspace supplies under one vendor code.',
  },
];

const DATA_SOLUTIONS = [
  {
    icon: BarChart2,
    title: 'MIS Reporting',
    description:
      'Structured daily, weekly, and monthly management packs tracking sales, inventory, receivables, and branch performance.',
  },
  {
    icon: Database,
    title: 'Data Operations',
    description:
      'Clean data capture, catalog standardization, invoice digitization, and CRM hygiene handled by trained operations specialists.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Excel Automation',
    description:
      'Eliminate manual copy-paste work with Power Query pipelines, VBA macros, and error-proof reconciliation templates.',
  },
  {
    icon: Network,
    title: 'Custom CRM',
    description:
      'Lightweight lead tracking, follow-up reminders, and deal pipelines tailored to your sales workflow without per-seat bloat.',
  },
  {
    icon: TrendingUp,
    title: 'AI Dashboards',
    description:
      'Interactive Power BI and web dashboards with automated anomaly alerts and natural-language summaries for founders.',
  },
  {
    icon: Globe,
    title: 'Business Websites',
    description:
      'Fast, mobile-responsive company websites and B2B lead-capture pages built for credibility and search visibility.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-14 lg:py-[72px]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-2">
          <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
            Two Capabilities. One Dependable Partner.
          </h2>
          <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
            Equip your teams with reliable hardware and turn daily operational spreadsheets into
            clean, decision-ready systems.
          </p>
        </div>

        {/* Group 1: IT Hardware & Admin Procurement */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CBD3E1] pb-3">
            <h3 className="font-headline text-[22px] sm:text-[24px] leading-[32px] font-semibold tracking-[-0.25px] text-[#0C1829]">
              IT Hardware &amp; Admin Procurement
            </h3>
            <span className="text-[12px] font-semibold tracking-[0.2px] text-[#006A63]">
              Authorized Supply &amp; GST Invoicing
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {PROCUREMENT_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="h-full bg-white rounded-xl border border-[#CBD3E1] p-6 shadow-sm flex flex-col gap-4"
                >
                  <header className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded bg-[#D1F7F2] text-[#003733] flex items-center justify-center shrink-0">
                      <Icon className="w-[22px] h-[22px]" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="font-headline text-[20px] leading-[28px] font-semibold text-[#0C1829]">
                        {service.title}
                      </h4>
                      <p className="text-[13px] leading-[20px] text-[#6C7587]">
                        {service.subtitle}
                      </p>
                    </div>
                  </header>
                  <p className="text-[15px] leading-[24px] text-[#444B59] text-pretty">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Group 2: Data and Digital Solutions */}
        <div className="flex flex-col gap-6 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CBD3E1] pb-3">
            <h3 className="font-headline text-[22px] sm:text-[24px] leading-[32px] font-semibold tracking-[-0.25px] text-[#0C1829]">
              Data &amp; Digital Solutions
            </h3>
            <span className="text-[12px] font-semibold tracking-[0.2px] text-[#006A63]">
              Reporting, Automation &amp; Custom Tools
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {DATA_SOLUTIONS.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="h-full bg-white rounded-xl border border-[#CBD3E1] p-6 shadow-sm flex flex-col gap-4"
                >
                  <header className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded bg-[#D1F7F2] text-[#003733] flex items-center justify-center shrink-0">
                      <Icon className="w-[22px] h-[22px]" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1 pt-1.5">
                      <h4 className="font-headline text-[20px] leading-[28px] font-semibold text-[#0C1829]">
                        {service.title}
                      </h4>
                    </div>
                  </header>
                  <p className="text-[15px] leading-[24px] text-[#444B59] text-pretty">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
