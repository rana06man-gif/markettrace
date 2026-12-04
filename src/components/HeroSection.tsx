import { useState } from 'react';
import { BadgeCheck, Clock, Laptop, Truck } from 'lucide-react';

const HERO_IMAGE_PATH = '/src/assets/images/hero_it_data_office_1796402716799.jpg';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-[#0C1829] text-white py-14 lg:py-[72px]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h1 className="font-display text-[32px] leading-[40px] sm:text-[42px] sm:leading-[50px] lg:text-[48px] lg:leading-[56px] font-bold tracking-[-0.75px] text-white text-balance">
            Reliable IT Procurement &amp; Data Solutions for Growing Businesses
          </h1>

          <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#D7E3FB] max-w-prose text-pretty">
            One accountable B2B partner in India for office IT hardware, corporate admin supply,
            automated MIS reporting, custom CRMs, and business websites.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#006A63] text-white text-[14px] font-semibold shadow-sm hover:bg-[#003733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80D5CB] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Get a Free Quote
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#101C2D] text-white border border-[#D7E3FB]/70 text-[14px] font-semibold hover:bg-[#3C475A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              View Services
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 border-t border-[#3C475A]">
            <div className="flex items-center gap-2 text-[#D7E3FB]">
              <BadgeCheck className="w-[18px] h-[18px] text-[#80D5CB] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.2px]">
                100% GST-Compliant Billing
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#D7E3FB]">
              <Truck className="w-[18px] h-[18px] text-[#80D5CB] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.2px]">
                Pan-India Office Delivery
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#D7E3FB]">
              <Clock className="w-[18px] h-[18px] text-[#80D5CB] shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.2px]">
                24-Hour Quote Turnaround
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg overflow-hidden border border-[#3C475A] bg-[#101C2D] shadow-lg h-72 sm:h-80">
            {!imageError ? (
              <img
                src={HERO_IMAGE_PATH}
                alt="Modern corporate office setup with business laptops and analytics monitors"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#101C2D] via-[#17253A] to-[#0C1829] flex flex-col items-center justify-center gap-3 p-6 text-center">
                <span className="w-12 h-12 rounded-lg bg-[#006A63]/20 text-[#80D5CB] flex items-center justify-center">
                  <Laptop className="w-6 h-6" aria-hidden="true" />
                </span>
                <p className="font-headline text-[16px] font-semibold text-white">
                  Enterprise Hardware &amp; MIS Workspaces
                </p>
                <p className="text-[13px] text-[#D7E3FB] max-w-xs">
                  Authorized IT supply and automated executive reporting across Indian offices.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
