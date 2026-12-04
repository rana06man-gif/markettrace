import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, SearchX } from 'lucide-react';
import {
  EXPLORER_CATEGORIES,
  EXPLORER_SOLUTIONS,
  type ExplorerCategory,
  type ExplorerTimeline,
  type RequirementType,
} from '../data/marketTraceData';

interface DataExplorerSectionProps {
  onSelectSolution: (requirement: RequirementType, solutionTitle: string) => void;
}

export function DataExplorerSection({ onSelectSolution }: DataExplorerSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeline, setSelectedTimeline] = useState<ExplorerTimeline>('all');
  const [activeCategory, setActiveCategory] = useState<ExplorerCategory>('all');

  const filteredSolutions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return EXPLORER_SOLUTIONS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesTimeline =
        selectedTimeline === 'all' || item.timeline === selectedTimeline;
      const searchableText =
        `${item.title} ${item.categoryLabel} ${item.description} ${item.keywords}`.toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      return matchesCategory && matchesTimeline && matchesQuery;
    });
  }, [searchQuery, selectedTimeline, activeCategory]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedTimeline('all');
    setActiveCategory('all');
  };

  return (
    <section
      id="data-explorer"
      className="bg-[#F5F7FA] py-14 lg:py-[72px] border-t border-[#CBD3E1]"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
              Data &amp; Procurement Explorer
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
              Search and filter ready-to-deploy MIS templates, IT hardware bundles, and operational
              workflows.
            </p>
          </div>
          <span className="font-mono text-[13px] font-medium text-[#006A63] tabular-nums shrink-0">
            Showing {filteredSolutions.length} of {EXPLORER_SOLUTIONS.length} solutions
          </span>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-lg border border-[#CBD3E1] p-5 shadow-sm flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6">
              <label className="relative flex items-center">
                <span className="sr-only">Search solutions</span>
                <Search
                  className="w-[18px] h-[18px] text-[#6C7587] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search MIS templates, laptops, CRM, or GST workflows..."
                  className="w-full rounded border border-[#CBD3E1] bg-white pl-10 pr-3.5 py-2.5 text-[15px] text-[#0C1829] placeholder:text-[#6C7587] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                />
              </label>
            </div>

            <div className="md:col-span-4">
              <label className="relative flex items-center">
                <span className="sr-only">Filter by turnaround</span>
                <select
                  value={selectedTimeline}
                  onChange={(e) => setSelectedTimeline(e.target.value as ExplorerTimeline)}
                  className="w-full rounded border border-[#CBD3E1] bg-white px-3.5 py-2.5 text-[15px] text-[#0C1829] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                >
                  <option value="all">Any Turnaround</option>
                  <option value="24-hours">24-Hour Dispatch / Setup</option>
                  <option value="3-5-days">3–5 Business Days</option>
                  <option value="1-2-weeks">1–2 Weeks</option>
                </select>
              </label>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded border border-[#CBD3E1] bg-[#F5F7FA] text-[14px] font-semibold text-[#0C1829] hover:bg-[#EDF1F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#CBD3E1]"
            role="group"
            aria-label="Filter by category"
          >
            {EXPLORER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-md text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] ${
                    isActive
                      ? 'bg-[#0C1829] text-white'
                      : 'bg-[#F5F7FA] text-[#444B59] border border-[#CBD3E1] hover:border-[#006A63] hover:text-[#0C1829]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Explorer Results Grid or Empty State */}
        {filteredSolutions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredSolutions.map((item) => (
              <article
                key={item.id}
                className="h-full bg-white rounded-xl border border-[#CBD3E1] p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <span className="text-[#006A63]">{item.categoryLabel}</span>
                    <span className="text-[#CBD3E1]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-[13px] font-medium text-[#6C7587] tabular-nums">
                      {item.timelineLabel}
                    </span>
                  </div>
                  <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-[#0C1829]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#444B59]">{item.description}</p>
                </div>

                <footer className="pt-3 border-t border-[#CBD3E1] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectSolution(item.requirementValue, item.title)}
                    className="text-[14px] font-semibold text-[#006A63] hover:underline inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] rounded whitespace-nowrap"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#CBD3E1] p-8 text-center flex flex-col items-center gap-3">
            <SearchX className="w-8 h-8 text-[#6C7587]" aria-hidden="true" />
            <p className="font-headline text-[16px] font-semibold text-[#0C1829]">
              No matching solutions found
            </p>
            <p className="text-[15px] text-[#444B59] max-w-md">
              Try clearing your filters or send us your custom requirement in the form below.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-1 px-4 py-2 rounded bg-[#0C1829] text-white text-[13px] font-semibold hover:bg-[#101C2D] transition-colors duration-150"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
