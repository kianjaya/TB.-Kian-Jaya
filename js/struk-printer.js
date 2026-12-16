/* ==========================================================================
   struk-printer.js — Mesin Template Dinamis (gas-doc-engine + gas-struk-resi-printer)
                      Struk 58/80mm, Surat Jalan 80mm, Kwitansi Piutang 80mm & A5,
                      ESC/POS Web Bluetooth, RawBT, PNG & Share WhatsApp
   ========================================================================== */
(function (global) {
  'use strict';

  const PREF_KEY = 'tb_kasirku_printer_pref_v2';

  // ------------------------------------------------------------------------
  // 0. TEMPLATE BAWAAN 4 JENIS DOKUMEN (Dapat Diedit Owner & Disimpan ke ST_Template)
  // ------------------------------------------------------------------------
  const DEFAULT_TEMPLATES = {
    STRUK_UTAMA: [
      '[C][B][2]{{TOKO_NAMA}}',
      '[C]{{TOKO_ALAMAT}}',
      '[C]WA: {{TOKO_WA}}',
      '[-]',
      '[LR]No: {{NOTA}}||{{TANGGAL}} {{JAM}}',
      '[LR]Kasir: {{KASIR}}||Plg: {{PELANGGAN}}',
      '[-]',
      '{{#ITEM}}',
      '[B]{{NAMA}}',
      '[LR]{{QTY|angka}} {{SATUAN}} x {{HARGA|angka}}{{?DISKON}} (-{{DISKON|angka}}){{/DISKON}}||{{SUB|angka}}',
      '{{/ITEM}}',
      '[-]',
      '[LR]Subtotal||{{SUBTOTAL|angka}}',
      '{{?DISKON}}[LR]Diskon||-{{DISKON|angka}}{{/DISKON}}',
      '{{?PPN}}[LR]PPN {{PPN_PERSEN}}%||{{PPN|angka}}{{/PPN}}',
      '{{?ONGKIR}}[LR]Ongkir||{{ONGKIR|angka}}{{/ONGKIR}}',
      '[-]',
      '[B][2][LR]TOTAL||{{TOTAL|rp}}',
      '[LR]Metode ({{METODE}})||{{DITERIMA|angka}}',
      '{{?KEMBALI}}[LR]Kembali||{{KEMBALI|angka}}{{/KEMBALI}}',
      '{{?SISA_PIUTANG}}[B][LR]Sisa Tempo ({{JATUH_TEMPO}})||{{SISA_PIUTANG|rp}}{{/SISA_PIUTANG}}',
      '{{?CATATAN}}Cat: {{CATATAN}}{{/CATATAN}}',
      '[C][BOX]{{STATUS}}',
      '[QR]{{URL_VERIFIKASI}}',
      '[-]',
      '[C]{{CATATAN_KAKI}}',
      '[FEED]',
      '[CUT]'
    ].join('\n'),

    SURAT_JALAN: [
      '[C][B][2]{{TOKO_NAMA}}',
      '[C]{{TOKO_ALAMAT}}',
      '[C]WA: {{TOKO_WA}}',
      '[-]',
      '[C][B]*** SURAT JALAN ***',
      '[LR]No: {{NOTA}}||{{TANGGAL}} {{JAM}}',
      '[LR]Petugas: {{KASIR}}||Plg: {{PELANGGAN}}',
      '[B]Alamat: {{PELANGGAN_ALAMAT}}',
      '{{?PELANGGAN_WA}}Telp/WA: {{PELANGGAN_WA}}{{/PELANGGAN_WA}}',
      '[-]',
      '{{#ITEM}}',
      '[B][LR]{{NO}}. {{NAMA}}||{{QTY|angka}} {{SATUAN}}',
      '{{/ITEM}}',
      '[-]',
      '[B][LR]Total Item||{{TOTAL_JENIS}} Macam ({{TOTAL_QTY|angka}} Qty)',
      '{{?CATATAN}}Catatan: {{CATATAN}}{{/CATATAN}}',
      '[-]',
      '[LR]  Penerima,||Pengirim,  ',
      '[FEED]',
      '[FEED]',
      '[LR](................)||(................)',
      '[C][BOX]{{STATUS}}',
      '[QR]{{URL_VERIFIKASI}}',
      '[-]',
      '[C]{{CATATAN_KAKI}}',
      '[FEED]',
      '[CUT]'
    ].join('\n'),

    KWITANSI_PIUTANG: [
      '[C][B][2]{{TOKO_NAMA}}',
      '[C]{{TOKO_ALAMAT}}',
      '[C]WA: {{TOKO_WA}}',
      '[-]',
      '[C][B]*** KWITANSI PIUTANG ***',
      '[LR]No: {{NOMOR}}||{{TANGGAL}}',
      '[LR]Pelanggan||{{PELANGGAN}}',
      '[LR]Ref. Nota||{{NO_NOTA}}',
      '[-]',
      '[LR]Total Tagihan||{{TOTAL_TAGIHAN|rp}}',
      '{{?BAYAR_SAAT_INI}}[LR]Dibayar Kali Ini||{{BAYAR_SAAT_INI|rp}}{{/BAYAR_SAAT_INI}}',
      '[B][LR]Total Sudah Dibayar||{{TOTAL_DIBAYAR|rp}}',
      '[B][LR]Sisa Piutang||{{SISA_PIUTANG|rp}}',
      '{{?KETERANGAN}}Ket: {{KETERANGAN}}{{/KETERANGAN}}',
      '[-]',
      '[LR]Petugas: {{OLEH}}||{{METODE}}',
      '[C][BOX]{{STATUS}}',
      '[QR]{{URL_VERIFIKASI}}',
      '[-]',
      '[C]{{CATATAN_KAKI}}',
      '[FEED]',
      '[CUT]'
    ].join('\n'),

    DOKUMEN_A5: [
      '<div style="padding:24px 32px;font-family:Arial,sans-serif;color:#111;max-width:780px;margin:0 auto;border:2px solid #111;background:#fff;">',
      '  <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:12px;margin-bottom:16px;gap:12px;">',
      '    <div>',
      '      <div style="font-size:20px;font-weight:700;">{{TOKO_NAMA}}</div>',
      '      <div style="font-size:12px;color:#333;">{{TOKO_ALAMAT}}</div>',
      '      <div style="font-size:12px;color:#333;">WA: {{TOKO_WA}}</div>',
      '    </div>',
      '    <div style="text-align:right;">',
      '      <div style="font-size:18px;font-weight:700;letter-spacing:0.05em;">{{JUDUL}}</div>',
      '      <div style="font-size:13px;font-family:monospace;margin-top:4px;">No: <b>{{NOMOR}}</b></div>',
      '      <div style="font-size:12px;">Tanggal: {{TANGGAL}}</div>',
      '    </div>',
      '  </div>',
      '  <table style="width:100%;font-size:13.5px;margin-bottom:16px;border-collapse:collapse;">',
      '    <tr><td style="padding:5px 0;width:170px;color:#444;">Terima Dari / Kepada</td><td style="padding:5px 0;font-weight:700;">: {{SUBJEK}}</td></tr>',
      '    <tr><td style="padding:5px 0;color:#444;">Untuk Keperluan</td><td style="padding:5px 0;">: {{KETERANGAN}}</td></tr>',
      '    <tr><td style="padding:5px 0;color:#444;">Nominal</td><td style="padding:5px 0;font-size:17px;font-weight:700;">: {{NOMINAL|rp}}</td></tr>',
      '    <tr><td style="padding:5px 0;color:#444;">Terbilang</td><td style="padding:5px 0;font-style:italic;">: {{NOMINAL|terbilang:rupiah}}</td></tr>',
      '    <tr><td style="padding:5px 0;color:#444;">Metode / Status</td><td style="padding:5px 0;">: {{METODE}} — <b>{{STATUS}}</b></td></tr>',
      '  </table>',
      '  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;padding-top:12px;border-top:1px dashed #888;gap:12px;">',
      '    <div style="display:flex;align-items:center;gap:12px;">',
      '      {{QR_IMG}}',
      '      <div style="font-size:11px;color:#333;max-width:300px;">',
      '        <b>Bukti Keaslian Digital (HMAC-SHA256)</b><br>',
      '        Dokumen resmi diterbitkan oleh sistem {{TOKO_NAMA}}.',
      '      </div>',
      '    </div>',
      '    <div style="text-align:center;font-size:12.5px;">',
      '      <div>Petugas / Otorisator,</div>',
      '      <div style="height:48px;"></div>',
      '      <div style="font-weight:700;text-decoration:underline;">{{OLEH}}</div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n')
  };

  function getDevicePrefs(serverSettings) {
    let local = {};
    try { local = JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (e) {}
    const s = serverSettings || {};
    const rawQrNota = s.nota_tampil_qr !== undefined ? s.nota_tampil_qr : (local.nota_tampil_qr !== undefined ? local.nota_tampil_qr : '1');
    const rawQrSj = s.sj_tampil_qr !== undefined ? s.sj_tampil_qr : (local.sj_tampil_qr !== undefined ? local.sj_tampil_qr : '1');
    return {
      kertas: String(local.kertas || s.nota_kertas || '80'),
      huruf: Math.min(200, Math.max(50, Number(local.huruf || s.nota_huruf || 100))),
      showQr: String(rawQrNota) !== '0',
      showQrSj: String(rawQrSj) !== '0'
    };
  }

  function saveDevicePrefs(prefs) {
    const cur = getDevicePrefs();
    const next = Object.assign({}, cur, prefs);
    try { localStorage.setItem(PREF_KEY, JSON.stringify(next)); } catch (e) {}
    return next;
  }

  function fmtNum(n) {
    return Math.round(Number(n || 0)).toLocaleString('id-ID');
  }

  function fmtQty(n) {
    const val = Number(n || 0);
    return isNaN(val) ? '0' : val.toLocaleString('id-ID');
  }

  function fmtRp(n) {
    return 'Rp ' + fmtNum(n);
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Konversi angka ke kata Bahasa Indonesia (Modifier |terbilang / |terbilang:rupiah dari gas-doc-engine)
  function terbilangId(angka) {
    const n = Math.abs(Math.round(Number(angka || 0)));
    if (n === 0) return 'Nol';
    const kata = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
    function baca(x) {
      if (x < 12) return kata[x];
      if (x < 20) return baca(x - 10) + ' Belas';
      if (x < 100) return (baca(Math.floor(x / 10)) + ' Puluh ' + baca(x % 10)).trim();
      if (x < 200) return ('Seratus ' + baca(x - 100)).trim();
      if (x < 1000) return (baca(Math.floor(x / 100)) + ' Ratus ' + baca(x % 100)).trim();
      if (x < 2000) return ('Seribu ' + baca(x - 1000)).trim();
      if (x < 1000000) return (baca(Math.floor(x / 1000)) + ' Ribu ' + baca(x % 1000)).trim();
      if (x < 1000000000) return (baca(Math.floor(x / 1000000)) + ' Juta ' + baca(x % 1000000)).trim();
      return (baca(Math.floor(x / 1000000000)) + ' Miliar ' + baca(x % 1000000000)).trim();
    }
    return baca(n).replace(/\s{2,}/g, ' ').trim();
  }

  function buildVerifyUrl(qrToken) {
    if (!qrToken) return '';
    const base = window.location.href.split('#')[0].split('?')[0];
    return base + '#verifikasi=' + encodeURIComponent(qrToken);
  }

  // Pemindai Placeholder {{...}} sesuai gas-doc-engine (dePindaiTeks)
  function scanPlaceholders(templateText) {
    const seen = {};
    const out = [];
    const rx = /\{\{\s*([#?/])?\s*([A-Z0-9_]+)(?:\|([^}]*))?\s*\}\}/gi;
    let m;
    while ((m = rx.exec(String(templateText || ''))) !== null) {
      if (m[1] === '/') continue;
      const key = m[2].toUpperCase();
      if (!seen[key]) {
        seen[key] = true;
        out.push(key);
      }
    }
    return out;
  }

  function getDefaultTemplate(kode) {
    return DEFAULT_TEMPLATES[kode] || DEFAULT_TEMPLATES.STRUK_UTAMA;
  }

  function resolveActiveTemplate(kode, opts) {
    if (opts && typeof opts.customTemplate === 'string' && opts.customTemplate.trim()) {
      return opts.customTemplate;
    }
    const storeList = (opts && opts.templates)
      || (global.ApiStore && global.ApiStore.data && global.ApiStore.data.strukTemplates)
      || [];
    const found = storeList.find(t => t && t.Kode === kode && String(t.Aktif || 'YA') !== 'TIDAK' && String(t.IsiTemplate || '').trim());
    return found ? String(found.IsiTemplate) : getDefaultTemplate(kode);
  }

  // ------------------------------------------------------------------------
  // 1. PEMETAAN KAMUS DATA STANDAR (Struk, Surat Jalan 80mm, Kwitansi 80mm)
  // ------------------------------------------------------------------------
  function mapTransaksiToStruk(tx, details, settings) {
    settings = settings || {};
    const tglRaw = String(tx.Tanggal || new Date().toISOString());
    const [tglPart, jamPart] = tglRaw.indexOf('T') > -1
      ? [tglRaw.split('T')[0], tglRaw.split('T')[1].slice(0, 5)]
      : [tglRaw.slice(0, 10), tglRaw.slice(11, 16) || '00:00'];

    const sisaPiutang = Math.max(0, Number(tx.Total || 0) - Number(tx.Bayar || 0));
    const statusLabel = tx.Status === 'Batal'
      ? 'VOID / BATAL'
      : (tx.Status === 'Piutang' || sisaPiutang > 0 ? 'PIUTANG / TEMPO' : 'LUNAS');

    return {
      TEMPLATE_KODE: 'STRUK_UTAMA',
      TOKO_NAMA: settings.toko_nama || 'TB. Kian Jaya',
      TOKO_ALAMAT: settings.toko_alamat || 'Jl. Raya Industri No. 88, Bekasi',
      TOKO_WA: settings.toko_wa || '0812-8899-4455',
      NOTA: tx.No || 'TRX-PREVIEW',
      TANGGAL: tglPart.split('-').reverse().join('/'),
      JAM: jamPart,
      KASIR: tx.Kasir || 'Admin Toko',
      PELANGGAN: tx.Pelanggan || 'Umum',
      ITEM: (details || []).map((d, i) => ({
        NO: i + 1,
        NAMA: d.Nama,
        QTY: Number(d.Qty || 0),
        SATUAN: d.Satuan || 'Pcs',
        HARGA: Number(d.HargaSatuan || 0),
        DISKON: Number(d.Diskon || 0),
        SUB: Number(d.Subtotal || (Number(d.Qty || 0) * Number(d.HargaSatuan || 0)))
      })),
      JUMLAH_ITEM: (details || []).length,
      SUBTOTAL: Number(tx.Subtotal || 0),
      DISKON: Number(tx.Diskon || 0),
      PPN_PERSEN: Number(tx.PPNPersen || 0),
      PPN: Number(tx.PPN || 0),
      ONGKIR: Number(tx.Ongkir || 0),
      TOTAL: Number(tx.Total || 0),
      METODE: tx.Metode || 'Tunai',
      DITERIMA: Number(tx.Bayar || 0),
      KEMBALI: Number(tx.Kembalian || 0),
      SISA_PIUTANG: sisaPiutang,
      JATUH_TEMPO: tx.TempoTanggal || '-',
      STATUS: statusLabel,
      CATATAN: tx.Catatan || '',
      CATATAN_KAKI: settings.nota_kaki || 'Barang yang sudah dibeli tidak dapat ditukar/dikembalikan. Terima kasih!',
      QR_TOKEN: tx.qrToken || '',
      URL_VERIFIKASI: buildVerifyUrl(tx.qrToken || tx.No)
    };
  }

  function mapTransaksiToSuratJalan(tx, details, settings, pelangganObj) {
    settings = settings || {};
    const base = mapTransaksiToStruk(tx, details, settings);
    const items = (details || []).map((d, idx) => ({
      NO: idx + 1,
      NAMA: d.Nama,
      QTY: Number(d.Qty || 0),
      SATUAN: d.Satuan || 'Pcs'
    }));
    const totalQty = items.reduce((acc, it) => acc + Number(it.QTY || 0), 0);
    const alamatPlg = (pelangganObj && String(pelangganObj.Alamat || '').trim())
      || String(tx.AlamatPelanggan || '').trim()
      || '-';
    const waPlg = (pelangganObj && String(pelangganObj.WhatsApp || '').trim())
      || String(tx.waPelanggan || '').trim()
      || '';

    return {
      IS_SURAT_JALAN: true,
      TEMPLATE_KODE: 'SURAT_JALAN',
      TOKO_NAMA: base.TOKO_NAMA,
      TOKO_ALAMAT: base.TOKO_ALAMAT,
      TOKO_WA: base.TOKO_WA,
      NOTA: base.NOTA,
      TANGGAL: base.TANGGAL,
      JAM: base.JAM,
      KASIR: base.KASIR,
      PELANGGAN: base.PELANGGAN,
      PELANGGAN_ALAMAT: alamatPlg,
      PELANGGAN_WA: waPlg,
      ITEM: items,
      TOTAL_JENIS: items.length,
      TOTAL_QTY: Number(totalQty.toFixed(4)),
      STATUS: tx.Status === 'Batal' ? 'VOID / BATAL' : 'SURAT JALAN',
      CATATAN: base.CATATAN,
      CATATAN_KAKI: 'Barang telah diterima dalam keadaan baik & cukup.',
      QR_TOKEN: base.QR_TOKEN,
      URL_VERIFIKASI: base.URL_VERIFIKASI
    };
  }

  // Kwitansi Pelunasan / Cicilan Piutang untuk Kertas Thermal 80mm
  function mapKwitansiToThermal80(kw, settings) {
    settings = settings || {};
    const sisa = Math.max(0, Number(kw.sisa !== undefined ? kw.sisa : 0));
    const status = sisa <= 0 ? 'LUNAS' : 'CICILAN PIUTANG';
    const nomor = String(kw.nomor || 'KW-0001');
    return {
      IS_KWITANSI: true,
      TEMPLATE_KODE: 'KWITANSI_PIUTANG',
      TOKO_NAMA: kw.tokoNama || settings.toko_nama || 'TB. Kian Jaya',
      TOKO_ALAMAT: kw.tokoAlamat || settings.toko_alamat || '',
      TOKO_WA: kw.tokoWa || settings.toko_wa || '',
      NOTA: nomor,
      NOMOR: nomor,
      TANGGAL: kw.tanggal || new Date().toLocaleDateString('id-ID'),
      PELANGGAN: kw.subjek || kw.pelanggan || 'Pelanggan',
      NO_NOTA: kw.noNota || '-',
      TOTAL_TAGIHAN: Number(kw.totalTagihan !== undefined ? kw.totalTagihan : (kw.nominal || 0)),
      BAYAR_SAAT_INI: Number(kw.bayarSaatIni || 0),
      TOTAL_DIBAYAR: Number(kw.nominal || 0),
      TOTAL: Number(kw.nominal || 0),
      SISA_PIUTANG: sisa,
      KETERANGAN: kw.keterangan || '',
      METODE: kw.metode || 'Tunai / Transfer',
      OLEH: kw.oleh || 'Admin Toko',
      STATUS: status,
      CATATAN_KAKI: 'Simpan bukti pembayaran resmi ini. Terima kasih!',
      QR_TOKEN: kw.qrToken || nomor,
      URL_VERIFIKASI: buildVerifyUrl(kw.qrToken || nomor)
    };
  }

  function isQrVisible(data, opts) {
    opts = opts || {};
    if (data && data.IS_SURAT_JALAN) {
      return opts.showQrSj !== undefined ? !!opts.showQrSj : (opts.showQr !== false);
    }
    return opts.showQr !== false;
  }

  // ------------------------------------------------------------------------
  // 2. COMPILER BAHASA TEMPLATE & MODIFIER (gas-doc-engine + gas-struk-resi-printer)
  // ------------------------------------------------------------------------
  function isTruthyVal(v) {
    if (v === undefined || v === null || v === false) return false;
    if (typeof v === 'number') return v !== 0 && !isNaN(v);
    const s = String(v).trim();
    return s !== '' && s !== '0' && s !== 'false';
  }

  function applyModifiers(rawVal, modChain, escapeForHtml) {
    let val = rawVal;
    const mods = modChain ? String(modChain).split('|').map(x => x.trim()).filter(Boolean) : [];
    let hideZero = false;

    mods.forEach(m => {
      const lower = m.toLowerCase();
      if (lower.startsWith('bawaan:')) {
        if (val === undefined || val === null || String(val).trim() === '') {
          val = m.slice(7);
        }
      } else if (lower === 'kosong0') {
        if (Number(val || 0) === 0) { val = ''; hideZero = true; }
      } else if (lower === 'rp' || lower === 'rupiah') {
        if (!hideZero) val = fmtRp(val);
      } else if (lower === 'angka' || lower === 'ribuan') {
        if (!hideZero) val = fmtQty(val);
      } else if (lower === 'kapital') {
        val = String(val === undefined || val === null ? '' : val).toUpperCase();
      } else if (lower === 'kecil') {
        val = String(val === undefined || val === null ? '' : val).toLowerCase();
      } else if (lower === 'judul') {
        val = String(val === undefined || val === null ? '' : val).replace(/(^|\s)([a-zA-Z])/g, (mt, sp, ch) => sp + ch.toUpperCase());
      } else if (lower === 'terbilang') {
        val = terbilangId(val);
      } else if (lower === 'terbilang:rupiah') {
        val = terbilangId(val) + ' Rupiah';
      }
    });

    const out = val === undefined || val === null ? '' : String(val);
    return escapeForHtml ? esc(out) : out;
  }

  function evaluatePlaceholders(str, ctx, parentCtx, escapeForHtml) {
    let out = String(str || '');
    // 1) Inline conditional blocks: {{?KEY}}...{{/KEY}}
    out = out.replace(/\{\{\?\s*([A-Z0-9_]+)\s*\}\}([\s\S]*?)\{\{\/\s*\1\s*\}\}/gi, (m, k, inner) => {
      const key = k.toUpperCase();
      const v = (ctx && ctx[key] !== undefined) ? ctx[key] : (parentCtx ? parentCtx[key] : undefined);
      return isTruthyVal(v) ? evaluatePlaceholders(inner, ctx, parentCtx, escapeForHtml) : '';
    });

    // 2) Variables + modifiers: {{KEY|mod1|mod2}}
    out = out.replace(/\{\{\s*([A-Z0-9_]+)(?:\|([^}]*))?\s*\}\}/gi, (m, k, mods) => {
      const key = k.toUpperCase();
      const v = (ctx && ctx[key] !== undefined) ? ctx[key] : (parentCtx ? parentCtx[key] : '');
      return applyModifiers(v, mods, escapeForHtml);
    });
    return out;
  }

  function expandTemplateBlocks(templateText, data) {
    let text = String(templateText || '').replace(/\r\n/g, '\n');

    // Expand {{#ITEM}}...{{/ITEM}} (or any {{#ARRAY}}...{{/ARRAY}})
    text = text.replace(/\{\{#\s*([A-Z0-9_]+)\s*\}\}\n?([\s\S]*?)\{\{\/\s*\1\s*\}\}\n?/gi, (m, arrKey, blockBody) => {
      const list = data[arrKey.toUpperCase()];
      if (!Array.isArray(list) || !list.length) return '';
      return list.map((item, idx) => {
        const itemCtx = Object.assign({ NO: idx + 1 }, item);
        return evaluatePlaceholders(blockBody.replace(/\n$/, ''), itemCtx, data, false);
      }).join('\n') + '\n';
    });

    // Expand multi-line conditionals {{?KEY}}...{{/KEY}}
    text = text.replace(/\{\{\?\s*([A-Z0-9_]+)\s*\}\}\n?([\s\S]*?)\{\{\/\s*\1\s*\}\}\n?/gi, (m, k, inner) => {
      const v = data[k.toUpperCase()];
      if (!isTruthyVal(v)) return '';
      const rendered = evaluatePlaceholders(inner.replace(/\n$/, ''), data, null, false);
      return rendered ? (rendered + '\n') : '';
    });

    return text.split('\n').map(line => evaluatePlaceholders(line, data, null, false));
  }

  function compileThermalAst(data, opts) {
    opts = opts || {};
    const kode = (data && data.TEMPLATE_KODE) || (data && data.IS_SURAT_JALAN ? 'SURAT_JALAN' : (data && data.IS_KWITANSI ? 'KWITANSI_PIUTANG' : 'STRUK_UTAMA'));
    const rawTpl = resolveActiveTemplate(kode, opts);
    const rawLines = expandTemplateBlocks(rawTpl, data || {});
    const showQrNow = isQrVisible(data, opts);
    const ast = [];

    rawLines.forEach(rawLine => {
      const trimmed = String(rawLine || '').trim();
      if (!trimmed || trimmed.startsWith('//')) return;

      if (trimmed === '[-]') { ast.push({ type: 'dash' }); return; }
      if (trimmed === '[=]') { ast.push({ type: 'doubleDash' }); return; }
      if (trimmed === '[FEED]') { ast.push({ type: 'feed' }); return; }
      if (trimmed === '[CUT]') { ast.push({ type: 'cut' }); return; }

      // Parse leading directives e.g. [C][B][2][LR]...
      let rest = String(rawLine);
      let align = 'left';
      let bold = false;
      let scale = 1;
      let isLr = false;
      let isBox = false;
      let isQr = false;
      let isBar = false;

      const tagRx = /^\[(C|L|R|B|2|H|LR|BOX|QR|BAR)\]/i;
      let tm;
      while ((tm = rest.match(tagRx)) !== null) {
        const tg = tm[1].toUpperCase();
        rest = rest.slice(tm[0].length);
        if (tg === 'C') align = 'center';
        else if (tg === 'R') align = 'right';
        else if (tg === 'L') align = 'left';
        else if (tg === 'B') bold = true;
        else if (tg === '2') scale = 1.18;
        else if (tg === 'H') scale = Math.max(scale, 1.08);
        else if (tg === 'LR') isLr = true;
        else if (tg === 'BOX') isBox = true;
        else if (tg === 'QR') isQr = true;
        else if (tg === 'BAR') isBar = true;
      }

      if (isQr) {
        const url = rest.trim() || (data && data.URL_VERIFIKASI) || '';
        if (showQrNow && url) {
          const caption = data && data.IS_SURAT_JALAN
            ? 'Scan Verifikasi Surat Jalan'
            : (data && data.IS_KWITANSI ? 'Scan Verifikasi Kwitansi Asli' : 'Scan Verifikasi Nota Asli');
          ast.push({ type: 'qr', url: url, caption: caption });
        }
        return;
      }

      if (isBar) {
        const code = rest.trim() || (data && (data.NOTA || data.NOMOR)) || '';
        if (code) ast.push({ type: 'bar', code: code });
        return;
      }

      if (isBox) {
        if (rest.trim()) ast.push({ type: 'box', text: rest.trim() });
        return;
      }

      if (isLr || rest.indexOf('||') > -1) {
        const idx = rest.indexOf('||');
        const left = idx > -1 ? rest.slice(0, idx) : rest;
        const right = idx > -1 ? rest.slice(idx + 2) : '';
        if (left.trim() || right.trim()) {
          ast.push({ type: 'lr', left: left, right: right, bold: bold, scale: scale });
        }
        return;
      }

      if (rest.trim()) {
        ast.push({ type: 'text', text: rest, align: align, bold: bold, scale: scale });
      }
    });

    return ast;
  }

  // ------------------------------------------------------------------------
  // 3. RENDER HTML PRATINJAU (100% Identik dengan Output Cetak & ESC/POS)
  // ------------------------------------------------------------------------
  function renderPreviewHtml(data, opts) {
    opts = opts || {};
    const force80 = !!(data && (data.IS_SURAT_JALAN || data.IS_KWITANSI));
    const kertas = force80 ? '80' : String(opts.kertas || '80');
    const huruf = Number(opts.huruf || 100);
    const fontSize = Math.round(12 * (huruf / 100) * 10) / 10;
    const ast = compileThermalAst(data, opts);

    const bodyHtml = ast.map(node => {
      if (node.type === 'dash') {
        return '<div style="border-top:1px dashed #000;margin:7px 0;"></div>';
      }
      if (node.type === 'doubleDash') {
        return '<div style="border-top:2px solid #000;margin:7px 0;"></div>';
      }
      if (node.type === 'feed') {
        return '<div style="height:12px;"></div>';
      }
      if (node.type === 'cut') {
        return '';
      }
      if (node.type === 'box') {
        return `<div style="text-align:center;margin:8px 0 4px;"><span style="background:#000;color:#fff;padding:2px 8px;font-weight:700;font-size:0.92em;">${esc(node.text)}</span></div>`;
      }
      if (node.type === 'qr') {
        if (!global.QrHmac) return '';
        return `<div style="text-align:center;margin:8px 0 4px;"><img src="${global.QrHmac.qrDataUrl(node.url, 108)}" alt="QR Verifikasi" style="width:96px;height:96px;image-rendering:pixelated;"><div style="font-size:0.8em;color:#333;">${esc(node.caption)}</div></div>`;
      }
      if (node.type === 'bar') {
        if (!global.QrHmac) return '';
        const barCv = global.QrHmac.renderBarcodeCanvas(node.code, 38);
        return `<div style="text-align:center;margin:6px 0;"><img src="${barCv.toDataURL('image/png')}" alt="Barcode" style="max-width:100%;height:38px;"></div>`;
      }
      if (node.type === 'lr') {
        return `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;font-weight:${node.bold ? '700' : '400'};font-size:${node.scale}em;margin-bottom:2px;"><span style="flex:1;white-space:pre-wrap;">${esc(node.left)}</span><span style="white-space:nowrap;">${esc(node.right)}</span></div>`;
      }
      return `<div style="text-align:${node.align};font-weight:${node.bold ? '700' : '400'};font-size:${node.scale}em;margin-bottom:2px;white-space:pre-wrap;">${esc(node.text)}</div>`;
    }).join('');

    return `<div class="thermal-paper ${kertas === '58' ? 'w58' : ''}" style="font-size:${fontSize}px;">${bodyHtml}</div>`;
  }

  // ------------------------------------------------------------------------
  // 4. RENDER CITRA MONOKROM PRESISI (576px = 80mm, 384px = 58mm)
  // ------------------------------------------------------------------------
  function wrapTextCanvas(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    words.forEach(w => {
      const test = current ? (current + ' ' + w) : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = w;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function renderMonochromeCanvas(data, opts) {
    opts = opts || {};
    const force80 = !!(data && (data.IS_SURAT_JALAN || data.IS_KWITANSI));
    const kertas = force80 ? '80' : String(opts.kertas || '80');
    const huruf = Math.min(200, Math.max(50, Number(opts.huruf || 100)));
    const widthPx = kertas === '58' ? 576 : 864;
    const pad = kertas === '58' ? 16 : 24;
    const innerW = widthPx - pad * 2;
    const baseFont = Math.round((kertas === '58' ? 28 : 34) * (huruf / 100));
    const lineH = Math.round(baseFont * 1.38);
    const monoStack = '"Consolas", "DejaVu Sans Mono", "Lucida Console", "Courier New", monospace';

    const ast = compileThermalAst(data, opts);
    const measureCv = document.createElement('canvas');
    const mCtx = measureCv.getContext('2d');
    const cmds = [];
    let y = pad + 6;

    const addAligned = (txt, align, bold, scaleMul) => {
      const fSize = Math.round(baseFont * (scaleMul || 1));
      const font = (bold ? '800 ' : '600 ') + fSize + 'px ' + monoStack;
      mCtx.font = font;
      wrapTextCanvas(mCtx, txt, innerW).forEach(ln => {
        cmds.push({ t: align || 'left', txt: ln, y: y + fSize, font: font });
        y += Math.round(fSize * 1.38);
      });
    };

    const addLR = (left, right, bold, scaleMul) => {
      const fSize = Math.round(baseFont * (scaleMul || 1));
      const font = (bold ? '800 ' : '600 ') + fSize + 'px ' + monoStack;
      mCtx.font = font;
      const rW = mCtx.measureText(String(right)).width + 18;
      const lLines = wrapTextCanvas(mCtx, String(left), Math.max(120, innerW - rW));
      lLines.forEach((ln, idx) => {
        cmds.push({
          t: 'lr',
          left: ln,
          right: idx === lLines.length - 1 ? String(right) : '',
          y: y + fSize,
          font: font
        });
        y += Math.round(fSize * 1.38);
      });
    };

    ast.forEach(node => {
      if (node.type === 'dash') {
        y += 6; cmds.push({ t: 'dash', y: y, double: false }); y += 10;
      } else if (node.type === 'doubleDash') {
        y += 6; cmds.push({ t: 'dash', y: y, double: true }); y += 10;
      } else if (node.type === 'feed') {
        y += Math.round(lineH * 0.9);
      } else if (node.type === 'box') {
        y += 10;
        cmds.push({ t: 'box', txt: node.text, y: y, h: baseFont + 14 });
        y += baseFont + 24;
      } else if (node.type === 'qr' && global.QrHmac) {
        const qrCanvas = document.createElement('canvas');
        global.QrHmac.renderQrToCanvas(qrCanvas, node.url, kertas === '58' ? 150 : 180);
        cmds.push({ t: 'qr', cv: qrCanvas, y: y });
        y += qrCanvas.height + 6;
        addAligned(node.caption || 'Verifikasi Keaslian QR', 'center', false, 0.8);
      } else if (node.type === 'bar' && global.QrHmac) {
        const barCv = global.QrHmac.renderBarcodeCanvas(node.code, 42);
        cmds.push({ t: 'bar', cv: barCv, y: y + 4 });
        y += 52;
      } else if (node.type === 'lr') {
        addLR(node.left, node.right, node.bold, node.scale);
      } else if (node.type === 'text') {
        addAligned(node.text, node.align, node.bold, node.scale);
      }
    });

    y += pad + 14;

    const cv = document.createElement('canvas');
    cv.width = widthPx;
    cv.height = y;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#000000';
    ctx.strokeStyle = '#000000';
    ctx.textBaseline = 'alphabetic';

    cmds.forEach(c => {
      if (c.t === 'center') {
        ctx.font = c.font; ctx.textAlign = 'center'; ctx.fillText(c.txt, widthPx / 2, c.y);
      } else if (c.t === 'right') {
        ctx.font = c.font; ctx.textAlign = 'right'; ctx.fillText(c.txt, widthPx - pad, c.y);
      } else if (c.t === 'left') {
        ctx.font = c.font; ctx.textAlign = 'left'; ctx.fillText(c.txt, pad, c.y);
      } else if (c.t === 'lr') {
        ctx.font = c.font; ctx.textAlign = 'left'; ctx.fillText(c.left, pad, c.y);
        if (c.right) { ctx.textAlign = 'right'; ctx.fillText(c.right, widthPx - pad, c.y); }
      } else if (c.t === 'dash') {
        ctx.save();
        if (!c.double) ctx.setLineDash([10, 6]);
        ctx.lineWidth = c.double ? 4 : 3;
        ctx.beginPath(); ctx.moveTo(pad, c.y); ctx.lineTo(widthPx - pad, c.y); ctx.stroke();
        ctx.restore();
      } else if (c.t === 'box') {
        ctx.font = '800 ' + baseFont + 'px ' + monoStack;
        const tw = ctx.measureText(c.txt).width + 36;
        const bx = (widthPx - tw) / 2;
        ctx.fillStyle = '#000000'; ctx.fillRect(bx, c.y, tw, c.h);
        ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText(c.txt, widthPx / 2, c.y + baseFont + 4);
        ctx.fillStyle = '#000000';
      } else if (c.t === 'qr' || c.t === 'bar') {
        const dx = Math.round((widthPx - c.cv.width) / 2);
        ctx.drawImage(c.cv, dx, c.y);
      }
    });

    const img = ctx.getImageData(0, 0, cv.width, cv.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      const bw = lum < 215 ? 0 : 255;
      d[i] = bw; d[i + 1] = bw; d[i + 2] = bw; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  function canvasToBlob(cv) {
    return new Promise(resolve => cv.toBlob(b => resolve(b), 'image/png'));
  }

  // ------------------------------------------------------------------------
  // 5. CETAK BROWSER (VEKTOR HITAM PEKAT 203 DPI), BLUETOOTH, RAWBT & PNG
  // ------------------------------------------------------------------------
  function renderThermalPrintHtml(data, opts) {
    opts = opts || {};
    const force80 = !!(data && (data.IS_SURAT_JALAN || data.IS_KWITANSI));
    const kertas = force80 ? '80' : String(opts.kertas || '80');
    const huruf = Math.min(200, Math.max(50, Number(opts.huruf || 100)));
    const ptBase = Math.round((kertas === '58' ? 9.5 : 10.5) * (huruf / 100) * 10) / 10;
    const ast = compileThermalAst(data, opts);

    const rowsHtml = ast.map(node => {
      if (node.type === 'dash') {
        return '<div class="tp-dash"></div>';
      }
      if (node.type === 'doubleDash') {
        return '<div class="tp-ddash"></div>';
      }
      if (node.type === 'feed') {
        return '<div style="height:10px;"></div>';
      }
      if (node.type === 'cut') {
        return '';
      }
      if (node.type === 'box') {
        return `<div class="tp-box-wrap"><span class="tp-box">${esc(node.text)}</span></div>`;
      }
      if (node.type === 'qr') {
        if (!global.QrHmac) return '';
        const qrSz = kertas === '58' ? 120 : 148;
        return `<div class="tp-qr"><img src="${global.QrHmac.qrDataUrl(node.url, qrSz)}" alt="QR" style="width:${kertas === '58' ? '26mm' : '32mm'};height:${kertas === '58' ? '26mm' : '32mm'};image-rendering:pixelated;"><div class="tp-qr-cap">${esc(node.caption)}</div></div>`;
      }
      if (node.type === 'bar') {
        if (!global.QrHmac) return '';
        const barCv = global.QrHmac.renderBarcodeCanvas(node.code, 42);
        return `<div class="tp-qr"><img src="${barCv.toDataURL('image/png')}" alt="Barcode" style="max-width:100%;height:11mm;image-rendering:pixelated;"></div>`;
      }
      if (node.type === 'lr') {
        return `<div class="tp-lr ${node.bold ? 'tp-bold' : ''}" style="font-size:${node.scale}em;"><span class="tp-l">${esc(node.left)}</span><span class="tp-r">${esc(node.right)}</span></div>`;
      }
      return `<div class="tp-line ${node.bold ? 'tp-bold' : ''}" style="text-align:${node.align};font-size:${node.scale}em;">${esc(node.text)}</div>`;
    }).join('');

    return `<div class="thermal-print-doc ${kertas === '58' ? 'w58' : 'w80'}" style="font-size:${ptBase}pt;">${rowsHtml}</div>`;
  }

  function printBrowser(data, opts) {
    let area = document.getElementById('print-area');
    if (!area) {
      area = document.createElement('div');
      area.id = 'print-area';
      document.body.appendChild(area);
    }
    area.innerHTML = renderThermalPrintHtml(data, opts);
    const imgs = Array.from(area.querySelectorAll('img'));
    const doPrint = () => { setTimeout(() => window.print(), 60); };
    if (!imgs.length) {
      doPrint();
      return;
    }
    let loaded = 0;
    let done = false;
    const check = () => {
      if (done) return;
      loaded++;
      if (loaded >= imgs.length) { done = true; doPrint(); }
    };
    imgs.forEach(img => {
      if (img.complete) check();
      else { img.onload = check; img.onerror = check; }
    });
    setTimeout(() => { if (!done) { done = true; doPrint(); } }, 500);
  }

  async function downloadPng(data, opts) {
    const cv = renderMonochromeCanvas(data, opts);
    const blob = await canvasToBlob(cv);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const prefix = (data && data.IS_SURAT_JALAN) ? 'SuratJalan-' : ((data && data.IS_KWITANSI) ? 'Kwitansi-' : 'Nota-');
    a.download = prefix + (data.NOTA || data.NOMOR || 'Kasir').replace(/[^A-Za-z0-9_-]/g, '_') + '.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return blob;
  }

  async function shareWhatsAppPng(data, opts, waPhone) {
    const cv = renderMonochromeCanvas(data, opts);
    const blob = await canvasToBlob(cv);
    const isSj = !!(data && data.IS_SURAT_JALAN);
    const isKw = !!(data && data.IS_KWITANSI);
    const prefix = isSj ? 'SuratJalan-' : (isKw ? 'Kwitansi-' : 'Nota-');
    const fileName = prefix + (data.NOTA || data.NOMOR || 'Kasir') + '.png';
    const file = new File([blob], fileName, { type: 'image/png' });
    const showQrNow = isQrVisible(data, opts);
    const qrLine = (showQrNow && data.URL_VERIFIKASI) ? ('\nVerifikasi: ' + data.URL_VERIFIKASI) : '';
    const teksRingkas = isSj
      ? `*SURAT JALAN — ${data.TOKO_NAMA}*\nNo: *${data.NOTA}*\nTanggal: ${data.TANGGAL} ${data.JAM}\nPelanggan: ${data.PELANGGAN}\nAlamat: ${data.PELANGGAN_ALAMAT || '-'}\nTotal Item: *${fmtNum(data.TOTAL_JENIS)} Macam (${fmtQty(data.TOTAL_QTY)} Qty)*${qrLine}`
      : isKw
        ? `*KWITANSI PIUTANG — ${data.TOKO_NAMA}*\nNo: *${data.NOMOR}*\nPelanggan: ${data.PELANGGAN}\nRef Nota: ${data.NO_NOTA}\n*Dibayar: ${fmtRp(data.TOTAL_DIBAYAR)}* (Sisa: ${fmtRp(data.SISA_PIUTANG)})${qrLine}`
        : `*${data.TOKO_NAMA}*\nNota: *${data.NOTA}*\nTanggal: ${data.TANGGAL} ${data.JAM}\nPelanggan: ${data.PELANGGAN}\n*Total: ${fmtRp(data.TOTAL)}* (${data.STATUS})${qrLine}`;

    const cleanPhone = String(waPhone || '').replace(/[^\d]/g, '').replace(/^0/, '62');
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(teksRingkas)}`
      : `https://wa.me/?text=${encodeURIComponent(teksRingkas)}`;

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ title: fileName, text: teksRingkas, files: [file] });
        return { method: 'web-share', message: 'Dokumen PNG dibagikan lewat menu perangkat.' };
      } catch (err) {
        if (err && err.name === 'AbortError') return { method: 'cancelled', message: 'Berbagi dibatalkan.' };
      }
    }

    if (navigator.clipboard && window.ClipboardItem) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        window.open(waUrl, '_blank', 'noopener');
        return {
          method: 'clipboard-wa',
          message: 'Gambar PNG tersalin ke Clipboard! Di ruang chat WhatsApp tekan Ctrl+V (Tempel) lalu kirim.'
        };
      } catch (e) {}
    }

    await downloadPng(data, opts);
    window.open(waUrl, '_blank', 'noopener');
    return { method: 'download-wa', message: 'Gambar PNG telah diunduh dan WhatsApp dibuka.' };
  }

  function buildEscPosBytes(data, kertas, opts) {
    const force80 = !!(data && (data.IS_SURAT_JALAN || data.IS_KWITANSI));
    const cols = (!force80 && String(kertas) === '58') ? 32 : 48;
    const ast = compileThermalAst(data, opts);
    const enc = new TextEncoder();
    const chunks = [];
    const push = (arr) => chunks.push(new Uint8Array(arr));
    const line = (s) => chunks.push(enc.encode(s + '\n'));
    const lr = (l, r) => {
      const rightStr = String(r || '');
      const leftStr = String(l || '').slice(0, Math.max(1, cols - rightStr.length - 1));
      const sp = Math.max(1, cols - leftStr.length - rightStr.length);
      return leftStr + ' '.repeat(sp) + rightStr;
    };

    push([0x1B, 0x40]); // Init
    ast.forEach(node => {
      if (node.type === 'dash') {
        push([0x1B, 0x61, 0x00]); line('-'.repeat(cols));
      } else if (node.type === 'doubleDash') {
        push([0x1B, 0x61, 0x00]); line('='.repeat(cols));
      } else if (node.type === 'feed') {
        line('');
      } else if (node.type === 'cut') {
        line('\n'); push([0x1D, 0x56, 0x41, 0x10]);
      } else if (node.type === 'box') {
        push([0x1B, 0x61, 0x01]); push([0x1B, 0x45, 0x01]);
        line('[ ' + node.text + ' ]');
        push([0x1B, 0x45, 0x00]); push([0x1B, 0x61, 0x00]);
      } else if (node.type === 'lr') {
        push([0x1B, 0x61, 0x00]);
        if (node.bold) push([0x1B, 0x45, 0x01]);
        line(lr(node.left, node.right));
        if (node.bold) push([0x1B, 0x45, 0x00]);
      } else if (node.type === 'text') {
        const al = node.align === 'center' ? 0x01 : (node.align === 'right' ? 0x02 : 0x00);
        push([0x1B, 0x61, al]);
        if (node.bold) push([0x1B, 0x45, 0x01]);
        line(String(node.text || '').slice(0, cols));
        if (node.bold) push([0x1B, 0x45, 0x00]);
        push([0x1B, 0x61, 0x00]);
      }
    });

    const totalLen = chunks.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(totalLen);
    let off = 0;
    chunks.forEach(c => { out.set(c, off); off += c.length; });
    return out;
  }

  async function printWebBluetooth(data, opts) {
    if (!navigator.bluetooth) {
      throw new Error('Web Bluetooth tidak didukung di browser ini. Gunakan Chrome atau tombol Cetak Browser.');
    }
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: [
        '000018f0-0000-1000-8000-00805f9b34fb',
        'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
        '49535343-fe7d-4ae5-8fa9-9fafd205e455'
      ]
    });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    let writeChar = null;
    for (const svc of services) {
      const chars = await svc.getCharacteristics();
      writeChar = chars.find(c => c.properties.write || c.properties.writeWithoutResponse);
      if (writeChar) break;
    }
    if (!writeChar) throw new Error('Karakteristik tulis printer Bluetooth tidak ditemukan.');

    const bytes = buildEscPosBytes(data, (opts && opts.kertas) || '80', opts);
    const chunkSz = 120;
    for (let i = 0; i < bytes.length; i += chunkSz) {
      const slice = bytes.slice(i, i + chunkSz);
      if (writeChar.properties.writeWithoutResponse) await writeChar.writeValueWithoutResponse(slice);
      else await writeChar.writeValue(slice);
    }
    return true;
  }

  function printRawBt(data, opts) {
    const bytes = buildEscPosBytes(data, (opts && opts.kertas) || '80', opts);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin);
    const a = document.createElement('a');
    a.href = 'rawbt:base64,' + b64;
    a.click();
  }

  // ------------------------------------------------------------------------
  // 6. RENDER & CETAK DOKUMEN RESMI A5 (Mendukung Custom Layout DOKUMEN_A5)
  // ------------------------------------------------------------------------
  function renderDokumenA5Html(doc, opts) {
    opts = opts || {};
    const verifyUrl = buildVerifyUrl(doc.qrToken || doc.nomor);
    const showQr = opts.showQr !== false;
    const qrSrc = (showQr && global.QrHmac && verifyUrl) ? global.QrHmac.qrDataUrl(verifyUrl, 140) : '';
    const qrImgHtml = qrSrc ? `<img src="${qrSrc}" alt="QR HMAC" style="width:92px;height:92px;">` : '';

    const ctx = {
      TOKO_NAMA: doc.tokoNama || 'TB. Kian Jaya',
      TOKO_ALAMAT: doc.tokoAlamat || '',
      TOKO_WA: doc.tokoWa || '',
      JUDUL: doc.judul || 'KWITANSI PEMBAYARAN',
      NOMOR: doc.nomor || 'KW-0001',
      TANGGAL: doc.tanggal || '',
      SUBJEK: doc.subjek || '',
      KETERANGAN: doc.keterangan || '',
      NOMINAL: Number(doc.nominal || 0),
      METODE: doc.metode || 'Transfer / Tunai',
      STATUS: doc.status || 'SAH & TERVERIFIKASI',
      OLEH: doc.oleh || 'Admin Toko',
      URL_VERIFIKASI: verifyUrl,
      QR_IMG: '@@QR_IMG_TOKEN@@'
    };

    const rawTpl = resolveActiveTemplate('DOKUMEN_A5', opts);
    const withVars = evaluatePlaceholders(rawTpl, ctx, null, true);
    return withVars.split('@@QR_IMG_TOKEN@@').join(qrImgHtml);
  }

  function printDokumenResmi(doc, opts) {
    let area = document.getElementById('print-area');
    if (!area) {
      area = document.createElement('div');
      area.id = 'print-area';
      document.body.appendChild(area);
    }
    area.innerHTML = renderDokumenA5Html(doc, opts);
    setTimeout(() => window.print(), 120);
  }

  global.StrukPrinter = {
    DEFAULT_TEMPLATES: DEFAULT_TEMPLATES,
    getDefaultTemplate: getDefaultTemplate,
    resolveActiveTemplate: resolveActiveTemplate,
    scanPlaceholders: scanPlaceholders,
    terbilangId: terbilangId,
    getDevicePrefs: getDevicePrefs,
    saveDevicePrefs: saveDevicePrefs,
    mapTransaksiToStruk: mapTransaksiToStruk,
    mapTransaksiToSuratJalan: mapTransaksiToSuratJalan,
    mapKwitansiToThermal80: mapKwitansiToThermal80,
    isQrVisible: isQrVisible,
    compileThermalAst: compileThermalAst,
    renderPreviewHtml: renderPreviewHtml,
    renderMonochromeCanvas: renderMonochromeCanvas,
    renderDokumenA5Html: renderDokumenA5Html,
    printBrowser: printBrowser,
    downloadPng: downloadPng,
    shareWhatsAppPng: shareWhatsAppPng,
    printWebBluetooth: printWebBluetooth,
    printRawBt: printRawBt,
    printDokumenResmi: printDokumenResmi,
    buildVerifyUrl: buildVerifyUrl
  };
})(window);
