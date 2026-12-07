import '../styles/main.css';
import { APIS_RESEARCH_DATA } from '../data/researchData.js';
import { fetchSanityData } from '../lib/sanityClient.js';
import { APIS_CMS_QUERIES } from '../lib/queries.js';
import { renderShell } from '../components/shell.js';
import { renderDashboardPage } from '../pages/dashboard.js';
import {
  renderAwarenessPage,
  renderCustomsPage,
  renderTariffsPage,
  renderProcurementPage,
} from '../pages/researchModules.js';
import {
  renderLogisticsPage,
  renderStatisticsPage,
  renderReportsPage,
  renderAboutPage,
} from '../pages/analysisAndReports.js';
import { renderSettingsPage } from '../pages/settings.js';
import {
  renderDashboardCharts,
  renderAwarenessModuleCharts,
  renderCustomsModuleCharts,
  renderTariffModuleCharts,
  renderProcurementModuleCharts,
  renderLogisticsModuleCharts,
  renderModerationSlopeChart,
  destroyAllCharts,
} from '../components/charts.js';

const uiState = {
  route: 'dashboard',
  mode: 'percent',
  selectedStageIndex: 0,
  cmsStatus: {
    checked: false,
    ok: false,
    counts: null,
    error: null,
  },
};

const ROUTE_META = {
  dashboard: {
    title: 'Executive Research Dashboard',
    subtitle: 'AfCFTA Trade Facilitation, Procurement Performance & Infrastructure Moderation (N = 200)',
  },
  awareness: {
    title: 'AfCFTA Awareness & Utilization',
    subtitle: 'Objective 1: Personal vs. organizational awareness, tariff uptake & adoption barriers',
  },
  customs: {
    title: 'Customs & Border-Procedure Analysis',
    subtitle: 'Simplification index, clearance efficiency & Hypothesis 1 correlation',
  },
  tariffs: {
    title: 'AfCFTA Tariff Preferences & Procurement Costs',
    subtitle: 'Input-acquisition cost components & Hypothesis 2 Welch t-test comparison',
  },
  procurement: {
    title: 'Procurement & Supply-Chain Performance',
    subtitle: 'Cross-border lead-time distribution & five-stage procurement workflow',
  },
  logistics: {
    title: 'Logistics & Infrastructure Performance',
    subtitle: 'Moderating influence of road, port & freight infrastructure (Hypothesis 3)',
  },
  statistics: {
    title: 'Statistical Analysis & Hypothesis Testing',
    subtitle: 'Empirical verification of H01, H02, and H03 across 200 manufacturing firms',
  },
  reports: {
    title: 'Research Reports & Strategic Recommendations',
    subtitle: 'Actionable trade-policy & supply-chain recommendations with printable brief',
  },
  about: {
    title: 'About the APIS Research Study',
    subtitle: 'Methodology, geographical scope (Lagos, Ogun & Kano), and research objectives',
  },
  settings: {
    title: 'Sanity CMS & System Configuration',
    subtitle: 'Live Content Lake connection (Project ID: g9haakiw) & schema governance',
  },
};

async function runSanityConnectionTest() {
  try {
    const [metrics, findings, reports] = await Promise.all([
      fetchSanityData(APIS_CMS_QUERIES.metrics, {}, []),
      fetchSanityData(APIS_CMS_QUERIES.findings, {}, []),
      fetchSanityData(APIS_CMS_QUERIES.reports, {}, []),
    ]);
    uiState.cmsStatus = {
      checked: true,
      ok: true,
      counts: {
        metrics: metrics.length,
        findings: findings.length,
        reports: reports.length,
      },
      error: null,
    };
  } catch (err) {
    uiState.cmsStatus = {
      checked: true,
      ok: false,
      counts: null,
      error: err?.message || 'Sanity query failed',
    };
  }
  renderApp();
}

