export type RequirementType =
  | 'it-hardware'
  | 'admin-supply'
  | 'mis-excel'
  | 'crm-ai'
  | 'website'
  | 'other';

export type ExplorerCategory =
  | 'all'
  | 'it-hardware'
  | 'mis-excel'
  | 'crm-ai'
  | 'admin-supply';

export type ExplorerTimeline = 'all' | '24-hours' | '3-5-days' | '1-2-weeks';

export interface ExplorerSolution {
  id: string;
  title: string;
  category: Exclude<ExplorerCategory, 'all'>;
  categoryLabel: string;
  timeline: Exclude<ExplorerTimeline, 'all'>;
  timelineLabel: string;
  description: string;
  ctaLabel: string;
  requirementValue: RequirementType;
  keywords: string;
}

export const EXPLORER_CATEGORIES: { id: ExplorerCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions' },
  { id: 'it-hardware', label: 'IT Hardware' },
  { id: 'mis-excel', label: 'MIS & Excel' },
  { id: 'crm-ai', label: 'CRM & AI' },
  { id: 'admin-supply', label: 'Admin Supply' },
];

export const EXPLORER_SOLUTIONS: ExplorerSolution[] = [
  {
    id: 'daily-sales-stock-mis',
    title: 'Daily Sales & Stock MIS',
    category: 'mis-excel',
    categoryLabel: 'MIS & Excel',
    timeline: '3-5-days',
    timelineLabel: '3–5 Days',
    description:
      'Automated Excel + Power Query pack consolidating branch sales, stock aging, and receivables.',
    ctaLabel: 'Request Template',
    requirementValue: 'mis-excel',
    keywords: 'automated daily sales inventory mis excel power query reporting',
  },
  {
    id: 'team-laptop-bundle',
    title: 'Team Laptop Bundle (10+)',
    category: 'it-hardware',
    categoryLabel: 'IT Hardware',
    timeline: '24-hours',
    timelineLabel: '24 Hours',
    description:
      'Commercial-grade laptops pre-configured with OS, warranty registration, and GST tax invoice.',
    ctaLabel: 'Request Quote',
    requirementValue: 'it-hardware',
    keywords: 'startup laptop workstation bundle commercial thinkpad dell hp gst',
  },
  {
    id: 'founder-revenue-dashboard',
    title: 'Founder Revenue Dashboard',
    category: 'crm-ai',
    categoryLabel: 'CRM & AI',
    timeline: '1-2-weeks',
    timelineLabel: '1–2 Weeks',
    description:
      'Interactive Power BI dashboard tracking cashflow, margin trends, and overdue client invoices.',
    ctaLabel: 'Request Demo',
    requirementValue: 'crm-ai',
    keywords: 'founder ai revenue receivables dashboard power bi anomaly alerts',
  },
  {
    id: 'gst-invoice-tally-sync',
    title: 'GST Invoice & Tally Sync',
    category: 'mis-excel',
    categoryLabel: 'MIS & Excel',
    timeline: '3-5-days',
    timelineLabel: '3–5 Days',
    description:
      'Structured vendor bill capture and automated GSTR-2B reconciliation ready for monthly filing.',
    ctaLabel: 'Request Workflow',
    requirementValue: 'mis-excel',
    keywords: 'gst invoice digitization tally sync data operations reconciliation',
  },
  {
    id: 'b2b-lead-deal-crm',
    title: 'B2B Lead & Deal CRM',
    category: 'crm-ai',
    categoryLabel: 'CRM & AI',
    timeline: '1-2-weeks',
    timelineLabel: '1–2 Weeks',
    description:
      'Zero-bloat custom CRM with inquiry capture, follow-up alerts, and team conversion metrics.',
    ctaLabel: 'Request Demo',
    requirementValue: 'crm-ai',
    keywords: 'b2b lead follow up crm pipeline whatsapp reminders sales',
  },
  {
    id: 'office-printer-ups-pack',
    title: 'Office Printer & UPS Pack',
    category: 'admin-supply',
    categoryLabel: 'Admin Supply',
    timeline: '24-hours',
    timelineLabel: '24 Hours',
    description:
      'Multifunction printers, power backup units, and scheduled toner refills under one vendor code.',
    ctaLabel: 'Request Quote',
    requirementValue: 'admin-supply',
    keywords: 'office printer ups annual supply pack conference av consumables',
  },
];

export type DashboardView = 'mis' | 'hardware';
export type DashboardPeriod = 'q4' | 'q3' | '30d';

export interface DashboardDataset {
  status: string;
  kpis: [
    { label: string; val: string; sub: string },
    { label: string; val: string; sub: string },
    { label: string; val: string; sub: string }
  ];
  chartTitle: string;
  unitPrefix: string;
  unitSuffix: string;
  bars: { label: string; value: number }[];
  breakdownTitle: string;
  breakdownSubtitle: string;
  breakdown: { name: string; value: string; pct: number }[];
}

