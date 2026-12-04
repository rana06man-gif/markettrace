import { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import {
  DASHBOARD_DATA,
  type DashboardPeriod,
  type DashboardView,
  type RequirementType,
} from '../data/marketTraceData';

interface InteractiveDashboardSectionProps {
  onBuildForTeam: (requirement: RequirementType) => void;
}

export function InteractiveDashboardSection({
  onBuildForTeam,
}: InteractiveDashboardSectionProps) {
  const [activeView, setActiveView] = useState<DashboardView>('mis');
  const [period, setPeriod] = useState<DashboardPeriod>('q4');
  const [selectedBarIndex, setSelectedBarIndex] = useState(5);

  const dataset = DASHBOARD_DATA[activeView][period];
  const maxBarValue = Math.max(...dataset.bars.map((b) => b.value));
  const activeBar = dataset.bars[selectedBarIndex] ?? dataset.bars[dataset.bars.length - 1];

  const handleViewChange = (nextView: DashboardView) => {
    setActiveView(nextView);
    setSelectedBarIndex(5);
  };

  return (
    <section
      id="dashboard-preview"
      className="bg-white py-14 lg:py-[72px] border-t border-[#CBD3E1]"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[44px] font-semibold tracking-[-0.5px] text-[#0C1829] text-balance">
              Interactive MIS &amp; Procurement Dashboard
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#444B59] text-pretty">
              Switch views and reporting periods to preview how MarketTrace Data turns branch
              spreadsheets and hardware orders into live executive visibility.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBuildForTeam('crm-ai')}
            className="text-[14px] font-semibold text-[#006A63] hover:underline inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] rounded"
          >
            <span>Build This for Your Team</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dashboard Container */}
        <div className="bg-[#F5F7FA] rounded-xl border border-[#CBD3E1] p-6 shadow-sm flex flex-col gap-6">
          {/* Top Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#CBD3E1]">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-md bg-white border border-[#CBD3E1]"
              role="tablist"
              aria-label="Dashboard view"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'mis'}
                onClick={() => handleViewChange('mis')}
                className={`px-4 py-2 rounded text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeView === 'mis'
                    ? 'bg-[#0C1829] text-white'
                    : 'text-[#444B59] hover:text-[#0C1829]'
                }`}
              >
                MIS &amp; Revenue
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'hardware'}
                onClick={() => handleViewChange('hardware')}
                className={`px-4 py-2 rounded text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeView === 'hardware'
                    ? 'bg-[#0C1829] text-white'
                    : 'text-[#444B59] hover:text-[#0C1829]'
                }`}
              >
                IT Hardware Fleet
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#006A63]">
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dataset.status}</span>
              </span>

              <label className="flex items-center gap-2">
                <span className="sr-only">Reporting period</span>
                <select
                  value={period}
                  onChange={(e) => {
                    setPeriod(e.target.value as DashboardPeriod);
                    setSelectedBarIndex(5);
                  }}
                  className="rounded border border-[#CBD3E1] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0C1829] focus:outline-none focus:border-[#006A63] focus:ring-1 focus:ring-[#006A63]"
                >
                  <option value="q4">Q4 FY26 (Jan–Mar)</option>
                  <option value="q3">Q3 FY26 (Oct–Dec)</option>
                  <option value="30d">Last 30 Days</option>
                </select>
              </label>
            </div>
          </div>

          {/* 3 KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {dataset.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white rounded-lg border border-[#CBD3E1] p-5 flex flex-col gap-1"
              >
                <span className="text-[12px] font-semibold text-[#6C7587]">{kpi.label}</span>
                <span className="font-headline text-[24px] leading-[32px] font-semibold text-[#0C1829] tabular-nums">
                  {kpi.val}
                </span>
                <span className="text-[13px] leading-[20px] text-[#006A63] tabular-nums">
                  {kpi.sub}
                </span>
              </div>
            ))}
          </div>

          {/* Chart + Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-lg border border-[#CBD3E1] p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-[#0C1829]">
                    {dataset.chartTitle}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-[#6C7587]">
                    Click any bar to inspect period detail
                  </p>
                </div>
                <span className="font-mono text-[13px] font-medium text-[#006A63] tabular-nums">
                  {activeBar.label}: {dataset.unitPrefix}
                  {activeBar.value}
                  {dataset.unitSuffix}
                </span>
              </div>

              {/* Interactive Bar Chart */}
              <div className="grid grid-cols-6 gap-3 sm:gap-4 items-end h-48 pt-4 border-b border-[#CBD3E1] pb-2">
                {dataset.bars.map((bar, idx) => {
                  const heightPct = Math.max(18, Math.round((bar.value / maxBarValue) * 100));
                  const isSelected = idx === selectedBarIndex;
                  return (
                    <button
                      key={bar.label}
                      type="button"
                      onClick={() => setSelectedBarIndex(idx)}
                      aria-pressed={isSelected}
                      className="flex flex-col items-center justify-end gap-2 h-full group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006A63] rounded"
                    >
                      <span className="font-mono text-[12px] sm:text-[13px] font-medium text-[#444B59] tabular-nums">
                        {dataset.unitPrefix}
                        {bar.value}
                      </span>
                      <div className="w-full flex items-end justify-center h-28">
                        <div
                          className={`w-8 sm:w-10 rounded-t transition-colors duration-150 ${
                            isSelected
                              ? 'bg-[#006A63]'
                              : 'bg-[#0C1829] group-hover:bg-[#006A63]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span
                        className={`text-[12px] font-semibold ${
                          isSelected ? 'text-[#006A63]' : 'text-[#6C7587]'
                        }`}
                      >
                        {bar.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-lg border border-[#CBD3E1] p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-[#0C1829]">
                  {dataset.breakdownTitle}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#6C7587]">
                  {dataset.breakdownSubtitle}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {dataset.breakdown.map((row) => (
                  <div key={row.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#0C1829]">{row.name}</span>
                      <span className="font-mono text-[13px] font-medium text-[#444B59] tabular-nums">
                        {row.value} ({row.pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#EDF1F7] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#006A63] transition-all duration-200"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
