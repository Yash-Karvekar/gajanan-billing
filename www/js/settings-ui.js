(function (global) {
  "use strict";

  var currentSettings = null;
  var editingBrandId = "ge";
  var toastTimer = null;

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    var el = byId("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2400);
  }

  function applyAccentColor(hex) {
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex || "")) return;
    document.documentElement.style.setProperty("--brand", hex);
  }

  function updateTopBar() {
    var active = currentSettings.brands[currentSettings.activeBrandId];
    byId("topBrandName").textContent = active.name;
    var unitLabel = currentSettings.defaults.dimensionUnit === "mm" ? "mm" : "ft/in";
    var gstLabel = currentSettings.defaults.gstEnabled ? (currentSettings.defaults.gstRate + "% GST") : "Non-GST";
    byId("topBrandSub").textContent = "Unit: " + unitLabel + " • " + gstLabel;
    applyAccentColor(active.accentColor);
  }

  function renderBrandCards() {
    var container = byId("brandCards");
    var html = ["ge", "ga"].map(function (bid) {
      var b = currentSettings.brands[bid];
      var selected = currentSettings.activeBrandId === bid;
      return (
        '<button type="button" class="brand-card' + (selected ? ' selected' : '') + '" data-brand-id="' + bid + '">' +
          '<div class="brand-card-top">' +
            '<span class="brand-card-name">' + esc(b.name) + '</span>' +
            '<span class="brand-swatch" style="background:' + esc(b.accentColor) + '"></span>' +
          '</div>' +
          '<div class="brand-card-meta">' +
            'Prefix: ' + esc(b.quotePrefix) + ' / ' + esc(b.invoicePrefix) +
            (selected ? ' &bull; <strong>Active</strong>' : ' &bull; Tap to activate') +
          '</div>' +
        '</button>'
      );
    }).join("");
    container.innerHTML = html;

    Array.prototype.forEach.call(container.querySelectorAll(".brand-card"), function (btn) {
      btn.addEventListener("click", function () {
        var bid = btn.getAttribute("data-brand-id");
        // Save current form edits into editingBrandId before switching
        collectBrandFieldsInto(currentSettings.brands[editingBrandId]);
        currentSettings.activeBrandId = bid;
        editingBrandId = bid;
        renderBrandCards();
        populateBrandForm(bid);
        renderLetterheadPreview();
        renderNumberingPreview();
        updateTopBar();
        showToast("Switched active letterhead to " + currentSettings.brands[bid].name);
      });
    });
  }

  function populateBrandForm(bid) {
    var b = currentSettings.brands[bid];
    byId("editingBrandLabel").textContent = b.name;
    byId("b_name").value = b.name || "";
    byId("b_tagline").value = b.tagline || "";
    byId("b_address").value = b.address || "";
    byId("b_calling").value = b.phoneCalling || "";
    byId("b_whatsapp").value = b.phoneWhatsapp || "";
    byId("b_landline").value = b.landline || "";
    byId("b_email").value = b.email || "";
    byId("b_website").value = b.website || "";
    byId("b_gstin").value = b.gstin || "";
    byId("b_payee").value = b.chequePayee || "";
    byId("b_signatory").value = b.signatoryName || "";
    byId("b_accent").value = b.accentColor || "#1E3A5F";

    var bk = b.bankDetails || {};
    byId("bk_accName").value = bk.accountName || "";
    byId("bk_bankName").value = bk.bankName || "";
    byId("bk_accNo").value = bk.accountNumber || "";
    byId("bk_ifsc").value = bk.ifsc || "";
    byId("bk_branch").value = bk.branch || "";
    byId("bk_upi").value = b.upiId || "";

    byId("num_quotePrefix").value = b.quotePrefix || "";
    byId("num_proformaPrefix").value = b.proformaPrefix || "";
    byId("num_invoicePrefix").value = b.invoicePrefix || "";

    var cnt = currentSettings.numbering.counters[bid];
    byId("cnt_quote").value = cnt.quote;
    byId("cnt_proforma").value = cnt.proforma;
    byId("cnt_invoice").value = cnt.invoice;
    byId("cnt_receipt").value = cnt.receipt;

    renderUploadPreviews(b);
  }

  function collectBrandFieldsInto(b) {
    b.name = byId("b_name").value.trim() || b.name;
    b.tagline = byId("b_tagline").value.trim();
    b.address = byId("b_address").value.trim();
    b.phoneCalling = byId("b_calling").value.trim();
    b.phoneWhatsapp = byId("b_whatsapp").value.trim();
    b.landline = byId("b_landline").value.trim();
    b.email = byId("b_email").value.trim();
    b.website = byId("b_website").value.trim();
    b.gstin = byId("b_gstin").value.trim().toUpperCase();
    b.chequePayee = byId("b_payee").value.trim();
    b.signatoryName = byId("b_signatory").value.trim();
    b.accentColor = byId("b_accent").value || "#1E3A5F";

    b.bankDetails = {
      accountName: byId("bk_accName").value.trim(),
      bankName: byId("bk_bankName").value.trim(),
      accountNumber: byId("bk_accNo").value.trim(),
      ifsc: byId("bk_ifsc").value.trim().toUpperCase(),
      branch: byId("bk_branch").value.trim()
    };
    b.upiId = byId("bk_upi").value.trim();

    b.quotePrefix = byId("num_quotePrefix").value.trim().toUpperCase() || (b.id === "ga" ? "GA" : "GE");
    b.proformaPrefix = byId("num_proformaPrefix").value.trim().toUpperCase() || (b.quotePrefix + "-PI");
    b.invoicePrefix = byId("num_invoicePrefix").value.trim().toUpperCase() || (b.quotePrefix + "-INV");

    currentSettings.numbering.counters[b.id] = {
      quote: Math.max(1, parseInt(byId("cnt_quote").value, 10) || 1),
      proforma: Math.max(1, parseInt(byId("cnt_proforma").value, 10) || 1),
      invoice: Math.max(1, parseInt(byId("cnt_invoice").value, 10) || 1),
      receipt: Math.max(1, parseInt(byId("cnt_receipt").value, 10) || 1)
    };
  }

  function populateGlobalDefaults() {
    var d = currentSettings.defaults;
    byId("unitFtBtn").classList.toggle("active", d.dimensionUnit === "ft");
    byId("unitMmBtn").classList.toggle("active", d.dimensionUnit === "mm");
    byId("d_gstEnabled").checked = Boolean(d.gstEnabled);
    byId("d_gstRate").value = d.gstRate;
    byId("d_validity").value = d.quoteValidityDays;
    byId("d_advance").value = d.defaultAdvancePct;
    byId("d_delivery").value = d.deliveryDays;
    byId("d_jurisdiction").value = d.jurisdiction || "Kolhapur";
    byId("d_hsn").value = d.defaultHsnSac || "";
    byId("d_coverLetter").checked = Boolean(d.includeCoverLetter);
    byId("d_weightChart").checked = Boolean(d.includeWeightChart);
    byId("d_drawOnInv").checked = Boolean(d.showDrawingsOnInvoice);
    byId("d_roundOff").checked = Boolean(d.roundOffGrandTotal);

    var n = currentSettings.numbering;
    byId("num_quoteFormat").value = n.quoteFormat;
    byId("num_proformaFormat").value = n.proformaFormat;
    byId("num_invoiceFormat").value = n.invoiceFormat;
    byId("num_padding").value = n.seqPadding;
  }

  function collectGlobalDefaults() {
    var d = currentSettings.defaults;
    d.gstEnabled = byId("d_gstEnabled").checked;
    d.gstRate = Math.min(100, Math.max(0, parseFloat(byId("d_gstRate").value) || 0));
    d.quoteValidityDays = Math.max(1, parseInt(byId("d_validity").value, 10) || 30);
    d.defaultAdvancePct = Math.min(100, Math.max(0, parseFloat(byId("d_advance").value) || 0));
    d.deliveryDays = Math.max(1, parseInt(byId("d_delivery").value, 10) || 30);
    d.jurisdiction = byId("d_jurisdiction").value.trim() || "Kolhapur";
    d.defaultHsnSac = byId("d_hsn").value.trim();
    d.includeCoverLetter = byId("d_coverLetter").checked;
    d.includeWeightChart = byId("d_weightChart").checked;
    d.showDrawingsOnInvoice = byId("d_drawOnInv").checked;
    d.roundOffGrandTotal = byId("d_roundOff").checked;

    var n = currentSettings.numbering;
    n.quoteFormat = byId("num_quoteFormat").value.trim() || "{PREFIX}/{CLIENT_CODE}/QUOT/{SEQ}";
    n.proformaFormat = byId("num_proformaFormat").value.trim() || "{PREFIX}/{FY}/{SEQ}";
    n.invoiceFormat = byId("num_invoiceFormat").value.trim() || "{PREFIX}/{FY}/{SEQ}";
    n.seqPadding = Math.min(6, Math.max(1, parseInt(byId("num_padding").value, 10) || 2));
  }

  function renderUploadPreviews(b) {
    var logoEl = byId("logoPreviewBox");
    if (b.logoDataUrl) {
      logoEl.innerHTML = '<img src="' + esc(b.logoDataUrl) + '" alt="Logo">';
    } else {
      logoEl.textContent = "No logo uploaded";
    }
    var sigEl = byId("sigPreviewBox");
    if (b.signatureDataUrl) {
      sigEl.innerHTML = '<img src="' + esc(b.signatureDataUrl) + '" alt="Signature">';
    } else {
      sigEl.textContent = "No signature uploaded";
    }
  }

  function renderLetterheadPreview() {
    var b = currentSettings.brands[editingBrandId];
    var box = byId("lhPreview");
    box.style.borderTopColor = b.accentColor || "#1E3A5F";
    var logoHtml = b.logoDataUrl
      ? '<img src="' + esc(b.logoDataUrl) + '" alt="Logo">'
      : esc((b.quotePrefix || "GE").slice(0, 3));
    var phones = [];
    if (b.phoneCalling) phones.push("Mob: " + b.phoneCalling);
    if (b.phoneWhatsapp && b.phoneWhatsapp !== b.phoneCalling) phones.push("WhatsApp: " + b.phoneWhatsapp);
    if (b.landline) phones.push("Ph: " + b.landline);
    var extra = [];
    if (b.gstin) extra.push("GSTIN: " + b.gstin);
    if (b.upiId) extra.push("UPI: " + b.upiId);
    box.innerHTML =
      '<div class="lh-logo-box">' + logoHtml + '</div>' +
      '<div class="lh-text">' +
        '<div class="lh-name" style="color:' + esc(b.accentColor) + '">' + esc(b.name) + '</div>' +
        '<div class="lh-tagline">' + esc(b.tagline) + '</div>' +
        '<div class="lh-contact">' + esc(b.address) + (phones.length ? '<br>' + esc(phones.join(" | ")) : '') + '</div>' +
        (extra.length ? '<div class="lh-gst">' + esc(extra.join(" • ")) + '</div>' : '<div class="lh-contact"><em>GSTIN / Bank / UPI blank (editable below)</em></div>') +
      '</div>';
  }

  function renderNumberingPreview() {
    var b = currentSettings.brands[editingBrandId];
    var n = currentSettings.numbering;
    var c = n.counters[editingBrandId];
    var today = GajananSchema.todayYmd();
    var qSample = GajananSchema.formatDocNumber(n.quoteFormat, {
      prefix: b.quotePrefix, clientCode: "APPLE", seq: c.quote, seqPadding: n.seqPadding, dateStr: today
    });
    var piSample = GajananSchema.formatDocNumber(n.proformaFormat, {
      prefix: b.proformaPrefix, clientCode: "APPLE", seq: c.proforma, seqPadding: n.seqPadding, dateStr: today
    });
    var invSample = GajananSchema.formatDocNumber(n.invoiceFormat, {
      prefix: b.invoicePrefix, clientCode: "APPLE", seq: c.invoice, seqPadding: n.seqPadding, dateStr: today
    });
    var rcpSample = GajananSchema.formatDocNumber(n.receiptFormat, {
      prefix: "RCP", clientCode: "APPLE", seq: c.receipt, seqPadding: n.seqPadding, dateStr: today
    });
    byId("numPreviewBox").innerHTML =
      '<div class="preview-line"><span>Financial Year</span><span>' + esc(GajananSchema.getIndianFY(today)) + '</span></div>' +
      '<div class="preview-line"><span>Next Quote</span><span>' + esc(qSample) + '</span></div>' +
      '<div class="preview-line"><span>Next Proforma</span><span>' + esc(piSample) + '</span></div>' +
      '<div class="preview-line"><span>Next Invoice</span><span>' + esc(invSample) + '</span></div>' +
      '<div class="preview-line"><span>Next Receipt</span><span>' + esc(rcpSample) + '</span></div>';
  }

  function compressImageFile(file, maxDim) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error("No file selected"));
      if (file.size > 5 * 1024 * 1024) return reject(new Error("Image exceeds 5 MB limit"));
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("Could not read image")); };
      reader.onload = function (evt) {
        var img = new Image();
        img.onerror = function () { reject(new Error("Unsupported image format")); };
        img.onload = function () {
          var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          var isPng = file.type === "image/png" || file.type === "image/webp";
          var url = isPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.84);
          if (url.length > 300000 && isPng) {
            // Re-encode with white background if PNG is unexpectedly heavy
            ctx.globalCompositeOperation = "destination-over";
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(0, 0, w, h);
            url = canvas.toDataURL("image/jpeg", 0.82);
          }
          resolve(url);
        };
        img.src = evt.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function renderSeedCatalogs() {
    var specs = await GajananDB.getAll("specs");
    var rates = await GajananDB.getAll("rateCard");
    var wc = await GajananDB.getAll("weightChart");
    var terms = await GajananDB.getAll("terms");

    byId("cntSpecs").textContent = specs.length;
    byId("cntRates").textContent = rates.length;
    byId("cntWeight").textContent = wc.length;
    byId("cntTerms").textContent = terms.length;

    byId("specsList").innerHTML = specs.map(function (sp) {
      return (
        '<div class="spec-item">' +
          '<div><strong>' + esc(sp.label) + '</strong><small>[' + esc(sp.group) + '] ' + esc(sp.value) + '</small></div>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del-spec="' + esc(sp.id) + '">Del</button>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(byId("specsList").querySelectorAll("[data-del-spec]"), function (btn) {
      btn.addEventListener("click", async function () {
        await GajananDB.remove("specs", btn.getAttribute("data-del-spec"));
        await renderSeedCatalogs();
        await refreshStatusStrip();
        showToast("Spec preset removed");
      });
    });

    byId("ratesTableBody").innerHTML = rates.map(function (r) {
      var splitNote = (r.materialRate || r.labourRate)
        ? ("Mat ₹" + r.materialRate + " + Lab ₹" + r.labourRate)
        : "—";
      return (
        "<tr>" +
          "<td><strong>" + esc(r.item) + "</strong></td>" +
          "<td>" + esc(r.unit) + "</td>" +
          "<td>₹" + esc(r.rate) + "</td>" +
          "<td>" + esc(splitNote) + "</td>" +
        "</tr>"
      );
    }).join("");

    byId("weightTableBody").innerHTML = wc.map(function (row) {
      return (
        "<tr>" +
          "<td><strong>" + esc(row.item) + "</strong></td>" +
          "<td>" + esc(row.sizeMm) + "</td>" +
          "<td>" + esc(row.weightKgPerM) + " kg/m</td>" +
          "<td>" + esc(row.code) + " (p." + esc(row.page) + ")</td>" +
        "</tr>"
      );
    }).join("");

    byId("termsList").innerHTML = terms.map(function (t) {
      return (
        '<div style="border:1px solid var(--border-light);border-radius:6px;padding:8px 10px;margin-bottom:8px;background:#FAFBFD">' +
          '<div style="font-weight:700;font-size:12.5px;margin-bottom:4px">' + esc(t.name) + '</div>' +
          '<ul style="margin:0;padding-left:18px;font-size:11.5px;color:#334155">' +
            t.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") +
          "</ul>" +
        "</div>"
      );
    }).join("");
  }

  async function refreshStatusStrip() {
    var info = await GajananDB.getInfo();
    var modeText = info.mode === "indexeddb" ? "IndexedDB (Offline)" : "localStorage Fallback";
    byId("storageBadge").textContent = modeText;
    byId("storageBadge").className = "badge " + (info.mode === "indexeddb" ? "badge-ok" : "badge-warn");
    byId("storageMetaText").textContent =
      "Schema v" + info.schemaVersion +
      " • Specs: " + info.counts.specs +
      " • Rates: " + info.counts.rateCard +
      " • Quotes: " + info.counts.quotations +
      " • Invoices: " + info.counts.invoices;
  }

  async function saveAllSettings() {
    collectBrandFieldsInto(currentSettings.brands[editingBrandId]);
    collectGlobalDefaults();
    await GajananDB.saveSettings(currentSettings);
    renderBrandCards();
    renderLetterheadPreview();
    renderNumberingPreview();
    updateTopBar();
    await refreshStatusStrip();
    if (global.GajananQuoteUI && global.GajananQuoteUI.refresh) await global.GajananQuoteUI.refresh();
    showToast("Settings saved offline");
  }

  async function runSelfTest() {
    var results = [];
    // 1. Validate exported live state
    var full = await GajananDB.exportAll();
    var v = GajananSchema.validateState(full);
    results.push({
      name: "JSON Schema v1 Validation",
      ok: v.valid,
      detail: v.valid ? "All required objects, brand profiles & counters passed." : v.errors.join("; ")
    });

    // 2. Indian FY check
    var fy1 = GajananSchema.getIndianFY("2026-12-29");
    var fy2 = GajananSchema.getIndianFY("2026-02-15");
    results.push({
      name: "Indian Financial Year Rollover",
      ok: fy1 === "2026-27" && fy2 === "2025-26",
      detail: "Dec 2026 → " + fy1 + " | Feb 2026 → " + fy2
    });

    // 3. Number formatting check (matching user sample GE/APPLE/QUOT/03)
    var numTest = GajananSchema.formatDocNumber("{PREFIX}/{CLIENT_CODE}/QUOT/{SEQ}", {
      prefix: "GE", clientCode: "Apple Hospitals", seq: 3, seqPadding: 2, dateStr: "2026-12-29"
    });
    results.push({
      name: "Ref. No. Formatter",
      ok: numTest === "GE/APPLEHOS/QUOT/03",
      detail: "Output: " + numTest
    });

    // 4. Storage write / read / delete probe
    var probeOk = false;
    var probeErr = "";
    try {
      probeOk = await GajananDB.probeReadWrite();
    } catch (e) {
      probeErr = e.message;
    }
    var info = await GajananDB.getInfo();
    results.push({
      name: "Offline Storage Round-Trip (" + info.mode + ")",
      ok: probeOk,
      detail: probeOk ? "Write → Read → Delete verified cleanly." : ("Failed: " + probeErr)
    });

    // 5. Dual brands & Jindal L-2008 chart check
    var bothBrands = Boolean(full.settings.brands.ge && full.settings.brands.ga);
    var wcOk = Array.isArray(full.weightChart) && full.weightChart.length >= 5;
    results.push({
      name: "Brand Profiles & Jindal L-2008 Seed",
      ok: bothBrands && wcOk,
      detail: "Brands: GE + GA | Weight chart rows: " + full.weightChart.length + " | Rate rows: " + full.rateCard.length
    });

    var container = byId("selfTestResults");
    container.innerHTML = results.map(function (r) {
      return (
        '<div class="test-row">' +
          '<div><strong>' + esc(r.name) + '</strong><div style="color:var(--text-muted);font-size:11px">' + esc(r.detail) + '</div></div>' +
          '<span class="badge ' + (r.ok ? 'badge-ok' : 'badge-err') + '">' + (r.ok ? 'PASS' : 'FAIL') + '</span>' +
        '</div>'
      );
    }).join("");

    var allPassed = results.every(function (r) { return r.ok; });
    showToast(allPassed ? "Step 1 verification: 5/5 passed" : "Some checks failed — inspect results");
  }

  async function inspectLiveJson() {
    var full = await GajananDB.exportAll();
    var viewer = byId("jsonInspector");
    viewer.textContent = JSON.stringify(full, null, 2);
    viewer.style.display = "block";
  }

  async function downloadBackupJson() {
    collectBrandFieldsInto(currentSettings.brands[editingBrandId]);
    collectGlobalDefaults();
    await GajananDB.saveSettings(currentSettings);
    await GajananDB.markBackupDone();
    var full = await GajananDB.exportAll();
    var blob = new Blob([JSON.stringify(full, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gajanan-billing-backup-" + GajananSchema.todayYmd() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 500);
    showToast("Backup JSON downloaded");
  }

  function wireEvents() {
    // Bottom tab navigation (decoupled via GajananApp.switchTab)
    function switchTab(target) {
      Array.prototype.forEach.call(document.querySelectorAll(".nav-btn"), function (b) {
        b.classList.toggle("active", b.getAttribute("data-tab") === target);
      });
      Array.prototype.forEach.call(document.querySelectorAll(".tab-panel"), function (p) {
        p.classList.toggle("active", p.id === "tab-" + target);
      });
      if (target === "new" && global.GajananQuoteUI) {
        global.GajananQuoteUI.redraw3dIfActive();
      }
      if (target === "quotes" && global.GajananQuoteUI) {
        global.GajananQuoteUI.renderQuotesRegister();
      }
      window.scrollTo(0, 0);
    }
    global.GajananApp = { switchTab: switchTab };

    Array.prototype.forEach.call(document.querySelectorAll(".nav-btn"), function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    // Save buttons
    byId("saveSettingsBtn").addEventListener("click", saveAllSettings);
    byId("saveSettingsBtnBottom").addEventListener("click", saveAllSettings);

    // Dual unit toggle
    byId("unitFtBtn").addEventListener("click", function () {
      currentSettings.defaults.dimensionUnit = "ft";
      byId("unitFtBtn").classList.add("active");
      byId("unitMmBtn").classList.remove("active");
      updateTopBar();
    });
    byId("unitMmBtn").addEventListener("click", function () {
      currentSettings.defaults.dimensionUnit = "mm";
      byId("unitMmBtn").classList.add("active");
      byId("unitFtBtn").classList.remove("active");
      updateTopBar();
    });

    // Live preview updates on edit
    [
      "b_name", "b_tagline", "b_address", "b_calling", "b_whatsapp", "b_landline",
      "b_gstin", "bk_upi", "b_accent", "num_quotePrefix", "num_proformaPrefix",
      "num_invoicePrefix", "num_quoteFormat", "num_proformaFormat", "num_invoiceFormat",
      "num_padding", "cnt_quote", "cnt_proforma", "cnt_invoice", "cnt_receipt"
    ].forEach(function (id) {
      byId(id).addEventListener("input", function () {
        collectBrandFieldsInto(currentSettings.brands[editingBrandId]);
        collectGlobalDefaults();
        renderLetterheadPreview();
        renderNumberingPreview();
        if (id === "b_accent" && editingBrandId === currentSettings.activeBrandId) {
          applyAccentColor(currentSettings.brands[editingBrandId].accentColor);
        }
      });
    });

    // Logo upload & clear
    byId("logoUploadInput").addEventListener("change", async function (evt) {
      var file = evt.target.files && evt.target.files[0];
      if (!file) return;
      try {
        var dataUrl = await compressImageFile(file, 420);
        currentSettings.brands[editingBrandId].logoDataUrl = dataUrl;
        renderUploadPreviews(currentSettings.brands[editingBrandId]);
        renderLetterheadPreview();
        showToast("Logo ready — tap Save Settings");
      } catch (err) {
        showToast(err.message || "Logo upload failed");
      }
      evt.target.value = "";
    });
    byId("clearLogoBtn").addEventListener("click", function () {
      currentSettings.brands[editingBrandId].logoDataUrl = "";
      renderUploadPreviews(currentSettings.brands[editingBrandId]);
      renderLetterheadPreview();
    });

    // Signature upload & clear
    byId("sigUploadInput").addEventListener("change", async function (evt) {
      var file = evt.target.files && evt.target.files[0];
      if (!file) return;
      try {
        var dataUrl = await compressImageFile(file, 420);
        currentSettings.brands[editingBrandId].signatureDataUrl = dataUrl;
        renderUploadPreviews(currentSettings.brands[editingBrandId]);
        showToast("Signature ready — tap Save Settings");
      } catch (err) {
        showToast(err.message || "Signature upload failed");
      }
      evt.target.value = "";
    });
    byId("clearSigBtn").addEventListener("click", function () {
      currentSettings.brands[editingBrandId].signatureDataUrl = "";
      renderUploadPreviews(currentSettings.brands[editingBrandId]);
    });

    // Add custom spec preset
    byId("addSpecBtn").addEventListener("click", async function () {
      var group = byId("newSpecGroup").value;
      var label = byId("newSpecLabel").value.trim();
      var value = byId("newSpecValue").value.trim() || label;
      if (!label) {
        showToast("Enter a short spec label first");
        return;
      }
      await GajananDB.put("specs", {
        id: GajananSchema.uid("sp"),
        group: group,
        label: label,
        value: value
      });
      byId("newSpecLabel").value = "";
      byId("newSpecValue").value = "";
      await renderSeedCatalogs();
      await refreshStatusStrip();
      showToast("Custom spec added");
    });

    // Self-test, JSON inspect, Backup, Restore, Reset
    byId("runSelfTestBtn").addEventListener("click", runSelfTest);
    byId("runCalcTestBtn").addEventListener("click", function () {
      var res = GajananCalc.runVerificationSuite();
      var box = byId("calcTestResults");
      box.innerHTML = res.map(function (r) {
        return (
          '<div class="test-row">' +
            '<div><strong>' + esc(r.name) + '</strong><div style="color:var(--text-muted);font-size:11px">' + esc(r.detail) + '</div></div>' +
            '<span class="badge ' + (r.ok ? 'badge-ok' : 'badge-err') + '">' + (r.ok ? 'PASS' : 'FAIL') + '</span>' +
          '</div>'
        );
      }).join("");
      var passed = res.filter(function (x) { return x.ok; }).length;
      showToast("Step 2 Math Check: " + passed + "/" + res.length + " passed");
    });
    byId("inspectJsonBtn").addEventListener("click", inspectLiveJson);
    byId("exportJsonBtn").addEventListener("click", downloadBackupJson);

    byId("importJsonInput").addEventListener("change", function (evt) {
      var file = evt.target.files && evt.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = async function (e) {
        try {
          var parsed = JSON.parse(e.target.result);
          await GajananDB.importAll(parsed);
          currentSettings = await GajananDB.getSettings();
          editingBrandId = currentSettings.activeBrandId;
          renderBrandCards();
          populateBrandForm(editingBrandId);
          populateGlobalDefaults();
          renderLetterheadPreview();
          renderNumberingPreview();
          updateTopBar();
          await renderSeedCatalogs();
          await refreshStatusStrip();
          if (global.GajananQuoteUI && global.GajananQuoteUI.refresh) await global.GajananQuoteUI.refresh();
          showToast("Backup restored & validated");
        } catch (err) {
          showToast("Restore failed: " + err.message);
        }
      };
      reader.readAsText(file);
      evt.target.value = "";
    });

    byId("resetDefaultsBtn").addEventListener("click", async function () {
      if (!global.confirm("Reset all Step 1 settings and seeded catalogs back to factory defaults?")) return;
      await GajananDB.resetToDefaults();
      currentSettings = await GajananDB.getSettings();
      editingBrandId = currentSettings.activeBrandId;
      renderBrandCards();
      populateBrandForm(editingBrandId);
      populateGlobalDefaults();
      renderLetterheadPreview();
      renderNumberingPreview();
      updateTopBar();
      await renderSeedCatalogs();
      await refreshStatusStrip();
      if (global.GajananQuoteUI && global.GajananQuoteUI.refresh) await global.GajananQuoteUI.refresh();
      byId("jsonInspector").style.display = "none";
      showToast("Reset to defaults complete");
    });
  }

  async function boot() {
    try {
      await GajananDB.init();
      currentSettings = await GajananDB.getSettings();
      editingBrandId = currentSettings.activeBrandId;
      renderBrandCards();
      populateBrandForm(editingBrandId);
      populateGlobalDefaults();
      renderLetterheadPreview();
      renderNumberingPreview();
      updateTopBar();
      await renderSeedCatalogs();
      await refreshStatusStrip();
      wireEvents();
      if (global.GajananQuoteUI && global.GajananQuoteUI.boot) {
        await global.GajananQuoteUI.boot();
      }
    } catch (err) {
      byId("storageBadge").textContent = "Init Error";
      byId("storageBadge").className = "badge badge-err";
      byId("storageMetaText").textContent = err.message || String(err);
    }
  }

  global.GajananSettingsUI = { boot: boot, refreshCounts: refreshStatusStrip };
  document.addEventListener("DOMContentLoaded", boot);
})(window);
