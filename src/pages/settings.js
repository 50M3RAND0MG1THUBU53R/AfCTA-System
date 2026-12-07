import { renderIcon } from '../components/icons.js';

export function renderSettingsPage(data, cmsStatus = { checked: false, ok: false, counts: null, error: null }) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="apis-card p-6 lg:col-span-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-700">Segment 09 • Content Management</span>
        <h3 class="text-xl font-extrabold text-slate-900 mt-1">Sanity CMS Integration &amp; Content Lake Status</h3>
        <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
          The public dashboard displays verified research figures safely while authorized editors manage published metrics, findings, and reports in Sanity Studio.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[11px] font-bold uppercase text-slate-500">Project ID</p>
            <p class="text-base font-extrabold text-slate-900 mt-1">${data.metadata.sanityProjectId}</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[11px] font-bold uppercase text-slate-500">Dataset</p>
            <p class="text-base font-extrabold text-teal-700 mt-1">${data.metadata.sanityDataset}</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p class="text-[11px] font-bold uppercase text-slate-500">Access Mode</p>
            <p class="text-base font-extrabold text-indigo-700 mt-1">Read-Only Public</p>
          </div>
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            id="test-sanity-btn"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 text-white text-xs font-extrabold hover:opacity-95 transition cursor-pointer shadow-xs"
          >
            ${renderIcon('database', 'w-4 h-4')}
            <span>Test Live Sanity Connection</span>
          </button>
          <a
            href="http://localhost:3333"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B192C] text-white text-xs font-bold hover:bg-slate-800 transition"
          >
            <span>Open Sanity Studio (:3333)</span>
            ${renderIcon('external-link', 'w-3.5 h-3.5 text-cyan-400')}
          </a>
        </div>

        ${
          cmsStatus.checked
            ? `
            <div class="mt-4 p-4 rounded-xl border ${
              cmsStatus.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            } text-xs">
              ${
                cmsStatus.ok
                  ? `<strong>Connected to Sanity Content Lake (g9haakiw / production):</strong> Found ${cmsStatus.counts.metrics} metrics, ${cmsStatus.counts.findings} findings/recommendations, and ${cmsStatus.counts.reports} reports.`
                  : `<strong>Connection Notice:</strong> ${cmsStatus.error || 'Unable to reach Sanity API; local verified dataset remains active.'}`
              }
            </div>
          `
            : ''
        }
      </div>

      <div class="apis-card p-6 bg-gradient-to-br from-[#0B192C] to-[#13294B] text-white">
        <h4 class="text-base font-bold text-cyan-300 mb-3">Registered Content Types</h4>
        <ul class="space-y-3 text-xs text-slate-200">
          <li class="p-3 rounded-xl bg-white/5 border border-white/10">
            <p class="font-bold text-white">researchMetric</p>
            <p class="text-slate-400 mt-0.5">KPI percentages, means, sample metadata &amp; notes.</p>
          </li>
          <li class="p-3 rounded-xl bg-white/5 border border-white/10">
            <p class="font-bold text-white">researchFinding</p>
            <p class="text-slate-400 mt-0.5">Findings, hypothesis records &amp; policy recommendations.</p>
          </li>
          <li class="p-3 rounded-xl bg-white/5 border border-white/10">
            <p class="font-bold text-white">researchReport</p>
            <p class="text-slate-400 mt-0.5">Study metadata and downloadable PDF files.</p>
          </li>
        </ul>
      </div>
    </div>
  `;
}