export const DASHBOARD_DATA: Record<
  DashboardView,
  Record<DashboardPeriod, DashboardDataset>
> = {
  mis: {
    q4: {
      status: 'GST & Tally Synced',
      kpis: [
        {
          label: 'Monthly Revenue Tracked',
          val: '₹48.6L',
          sub: '+14.2% vs prior quarter',
        },
        {
          label: 'Receivables Collected',
          val: '92.4%',
          sub: '₹3.7L pending < 15 days',
        },
        {
          label: 'Manual Effort Saved',
          val: '38 hrs/mo',
          sub: 'Automated daily MIS pack',
        },
      ],
      chartTitle: 'Monthly Revenue Trend (₹ Lakhs)',
      unitPrefix: '₹',
      unitSuffix: 'L',
      bars: [
        { label: 'Oct', value: 36.2 },
        { label: 'Nov', value: 39.8 },
        { label: 'Dec', value: 42.1 },
        { label: 'Jan', value: 41.5 },
        { label: 'Feb', value: 44.9 },
        { label: 'Mar', value: 48.6 },
      ],
      breakdownTitle: 'Branch Contribution',
      breakdownSubtitle: 'Share across active Indian offices',
      breakdown: [
        { name: 'Mumbai HQ', value: '₹19.4L', pct: 40 },
        { name: 'Bengaluru Ops', value: '₹13.6L', pct: 28 },
        { name: 'Delhi NCR', value: '₹9.7L', pct: 20 },
        { name: 'Pune Hub', value: '₹5.9L', pct: 12 },
      ],
    },
    q3: {
      status: 'Q3 Audited Pack',
      kpis: [
        {
          label: 'Monthly Revenue Tracked',
          val: '₹42.1L',
          sub: '+9.6% vs Q2 FY26',
        },
        {
          label: 'Receivables Collected',
          val: '89.8%',
          sub: '₹4.3L pending < 15 days',
        },
        {
          label: 'Manual Effort Saved',
          val: '34 hrs/mo',
          sub: 'Automated daily MIS pack',
        },
      ],
      chartTitle: 'Quarterly Revenue Trend (₹ Lakhs)',
      unitPrefix: '₹',
      unitSuffix: 'L',
      bars: [
        { label: 'Jul', value: 31.0 },
        { label: 'Aug', value: 33.4 },
        { label: 'Sep', value: 35.1 },
        { label: 'Oct', value: 36.2 },
        { label: 'Nov', value: 39.8 },
        { label: 'Dec', value: 42.1 },
      ],
      breakdownTitle: 'Branch Contribution',
      breakdownSubtitle: 'Share across active Indian offices',
      breakdown: [
        { name: 'Mumbai HQ', value: '₹17.2L', pct: 41 },
        { name: 'Bengaluru Ops', value: '₹11.4L', pct: 27 },
        { name: 'Delhi NCR', value: '₹8.4L', pct: 20 },
        { name: 'Pune Hub', value: '₹5.1L', pct: 12 },
      ],
    },
    '30d': {
      status: 'Live Daily Refresh',
      kpis: [
        {
          label: '30-Day Revenue Tracked',
          val: '₹16.8L',
          sub: '+11.4% vs prior 30d',
        },
        {
          label: 'Receivables Collected',
          val: '94.1%',
          sub: '₹0.98L pending < 7 days',
        },
        {
          label: 'Reports Dispatched',
          val: '26 packs',
          sub: 'Zero manual errors',
        },
      ],
      chartTitle: 'Weekly Billing Velocity (₹ Lakhs)',
      unitPrefix: '₹',
      unitSuffix: 'L',
      bars: [
        { label: 'W1', value: 2.4 },
        { label: 'W2', value: 2.7 },
        { label: 'W3', value: 2.5 },
        { label: 'W4', value: 2.9 },
        { label: 'W5', value: 3.1 },
        { label: 'W6', value: 3.2 },
      ],
      breakdownTitle: 'Branch Contribution',
      breakdownSubtitle: 'Share across active Indian offices',
      breakdown: [
        { name: 'Mumbai HQ', value: '₹6.9L', pct: 41 },
        { name: 'Bengaluru Ops', value: '₹4.7L', pct: 28 },
        { name: 'Delhi NCR', value: '₹3.2L', pct: 19 },
        { name: 'Pune Hub', value: '₹2.0L', pct: 12 },
      ],
    },
  },
  hardware: {
    q4: {
      status: '100% Warranty Tracked',
      kpis: [
        {
          label: 'Units Delivered',
          val: '142 Units',
          sub: 'Laptops, desktops & UPS',
        },
        {
          label: 'On-Time SLA',
          val: '97.2%',
          sub: 'Avg 3.4-day delivery',
        },
        {
          label: 'GST Input Claimed',
          val: '100%',
          sub: 'Verified HSN invoices',
        },
      ],
      chartTitle: 'Monthly Hardware Dispatches (Units)',
      unitPrefix: '',
      unitSuffix: ' units',
      bars: [
        { label: 'Oct', value: 18 },
        { label: 'Nov', value: 22 },
        { label: 'Dec', value: 27 },
        { label: 'Jan', value: 21 },
        { label: 'Feb', value: 25 },
        { label: 'Mar', value: 29 },
      ],
      breakdownTitle: 'Asset Category Mix',
      breakdownSubtitle: 'Share across dispatched equipment',
      breakdown: [
        { name: 'Business Laptops', value: '74 units', pct: 52 },
        { name: 'Monitors & Docks', value: '34 units', pct: 24 },
        { name: 'Networking & Firewalls', value: '20 units', pct: 14 },
        { name: 'UPS & Printers', value: '14 units', pct: 10 },
      ],
    },
    q3: {
      status: 'Q3 Fleet Audit Complete',
      kpis: [
        {
          label: 'Units Delivered',
          val: '118 Units',
          sub: 'Across 4 office hubs',
        },
        {
          label: 'On-Time SLA',
          val: '95.8%',
          sub: 'Avg 3.8-day delivery',
        },
        {
          label: 'GST Input Claimed',
          val: '100%',
          sub: 'Verified HSN invoices',
        },
      ],
      chartTitle: 'Quarterly Hardware Dispatches (Units)',
      unitPrefix: '',
      unitSuffix: ' units',
      bars: [
        { label: 'Jul', value: 15 },
        { label: 'Aug', value: 19 },
        { label: 'Sep', value: 17 },
        { label: 'Oct', value: 18 },
        { label: 'Nov', value: 22 },
        { label: 'Dec', value: 27 },
      ],
      breakdownTitle: 'Asset Category Mix',
      breakdownSubtitle: 'Share across dispatched equipment',
      breakdown: [
        { name: 'Business Laptops', value: '59 units', pct: 50 },
        { name: 'Monitors & Docks', value: '30 units', pct: 25 },
        { name: 'Networking & Firewalls', value: '18 units', pct: 15 },
        { name: 'UPS & Printers', value: '11 units', pct: 10 },
      ],
    },
    '30d': {
      status: 'Active Dispatch Queue',
      kpis: [
        {
          label: 'Units Delivered',
          val: '36 Units',
          sub: '28 laptops, 8 monitors',
        },
        {
          label: 'On-Time SLA',
          val: '100%',
          sub: 'Avg 2.9-day delivery',
        },
        {
          label: 'GST Input Claimed',
          val: '100%',
          sub: 'Verified HSN invoices',
        },
      ],
      chartTitle: 'Weekly Hardware Dispatches (Units)',
      unitPrefix: '',
      unitSuffix: ' units',
      bars: [
        { label: 'W1', value: 4 },
        { label: 'W2', value: 6 },
        { label: 'W3', value: 5 },
        { label: 'W4', value: 7 },
        { label: 'W5', value: 6 },
        { label: 'W6', value: 8 },
      ],
      breakdownTitle: 'Asset Category Mix',
      breakdownSubtitle: 'Share across dispatched equipment',
      breakdown: [
        { name: 'Business Laptops', value: '20 units', pct: 56 },
        { name: 'Monitors & Docks', value: '8 units', pct: 22 },
        { name: 'Networking & Firewalls', value: '5 units', pct: 14 },
        { name: 'UPS & Printers', value: '3 units', pct: 8 },
      ],
    },
  },
};

