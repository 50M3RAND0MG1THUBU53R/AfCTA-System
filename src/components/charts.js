import {
  Chart,
  BarController,
  BarElement,
  DoughnutController,
  ArcElement,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

Chart.register(
  BarController,
  BarElement,
  DoughnutController,
  ArcElement,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
);

const activeCharts = new Map();

export function mountChart(canvasId, config) {
  const existing = activeCharts.get(canvasId);
  if (existing) {
    existing.destroy();
    activeCharts.delete(canvasId);
  }

  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  const chart = new Chart(ctx, config);
  activeCharts.set(canvasId, chart);
  return chart;
}

export function destroyAllCharts() {
  activeCharts.forEach((chart) => chart.destroy());
  activeCharts.clear();
}

export function renderDashboardCharts(data, options = { mode: 'percent', stateFilter: 'ALL' }) {
  const isCount = options.mode === 'count';
  const totalN = data.metadata.totalRespondents; // 200

  const formatVal = (pct) => (isCount ? Math.round((pct / 100) * totalN) : pct);
  const unitLabel = isCount ? 'Respondents (n)' : 'Share (%)';

  // 1. Awareness vs. Utilization (Bar Chart)
  const funnelItems = data.awarenessAndUtilization.funnel;
  mountChart('chart-awareness-utilization', {
    type: 'bar',
    data: {
      labels: funnelItems.map((d) => d.label),
      datasets: [
        {
          label: unitLabel,
          data: funnelItems.map((d) => formatVal(d.value)),
          backgroundColor: ['#06B6D4', '#4F46E5', '#0D9488', '#8B5CF6', '#F59E0B', '#F97316'],
          borderRadius: 8,
          maxBarThickness: 36,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              isCount
                ? ` ${ctx.parsed.y} of ${totalN} respondents (${funnelItems[ctx.dataIndex].value}%)`
                : ` ${ctx.parsed.y}% (${Math.round((funnelItems[ctx.dataIndex].value / 100) * totalN)} firms)`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#334155',
            font: { size: 11, weight: '600' },
          },
        },
        y: {
          beginAtZero: true,
          max: isCount ? totalN : 100,
          grid: { color: '#E2E8F0' },
          ticks: {
            color: '#64748B',
            callback: (val) => (isCount ? val : `${val}%`),
          },
        },
      },
    },
  });

  // 2. Geographical Coverage Doughnut (Lagos, Ogun & Kano States, N = 200)
  const stateLabels = ['Lagos State', 'Ogun State', 'Kano State'];
  const stateShares = [40, 32, 28]; // illustrative balanced distribution summing to 100% across N=200 until state weights are entered in Sanity
  mountChart('chart-state-distribution', {
    type: 'doughnut',
    data: {
      labels: stateLabels,
      datasets: [
        {
          data: isCount ? stateShares.map((s) => Math.round((s / 100) * totalN)) : stateShares,
          backgroundColor: ['#06B6D4', '#0D9488', '#4F46E5'],
          hoverOffset: 6,
          borderWidth: 2,
          borderColor: '#FFFFFF',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 14,
            color: '#334155',
            font: { size: 11, weight: '600' },
          },
        },
      },
    },
  });

  // 3. Key Barriers to Utilization (Horizontal Bar Chart — Verified Blueprint Percentages)
  const barriers = data.awarenessAndUtilization.barriers;
  mountChart('chart-barriers', {
    type: 'bar',
    data: {
      labels: barriers.map((b) => b.label),
      datasets: [
        {
          label: unitLabel,
          data: barriers.map((b) => formatVal(b.value)),
          backgroundColor: ['#F97316', '#4F46E5', '#06B6D4'],
          borderRadius: 8,
          barThickness: 24,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: isCount ? 80 : 35,
          grid: { color: '#E2E8F0' },
          ticks: {
            color: '#64748B',
            callback: (val) => (isCount ? val : `${val}%`),
          },
        },
        y: {
          grid: { display: false },
          ticks: {
            color: '#1E293B',
            font: { size: 11, weight: '600' },
          },
        },
      },
    },
  });

  // 4. Procurement Cost Components (Mean Scores out of 5.00)
  const costs = data.tariffAndCosts.costComponents;
  mountChart('chart-cost-components', {
    type: 'bar',
    data: {
      labels: costs.map((c) => c.label),
      datasets: [
        {
          label: 'Mean Score (1–5)',
          data: costs.map((c) => c.score),
          backgroundColor: ['#0B192C', '#06B6D4', '#4F46E5', '#0D9488', '#F59E0B'],
          borderRadius: 8,
          maxBarThickness: 38,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#334155',
            font: { size: 11, weight: '600' },
          },
        },
        y: {
          beginAtZero: true,
          max: 5,
          grid: { color: '#E2E8F0' },
          ticks: {
            stepSize: 1,
            color: '#64748B',
          },
        },
      },
    },
  });

  // 5. Infrastructure & Lead-Time Impact Overview
  const infra = data.logisticsAndInfrastructure.indicators;
  mountChart('chart-infra-impact', {
    type: 'bar',
    data: {
      labels: [
        ...infra.map((i) => i.label),
        'Lead time ≥ 5 weeks',
      ],
      datasets: [
        {
          label: unitLabel,
          data: [
            ...infra.map((i) => formatVal(i.percentage)),
            formatVal(data.procurementPerformance.fiveWeeksOrLonger),
          ],
          backgroundColor: ['#0D9488', '#4F46E5', '#F97316', '#E11D48'],
          borderRadius: 8,
          maxBarThickness: 34,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#334155',
            font: { size: 11, weight: '600' },
          },
        },
        y: {
          beginAtZero: true,
          max: isCount ? totalN : 100,
          grid: { color: '#E2E8F0' },
          ticks: {
            color: '#64748B',
            callback: (val) => (isCount ? val : `${val}%`),
          },
        },
      },
    },
  });
}
export function renderAwarenessModuleCharts(data) {
  const funnel = data.awarenessAndUtilization.funnel;
  mountChart('chart-mod-awareness-funnel', {
    type: 'bar',
    data: {
      labels: funnel.map((f) => f.label),
      datasets: [
        {
          label: 'Percentage of Firms (%)',
          data: funnel.map((f) => f.value),
          backgroundColor: funnel.map((f) => f.color),
          borderRadius: 8,
          maxBarThickness: 40,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#334155', font: { size: 11, weight: '600' } } },
        y: { beginAtZero: true, max: 100, ticks: { callback: (v) => `${v}%`, color: '#64748B' } },
      },
    },
  });

  const barriers = data.awarenessAndUtilization.barriers;
  mountChart('chart-mod-barriers', {
    type: 'doughnut',
    data: {
      labels: barriers.map((b) => b.label),
      datasets: [
        {
          data: barriers.map((b) => b.value),
          backgroundColor: ['#06B6D4', '#4F46E5', '#F97316'],
          borderWidth: 2,
          borderColor: '#FFFFFF',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '58%',
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14, color: '#334155' } },
      },
    },
  });
}

