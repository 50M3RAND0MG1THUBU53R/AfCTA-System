import { renderIcon } from './icons.js';

export const NAV_GROUPS = [
  {
    group: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', badge: 'Overview' },
    ],
  },
  {
    group: 'Research Analysis',
    items: [
      { id: 'awareness', label: 'AfCFTA Awareness', icon: 'compass', badge: 'Obj 1' },
      { id: 'customs', label: 'Customs & Border', icon: 'shield-check', badge: 'H01' },
      { id: 'tariffs', label: 'Tariffs & Costs', icon: 'coins', badge: 'H02' },
      { id: 'procurement', label: 'Procurement Performance', icon: 'truck', badge: 'Lead Time' },
      { id: 'logistics', label: 'Logistics & Infrastructure', icon: 'network', badge: 'H03' },
      { id: 'statistics', label: 'Statistical Analysis', icon: 'sigma', badge: 'Tests' },
    ],
  },
  {
    group: 'Information',
    items: [
      { id: 'reports', label: 'Reports & Policy', icon: 'file-spreadsheet', badge: 'PDF' },
      { id: 'about', label: 'About the Research', icon: 'book-open', badge: 'N=200' },
    ],
  },
  {
    group: 'System',
    items: [
      { id: 'settings', label: 'CMS & Settings', icon: 'settings', badge: 'Sanity' },
    ],
  },
];

export function renderSidebarNav(activeRoute) {
  return NAV_GROUPS.map(
    (section) => `
      <div class="mb-5">
        <p class="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400/80">
          ${section.group}
        </p>
        <ul class="space-y-1">
          ${section.items
            .map((item) => {
              const isActive = item.id === activeRoute;
              return `
                <li>
                  <button
                    type="button"
                    data-route="${item.id}"
                    class="nav-link w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/15 text-cyan-300 border border-cyan-400/30 shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }"
                  >
                    <span class="flex items-center gap-2.5 truncate">
                      <span class="${isActive ? 'text-cyan-400' : 'text-slate-400'}">
                        ${renderIcon(item.icon, 'w-4 h-4')}
                      </span>
                      <span class="truncate">${item.label}</span>
                    </span>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-cyan-400/20 text-cyan-200'
                        : 'bg-slate-800 text-slate-400'
                    }">
                      ${item.badge}
                    </span>
                  </button>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

export function renderShell(activeRoute, pageTitle, pageSubtitle, contentHtml, dataStatus = 'Verified Local Dataset') {
  return `
    <div class="min-h-screen flex bg-[#F4F7FB] text-slate-900">
      <!-- Mobile Backdrop -->
      <div id="sidebar-backdrop" class="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-30 hidden lg:hidden"></div>

      <!-- Persistent Desktop Sidebar / Slide-over Mobile Drawer -->
      <aside
        id="apis-sidebar"
        class="fixed lg:sticky top-0 left-0 z-40 h-screen w-72 shrink-0 bg-[#0B192C] text-white flex flex-col border-r border-slate-800/80 transition-transform duration-200 -translate-x-full lg:translate-x-0"
      >
        <!-- Brand Header -->
        <div class="px-5 py-5 border-b border-slate-800 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-teal-500 to-indigo-600 flex items-center justify-center font-extrabold text-slate-950 text-base shadow-md">
              AP
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <span class="font-extrabold tracking-tight text-base text-white">APIS</span>
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <p class="text-[11px] text-cyan-300/90 font-medium">AfCFTA Intelligence</p>
            </div>
          </div>
          <button
            id="close-sidebar-btn"
            type="button"
            class="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close navigation"
          >
            ${renderIcon('x', 'w-5 h-5')}
          </button>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex-1 overflow-y-auto px-3.5 py-4">
          ${renderSidebarNav(activeRoute)}
        </nav>

        <!-- Study Metadata Footer -->
        <div class="p-4 m-3 rounded-xl bg-slate-900/90 border border-cyan-500/20">
          <div class="flex items-center justify-between text-xs mb-1.5">
            <span class="text-slate-400 font-medium">Sample Coverage</span>
            <span class="text-cyan-300 font-bold">N = 200 (100%)</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-relaxed">
            Lagos, Ogun &amp; Kano Manufacturing Hubs • Sanity ID: <code class="text-cyan-300">g9haakiw</code>
          </p>
        </div>
      </aside>

      <!-- Main Workspace -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Top Compact Bar -->
        <header class="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5">
          <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div class="flex items-center gap-3 min-w-0">
              <button
                id="open-sidebar-btn"
                type="button"
                class="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
                aria-label="Open navigation"
              >
                ${renderIcon('menu', 'w-5 h-5')}
              </button>
              <div class="min-w-0">
                <h1 class="text-lg sm:text-xl font-bold text-slate-900 truncate">${pageTitle}</h1>
                <p class="text-xs text-slate-500 truncate hidden sm:block">${pageSubtitle}</p>
              </div>
            </div>

            <div class="flex items-center gap-2.5 shrink-0">
              <span class="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                ${renderIcon('database', 'w-3.5 h-3.5 text-cyan-600')}
                ${dataStatus}
              </span>
              <button
                type="button"
                data-route="reports"
                class="nav-link inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-[#0B192C] text-white hover:bg-slate-800 transition cursor-pointer shadow-xs"
              >
                ${renderIcon('download', 'w-3.5 h-3.5 text-cyan-400')}
                <span>Export Brief</span>
              </button>
            </div>
          </div>
        </header>

        <!-- Page Content Canvas -->
        <main class="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div class="max-w-7xl mx-auto">
            ${contentHtml}
          </div>
        </main>
      </div>
    </div>
  `;
}