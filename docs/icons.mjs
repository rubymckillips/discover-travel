const paths = {
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  shop:'<path d="M3 10h18l-2-6H5zm2 0v10h14V10M10 20v-6h4v6M8 4l-1 6m9-6 1 6"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 12h14m-7-9v9m-3 6-3 3m9-3 3 3m-9-6h.01m6 0h.01"/>',
  flight:'<path d="M22 3 2 10l8 3 3 8 9-18Zm-12 10L22 3"/>',
  coach:'<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18m-14 7v2m10-2v2m-10-5h.01m10 0h.01"/>',
  car:'<path d="M3 17v-5l3-5h12l3 5v5H3Zm1-5h16m-14 5v3m12-3v3m-11-5h.01m10 0h.01"/>',
  local:'<circle cx="12" cy="12" r="4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
export const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]??paths.compass)+'</svg>';
