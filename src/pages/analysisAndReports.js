import { renderIcon } from '../components/icons.js';

export function renderLogisticsPage(data) {
  const { indicators, portEfficiencyMean, moderation } = data.logisticsAndInfrastructure;

  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6">
        <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700">Segment 06 • Moderating Variable</span>
        <h3 class="text-lg font-bold text-slate-900 mt-0.5 mb-1">Infrastructure Agreement Rates</h3>
        <p class="text-xs text-slate-500 mb-4">Port &amp; terminal efficiency mean: <strong>${portEfficiencyMean.toFixed(2)} / 5.00</strong></p>
        <div class="h-64"><canvas id="chart-mod-logistics-bars"></canvas></div>
      </div>

      <div class="apis-card p-6 lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Hypothesis H03 Moderation Slopes</span>
            <h3 class="text-lg font-bold text-slate-900">Customs Simplification × Infrastructure Interaction</h3>
          </div>
          <span class="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            B = ${moderation.interactionB.toFixed(3)}, p = ${moderation.pValue.toFixed(3)}, ΔR² = ${moderation.rSquaredChange.toFixed(4)}
          </span>
        </div>
        <p class="text-xs text-slate-600 mb-3">${moderation.decision}</p>
        <div class="h-64"><canvas id="chart-mod-logistics-slope"></canvas></div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      ${indicators
        .map(
          (item) => `
          <div class="apis-card p-5">
            <p class="text-xs font-bold uppercase text-slate-500">Infrastructure Finding</p>
            <p class="text-3xl font-extrabold text-slate-900 mt-1.5">${item.percentage.toFixed(1)}%</p>
            <p class="text-xs text-slate-700 mt-1.5 leading-relaxed">${item.label}</p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderStatisticsPage(data) {
  return `
    <div class="apis-card p-6 mb-6 bg-gradient-to-r from-[#0B192C] to-[#13294B] text-white">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-300">Segment 07 • Empirical Hypothesis Testing</span>
          <h3 class="text-xl font-extrabold mt-1">Summary of Statistical Tests (N = 200 Manufacturing Firms)</h3>
          <p class="text-xs text-slate-300 mt-1">All reported test statistics, p-values, and decisions preserve the study's exact empirical outcomes.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <span class="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-amber-300">H01: Accepted (p = 0.189)</span>
          <span class="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-amber-300">H02: Accepted (p = 0.653)</span>
          <span class="px-3 py-1.5 rounded-xl bg-cyan-400/20 border border-cyan-300/40 text-xs font-bold text-cyan-200">H03: Rejected (p = 0.010)</span>
        </div>
      </div>
    </div>

    <!-- Hypothesis Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      ${data.hypotheses
        .map(
          (h) => `
          <article class="apis-card p-6 flex flex-col justify-between border-t-4 ${
            h.significant ? 'border-t-emerald-500' : 'border-t-indigo-500'
          }">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-900 text-cyan-300">${h.code}</span>
                <span class="text-[11px] font-bold px-2.5 py-1 rounded-full ${
                  h.significant
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }">${h.decision}</span>
              </div>
              <h4 class="text-base font-bold text-slate-900">${h.title}</h4>
              <p class="text-xs text-slate-500 mt-2 leading-relaxed"><strong>Null (H₀):</strong> ${h.nullStatement}</p>

              <dl class="mt-4 space-y-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                <div class="flex justify-between gap-2">
                  <dt class="text-slate-500 font-medium">Method:</dt>
                  <dd class="font-bold text-slate-800 text-right">${h.method}</dd>
                </div>
                <div class="flex justify-between gap-2">
                  <dt class="text-slate-500 font-medium">Statistic:</dt>
                  <dd class="font-extrabold text-cyan-700">${h.statistic}</dd>
                </div>
                <div class="flex justify-between gap-2">
                  <dt class="text-slate-500 font-medium">p-value / α:</dt>
                  <dd class="font-bold text-slate-800">${h.pValue} (${h.alpha})</dd>
                </div>
              </dl>
            </div>

            <p class="text-xs text-slate-700 mt-4 pt-3 border-t border-slate-100 leading-relaxed">
              <strong>Plain-Language Interpretation:</strong> ${h.explanation}
            </p>
          </article>
        `
        )
        .join('')}
    </div>

    <!-- Moderation Chart for H03 -->
    <div class="apis-card p-6">
      <h4 class="text-base font-bold text-slate-900 mb-1">Visualizing Hypothesis H03 Moderation Effect</h4>
      <p class="text-xs text-slate-500 mb-4">Efficiency gain from customs simplification strengthens under stronger transport and logistics infrastructure.</p>
      <div class="h-72"><canvas id="chart-mod-stats-slope"></canvas></div>
    </div>
  `;
}

export function renderReportsPage(data) {
  return `
    <div class="apis-card p-6 sm:p-8 mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700">Segment 08 • Conclusions &amp; Recommendations</span>
          <h3 class="text-xl font-extrabold text-slate-900 mt-1">Strategic Recommendations for Policy &amp; Industry</h3>
          <p class="text-xs text-slate-500 mt-1">Synthesized from N = 200 manufacturing survey responses across Lagos, Ogun, and Kano States.</p>
        </div>
        <button
          type="button"
          id="print-report-btn"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer shrink-0"
        >
          ${renderIcon('printer', 'w-4 h-4 text-cyan-400')}
          <span>Print / Save Research Brief</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        ${data.recommendations
          .map(
            (rec, i) => `
            <div class="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="inline-flex items-center gap-2 text-xs font-extrabold text-cyan-800">
                  <span class="w-6 h-6 rounded-lg bg-cyan-500 text-white flex items-center justify-center">${i + 1}</span>
                  ${rec.tag}
                </span>
              </div>
              <h4 class="text-sm font-bold text-slate-900">${rec.title}</h4>
              <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${rec.description}</p>
            </div>
          `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderAboutPage(data) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="apis-card p-6 lg:col-span-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Study Overview &amp; Scope</span>
        <h3 class="text-xl font-extrabold text-slate-900 mt-1">${data.metadata.title}</h3>
        <p class="text-sm text-slate-700 mt-3 leading-relaxed">${data.metadata.subtitle}</p>
        <p class="text-sm text-slate-600 mt-3 leading-relaxed">
          The APIS platform presents empirical survey findings from <strong>200 manufacturing respondents</strong> (100% valid response rate) across <strong>Lagos, Ogun, and Kano States</strong>, examining AfCFTA awareness, trade facilitation usage, customs procedures, input-acquisition costs, procurement lead times, and the moderating role of transport and logistics infrastructure.
        </p>
      </div>

      <div class="apis-card p-6 bg-gradient-to-br from-cyan-50 to-teal-50 border-cyan-200">
        <h4 class="text-base font-bold text-slate-900 mb-3">Key Study Parameters</h4>
        <ul class="space-y-2.5 text-xs text-slate-700">
          <li class="flex justify-between py-1.5 border-b border-cyan-200/60">
            <span class="font-medium text-slate-500">Total Respondents</span>
            <span class="font-extrabold text-slate-900">200</span>
          </li>
          <li class="flex justify-between py-1.5 border-b border-cyan-200/60">
            <span class="font-medium text-slate-500">Valid Response Rate</span>
            <span class="font-extrabold text-teal-700">100%</span>
          </li>
          <li class="flex justify-between py-1.5 border-b border-cyan-200/60">
            <span class="font-medium text-slate-500">States Covered</span>
            <span class="font-extrabold text-slate-900">Lagos, Ogun, Kano</span>
          </li>
          <li class="flex justify-between py-1.5">
            <span class="font-medium text-slate-500">Sanity Project ID</span>
            <code class="font-extrabold text-cyan-800">g9haakiw</code>
          </li>
        </ul>
      </div>
    </div>
  `;
}