export interface RetainerPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: string;
  annualPrice: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const RETAINER_PLANS: RetainerPlan[] = [
  {
    id: 'starter-mis',
    name: 'Starter MIS',
    audience: 'Small Teams',
    monthlyPrice: '₹14,999',
    annualPrice: '₹12,750',
    description:
      'Automated weekly MIS packs and Excel reconciliation for single-office teams.',
    features: [
      'Weekly automated MIS & sales pack',
      '1 branch or warehouse data feed',
      'Monthly GST tax invoice (HSN 9983)',
    ],
    ctaLabel: 'Choose Starter MIS',
  },
  {
    id: 'growth-partner',
    name: 'Growth Partner',
    audience: 'Most Popular',
    monthlyPrice: '₹34,999',
    annualPrice: '₹29,750',
    description:
      'Daily MIS dashboards, custom CRM, and priority IT hardware procurement desk.',
    features: [
      'Daily MIS + Founder AI Dashboard',
      'Up to 5 branches & Tally/GSTR sync',
      'Priority hardware quotes & Net-15 PO terms',
    ],
    ctaLabel: 'Choose Growth Partner',
    featured: true,
  },
  {
    id: 'enterprise-desk',
    name: 'Enterprise Desk',
    audience: 'Multi-City',
    monthlyPrice: '₹74,999',
    annualPrice: '₹63,750',
    description:
      'Dedicated data operations specialist with pan-India hardware rollout and AMC.',
    features: [
      'Dedicated data ops & CRM engineer',
      'Unlimited branches & ERP connectors',
      'SLA-backed WhatsApp & phone support',
    ],
    ctaLabel: 'Choose Enterprise Desk',
  },
];
