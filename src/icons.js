// Crisp, consistent SVG icon system (1.75px stroke, rounded caps/joins)
const SVG_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'

export const ICONS = {
  home: `<svg class="wp-icon" ${SVG_ATTR}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`,
  compass: `<svg class="wp-icon" ${SVG_ATTR}><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>`,
  search: `<svg class="wp-icon" ${SVG_ATTR}><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5"/></svg>`,
  user: `<svg class="wp-icon" ${SVG_ATTR}><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>`,
  film: `<svg class="wp-icon" ${SVG_ATTR}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M3 12h18M3 8h4M3 16h4M17 8h4M17 16h4"/></svg>`,
  grid: `<svg class="wp-icon" ${SVG_ATTR}><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg>`,
  globe: `<svg class="wp-icon" ${SVG_ATTR}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>`,
  image: `<svg class="wp-icon" ${SVG_ATTR}><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5L6 20"/></svg>`,
  play: `<svg class="wp-icon wp-icon-fill" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.8a1 1 0 0 1 1.5-.86l11.5 7.2a1 1 0 0 1 0 1.72L8 20.06a1 1 0 0 1-1.5-.86V4.8Z"/></svg>`,
  close: `<svg class="wp-icon" ${SVG_ATTR}><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  maximize: `<svg class="wp-icon" ${SVG_ATTR}><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
  arrowLeft: `<svg class="wp-icon" ${SVG_ATTR}><path d="m15 18-6-6 6-6"/></svg>`,
  info: `<svg class="wp-icon" ${SVG_ATTR}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><circle cx="12" cy="8.5" r=".5" fill="currentColor"/></svg>`,
  star: `<svg class="wp-icon" ${SVG_ATTR}><polygon points="12 2.5 14.9 8.4 21.5 9.3 16.7 14 17.8 20.5 12 17.4 6.2 20.5 7.3 14 2.5 9.3 9.1 8.4 12 2.5"/></svg>`,
  starFilled: `<svg class="wp-icon wp-icon-fill" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2.5 14.9 8.4 21.5 9.3 16.7 14 17.8 20.5 12 17.4 6.2 20.5 7.3 14 2.5 9.3 9.1 8.4 12 2.5"/></svg>`,
  wifiOff: `<svg class="wp-icon" ${SVG_ATTR}><path d="M2 8.8a15.4 15.4 0 0 1 20 0M5.5 12.6a10.4 10.4 0 0 1 13 0M9 16.4a5.4 5.4 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/><path d="m3 3 18 18"/></svg>`,
  download: `<svg class="wp-icon" ${SVG_ATTR}><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
  history: `<svg class="wp-icon" ${SVG_ATTR}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>`,
}
