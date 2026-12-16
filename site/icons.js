const paths = {
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  book: '<path d="M12 6a8 8 0 0 0-5-2H3v15h4a8 8 0 0 1 5 2 8 8 0 0 1 5-2h4V4h-4a8 8 0 0 0-5 2Zm0 0v15"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.2 4.2"/>',
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  prev: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  upRight: '<path d="M6 18 18 6M7 6h11v11"/>',
  down: '<path d="M12 4v15m-5-5 5 5 5-5"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  check: '<path d="m5 12 4.3 4.3L19 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  bookmark: '<path d="M6 20V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-4-6 4Z"/>',
  moon: '<path d="M20.8 14.1A8.8 8.8 0 0 1 9.9 3.2a8.8 8.8 0 1 0 10.9 10.9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  chart: '<path d="M4 19h16M7 15v-4m5 4V5m5 10V8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 10h6m-6 4h6m-6 4h4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  link: '<path d="M10 13.5 14 10m-6.5 6.5-1 1a3.5 3.5 0 0 1-5-5L6 8a3.5 3.5 0 0 1 5 0m2 8a3.5 3.5 0 0 0 5 0l4.5-4.5a3.5 3.5 0 0 0-5-5l-1 1" transform="translate(1 0) scale(.92 1)"/>',
  play: '<path d="M8 5v14l11-7-11-7Z"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  reset: '<path d="M4 10a8 8 0 1 1 .9 6m-.9-12v6h6"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7Zm0 0v7h7M8 15h8"/>',
  spark: '<path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3-2.3 7.2-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z"/>',
};

export function icon(name, className = '') {
  return '<svg class="ui-icon ' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    paths[name] + '</svg>';
}
