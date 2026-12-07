import { renderIcon } from '../components/icons.js';

export function renderAwarenessPage(data) {
  const { funnel, barriers, tariffNote } = data.awarenessAndUtilization;
  return `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div class="apis-card p-5 border-l-4 border-l-cyan-500">
        <p class="text-xs font-bold uppercase text-slate-500">Personal Awareness</p>
        <p class="text-3xl font-extrabold text-slate-900 mt-1">76.5%</p>
        <p class="text-xs text-cyan-700 font-medium mt-1">Broad familiarity with AfCFTA</p>
      </div>
      <div class="apis-card p-5 border-l-4 border-l-indigo-500">
        <p class="text-xs font-bold uppercase text-slate-500">Organizational Awareness</p>
        <p class="text-3xl font-extrabold text-slate-900 mt-1">47.0%</p>
        <p class="text-xs text-indigo-700 font-medium mt-1">Specific trade facilitation measures</p>
      </div>
      <div class="apis-card p-5 border-l-4 border-l-orange-500">
        <p class="text-xs font-bold uppercase text-slate-500">Practical Utilization Gap</p>
        <p class="text-3xl font-extrabold text-slate-900 mt-1">19.5%</p>
        <p class="text-xs text-orange-700 font-medium mt-1">57.0 percentage points below awareness</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6 lg:col-span-2">
        <h3 class="text-lg font-bold text-slate-900 mb-1">Awareness-to-Utilization Funnel</h3>
        <p class="text-xs text-slate-500 mb-4">Drop-off from general recognition to active tariff &amp; facilitation usage</p>
        <div class="h-72"><canvas id="chart-mod-awareness-funnel"></canvas></div>
      </div>

      <div class="apis-card p-6">
        <h3 class="text-lg font-bold text-slate-900 mb-1">Leading Adoption Barriers</h3>
        <p class="text-xs text-slate-500 mb-4">Primary constraints reported by firms</p>
        <div class="h-64"><canvas id="chart-mod-barriers"></canvas></div>
      </div>
    </div>

    <div class="apis-card p-6">
      <h3 class="text-base font-bold text-slate-900 mb-3">Verified Awareness &amp; Utilization Breakdown</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th class="py-3 pr-4">Research Measure</th>
              <th class="py-3 px-4">Reported Result</th>
              <th class="py-3 pl-4">Firms (N = 200)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${funnel
              .map(
                (row) => `
                <tr>
                  <td class="py-3 pr-4 font-medium text-slate-800">${row.label}</td>
                  <td class="py-3 px-4 font-extrabold text-cyan-700">${row.value.toFixed(1)}%</td>
                  <td class="py-3 pl-4 text-slate-600">${Math.round((row.value / 100) * 200)} firms</td>
                </tr>
              `
              )
              .join('')}
          </tbody>
        </table>
      </div>
      <div class="mt-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
        ${renderIcon('info', 'w-4 h-4 text-amber-600 shrink-0 mt-0.5')}
        <span>${tariffNote}</span>
      </div>
    </div>
  `;
}

