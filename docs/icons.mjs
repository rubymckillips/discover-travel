const paths = {
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  shop:'<path d="M3 10h18l-2-6H5zm2 0v10h14V10M10 20v-6h4v6M8 4l-1 6m9-6 1 6"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 12h14m-7-9v9m-3 6-3 3m9-3 3 3m-9-6h.01m6 0h.01"/>',
  flight:'<path d="M22 3 2 10l8 3 3 8 9-18Zm-12 10L22 3"/>',
  coach:'<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18m-14 7v2m10-2v2m-10-5h.01m10 0h.01"/>',
  car:'<path d="M3 17v-5l3-5h12l3 5v5H3Zm1-5h16m-14 5v3m12-3v3m-11-5h.01m10 0h.01"/>',
  local:'<circle cx="12" cy="12" r="4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/>',
  edit:'<path d="m14 5 5 5M4 20l4-1 12-12-4-4L4 15z"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
export const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]??paths.compass)+'</svg>';

const transport = {
  train:'<path fill="#326499" d="M11 2h10a5 5 0 0 1 5 5v15a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7a5 5 0 0 1 5-5Z"/><path fill="#bfe4ef" d="M9 8h6v8H9zm8 0h6v8h-6z"/><path stroke="#f3c770" stroke-width="2" d="M7 19h18"/><path stroke="#95a7b6" stroke-width="2" d="m11 25-4 5m14-5 4 5"/><circle cx="11" cy="22" r="1.3" fill="#f8e1a4"/><circle cx="21" cy="22" r="1.3" fill="#f8e1a4"/>',
  flight:'<path fill="#9b81de" d="m29 4-9 13 2 10-3 2-4-8-4 3-1 5-2 1-2-5-5-3 2-2 6 1 4-5-10-5 3-3 11 3 8-8q4-3 4 1Z"/><path fill="#d9caf3" d="m28 4-9 12-4 3-3-4 13-12Z"/><path stroke="#d4edff" stroke-width="1.4" d="m2 28 3-3m8 4 2-3"/>',
  coach:'<rect x="3" y="5" width="26" height="20" rx="5" fill="#bf6951"/><path d="M6 8h17l3 4v5H6Z" fill="#c6e0e5"/><path stroke="#708d99" d="M12 8v9m6-9v9"/><path stroke="#f2b46d" stroke-width="2" d="M4 20h24"/><circle cx="9" cy="25" r="3" fill="#273649"/><circle cx="23" cy="25" r="3" fill="#273649"/>',
  car:'<path fill="#459783" d="m5 15 4-8h13l5 8 3 3v7H2v-7Z"/><path fill="#c4e8e8" d="m8 15 3-6h10l3 6Z"/><path stroke="#276051" stroke-width="1.2" d="M16 9v6m-10 6h20"/><path stroke="#f1ca78" stroke-width="2" d="M4 19h3m18 0h3"/><circle cx="8" cy="25" r="3" fill="#202f40"/><circle cx="24" cy="25" r="3" fill="#202f40"/>',
  local:'<path fill="#d59e4b" d="M16 2a10 10 0 0 1 10 10c0 7-10 17-10 17S6 19 6 12A10 10 0 0 1 16 2Z"/><circle cx="16" cy="12" r="5" fill="#f0d193"/><circle cx="16" cy="12" r="2" fill="#594b58"/>'
};
const transportDetails = {
  train:'<path d="M10 4h12m-9 2h6m-7 4-2 3m10-3-2 3" stroke="#e3eff9" stroke-opacity=".7" stroke-width=".95" fill="none"/><path d="M11 26h10m-12 3h14" stroke="#637486" stroke-width="1.2"/>',
  flight:'<path d="M24 7q-3 0-6 4l-5 6m6 0 2 7" stroke="#f0eafa" stroke-width="1.2" fill="none"/><path d="M5 21l2 1m18-12 2-3" stroke="#aee9e5" stroke-width="1.1" stroke-linecap="round"/>',
  coach:'<path d="M5 22h4m13 0h5" stroke="#ffdc92" stroke-width="1.2"/><path d="M8 10h3m3 0h3m3 0h3" stroke="#f0f9f7" stroke-opacity=".8"/><circle cx="9" cy="25" r="1" fill="#b4c3cf"/><circle cx="23" cy="25" r="1" fill="#b4c3cf"/>',
  car:'<path d="M9 16h14m-13 2h3m6 0h3" stroke="#bbe8d2" stroke-width=".85"/><path d="M6 23h21" stroke="#28675f" stroke-width="1.4"/><circle cx="8" cy="25" r="1.2" fill="#a9c1c3"/><circle cx="24" cy="25" r="1.2" fill="#a9c1c3"/>',
  local:'<path d="M9 13q0-7 6-8" fill="none" stroke="#ffe8b0" stroke-width="1.35" stroke-linecap="round"/><ellipse cx="16" cy="29" rx="6" ry="1.3" fill="#a9958c" opacity=".5"/>'
};
export const transportArt = name => '<svg class="transport-art" viewBox="0 0 32 32" aria-hidden="true">'+(transport[name]??transport.local)+(transportDetails[name]??transportDetails.local)+'</svg>';
