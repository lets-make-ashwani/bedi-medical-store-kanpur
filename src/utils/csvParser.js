function splitCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function normalizeHeader(h) {
  return h.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function parseInventoryCsv(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one medicine row.');
  }

  const headers = splitCsvLine(lines[0]).map(normalizeHeader);
  const findCol = (candidates) => headers.findIndex((h) => candidates.includes(h));

  const idxBrand = findCol(['brandname', 'brand', 'itemname', 'product', 'medicine', 'name']);
  const idxGeneric = findCol(['genericname', 'generic', 'salt', 'composition']);
  const idxMfg = findCol(['manufacturer', 'mfg', 'company', 'make']);
  const idxCat = findCol(['category', 'type', 'group']);
  const idxSched = findCol(['schedule', 'rxtype']);
  const idxPack = findCol(['packsize', 'pack', 'packing', 'unit']);
  const idxPtr = findCol(['ptr', 'pricetoretailer', 'purchaserate', 'rate']);
  const idxPtc = findCol(['ptc', 'mrp', 'pricetoconsumer', 'sellingprice']);
  const idxQty = findCol(['qty', 'quantity', 'stock', 'closingstock']);
  const idxStatus = findCol(['stockstatus', 'status', 'availability']);

  if (idxBrand === -1) {
    throw new Error('Could not find a Brand / Medicine Name column in the CSV header.');
  }

  return lines.slice(1).map((line, rowIdx) => {
    const cols = splitCsvLine(line);
    const qtyVal = idxQty !== -1 ? Number(cols[idxQty]) : 10;
    const safeQty = Number.isFinite(qtyVal) ? qtyVal : 0;

    let status = idxStatus !== -1 && cols[idxStatus] ? cols[idxStatus] : '';
    if (!status) {
      status = safeQty <= 0 ? 'Out of Stock' : safeQty <= 10 ? 'Low Stock' : 'In Stock';
    }

    const ptrVal = idxPtr !== -1 ? Number(cols[idxPtr]) : 0;
    const ptcVal = idxPtc !== -1 ? Number(cols[idxPtc]) : 0;

    return {
      id: `csv-${rowIdx + 1}-${Date.now()}`,
      brandName: cols[idxBrand] || 'Unnamed Item',
      genericName: idxGeneric !== -1 ? cols[idxGeneric] || '—' : '—',
      manufacturer: idxMfg !== -1 ? cols[idxMfg] || '—' : '—',
      category: idxCat !== -1 ? cols[idxCat] || 'General' : 'General',
      schedule: idxSched !== -1 ? cols[idxSched] || 'Schedule H' : 'Schedule H',
      packSize: idxPack !== -1 ? cols[idxPack] || '1 Pack' : '1 Pack',
      ptr: Number.isFinite(ptrVal) ? ptrVal : 0,
      ptc: Number.isFinite(ptcVal) ? ptcVal : 0,
      qty: safeQty,
      stockStatus: status,
    };
  });
}

export function generateSampleCsv() {
  const rows = [
    ['Brand Name', 'Generic Name', 'Manufacturer', 'Category', 'Schedule', 'Pack Size', 'PTR', 'PTC (MRP)', 'Qty', 'Status'],
    ['Augmentin 625 Duo', 'Amoxycillin 500mg + Clavulanic Acid 125mg', 'GSK', 'Antibiotic', 'Schedule H1', '10 Tabs', '162.50', '201.71', '40', 'In Stock'],
    ['Dolo 650', 'Paracetamol 650mg', 'Micro Labs', 'Analgesic / Fever', 'OTC', '15 Tabs', '24.80', '33.76', '110', 'In Stock'],
    ['Pregalin 75', 'Pregabalin 75mg', 'Torrent Pharma', 'Neurology', 'Schedule H1', '15 Caps', '228.00', '289.50', '8', 'Low Stock'],
  ];
  return rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
}
