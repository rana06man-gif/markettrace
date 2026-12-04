import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DataExplorerSection } from './components/DataExplorerSection';
import { InteractiveDashboardSection } from './components/InteractiveDashboardSection';
import { HowWeWorkAndAboutSection } from './components/HowWeWorkAndAboutSection';
import { RetainerPlansSection, type BillingCycle } from './components/RetainerPlansSection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import type { RequirementType } from './data/marketTraceData';

export default function App() {
  const [prefillRequirement, setPrefillRequirement] =
    useState<RequirementType>('it-hardware');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [prefillTrigger, setPrefillTrigger] = useState(0);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSolution = (
    requirement: RequirementType,
    solutionTitle: string
  ) => {
    setPrefillRequirement(requirement);
    setPrefillMessage(
      `Interested in "${solutionTitle}". Please share pricing, scope, and timeline.`
    );
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  const handleBuildForTeam = (requirement: RequirementType) => {
    setPrefillRequirement(requirement);
    setPrefillMessage(
      'Interested in setting up an interactive MIS & procurement dashboard for our team.'
    );
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  const handleSelectPlan = (planName: string, billingCycle: BillingCycle) => {
    setPrefillRequirement('other');
    setPrefillMessage(
      `Interested in the ${planName} retainer (${billingCycle} billing). Please share an itemized GST invoice.`
    );
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C1829]">
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection />
        <ServicesSection />
        <DataExplorerSection onSelectSolution={handleSelectSolution} />
        <InteractiveDashboardSection onBuildForTeam={handleBuildForTeam} />
        <HowWeWorkAndAboutSection />
        <RetainerPlansSection onSelectPlan={handleSelectPlan} />
        <ContactAndFooterSection
          prefillRequirement={prefillRequirement}
          prefillMessage={prefillMessage}
          prefillTrigger={prefillTrigger}
        />
      </main>
    </div>
  );
}