function bindEvents() {
  const sidebar = document.getElementById('apis-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const openBtn = document.getElementById('open-sidebar-btn');
  const closeBtn = document.getElementById('close-sidebar-btn');

  const closeDrawer = () => {
    sidebar?.classList.add('-translate-x-full');
    backdrop?.classList.add('hidden');
  };

  openBtn?.addEventListener('click', () => {
    sidebar?.classList.remove('-translate-x-full');
    backdrop?.classList.remove('hidden');
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-route');
      if (target) {
        uiState.route = target;
        closeDrawer();
        renderApp();
      }
    });
  });

  document.querySelectorAll('.metric-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-metric-mode');
      if (mode && mode !== uiState.mode) {
        uiState.mode = mode;
        renderApp();
      }
    });
  });

  document.querySelectorAll('.stage-selector').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-stage-index'));
      if (!Number.isNaN(idx)) {
        uiState.selectedStageIndex = idx;
        renderApp();
      }
    });
  });

  document.getElementById('print-report-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('test-sanity-btn')?.addEventListener('click', () => {
    runSanityConnectionTest();
  });
}

function renderApp() {
  destroyAllCharts();
  const app = document.getElementById('app');
  if (!app) return;

  const meta = ROUTE_META[uiState.route] || ROUTE_META.dashboard;
  let bodyHtml = '';

  switch (uiState.route) {
    case 'dashboard':
      bodyHtml = renderDashboardPage(APIS_RESEARCH_DATA, uiState);
      break;
    case 'awareness':
      bodyHtml = renderAwarenessPage(APIS_RESEARCH_DATA);
      break;
    case 'customs':
      bodyHtml = renderCustomsPage(APIS_RESEARCH_DATA);
      break;
    case 'tariffs':
      bodyHtml = renderTariffsPage(APIS_RESEARCH_DATA);
      break;
    case 'procurement':
      bodyHtml = renderProcurementPage(APIS_RESEARCH_DATA, uiState.selectedStageIndex);
      break;
    case 'logistics':
      bodyHtml = renderLogisticsPage(APIS_RESEARCH_DATA);
      break;
    case 'statistics':
      bodyHtml = renderStatisticsPage(APIS_RESEARCH_DATA);
      break;
    case 'reports':
      bodyHtml = renderReportsPage(APIS_RESEARCH_DATA);
      break;
    case 'about':
      bodyHtml = renderAboutPage(APIS_RESEARCH_DATA);
      break;
    case 'settings':
      bodyHtml = renderSettingsPage(APIS_RESEARCH_DATA, uiState.cmsStatus);
      break;
    default:
      bodyHtml = renderDashboardPage(APIS_RESEARCH_DATA, uiState);
  }

  const badgeText = uiState.cmsStatus.ok ? 'Sanity Connected (g9haakiw)' : 'Verified Local Dataset';
  app.innerHTML = renderShell(uiState.route, meta.title, meta.subtitle, bodyHtml, badgeText);
  bindEvents();

  if (uiState.route === 'dashboard') {
    renderDashboardCharts(APIS_RESEARCH_DATA, { mode: uiState.mode });
  } else if (uiState.route === 'awareness') {
    renderAwarenessModuleCharts(APIS_RESEARCH_DATA);
  } else if (uiState.route === 'customs') {
    renderCustomsModuleCharts(APIS_RESEARCH_DATA);
  } else if (uiState.route === 'tariffs') {
    renderTariffModuleCharts(APIS_RESEARCH_DATA);
  } else if (uiState.route === 'procurement') {
    renderProcurementModuleCharts(APIS_RESEARCH_DATA);
  } else if (uiState.route === 'logistics') {
    renderLogisticsModuleCharts(APIS_RESEARCH_DATA);
  } else if (uiState.route === 'statistics') {
    renderModerationSlopeChart(APIS_RESEARCH_DATA, 'chart-mod-stats-slope');
  }
}

renderApp();