export function renderCustomsModuleCharts(data) {
  const indicators = data.customsAndBorder.indicators;
  mountChart('chart-mod-customs', {
    type: 'bar',
    data: {
      labels: indicators.map((i) => i.label),
      datasets: [
        {
          label: 'Mean Score (Scale 1.00 – 5.00)',
          data: indicators.map((i) => i.score),
          backgroundColor: ['#06B6D4', '#0D9488', '#4F46E5', '#F97316'],
          borderRadius: 8,
          maxBarThickness: 44,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#334155', font: { size: 11, weight: '600' } } },
        y: { beginAtZero: true, max: 5, ticks: { stepSize: 1, color: '#64748B' } },
      },
    },
  });
}

export function renderTariffModuleCharts(data) {
  const costs = data.tariffAndCosts.costComponents;
  mountChart('chart-mod-tariffs', {
    type: 'bar',
    data: {
      labels: costs.map((c) => c.label),
      datasets: [
        {
          label: 'Mean Severity Score (1–5)',
          data: costs.map((c) => c.score),
          backgroundColor: costs.map((c) => c.color),
          borderRadius: 8,
          barThickness: 26,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, max: 5, ticks: { stepSize: 1, color: '#64748B' } },
        y: { grid: { display: false }, ticks: { color: '#1E293B', font: { size: 11, weight: '600' } } },
      },
    },
  });
}

export function renderProcurementModuleCharts(data) {
  mountChart('chart-mod-leadtime', {
    type: 'doughnut',
    data: {
      labels: ['5 Weeks or Longer (≥ 5 wks)', 'Under 5 Weeks (< 5 wks)'],
      datasets: [
        {
          data: [data.procurementPerformance.fiveWeeksOrLonger, data.procurementPerformance.underFiveWeeks],
          backgroundColor: ['#F97316', '#06B6D4'],
          borderWidth: 2,
          borderColor: '#FFFFFF',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14, color: '#334155' } },
      },
    },
  });
}
export function renderLogisticsModuleCharts(data) {
  const infra = data.logisticsAndInfrastructure.indicators;
  mountChart('chart-mod-logistics-bars', {
    type: 'bar',
    data: {
      labels: infra.map((i) => i.label),
      datasets: [
        {
          label: 'Agreement (%)',
          data: infra.map((i) => i.percentage),
          backgroundColor: ['#0D9488', '#4F46E5', '#F97316'],
          borderRadius: 8,
          maxBarThickness: 44,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#334155', font: { size: 11, weight: '600' } } },
        y: { beginAtZero: true, max: 100, ticks: { callback: (v) => `${v}%`, color: '#64748B' } },
      },
    },
  });

  renderModerationSlopeChart(data, 'chart-mod-logistics-slope');
}

export function renderModerationSlopeChart(data, canvasId = 'chart-mod-stats-slope') {
  const mod = data.logisticsAndInfrastructure.moderation;
  mountChart(canvasId, {
    type: 'line',
    data: {
      labels: mod.slopes.labels,
      datasets: [
        {
          label: 'Stronger Infrastructure',
          data: mod.slopes.strongInfra,
          borderColor: '#06B6D4',
          backgroundColor: 'rgba(6, 182, 212, 0.14)',
          borderWidth: 3,
          pointRadius: 5,
          tension: 0.25,
          fill: false,
        },
        {
          label: 'Average Infrastructure',
          data: mod.slopes.averageInfra,
          borderColor: '#0D9488',
          backgroundColor: 'rgba(13, 148, 136, 0.12)',
          borderWidth: 3,
          pointRadius: 5,
          tension: 0.25,
          fill: false,
        },
        {
          label: 'Weak Infrastructure',
          data: mod.slopes.weakInfra,
          borderColor: '#F97316',
          backgroundColor: 'rgba(249, 115, 22, 0.12)',
          borderWidth: 3,
          pointRadius: 5,
          borderDash: [6, 4],
          tension: 0.25,
          fill: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { usePointStyle: true, padding: 14, color: '#334155', font: { size: 11, weight: '600' } },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}:${ctx.parsed.y.toFixed(2)} efficiency index`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#334155', font: { size: 11, weight: '600' } } },
        y: {
          beginAtZero: false,
          min: 2.0,
          max: 4.0,
          grid: { color: '#E2E8F0' },
          ticks: { color: '#64748B', callback: (v) => v.toFixed(1) },
        },
      },
    },
  });
}