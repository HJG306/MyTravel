// MyTravel V1.0.0 — plain-text timetable exchange. No macros or formula execution.
window.mtSheet = (() => {
  const te = new TextEncoder(),
    td = new TextDecoder(),
    ns = 'http://schemas.openxmlformats.org/',
    ss = ns + 'spreadsheetml/2006/main',
    rel = ns + 'officeDocument/2006/relationships';
  const x = (s) =>
    String(s)
      .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  function col(n) {
    return (n > 26 ? col(Math.floor((n - 1) / 26)) : '') + String.fromCharCode(65 + ((n - 1) % 26));
  }
  const key = (t) => 'MyTravel-1-' + t.id + '-' + t.days + '-' + t.first + '-' + t.last + '-' + t.start;
  const header = (t) => [key(t), ...range(0, t.days - 1).map((i) => 'DAY ' + (i + 1) + ' ' + dayText(i, t))];
  function zip(entries) {
    let local = [],
      central = [],
      offset = 0,
      size = 0,
      n = 0;
    function bytes(...a) {
      let z = [];
      for (let v of a) {
        if (Array.isArray(v)) {
          v = v[0];
          z.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255);
        } else z.push(v & 255, (v >>> 8) & 255);
      }
      return new Uint8Array(z);
    }
    for (let [path, xml] of Object.entries(entries)) {
      let name = te.encode(path),
        data = te.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + xml),
        c = -1;
      for (let v of data) {
        c ^= v;
        for (let j = 0; j < 8; j++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
      }
      let props = [20, 0, 0, 0, 33, [~c], [data.length], [data.length], name.length, 0];
      let a = bytes([0x04034b50], ...props),
        b = bytes([0x02014b50], 20, ...props, 0, 0, 0, [0], [offset]);
      local.push(a, name, data);
      central.push(b, name);
      offset += a.length + name.length + data.length;
      size += b.length + name.length;
      n++;
    }
    return new Blob([...local, ...central, bytes([0x06054b50], 0, 0, n, n, [size], [offset], 0)], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
  }
  function write(t) {
    let rows = [
      header(t),
      ...range(t.first, t.last).map((r) => [
        hour(r),
        ...range(0, t.days - 1).map((d) => {
          let e = eventAt(d, r, t);
          return e?.slot === r ? e.text : '';
        }),
      ]),
    ];
    return zip({
      '[Content_Types].xml': `<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,
      '_rels/.rels': `<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': `<workbook xmlns="${ss}" xmlns:r="${rel}"><sheets><sheet name="일정표" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
      'xl/worksheets/sheet1.xml': `<worksheet xmlns="${ss}"><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="13" customWidth="1"/><col min="2" max="${t.days + 1}" width="32" customWidth="1"/></cols><sheetData>${list(rows, (row, j) => `<row r="${j + 1}" ht="25" customHeight="1">${list(row, (v, i) => `<c r="${col(i + 1)}${j + 1}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`)}</row>`)}</sheetData></worksheet>`,
    });
  }
  async function read(buf, t) {
    const a = new Uint8Array(buf),
      v = new DataView(buf),
      u = (i) => v.getUint16(i, true),
      l = (i) => v.getUint32(i, true),
      bad = () => {
        throw Error('MyTravel에서 내보낸 현재 여행의 일정표인지, 날짜·시간·열 순서가 같은지 확인해 주세요.');
      };
    let tail = a.length - 22;
    while (tail >= 0 && l(tail) !== 0x06054b50) tail--;
    if (tail < 0 || u(tail + 10) > 2048) bad();
    let offset = l(tail + 16),
      docs = {};
    for (let j = 0; j < u(tail + 10); j++) {
      if (l(offset) !== 0x02014b50) bad();
      let len = u(offset + 28),
        path = td.decode(a.slice(offset + 46, offset + 46 + len));
      if (['xl/sharedStrings.xml', 'xl/worksheets/sheet1.xml'].includes(path)) {
        let start = l(offset + 42),
          pos = start + 30 + u(start + 26) + u(start + 28),
          data = a.slice(pos, pos + l(offset + 20)),
          method = u(offset + 10);
        if (l(offset + 24) > 6000000) bad();
        if (method === 8) {
          let r = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),
            parts = [],
            total = 0;
          while (true) {
            let { done, value } = await r.read();
            if (done) break;
            total += value.length;
            if (total > 6000000) {
              r.cancel();
              bad();
            }
            parts.push(value);
          }
          data = await new Blob(parts).arrayBuffer();
        } else if (method !== 0) bad();
        let text = td.decode(data);
        if (/<!DOCTYPE|<!ENTITY/i.test(text)) bad();
        const doc = new DOMParser().parseFromString(text, 'application/xml');
        if (doc.querySelector('parsererror')) bad();
        docs[path] = doc;
      }
      offset += 46 + len + u(offset + 30) + u(offset + 32);
    }
    const ws = docs['xl/worksheets/sheet1.xml'];
    if (!ws) bad();
    const text = (el) => Array.from(el.getElementsByTagNameNS('*', 't'), (n) => n.textContent).join(''),
      shared = Array.from(docs['xl/sharedStrings.xml']?.getElementsByTagNameNS('*', 'si') || [], text),
      cells = new Map();
    for (let c of ws.getElementsByTagNameNS('*', 'c')) {
      if (c.getElementsByTagNameNS('*', 'f').length)
        throw Error('수식이 포함되어 있습니다. 값만 붙여넣어 다시 가져오세요.');
      let type = c.getAttribute('t'),
        v = c.getElementsByTagNameNS('*', 'v')[0]?.textContent || '';
      let val = type === 's' ? shared[Number(v)] : type === 'inlineStr' ? text(c) : v;
      if (val != null && val !== '') cells.set(c.getAttribute('r'), val);
    }
    const get = (ref) => {
      let v = cells.get(ref) || '';
      cells.delete(ref);
      return v;
    };
    header(t).forEach((s, i) => {
      if (get(col(i + 1) + 1).trim() !== s.trim()) bad();
    });
    const rows = range(t.first, t.last).map((r) => {
      let n = r - t.first + 2;
      if (get('A' + n) !== hour(r)) bad();
      return range(0, t.days - 1).map((d) => get(col(d + 2) + n));
    });
    if (cells.size) bad();
    return rows;
  }
  return { write, read };
})();
