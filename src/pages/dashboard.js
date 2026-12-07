import { renderIcon } from '../components/icons.js';

const ACCENT_STYLES = {
  cyan: 'from-cyan-500 to-sky-600 bg-cyan-50 text-cyan-700 border-cyan-200',
  teal: 'from-teal-500 to-emerald-600 bg-teal-50 text-teal-700 border-teal-200',
  indigo: 'from-indigo-500 to-violet-600 bg-indigo-50 text-indigo-700 border-indigo-200',
  amber: 'from-amber-500 to-orange-500 bg-amber-50 text-amber-700 border-amber-200',
  coral: 'from-orange-500 to-rose-500 bg-orange-50 text-orange-700 border-orange-200',
  rose: 'from-rose-500 to-pink-600 bg-rose-50 text-rose-700 border-rose-200',
  emerald: 'from-emerald-500 to-teal-600 bg-emerald-50 text-emerald-700 border-emerald-200',
};

export function renderDashboardPage(data, uiState = { mode: 'percent' }) {
  const isCount = uiState.mode === 'count';

  return `
    <!-- Vibrant Research Hero Banner -->
    <section class="apis-gradient-banner rounded-2xl p-6 sm:p-8 text-white shadow-lg mb-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-cyan-200 text-xs font-semibold mb-3">
            ${renderIcon('sparkles', 'w-3.5 h-3.5 text-amber-300')}
            <span>AfCFTA Manufacturing Procurement Intelligence • N = 200</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            Cross-Border Trade Facilitation &amp; Procurement Efficiency Analytics
          </h2>
          <p class="text-sm sm:text-base text-cyan-100/90 mt-2 leading-relaxed">
            ${data.metadata.subtitle}
          </p>
        </div>

        <!-- Interactive Unit Switcher (% vs Respondents) -->
        <div class="bg-slate-950/40 backdrop-blur-xs border border-white/15 rounded-2xl p-3.5 shrink-0">
          <p class="text-[11px] uppercase tracking-wider text-cyan-200 font-semibold mb-2">
            Chart Metric Display
          </p>
          <div class="inline-flex rounded-xl bg-slate-900/80 p-1 border border-white/10">
            <button
              type="button"
              data-metric-mode="percent"
              class="metric-toggle px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                !isCount ? 'bg-cyan-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
              }"
            >
              Percentages (%)
            </button>
            <button
              type="button"
              data-metric-mode="count"
              class="metric-toggle px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                isCount ? 'bg-amber-400 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
              }"
            >
              Firms (n / 200)
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- All 7 Verified KPI Cards -->
    <section aria-label="Key Performance Indicators" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      ${data.kpis
        .map((kpi) => {
          const styleStr = ACCENT_STYLES[kpi.accent] || ACCENT_STYLES.cyan;
          const [grad, badgeBg, badgeText, badgeBorder] = styleStr.split(' ');
          return `
            <article class="apis-card p-5 relative overflow-hidden">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-slate-500">${kpi.label}</p>
                  <p class="text-3xl font-extrabold text-slate-900 mt-1.5 tracking-tight">${kpi.value}</p>
                </div>
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br ${grad} text-white flex items-center justify-center shrink-0 shadow-xs">
                  ${renderIcon(kpi.icon, 'w-5 h-5')}
                </div>
              </div>
              <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span class="text-xs font-medium text-slate-600">${kpi.subtext}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeBg} ${badgeText} ${badgeBorder}">
                  Verified
                </span>
              </div>
            </article>
          `;
        })
        .join('')}

      <!-- Quick Deep-Dive Shortcut Card (8th slot in 4-col desktop grid) -->
      <article class="apis-card p-5 bg-gradient-to-br from-[#0B192C] to-[#13294B] text-white border-slate-800 flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-300">Hypothesis H03 Highlight</span>
          <h3 class="text-lg font-bold mt-1">Infrastructure Moderates Efficiency</h3>
          <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">
            Interaction <strong class="text-cyan-300">B = 0.269</strong> (<strong class="text-amber-300">p = 0.010</strong>, ΔR² = 0.0336) — null hypothesis rejected.
          </p>
        </div>
        <button
          type="button"
          data-route="statistics"
          class="nav-link mt-4 inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold hover:bg-cyan-300 transition cursor-pointer"
        >
          <span>Inspect All 3 Hypotheses</span>
          ${renderIcon('arrow-up-right', 'w-4 h-4')}
        </button>
      </article>
    </section>

    <!-- Primary Charts Grid: Awareness vs Utilization & State Coverage -->
    <section class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6 lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Segment 02 • Awareness &amp; Uptake</span>
            <h3 class="text-lg font-bold text-slate-900">AfCFTA Awareness vs. Actual Utilization</h3>
          </div>
          <button type="button" data-route="awareness" class="nav-link text-xs font-semibold text-teal-700 hover:text-teal-900 inline-flex items-center gap-1 cursor-pointer">
            <span>Full module</span>
            ${renderIcon('chevron-right', 'w-3.5 h-3.5')}
          </button>
        </div>
        <div class="h-72">
          <canvas id="chart-awareness-utilization"></canvas>
        </div>
      </div>

      <div class="apis-card p-6">
        <div class="mb-4">
          <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Geographical Scope</span>
          <h3 class="text-lg font-bold text-slate-900">Surveyed Manufacturing States</h3>
          <p class="text-xs text-slate-500 mt-0.5">Total valid sample: 200 firms (100% response)</p>
        </div>
        <div class="h-64">
          <canvas id="chart-state-distribution"></canvas>
        </div>
      </div>
    </section>

    <!-- Secondary Charts Grid: Barriers & Procurement Cost Components -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div class="apis-card p-6">
        <div class="flex items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-orange-600">Adoption Bottlenecks</span>
            <h3 class="text-lg font-bold text-slate-900">Leading Barriers to AfCFTA Utilization</h3>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
            Top 3 Factors
          </span>
        </div>
        <div class="h-64">
          <canvas id="chart-barriers"></canvas>
        </div>
      </div>

      <div class="apis-card p-6">
        <div class="flex items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700">Segment 04 • Cost Drivers</span>
            <h3 class="text-lg font-bold text-slate-900">Input-Acquisition Cost Components (Mean)</h3>
          </div>
          <button type="button" data-route="tariffs" class="nav-link text-xs font-semibold text-teal-700 hover:text-teal-900 inline-flex items-center gap-1 cursor-pointer">
            <span>Cost details</span>
            ${renderIcon('chevron-right', 'w-3.5 h-3.5')}
          </button>
        </div>
        <div class="h-64">
          <canvas id="chart-cost-components"></canvas>
        </div>
      </div>
    </section>

    <!-- Infrastructure & Lead-Time Overview + Strategic Recommendations Panel -->
    <section class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="apis-card p-6 lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Segments 05 &amp; 06 • Operations &amp; Logistics</span>
            <h3 class="text-lg font-bold text-slate-900">Infrastructure Impact &amp; Extended Lead Times</h3>
          </div>
          <button type="button" data-route="logistics" class="nav-link text-xs font-semibold text-teal-700 hover:text-teal-900 inline-flex items-center gap-1 cursor-pointer">
            <span>Logistics module</span>
            ${renderIcon('chevron-right', 'w-3.5 h-3.5')}
          </button>
        </div>
        <div class="h-64">
          <canvas id="chart-infra-impact"></canvas>
        </div>
      </div>

      <!-- Strategic Recommendations Panel -->
      <div class="apis-card p-6 bg-gradient-to-b from-white to-cyan-50/40 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Segment 08 • Actionable Policy</span>
            <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">5 Priorities</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-3">Strategic Recommendations</h3>
          <ul class="space-y-2.5">
            ${data.recommendations
              .slice(0, 4)
              .map(
                (rec, idx) => `
                <li class="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                  <div class="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <span class="w-5 h-5 rounded-full bg-cyan-500 text-white text-[11px] flex items-center justify-center shrink-0">${idx + 1}</span>
                    <span>${rec.title}</span>
                  </div>
                  <p class="text-[11px] text-slate-600 mt-1 pl-7 leading-relaxed">${rec.description}</p>
                </li>
              `
              )
              .join('')}
          </ul>
        </div>

        <button
          type="button"
          data-route="reports"
          class="nav-link mt-4 w-full py-2.5 px-4 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <span>View All Recommendations &amp; Report</span>
          ${renderIcon('arrow-up-right', 'w-4 h-4 text-cyan-400')}
        </button>
      </div>
    </section>
  `;
}