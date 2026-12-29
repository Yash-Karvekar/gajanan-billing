(function (global) {
  "use strict";

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function brandHeaderHtml(brand, docTitle) {
    var accent = brand.accentColor || "#183B66";
    var phones = [];
    if (brand.phoneCalling) phones.push("Mob: " + brand.phoneCalling);
    if (brand.phoneWhatsapp && brand.phoneWhatsapp !== brand.phoneCalling) phones.push("WhatsApp: " + brand.phoneWhatsapp);
    if (brand.landline) phones.push("Ph: " + brand.landline);
    var web = [];
    if (brand.email) web.push(brand.email);
    if (brand.website) web.push(brand.website);
    var logo = brand.logoDataUrl
      ? '<img src="' + esc(brand.logoDataUrl) + '" alt="Logo" style="max-width:68px;max-height:60px;object-fit:contain">'
      : '<div style="width:52px;height:52px;border-radius:8px;background:' + esc(accent) + ';color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center">' + esc((brand.quotePrefix || "GE").slice(0, 3)) + '</div>';

    return (
      '<div class="pdf-hdr" style="border-bottom:3px solid ' + esc(accent) + '">' +
        '<div class="pdf-hdr-left">' +
          '<div class="pdf-logo">' + logo + '</div>' +
          '<div>' +
            '<div class="pdf-brand-name" style="color:' + esc(accent) + '">' + esc(brand.name) + '</div>' +
            (brand.tagline ? '<div class="pdf-brand-sub">' + esc(brand.tagline) + '</div>' : '') +
            '<div class="pdf-brand-contact">' + esc(brand.address) + (phones.length ? (' &bull; ' + esc(phones.join(" / "))) : '') + (web.length ? ('<br>' + esc(web.join(" &bull; "))) : '') + '</div>' +
            (brand.gstin ? '<div class="pdf-brand-gst">GSTIN: ' + esc(brand.gstin) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="pdf-doc-badge" style="background:' + esc(accent) + '">' + esc(docTitle) + '</div>' +
      '</div>'
    );
  }

  function renderItemVisual(it, calc, unit) {
    if (it.drawing && it.drawing.uploadedImageDataUrl) {
      return '<img src="' + esc(it.drawing.uploadedImageDataUrl) + '" style="width:100%;max-height:130px;object-fit:contain;display:block" alt="sketch">';
    }
    if (it.drawing && it.drawing.snapshotDataUrl) {
      return '<img src="' + esc(it.drawing.snapshotDataUrl) + '" style="width:100%;max-height:130px;object-fit:contain;display:block;border-radius:3px" alt="3D">';
    }
    return global.GajananDraw.render2DSvg(it, { calc: calc, unit: unit, compact: false });
  }

  function buildDocumentHtml(doc, opts) {
    var o = opts || {};
    var isInvoice = o.kind === "invoice";
    var settings = o.settings;
    var brand = settings.brands[doc.brandId] || settings.brands.ge;
    var accent = brand.accentColor || "#183B66";
    var showDrawings = isInvoice ? Boolean(o.showDrawings) : true;
    var items = Array.isArray(doc.items) ? doc.items : [];
    var t = global.GajananCalc.calculateDocumentTotals(items, {
      gstEnabled: doc.gstEnabled,
      gstRate: doc.gstRate,
      isInterState: doc.isInterState,
      roundOffGrandTotal: doc.roundOffGrandTotal,
      discountAmount: doc.discountAmount || 0,
      advancePct: doc.advancePct !== undefined ? doc.advancePct : 50
    });

    var docTitle = isInvoice
      ? (doc.invoiceType === "proforma_invoice" ? "PROFORMA INVOICE" : (doc.invoiceType === "estimate" ? "BILL / ESTIMATE" : "TAX INVOICE"))
      : "QUOTATION";

    var cs = doc.clientSnapshot || {};
    var pages = [];

    // ---- Optional Cover Letter Page (Quotes) ----
    if (!isInvoice && doc.showCoverLetter && settings.coverLetter) {
      var cl = settings.coverLetter;
      pages.push(
        '<div class="pdf-page">' +
          brandHeaderHtml(brand, "PROPOSAL") +
          '<div style="margin:26px 0 18px;display:flex;justify-content:space-between;font-size:12px">' +
            '<div><strong>To,</strong><br>' + esc(cs.name || "Valued Customer") + (cs.address ? ('<br>' + esc(cs.address)) : '') + (cs.phone ? ('<br>Mob: ' + esc(cs.phone)) : '') + '</div>' +
            '<div style="text-align:right"><strong>Ref. No.:</strong> ' + esc(doc.refNo) + '<br><strong>Date:</strong> ' + esc(GajananSchema.formatDisplayDate(doc.date)) + '</div>' +
          '</div>' +
          (doc.projectTitle ? '<div style="margin:14px 0;padding:8px 12px;background:#F1F5F9;border-left:4px solid ' + esc(accent) + ';font-size:12.5px"><strong>Subject:</strong> ' + esc(doc.projectTitle) + '</div>' : '') +
          '<div style="font-size:12.5px;line-height:1.75;color:#1E293B;margin-top:20px">' +
            '<p>' + esc(cl.salutation || "Dear Sir / Madam,") + '</p>' +
            (cl.bodyParagraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") +
            '<div style="margin:18px 0 28px;padding:12px 16px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:6px">' +
              '<strong>Enclosed in this Quotation:</strong>' +
              '<ol style="margin:6px 0 0;padding-left:18px"><li>Product-wise 2D / 3D drawings, dimensions &amp; specifications</li><li>Commercial summary &amp; GST breakdown</li>' + (doc.showWeightChart ? '<li>Jindal aluminum section weight chart (Cat. L-2008)</li>' : '') + '<li>Terms &amp; conditions</li></ol>' +
            '</div>' +
            '<p style="margin-top:38px">' + esc(cl.closing || "Warm regards,") + '</p>' +
            '<div style="margin-top:10px">' +
              (brand.signatureDataUrl ? '<img src="' + esc(brand.signatureDataUrl) + '" style="max-height:48px;object-fit:contain;display:block;margin-bottom:4px">' : '') +
              '<strong>' + esc(brand.signatoryName || brand.name) + '</strong><br>' +
              '<span style="font-size:11px;color:#475569">' + esc(brand.name) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // ---- Main Quotation / Invoice Page ----
    var metaRows = isInvoice
      ? '<div><span>Invoice No.</span><strong>' + esc(doc.invoiceNo) + '</strong></div>' +
        '<div><span>Invoice Date</span><strong>' + esc(GajananSchema.formatDisplayDate(doc.date)) + '</strong></div>' +
        '<div><span>Quote Ref.</span><strong>' + esc(doc.sourceQuoteRefNo || "—") + '</strong></div>' +
        '<div><span>PO / Delivery</span><strong>' + esc((doc.poNumber || "—") + (doc.deliveryDate ? (" / " + GajananSchema.formatDisplayDate(doc.deliveryDate)) : "")) + '</strong></div>'
      : '<div><span>Quote Ref. No.</span><strong>' + esc(doc.refNo) + '</strong></div>' +
        '<div><span>Date</span><strong>' + esc(GajananSchema.formatDisplayDate(doc.date)) + '</strong></div>' +
        '<div><span>Valid Until</span><strong>' + esc(GajananSchema.formatDisplayDate(doc.validUntil) || "30 Days") + '</strong></div>' +
        '<div><span>Prepared By</span><strong>' + esc(brand.signatoryName || "Authorized") + '</strong></div>';

    var tableRowsHtml = items.map(function (it, idx) {
      var unit = it.inputUnit || doc.defaultUnit || "ft";
      var c = global.GajananCalc.calculateLineItem(it, { defaultUnit: unit });
      var descHtml = c.descriptionText
        ? '<div class="pdf-desc-text">' + esc(c.descriptionText).replace(/\n/g, "<br>") + '</div>'
        : '';
      var optHtml = it.optionNote
        ? '<div class="pdf-opt-note"><em>Note / Alternate: ' + esc(it.optionNote) + '</em></div>'
        : '';
      var qtyCell = (c.pricingUnit === "sqft" || c.pricingUnit === "multi_sqft")
        ? ('<strong>' + c.computedAreaSqft.toFixed(2) + ' sq.ft.</strong>' + (c.qty > 1 ? ('<br><span class="pdf-muted">' + c.qty + ' Nos.</span>') : ''))
        : (c.pricingUnit === "rft"
          ? ('<strong>' + c.computedRft.toFixed(2) + ' Rft</strong>')
          : ('<strong>' + c.qty + ' ' + esc(c.unitLabel) + '</strong>'));
      var rateCell = (c.rate > 0 && !c.isManual)
        ? (global.GajananCalc.formatINR(c.rate) + '<br><span class="pdf-muted">/' + esc(c.unitLabel) + '</span>')
        : (c.isManual && c.rate > 0
          ? (global.GajananCalc.formatINR(c.rate) + '<br><span class="pdf-muted">agreed</span>')
          : '<span class="pdf-muted">—</span>');

      if (showDrawings) {
        return (
          '<tr class="pdf-item-row">' +
            '<td style="text-align:center;font-weight:700">' + (idx + 1) + '</td>' +
            '<td class="pdf-draw-cell">' + renderItemVisual(it, c, unit) + '</td>' +
            '<td>' +
              '<div class="pdf-item-title">' + esc(it.title || "Product") + (it.location ? (' <span class="pdf-loc">(' + esc(it.location) + ')</span>') : '') + '</div>' +
              '<div class="pdf-dim-line"><strong>Size:</strong> ' + esc(c.dimLabel) + (c.altDim ? (' <span class="pdf-muted">[' + esc(c.altDim) + ']</span>') : '') + '</div>' +
              (it.hsnSacCode ? '<div class="pdf-muted" style="font-size:9px">HSN/SAC: ' + esc(it.hsnSacCode) + '</div>' : '') +
              descHtml + optHtml +
            '</td>' +
            '<td style="text-align:right;white-space:nowrap">' + qtyCell + '</td>' +
            '<td style="text-align:right;white-space:nowrap">' + rateCell + '</td>' +
            '<td style="text-align:right;font-weight:700;white-space:nowrap">' + global.GajananCalc.formatINR(c.lineAmount) + '</td>' +
          '</tr>'
        );
      } else {
        return (
          '<tr class="pdf-item-row">' +
            '<td style="text-align:center;font-weight:700">' + (idx + 1) + '</td>' +
            '<td>' +
              '<div class="pdf-item-title">' + esc(it.title || "Product") + (it.location ? (' <span class="pdf-loc">(' + esc(it.location) + ')</span>') : '') + '</div>' +
              '<div class="pdf-dim-line"><strong>Size:</strong> ' + esc(c.dimLabel) + (c.altDim ? (' [' + esc(c.altDim) + ']') : '') + '</div>' +
              (it.hsnSacCode ? '<div class="pdf-muted" style="font-size:9px">HSN/SAC: ' + esc(it.hsnSacCode) + '</div>' : '') +
              descHtml +
            '</td>' +
            '<td style="text-align:right;white-space:nowrap">' + qtyCell + '</td>' +
            '<td style="text-align:right;white-space:nowrap">' + rateCell + '</td>' +
            '<td style="text-align:right;font-weight:700;white-space:nowrap">' + global.GajananCalc.formatINR(c.lineAmount) + '</td>' +
          '</tr>'
        );
      }
    }).join("");

    var bank = brand.bankDetails || {};
    var hasBank = Boolean(bank.bankName || bank.accountNumber || bank.ifsc || brand.upiId);
    var bankHtml = hasBank
      ? '<div class="pdf-bank">' +
          '<div class="pdf-bank-title">Bank &amp; Payment Details</div>' +
          (bank.accountName ? '<div><strong>A/c Name:</strong> ' + esc(bank.accountName) + '</div>' : '') +
          (bank.bankName ? '<div><strong>Bank:</strong> ' + esc(bank.bankName) + (bank.branch ? (' (' + esc(bank.branch) + ')') : '') + '</div>' : '') +
          (bank.accountNumber ? '<div><strong>A/c No.:</strong> ' + esc(bank.accountNumber) + '</div>' : '') +
          (bank.ifsc ? '<div><strong>IFSC:</strong> ' + esc(bank.ifsc) + '</div>' : '') +
          (brand.upiId ? '<div><strong>UPI ID:</strong> ' + esc(brand.upiId) + '</div>' : '') +
        '</div>'
      : '';

    var invPayBox = "";
    if (isInvoice) {
      var paid = Number(doc.amountPaid || 0);
      var bal = Math.max(0, global.GajananCalc.r2(t.grandTotal - paid));
      invPayBox =
        '<div class="pdf-sum-row"><span>Amount Received</span><strong style="color:#166534">' + global.GajananCalc.formatINR(paid) + '</strong></div>' +
        '<div class="pdf-sum-row"><span>Balance Due</span><strong style="color:' + (bal > 0.01 ? "#B91C1C" : "#166534") + '">' + global.GajananCalc.formatINR(bal) + '</strong></div>';
    } else if (t.advancePct > 0) {
      invPayBox =
        '<div class="pdf-sum-row"><span>Expected Advance (' + t.advancePct + '%)</span><strong>' + global.GajananCalc.formatINR(t.advanceAmount) + '</strong></div>';
    }

    var termsLines = Array.isArray(doc.customTerms) ? doc.customTerms : [];
    var compactTermsHtml = (!isInvoice && termsLines.length && termsLines.length <= 6 && !doc.showWeightChart)
      ? '<div class="pdf-terms-inline"><div class="pdf-bank-title">Terms &amp; Conditions</div><ul>' + termsLines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join("") + '</ul></div>'
      : '';

    var mainHeadCols = showDrawings
      ? '<th style="width:28px">#</th><th style="width:170px">2D / 3D Drawing</th><th>Product &amp; Description</th><th style="width:68px;text-align:right">Qty / Area</th><th style="width:70px;text-align:right">Rate</th><th style="width:82px;text-align:right">Amount (&#8377;)</th>'
      : '<th style="width:28px">#</th><th>Product, Dimensions &amp; Description</th><th style="width:74px;text-align:right">Qty / Area</th><th style="width:78px;text-align:right">Rate</th><th style="width:88px;text-align:right">Amount (&#8377;)</th>';

    pages.push(
      '<div class="pdf-page">' +
        brandHeaderHtml(brand, docTitle) +
        '<div class="pdf-meta-grid" style="border-color:' + esc(accent) + '33">' +
          '<div class="pdf-client-box">' +
            '<span class="pdf-sec-label">' + (isInvoice ? "BILLED TO" : "QUOTATION FOR") + '</span>' +
            '<div class="pdf-client-name">' + esc(cs.name || "Valued Customer") + '</div>' +
            (cs.address ? '<div>' + esc(cs.address) + '</div>' : '') +
            (cs.phone ? '<div>Mob: ' + esc(cs.phone) + '</div>' : '') +
            (cs.gstin ? '<div><strong>GSTIN:</strong> ' + esc(cs.gstin) + '</div>' : '') +
            (doc.placeOfSupply ? '<div>Place of Supply: ' + esc(doc.placeOfSupply) + '</div>' : '') +
          '</div>' +
          '<div class="pdf-doc-meta">' + metaRows + '</div>' +
        '</div>' +
        (doc.projectTitle ? '<div class="pdf-subject"><strong>Subject:</strong> ' + esc(doc.projectTitle) + '</div>' : '') +
        '<table class="pdf-table">' +
          '<thead><tr style="background:' + esc(accent) + '">' + mainHeadCols + '</tr></thead>' +
          '<tbody>' + tableRowsHtml + '</tbody>' +
        '</table>' +

        '<div class="pdf-bottom-grid">' +
          '<div class="pdf-bottom-left">' +
            '<div class="pdf-stats">' +
              (t.totalAreaSqft > 0 ? '<div><strong>Total Area:</strong> ' + t.totalAreaSqft.toFixed(2) + ' sq.ft.</div>' : '') +
              (t.totalRft > 0 ? '<div><strong>Total Length:</strong> ' + t.totalRft.toFixed(2) + ' Rft</div>' : '') +
              '<div><strong>Total Qty:</strong> ' + t.totalUnits + '</div>' +
            '</div>' +
            '<div class="pdf-words"><strong>Amount in words:</strong> ' + esc(global.GajananCalc.numberToWordsINR(t.grandTotal)) + '</div>' +
            (doc.notes ? '<div class="pdf-notes"><strong>Note:</strong> ' + esc(doc.notes) + '</div>' : '') +
            bankHtml +
            compactTermsHtml +
          '</div>' +
          '<div class="pdf-summary-box">' +
            '<div class="pdf-sum-row"><span>Sub Total</span><strong>' + global.GajananCalc.formatINR(t.basicValue) + '</strong></div>' +
            (t.discountTotal > 0 ? '<div class="pdf-sum-row" style="color:#B91C1C"><span>Discount</span><strong>−' + global.GajananCalc.formatINR(t.discountTotal) + '</strong></div>' : '') +
            (t.discountTotal > 0 ? '<div class="pdf-sum-row"><span>Taxable Value</span><strong>' + global.GajananCalc.formatINR(t.taxableValue) + '</strong></div>' : '') +
            (doc.gstEnabled
              ? (doc.isInterState
                  ? '<div class="pdf-sum-row"><span>IGST @ ' + doc.gstRate + '%</span><strong>' + global.GajananCalc.formatINR(t.igstAmount) + '</strong></div>'
                  : '<div class="pdf-sum-row"><span>CGST @ ' + (doc.gstRate / 2) + '%</span><strong>' + global.GajananCalc.formatINR(t.cgstAmount) + '</strong></div>' +
                    '<div class="pdf-sum-row"><span>SGST @ ' + (doc.gstRate / 2) + '%</span><strong>' + global.GajananCalc.formatINR(t.sgstAmount) + '</strong></div>')
              : '') +
            (Math.abs(t.roundOff) > 0.001 ? '<div class="pdf-sum-row"><span>Round Off</span><strong>' + (t.roundOff > 0 ? "+" : "") + global.GajananCalc.formatINR(t.roundOff) + '</strong></div>' : '') +
            '<div class="pdf-sum-grand" style="background:' + esc(accent) + '"><span>' + (doc.gstEnabled ? "GRAND TOTAL" : "TOTAL AMOUNT") + '</span><span>' + global.GajananCalc.formatINR(t.grandTotal) + '</span></div>' +
            invPayBox +
          '</div>' +
        '</div>' +

        '<div class="pdf-sign-row">' +
          '<div class="pdf-sign-box"><div class="pdf-sign-space"></div><div class="pdf-sign-line">Customer Signature</div></div>' +
          '<div class="pdf-sign-box" style="text-align:right">' +
            '<div class="pdf-sign-for">For <strong>' + esc(brand.name) + '</strong></div>' +
            '<div class="pdf-sign-space">' + (brand.signatureDataUrl ? '<img src="' + esc(brand.signatureDataUrl) + '" style="max-height:46px;object-fit:contain" alt="Sign">' : '') + '</div>' +
            '<div class="pdf-sign-line">' + esc(brand.signatoryName || "Authorized Signatory") + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    // ---- Optional Terms & Weight Chart Page (for longer quotes / BOQs) ----
    if (!isInvoice && (doc.showWeightChart || termsLines.length > 6)) {
      var wcRows = (o.weightChart || []).map(function (r, idx) {
        return '<tr><td>' + (idx + 1) + '</td><td>' + esc(r.item) + '</td><td>' + esc(r.sizeMm) + '</td><td>' + esc(r.weightKgPerM) + ' kg/m</td><td>' + esc(r.code) + ' (p.' + esc(r.page) + ')</td></tr>';
      }).join("");
      pages.push(
        '<div class="pdf-page">' +
          brandHeaderHtml(brand, "TERMS & SPECS") +
          (doc.showWeightChart && wcRows
            ? '<div style="margin:14px 0"><h3 style="font-size:12.5px;color:' + esc(accent) + ';margin:0 0 6px">Weight Chart — Jindal Make Aluminum Sections (Catalogue No. L-2008)</h3><table class="pdf-table"><thead><tr style="background:' + esc(accent) + '"><th>#</th><th>Item</th><th>Size (mm)</th><th>Weight</th><th>Code</th></tr></thead><tbody>' + wcRows + '</tbody></table></div>'
            : '') +
          (termsLines.length
            ? '<div style="margin:16px 0"><h3 style="font-size:12.5px;color:' + esc(accent) + ';margin:0 0 8px">Terms &amp; Conditions</h3><ul style="font-size:11.5px;line-height:1.7;padding-left:18px;margin:0">' + termsLines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join("") + '</ul></div>'
            : '') +
          '<div class="pdf-sign-row" style="margin-top:36px">' +
            '<div class="pdf-sign-box"><div class="pdf-sign-space"></div><div class="pdf-sign-line">Client Acceptance</div></div>' +
            '<div class="pdf-sign-box" style="text-align:right"><div class="pdf-sign-for">For <strong>' + esc(brand.name) + '</strong></div><div class="pdf-sign-space">' + (brand.signatureDataUrl ? '<img src="' + esc(brand.signatureDataUrl) + '" style="max-height:46px;object-fit:contain">' : '') + '</div><div class="pdf-sign-line">' + esc(brand.signatoryName || "Authorized Signatory") + '</div></div>' +
          '</div>' +
        '</div>'
      );
    }

    return pages.join("");
  }

  function wrapStandalonePrintHtml(innerPagesHtml, title) {
    return (
      '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + esc(title) + '</title>' +
      '<style>' + getPrintCss() + ' body{margin:0;padding:0;background:#fff;}</style></head>' +
      '<body>' + innerPagesHtml + '</body></html>'
    );
  }

  function getPrintCss() {
    return (
      '@page{size:A4;margin:10mm;}' +
      '.pdf-page{width:190mm;min-height:265mm;margin:0 auto;padding:8mm;background:#fff;color:#0F172A;font-family:"Noto Sans","Roboto",-apple-system,sans-serif;font-size:11px;line-height:1.4;box-sizing:border-box;page-break-after:always;position:relative;}' +
      '.pdf-page:last-child{page-break-after:auto;}' +
      '.pdf-hdr{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding-bottom:8px;margin-bottom:10px;}' +
      '.pdf-hdr-left{display:flex;align-items:flex-start;gap:10px;min-width:0;flex:1;}' +
      '.pdf-logo{flex-shrink:0;}' +
      '.pdf-brand-name{font-size:18px;font-weight:800;line-height:1.15;}' +
      '.pdf-brand-sub{font-size:9.5px;color:#334155;margin-top:2px;}' +
      '.pdf-brand-contact{font-size:9.5px;color:#475569;margin-top:3px;}' +
      '.pdf-brand-gst{font-size:9.5px;font-weight:700;color:#0F172A;margin-top:2px;}' +
      '.pdf-doc-badge{color:#fff;font-size:11px;font-weight:800;padding:6px 12px;border-radius:4px;white-space:nowrap;letter-spacing:0.05em;}' +
      '.pdf-meta-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:10px;border:1px solid #CBD5E1;border-radius:5px;padding:8px 10px;margin-bottom:8px;background:#F8FAFC;}' +
      '.pdf-sec-label{font-size:9px;font-weight:800;color:#64748B;letter-spacing:0.06em;}' +
      '.pdf-client-name{font-size:12.5px;font-weight:800;color:#0F172A;margin:1px 0 2px;}' +
      '.pdf-client-box{font-size:10px;color:#334155;}' +
      '.pdf-doc-meta{display:grid;grid-template-columns:1fr 1fr;gap:5px 10px;font-size:9.5px;}' +
      '.pdf-doc-meta div{display:flex;flex-direction:column;}' +
      '.pdf-doc-meta span{color:#64748B;font-size:8.5px;text-transform:uppercase;}' +
      '.pdf-subject{font-size:11px;margin:6px 0 8px;padding:5px 8px;background:#F1F5F9;border-radius:3px;}' +
      '.pdf-table{width:100%;border-collapse:collapse;font-size:10px;margin-bottom:10px;}' +
      '.pdf-table th{color:#fff;padding:6px 6px;text-align:left;font-size:9.5px;}' +
      '.pdf-table td{border:1px solid #CBD5E1;padding:6px;vertical-align:top;}' +
      '.pdf-item-row{page-break-inside:avoid;}' +
      '.pdf-draw-cell{padding:4px !important;background:#fff;width:168px;}' +
      '.pdf-item-title{font-size:11px;font-weight:800;color:#0F172A;}' +
      '.pdf-loc{font-weight:600;color:#475569;font-size:9.5px;}' +
      '.pdf-dim-line{font-size:10px;color:#183B66;margin:2px 0;}' +
      '.pdf-desc-text{font-size:9.5px;color:#334155;margin-top:3px;}' +
      '.pdf-opt-note{font-size:9px;color:#0F515B;margin-top:3px;}' +
      '.pdf-muted{color:#64748B;font-size:9px;}' +
      '.pdf-bottom-grid{display:grid;grid-template-columns:1.25fr 0.95fr;gap:12px;align-items:start;page-break-inside:avoid;}' +
      '.pdf-stats{display:flex;flex-wrap:wrap;gap:10px;font-size:9.5px;background:#F1F5F9;padding:5px 8px;border-radius:4px;margin-bottom:6px;}' +
      '.pdf-words{font-size:9.5px;color:#0F172A;margin-bottom:6px;padding:4px 0;border-bottom:1px dashed #CBD5E1;}' +
      '.pdf-notes{font-size:9.5px;color:#334155;margin-bottom:6px;}' +
      '.pdf-bank,.pdf-terms-inline{font-size:9px;color:#334155;border:1px solid #E2E8F0;border-radius:4px;padding:6px 8px;margin-top:6px;background:#FAFBFD;}' +
      '.pdf-bank-title{font-weight:800;color:#183B66;margin-bottom:3px;font-size:9.5px;}' +
      '.pdf-terms-inline ul{margin:0;padding-left:14px;line-height:1.45;}' +
      '.pdf-summary-box{border:1px solid #CBD5E1;border-radius:5px;overflow:hidden;font-size:10.5px;}' +
      '.pdf-sum-row{display:flex;justify-content:space-between;padding:5px 9px;border-bottom:1px solid #E2E8F0;}' +
      '.pdf-sum-grand{display:flex;justify-content:space-between;padding:7px 9px;color:#fff;font-size:12px;font-weight:800;}' +
      '.pdf-sign-row{display:flex;justify-content:space-between;gap:24px;margin-top:24px;page-break-inside:avoid;}' +
      '.pdf-sign-box{width:190px;font-size:10px;}' +
      '.pdf-sign-for{font-size:9.5px;color:#334155;}' +
      '.pdf-sign-space{height:48px;display:flex;align-items:flex-end;justify-content:flex-end;}' +
      '.pdf-sign-line{border-top:1px solid #475569;padding-top:3px;text-align:center;font-weight:700;color:#334155;}'
    );
  }

  /**
   * Native Capacitor 9 PDF Export / Share bridge with safe browser Print fallback.
   */
  async function exportOrPrintPdf(innerPagesHtml, fileBaseName) {
    var safeName = String(fileBaseName || "gajanan-document").replace(/[^A-Za-z0-9_-]/g, "_");
    var cap = global.Capacitor;
    var isNative = Boolean(cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform());
    if (isNative && cap.Plugins && cap.Plugins.PdfGenerator) {
      try {
        var fullHtml = wrapStandalonePrintHtml(innerPagesHtml, safeName);
        var pdfRes = await cap.Plugins.PdfGenerator.generateFromHtml({
          html: fullHtml,
          fileName: safeName + ".pdf",
          pageSize: "A4",
          orientation: "PORTRAIT",
          timeout: 30000
        });
        var rawPath = pdfRes && pdfRes.path;
        var targetUri = rawPath
          ? (/^file:\/\//i.test(rawPath) ? rawPath : ("file://" + rawPath))
          : "";
        if (targetUri && cap.Plugins.Share) {
          await cap.Plugins.Share.share({
            title: safeName,
            files: [targetUri],
            dialogTitle: "Share PDF"
          });
          return { mode: "native_share", uri: targetUri };
        }
        return { mode: "native_pdf", uri: targetUri };
      } catch (err) {
        console.warn("Native PDF plugin fallback:", err);
      }
    }
    // Browser / WebView Print fallback
    var host = document.getElementById("pdfPrintHost");
    if (host) {
      host.innerHTML = innerPagesHtml;
      setTimeout(function () { global.print(); }, 120);
      return { mode: "print" };
    }
    return { mode: "none" };
  }

  function downloadHtmlDoc(innerPagesHtml, fileBaseName) {
    var safeName = String(fileBaseName || "gajanan-document").replace(/[^A-Za-z0-9_-]/g, "_");
    var blob = new Blob([wrapStandalonePrintHtml(innerPagesHtml, safeName)], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = safeName + ".html";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  if (typeof document !== "undefined" && !document.getElementById("gjPdfCssTag")) {
    var st = document.createElement("style");
    st.id = "gjPdfCssTag";
    st.textContent = getPrintCss();
    document.head.appendChild(st);
  }

  global.GajananPdf = {
    getPrintCss: getPrintCss,
    buildDocumentHtml: buildDocumentHtml,
    exportOrPrintPdf: exportOrPrintPdf,
    downloadHtmlDoc: downloadHtmlDoc
  };
})(window);