export function renderCustomsPage(data) {
  const { indicators, hypothesisSummary } = data.customsAndBorder;
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6 lg:col-span-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Segment 03 • Border Administration</span>
        <h3 class="text-lg font-bold text-slate-900 mt-0.5 mb-1">Customs &amp; Border-Procedure Performance Indicators</h3>
        <p class="text-xs text-slate-500 mb-4">Mean evaluation scores across surveyed manufacturing firms (1.00 – 5.00 scale)</p>
        <div class="h-72"><canvas id="chart-mod-customs"></canvas></div>
      </div>

      <div class="apis-card p-6 bg-gradient-to-br from-[#0B192C] to-[#13294B] text-white flex flex-col justify-between">
        <div>
          <span class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            ${hypothesisSummary.code} Result
          </span>
          <h3 class="text-xl font-bold mt-3">${hypothesisSummary.title}</h3>
          <p class="text-2xl font-extrabold text-amber-300 mt-3">${hypothesisSummary.statistic}</p>
          <p class="text-xs font-semibold text-cyan-200 mt-1">${hypothesisSummary.decision}</p>
          <p class="text-xs text-slate-300 mt-4 leading-relaxed">${hypothesisSummary.interpretation}</p>
        </div>
        <button type="button" data-route="statistics" class="nav-link mt-6 w-full py-2.5 px-4 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold hover:bg-cyan-300 transition cursor-pointer">
          View Full Statistical Breakdown
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      ${indicators
        .map(
          (item) => `
          <div class="apis-card p-5">
            <p class="text-xs font-bold uppercase text-slate-500">${item.label}</p>
            <div class="flex items-baseline gap-1.5 mt-2">
              <span class="text-3xl font-extrabold text-slate-900">${item.score.toFixed(2)}</span>
              <span class="text-xs text-slate-400">/ 5.00</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-100 mt-3 overflow-hidden">
              <div class="h-full rounded-full bg-gradient-to-r from-cyan-500 to-teal-500" style="width: ${(item.score / 5) * 100}%"></div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderTariffsPage(data) {
  const { costComponents, hypothesisSummary } = data.tariffAndCosts;
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6 lg:col-span-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700">Segment 04 • Landed Cost Structure</span>
        <h3 class="text-lg font-bold text-slate-900 mt-0.5 mb-1">Input-Acquisition Cost Component Rankings</h3>
        <p class="text-xs text-slate-500 mb-4">Direct purchase price and freight outweigh import duties in manufacturing input costs</p>
        <div class="h-72"><canvas id="chart-mod-tariffs"></canvas></div>
      </div>

      <div class="apis-card p-6 bg-gradient-to-br from-[#0B192C] to-[#13294B] text-white flex flex-col justify-between">
        <div>
          <span class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
            ${hypothesisSummary.code} Welch t-Test
          </span>
          <h3 class="text-xl font-bold mt-3">${hypothesisSummary.title}</h3>
          <p class="text-2xl font-extrabold text-cyan-300 mt-3">${hypothesisSummary.statistic}</p>
          <p class="text-xs font-semibold text-amber-200 mt-1">${hypothesisSummary.decision}</p>
          <p class="text-xs text-slate-300 mt-4 leading-relaxed">${hypothesisSummary.interpretation}</p>
        </div>
        <div class="mt-5 p-3 rounded-xl bg-white/10 text-[11px] text-cyan-100">
          <strong>Measure Distinction:</strong> 11.0% reported general preferential tariff usage, while 1.0% confirmed receiving preferential treatment on imported inputs in Section D.
        </div>
      </div>
    </div>

    <div class="apis-card p-6">
      <h3 class="text-base font-bold text-slate-900 mb-3">Cost Component Mean Scores</h3>
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-3">
        ${costComponents
          .map(
            (c) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p class="text-xs font-semibold text-slate-600">${c.label}</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-1">${c.score.toFixed(2)}</p>
              <p class="text-[11px] text-teal-700 font-medium mt-0.5">Mean out of 5.00</p>
            </div>
          `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderProcurementPage(data, selectedStageIndex = 0) {
  const { stages, fiveWeeksOrLonger } = data.procurementPerformance;
  const activeStage = stages[selectedStageIndex] || stages[0];

  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6">
        <span class="text-[11px] font-bold uppercase tracking-wider text-orange-600">Segment 05 • Cycle Time</span>
        <h3 class="text-lg font-bold text-slate-900 mt-0.5 mb-1">Cross-Border Lead-Time Split</h3>
        <p class="text-xs text-slate-500 mb-4">${fiveWeeksOrLonger.toFixed(1)}% of surveyed firms report lead times of 5 weeks or longer</p>
        <div class="h-64"><canvas id="chart-mod-leadtime"></canvas></div>
      </div>

      <div class="apis-card p-6 lg:col-span-2 flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Interactive Process Diagram</span>
          <h3 class="text-lg font-bold text-slate-900 mt-0.5 mb-1">Five Stages of Cross-Border Procurement</h3>
          <p class="text-xs text-slate-500 mb-4">Select any procurement stage below to inspect operational activities and empirical bottlenecks</p>

          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5 mb-5">
            ${stages
              .map((stage, idx) => {
                const isSelected = idx === selectedStageIndex;
                return `
                  <button
                    type="button"
                    data-stage-index="${idx}"
                    class="stage-selector p-3 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B192C] text-white border-cyan-400 shadow-md'
                        : 'bg-slate-50 hover:bg-cyan-50/60 text-slate-800 border-slate-200'
                    }"
                  >
                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-slate-200 text-slate-700'
                    }">Stage ${stage.step}</span>
                    <p class="text-xs font-bold mt-2 leading-snug">${stage.title}</p>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="p-5 rounded-2xl bg-gradient-to-r from-cyan-50 via-teal-50/70 to-indigo-50/70 border border-cyan-200">
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-xs font-extrabold uppercase tracking-wider text-cyan-800">
              Stage ${activeStage.step}: ${activeStage.title}
            </span>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200">
              Empirical Finding
            </span>
          </div>
          <p class="text-sm text-slate-800 font-medium leading-relaxed">${activeStage.summary}</p>
          <div class="mt-3 pt-3 border-t border-cyan-200/80 flex items-center gap-2 text-xs font-bold text-orange-800">
            ${renderIcon('alert-triangle', 'w-4 h-4 text-orange-600 shrink-0')}
            <span>Key Bottleneck: ${activeStage.bottleneck}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}