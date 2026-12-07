export const APIS_RESEARCH_DATA = {
  metadata: {
    acronym: 'APIS',
    title: 'AfCFTA Procurement Intelligence System',
    subtitle: 'AfCFTA Trade Facilitation & Cross-Border Procurement Performance Among Manufacturing Firms in Lagos, Ogun, and Kano States',
    totalRespondents: 200,
    validResponseRate: '100%',
    geographicalCoverage: ['Lagos State', 'Ogun State', 'Kano State'],
    sanityProjectId: 'g9haakiw',
    sanityDataset: 'production',
  },

  kpis: [
    {
      id: 'respondents',
      label: 'Total Respondents',
      value: '200',
      subtext: 'Lagos, Ogun & Kano States',
      accent: 'cyan',
      icon: 'users',
    },
    {
      id: 'response-rate',
      label: 'Valid Response Rate',
      value: '100%',
      subtext: 'Verified manufacturing firms',
      accent: 'teal',
      icon: 'check-circle-2',
    },
    {
      id: 'personal-awareness',
      label: 'Personal AfCFTA Awareness',
      value: '76.5%',
      subtext: '153 of 200 respondents aware',
      accent: 'indigo',
      icon: 'lightbulb',
    },
    {
      id: 'measure-utilization',
      label: 'Facilitation Measure Usage',
      value: '19.5%',
      subtext: '57.0% awareness-to-usage gap',
      accent: 'amber',
      icon: 'layers',
    },
    {
      id: 'tariff-utilization',
      label: 'Preferential Tariff Usage',
      value: '11.0%',
      subtext: '1.0% confirmed Section D receipt',
      accent: 'coral',
      icon: 'percent',
    },
    {
      id: 'lead-time',
      label: 'Lead Time ≥ 5 Weeks',
      value: '53.0%',
      subtext: 'Typical cross-border procurement',
      accent: 'rose',
      icon: 'clock',
    },
    {
      id: 'road-impact',
      label: 'Road Infrastructure Impact',
      value: '94.0%',
      subtext: 'Agree road conditions affect efficiency',
      accent: 'emerald',
      icon: 'truck',
    },
  ],

  awarenessAndUtilization: {
    funnel: [
      { label: 'Personal Awareness of AfCFTA', value: 76.5, color: '#06B6D4' },
      { label: 'Organizational Awareness of Measures', value: 47.0, color: '#4F46E5' },
      { label: 'Awareness of Customs & Border Rules', value: 35.5, color: '#0D9488' },
      { label: 'Awareness of Preferential Tariffs', value: 27.0, color: '#8B5CF6' },
      { label: 'Actual Use of Trade Facilitation Measures', value: 19.5, color: '#F59E0B' },
      { label: 'Actual Use of Preferential Tariff Treatment', value: 11.0, color: '#F97316' },
    ],
    barriers: [
      { label: 'Lack of adequate information', value: 22.0, color: '#06B6D4' },
      { label: 'Difficulty meeting rules-of-origin requirements', value: 20.5, color: '#4F46E5' },
      { label: 'Documentation & certification difficulties', value: 16.5, color: '#F97316' },
    ],
    tariffNote:
      'Methodological Note: 11.0% reported general utilization of preferential tariff treatment, whereas 1.0% confirmed actually obtaining preferential tariff treatment on imported inputs in Section D. Both figures represent distinct reported measures.',
  },

  customsAndBorder: {
    indicators: [
      { label: 'Overall Customs & Border Simplification Index', score: 2.87, max: 5 },
      { label: 'Clearance Efficiency', score: 2.56, max: 5 },
      { label: 'Procedural Predictability', score: 2.51, max: 5 },
      { label: 'Border-Agency Coordination', score: 2.39, max: 5 },
    ],
    hypothesisSummary: {
      code: 'H01',
      title: 'Customs Simplification & Procurement Lead Time',
      statistic: 'r = -0.098, p = 0.189',
      decision: 'Null Hypothesis Accepted',
      interpretation:
        'No statistically significant linear correlation was found between customs simplification scores and procurement lead times alone.',
    },
  },

  tariffAndCosts: {
    costComponents: [
      { label: 'Direct Purchase Price', score: 3.83, max: 5, color: '#0B192C' },
      { label: 'Freight & Transportation', score: 3.64, max: 5, color: '#06B6D4' },
      { label: 'Customs Administrative Charges', score: 3.11, max: 5, color: '#4F46E5' },
      { label: 'Import Duties', score: 3.05, max: 5, color: '#0D9488' },
      { label: 'Insurance & Handling', score: 2.99, max: 5, color: '#F59E0B' },
    ],
    hypothesisSummary: {
      code: 'H02',
      title: 'Tariff-Preference Utilization & Input-Acquisition Costs',
      statistic: 'Welch t = 0.454, p = 0.653',
      decision: 'Null Hypothesis Accepted',
      interpretation:
        'Composite input-acquisition costs do not differ significantly between tariff-preference users and non-users because non-tariff cost drivers (direct price, freight, and administrative charges) dominate.',
    },
  },

  procurementPerformance: {
    fiveWeeksOrLonger: 53.0,
    underFiveWeeks: 47.0,
    stages: [
      {
        step: '01',
        title: 'Procurement Initiation',
        summary: 'Vendor qualification, AfCFTA eligibility verification, and rules-of-origin document preparation.',
        bottleneck: '22.0% cite inadequate operational AfCFTA guidance at initiation.',
      },
      {
        step: '02',
        title: 'Supplier Preparation',
        summary: 'Production scheduling, export packaging, and Certificate of Origin issuance in exporting state.',
        bottleneck: '20.5% face rules-of-origin compliance friction.',
      },
      {
        step: '03',
        title: 'International Transportation',
        summary: 'Cross-border transit corridors, regional freight forwarding, and cargo tracking.',
        bottleneck: 'Freight & transport ranks as the 2nd highest cost driver (Mean = 3.64).',
      },
      {
        step: '04',
        title: 'Customs Clearance',
        summary: 'Tariff classification, border-agency inspection, and electronic trade document processing.',
        bottleneck: 'Border-agency coordination scored lowest among customs indicators (Mean = 2.39).',
      },
      {
        step: '05',
        title: 'Receipt & Final Delivery',
        summary: 'Port-to-factory haulage, warehousing intake, and quality verification across Lagos, Ogun, and Kano.',
        bottleneck: '94.0% report road conditions directly influence procurement efficiency.',
      },
    ],
  },

  logisticsAndInfrastructure: {
    indicators: [
      { label: 'Road conditions influence procurement efficiency', percentage: 94.0, color: '#06B6D4' },
      { label: 'Poor infrastructure increases procurement lead times', percentage: 86.0, color: '#4F46E5' },
      { label: 'Logistics constraints increase input-acquisition costs', percentage: 75.0, color: '#F97316' },
    ],
    portEfficiencyMean: 2.73,
    moderation: {
      code: 'H03',
      interactionB: 0.269,
      pValue: 0.010,
      rSquaredChange: 0.0336,
      decision: 'Null Hypothesis Rejected (Significant Moderation)',
      slopes: {
        labels: ['Low Customs Simplification', 'Average Customs Simplification', 'High Customs Simplification'],
        weakInfra: [2.45, 2.52, 2.59],
        averageInfra: [2.62, 2.88, 3.14],
        strongInfra: [2.80, 3.25, 3.70],
      },
    },
  },

  hypotheses: [
    {
      code: 'H01',
      title: 'Customs Simplification & Procurement Lead Time',
      nullStatement: 'Customs and border-procedure simplification has no statistically significant relationship with cross-border procurement lead time.',
      method: 'Pearson Correlation Analysis (r)',
      statistic: 'r = -0.098',
      pValue: 'p = 0.189',
      alpha: 'α = 0.05',
      decision: 'Null Hypothesis Accepted',
      significant: false,
      explanation:
        'Simplifying customs procedures alone does not automatically shorten overall lead times when physical transport corridors and port bottlenecks remain unresolved.',
    },
    {
      code: 'H02',
      title: 'Tariff-Preference Utilization & Input-Acquisition Costs',
      nullStatement: 'There is no statistically significant difference in composite input-acquisition costs between firms utilizing AfCFTA tariff preferences and non-users.',
      method: 'Welch Two-Sample t-Test',
      statistic: 't = 0.454',
      pValue: 'p = 0.653',
      alpha: 'α = 0.05',
      decision: 'Null Hypothesis Accepted',
      significant: false,
      explanation:
        'Low tariff utilization (11.0% general; 1.0% confirmed Section D receipt) combined with high freight (3.64) and administrative charges (3.11) prevents measurable cost reduction.',
    },
    {
      code: 'H03',
      title: 'Moderating Effect of Transport & Logistics Infrastructure',
      nullStatement: 'Transport and logistics infrastructure does not significantly moderate the relationship between customs simplification and procurement efficiency.',
      method: 'Moderated Hierarchical Regression',
      statistic: 'B = 0.269, ΔR² = 0.0336',
      pValue: 'p = 0.010',
      alpha: 'α = 0.05',
      decision: 'Null Hypothesis Rejected',
      significant: true,
      explanation:
        'Infrastructure quality significantly moderates procurement efficiency (p = 0.010): customs reforms yield substantially stronger efficiency gains where road, port, and freight infrastructure are stronger.',
    },
  ],

  recommendations: [
    {
      id: 'rec-1',
      tag: 'Trade Facilitation',
      title: 'Expand Practical AfCFTA Information & Rules-of-Origin Support',
      description:
        'Establish sector-specific compliance clinics and digital rules-of-origin toolkits to close the 57.0% gap between general awareness (76.5%) and practical utilization (19.5%).',
    },
    {
      id: 'rec-2',
      tag: 'Border Governance',
      title: 'Strengthen Inter-Agency Coordination & Border Predictability',
      description:
        'Integrate customs, standards, and port inspection workflows under a single-window clearance protocol to improve border-agency coordination (2.39) and procedural predictability (2.51).',
    },
    {
      id: 'rec-3',
      tag: 'Cost Structure',
      title: 'Address Non-Tariff Cost Drivers Alongside Tariff Concessions',
      description:
        'Target freight charges (3.64) and customs administrative fees (3.11) alongside tariff schedules so firms experience real landed-cost savings.',
    },
    {
      id: 'rec-4',
      tag: 'Infrastructure Synergy',
      title: 'Synchronize Customs Modernization with Logistics Infrastructure Upgrades',
      description:
        'Pair digital customs reforms with arterial road, rail, and port terminal upgrades (port efficiency mean = 2.73), leveraging the statistically significant moderation effect (B = 0.269, p = 0.010).',
    },
    {
      id: 'rec-5',
      tag: 'Firm Capability',
      title: 'Build Internal Trade-Compliance & Supply-Chain Resilience',
      description:
        'Train in-house procurement teams across Lagos, Ogun, and Kano manufacturing hubs on certificate-of-origin documentation and multi-corridor sourcing.',
    },
  ],
};