import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { RETAINER_PLANS } from '../data/marketTraceData';

export type BillingCycle = 'monthly' | 'annual';

interface RetainerPlansSectionProps {
  onSelectPlan: (planName: string, billingCycle: BillingCycle) => void;
}

export function RetainerPlansSection({ onSelectPlan }: RetainerPlansSectionProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  return (
    <section
      id="subscription-billing"
      className="bg-[#F5F7FA] py-14 lg:py-[72px] border-t border-[#CBD3E1]"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
              Retainer Plans &amp; GST Billing
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
              Predictable monthly retainers for ongoing MIS reporting, data operations, and
              priority IT procurement—with full GST input tax credit.
            </p>
          </div>

          {/* Billing Cycle Toggle */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-md bg-white border border-[#CBD3E1]"
            role="group"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`px-4 py-2 rounded text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                billingCycle === 'monthly'
                  ? 'bg-[#0C1829] text-white'
                  : 'text-[#444B59] hover:text-[#0C1829]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`px-4 py-2 rounded text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                billingCycle === 'annual'
                  ? 'bg-[#0C1829] text-white'
                  : 'text-[#444B59] hover:text-[#0C1829]'
              }`}
            >
              Annual (Save 15%)
            </button>
          </div>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {RETAINER_PLANS.map((plan) => {
            const activePrice =
              billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;

            return (
              <article
                key={plan.id}
                className={`h-full bg-white rounded-xl p-6 shadow-sm flex flex-col justify-between gap-6 ${
                  plan.featured
                    ? 'border-2 border-[#006A63]'
                    : 'border border-[#CBD3E1]'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#0C1829]">
                      {plan.name}
                    </h3>
                    <span
                      className={`text-[12px] font-semibold ${
                        plan.featured ? 'text-[#006A63]' : 'text-[#6C7587]'
                      }`}
                    >
                      {plan.audience}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline text-[34px] leading-[42px] font-semibold text-[#0C1829] tabular-nums">
                      {activePrice}
                    </span>
                    <span className="text-[13px] text-[#6C7587]">/ month + 18% GST</span>
                  </div>

                  <p className="text-[15px] leading-[24px] text-[#444B59]">{plan.description}</p>

                  <ul className="flex flex-col gap-2.5 pt-3 border-t border-[#CBD3E1]">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-[13px] leading-[20px] text-[#0C1829]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#006A63] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name, billingCycle)}
                    className={`w-full inline-flex items-center justify-center px-5 py-2.5 rounded text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] ${
                      plan.featured
                        ? 'bg-[#006A63] text-white shadow-sm hover:bg-[#003733]'
                        : 'border border-[#CBD3E1] bg-white text-[#0C1829] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Billing & Payment Methods Bar */}
        <div className="bg-white rounded-xl border border-[#CBD3E1] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#006A63] shrink-0" aria-hidden="true" />
            <span className="text-[15px] text-[#0C1829]">
              All plans include GSTIN tax invoicing, cancel-anytime monthly terms, and zero setup
              lock-in.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[13px] font-medium text-[#444B59]">
            <span>UPI / NEFT / RTGS</span>
            <span className="text-[#CBD3E1]" aria-hidden="true">
              ·
            </span>
            <span>Corporate Cards</span>
            <span className="text-[#CBD3E1]" aria-hidden="true">
              ·
            </span>
            <span>PO Net-15 Terms</span>
          </div>
        </div>
      </div>
    </section>
  );
}
