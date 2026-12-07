import { icons, createElement } from 'lucide';

const NAME_MAP = {
  'layout-dashboard': 'LayoutDashboard',
  compass: 'Compass',
  'shield-check': 'ShieldCheck',
  coins: 'Coins',
  truck: 'Truck',
  network: 'Network',
  sigma: 'Sigma',
  'file-spreadsheet': 'FileSpreadsheet',
  'book-open': 'BookOpen',
  settings: 'Settings',
  menu: 'Menu',
  x: 'X',
  users: 'Users',
  'check-circle-2': 'CheckCircle2',
  lightbulb: 'Lightbulb',
  layers: 'Layers',
  percent: 'Percent',
  clock: 'Clock',
  'arrow-up-right': 'ArrowUpRight',
  download: 'Download',
  printer: 'Printer',
  'external-link': 'ExternalLink',
  database: 'Database',
  sparkles: 'Sparkles',
  'alert-triangle': 'AlertTriangle',
  info: 'Info',
  check: 'Check',
  'chevron-right': 'ChevronRight',
};

export function renderIcon(name, className = 'w-4 h-4') {
  const key = NAME_MAP[name] || name;
  const iconDef = icons[key];
  if (!iconDef) return '';
  const el = createElement(iconDef);
  el.setAttribute('class', className);
  return el.outerHTML;
}