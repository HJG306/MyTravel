'use strict';
/* ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
const icons = {
  'calendar-days':
    '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  'map-pin':
    '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  wallet:
    '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  'wallet-cards':
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2"/><path d="M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21"/>',
  'receipt-text':
    '<path d="M13 16H8"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',
  bookmark:
    '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',
  'bookmark-plus':
    '<path d="M12 7v6"/><path d="M15 10H9"/><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',
  'notebook-pen':
    '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  'notebook-text':
    '<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9.5 8h5"/><path d="M9.5 12H16"/><path d="M9.5 16H14"/>',
  'clipboard-list':
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  'square-check-big':
    '<path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"/><path d="m9 11 3 3L22 4"/>',
  'list-checks':
    '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  files:
    '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  pencil:
    '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'check-check': '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
  ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'ellipsis-vertical':
    '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
  'settings-2':
    '<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  settings:
    '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'cloud-check':
    '<path d="m17 15-5.5 5.5L9 18"/><path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"/>',
  'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'monitor-check':
    '<path d="m9 10 2 2 4-4"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'circle-help':
    '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  'circle-alert':
    '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  'circle-plus': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
  'file-up':
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M12 12v6"/><path d="m15 15-3-3-3 3"/>',
  'file-down':
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  upload: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  'upload-cloud':
    '<path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/>',
  'arrow-down-to-line': '<path d="M12 17V3"/><path d="m6 11 6 6 6-6"/><path d="M19 21H5"/>',
  'arrow-up-from-line': '<path d="m18 9-6-6-6 6"/><path d="M12 3v14"/><path d="M5 21h14"/>',
  'arrow-down-up': '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/>',
  'arrows-up-from-line':
    '<path d="m4 6 3-3 3 3"/><path d="M7 17V3"/><path d="m14 6 3-3 3 3"/><path d="M17 17V3"/><path d="M4 21h16"/>',
  'rows-3': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/>',
  'columns-3': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  'square-pen':
    '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
  'undo-2': '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  'redo-2': '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/>',
  expand:
    '<path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/>',
  'maximize-2': '<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
  'minimize-2': '<path d="m14 10 7-7"/><path d="M20 10h-6V4"/><path d="m3 21 7-7"/><path d="M4 14h6v6"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'trash-2':
    '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  archive:
    '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  'archive-restore':
    '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2"/><path d="M20 8v11a2 2 0 0 1-2 2h-2"/><path d="m9 15 3-3 3 3"/><path d="M12 12v9"/>',
  'folder-open':
    '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  'folder-plus':
    '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  'navigation-2': '<polygon points="12 2 19 21 12 17 5 21 12 2"/>',
  'external-link':
    '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  utensils:
    '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  'utensils-crossed':
    '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/>',
  'bed-double':
    '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
  hotel:
    '<path d="M10 22v-6.57"/><path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M14 15.43V22"/><path d="M15 16a5 5 0 0 0-6 0"/><path d="M16 11h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M8 7h.01"/><rect x="4" y="2" width="16" height="20" rx="2"/>',
  'bus-front':
    '<path d="M4 6 2 7"/><path d="M10 6h4"/><path d="m22 7-2-1"/><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M8 15h.01"/><path d="M16 15h.01"/><path d="M6 19v2"/><path d="M18 21v-2"/>',
  plane:
    '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  'plane-takeoff':
    '<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"/>',
  'train-front':
    '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
  landmark:
    '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  camera:
    '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  coffee:
    '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  'ice-cream-bowl':
    '<path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0"/><path d="M12.14 11a3.5 3.5 0 1 1 6.71 0"/><path d="M15.5 6.5a3.5 3.5 0 1 0-7 0"/>',
  'shopping-bag':
    '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  trees:
    '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  sunset:
    '<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  sunrise:
    '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  'plane-landing':
    '<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',
  ship: '<path d="M12 10.189V14"/><path d="M12 2v3"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"/><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  'badge-dollar-sign':
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
  banknote:
    '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  coins:
    '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/>',
  calculator:
    '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  languages:
    '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  'qr-code':
    '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  'scan-line':
    '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  luggage:
    '<path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"/><path d="M10 20h4"/><circle cx="16" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
  'briefcase-business':
    '<path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  backpack:
    '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  earth:
    '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"/><path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/>',
  'book-open':
    '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  'book-marked':
    '<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  'link-2':
    '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'clock-3': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',
  'clock-4': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'alarm-clock':
    '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  'users-round':
    '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  'more-horizontal':
    '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'grip-vertical':
    '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  palette:
    '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  'swatch-book':
    '<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  'list-filter': '<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  sparkles:
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  heart:
    '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  ticket:
    '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  'ticket-check':
    '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="m9 12 2 2 4-4"/>',
  'badge-check':
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  'image-plus':
    '<path d="M16 5h6"/><path d="M19 2v6"/><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/><circle cx="9" cy="9" r="2"/>',
  'file-image':
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><circle cx="10" cy="12" r="2"/><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"/>',
  paperclip:
    '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',
  printer:
    '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  'panels-top-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  'chart-pie':
    '<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',
  'chart-column-big':
    '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><rect x="15" y="5" width="4" height="12" rx="1"/><rect x="7" y="8" width="4" height="9" rx="1"/>',
  'chart-no-axes-combined':
    '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  'layout-grid':
    '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  'table-2':
    '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>',
  'table-properties':
    '<path d="M15 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/>',
  'panel-right': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
  'panel-right-close':
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m8 9 3 3-3 3"/>',
  'panel-right-open':
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/><path d="m10 15-3-3 3-3"/>',
  list: '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  'map-pinned':
    '<path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"/><circle cx="12" cy="8" r="2"/><path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"/>',
  pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  'wifi-off':
    '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  'hard-drive':
    '<path d="M10 16h.01"/><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M21.946 12.013H2.054"/><path d="M6 16h.01"/>',
  'hard-drive-download':
    '<path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 18h.01"/><path d="M10 18h.01"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  'file-spreadsheet':
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
  'file-json-2':
    '<path d="M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1 1 1 0 0 1 1 1v2a1 1 0 0 0 1 1"/><path d="M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1"/>',
  'shield-check':
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'square-arrow-out-up-right':
    '<path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"/><path d="m21 3-9 9"/><path d="M15 3h6v6"/>',
  wrench:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  'text-cursor-input':
    '<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>',
  route:
    '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  timer:
    '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  folders:
    '<path d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"/><path d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1"/>',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  'eye-off':
    '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  'list-plus':
    '<path d="M16 5H3"/><path d="M11 12H3"/><path d="M16 19H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',
  grip: '<circle cx="12" cy="5" r="1"/><circle cx="19" cy="5" r="1"/><circle cx="5" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="12" cy="19" r="1"/><circle cx="19" cy="19" r="1"/><circle cx="5" cy="19" r="1"/>',
  'smartphone-nfc':
    '<rect width="7" height="12" x="2" y="6" rx="1"/><path d="M13 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8"/>',
  package:
    '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
  signpost:
    '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"/>',
  vault:
    '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',
  percent:
    '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  'circle-dollar-sign':
    '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
  'panel-top-close':
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="m9 16 3-3 3 3"/>',
  'notepad-text':
    '<path d="M8 2v4"/><path d="M12 2v4"/><path d="M16 2v4"/><rect width="16" height="18" x="4" y="4" rx="2"/><path d="M8 10h6"/><path d="M8 14h8"/><path d="M8 18h5"/>',
  'sticky-note':
    '<path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/><path d="M15 3v5a1 1 0 0 0 1 1h5"/>',
  'chevrons-up-down': '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  'tent-tree':
    '<circle cx="4" cy="4" r="2"/><path d="m14 5 3-3 3 3"/><path d="m14 10 3-3 3 3"/><path d="M17 14V2"/><path d="M17 14H7l-5 8h20Z"/><path d="M8 14v8"/><path d="m9 14 5 8"/>',
  store:
    '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>',
  'cup-soda':
    '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>',
  train:
    '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
  'book-user':
    '<path d="M15 13a3 3 0 1 0-6 0"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><circle cx="12" cy="8" r="2"/>',
  'app-window':
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
  'location-edit':
    '<path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468"/><path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><circle cx="10" cy="10" r="3"/>',
  'circle-dot': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
  'circle-dashed':
    '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
  'cloud-off':
    '<path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057"/><path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78"/><path d="m2 2 20 20"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  'calendar-range':
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/>',
  redo: '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
  'square-check': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
  circle: '<circle cx="12" cy="12" r="10"/>',
  'chevrons-right': '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
  'biceps-flexed':
    '<path d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1"/><path d="M15 14a5 5 0 0 0-7.584 2"/><path d="M9.964 6.825C8.019 7.977 9.5 13 8 15"/>',
};

// MyTravel V1.0.0 — local-first, no credentials

const VERSION = '1.0.0',
  $ = (q, p = document) => p.querySelector(q),
  $$ = (q, p = document) => [...p.querySelectorAll(q)];
const h = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const I = (n, size = 18) =>
  n
    ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${icons[n] || icons.circle}</svg>`
    : '';
const btn = (action, icon, label = '', cls = '', title = label, attr = '') =>
  `<button type="button" data-act="${h(action)}" title="${h(title)}" aria-label="${h(title)}" class="${cls} ${label ? '' : 'icon'}" ${attr}>${I(icon)}${label ? `<span>${h(label)}</span>` : ''}</button>`;
const url = (x) => (/^https?:\/\/[^\s\\]+$/i.test(x || '') ? x : ''),
  ext = (s, t, ic = 'external-link', cls = 'btn') =>
    url(s)
      ? `<a href="${h(s)}" class="${cls}" target="_blank" rel="noopener noreferrer">${I(ic, 16)}${h(t)}</a>`
      : '';
const enc = encodeURIComponent,
  range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => i + a),
  clone = (x) => JSON.parse(JSON.stringify(x)),
  uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10),
  pad = (n) => String(n).padStart(2, '0'),
  hour = (n) => pad(n % 24) + ':00',
  money = (n) => Math.round(n).toLocaleString('ko-KR'),
  won = (n) => money(n) + '원',
  list = (arr, fn) => arr.map(fn).join('');
const cats = {
  move: ['이동', 'train-front'],
  meal: ['식사', 'utensils'],
  see: ['관광', 'camera'],
  cafe: ['카페', 'coffee'],
  stay: ['숙소', 'bed-double'],
  other: ['기타', 'bookmark'],
};
const types = Object.entries(cats).map(([k, [s]]) => [k, s]);
const tabs = [
  ['plan', 'calendar-days', '일정표'],
  ['places', 'map-pin', '장소'],
  ['cost', 'wallet', '예산·경비'],
  ['book', 'ticket', '예약·준비'],
  ['notes', 'notebook-pen', '메모·기록'],
];
const category = (v) => (Object.hasOwn(cats, v) ? v : 'other');
const infer = (t) =>
  /공항|비행|출국|귀국|기차|탑승|버스|이동|KTX|역 도착/.test(t)
    ? 'move'
    : /조식|아침|점심|저녁|식사|맛집|라멘|스시|우동/.test(t)
      ? 'meal'
      : /호텔|숙소|체크인|체크아웃|료칸/.test(t)
        ? 'stay'
        : /카페|커피|간식|디저트/.test(t)
          ? 'cafe'
          : 'other';
const symbol = (e) =>
  e.cat === 'move' && /공항|출국|귀국|비행|✈/.test(e.text || '') ? 'plane' : cats[category(e.cat)][1];
const blank = (name = '새 여행') => ({
  id: uid(),
  name,
  start: '',
  days: 4,
  people: 2,
  first: 8,
  last: 22,
  city: '',
  country: '한국',
  events: [],
  places: [],
  costs: [],
  ledger: [],
  bookings: [],
  checks: [],
  notes: [],
  sheets: [],
  links: [],
  journal: '',
  album: '',
  currency: 'KRW',
  rate: 1,
});
function demo() {
  const t = Object.assign(blank('후쿠오카 여행'), {
    start: '2027-05-14',
    city: '후쿠오카',
    country: '일본',
    currency: 'JPY',
    rate: 9.2,
    sample: true,
  });
  t.events = [
    [0, 8, 1, 'move', '인천공항 출발', '08:20'],
    [0, 10, 1, 'move', '후쿠오카 공항 도착', '09:50', 33.5859, 130.4507],
    [0, 11, 1, 'move', '하카타역 이동', '', 33.59, 130.4207],
    [0, 12, 1, 'meal', '하카타 이치란'],
    [0, 14, 2, 'see', '캐널시티 하카타', '', 33.5898, 130.4114],
    [0, 16, 1, 'stay', '호텔 체크인'],
    [0, 18, 1, 'meal', '나카스 포장마차'],
    [0, 19, 2, 'see', '나카강 야경 산책', '', 33.5916, 130.4066],
    [1, 8, 1, 'meal', '호텔 조식'],
    [1, 9, 1, 'move', '다자이후 이동'],
    [1, 10, 2, 'see', '다자이후 텐만구', '', 33.5215, 130.5348],
    [1, 12, 1, 'meal', '소바 점심'],
    [1, 13, 1, 'cafe', '우메가에모찌'],
    [1, 14, 1, 'move', '텐진으로 이동'],
    [1, 15, 2, 'see', '텐진 지하상가', '', 33.5905, 130.3988],
    [1, 18, 1, 'meal', '모츠나베 오오야마'],
    [1, 20, 1, 'stay', '호텔 복귀'],
    [2, 9, 2, 'see', '오호리 공원', '', 33.5861, 130.3766],
    [2, 11, 1, 'cafe', '아임 도넛'],
    [2, 12, 1, 'meal', '신신 라멘'],
    [2, 14, 2, 'see', '모모치 해변', '', 33.5965, 130.3517],
    [2, 16, 1, 'cafe', '시사이드 카페'],
    [2, 17, 2, 'see', '후쿠오카 타워', '', 33.5933, 130.3515],
    [2, 19, 1, 'meal', '야키토리 저녁'],
    [3, 8, 1, 'meal', '호텔 조식'],
    [3, 10, 1, 'stay', '호텔 체크아웃'],
    [3, 11, 1, 'cafe', '리센트 커피'],
    [3, 12, 1, 'meal', '하카타 우동'],
    [3, 13, 2, 'see', '하카타 시티', '', 33.5899, 130.4205],
    [3, 15, 1, 'move', '공항 이동'],
    [3, 17, 1, 'move', '후쿠오카 공항 출발', '17:30', 33.5859, 130.4507],
    [3, 19, 1, 'move', '인천공항 도착', '19:00'],
  ].map(([day, slot, span, cat, text, time = '', lat = '', lng = '']) => ({
    id: uid(),
    day,
    slot,
    span,
    cat,
    text,
    time,
    lat,
    lng,
  }));
  t.places = [
    ['하카타 잇소', 'meal', '하카타', '돈코츠 라멘'],
    ['스미요시 신사', 'see', '하카타', '', 33.5858, 130.4145],
    ['REC COFFEE', 'cafe', '야쿠인', '카페라테'],
    ['후쿠오카 타워', 'see', '모모치', '', 33.5933, 130.3515],
    ['오호리 공원', 'see', '주오구', '', 33.5861, 130.3766],
    ['하카타 이치란', 'meal', '하카타', '기본 라멘, 반숙 계란'],
  ].map(([name, cat, area, menu, lat = '', lng = ''], photo) => ({
    id: uid(),
    name,
    cat,
    area,
    menu,
    lat,
    lng,
    photo,
  }));
  t.events.forEach((e) => {
    e.place = t.places.find((p) => p.name === e.text)?.id || '';
  });
  Object.assign(t.places[5], { hours: '11:00 – 21:00 (예시)', wait: '현장 대기 약 20분 (예시)' });
  t.costs = [
    ['항공권', 480000, 480000],
    ['숙소', 396000, 396000],
    ['교통비', 120000, 48000],
    ['식비', 320000, 0],
    ['관광·기타', 104000, 0],
  ].map(([name, amount, paid]) => ({ id: uid(), name, amount, paid }));
  t.notes = [
    '교통카드 충전 · 짐 맡기기',
    '다자이후 왕복 열차 확인',
    '해 질 때 타워 전망대',
    '공항에서 기념품 픽업',
  ];
  t.bookings = [
    {
      id: uid(),
      name: '인천 → 후쿠오카',
      kind: '항공',
      when: '2027-05-14T08:20',
      memo: '터미널과 수하물 규정 확인',
    },
    { id: uid(), name: '하카타역 근처 호텔', kind: '숙소', when: '2027-05-14T16:00' },
  ];
  t.checks = ['여권 만료일 확인', '항공권 저장', 'Visit Japan Web 등록', 'eSIM 준비', '충전기와 어댑터'].map(
    (name, i) => ({ name, done: i < 2, id: uid() }),
  );
  return t;
}
const storeKey = 'mytravel-v1:' + location.pathname.replace(/index\.html$/, ''),
  tabId = uid();
let db = { schema: 1, trips: [] },
  active = '',
  revision = '',
  failed = false,
  locked = false,
  broken = false,
  tab = 'plan',
  dayFilter = -1,
  mapOpen = false,
  mapRef = null,
  historyStack = [],
  future = [],
  query = '',
  catFilter = '',
  sheetSel = -1,
  drag = '',
  toastTimer,
  seq = 0;
const trip = () => db.trips.find((t) => t.id === active) || db.trips[0],
  find = (key, id) => trip()[key].find((x) => x.id === id);
const eventAt = (d, r, t = trip()) => t.events.find((e) => e.day === d && e.slot <= r && e.slot + e.span > r);
const today = () => {
  const d = new Date();
  return [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-');
};
function dateAt(t, d) {
  if (!t.start) return '';
  let x = new Date(t.start + 'T12:00:00Z');
  x.setUTCDate(x.getUTCDate() + d);
  return x.toISOString().slice(0, 10);
}
function dayText(d, t = trip()) {
  const dt = dateAt(t, d);
  if (!dt) return t.labels?.[d] || '';
  return `${+dt.slice(5, 7)}/${+dt.slice(-2)} (${'일월화수목금토'[new Date(dt).getUTCDay()]})`;
}
function rangeText(t) {
  return t.start
    ? t.start.replaceAll('-', '.') +
        ' – ' +
        dateAt(t, t.days - 1)
          .replaceAll('-', '.')
          .slice(t.start.slice(0, 4) === dateAt(t, t.days - 1).slice(0, 4) ? 5 : 0)
    : '날짜 미정';
}
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.className = 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ''), 3100);
}
function status() {
  let el = $('#status');
  if (el)
    (el.innerHTML =
      I(failed || locked ? 'circle-alert' : 'check-circle-2', 16) +
      (locked ? '저장 중지' : failed ? '저장 실패' : pending ? '저장 중' : '이 기기에 저장됨')),
      (el.className = failed || locked ? 'bad' : '');
}
function read() {
  return JSON.parse(localStorage.getItem(storeKey) || 'null');
}
function conflict(msg = '다른 탭에서 변경했어요. 현재 작업을 파일로 보관한 뒤 최신본을 열어 주세요.') {
  locked = true;
  status();
  let bar = $('#conflict');
  bar.hidden = false;
  bar.innerHTML =
    h(msg) + btn('exportAll', 'download', '현재본 내보내기') + btn('reload', 'rotate-ccw', '최신본 열기');
}
function save() {
  if (locked) return;
  const serial = ++seq;
  pending = true;
  status();
  const run = () => {
    if (serial !== seq || locked) return;
    pending = false;
    try {
      if ((read()?.rev || '') !== revision) return conflict();
      const next = uid();
      localStorage.setItem(storeKey, JSON.stringify({ ...db, last: active, rev: next }));
      revision = next;
      failed = false;
    } catch {
      failed = true;
      toast('기기 저장에 실패했어요. 파일 메뉴에서 전체 백업을 받아 주세요.');
    }
    status();
  };
  if (navigator.locks && !failed) navigator.locks.request(storeKey, run).catch(run);
  else run();
}
function mutate(fn, repaint = true) {
  let t = trip();
  historyStack.push(clone(t));
  if (historyStack.length > 32) historyStack.shift();
  future = [];
  fn(t);
  save();
  if (repaint) render();
  else updateArrows();
}
function undo(back = true) {
  const from = back ? historyStack : future,
    to = back ? future : historyStack;
  if (!from.length) return;
  to.push(trip());
  db.trips[db.trips.indexOf(trip())] = from.pop();
  if (dayFilter >= trip().days) dayFilter = -1;
  save();
  render();
}
function choose(id) {
  active = id;
  historyStack = [];
  future = [];
  dayFilter = sheetSel = -1;
  query = catFilter = '';
  tab = 'plan';
  mapOpen = false;
  closeDialog();
  save();
  render();
  window.scrollTo(0, 0);
}
function updateArrows() {
  for (let [k, v] of [
    ['undo', historyStack],
    ['redo', future],
  ]) {
    let b = $('[data-act="' + k + '"]');
    if (b) b.disabled = !v.length;
  }
}
const K = (icon, title) => `<h3>${I(icon, 19)}${h(title)}</h3>`,
  empty = (s) => `<div class="empty">${h(s)}</div>`;
const field = (title, key, val = '', type = 'text', attrs = '', cls = '') =>
  `<label class="field ${cls}"><span>${h(title)}</span>${type === 'area' ? `<textarea rows="3" name="${key}" ${attrs}>${h(val)}</textarea>` : `<input type="${type}" name="${key}" value="${h(val)}" ${attrs}>`}</label>`;
const opt = (rows, sel) =>
  list(rows, (r) => {
    let [v, s] = Array.isArray(r) ? r : [r, r];
    return `<option value="${h(v)}" ${String(sel) === String(v) ? 'selected' : ''}>${h(s)}</option>`;
  });
const select = (title, key, rows, sel, attrs = '') =>
  `<label class="field"><span>${h(title)}</span><select name="${key}" ${attrs}>${opt(rows, sel)}</select></label>`;
const pair = (...s) => `<div class="pair">${s.join('')}</div>`;
let onSave,
  cleanup,
  previousFocus,
  dirty = false,
  pending = false;
function closeDialog() {
  const d = $('dialog');
  if (d) {
    cleanup?.();
    cleanup = null;
    d.close();
    d.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
  onSave = null;
  dirty = false;
}
function modal(title, body, fn = null, submit = '저장', del = '', wide = false) {
  closeDialog();
  previousFocus = document.activeElement;
  onSave = fn;
  $('#overlay').innerHTML =
    `<dialog class="${wide ? 'wide' : ''}" aria-labelledby="dt"><form id="dialogForm"><div class="dhead"><h2 id="dt">${h(title)}</h2>${btn('close', 'x', '', 'ghost', '닫기')}</div><div class="dbody">${body}</div>${fn ? `<div class="dfoot">${del ? btn(del, 'trash-2', '삭제', 'danger ghost') : ''}<div class="grow"></div>${btn('close', '', '취소')}<button class="primary">${h(submit)}</button></div>` : ''}</form></dialog>`;
  const d = $('dialog');
  d.showModal();
  d.oncancel = (e) => {
    e.preventDefault();
    if (!dirty || confirm('작성 중인 내용을 저장하지 않고 닫을까요?')) closeDialog();
  };
  $('form', d).onsubmit = (e) => {
    e.preventDefault();
    if (!onSave) return;
    let fd = new FormData(e.target);
    if (onSave(Object.fromEntries(fd), fd) !== false) closeDialog();
  };
}
function notice(message) {
  let p = $('dialog .warn');
  if (p) p.remove();
  $('.dbody').insertAdjacentHTML('afterbegin', `<div class="warn">${h(message)}</div>`);
  $('.dbody').scrollTop = 0;
  return false;
}
const help = (s) => `<p class="muted">${h(s)}</p>`;
const typeBadge = (e) =>
  `<span class="badge ${category(e.cat)}">${I(symbol(e), 16)}${cats[category(e.cat)][0]}</span>`;
const dayOptions = () => range(0, trip().days - 1).map((d) => [d, `${d + 1}일차 ${dayText(d)}`]);

function render() {
  const t = trip(),
    sc = $('.scrollgrid'),
    old = [sc?.scrollLeft || 0, sc?.scrollTop || 0],
    nav = $('nav')?.scrollLeft || 0;
  mapRef?.remove();
  mapRef = null;
  const main = tab === 'plan';
  $('#app').innerHTML = `<header><div class="wrap top">
 <button type="button" class="logo" data-act="tab:plan"><svg width="39" height="37" viewBox="0 0 42 40" fill="none"><path d="M3 26C-3 36 13 39 19 27" stroke="currentColor" stroke-width="2.6" stroke-dasharray="3 5" stroke-linecap="round"/><path d="M5 15L38 3 26 36 19 22 5 15Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-width="3"/><path d="M19 22L33 8" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>My<span>Travel</span></button>
 <nav>${list(tabs, ([id, i, s]) => btn('tab:' + id, i, s, id === tab ? 'on' : ''))}</nav>
 <div class="end"><span id="status"></span>${btn('files', 'folder-open', '파일', 'file') + btn('help', 'circle-help', '', 'ghost', '사용 안내')}</div></div></header>
 <main class="wrap"><div class="intro"><div><div class="row titlerow"><button class="title" data-act="trips"><strong>${h(t.name)}</strong>${I('chevron-down', 23)}</button>${t.sample ? '<span class="tag">예시</span>' : ''}</div>
 <div class="meta">${I('calendar-days', 16)}${rangeText(t)} <b>·</b> ${t.days - 1}박 ${t.days}일 <i></i> ${I('users', 16)}${t.people}명 ${btn('editTrip', 'pencil', '', 'ghost', '여행 설정')}${t.review ? btn('review', 'circle-alert', '', 'ghost review', '변환 시 확인할 항목') : ''}</div></div>
 <div class="actions">${btn('tools', 'briefcase-business', '여행 도구') + btn('map', 'map', mapOpen && main ? '지도 닫기' : '지도 보기', mapOpen && main ? 'sel' : '') + btn(['newEvent', 'place', 'ledger', 'booking', 'sheet'][tabs.findIndex((a) => a[0] === tab)], 'plus', ['일정 추가', '장소 추가', '경비 입력', '예약 추가', '시트 추가'][tabs.findIndex((a) => a[0] === tab)], 'primary')}</div></div>
 ${main ? `<div class="workspace ${mapOpen ? 'mapped' : ''}">${grid(t)}<aside>${mapOpen ? mapPanel(t) : budget(t, true) + placesPanel(t, true)}</aside></div>` : tab === 'places' ? placesPanel(t) : tab === 'cost' ? finance(t) : tab === 'book' ? prepare(t) : notes(t)}
 <footer>MyTravel &nbsp; V${VERSION} <span>${navigator.onLine ? '로컬 저장 모드' : '오프라인 모드'}</span></footer></main>`;
  status();
  updateArrows();
  $('nav').scrollLeft = nav;
  if (main) {
    const g = $('.scrollgrid');
    g.scrollLeft = old[0];
    g.scrollTop = old[1];
    if (mapOpen) loadMap(t);
  }
}
function daylight(t, d) {
  if (!t.sun || !t.start || !t.zone) return '';
  try {
    const dt = new Date(dateAt(t, d) + 'T12:00:00Z');
    const times = SunCalc.getTimes(new Date(dt.getTime() - Number(t.sunLon) * 240000), +t.sunLat, +t.sunLon);
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone: t.zone,
    });
    return `<small class="solar" title="일출 · 일몰 예상 시각">${I('sunrise', 13)} ${fmt.format(times.sunrise)} ${I('sunset', 13)} ${fmt.format(times.sunset)}</small>`;
  } catch {
    return '<small class="solar">계산 불가</small>';
  }
}
function grid(t) {
  const days = dayFilter < 0 ? range(0, t.days - 1) : [dayFilter];
  const lookup = new Map();
  for (const e of t.events) for (let r = e.slot; r < e.slot + e.span; r++) lookup.set(e.day + '/' + r, e);
  return `<section class="panel timetable"><div class="bar"><h2>여행 일정</h2>
 <div class="legend">${list(types.slice(0, 5), ([k, s]) => `<span class="${k}"><i></i>${s}</span>`)}</div><div class="grow"></div>
 ${dayFilter >= 0 ? btn('all', '', '전체', 'tiny') : ''}${btn('memo', 'notebook-pen', '', 'ghost', '날짜별 메모로 이동') + btn('undo', 'undo-2', '', 'ghost', '되돌리기 (Ctrl+Z)') + btn('redo', 'redo-2', '', 'ghost', '다시 실행 (Ctrl+Shift+Z)')}<i class="line"></i>${btn('view', 'settings-2', '', 'ghost', '시간 범위와 보기 설정')}</div>
 <div class="scrollgrid"><table class="schedule ${t.compact ? 'compact' : ''}" style="--days:${days.length}"><colgroup><col class="axis">${'<col>'.repeat(days.length)}</colgroup>
 <thead><tr><th>${I('clock-3', 18)}</th>${list(days, (d) => `<th><button data-act="day:${d}" title="하루만 보기 / 전체 전환"><span>DAY ${d + 1}</span><strong>${h(dayText(d, t))}</strong>${daylight(t, d)}</button></th>`)}</tr></thead>
 <tbody>${list(
   range(t.first, t.last),
   (r) =>
     `<tr><th>${hour(r)}</th>${list(days, (d) => {
       const e = lookup.get(d + '/' + r);
       if (e && e.slot !== r) return '';
       let cat = e ? category(e.cat) : '',
         sub = e?.time || '',
         label = d + 1 + '일차 ' + hour(r);
       return `<td rowspan="${e?.span || 1}" data-d="${d}" data-r="${r}" tabindex="0" aria-label="${h(label + ' ' + (e?.text || '빈 일정'))}">${e ? `<div class="ev ${cat} ${e.tentative ? 'maybe' : ''}" title="${h((sub ? sub + ' ' : '') + e.text)}" draggable="true">${I(symbol(e), 16)}<span style="--lines:${e.span * 2}">${sub ? `<small>${h(sub)} </small>` : ''}${h(e.text)}</span>${e.tentative ? '<em>후보</em>' : ''}</div>` : ''}</td>`;
     })}</tr>`,
 )}
 <tr class="memo"><th>${I('notebook-pen', 16)}<br>메모</th>${list(days, (d) => `<td><textarea aria-label="${d + 1}일차 메모" data-note="${d}" placeholder="메모 추가">${h(t.notes[d])}</textarea></td>`)}</tr>
 </tbody></table></div></section>`;
}
const sums = (t) => t.costs.reduce((a, c) => [a[0] + Number(c.amount), a[1] + Number(c.paid)], [0, 0]);
function budget(t, mini = false) {
  const [total, paid] = sums(t);
  return `<section class="panel budget"><div class="bar">${K('wallet', '여행 예산')}<div class="grow"></div>${btn('cost', 'plus', '', 'ghost', '예산 항목 추가') + (mini ? btn('tab:cost', 'chevron-right', '', 'ghost', '예산·경비 전체 보기') : '')}</div>
 <div class="inside"><div class="row"><strong class="big">${money(total)}<small>원</small></strong><div class="grow"></div><span class="sub">1인 ${won(total / t.people)}</span></div>
 <div class="progress"><i style="width:${Math.max(0, Math.min(100, (paid * 100) / (total || 1)))}%"></i></div><div class="row split"><span>결제 완료 <b>${won(paid)}</b></span><span>${total >= paid ? '남은 금액' : '초과'} ${won(Math.abs(total - paid))}</span></div></div>
 <div class="budgetRows"><table class="costs"><thead><tr><th>항목</th><th>예산</th><th>결제 완료</th></tr></thead><tbody>
 ${list(t.costs, (c) => `<tr><td><button class="bare" data-act="cost:${c.id}">${h(c.name)}</button></td>${list(['amount', 'paid'], (k) => `<td><input aria-label="${h(c.name)} ${k === 'paid' ? '결제' : '예산'}" data-cost="${c.id}" data-key="${k}" inputmode="decimal" value="${money(c[k])}"></td>`)}</tr>`)}
 </tbody></table>${!t.costs.length ? btn('cost', 'plus', '예산 항목 추가', 'ghost full') : ''}</div>
 ${!mini && t.review ? help(t.review) : ''}</section>`;
}
function placeCard(p) {
  return `<div class="placeRow"><button type="button" class="openPlace" data-act="place:${p.id}"><span class="photo ${category(p.cat)} ${Number.isInteger(p.photo) && p.photo >= 0 && p.photo < 4 ? 'photo' + p.photo : ''}">${[0, 1, 2, 3].includes(p.photo) ? '' : I(symbol(p), 21)}</span><span><strong>${h(p.name)}</strong><small>${h([cats[category(p.cat)][0], p.area].filter(Boolean).join(' · '))}</small></span></button>${btn('planPlace:' + p.id, 'plus', '', 'round', '일정에 추가')}</div>`;
}
function placesPanel(t, mini = false) {
  const arr = mini ? t.places.filter((p) => !t.events.some((e) => e.place === p.id && !e.tentative)) : t.places;
  return `<section class="panel places"><div class="bar">${K('map-pin', mini ? '장소 후보' : '여행 장소')}<span class="count">${arr.length}</span><div class="grow"></div>${mini ? btn('tab:places', 'chevron-right', '', 'ghost', '장소 전체 보기') : ''}</div>
 ${mini ? '' : `<div class="filters"><input type="search" id="search" value="${h(query)}" placeholder="이름, 지역, 메뉴 검색"><select id="catFilter">${opt([['', '모든 장소'], ['pending', '미확정 후보만'], ...types], catFilter)}</select></div>`}
 <div class="placeList ${mini ? 'mini' : ''}">${mini ? list(arr.slice(0, 4), placeCard) || empty('새로운 장소를 추가해 보세요.') : placeList(t)}</div>${mini ? btn('place', 'plus', '장소 추가', 'ghost full addplace') : ''}</section>`;
}
const geo = (p) =>
  p &&
  p.lat != null &&
  p.lng != null &&
  p.lat !== '' &&
  p.lng !== '' &&
  Number.isFinite(+p.lat) &&
  Number.isFinite(+p.lng) &&
  Math.abs(+p.lat) <= 90 &&
  Math.abs(+p.lng) <= 180
    ? [+p.lat, +p.lng]
    : null;
const destination = (p) =>
  geo(p)?.join(',') || p.address || [trip().city, p.area, p.name || p.text].filter(Boolean).join(' ');
const google = (p) => 'https://www.google.com/maps/search/?api=1&query=' + enc(destination(p));
const dir = (p, o = '', mode = '') =>
  'https://www.google.com/maps/dir/?api=1&destination=' +
  enc(destination(p)) +
  (o ? '&origin=' + enc(o) : '') +
  (mode ? '&travelmode=' + mode : '');
const jump = (p) =>
  ext(url(p.url) || google(p), '지도', 'map-pin') +
  ext(dir(p), '길찾기', 'navigation') +
  ext('https://map.naver.com/p/search/' + enc(p.address || p.name || p.text), '네이버 지도', 'map');
function placeList(t) {
  return (
    list(
      t.places.filter(
        (p) =>
          (!catFilter ||
            catFilter === p.cat ||
            (catFilter === 'pending' && !t.events.some((e) => e.place === p.id && !e.tentative))) &&
          [p.name, p.area, p.menu, p.local, p.address].join(' ').toLowerCase().includes(query.toLowerCase()),
      ),
      (p) =>
        `<article>${placeCard(p)}<p>${h([p.menu, p.hours, p.wait].filter(Boolean).join(' · '))}</p><div class="row wraprow">${jump(p)}</div></article>`,
    ) || empty('표시할 장소가 없어요.')
  );
}
function finance(t) {
  const amount = (e) => e.amount * e.rate,
    items = t.ledger,
    tot = (ls, keys) => ls.reduce((a, e) => a + (keys[e.kind] || 0) * amount(e), 0),
    spent = { 지출: 1, 환불: -1 };
  const cash = (ls) =>
    tot(ls, { '현금 입금': 1 }) -
    tot(
      ls.filter((e) => e.method === '현금'),
      { ...spent, '교통카드 충전': 1 },
    );
  const transit = (ls) =>
    tot(ls, { '교통카드 충전': 1 }) -
    tot(
      ls.filter((e) => e.method === '교통카드'),
      spent,
    );
  return `<div class="fin"><div>${budget(t)}${help('예산표의 결제 완료는 예약·선결제 확인용입니다. 실제 지출에는 아래 경비 원장에 기록한 거래만 집계합니다.')}</div>
 <section class="panel"><div class="bar">${K('receipt-text', '일자별 경비')}<div class="grow"></div>${btn('ledger', 'plus', '거래 추가', 'tiny')}</div>
 <div class="summary">${list(
   [
     ['실제 지출', tot(items, spent)],
     ['현금 잔액', cash(items)],
     ['교통카드', transit(items)],
   ],
   ([s, n]) => `<div>${s}<b>${won(n)}</b></div>`,
 )}</div>
 ${help('모든 합계는 거래별 환율을 적용한 원화 환산액입니다. 현금 입금과 교통카드 충전은 지출에서 제외합니다.')}
 ${list(dayOptions(), ([day, label]) => {
   let ls = items.filter((e) => e.day === day);
   return `<div class="daygroup"><div class="row"><strong>${h(label)}</strong><div class="grow"></div>${won(tot(ls, spent))} ${btn('newLedger:' + day, 'plus', '', 'ghost', '이 날 경비 추가')}</div>${list(ls, (e) => `<button class="entry" data-act="ledger:${e.id}"><span>${h(e.name)}<small>${h([e.kind, e.method, e.payer].filter(Boolean).join(' · '))}</small></span><span>${h(e.currency)} ${h(Number(e.amount).toLocaleString())}<small>${won(amount(e))}</small></span>${I('chevron-right', 16)}</button>`)}<small class="sub">마감 현금 ${won(cash(items.filter((e) => e.day <= day)))}</small></div>`;
 })}</section></div>`;
}
function prepare(t) {
  return `<div class="two"><section class="panel"><div class="bar">${K('ticket', '예약 정보')}<div class="grow"></div>${btn('booking', 'plus', '', 'ghost', '예약 추가')}</div>${list(t.bookings, (b) => `<div class="entry"><button data-act="booking:${b.id}" class="bare"><span>${h(b.name)}<small>${h([b.kind, b.when?.replace('T', ' '), b.memo].filter(Boolean).join(' · '))}</small></span></button>${ext(b.url, '예약처') + (b.kind === '숙소' ? ext(dir(b), '길찾기', 'navigation') : '')}</div>`) || empty('항공편, 숙소, 교통편을 추가해 두세요.')}</section>
 <section class="panel"><div class="bar">${K('list-checks', '준비물')}<span class="count">${t.checks.filter((c) => c.done).length} / ${t.checks.length}</span></div><form class="quick" id="checkForm"><input name="name" aria-label="준비물" placeholder="준비물 입력 후 Enter" required><button class="primary">추가</button></form>
 ${list(t.checks, (c) => `<div class="entry"><label><input type="checkbox" data-check="${c.id}" ${c.done ? 'checked' : ''}><span>${h(c.name)}</span></label>${btn('check:' + c.id, 'pencil', '', 'ghost', '준비물 수정')}</div>`)}
 <div class="inside">${btn('offline', 'hard-drive-download', '출국 전 오프라인 준비', 'full')}</div></section></div>`;
}

function notes(t) {
  const s = t.sheets[sheetSel],
    src = t.sources || [];
  return `<section class="panel"><div class="sheetTabs">${list([[-1, '여행 기록'], ...t.sheets.map((s, i) => [i, s.name]), ...src.map((s, i) => [-i - 2, '원본 · ' + s.name])], ([n, a]) => btn('showSheet:' + n, '', a, sheetSel === n ? 'sel' : 'ghost'))}</div>
 ${s ? `<div class="bar">${K(s.rows ? 'table-2' : 'notebook-pen', s.name)}<div class="grow"></div>${btn('sheet:' + s.id, 'pencil', '', 'ghost', '시트 설정')}</div>${s.rows ? `<div class="sc"><table class="free">${list(s.rows, (row, i) => `<tr>${list(row, (v, j) => `<td><textarea rows="2" data-rc="${i},${j}" aria-label="${i + 1}행 ${j + 1}열">${h(v)}</textarea></td>`)}</tr>`)}</table></div><div class="inside row">${btn('row', 'plus', '행 추가') + btn('col', 'plus', '열 추가')}</div>` : `<textarea class="paper" data-body="text" placeholder="자유롭게 메모하세요.">${h(s.text)}</textarea>`}` : sheetSel < -1 && src[-sheetSel - 2] ? reference(src[-sheetSel - 2]) : `<div class="inside">${field('여행 기록', 'journal', t.journal, 'area', 'data-body="journal" class="paper" placeholder="기억하고 싶은 순간이나 장소를 남겨 보세요."') + field('외부 사진 앨범 링크', 'album', t.album, 'url', 'data-body="album" placeholder="https://"')}<div id="album">${ext(t.album, '사진 앨범 열기', 'image')}</div>${help('사진 원본은 휴대폰이나 외부 앨범에서 관리합니다.')}</div>`}</section>`;
}
function reference(s) {
  let byRow = {},
    max = 0;
  for (let [r, c, ...cell] of s.cells) {
    (byRow[r] ??= {})[c] = cell;
    max = Math.max(c, max);
  }
  return (
    help('원본 셀 참고용 · 수식은 재계산하지 않습니다. 셀을 누르면 원문과 수식을 확인할 수 있어요.') +
    `<div class="sc"><table class="ref"><thead><tr><th></th>${list(range(1, max), (i) => `<th>${i > 26 ? 'A' : ''}${String.fromCharCode(65 + ((i - 1) % 26))}</th>`)}</tr></thead>${list(
      Object.entries(byRow),
      ([r, row]) =>
        `<tr><th>${r}</th>${list(range(1, max), (c) => {
          let x = row[c];
          return x
            ? `<td><button class="bare" data-act="reference:${r}:${c}">${h(x[1] ?? x[0]) || '링크'}</button>${ext(x[2], '↗', '', 'refLink')}</td>`
            : '<td></td>';
        })}</tr>`,
    )}</table></div>`
  );
}
const coords = (p) =>
  pair(
    field('위도', 'lat', p.lat, 'number', 'step="any" min="-90" max="90"'),
    field('경도', 'lng', p.lng, 'number', 'step="any" min="-180" max="180"'),
  );
function fixCoords(v) {
  if (Boolean(v.lat) !== Boolean(v.lng)) return notice('위도와 경도를 함께 입력해 주세요.');
  if (!v.lat && v.url) {
    let m = v.url.match(/[?&](?:q|query)=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (m && geo({ lat: m[1], lng: m[2] })) [v.lat, v.lng] = m.slice(1);
  }
  return true;
}
const linkfield = (p, k = '지도 링크') =>
  field(k, 'url', p.url, 'url', 'pattern="https?://.+" placeholder="https://"');
const nm = (p, label = '이름') =>
  field(label, 'name', p.name, 'text', 'required maxlength="180" pattern=".*\\S.*"');
const memoField = (p) => field('메모', 'memo', p.memo, 'area');
const opts = (key, name = 'name') => [['', '연결 안 함'], ...trip()[key].map((p) => [p.id, p[name]])];
function editItem(key, id = '', day = 0) {
  const t = trip(),
    p = find(key, id) || { id: uid() },
    edit = !!id;
  let title, body;
  if (key === 'places') {
    title = '장소';
    body =
      nm(p, '장소명') +
      pair(select('분류', 'cat', types, p.cat || 'meal'), field('지역', 'area', p.area)) +
      field('메뉴 · 예상 가격', 'menu', p.menu) +
      pair(field('영업시간', 'hours', p.hours), field('휴무일', 'holiday', p.holiday)) +
      pair(field('브레이크 타임', 'break', p.break), field('라스트 오더', 'lastOrder', p.lastOrder)) +
      field('웨이팅 방식 · 예상 시간', 'wait', p.wait) +
      field('예약 방법', 'reserve', p.reserve) +
      field('주소 · 현지어명', 'address', p.address) +
      linkfield(p) +
      coords(p) +
      memoField(p) +
      (edit ? '<div class="row wraprow">' + jump(p) + '</div>' : '');
  } else if (key === 'costs') {
    title = '예산 항목';
    body =
      nm(p, '항목명') +
      pair(
        field('예산 (원)', 'amount', p.amount ?? 0, 'number', 'required min="0" step="any"'),
        field('결제 완료 (원)', 'paid', p.paid ?? 0, 'number', 'required min="0" step="any"'),
      ) +
      pair(
        field('분담 인원', 'share', p.share || t.people, 'number', 'min="1" required'),
        field('결제자', 'payer', p.payer),
      ) +
      '<p id="per" class="muted"></p>' +
      memoField(p);
  } else if (key === 'ledger') {
    title = '경비';
    body =
      nm(p, '내역') +
      pair(
        select('날짜', 'day', dayOptions(), p.day ?? day),
        select('거래', 'kind', ['지출', '환불', '현금 입금', '교통카드 충전'], p.kind),
      ) +
      pair(
        field('금액', 'amount', p.amount, 'number', 'required min="0" step="any"'),
        select('수단', 'method', ['현금', '카드', '교통카드'], p.method),
      ) +
      pair(
        field('통화', 'currency', p.currency || t.currency, 'text', 'required maxlength="6"'),
        field('1단위당 원화', 'rate', p.rate ?? t.rate, 'number', 'min="0.000001" step="any" required'),
      ) +
      field('결제자', 'payer', p.payer) +
      memoField(p) +
      help('현금 입금은 현금 잔액에 더해집니다. 교통카드는 현금이나 카드로 충전하세요.');
  } else if (key === 'bookings') {
    title = '예약';
    body =
      nm(p, '예약명') +
      pair(
        select('종류', 'kind', ['항공', '숙소', '열차', '식당', '입장권', '보험', '기타'], p.kind),
        field('현지 날짜 및 시간', 'when', p.when, 'datetime-local'),
      ) +
      field('주소 · 터미널', 'address', p.address) +
      linkfield(p, '예약처 링크') +
      field('수하물 · 취소 조건 · 메모', 'memo', p.memo, 'area') +
      select('예산 항목', 'cost', opts('costs'), p.cost) +
      help('이 자료는 일반 텍스트로 백업됩니다. 비밀번호, 인증 코드, 여권 번호는 입력하지 마세요.');
  } else if (key === 'sheets') {
    title = '자유 시트';
    body =
      nm(p, '시트 이름') +
      (edit
        ? select(
            '순서',
            'order',
            t.sheets.map((s, i) => [i, i + 1]),
            t.sheets.indexOf(p),
          )
        : select('종류', 'type', ['메모', '표', '숙소 비교']));
  } else if (key === 'links') {
    title = '바로가기';
    body =
      nm(p) +
      field('웹 주소', 'url', p.url, 'url', 'required pattern="https?://.+"') +
      field('로그인 방법 메모', 'memo', p.memo, 'text', 'placeholder="예) Google로 로그인"') +
      help('비밀번호와 인증 코드는 기기 비밀번호 관리자에 보관하세요.');
  } else {
    title = '준비물';
    body = nm(p);
  }
  modal(
    title + (edit ? ' 수정' : ' 추가'),
    body,
    (v) => {
      if (key === 'places' && !fixCoords(v)) return false;
      if (key === 'ledger') {
        if (v.method === '교통카드' && v.kind === '교통카드 충전')
          return notice('충전 수단으로 현금 또는 카드를 선택하세요.');
        if (v.kind === '현금 입금') v.method = '현금';
        v.currency = v.currency.trim().toUpperCase();
        if (v.currency === 'KRW') v.rate = 1;
      }
      for (let k of ['share', 'day', 'paid', 'amount', 'rate']) if (k in v) v[k] = +v[k];
      mutate((t) => {
        if (key === 'sheets') {
          if (!edit && v.type !== '메모') {
            let row =
              v.type === '표' ? ['', '', '', ''] : ['숙소명', '가격', '위치', '객실 · 욕탕', '취소 조건', '링크'];
            v.rows = [row, ...Array.from({ length: 5 }, () => row.map(() => ''))];
          }
          if (edit) {
            t.sheets.splice(t.sheets.indexOf(p), 1);
            t.sheets.splice(+v.order, 0, p);
          }
        }
        Object.assign(p, v);
        if (!edit) t[key].push(p);
        if (key === 'sheets') sheetSel = t.sheets.indexOf(p);
      });
    },
    '저장',
    edit ? 'delete:' + key + ':' + id : '',
  );
  if (key === 'costs') {
    let f = $('#dialogForm');
    (f.oninput = () =>
      ($('#per').textContent = '1인 예상 ' + won(+f.elements.amount.value / (+f.elements.share.value || 1))))();
  }
}
function placeDetail(p, d) {
  if (!p) return '';
  let t = trip();
  return `<div class="info"><strong>${h(p.name || p.text)}</strong>${p.name ? `<p>${h('오늘 (' + '일월화수목금토'[new Date().getDay()] + ') · 방문 ' + (dayText(d) || d + 1 + '일차') + '  /  저장된 운영 정보')}</p><p>${h([p.hours || '영업시간 미입력', p.holiday && '휴무 ' + p.holiday, p.break && '휴식 ' + p.break, p.lastOrder && '마지막 주문 ' + p.lastOrder, p.wait, p.menu, p.reserve, p.memo].filter(Boolean).join(' · '))}</p>` : ''}<div class="row wraprow">${jump(p)}</div></div>`;
}
function newEvent(d = dayFilter < 0 ? 0 : dayFilter, r = null, id = '', pl = '') {
  const t = trip(),
    old = find('events', id),
    pre = find('places', pl);
  if (r === null) {
    let found;
    for (let i of [d, ...range(0, t.days - 1)]) {
      let x = range(t.first, t.last).find((n) => !eventAt(i, n));
      if (x != null) {
        found = [i, x];
        break;
      }
    }
    if (!found) return toast('빈 시간대가 없어요. 시간 범위를 늘려 주세요.');
    [d, r] = found;
  }
  let e = old || {
    id: uid(),
    text: pre?.name || '',
    place: pl,
    cat: pre?.cat || 'other',
    day: d,
    slot: r,
    span: 1,
  };
  const p = find('places', e.place),
    book = find('bookings', e.booking);
  modal(
    old ? '일정 상세' : '일정 추가',
    field('일정', 'text', e.text, 'area', 'required placeholder="장소나 일정을 입력하세요"') +
      pair(
        select('날짜', 'day', dayOptions(), e.day),
        select(
          '시간 칸',
          'slot',
          range(t.first, t.last).map((n) => [n, hour(n)]),
          e.slot,
        ),
      ) +
      pair(
        field('병합할 시간 칸', 'span', e.span, 'number', 'min="1" max="25" required'),
        field('정확한 시간 (선택)', 'time', e.time, 'text', 'placeholder="예) 12:30 – 13:40"'),
      ) +
      pair(
        select('분류 · 색상', 'cat', types, e.cat),
        select(
          '상태',
          'tentative',
          [
            ['', '확정'],
            ['y', '후보'],
          ],
          e.tentative ? 'y' : '',
        ),
      ) +
      select('연결 장소', 'place', opts('places'), e.place) +
      `<div id="placeInfo">${placeDetail(p || old, e.day)}</div>` +
      `<details><summary>대체 후보 · 예약 · 지도</summary><div class="chips">${list(t.places, (p) => `<label><input type="checkbox" name="alt" value="${p.id}" ${e.alts?.includes(p.id) ? 'checked' : ''}>${h(p.name)}</label>`)}</div>${select('예약 정보', 'booking', opts('bookings'), e.booking) + linkfield(e) + coords(e)}</details>` +
      (e.alts?.length
        ? `<div class="row wraprow">대체 후보 ${list(e.alts, (a) => (find('places', a) ? btn('alt:' + a, 'rotate-ccw', find('places', a).name, 'tiny') : ''))}</div>`
        : '') +
      (book
        ? help([book.name, book.when, book.address, book.memo].filter(Boolean).join(' · ')) +
          ext(book.url, '예약처')
        : '') +
      memoField(e),
    (v, fd) => {
      if (!v.text.trim()) return notice('일정을 입력해 주세요.');
      for (let k of ['slot', 'span', 'day']) v[k] = +v[k];
      if (v.slot + v.span > t.last + 1) return notice('시간표 범위를 넘어요. 병합 칸을 줄여 주세요.');
      if (!fixCoords(v)) return false;
      for (let i = v.slot; i < v.slot + v.span; i++) {
        const overlap = eventAt(v.day, i);
        if (overlap && overlap !== old) return notice('이미 일정이 있는 칸입니다. 다른 시간을 선택하세요.');
      }
      v.tentative = !!v.tentative;
      v.alts = fd.getAll('alt').filter((x) => x !== v.place);
      delete v.alt;
      if (dayFilter >= 0) dayFilter = v.day;
      mutate((t) => {
        Object.assign(e, v);
        if (!old) t.events.push(e);
      });
      toast('일정을 저장했어요.');
    },
    '저장',
    old ? 'delete:events:' + e.id : '',
  );
  const f = $('#dialogForm'),
    el = f.elements;
  let prev = p;
  function update() {
    let next = find('places', el.place.value);
    if (next !== prev) {
      if (next && (!el.text.value || el.text.value === prev?.name)) {
        el.text.value = next.name;
        el.cat.value = next.cat;
      }
      prev = next;
    }
    $('#placeInfo').innerHTML = placeDetail(next || old, +el.day.value);
  }
  el.place.onchange = el.day.onchange = update;
  if (!e.text) el.text.focus();
}
function tripsDialog() {
  const t = trip();
  modal(
    '내 여행',
    `<div class="row wraprow">${btn('newTrip', 'plus', '새 여행', 'primary') + btn('copy', 'copy', '여행 복제') + btn('template', 'files', '양식 복사')}</div>${help('현재 여행의 일정과 자료를 재사용하거나 빈 양식만 복사할 수 있어요.')}<div class="tripList">${list(db.trips, (x) => `<div class="entry ${x === t ? 'current' : ''}"><button class="bare" data-act="choose:${x.id}"><span>${h(x.name)}${x.archived ? ' · 보관' : ''}<small>${rangeText(x)} · ${x.days}일</small></span></button>${btn('editTrip:' + x.id, 'pencil', '', 'ghost', '여행 설정')}</div>`)}</div>`,
  );
}
function editTrip(id, mode) {
  const src = db.trips.find((x) => x.id === id) || trip(),
    creating = mode !== 'editTrip',
    t =
      mode === 'newTrip'
        ? blank('')
        : mode === 'template'
          ? {
              ...blank(src.name + ' 양식'),
              days: src.days,
              first: src.first,
              last: src.last,
              country: src.country,
              currency: src.currency,
              rate: src.rate,
              sheets: src.sheets.map((s) => ({
                ...s,
                text: '',
                rows: s.rows?.map((r, i) => (i ? r.map(() => '') : r)),
              })),
            }
          : mode === 'copy'
            ? { ...clone(src), id: uid(), sample: false, name: src.name + ' 복사' }
            : src;
  modal(
    creating ? '새 여행' : '여행 설정',
    nm(t, '여행 이름') +
      pair(
        field('시작일 (선택)', 'start', t.start, 'date', 'min="1900-01-01" max="9998-12-31"'),
        field('여행 일수', 'days', t.days, 'number', 'min="1" max="90" required'),
      ) +
      pair(
        field('인원', 'people', t.people, 'number', 'min="1" max="999" required'),
        field('도시 · 지역', 'city', t.city),
      ) +
      pair(
        field('국가', 'country', t.country),
        field('현지 통화', 'currency', t.currency, 'text', 'required maxlength="6"'),
      ) +
      field('현지 통화 1단위당 원화', 'rate', t.rate, 'number', 'required step="any" min="0.000001"') +
      (!creating
        ? pair(
            select(
              '여행 상태',
              'archived',
              [
                ['', '사용 중'],
                ['y', '보관'],
              ],
              t.archived ? 'y' : '',
            ),
            select(
              '목록 순서',
              'pos',
              db.trips.map((x, i) => [i, i + 1]),
              db.trips.indexOf(t),
            ),
          )
        : '') +
      (t.review ? help(t.review) : ''),
    (v) => {
      if (
        t.events.some((e) => e.day >= +v.days) ||
        t.ledger.some((e) => e.day >= +v.days) ||
        t.notes.slice(+v.days).some(Boolean)
      )
        return notice('줄어드는 날짜에 일정, 메모 또는 경비가 있어요. 먼저 옮겨 주세요.');
      if (
        v.start &&
        v.start !== t.start &&
        t.events.length > 0 &&
        !confirm(
          '일정은 일차 순서로 유지됩니다. 기존 예약에 입력한 날짜와 시각은 자동 변경되지 않습니다. 계속할까요?',
        )
      )
        return false;
      v.archived = !!v.archived;
      v.days = +v.days;
      v.people = +v.people;
      v.currency = v.currency.toUpperCase();
      v.rate = v.currency === 'KRW' ? 1 : +v.rate;
      if (creating) {
        db.trips.unshift(Object.assign(t, v));
      } else {
        db.trips.splice(db.trips.indexOf(t), 1);
        db.trips.splice(+v.pos, 0, Object.assign(t, v));
      }
      choose(t.id);
    },
    creating ? '만들기' : '저장',
    creating ? '' : 'removeTrip:' + t.id,
  );
}

const sortedEvents = (t) => [...t.events].sort((a, b) => a.day - b.day || a.slot - b.slot);
function stops(t) {
  return sortedEvents(t)
    .filter((e) => !e.tentative && (dayFilter < 0 || dayFilter === e.day))
    .map((e) => {
      const p = find('places', e.place),
        point = geo(p) || geo(e);
      return { ...e, ...p, id: e.id, text: e.text, lat: point?.[0] ?? '', lng: point?.[1] ?? '' };
    });
}
function mapPanel(t) {
  let points = stops(t);
  return `<section class="panel route"><div class="bar">${K('route', '이동 동선')}<div class="grow"></div>${btn('map', 'x', '', 'ghost', '지도 닫기')}</div>
 <select id="routeDay" aria-label="날짜 선택">${opt([[-1, '전체 날짜'], ...dayOptions()], dayFilter)}</select><div id="map"></div><div id="mapNote">번호는 확정 일정 순서입니다. 좌표가 있는 곳만 표시합니다.</div>
 <div class="stops">${list(points, (p, i) => `<div class="entry" id="stop${i}"><button class="bare" data-act="focus:${i}"><b class="num">${i + 1}</b><span>${h(p.text)}<small>${p.day + 1}일차 · ${h(p.time || hour(p.slot))} ${geo(p) ? '' : '· 좌표 없음'}</small></span></button>${btn('dir:' + p.id, 'navigation', '', 'ghost', '길찾기') + btn('event:' + p.id, 'pencil', '', 'ghost', '일정 수정')}</div>`) || empty('확정된 일정이 없어요.')}</div></section>`;
}
const imports = {};
function lazy(name) {
  if (window[name === 'sheet' ? 'mtSheet' : 'L']) return Promise.resolve();
  return (imports[name] ??= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = './' + name + '.js?v=' + VERSION;
    s.onload = ok;
    s.onerror = () => {
      delete imports[name];
      no();
    };
    document.head.append(s);
  }));
}
let pins = {};
function highlight(i) {
  $$('.activePin').forEach((el) => el.classList.remove('activePin'));
  const row = $('#stop' + i),
    e = stops(trip())[i];
  if (!row || !e) return;
  for (let x of [row, $(`td[data-d="${e.day}"][data-r="${e.slot}"]`), pins[i]?.getElement()])
    x?.classList.add('activePin');
  row.scrollIntoView({ block: 'nearest' });
  if (pins[i]) mapRef?.panTo(pins[i].getLatLng());
}
async function loadMap(t) {
  const target = $('#map'),
    arr = stops(t);
  pins = {};
  if (!arr.some(geo)) {
    target.innerHTML = empty('일정 상세에서 위도와 경도를 입력하면 핀이 표시돼요.');
    return;
  }
  try {
    if (!$('#mapcss'))
      document.head.insertAdjacentHTML(
        'beforeend',
        `<link rel="stylesheet" id="mapcss" href="./leaflet.css?v=${VERSION}">`,
      );
    await lazy('leaflet');
    if (!target.isConnected) return;
    let m = (mapRef = L.map(target, { scrollWheelZoom: false, attributionControl: true })),
      ll = [];
    m.attributionControl.setPrefix(false);
    arr.forEach((p, i) => {
      let pos = geo(p);
      if (!pos) return;
      ll.push(pos);
      let mark = (pins[i] = L.marker(pos, {
        icon: L.divIcon({ className: 'pin', html: String(i + 1), iconSize: [27, 27] }),
        title: p.text,
      }).addTo(m));
      mark.bindTooltip(h(p.text));
      mark.on('click', () => highlight(i));
    });
    m.fitBounds(ll, { padding: [28, 28], maxZoom: 15 });
    if (navigator.onLine)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>',
      })
        .on('tileerror', () => {
          if (target.isConnected)
            $('#mapNote').textContent = '배경 지도를 불러오지 못했어요. 위치 핀과 길찾기는 이용할 수 있어요.';
        })
        .addTo(m);
    else $('#mapNote').textContent = '오프라인에서는 저장한 위치 핀만 표시합니다.';
  } catch {
    target.innerHTML = empty('지도를 열 수 없어요. 아래 길찾기를 이용하세요.');
  }
}
function directions(id) {
  let arr = sortedEvents(trip()).filter((e) => !e.tentative),
    i = arr.findIndex((e) => e.id === id),
    e = arr[i],
    p = find('places', e.place) || e,
    prev = arr[i - 1],
    hotel = trip().bookings.find((b) => b.kind === '숙소');
  let from = [['', '현재 위치']];
  if (prev) from.push([destination(find('places', prev.place) || prev), '직전 일정 · ' + prev.text]);
  if (hotel) from.push([destination(hotel), '숙소 · ' + hotel.name]);
  modal(
    '길찾기',
    pair(
      select('출발지', 'from', from),
      select('이동 방법', 'mode', [
        ['', '추천'],
        ['transit', '대중교통'],
        ['walking', '도보'],
        ['driving', '자동차'],
      ]),
    ) +
      field('직접 지정할 출발지', 'other') +
      K('map-pin', p.name || p.text) +
      '<div class="row wraprow" id="go"></div>',
  );
  const f = $('#dialogForm').elements;
  ($('#dialogForm').oninput = () =>
    ($('#go').innerHTML =
      ext(dir(p, f.other.value || f.from.value, f.mode.value), 'Google 길찾기', 'navigation', 'btn primary') +
      ext('https://map.naver.com/p/search/' + enc(p.address || p.name || p.text), '네이버 장소 검색')))();
}
function toolsDialog() {
  const t = trip(),
    hotel = t.bookings.find((x) => x.kind === '숙소');
  const common = [
    ['Visit Japan Web', 'https://www.vjw.digital.go.jp/'],
    ['Agoda', 'https://www.agoda.com/'],
    ['Booking.com', 'https://www.booking.com/'],
    ['Google 지도', 'https://maps.google.com/'],
    ['네이버 지도', 'https://map.naver.com/'],
  ];
  modal(
    '여행 도구',
    `<div class="toolgrid">${btn('translate', 'languages', '번역 · 메뉴판') + btn('locker', 'luggage', '짐 보관소') + btn('airport', 'plane', '공항 출발 계산') + btn('pass', 'ticket', '교통패스 비교') + btn('qr', 'qr-code', 'QR 이미지 열기') + btn('offline', 'wifi-off', '오프라인 준비')}</div>
 <div class="bar">${K('link', '바로가기')}<div class="grow"></div>${btn('link', 'plus', '추가', 'tiny')}</div><div class="row wraprow">${hotel ? ext(dir(hotel), '숙소 길찾기', 'bed-double') : ''}${list(common, ([l, s]) => ext(s, l))}</div>${list(t.links, (p) => `<div class="entry">${ext(p.url, p.name)}<small>${h(p.memo)}</small>${btn('link:' + p.id, 'pencil', '', 'ghost', '링크 수정')}</div>`)}`,
  );
}
function tool(key) {
  if (key === 'qr') {
    modal(
      'QR 이미지 열기',
      '<input id="qfile" type="file" accept="image/*"><img id="qr" alt="" hidden><div id="qrText"></div>' +
        help(
          '캡처를 선택하거나 붙여넣으세요. 이미지는 이 창에서만 사용합니다. QR 인식은 지원 브라우저에서 동작하며 eSIM 설치는 기기 설정에서 진행하세요.',
        ),
    );
    let tmp;
    const open = async (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      if (tmp) URL.revokeObjectURL(tmp);
      let img = $('#qr'),
        out = $('#qrText');
      img.hidden = false;
      img.src = tmp = URL.createObjectURL(file);
      out.textContent = '';
      try {
        await img.decode();
        let [r] = await new BarcodeDetector({ formats: ['qr_code'] }).detect(img);
        if (r)
          out.innerHTML =
            field('QR 내용', 'qrCode', r.rawValue, 'area', 'readonly') + btn('copyQR', 'copy', '내용 복사');
        else out.textContent = 'QR을 찾지 못했어요.';
      } catch {
        out.textContent = '이 환경에서는 이미지만 표시합니다.';
      }
    };
    const paste = (e) => open(e.clipboardData.files[0]);
    document.addEventListener('paste', paste);
    $('#qfile').onchange = (e) => open(e.target.files[0]);
    cleanup = () => {
      document.removeEventListener('paste', paste);
      if (tmp) URL.revokeObjectURL(tmp);
    };
    return;
  }
  const t = trip(),
    data = {
      translate: [
        '번역 · 메뉴판',
        pair(
          select('번역할 언어', 'lang', [
            ['ko', '한국어'],
            ['ja', '일본어'],
            ['en', '영어'],
            ['zh-CN', '중국어'],
            ['es', '스페인어'],
          ]),
          select('사진 종류', 'kind', ['메뉴판', '영수증', '교통 안내문', '관광 안내문']),
        ) + field('번역할 글 또는 사진에 관한 설명', 'text', '', 'area'),
      ],
      locker: [
        '짐 보관소 찾기',
        field('기준 위치', 'where', '', 'text', 'placeholder="비워 두면 지도에서 내 주변 검색"') +
          select(
            '검색어',
            'word',
            ['コインロッカー', '짐 보관소', 'luggage storage'],
            t.country === '일본' ? 'コインロッカー' : '짐 보관소',
          ) +
          btn('locate', 'navigation', '현재 위치 사용'),
      ],
      airport: [
        '공항 출발 시각 역산',
        field('항공기 출발 일시', 'flight', t.bookings.find((x) => x.kind === '항공')?.when, 'datetime-local') +
          pair(
            field('공항 이동 (분)', 'ride', 60, 'number', 'min="0"'),
            field('수속 여유 (분)', 'buffer', 150, 'number', 'min="0"'),
          ),
      ],
      pass: [
        '교통패스 비교',
        field('패스 가격', 'price', '', 'number', 'min="0"') +
          field('구간별 요금 (같은 통화, 공백으로 구분)', 'fares', '', 'text', 'placeholder="260 420 310"'),
      ],
    };
  modal(data[key][0], data[key][1] + '<div id="result"></div>');
  const f = $('#dialogForm'),
    result = $('#result');
  (f.oninput = () => {
    let v = Object.fromEntries(new FormData(f));
    if (key === 'translate') {
      let lang = f.elements.lang.selectedOptions[0].text,
        prompt = `여행 중 촬영한 ${v.kind} 사진입니다. 보이는 원문과 ${lang} 번역을 위치 순서대로 짝지어 주세요. ${v.kind === '메뉴판' ? '음식의 재료·조리법, 양과 가격, 옵션을 구분하고 주문할 때 쓸 현지어 표현도 알려 주세요.' : '단위, 시간, 금액, 유의점을 구분해 주세요.'} 흐리거나 알 수 없는 정보는 추측하지 말고 따로 표시하세요. ${v.text}`;
      result.innerHTML =
        ext(
          'https://translate.google.com/?sl=auto&tl=' + v.lang + '&text=' + enc(v.text) + '&op=translate',
          'Google 번역 열기',
          'languages',
          'btn primary',
        ) +
        field('사진 번역 요청문', 'prompt', prompt, 'area', 'readonly') +
        btn('copyPrompt', 'copy', '요청문 복사') +
        ' ' +
        ext('https://chatgpt.com/', 'ChatGPT 열기') +
        help('요청문을 붙여넣고 사진은 채팅에 직접 첨부하세요.');
    } else if (key === 'locker')
      result.innerHTML =
        ext(
          'https://www.google.com/maps/search/?api=1&query=' + enc(v.word + ' ' + v.where),
          'Google 지도 검색',
          'map',
        ) +
        ' ' +
        ext('https://map.naver.com/p/search/' + enc(v.where + ' ' + v.word), '네이버 검색') +
        help('검색 시 입력한 위치가 해당 지도에 전달됩니다. 운영 시간과 사용 가능 여부는 현장에서 확인하세요.');
    else if (key === 'airport') {
      let d = Date.parse(v.flight + 'Z') - (+v.ride + +v.buffer) * 60000;
      result.textContent =
        Number.isFinite(d) && +v.ride >= 0 && +v.buffer >= 0
          ? '숙소에서 ' + new Date(d).toISOString().slice(0, 16).replace('T', ' ') + ' 출발 (현지 기준)'
          : '출발 일시와 소요 시간을 입력하세요.';
    } else {
      let n = v.fares.trim().split(/\s+/).map(Number),
        diff = n.reduce((a, b) => a + b, 0) - Number(v.price);
      result.textContent =
        v.price && v.fares && Number.isFinite(diff) && n.every((a) => a >= 0) && v.price >= 0
          ? diff === 0
            ? '동일한 가격'
            : (diff > 0 ? '패스가 ' : '개별 결제가 ') + Math.abs(diff).toLocaleString() + ' 저렴합니다.'
          : '패스가 적용되는 구간만 입력하세요.';
    }
  })();
}
async function offline() {
  let ok = false;
  try {
    let cache = await caches.open('mt:' + new URL('./', location.href).href + ':' + VERSION);
    ok =
      (
        await Promise.all(
          [
            'index.html',
            'app.js?v=' + VERSION,
            'style.css?v=' + VERSION,
            'places.webp',
            'sheet.js?v=' + VERSION,
            'leaflet.js?v=' + VERSION,
            'leaflet.css?v=' + VERSION,
          ].map((k) => cache.match(k)),
        )
      ).every(Boolean) && !!(await navigator.serviceWorker.getRegistration())?.active;
  } catch {}
  modal(
    '출국 전 오프라인 준비',
    K(ok ? 'check-circle-2' : 'circle-alert', ok ? '앱 파일 저장 확인' : '앱 파일 저장을 확인하지 못했어요.') +
      help(
        ok
          ? '비행기 모드에서 같은 주소를 다시 열어 확인하세요. 지도 배경과 외부 링크는 인터넷이 필요합니다.'
          : 'GitHub Pages에서 온라인으로 연 뒤 잠시 후 다시 확인하세요. 파일을 직접 연 상태에서는 오프라인 캐시를 만들지 않습니다.',
      ) +
      help(
        failed || locked
          ? '저장이 중지된 상태입니다. 파일로 현재 작업을 보관하세요.'
          : '현재 여행은 이 브라우저에 저장됩니다. 브라우저 데이터 삭제에 대비해 백업하세요.',
      ) +
      btn('export', 'download', '현재 여행 백업', 'primary') +
      btn('print', 'printer', '일정 인쇄 · PDF'),
  );
}

function download(blob, name) {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name.replace(/[\\/:*?"<>|]/g, '_');
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}
function backup(all) {
  download(
    new Blob([JSON.stringify({ schema: 1, last: active, trips: all ? db.trips : [trip()] }, null, 2)], {
      type: 'application/json',
    }),
    'MyTravel_' + (all ? 'All' : trip().name) + '_' + today() + '.json',
  );
}
function files() {
  modal(
    '파일',
    `<div class="row">${btn('newTrip', 'folder-plus', '새 여행') + btn('trips', 'folders', '내 여행 열기')}</div><hr>` +
      K('folders', '여행 데이터') +
      help(
        '다른 PC에서는 JSON을 가져오세요. 이 파일에는 메모와 원본 시트도 포함됩니다. 공개 저장소에 올리지 마세요.',
      ) +
      `<div class="toolgrid">${btn('export', 'file-json-2', '이 여행 저장') + btn('exportAll', 'download', '전체 백업') + btn('import', 'file-up', '파일 가져오기', 'primary') + btn('print', 'printer', '일정 인쇄 · PDF')}</div><hr>` +
      K('file-spreadsheet', '공동 작성용 일정표') +
      help(
        '일정 텍스트만 Excel로 내보냅니다. Google Sheets에서 함께 편집한 뒤 .xlsx로 받아 이 여행에서 가져오세요. 행과 열 순서는 유지하세요.',
      ) +
      btn('xlsx', 'file-spreadsheet', '일정표 내보내기 (.xlsx)') +
      help('MyTravel V' + VERSION + ' · 이 브라우저에만 저장됩니다.'),
  );
}
function validate(obj) {
  const ensure = (ok) => {
    if (!ok) throw Error('지원하지 않는 형식이거나 손상된 여행 파일입니다.');
  };
  const id = (x) => typeof x === 'string' && /^[a-z0-9_-]{1,90}$/i.test(x),
    num = (x, a, b) => Number.isInteger(x) && x >= a && x <= b,
    safeText = (x) => typeof x === 'string';
  ensure(obj?.schema === 1 && Array.isArray(obj.trips) && obj.trips.length > 0);
  const ids = new Set();
  for (let t of obj.trips) {
    ensure(
      t &&
        id(t.id) &&
        !ids.has(t.id) &&
        safeText(t.name) &&
        num(t.days, 1, 90) &&
        num(t.first, 0, 23) &&
        num(t.last, t.first, 24) &&
        Number.isFinite(t.people) &&
        t.people > 0 &&
        safeText(t.start) &&
        (!t.start || (/^\d{4}-\d\d-\d\d$/.test(t.start) && dateAt(t, 0) === t.start)),
    );
    ids.add(t.id);
    for (let [k, v] of Object.entries(t))
      ensure(
        !['__proto__', 'prototype', 'constructor'].includes(k) &&
          (Array.isArray(v) || v == null || typeof v !== 'object'),
      );
    for (let key of ['events', 'places', 'costs', 'ledger', 'bookings', 'checks', 'links', 'sheets']) {
      const set = new Set();
      ensure(Array.isArray(t[key]));
      for (let r of t[key]) {
        ensure(r && id(r.id) && !set.has(r.id) && safeText(key === 'events' ? r.text : r.name));
        set.add(r.id);
        for (let [k, v] of Object.entries(r))
          ensure(
            !['__proto__', 'prototype', 'constructor'].includes(k) &&
              (v == null ||
                typeof v !== 'object' ||
                (k === 'rows' && key === 'sheets') ||
                (k === 'alts' && Array.isArray(v) && v.every(id))),
          );
        for (let k of ['place', 'booking', 'cost']) if (r[k]) ensure(id(r[k]));
        if (key === 'bookings') ensure(!r.when || safeText(r.when));
        if (key === 'costs') ensure(Number.isFinite(r.amount) && Number.isFinite(r.paid));
        if (key === 'ledger')
          ensure(
            Number.isFinite(r.amount) &&
              Number.isFinite(r.rate) &&
              num(r.day, 0, t.days - 1) &&
              ['지출', '환불', '교통카드 충전', '현금 입금'].includes(r.kind),
          );
        if (key === 'sheets' && r.rows)
          ensure(
            Array.isArray(r.rows) &&
              r.rows.length &&
              r.rows.every((x) => Array.isArray(x) && x.length === r.rows[0].length && x.every(safeText)),
          );
      }
    }
    let used = new Set();
    for (let e of t.events) {
      ensure(num(e.day, 0, t.days - 1) && num(e.slot, t.first, t.last) && num(e.span, 1, t.last + 1 - e.slot));
      for (let i = e.slot; i < e.slot + e.span; i++) {
        let k = i * 100 + e.day;
        ensure(!used.has(k));
        used.add(k);
      }
    }
    ensure(Array.isArray(t.notes) && t.notes.every((x) => x == null || safeText(x)));
    if (t.labels) ensure(Array.isArray(t.labels) && t.labels.every(safeText));
    if (t.sources)
      ensure(
        Array.isArray(t.sources) &&
          t.sources.every(
            (s) =>
              safeText(s.name) &&
              Array.isArray(s.cells) &&
              s.cells.every(
                (x) =>
                  Array.isArray(x) &&
                  num(x[0], 1, 200000) &&
                  num(x[1], 1, 200) &&
                  x.slice(2).every((z) => z == null || typeof z !== 'object'),
              ),
          ),
      );
  }
  return obj;
}
function importJson(obj) {
  let { trips, last } = validate(obj),
    dup = trips.filter((t) => db.trips.some((p) => p.id === t.id));
  modal(
    '여행 가져오기',
    K('files', trips.length + '개 여행 중 ' + dup.length + '개 중복') +
      help('같은 여행 ID가 있는 항목에만 아래 설정이 적용됩니다. 기존의 다른 여행은 그대로 유지합니다.') +
      (dup.length
        ? select('중복 처리', 'policy', [
            ['skip', '기존 여행 유지'],
            ['copy', '별도 복사본 만들기'],
            ['replace', '파일 내용으로 교체'],
          ])
        : '') +
      `<div class="tripList">${list(trips, (t) => `<div class="entry">${h(t.name)}<small>${dup.includes(t) ? '중복' : '신규'} · 일정 ${t.events.length}개</small></div>`)}</div>`,
    ({ policy }) => {
      if (policy === 'replace' && !confirm('같은 ID의 여행 ' + dup.length + '개가 교체됩니다. 계속할까요?'))
        return false;
      let added = [];
      for (let t of trips) {
        if (dup.includes(t)) {
          if (policy === 'skip') continue;
          if (policy === 'copy') {
            t.id = uid();
            t.name += ' 복사';
          }
          if (policy === 'replace') {
            db.trips[db.trips.findIndex((p) => p.id === t.id)] = t;
            added.push(t);
            continue;
          }
        }
        db.trips.push(t);
        added.push(t);
      }
      if (added.length) choose((added.find((x) => x.id === last) || added[0]).id);
      toast(added.length + '개 여행을 반영했어요.');
    },
    '가져오기',
  );
}
function previewGrid(matrix, d, r, excel = false) {
  let t = trip(),
    changes = [],
    blocked = 0;
  matrix.forEach((row, y) =>
    row.forEach((text, x) => {
      let a = d + x,
        b = r + y,
        e = eventAt(a, b);
      if (!text.trim() || text === e?.text) return;
      if (a >= t.days || b > t.last || (e && e.slot !== b)) {
        blocked++;
        return;
      }
      changes.push({ e, d: a, r: b, text });
    }),
  );
  if (!changes.length)
    return toast(blocked ? '시간표 범위 밖이거나 병합된 칸이에요.' : '새로 반영할 일정이 없어요.');
  modal(
    '일정 변경 확인',
    help(
      '빈칸은 기존 값을 지우지 않습니다. 이미 있는 일정은 확인 후 선택하세요. 병합 또는 범위 밖 ' +
        blocked +
        '개 제외.',
    ) +
      `<div class="tripList">${list(changes, ({ e, d, r, text }, i) => `<label class="entry"><input type="checkbox" name="apply" value="${i}" ${e ? '' : 'checked'}><span>${d + 1}일차 ${hour(r)} · ${e ? '수정' : '추가'}<small>${e ? h(e.text) + ' → ' : ''}${h(text)}</small></span></label>`)}</div>`,
    (v, fd) => {
      const ids = fd.getAll('apply');
      if (!ids.length) return notice('반영할 항목을 선택하세요.');
      mutate((t) =>
        ids.forEach((i) => {
          let { e, d, r, text } = changes[i];
          if (e) e.text = text;
          else t.events.push({ id: uid(), day: d, slot: r, text, span: 1, cat: infer(text) });
        }),
      );
      toast(ids.length + '개 일정을 반영했어요.');
    },
    '선택 적용',
  );
}
$('#importFile').onchange = async (e) => {
  let f = e.target.files[0];
  if (!f) return;
  e.target.value = '';
  if (f.size > 12000000) return toast('12MB 이하의 여행 파일을 선택하세요.');
  try {
    if (/\.xlsx$/i.test(f.name)) {
      let t = trip();
      await lazy('sheet');
      let m = await mtSheet.read(await f.arrayBuffer(), t);
      if (t === trip()) previewGrid(m, 0, t.first, true);
    } else importJson(JSON.parse((await f.text()).replace(/^\uFEFF/, '')));
  } catch (err) {
    modal('가져올 수 없어요', help(err.message || '파일 형식을 확인하세요.'));
  }
};
function helpDialog() {
  modal(
    'MyTravel 사용 안내',
    K('calendar-days', '시간표 작성') +
      help(
        '빈칸은 클릭해서 바로 입력하세요. Enter로 저장하고 Esc로 취소합니다. 채워진 칸을 누르면 상세 정보가 열립니다. PC에서는 칸에 포커스를 두고 F2로 바로 수정하거나 끌어서 옮길 수 있어요. Ctrl을 누르고 끌면 복사합니다.',
      ) +
      help(
        '여러 칸을 복사해 시간표에 붙여넣으면 변경할 값을 고를 수 있어요. 일정 상세에서 여러 시간 칸을 합치거나 후보로 표시할 수 있습니다. 날짜를 누르면 하루만 확대합니다.',
      ) +
      K('folder-open', '여행 전환과 백업') +
      help(
        '상단 여행 제목을 눌러 여행을 만들고 전환하세요. 이 버전은 기기 간 자동 동기화가 없습니다. 파일 → 전체 백업으로 보관한 뒤 다른 PC에서 가져오세요.',
      ) +
      help(
        '여행별 작업은 Ctrl+Z, Ctrl+Shift+Z로 되돌리거나 다시 실행하세요. 여행 전환이나 새로고침 시 실행 이력이 사라집니다.',
      ) +
      help('지도는 열 때만 외부 배경을 불러옵니다. 예시의 시간·위치·요금은 동작 확인용입니다.') +
      help('V' + VERSION + ' · SunCalc, Leaflet, Lucide Icons, © OpenStreetMap contributors'),
  );
}
function quick(td) {
  if ($('.quicktext', td)) return;
  let d = +td.dataset.d,
    r = +td.dataset.r,
    e = eventAt(d, r),
    old = e?.text || '',
    prev = td.innerHTML;
  td.innerHTML = `<input class="quicktext" aria-label="일정 바로 입력" placeholder="일정 입력" value="${h(old)}">`;
  let el = $('input', td);
  el.focus();
  el.select();
  el.onblur = () => {
    let text = el.value.trim();
    td.innerHTML = prev;
    if (!text || text === old) return;
    mutate((t) => {
      if (e) e.text = text;
      else t.events.push({ id: uid(), day: d, slot: r, span: 1, cat: infer(text), text });
    }, false);
    let html = document.createElement('div');
    html.innerHTML = grid(trip());
    td.innerHTML = $(`td[data-r="${r}"][data-d="${d}"]`, html).innerHTML;
    if (mapOpen) {
      let a = $('.stops');
      a.parentElement.outerHTML = mapPanel(trip());
      mapRef?.remove();
      mapRef = null;
      loadMap(trip());
    }
  };
  el.onkeydown = (ev) => {
    if (ev.isComposing) return;
    if (ev.key === 'Escape') {
      el.value = '';
      el.blur();
      td.focus();
    }
    if (ev.key === 'Enter' || ev.key === 'Tab') {
      ev.preventDefault();
      el.blur();
      let n = ev.shiftKey ? -1 : 1;
      if (ev.key === 'Tab') tdAt(d + n, r)?.focus();
      else (tdAt(d, r + n * (e?.span || 1)) || td).focus();
    }
  };
}
const tdAt = (d, r) => $(`td[data-d="${d}"][data-r="${eventAt(d, r)?.slot ?? r}"]`);
function drop(e, td) {
  e.preventDefault();
  let from = find('events', drag);
  if (!from) return;
  let d = +td.dataset.d,
    r = +td.dataset.r,
    copy = e.ctrlKey || e.metaKey;
  if (
    r + from.span > trip().last + 1 ||
    range(r, r + from.span - 1).some((n) => {
      let b = eventAt(d, n);
      return b && (b !== from || copy);
    })
  )
    return toast('빈 시간대로 옮겨 주세요.');
  mutate((t) => {
    if (copy) {
      from = { ...clone(from), id: uid() };
      t.events.push(from);
    }
    from.day = d;
    from.slot = r;
  });
}
document.addEventListener('dragstart', (e) => {
  let td = e.target.closest('td[data-d]');
  if (td) {
    drag = eventAt(+td.dataset.d, +td.dataset.r)?.id;
    e.dataTransfer.setData('text/plain', e.target.textContent);
  }
});
document.addEventListener('dragend', () => (drag = ''));
document.addEventListener('dragover', (e) => {
  if (drag && e.target.closest('td[data-d]')) e.preventDefault();
});
document.addEventListener('drop', (e) => {
  let td = e.target.closest('td[data-d]');
  if (td && drag) drop(e, td);
});
document.addEventListener('paste', (e) => {
  let td = e.target.closest('td[data-d],textarea[data-rc]');
  if (!td) return;
  let value = e.clipboardData.getData('text/plain').replace(/\r/g, '').replace(/\n$/, '');
  if (!/[\t\n]/.test(value) && !td.matches('td[data-d]')) return;
  if (!/[\t\n]/.test(value) && e.target.matches('.quicktext')) return;
  e.preventDefault();
  e.target.blur();
  let rows = value.split('\n').map((x) => x.split('\t'));
  if (td.dataset.rc) {
    let [r, c] = td.dataset.rc.split(',').map(Number),
      width = c + Math.max(...rows.map((x) => x.length));
    if (width > 100 || rows.length > 1000) return toast('표가 너무 큽니다.');
    if (!confirm('선택한 칸부터 붙여넣습니다. 겹치는 값이 변경됩니다.')) return;
    mutate((t) => {
      let a = t.sheets[sheetSel].rows;
      while (a.length < r + rows.length) a.push(a[0].map(() => ''));
      for (let row of a) while (row.length < width) row.push('');
      rows.forEach((row, i) => row.forEach((val, j) => (a[r + i][c + j] = val)));
    });
  } else previewGrid(rows, +td.dataset.d, +td.dataset.r);
});
document.addEventListener('keydown', (e) => {
  if ($('dialog') || e.isComposing || e.target.matches('input,select,textarea')) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    undo(!e.shiftKey);
    return;
  }
  let td = e.target.closest('td[data-d]');
  if (!td) return;
  let d = +td.dataset.d,
    r = +td.dataset.r,
    s = eventAt(d, r);
  if (['F2', 'Enter'].includes(e.key)) {
    e.preventDefault();
    quick(td);
  }
  if (e.key.startsWith('Arrow')) {
    e.preventDefault();
    tdAt(
      d + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0),
      r + (e.key === 'ArrowDown' ? s?.span || 1 : e.key === 'ArrowUp' ? -1 : 0),
    )?.focus();
  }
});

function viewSettings() {
  let t = trip(),
    pick = t.events.find((e) => geo(find('places', e.place)) || geo(e)),
    point = pick ? geo(find('places', pick.place)) || geo(pick) : null;
  const solar = `<details ${t.sun ? 'open' : ''}><summary>일출 · 일몰 표시</summary>${
    select(
      '날짜 아래 표시',
      'sun',
      [
        ['', '숨김'],
        ['y', '표시'],
      ],
      t.sun ? 'y' : '',
    ) +
    pair(
      field('기준 위도', 'sunLat', t.sunLat || point?.[0], 'number', 'min="-90" max="90" step="any"'),
      field('기준 경도', 'sunLon', t.sunLon || point?.[1], 'number', 'min="-180" max="180" step="any"'),
    ) +
    field(
      '여행지 시간대',
      'zone',
      t.zone || (t.country === '일본' ? 'Asia/Tokyo' : t.country === '한국' ? 'Asia/Seoul' : ''),
      'text',
      'placeholder="Europe/Paris"',
    ) +
    help('여행 시작일, 기준 좌표, 시간대를 확인하세요. 표시 시각은 지형과 기상 조건을 반영하지 않은 근삿값입니다.')
  }</details>`;
  modal(
    '시간표 설정',
    pair(
      select(
        '시작',
        'first',
        range(0, 23).map((n) => [n, hour(n)]),
        t.first,
      ),
      select(
        '마지막 칸',
        'last',
        range(1, 24).map((n) => [n, hour(n)]),
        t.last,
      ),
    ) +
      select(
        '행 높이',
        'compact',
        [
          ['', '기본'],
          ['y', '좁게'],
        ],
        t.compact ? 'y' : '',
      ) +
      select('표시할 날짜', 'day', [[-1, '모든 날짜'], ...dayOptions()], dayFilter) +
      solar,
    (v) => {
      if (+v.first > +v.last || t.events.some((e) => e.slot < +v.first || e.slot + e.span - 1 > +v.last))
        return notice('기존 일정을 모두 포함하는 시간대를 지정하세요.');
      if (v.sun) {
        if (!t.start || !v.zone || !v.sunLat || !v.sunLon) return notice('시작일과 기준 좌표, 시간대가 필요해요.');
        try {
          new Intl.DateTimeFormat('en-US', { timeZone: v.zone });
        } catch {
          return notice('유효한 시간대를 입력하세요. 예) Asia/Seoul');
        }
      }
      dayFilter = +v.day;
      mutate((t) =>
        Object.assign(t, {
          first: +v.first,
          last: +v.last,
          compact: !!v.compact,
          sun: !!v.sun,
          zone: v.zone,
          sunLat: v.sunLat,
          sunLon: v.sunLon,
        }),
      );
    },
  );
}
function delItem(k, id) {
  if (!confirm('선택한 항목을 삭제할까요? 연결된 정보는 해제됩니다.')) return;
  closeDialog();
  mutate((t) => {
    t[k] = t[k].filter((x) => x.id !== id);
    if (k === 'places')
      for (let e of t.events) {
        if (e.place === id) e.place = '';
        if (e.alts) e.alts = e.alts.filter((a) => a !== id);
      }
    if (k === 'bookings') for (let e of t.events) if (e.booking === id) e.booking = '';
    if (k === 'costs') for (let b of t.bookings) if (b.cost === id) b.cost = '';
    if (k === 'sheets') sheetSel = -1;
  });
}
document.addEventListener('click', async (ev) => {
  const a = ev.target.closest('[data-act]'),
    td = ev.target.closest('td[data-d]'),
    t = trip();
  if (td && !ev.target.matches('input')) {
    let d = +td.dataset.d,
      r = +td.dataset.r,
      e = eventAt(d, r);
    if (e) {
      if (mapOpen) {
        let i = stops(t).findIndex((x) => x.id === e.id);
        if (i >= 0 && !td.classList.contains('activePin')) return highlight(i);
      }
      newEvent(d, r, e.id);
    } else quick(td);
    return;
  }
  if (!a) return;
  const [k, id, b] = a.dataset.act.split(':');
  switch (k) {
    case 'close':
      if (!dirty || confirm('작성 중인 내용을 저장하지 않고 닫을까요?')) closeDialog();
      break;
    case 'tab':
      tab = id;
      mapOpen = false;
      render();
      $('nav .on').scrollIntoView({ block: 'nearest', inline: 'nearest' });
      window.scrollTo(0, 0);
      break;
    case 'undo':
      undo();
      break;
    case 'redo':
      undo(false);
      break;
    case 'day':
      dayFilter = dayFilter === +id ? -1 : +id;
      render();
      break;
    case 'all':
      dayFilter = -1;
      render();
      break;
    case 'memo': {
      let g = $('.scrollgrid'),
        last = $('.memo');
      if (g.scrollTop > 0 && g.scrollHeight - g.clientHeight - g.scrollTop < 5) g.scrollTop = 0;
      else last.scrollIntoView({ block: 'nearest' });
      break;
    }
    case 'view':
      viewSettings();
      break;
    case 'newEvent':
      newEvent();
      break;
    case 'event':
      newEvent(0, 0, id);
      break;
    case 'planPlace':
      newEvent(undefined, null, '', id);
      break;
    case 'alt': {
      let f = $('#dialogForm').elements,
        p = find('places', id),
        prev = f.place.value;
      f.place.value = id;
      f.text.value = p.name;
      f.cat.value = p.cat;
      f.place.onchange();
      $$('input[name="alt"]').forEach((x) => {
        if (x.value === id) x.checked = false;
        if (x.value === prev) x.checked = true;
      });
      break;
    }
    case 'place':
    case 'booking':
    case 'ledger':
    case 'cost':
    case 'sheet':
    case 'link':
    case 'check':
      editItem(k === 'ledger' ? k : k + 's', id);
      break;
    case 'newLedger':
      editItem('ledger', '', +id);
      break;
    case 'delete':
      delItem(id, b);
      break;
    case 'trips':
      tripsDialog();
      break;
    case 'choose':
      choose(id);
      break;
    case 'newTrip':
    case 'editTrip':
    case 'copy':
    case 'template':
      editTrip(id, k);
      break;
    case 'removeTrip':
      if (confirm('이 여행과 모든 연결 정보를 삭제할까요? 삭제하면 되돌릴 수 없습니다.')) {
        db.trips = db.trips.filter((p) => p.id !== id);
        if (!db.trips.length) db.trips.push(blank());
        choose(trip().id);
      }
      break;
    case 'showSheet':
      sheetSel = +id;
      render();
      break;
    case 'row':
    case 'col':
      mutate((t) => {
        const rows = t.sheets[sheetSel].rows;
        if (k === 'row') rows.push(rows[0].map(() => ''));
        else rows.forEach((r) => r.push(''));
      });
      break;
    case 'reference': {
      let cell = t.sources[-sheetSel - 2].cells.find((x) => x[0] === +id && x[1] === +b);
      modal(
        '원본 셀',
        field('저장된 원문', 'original', cell[2], 'area', 'readonly') +
          (cell[3] != null ? help(String(cell[3])) : '') +
          ext(cell[4], '원본 링크'),
      );
      break;
    }
    case 'map':
      tab = 'plan';
      mapOpen = !mapOpen;
      render();
      if (mapOpen && innerWidth <= 920) $('.route').scrollIntoView({ block: 'start' });
      break;
    case 'dir':
      directions(id);
      break;
    case 'focus':
      highlight(+id);
      break;
    case 'tools':
      toolsDialog();
      break;
    case 'translate':
    case 'pass':
    case 'airport':
    case 'locker':
    case 'qr':
      tool(k);
      break;
    case 'locate': {
      let f = $('#dialogForm'),
        err = () => notice('위치를 확인할 수 없어요. 역이나 숙소 이름을 입력하세요.');
      if (!navigator.geolocation) return err();
      navigator.geolocation.getCurrentPosition(
        (x) => {
          if (f.isConnected) {
            f.elements.where.value = x.coords.latitude + ',' + x.coords.longitude;
            f.oninput();
          }
        },
        () => {
          if (f.isConnected) err();
        },
        { timeout: 8000 },
      );
      break;
    }
    case 'copyPrompt':
    case 'copyQR': {
      let el = $('#dialogForm').elements[k === 'copyPrompt' ? 'prompt' : 'qrCode'];
      el.select();
      try {
        await navigator.clipboard.writeText(el.value);
        a.textContent = '복사 완료';
      } catch {
        a.textContent = '선택한 내용을 복사하세요';
      }
      break;
    }
    case 'files':
      files();
      break;
    case 'offline':
      offline();
      break;
    case 'review':
      modal(
        '원본 변환 안내',
        help(t.review) +
          help('초기값은 2인 기준이며 엔화 환산은 임시로 1엔당 9원입니다. 여행 설정에서 확인해 주세요.') +
          btn('editTrip', 'pencil', '여행 설정'),
      );
      break;
    case 'help':
      helpDialog();
      break;
    case 'print':
      closeDialog();
      tab = 'plan';
      mapOpen = false;
      dayFilter = -1;
      render();
      window.print();
      break;
    case 'export':
    case 'exportAll':
      backup(k === 'exportAll');
      break;
    case 'import':
      closeDialog();
      $('#importFile').click();
      break;
    case 'xlsx':
      try {
        await lazy('sheet');
        download(mtSheet.write(t), t.name + '_일정.xlsx');
        closeDialog();
      } catch {
        notice('일정표 생성에 실패했습니다.');
      }
      break;
    case 'reload':
      if (confirm('열려 있는 입력 내용은 사라집니다. 저장된 최신본으로 열까요?')) {
        locked = failed = false;
        location.reload();
      }
      break;
    case 'take':
      if (confirm('다른 탭이 수정한 최신본으로 이 탭을 새로 열까요?')) location.reload();
      break;
    case 'switch':
      channel?.postMessage({ kind: 'focus', to: id });
      closeDialog();
      toast('기존 탭 이동을 요청했어요. 이동하지 않으면 이 탭을 사용하세요.');
      break;
  }
});
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkForm') return;
  e.preventDefault();
  let name = e.target.elements.name.value.trim();
  if (!name) return;
  mutate((t) => t.checks.push({ id: uid(), name, done: false }));
  $('#checkForm input').focus();
});
document.addEventListener('input', (e) => {
  let el = e.target;
  if (onSave && el.closest('dialog')) dirty = true;
  if (el.matches('.quicktext,[data-note],[data-cost],[data-body],[data-rc]')) el.dataset.dirty = 'yes';
  if (el.id === 'search' || el.id === 'catFilter') {
    query = $('#search').value;
    catFilter = $('#catFilter').value;
    $('.placeList').innerHTML = placeList(trip());
  }
});
document.addEventListener('change', (e) => {
  const el = e.target,
    { note, body, rc, cost, key, check } = el.dataset;
  delete el.dataset.dirty;
  if (note !== undefined)
    mutate((t) => {
      t.notes[+note] = el.value;
    }, false);
  if (body) {
    mutate((t) => {
      if (body === 'text') t.sheets[sheetSel].text = el.value;
      else t[body] = el.value;
    }, false);
    if (body === 'album') $('#album').innerHTML = ext(el.value, '사진 앨범 열기', 'image');
  }
  if (rc) {
    let [i, j] = rc.split(',');
    mutate((t) => (t.sheets[sheetSel].rows[i][j] = el.value), false);
  }
  if (check) mutate(() => (find('checks', check).done = el.checked));
  if (cost) {
    let n = Number(el.value.replace(/[,\s원]/g, '')),
      p = find('costs', cost);
    if (!Number.isFinite(n) || n < 0) {
      toast('0 이상의 숫자를 입력하세요.');
      el.value = money(p[key]);
      return;
    }
    mutate(() => (p[key] = n), false);
    el.value = money(n);
    let x = document.createElement('div');
    x.innerHTML = budget(trip());
    $('.budget .inside').innerHTML = $('.inside', x).innerHTML;
  }
  if (el.id === 'routeDay') {
    dayFilter = +el.value;
    render();
  }
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' && ev.target.dataset.cost) ev.target.blur();
});
window.addEventListener('beforeunload', (e) => {
  if (locked || failed || dirty || pending || document.activeElement?.dataset?.dirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});
window.addEventListener('storage', (e) => {
  if (e.key === storeKey || e.key === null) {
    try {
      if ((read()?.rev || '') !== revision) conflict();
    } catch {
      conflict();
    }
  }
});
let channel;
function start() {
  try {
    let val = read();
    if (val) {
      db = validate(val);
      active = db.last;
      revision = db.rev || '';
    }
  } catch {
    broken = true;
    locked = true;
  }
  if (!db.trips.length) {
    db.trips = [demo()];
    active = trip().id;
    save();
  }
  active = trip().id;
  render();
  if (broken) conflict('이 브라우저의 저장본을 읽을 수 없어 원본을 보호하고 있어요. 예시만 열었습니다.');
  if ('BroadcastChannel' in window && location.protocol !== 'file:') {
    window.name = 'mt_' + tabId;
    channel = new BroadcastChannel(storeKey);
    let asked = false;
    channel.onmessage = ({ data: m }) => {
      if (m.kind === 'ping') channel.postMessage({ kind: 'here', to: m.id, id: tabId });
      else if (m.to === tabId && m.kind === 'here' && !asked && !$('dialog')) {
        asked = true;
        modal(
          '열려 있는 MyTravel이 있어요',
          help('두 탭에서 동시에 수정하면 이전 탭의 저장이 중지됩니다. 이동이 제한되면 현재 탭을 사용하세요.') +
            `<div class="row">${btn('close', '', '현재 탭 사용') + btn('switch:' + m.id, 'app-window', '기존 탭으로 이동', 'primary')}</div>`,
        );
      } else if (m.to === tabId && m.kind === 'focus') window.focus();
    };
    channel.postMessage({ kind: 'ping', id: tabId });
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('./sw.js?v=' + VERSION).catch(() => {});
} /*
 (c) 2011-2015, Vladimir Agafonkin
 SunCalc is a JavaScript library for calculating sun/moon position and light phases.
 https://github.com/mourner/suncalc
*/

/*
Copyright (c) 2014, Vladimir Agafonkin
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are
permitted provided that the following conditions are met:

   1. Redistributions of source code must retain the above copyright notice, this list of
      conditions and the following disclaimer.

   2. Redistributions in binary form must reproduce the above copyright notice, this list
      of conditions and the following disclaimer in the documentation and/or other materials
      provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE
COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

*/
(function () {
  'use strict';

  // shortcuts for easier to read formulas

  var PI = Math.PI,
    sin = Math.sin,
    cos = Math.cos,
    tan = Math.tan,
    asin = Math.asin,
    atan = Math.atan2,
    acos = Math.acos,
    rad = PI / 180;

  // sun calculations are based on http://aa.quae.nl/en/reken/zonpositie.html formulas

  // date/time constants and conversions

  var dayMs = 1000 * 60 * 60 * 24,
    J1970 = 2440588,
    J2000 = 2451545;

  function toJulian(date) {
    return date.valueOf() / dayMs - 0.5 + J1970;
  }
  function fromJulian(j) {
    return new Date((j + 0.5 - J1970) * dayMs);
  }
  function toDays(date) {
    return toJulian(date) - J2000;
  }

  // general calculations for position

  var e = rad * 23.4397; // obliquity of the Earth

  function rightAscension(l, b) {
    return atan(sin(l) * cos(e) - tan(b) * sin(e), cos(l));
  }
  function declination(l, b) {
    return asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l));
  }

  function azimuth(H, phi, dec) {
    return atan(sin(H), cos(H) * sin(phi) - tan(dec) * cos(phi));
  }
  function altitude(H, phi, dec) {
    return asin(sin(phi) * sin(dec) + cos(phi) * cos(dec) * cos(H));
  }

  function siderealTime(d, lw) {
    return rad * (280.16 + 360.9856235 * d) - lw;
  }

  function astroRefraction(h) {
    if (h < 0)
      // the following formula works for positive altitudes only.
      h = 0; // if h = -0.08901179 a div/0 would occur.

    // formula 16.4 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
    // 1.02 / tan(h + 10.26 / (h + 5.10)) h in degrees, result in arc minutes -> converted to rad:
    return 0.0002967 / Math.tan(h + 0.00312536 / (h + 0.08901179));
  }

  // general sun calculations

  function solarMeanAnomaly(d) {
    return rad * (357.5291 + 0.98560028 * d);
  }

  function eclipticLongitude(M) {
    var C = rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M)), // equation of center
      P = rad * 102.9372; // perihelion of the Earth

    return M + C + P + PI;
  }

  function sunCoords(d) {
    var M = solarMeanAnomaly(d),
      L = eclipticLongitude(M);

    return {
      dec: declination(L, 0),
      ra: rightAscension(L, 0),
    };
  }

  var SunCalc = {};

  // calculates sun position for a given date and latitude/longitude

  SunCalc.getPosition = function (date, lat, lng) {
    var lw = rad * -lng,
      phi = rad * lat,
      d = toDays(date),
      c = sunCoords(d),
      H = siderealTime(d, lw) - c.ra;

    return {
      azimuth: azimuth(H, phi, c.dec),
      altitude: altitude(H, phi, c.dec),
    };
  };

  // sun times configuration (angle, morning name, evening name)

  var times = (SunCalc.times = [
    [-0.833, 'sunrise', 'sunset'],
    [-0.3, 'sunriseEnd', 'sunsetStart'],
    [-6, 'dawn', 'dusk'],
    [-12, 'nauticalDawn', 'nauticalDusk'],
    [-18, 'nightEnd', 'night'],
    [6, 'goldenHourEnd', 'goldenHour'],
  ]);

  // adds a custom time to the times config

  SunCalc.addTime = function (angle, riseName, setName) {
    times.push([angle, riseName, setName]);
  };

  // calculations for sun times

  var J0 = 0.0009;

  function julianCycle(d, lw) {
    return Math.round(d - J0 - lw / (2 * PI));
  }

  function approxTransit(Ht, lw, n) {
    return J0 + (Ht + lw) / (2 * PI) + n;
  }
  function solarTransitJ(ds, M, L) {
    return J2000 + ds + 0.0053 * sin(M) - 0.0069 * sin(2 * L);
  }

  function hourAngle(h, phi, d) {
    return acos((sin(h) - sin(phi) * sin(d)) / (cos(phi) * cos(d)));
  }
  function observerAngle(height) {
    return (-2.076 * Math.sqrt(height)) / 60;
  }

  // returns set time for the given sun altitude
  function getSetJ(h, lw, phi, dec, n, M, L) {
    var w = hourAngle(h, phi, dec),
      a = approxTransit(w, lw, n);
    return solarTransitJ(a, M, L);
  }

  // calculates sun times for a given date, latitude/longitude, and, optionally,
  // the observer height (in meters) relative to the horizon

  SunCalc.getTimes = function (date, lat, lng, height) {
    height = height || 0;

    var lw = rad * -lng,
      phi = rad * lat,
      dh = observerAngle(height),
      d = toDays(date),
      n = julianCycle(d, lw),
      ds = approxTransit(0, lw, n),
      M = solarMeanAnomaly(ds),
      L = eclipticLongitude(M),
      dec = declination(L, 0),
      Jnoon = solarTransitJ(ds, M, L),
      i,
      len,
      time,
      h0,
      Jset,
      Jrise;

    var result = {
      solarNoon: fromJulian(Jnoon),
      nadir: fromJulian(Jnoon - 0.5),
    };

    for (i = 0, len = times.length; i < len; i += 1) {
      time = times[i];
      h0 = (time[0] + dh) * rad;

      Jset = getSetJ(h0, lw, phi, dec, n, M, L);
      Jrise = Jnoon - (Jset - Jnoon);

      result[time[1]] = fromJulian(Jrise);
      result[time[2]] = fromJulian(Jset);
    }

    return result;
  };

  // moon calculations, based on http://aa.quae.nl/en/reken/hemelpositie.html formulas

  function moonCoords(d) {
    // geocentric ecliptic coordinates of the moon

    var L = rad * (218.316 + 13.176396 * d), // ecliptic longitude
      M = rad * (134.963 + 13.064993 * d), // mean anomaly
      F = rad * (93.272 + 13.22935 * d), // mean distance
      l = L + rad * 6.289 * sin(M), // longitude
      b = rad * 5.128 * sin(F), // latitude
      dt = 385001 - 20905 * cos(M); // distance to the moon in km

    return {
      ra: rightAscension(l, b),
      dec: declination(l, b),
      dist: dt,
    };
  }

  SunCalc.getMoonPosition = function (date, lat, lng) {
    var lw = rad * -lng,
      phi = rad * lat,
      d = toDays(date),
      c = moonCoords(d),
      H = siderealTime(d, lw) - c.ra,
      h = altitude(H, phi, c.dec),
      // formula 14.1 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.
      pa = atan(sin(H), tan(phi) * cos(c.dec) - sin(c.dec) * cos(H));

    h = h + astroRefraction(h); // altitude correction for refraction

    return {
      azimuth: azimuth(H, phi, c.dec),
      altitude: h,
      distance: c.dist,
      parallacticAngle: pa,
    };
  };

  // calculations for illumination parameters of the moon,
  // based on http://idlastro.gsfc.nasa.gov/ftp/pro/astro/mphase.pro formulas and
  // Chapter 48 of "Astronomical Algorithms" 2nd edition by Jean Meeus (Willmann-Bell, Richmond) 1998.

  SunCalc.getMoonIllumination = function (date) {
    var d = toDays(date || new Date()),
      s = sunCoords(d),
      m = moonCoords(d),
      sdist = 149598000, // distance from Earth to Sun in km
      phi = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra)),
      inc = atan(sdist * sin(phi), m.dist - sdist * cos(phi)),
      angle = atan(
        cos(s.dec) * sin(s.ra - m.ra),
        sin(s.dec) * cos(m.dec) - cos(s.dec) * sin(m.dec) * cos(s.ra - m.ra),
      );

    return {
      fraction: (1 + cos(inc)) / 2,
      phase: 0.5 + (0.5 * inc * (angle < 0 ? -1 : 1)) / Math.PI,
      angle: angle,
    };
  };

  function hoursLater(date, h) {
    return new Date(date.valueOf() + (h * dayMs) / 24);
  }

  // calculations for moon rise/set times are based on http://www.stargazing.net/kepler/moonrise.html article

  SunCalc.getMoonTimes = function (date, lat, lng, inUTC) {
    var t = new Date(date);
    if (inUTC) t.setUTCHours(0, 0, 0, 0);
    else t.setHours(0, 0, 0, 0);

    var hc = 0.133 * rad,
      h0 = SunCalc.getMoonPosition(t, lat, lng).altitude - hc,
      h1,
      h2,
      rise,
      set,
      a,
      b,
      xe,
      ye,
      d,
      roots,
      x1,
      x2,
      dx;

    // go in 2-hour chunks, each time seeing if a 3-point quadratic curve crosses zero (which means rise or set)
    for (var i = 1; i <= 24; i += 2) {
      h1 = SunCalc.getMoonPosition(hoursLater(t, i), lat, lng).altitude - hc;
      h2 = SunCalc.getMoonPosition(hoursLater(t, i + 1), lat, lng).altitude - hc;

      a = (h0 + h2) / 2 - h1;
      b = (h2 - h0) / 2;
      xe = -b / (2 * a);
      ye = (a * xe + b) * xe + h1;
      d = b * b - 4 * a * h1;
      roots = 0;

      if (d >= 0) {
        dx = Math.sqrt(d) / (Math.abs(a) * 2);
        x1 = xe - dx;
        x2 = xe + dx;
        if (Math.abs(x1) <= 1) roots++;
        if (Math.abs(x2) <= 1) roots++;
        if (x1 < -1) x1 = x2;
      }

      if (roots === 1) {
        if (h0 < 0) rise = i + x1;
        else set = i + x1;
      } else if (roots === 2) {
        rise = i + (ye < 0 ? x2 : x1);
        set = i + (ye < 0 ? x1 : x2);
      }

      if (rise && set) break;

      h0 = h2;
    }

    var result = {};

    if (rise) result.rise = hoursLater(t, rise);
    if (set) result.set = hoursLater(t, set);

    if (!rise && !set) result[ye > 0 ? 'alwaysUp' : 'alwaysDown'] = true;

    return result;
  };

  // export as Node module / AMD module / browser variable
  if (typeof exports === 'object' && typeof module !== 'undefined') module.exports = SunCalc;
  else if (typeof define === 'function' && define.amd) define(SunCalc);
  else window.SunCalc = SunCalc;
})();

start();
