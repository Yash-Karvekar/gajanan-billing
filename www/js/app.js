(function (global) {
  "use strict";

  var PRODUCTS = [
    { id: "sliding_2t",      label: "2-Track Window",    unit: "sqft", defaultW: 5,   defaultH: 4,   hintRate: 250 },
    { id: "sliding_3t",      label: "3-Track w/ Mesh",   unit: "sqft", defaultW: 6,   defaultH: 5,   hintRate: 350 },
    { id: "sliding_4t",      label: "4-Track Window",    unit: "sqft", defaultW: 9,   defaultH: 6,   hintRate: 475 },
    { id: "fixed_window",    label: "Fixed Window",      unit: "sqft", defaultW: 3,   defaultH: 5,   hintRate: 250 },
    { id: "casement_window", label: "Casement Window",   unit: "sqft", defaultW: 4,   defaultH: 4.5, hintRate: 420 },
    { id: "door_single",     label: "Single Door",       unit: "sqft", defaultW: 3,   defaultH: 7,   hintRate: 500 },
    { id: "door_double",     label: "Double Door",       unit: "sqft", defaultW: 6,   defaultH: 7,   hintRate: 500 },
    { id: "partition_door",  label: "Partition + Door",  unit: "sqft", defaultW: 11,  defaultH: 8,   hintRate: 310 },
    { id: "grill",           label: "MS Balcony Grill",  unit: "multi_sqft", defaultW: 11, defaultH: 6.5, hintRate: 160 },
    { id: "railing_glass",   label: "Glass Railing",     unit: "rft",  defaultW: 10,  defaultH: 3.5, hintRate: 1200 },
    { id: "railing_steel",   label: "Steel Railing",     unit: "rft",  defaultW: 10,  defaultH: 3.5, hintRate: 750 },
    { id: "fencing",         label: "Chainlink Fence",   unit: "sqft", defaultW: 13,  defaultH: 4,   hintRate: 200 },
    { id: "louver",          label: "Louvers / Exhaust", unit: "nos",  defaultW: 2,   defaultH: 2,   hintRate: 1500 },
    { id: "custom",          label: "Custom Item",       unit: "sqft", defaultW: 4,   defaultH: 4,   hintRate: 200 }
  ];

  var DESC_CHIPS = [
    "Jindal Aluminum section",
    "3/4\" series medium weight",
    "2.5\" × 1.5\" partition section",
    "4mm Modiguard / Saint Gobain glass",
    "5mm plain glass",
    "12mm both-side laminated board",
    "SS mosquito net",
    "Star concealed lock",
    "Brass Popat lock",
    "Powder coated finish",
    "Anodized (+3 microns)",
    "25×5 MS flat + 12mm sq. bar",
    "25×25×5 MS angle + GI chain link"
  ];

  var SAMPLES = {
    partition_2026: function () {
      return {
        brandId: "ga",
        refNo: "GA/CLIENT/QUOT/01",
        projectTitle: "Aluminum Partition with Door",
        clientName: "Sample Office Client",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: "2026-05-26",
        defaultUnit: "ft",
        gstEnabled: true, gstRate: 18, isInterState: false, roundOffGrandTotal: true,
        advancePct: 75, discountAmount: 0,
        notes: "Door closer charged extra (₹750 to ₹1,500 depending on make).",
        termsId: "trm_part",
        items: [
          {
            id: GajananSchema.uid("it"), code: "P1", location: "Main Office",
            title: "Aluminum Partition (with Center Door)", category: "partition_door",
            pricingUnit: "sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 11, widthIn: 0, height: 8, heightIn: 0, segments: [], qty: 1,
            rate: 310, manualAmount: false, manualAmountValue: 27280,
            description: "2.5\" × 1.5\" partition section medium weight\n5mm plain glass / 12mm both-side laminated particle board\nConcealed lock system",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", panels: 3, doorBay: "center", doorWidthFt: 3, doorStyle: "half" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "D1", location: "Main Office",
            title: "Door Extra (Single Leaf)", category: "door_single",
            pricingUnit: "sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 3, widthIn: 0, height: 8, heightIn: 0, segments: [], qty: 1,
            rate: 150, manualAmount: false, manualAmountValue: 3600,
            description: "Single leaf aluminum door extra over partition with concealed lock",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", doorStyle: "half" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    ms_grill_2025: function () {
      return {
        brandId: "ge",
        refNo: "GE/GRILL/QUOT/01",
        projectTitle: "Balcony Grill Work & Plant Vase Platform",
        clientName: "Residential Client",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: "2025-03-26",
        defaultUnit: "ft",
        gstEnabled: false, gstRate: 18, isInterState: false, roundOffGrandTotal: true,
        advancePct: 50, discountAmount: 0,
        notes: "25×5 MS flat frame with 12mm square bars over existing railing.",
        termsId: "trm_std",
        items: [
          {
            id: GajananSchema.uid("it"), code: "G1", location: "Balcony 1",
            title: "MS Balcony Grill (L-Shape)", category: "grill",
            pricingUnit: "multi_sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 11, widthIn: 0, height: 6.5, heightIn: 0,
            segments: [{ label: "Front", length: 8, unit: "ft" }, { label: "Side Return", length: 3, unit: "ft" }],
            qty: 1, rate: 160, manualAmount: false, manualAmountValue: 11440,
            description: "25×5mm MS flat frame with 12mm square bars\nOver existing railing",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#38414C", foldMode: "L", hasPlantVase: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "PV1", location: "Balcony 1",
            title: "Plant Vase Platform", category: "custom",
            pricingUnit: "sqft", inputUnit: "ft", width: 11, widthIn: 0, height: 1, heightIn: 0, segments: [], qty: 1,
            rate: 150, manualAmount: false, manualAmountValue: 1650,
            description: "MS flat support platform for plant pots",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "G2", location: "Balcony 2",
            title: "MS Balcony Grill (U-Shape)", category: "grill",
            pricingUnit: "multi_sqft", inputUnit: "ft", width: 14.5, widthIn: 0, height: 5, heightIn: 0,
            segments: [{ label: "Left", length: 3, unit: "ft" }, { label: "Front", length: 8.5, unit: "ft" }, { label: "Right", length: 3, unit: "ft" }],
            qty: 1, rate: 160, manualAmount: false, manualAmountValue: 11600,
            description: "25×5mm MS flat frame with 12mm square bars (same as above)",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#38414C", foldMode: "U", hasPlantVase: false }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    windows_2023: function () {
      return {
        brandId: "ge",
        refNo: "GE/WIN/QUOT/01",
        projectTitle: "Aluminum Windows Quotation",
        clientName: "Window Project Client",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: "2023-10-14",
        defaultUnit: "ft",
        gstEnabled: false, gstRate: 18, isInterState: false, roundOffGrandTotal: true,
        advancePct: 50, discountAmount: 0,
        notes: "5'×6' calculated accurately as 30 × ₹375 = ₹11,250.",
        termsId: "trm_std",
        items: [
          {
            id: GajananSchema.uid("it"), code: "W1", location: "Hall",
            title: "3-Track Window w/ Mesh", category: "sliding_3t",
            pricingUnit: "sqft", inputUnit: "ft", width: 5, widthIn: 0, height: 6, heightIn: 0, segments: [], qty: 1,
            rate: 375, manualAmount: false, manualAmountValue: 11250,
            description: "3-track sliding window with SS mesh, plain glass, powder coated",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#525E6B", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "F1", location: "Passage",
            title: "Fixed Window (Partition Section)", category: "fixed_window",
            pricingUnit: "sqft", inputUnit: "ft", width: 2, widthIn: 0, height: 6, heightIn: 0, segments: [], qty: 2,
            rate: 250, manualAmount: false, manualAmountValue: 6000,
            description: "Fixed window in partition section with plain glass",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "W2", location: "Big Window",
            title: "Big Sliding Window w/ Mesh", category: "sliding_4t",
            pricingUnit: "sqft", inputUnit: "ft", width: 9, widthIn: 0, height: 6, heightIn: 0, segments: [], qty: 1,
            rate: 375, manualAmount: false, manualAmountValue: 20250,
            description: "3-track mesh window @ ₹375/sqft",
            optionNote: "OR 4-Track Mesh Window @ ₹475/sqft = ₹25,650",
            hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#525E6B", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "LV1", location: "Toilet",
            title: "Toilet Exhaust Window w/ Outside Mesh", category: "louver",
            pricingUnit: "lumpsum", inputUnit: "ft", width: 2, widthIn: 0, height: 1, heightIn: 0, segments: [], qty: 1,
            rate: 3700, manualAmount: true, manualAmountValue: 3700,
            description: "2'×1' frame with louvers (₹2,500) + outside mesh (₹1,200)",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", hasMesh: true, exhaustFan: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "LV2", location: "Utility",
            title: "Louvers with Mesh", category: "louver",
            pricingUnit: "nos", inputUnit: "ft", width: 2, widthIn: 0, height: 2, heightIn: 0, segments: [], qty: 3,
            rate: 1500, manualAmount: false, manualAmountValue: 4500,
            description: "Standard louvers with SS mesh",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    windows_railing_2026: function () {
      return {
        brandId: "ge",
        refNo: "GE/RAILING/QUOT/01",
        projectTitle: "Aluminum Windows & Railings",
        clientName: "Site Client",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: "2026-02-15",
        defaultUnit: "ft",
        gstEnabled: false, gstRate: 18, isInterState: false, roundOffGrandTotal: true,
        advancePct: 50, discountAmount: 0,
        notes: "3/4\" series medium weight, 4mm Modi/Saint Gobain glass, SS net, imported bearing (10 yr warranty), Star locks.",
        termsId: "trm_std",
        items: [
          {
            id: GajananSchema.uid("it"), code: "W1", location: "Parking",
            title: "2-Track Sliding Window (Parking)", category: "sliding_2t",
            pricingUnit: "sqft", inputUnit: "ft", useDirectArea: true, directArea: 78,
            width: 6, widthIn: 0, height: 4, heightIn: 0, qty: 1, rate: 250,
            manualAmount: false, manualAmountValue: 19500, description: "Approx. 78 sq.ft., 4mm plain glass",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "W2", location: "Rooms",
            title: "3-Track Mesh Window", category: "sliding_3t",
            pricingUnit: "sqft", inputUnit: "ft", useDirectArea: true, directArea: 360,
            width: 6, widthIn: 0, height: 5, heightIn: 0, qty: 1, rate: 350,
            manualAmount: false, manualAmountValue: 126000, description: "Approx. 360 sq.ft., SS net, Star concealed lock",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "R1", location: "Balcony",
            title: "Glass Railing", category: "railing_glass",
            pricingUnit: "rft", inputUnit: "ft", useDirectArea: true, directArea: 35,
            width: 35, widthIn: 0, height: 3.5, heightIn: 0, qty: 1, rate: 1200,
            manualAmount: false, manualAmountValue: 42000, description: "Approx. 35 running ft toughened glass railing",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "R2", location: "Staircase",
            title: "Staircase Railing", category: "railing_steel",
            pricingUnit: "rft", inputUnit: "ft", useDirectArea: true, directArea: 80,
            width: 20, widthIn: 0, height: 3, heightIn: 0, qty: 1, rate: 750,
            manualAmount: false, manualAmountValue: 60000, description: "Approx. 80 running ft staircase railing",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#525E6B" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    fencing: function () {
      return {
        brandId: "ge",
        refNo: "GE/FENCE/QUOT/01",
        projectTitle: "Chainlink Fencing",
        clientName: "Plot Owner",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: GajananSchema.todayYmd(),
        defaultUnit: "ft",
        gstEnabled: false, gstRate: 18, isInterState: false, roundOffGrandTotal: true,
        advancePct: 50, discountAmount: 0,
        notes: "25×25×5 MS angle frame, heavy G.I. chain link mesh.",
        termsId: "trm_std",
        items: [
          {
            id: GajananSchema.uid("it"), code: "FN1", location: "Side A",
            title: "Chainlink Fencing (Heavy)", category: "fencing",
            pricingUnit: "sqft", inputUnit: "ft", width: 13, widthIn: 0, height: 3, heightIn: 0, qty: 1,
            rate: 200, manualAmount: true, manualAmountValue: 6800,
            description: "13'×3' = 39 sq.ft. @ ₹200 = ₹7,800 (less ₹1,000 discount = ₹6,800)",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "FN2", location: "Side B",
            title: "Chainlink Fencing (Standard)", category: "fencing",
            pricingUnit: "sqft", inputUnit: "ft", width: 42, widthIn: 0, height: 4, heightIn: 0, qty: 1,
            rate: 175, manualAmount: false, manualAmountValue: 29400,
            description: "25×25×5 MS angle frame, G.I. chain link mesh",
            optionNote: "", hsnSacCode: "",
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    }
  };

  // ---- App State ----
  var settings = null;
  var termsList = [];
  var weightChart = [];
  var quotes = [];
  var invoices = [];
  var payments = [];

  var quoteFilter = "all";
  var invoiceFilter = "all";
  var draft = null;
  var prodForm = null;
  var editingProdIdx = -1;
  var prodPreviewMode = "2d";
  var viewer3d = null;
  var convertingQuoteId = null;
  var activePaymentInvId = null;
  var activePdfDocHtml = "";
  var activePdfFileName = "document";
  var pdfZoomMode = "fit"; // "fit" | "full"
  var editingBrandId = "ge";
  var toastTimer = null;

  function $(id) { return document.getElementById(id); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function toast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2300);
  }
  function applyBrandTheme() {
    var b = settings.brands[settings.activeBrandId] || settings.brands.ge;
    document.documentElement.style.setProperty("--brand", b.accentColor || "#183B66");
    $("topBrandName").textContent = b.name;
    $("topBrandSub").textContent = "Kolhapur • " + (settings.defaults.dimensionUnit === "mm" ? "mm" : "ft / in") + (settings.defaults.gstEnabled ? (" • " + settings.defaults.gstRate + "% GST") : " • Non-GST");
    $("topBrandMark").innerHTML = b.logoDataUrl
      ? '<img src="' + esc(b.logoDataUrl) + '" alt="Logo">'
      : esc((b.quotePrefix || "GE").slice(0, 2));
    $("topSwitchBtn").textContent = b.id === "ge" ? "Switch: GA" : "Switch: GE";
  }

  function switchTab(tab) {
    Array.prototype.forEach.call(document.querySelectorAll(".nav-btn"), function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".tab-panel"), function (p) {
      p.classList.toggle("active", p.id === "tab-" + tab);
    });
    if (tab === "quotes") renderQuotesHome();
    if (tab === "invoices") renderInvoicesTab();
    if (tab === "reports") renderReportsTab();
    if (tab === "settings") renderSettingsTab();
    window.scrollTo(0, 0);
  }

  function openSheet(id) {
    $(id).classList.add("open");
    document.body.classList.add("modal-open");
  }
  function closeSheet(id) {
    $(id).classList.remove("open");
    if (!document.querySelector(".sheet.open") && !document.querySelector(".sheet-overlay.open")) {
      document.body.classList.remove("modal-open");
    }
  }

  // ---- TAB 1: QUOTES HOME ----
  function renderQuotesHome() {
    var search = ($("qSearch").value || "").trim().toLowerCase();
    var pendingCount = invoices.filter(function (i) { return i.paymentStatus !== "paid"; }).length;
    $("homeStatsLine").textContent = quotes.length + " quotes • " + invoices.length + " invoices" + (pendingCount ? (" • " + pendingCount + " pending") : "");

    var filtered = quotes.slice().sort(function (a, b) {
      return String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date));
    }).filter(function (q) {
      if (quoteFilter !== "all" && (q.status || "draft") !== quoteFilter) return false;
      if (!search) return true;
      var hay = [q.refNo, q.projectTitle, q.clientSnapshot && q.clientSnapshot.name, q.date].join(" ").toLowerCase();
      return hay.indexOf(search) >= 0;
    });

    var listEl = $("quotesList");
    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="empty-box">' +
          '<strong>No quotations yet</strong>' +
          'Tap <b>+ New Quote</b> above to select windows, doors, or grills, enter dimensions for auto 2D/3D drawings, and generate PDFs &amp; invoices.' +
          '<div class="btn-row" style="margin-top:12px;justify-content:center">' +
            '<button type="button" class="btn btn-sm btn-primary" id="emptyNewBtn">+ Create Quotation</button>' +
            '<button type="button" class="btn btn-sm btn-soft" id="emptySampleBtn">Load Partition Sample</button>' +
          '</div>' +
        '</div>';
      var en = $("emptyNewBtn"), es = $("emptySampleBtn");
      if (en) en.addEventListener("click", function () { openNewQuoteBuilder(); });
      if (es) es.addEventListener("click", function () { loadSampleIntoBuilder("partition_2026"); });
      return;
    }

    listEl.innerHTML = filtered.map(function (q) {
      var st = q.status || "draft";
      var stBadge = st === "invoiced" || st === "converted"
        ? '<span class="badge badge-ok">Invoiced</span>'
        : (st === "approved" ? '<span class="badge badge-brand">Approved</span>' : '<span class="badge badge-neutral">Draft</span>');
      var bShort = q.brandId === "ga" ? "Gajanan Aluminums" : "Gajanan Engg.";
      var total = q.totals ? q.totals.grandTotal : 0;
      var linked = q.linkedInvoiceId ? invoices.find(function (inv) { return inv.id === q.linkedInvoiceId; }) : null;
      return (
        '<div class="doc-card">' +
          '<div class="doc-top">' +
            '<div style="min-width:0;flex:1">' +
              '<div class="doc-ref">' + esc(q.refNo) + ' &bull; ' + esc(bShort) + '</div>' +
              '<div class="doc-client">' + esc((q.clientSnapshot && q.clientSnapshot.name) || "Client") + '</div>' +
              '<div class="doc-meta">' + esc(GajananSchema.formatDisplayDate(q.date)) + ' &bull; ' + (q.items ? q.items.length : 0) + ' products' + (q.projectTitle ? (' &bull; ' + esc(q.projectTitle)) : '') + '</div>' +
            '</div>' +
            '<div class="doc-amt">' + esc(GajananCalc.formatINR(total, { decimals: 0 })) + '<div style="margin-top:4px">' + stBadge + '</div></div>' +
          '</div>' +
          '<div class="doc-actions">' +
            '<button type="button" class="btn btn-xs btn-primary" data-q-pdf="' + esc(q.id) + '">PDF</button>' +
            (linked
              ? '<button type="button" class="btn btn-xs btn-soft" data-q-viewinv="' + esc(linked.id) + '">View Invoice</button>'
              : '<button type="button" class="btn btn-xs btn-soft" data-q-inv="' + esc(q.id) + '">Make Invoice</button>') +
            '<button type="button" class="btn btn-xs btn-outline" data-q-edit="' + esc(q.id) + '">Edit</button>' +
            '<button type="button" class="btn btn-xs btn-outline" data-q-dup="' + esc(q.id) + '">Copy</button>' +
            '<button type="button" class="btn btn-xs btn-danger" data-q-del="' + esc(q.id) + '">Del</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-edit]"), function (b) {
      b.addEventListener("click", function () {
        var q = quotes.find(function (x) { return x.id === b.getAttribute("data-q-edit"); });
        if (q) openQuoteBuilderFromSaved(q, false);
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-dup]"), function (b) {
      b.addEventListener("click", function () {
        var q = quotes.find(function (x) { return x.id === b.getAttribute("data-q-dup"); });
        if (q) { openQuoteBuilderFromSaved(q, true); toast("Copied as new quotation"); }
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-pdf]"), function (b) {
      b.addEventListener("click", function () {
        var q = quotes.find(function (x) { return x.id === b.getAttribute("data-q-pdf"); });
        if (q) openPdfViewer(q, "quotation", true);
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-inv]"), function (b) {
      b.addEventListener("click", function () {
        openConvertInvoiceDialog(b.getAttribute("data-q-inv"));
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-viewinv]"), function (b) {
      b.addEventListener("click", function () {
        switchTab("invoices");
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("[data-q-del]"), function (b) {
      b.addEventListener("click", async function () {
        if (!global.confirm("Delete this quotation?")) return;
        await GajananDB.remove("quotations", b.getAttribute("data-q-del"));
        await reloadAll();
        renderQuotesHome();
        toast("Quotation deleted");
      });
    });
  }

  // ---- QUOTATION BUILDER SHEET ----
  function makeBlankDraft() {
    var d = settings.defaults, bid = settings.activeBrandId || "ge";
    var today = GajananSchema.todayYmd();
    var brand = settings.brands[bid];
    var seq = (settings.numbering.counters[bid] && settings.numbering.counters[bid].quote) || 1;
    var refNo = GajananSchema.formatDocNumber(settings.numbering.quoteFormat, {
      prefix: brand.quotePrefix, clientCode: "CLIENT", seq: seq, seqPadding: settings.numbering.seqPadding, dateStr: today
    });
    var stdTerms = termsList[0] ? termsList[0].lines.slice() : [];
    return {
      id: GajananSchema.uid("qt"),
      isNew: true,
      refManual: false,
      refNo: refNo,
      brandId: bid,
      clientName: "", clientPhone: "", clientAddress: "", clientGstin: "",
      projectTitle: "",
      date: today,
      validUntil: GajananSchema.addDays(today, d.quoteValidityDays || 30),
      status: "draft",
      defaultUnit: d.dimensionUnit || "ft",
      gstEnabled: Boolean(d.gstEnabled),
      gstRate: Number(d.gstRate) || 18,
      isInterState: Boolean(d.interStateDefault),
      roundOffGrandTotal: d.roundOffGrandTotal !== false,
      discountAmount: 0,
      advancePct: Number(d.defaultAdvancePct) || 50,
      showCoverLetter: Boolean(d.includeCoverLetter),
      showWeightChart: Boolean(d.includeWeightChart),
      termsId: termsList[0] ? termsList[0].id : null,
      customTerms: stdTerms,
      notes: "",
      items: [],
      linkedInvoiceId: null
    };
  }

  function openNewQuoteBuilder() {
    draft = makeBlankDraft();
    renderBuilder();
    openSheet("sheetBuilder");
  }

  function loadSampleIntoBuilder(key) {
    if (!SAMPLES[key]) return;
    var s = SAMPLES[key]();
    var tmpl = termsList.find(function (t) { return t.id === s.termsId; });
    draft = Object.assign(makeBlankDraft(), s, {
      id: GajananSchema.uid("qt"),
      isNew: true,
      refManual: true,
      customTerms: tmpl ? tmpl.lines.slice() : []
    });
    renderBuilder();
    openSheet("sheetBuilder");
    toast("Sample loaded — tap any product to see 2D/3D");
  }

  function openQuoteBuilderFromSaved(q, asCopy) {
    var cs = q.clientSnapshot || {};
    draft = {
      id: asCopy ? GajananSchema.uid("qt") : q.id,
      isNew: Boolean(asCopy),
      refManual: !asCopy,
      refNo: asCopy ? (q.refNo + "-COPY") : q.refNo,
      brandId: q.brandId || "ge",
      clientName: cs.name || "", clientPhone: cs.phone || "", clientAddress: cs.address || "", clientGstin: cs.gstin || "",
      projectTitle: q.projectTitle || "",
      date: asCopy ? GajananSchema.todayYmd() : q.date,
      validUntil: q.validUntil || GajananSchema.addDays(q.date, 30),
      status: asCopy ? "draft" : (q.status || "draft"),
      defaultUnit: q.defaultUnit || "ft",
      gstEnabled: Boolean(q.gstEnabled),
      gstRate: Number(q.gstRate) || 18,
      isInterState: Boolean(q.isInterState),
      roundOffGrandTotal: q.roundOffGrandTotal !== false,
      discountAmount: Number(q.discountAmount) || 0,
      advancePct: q.advancePct !== undefined ? Number(q.advancePct) : 50,
      showCoverLetter: Boolean(q.showCoverLetter),
      showWeightChart: Boolean(q.showWeightChart),
      termsId: q.termsId || null,
      customTerms: Array.isArray(q.customTerms) ? q.customTerms.slice() : [],
      notes: q.notes || "",
      items: clone(q.items || []),
      linkedInvoiceId: asCopy ? null : (q.linkedInvoiceId || null),
      createdAt: asCopy ? GajananSchema.nowIso() : q.createdAt
    };
    renderBuilder();
    openSheet("sheetBuilder");
  }

  function refreshAutoRef() {
    if (!draft || !draft.isNew || draft.refManual) return;
    var b = settings.brands[draft.brandId] || settings.brands.ge;
    var seq = (settings.numbering.counters[draft.brandId] && settings.numbering.counters[draft.brandId].quote) || 1;
    var code = draft.clientName ? draft.clientName.split(" ")[0] : "CLIENT";
    draft.refNo = GajananSchema.formatDocNumber(settings.numbering.quoteFormat, {
      prefix: b.quotePrefix, clientCode: code, seq: seq, seqPadding: settings.numbering.seqPadding, dateStr: draft.date
    });
    $("qb_refNo").value = draft.refNo;
  }

  function renderBuilder() {
    $("builderTitle").textContent = draft.isNew ? "New Quotation" : draft.refNo;
    $("qb_brandGeBtn").classList.toggle("active", draft.brandId === "ge");
    $("qb_brandGaBtn").classList.toggle("active", draft.brandId === "ga");
    $("qb_clientName").value = draft.clientName || "";
    $("qb_clientPhone").value = draft.clientPhone || "";
    $("qb_clientAddress").value = draft.clientAddress || "";
    $("qb_clientGstin").value = draft.clientGstin || "";
    $("qb_projectTitle").value = draft.projectTitle || "";
    $("qb_refNo").value = draft.refNo || "";
    $("qb_date").value = draft.date || GajananSchema.todayYmd();
    $("qb_validUntil").value = draft.validUntil || "";
    $("qb_gstOn").checked = Boolean(draft.gstEnabled);
    $("qb_gstRate").value = draft.gstRate;
    $("qb_interState").checked = Boolean(draft.isInterState);
    $("qb_discount").value = draft.discountAmount || "";
    $("qb_advancePct").value = draft.advancePct;
    $("qb_notes").value = draft.notes || "";
    $("qb_termsText").value = (draft.customTerms || []).join("\n");
    $("qb_coverLetter").checked = Boolean(draft.showCoverLetter);
    $("qb_weightChart").checked = Boolean(draft.showWeightChart);

    $("qb_termsPreset").innerHTML = '<option value="">— Terms template —</option>' + termsList.map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (draft.termsId === t.id ? " selected" : "") + '>' + esc(t.name) + '</option>';
    }).join("");

    Array.prototype.forEach.call(document.querySelectorAll("[data-qb-adv]"), function (btn) {
      btn.classList.toggle("active", Number(btn.getAttribute("data-qb-adv")) === Number(draft.advancePct));
    });

    renderBuilderItems();
  }

  function renderBuilderItems() {
    var box = $("qb_itemsList");
    $("qb_itemsCount").textContent = draft.items.length + (draft.items.length === 1 ? " product" : " products");
    if (!draft.items.length) {
      box.innerHTML =
        '<div class="empty-box" style="padding:18px 12px;margin-bottom:10px">' +
          '<strong>No products added yet</strong>' +
          'Tap <b>+ Add Product</b> below to choose a Window, Door, Partition, Grill, Railing, or Fence and auto-generate its 2D/3D drawing.' +
        '</div>';
    } else {
      box.innerHTML = draft.items.map(function (it, idx) {
        var c = GajananCalc.calculateLineItem(it, { defaultUnit: draft.defaultUnit });
        var thumb = (it.drawing && it.drawing.uploadedImageDataUrl)
          ? '<img src="' + esc(it.drawing.uploadedImageDataUrl) + '" alt="sketch">'
          : ((it.drawing && it.drawing.snapshotDataUrl)
              ? '<img src="' + esc(it.drawing.snapshotDataUrl) + '" alt="3d">'
              : GajananDraw.render2DSvg(it, { calc: c, unit: it.inputUnit || draft.defaultUnit, compact: true }));
        var qtyTxt = (c.pricingUnit === "sqft" || c.pricingUnit === "multi_sqft")
          ? (c.computedAreaSqft.toFixed(1) + " sq.ft." + (c.qty > 1 ? (" (" + c.qty + " pcs)") : ""))
          : (c.pricingUnit === "rft" ? (c.computedRft.toFixed(1) + " Rft") : (c.qty + " " + c.unitLabel));
        return (
          '<div class="prod-card">' +
            '<div class="prod-card-top">' +
              '<div class="prod-thumb">' + thumb + '</div>' +
              '<div class="prod-info">' +
                '<div class="prod-name">' + (idx + 1) + '. ' + esc(it.title || "Product") + (it.location ? (' <span class="hint">(' + esc(it.location) + ')</span>') : '') + '</div>' +
                '<div class="prod-dims">' + esc(c.dimLabel) + ' &bull; ' + esc(qtyTxt) + '</div>' +
                (c.descriptionText ? '<div class="prod-desc">' + esc(c.descriptionText) + '</div>' : '') +
              '</div>' +
              '<div class="prod-amt-col">' +
                '<div class="prod-amt">' + esc(GajananCalc.formatINR(c.lineAmount, { decimals: 0 })) + '</div>' +
                '<div class="prod-rate">' + (c.isManual ? '<span class="badge badge-brand">Manual</span>' : (c.rate > 0 ? ('@ ₹' + c.rate) : 'Tap Edit')) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="prod-actions">' +
              '<button type="button" class="btn btn-xs btn-soft" data-pi-edit="' + idx + '">Edit / Price</button>' +
              '<button type="button" class="btn btn-xs btn-outline" data-pi-3d="' + idx + '">3D View</button>' +
              '<button type="button" class="btn btn-xs btn-outline" data-pi-dup="' + idx + '">Copy</button>' +
              '<button type="button" class="btn btn-xs btn-danger" style="margin-left:auto" data-pi-del="' + idx + '">Remove</button>' +
            '</div>' +
          '</div>'
        );
      }).join("");

      Array.prototype.forEach.call(box.querySelectorAll("[data-pi-edit]"), function (b) {
        b.addEventListener("click", function () { openProductSheet(parseInt(b.getAttribute("data-pi-edit"), 10), "2d"); });
      });
      Array.prototype.forEach.call(box.querySelectorAll("[data-pi-3d]"), function (b) {
        b.addEventListener("click", function () { openProductSheet(parseInt(b.getAttribute("data-pi-3d"), 10), "3d"); });
      });
      Array.prototype.forEach.call(box.querySelectorAll("[data-pi-dup]"), function (b) {
        b.addEventListener("click", function () {
          var c = clone(draft.items[parseInt(b.getAttribute("data-pi-dup"), 10)]);
          c.id = GajananSchema.uid("it");
          draft.items.push(c);
          renderBuilderItems();
          toast("Product duplicated");
        });
      });
      Array.prototype.forEach.call(box.querySelectorAll("[data-pi-del]"), function (b) {
        b.addEventListener("click", function () {
          draft.items.splice(parseInt(b.getAttribute("data-pi-del"), 10), 1);
          renderBuilderItems();
        });
      });
    }
    renderBuilderTotals();
  }

  function renderBuilderTotals() {
    var t = GajananCalc.calculateDocumentTotals(draft.items, {
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      discountAmount: draft.discountAmount || 0,
      advancePct: draft.advancePct
    });
    var rows = [];
    rows.push('<div class="sum-line"><span>Sub Total (' + t.totalAreaSqft.toFixed(1) + ' sq.ft. / ' + t.totalUnits + ' qty)</span><strong>' + GajananCalc.formatINR(t.basicValue) + '</strong></div>');
    if (t.discountTotal > 0) rows.push('<div class="sum-line" style="color:#B91C1C"><span>Discount</span><span>−' + GajananCalc.formatINR(t.discountTotal) + '</span></div>');
    if (draft.gstEnabled) {
      if (draft.isInterState) rows.push('<div class="sum-line"><span>IGST @ ' + draft.gstRate + '%</span><span>' + GajananCalc.formatINR(t.igstAmount) + '</span></div>');
      else {
        rows.push('<div class="sum-line"><span>CGST @ ' + (draft.gstRate / 2) + '%</span><span>' + GajananCalc.formatINR(t.cgstAmount) + '</span></div>');
        rows.push('<div class="sum-line"><span>SGST @ ' + (draft.gstRate / 2) + '%</span><span>' + GajananCalc.formatINR(t.sgstAmount) + '</span></div>');
      }
    }
    if (Math.abs(t.roundOff) > 0.001) rows.push('<div class="sum-line"><span>Round Off</span><span>' + (t.roundOff > 0 ? "+" : "") + GajananCalc.formatINR(t.roundOff) + '</span></div>');
    rows.push('<div class="sum-grand"><span>' + (draft.gstEnabled ? "Grand Total (GST)" : "Total Amount") + '</span><span>' + GajananCalc.formatINR(t.grandTotal) + '</span></div>');
    if (t.advancePct > 0) rows.push('<div class="sum-line" style="margin-top:6px;font-weight:700;color:var(--brand)"><span>Advance (' + t.advancePct + '%)</span><span>' + GajananCalc.formatINR(t.advanceAmount) + '</span></div>');
    $("qb_totalsBox").innerHTML = rows.join("");
    $("qb_barTotal").textContent = GajananCalc.formatINR(t.grandTotal, { decimals: 0 });
  }

  async function persistCurrentDraft(silent) {
    if (!draft.items.length) {
      if (!silent) toast("Add at least 1 product first");
      return null;
    }
    if (draft.isNew && !draft.refManual) {
      var code = draft.clientName ? draft.clientName.split(" ")[0] : "CLIENT";
      var seq = await GajananDB.nextSequence(draft.brandId, "quote", code, draft.date);
      draft.refNo = seq.formatted;
      $("qb_refNo").value = draft.refNo;
    }
    var totals = GajananCalc.calculateDocumentTotals(draft.items, {
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      discountAmount: draft.discountAmount || 0,
      advancePct: draft.advancePct
    });
    var rec = {
      id: draft.id,
      refNo: draft.refNo.trim() || "QUOT-DRAFT",
      brandId: draft.brandId,
      clientId: null,
      clientSnapshot: {
        name: draft.clientName.trim() || "Walk-in Client",
        phone: draft.clientPhone.trim(),
        address: draft.clientAddress.trim(),
        gstin: draft.clientGstin.trim().toUpperCase()
      },
      projectTitle: draft.projectTitle.trim(),
      date: draft.date,
      validUntil: draft.validUntil,
      status: draft.status || "draft",
      defaultUnit: draft.defaultUnit,
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      discountAmount: Number(draft.discountAmount) || 0,
      advancePct: draft.advancePct,
      showCoverLetter: draft.showCoverLetter,
      showWeightChart: draft.showWeightChart,
      termsId: draft.termsId,
      customTerms: ($("qb_termsText").value || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      notes: draft.notes.trim(),
      items: clone(draft.items),
      totals: totals,
      linkedInvoiceId: draft.linkedInvoiceId || null,
      createdAt: draft.createdAt || GajananSchema.nowIso(),
      updatedAt: GajananSchema.nowIso()
    };
    await GajananDB.put("quotations", rec);
    draft.isNew = false;
    draft.refManual = true;
    await reloadAll();
    if (!silent) toast("Saved " + rec.refNo);
    return rec;
  }

  // ---- ADD / EDIT PRODUCT FULL-SCREEN SHEET ----
  function makeBlankProduct(catId) {
    var p = PRODUCTS.find(function (x) { return x.id === catId; }) || PRODUCTS[1];
    var unit = (draft && draft.defaultUnit) || "ft";
    var isSteel = (p.id === "grill" || p.id === "fencing" || p.id === "railing_steel");
    return {
      id: GajananSchema.uid("it"),
      code: "",
      location: "",
      title: p.label,
      category: p.id,
      pricingUnit: p.unit,
      inputUnit: unit,
      useDirectArea: false,
      directArea: 0,
      width: unit === "mm" ? Math.round(p.defaultW * 304.8) : p.defaultW,
      widthIn: 0,
      height: unit === "mm" ? Math.round(p.defaultH * 304.8) : p.defaultH,
      heightIn: 0,
      segments: p.unit === "multi_sqft" ? [{ label: "Front", length: 8, unit: unit }, { label: "Side Return", length: 3, unit: unit }] : [],
      qty: 1,
      rate: "",
      manualAmount: false,
      manualAmountValue: 0,
      description: "",
      optionNote: "",
      hsnSacCode: (settings && settings.defaults.defaultHsnSac) || "",
      drawing: {
        type: "parametric",
        config: {
          frameColor: isSteel ? "#38414C" : "#A8B0B8",
          glassTint: "clear",
          hasMesh: (p.id === "sliding_3t" || p.id === "sliding_4t" || p.id === "louver"),
          panels: p.id === "partition_door" ? 3 : 2,
          foldMode: p.id === "grill" ? "L" : "flat",
          doorBay: "center",
          doorWidthFt: 3,
          doorStyle: "half",
          exhaustFan: false,
          hasPlantVase: false
        },
        uploadedImageDataUrl: "",
        snapshotDataUrl: ""
      }
    };
  }

  function openProductSheet(idx, startMode) {
    editingProdIdx = idx;
    prodForm = idx >= 0 ? clone(draft.items[idx]) : makeBlankProduct("sliding_3t");
    if (!prodForm.drawing) prodForm.drawing = { type: "parametric", config: {}, uploadedImageDataUrl: "", snapshotDataUrl: "" };
    if (!prodForm.drawing.config) prodForm.drawing.config = {};
    if (prodForm.description === undefined && prodForm.specs) {
      var spArr = [];
      ["series", "make", "glass", "mesh", "board", "hardware", "finish", "steel", "notes"].forEach(function (k) {
        if (prodForm.specs[k]) spArr.push(prodForm.specs[k]);
      });
      prodForm.description = spArr.join("\n");
    }
    $("pf_sheetTitle").textContent = idx >= 0 ? "Edit Product" : "Add Product";
    $("pf_saveBtn").textContent = idx >= 0 ? "Update Product" : "Add to Quote";
    renderProductPicker();
    renderDescChips();
    renderFinishSwatches();
    renderProductForm();
    openSheet("sheetProduct");
    switchProdPreview(startMode || "2d");
  }

  function renderProductPicker() {
    $("pf_pickerGrid").innerHTML = PRODUCTS.map(function (p) {
      return (
        '<button type="button" class="pick-tile' + (prodForm.category === p.id ? " selected" : "") + '" data-pick-cat="' + p.id + '">' +
          GajananDraw.renderCategoryIcon(p.id) +
          '<span>' + esc(p.label) + '</span>' +
        '</button>'
      );
    }).join("");
    Array.prototype.forEach.call($("pf_pickerGrid").querySelectorAll("[data-pick-cat]"), function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-pick-cat");
        var p = PRODUCTS.find(function (x) { return x.id === cid; });
        if (!p) return;
        prodForm.category = cid;
        prodForm.title = p.label;
        prodForm.pricingUnit = p.unit;
        if (prodForm.inputUnit === "mm") {
          prodForm.width = Math.round(p.defaultW * 304.8); prodForm.widthIn = 0;
          prodForm.height = Math.round(p.defaultH * 304.8); prodForm.heightIn = 0;
        } else {
          prodForm.width = p.defaultW; prodForm.widthIn = 0;
          prodForm.height = p.defaultH; prodForm.heightIn = 0;
        }
        if (cid === "grill") {
          prodForm.segments = [{ label: "Front", length: prodForm.inputUnit === "mm" ? 2438 : 8, unit: prodForm.inputUnit }, { label: "Side", length: prodForm.inputUnit === "mm" ? 914 : 3, unit: prodForm.inputUnit }];
          prodForm.drawing.config.foldMode = "L";
        }
        if (cid === "grill" || cid === "fencing" || cid === "railing_steel") prodForm.drawing.config.frameColor = "#38414C";
        else if (prodForm.drawing.config.frameColor === "#38414C") prodForm.drawing.config.frameColor = "#A8B0B8";
        prodForm.drawing.config.hasMesh = (cid === "sliding_3t" || cid === "sliding_4t" || cid === "louver");
        if (cid === "partition_door") prodForm.drawing.config.panels = 3;
        if (cid === "casement_window") prodForm.drawing.config.panels = 2;
        prodForm.drawing.snapshotDataUrl = "";
        renderProductPicker();
        renderFinishSwatches();
        renderProductForm();
      });
    });
  }

  function renderDescChips() {
    $("pf_descChips").innerHTML = DESC_CHIPS.map(function (c) {
      return '<button type="button" class="chip-sm" data-dchip="' + esc(c) + '">+ ' + esc(c) + '</button>';
    }).join("");
    Array.prototype.forEach.call($("pf_descChips").querySelectorAll("[data-dchip]"), function (b) {
      b.addEventListener("click", function () {
        var txt = b.getAttribute("data-dchip");
        var cur = $("pf_desc").value.trim();
        if (cur.indexOf(txt) >= 0) return;
        $("pf_desc").value = cur ? (cur + "\n" + txt) : txt;
        prodForm.description = $("pf_desc").value;
      });
    });
  }

  function renderFinishSwatches() {
    var curHex = (prodForm.drawing.config.frameColor || "#A8B0B8").toLowerCase();
    $("pf_frameSwatches").innerHTML = GajananDraw.FRAME_FINISHES.map(function (f) {
      return '<button type="button" class="swatch-dot' + (f.hex.toLowerCase() === curHex ? " active" : "") + '" style="background:' + f.hex + '" title="' + esc(f.label) + '" data-fcolor="' + f.hex + '"></button>';
    }).join("");
    Array.prototype.forEach.call($("pf_frameSwatches").querySelectorAll("[data-fcolor]"), function (b) {
      b.addEventListener("click", function () {
        prodForm.drawing.config.frameColor = b.getAttribute("data-fcolor");
        renderFinishSwatches();
        updateProductLiveVisual();
      });
    });

    var curTint = prodForm.drawing.config.glassTint || "clear";
    $("pf_glassSwatches").innerHTML = Object.keys(GajananDraw.GLASS_TINTS).map(function (k) {
      var t = GajananDraw.GLASS_TINTS[k];
      return '<button type="button" class="chip-sm' + (k === curTint ? " active" : "") + '" data-gtint="' + k + '">' + esc(t.label) + '</button>';
    }).join("");
    Array.prototype.forEach.call($("pf_glassSwatches").querySelectorAll("[data-gtint]"), function (b) {
      b.addEventListener("click", function () {
        prodForm.drawing.config.glassTint = b.getAttribute("data-gtint");
        renderFinishSwatches();
        updateProductLiveVisual();
      });
    });
  }

  function renderProductForm() {
    var isMm = prodForm.inputUnit === "mm";
    var pu = prodForm.pricingUnit;
    var cat = prodForm.category;
    var cfg = prodForm.drawing.config;

    $("pf_unitFt").classList.toggle("active", !isMm);
    $("pf_unitMm").classList.toggle("active", isMm);

    $("pf_widthLbl").textContent = isMm ? "Width (mm)" : (pu === "rft" ? "Length (ft)" : "Width (ft)");
    $("pf_heightLbl").textContent = isMm ? "Height (mm)" : "Height (ft)";
    $("pf_widthInWrap").style.display = isMm ? "none" : "flex";
    $("pf_heightInWrap").style.display = (isMm || pu === "rft") ? "none" : "flex";
    $("pf_heightWrap").style.display = pu === "rft" ? "none" : "flex";
    $("pf_widthWrap").style.display = pu === "multi_sqft" ? "none" : "flex";

    $("pf_grillShapeWrap").style.display = cat === "grill" ? "block" : "none";
    $("pf_segmentsWrap").style.display = pu === "multi_sqft" ? "block" : "none";
    $("pf_directWrap").style.display = (pu === "sqft" || pu === "rft") ? "block" : "none";
    $("pf_directInputWrap").style.display = prodForm.useDirectArea ? "flex" : "none";
    $("pf_directToggle").checked = Boolean(prodForm.useDirectArea);
    $("pf_directArea").value = prodForm.directArea || "";
    $("pf_directLbl").textContent = pu === "rft" ? "Total Running Feet (Rft)" : "Total Area (sq.ft.)";

    $("pf_width").value = prodForm.width !== undefined ? prodForm.width : "";
    $("pf_widthIn").value = prodForm.widthIn || "";
    $("pf_height").value = prodForm.height !== undefined ? prodForm.height : "";
    $("pf_heightIn").value = prodForm.heightIn || "";

    // Contextual drawing controls
    $("pf_meshWrap").style.display = (cat === "sliding_3t" || cat === "sliding_4t" || cat === "louver") ? "flex" : "none";
    $("pf_hasMesh").checked = Boolean(cfg.hasMesh);
    $("pf_doorStyleWrap").style.display = (cat === "door_single" || cat === "door_double") ? "block" : "none";
    $("pf_doorStyle").value = cfg.doorStyle || "half";
    $("pf_partWrap").style.display = cat === "partition_door" ? "grid" : "none";
    $("pf_panels").value = cfg.panels || 3;
    $("pf_doorBay").value = cfg.doorBay || "center";
    $("pf_vaseWrap").style.display = cat === "grill" ? "flex" : "none";
    $("pf_plantVase").checked = Boolean(cfg.hasPlantVase);
    $("pf_fanWrap").style.display = cat === "louver" ? "flex" : "none";
    $("pf_exhaustFan").checked = Boolean(cfg.exhaustFan);
    $("pf_glassRow").style.display = (cat === "grill" || cat === "fencing" || cat === "railing_steel" || cat === "louver") ? "none" : "flex";

    // Grill shape chips
    var gMode = pu === "multi_sqft" ? (cfg.foldMode || "L") : "flat";
    Array.prototype.forEach.call(document.querySelectorAll("[data-gshape]"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-gshape") === gMode);
    });

    // Step 3 fields
    $("pf_title").value = prodForm.title || "";
    $("pf_location").value = prodForm.location || "";
    $("pf_desc").value = prodForm.description || "";
    $("pf_qty").value = prodForm.qty || 1;
    $("pf_unit").value = prodForm.pricingUnit;
    $("pf_rate").value = prodForm.rate === "" || prodForm.rate === undefined ? "" : prodForm.rate;
    $("pf_optionNote").value = prodForm.optionNote || "";
    $("pf_hsn").value = prodForm.hsnSacCode || "";

    var metaP = PRODUCTS.find(function (x) { return x.id === cat; });
    $("pf_rateHintBtn").textContent = metaP ? ("Use ₹" + metaP.hintRate + "/" + (metaP.unit === "rft" ? "Rft" : (metaP.unit === "nos" ? "Nos" : "sq.ft."))) : "";

    renderSegmentsUI();
    updateSnapshotBadge();
    updateProductLiveVisual();
  }

  function renderSegmentsUI() {
    if (prodForm.pricingUnit !== "multi_sqft") return;
    var box = $("pf_segmentsList");
    box.innerHTML = (prodForm.segments || []).map(function (s, idx) {
      return (
        '<div class="seg-row">' +
          '<input type="text" value="' + esc(s.label || "") + '" placeholder="Side" data-sg-i="' + idx + '" data-sg-k="label">' +
          '<input type="number" step="any" min="0" value="' + esc(s.length) + '" placeholder="Length" data-sg-i="' + idx + '" data-sg-k="length">' +
          '<select data-sg-i="' + idx + '" data-sg-k="unit"><option value="ft"' + (s.unit === "ft" ? " selected" : "") + '>ft</option><option value="in"' + (s.unit === "in" ? " selected" : "") + '>in</option><option value="mm"' + (s.unit === "mm" ? " selected" : "") + '>mm</option></select>' +
          '<button type="button" class="btn btn-xs btn-danger" data-sg-del="' + idx + '">✕</button>' +
        '</div>'
      );
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll("[data-sg-i]"), function (el) {
      el.addEventListener("input", function () {
        var i = parseInt(el.getAttribute("data-sg-i"), 10);
        var k = el.getAttribute("data-sg-k");
        prodForm.segments[i][k] = k === "length" ? (parseFloat(el.value) || 0) : el.value;
        updateProductLiveVisual();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-sg-del]"), function (b) {
      b.addEventListener("click", function () {
        prodForm.segments.splice(parseInt(b.getAttribute("data-sg-del"), 10), 1);
        renderSegmentsUI();
        updateProductLiveVisual();
      });
    });
  }

  function updateSnapshotBadge() {
    var b = $("pf_snapBadge");
    if (prodForm.drawing.uploadedImageDataUrl) { b.className = "badge badge-ok"; b.textContent = "Photo attached"; }
    else if (prodForm.drawing.snapshotDataUrl) { b.className = "badge badge-ok"; b.textContent = "3D image saved"; }
    else { b.className = "badge badge-brand"; b.textContent = "Auto 2D CAD"; }
    $("pf_photoPrev").innerHTML = prodForm.drawing.uploadedImageDataUrl
      ? '<img src="' + esc(prodForm.drawing.uploadedImageDataUrl) + '" style="max-width:100%;max-height:190px;object-fit:contain">'
      : 'Take a photo of a site sketch or pick an image from your phone.';
  }

  function updateProductLiveVisual() {
    var c = GajananCalc.calculateLineItem(prodForm, { defaultUnit: prodForm.inputUnit });
    $("pf_dimChip").textContent = c.dimLabel + (c.altDim ? ("  •  " + c.altDim) : "") + (c.computedAreaSqft > 0 && (c.pricingUnit === "sqft" || c.pricingUnit === "multi_sqft") ? ("  •  " + c.computedAreaSqft.toFixed(2) + " sq.ft.") : "");

    // Final Amount box (Auto vs Manual)
    var amtWrap = $("pf_amountWrap");
    amtWrap.classList.toggle("manual", c.isManual);
    $("pf_amtModeBadge").textContent = c.isManual ? "Manual amount" : ("Auto: " + (c.formulaText || "qty × price"));
    $("pf_resetAutoBtn").style.display = c.isManual ? "inline" : "none";
    if (!c.isManual && document.activeElement !== $("pf_finalAmount")) {
      $("pf_finalAmount").value = c.autoAmount > 0 ? c.autoAmount : "";
    } else if (c.isManual && document.activeElement !== $("pf_finalAmount")) {
      $("pf_finalAmount").value = c.lineAmount > 0 ? c.lineAmount : 0;
    }

    if (prodPreviewMode === "2d") {
      $("pf_stage2d").innerHTML = GajananDraw.render2DSvg(prodForm, { calc: c, unit: prodForm.inputUnit });
    } else if (prodPreviewMode === "3d" && viewer3d) {
      viewer3d.redraw();
    }
  }

  function switchProdPreview(mode) {
    prodPreviewMode = mode;
    $("pf_tab2d").classList.toggle("active", mode === "2d");
    $("pf_tab3d").classList.toggle("active", mode === "3d");
    $("pf_tabUp").classList.toggle("active", mode === "upload");
    $("pf_stage2d").style.display = mode === "2d" ? "block" : "none";
    $("pf_stage3d").style.display = mode === "3d" ? "block" : "none";
    $("pf_stageUp").style.display = mode === "upload" ? "block" : "none";
    if (mode === "3d") {
      if (!viewer3d) viewer3d = GajananDraw.create3DViewer($("canvas3d"), function () { return prodForm; });
      setTimeout(function () { viewer3d.redraw(); }, 35);
    } else {
      updateProductLiveVisual();
    }
  }

  // ---- CONVERT TO INVOICE MODAL ----
  function openConvertInvoiceDialog(quoteId) {
    var q = quotes.find(function (x) { return x.id === quoteId; });
    if (!q) return;
    convertingQuoteId = q.id;
    var brand = settings.brands[q.brandId] || settings.brands.ge;
    var today = GajananSchema.todayYmd();
    var invType = q.gstEnabled ? "tax_invoice" : "estimate";
    var seqKey = invType === "proforma_invoice" ? "proforma" : "invoice";
    var seqNum = (settings.numbering.counters[q.brandId] && settings.numbering.counters[q.brandId][seqKey]) || 1;
    var tpl = seqKey === "proforma" ? settings.numbering.proformaFormat : settings.numbering.invoiceFormat;
    var pfx = seqKey === "proforma" ? brand.proformaPrefix : brand.invoicePrefix;
    var nextNo = GajananSchema.formatDocNumber(tpl, { prefix: pfx, clientCode: "CLIENT", seq: seqNum, seqPadding: settings.numbering.seqPadding, dateStr: today });

    $("cv_summary").innerHTML = '<strong>' + esc(q.refNo) + '</strong> &bull; ' + esc((q.clientSnapshot && q.clientSnapshot.name) || "Client") + '<br>Total: <strong>' + GajananCalc.formatINR(q.totals ? q.totals.grandTotal : 0) + '</strong>';
    $("cv_type").value = invType;
    $("cv_invNo").value = nextNo;
    $("cv_date").value = today;
    $("cv_po").value = "";
    $("cv_delivery").value = "";
    $("cv_pos").value = "Kolhapur, Maharashtra";
    $("cv_advAmt").value = "";
    $("cv_advMode").value = "upi";
    $("cv_showDrawings").checked = Boolean(settings.defaults.showDrawingsOnInvoice);
    openSheet("dlgConvert");
  }

  async function confirmConvertInvoice() {
    var q = quotes.find(function (x) { return x.id === convertingQuoteId; });
    if (!q) return;
    var invType = $("cv_type").value;
    var invDate = $("cv_date").value || GajananSchema.todayYmd();
    var gstOn = invType === "tax_invoice" ? true : (invType === "estimate" ? false : Boolean(q.gstEnabled));
    var totals = GajananCalc.calculateDocumentTotals(q.items, {
      gstEnabled: gstOn, gstRate: q.gstRate || 18, isInterState: q.isInterState,
      roundOffGrandTotal: q.roundOffGrandTotal !== false, discountAmount: q.discountAmount || 0, advancePct: 0
    });

    var advAmt = Math.max(0, Math.min(totals.grandTotal, parseFloat($("cv_advAmt").value) || 0));
    var seqKey = invType === "proforma_invoice" ? "proforma" : "invoice";
    var seqRes = await GajananDB.nextSequence(q.brandId, seqKey, "CLIENT", invDate);
    var invNo = ($("cv_invNo").value || "").trim() || seqRes.formatted;

    var inv = {
      id: GajananSchema.uid("inv"),
      invoiceNo: invNo,
      invoiceType: invType,
      sourceQuoteId: q.id,
      sourceQuoteRefNo: q.refNo,
      brandId: q.brandId,
      clientId: q.clientId || null,
      clientSnapshot: clone(q.clientSnapshot || {}),
      projectTitle: q.projectTitle || "",
      date: invDate,
      dueDate: invDate,
      poNumber: $("cv_po").value.trim(),
      deliveryDate: $("cv_delivery").value,
      placeOfSupply: $("cv_pos").value.trim(),
      defaultUnit: q.defaultUnit || "ft",
      gstEnabled: gstOn,
      gstRate: q.gstRate || 18,
      isInterState: Boolean(q.isInterState),
      roundOffGrandTotal: q.roundOffGrandTotal !== false,
      discountAmount: Number(q.discountAmount) || 0,
      showDrawingsOnInvoice: $("cv_showDrawings").checked,
      items: clone(q.items || []),
      customTerms: clone(q.customTerms || []),
      notes: q.notes || "",
      totals: totals,
      amountPaid: GajananCalc.r2(advAmt),
      balanceDue: GajananCalc.r2(Math.max(0, totals.grandTotal - advAmt)),
      paymentStatus: advAmt >= totals.grandTotal - 0.01 ? "paid" : (advAmt > 0 ? "partial" : "unpaid"),
      createdAt: GajananSchema.nowIso(),
      updatedAt: GajananSchema.nowIso()
    };
    await GajananDB.put("invoices", inv);

    if (advAmt > 0) {
      var rcp = await GajananDB.nextSequence(q.brandId, "receipt", "CLIENT", invDate);
      await GajananDB.put("payments", {
        id: GajananSchema.uid("pay"), invoiceId: inv.id, receiptNo: rcp.formatted,
        date: invDate, amount: GajananCalc.r2(advAmt), mode: $("cv_advMode").value,
        referenceNo: "", notes: "Advance on invoice creation", createdAt: GajananSchema.nowIso()
      });
    }

    q.status = "invoiced";
    q.linkedInvoiceId = inv.id;
    q.updatedAt = GajananSchema.nowIso();
    await GajananDB.put("quotations", q);

    await reloadAll();
    closeSheet("dlgConvert");
    toast("Invoice " + inv.invoiceNo + " created!");
    switchTab("invoices");
    openPdfViewer(inv, "invoice", inv.showDrawingsOnInvoice);
  }

  // ---- TAB 2: INVOICES & PAYMENTS ----
  function renderInvoicesTab() {
    var search = ($("invSearch").value || "").trim().toLowerCase();
    var list = invoices.slice().sort(function (a, b) {
      return String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date));
    }).filter(function (inv) {
      if (invoiceFilter !== "all" && inv.paymentStatus !== invoiceFilter) return false;
      if (!search) return true;
      return [inv.invoiceNo, inv.sourceQuoteRefNo, inv.clientSnapshot && inv.clientSnapshot.name].join(" ").toLowerCase().indexOf(search) >= 0;
    });

    var el = $("invoicesList");
    if (!list.length) {
      el.innerHTML = '<div class="empty-box"><strong>No invoices yet</strong>Open any quotation in the <b>Quotes</b> tab and tap <b>Make Invoice</b> to convert it in one tap.</div>';
      return;
    }

    el.innerHTML = list.map(function (inv) {
      var typeLbl = inv.invoiceType === "proforma_invoice" ? "Proforma" : (inv.invoiceType === "estimate" ? "Bill" : "Tax Invoice");
      var stCls = inv.paymentStatus === "paid" ? "badge-ok" : (inv.paymentStatus === "partial" ? "badge-warn" : "badge-err");
      var stTxt = inv.paymentStatus === "paid" ? "Paid" : (inv.paymentStatus === "partial" ? "Partial" : "Unpaid");
      return (
        '<div class="doc-card">' +
          '<div class="doc-top">' +
            '<div style="flex:1;min-width:0">' +
              '<div class="doc-ref">' + esc(inv.invoiceNo) + ' &bull; ' + esc(typeLbl) + '</div>' +
              '<div class="doc-client">' + esc((inv.clientSnapshot && inv.clientSnapshot.name) || "Client") + '</div>' +
              '<div class="doc-meta">' + esc(GajananSchema.formatDisplayDate(inv.date)) + (inv.sourceQuoteRefNo ? (' &bull; Ref: ' + esc(inv.sourceQuoteRefNo)) : '') + '</div>' +
              '<div class="doc-meta" style="margin-top:3px">Paid: <strong>' + GajananCalc.formatINR(inv.amountPaid, { decimals: 0 }) + '</strong> &bull; Balance: <strong style="color:' + (inv.balanceDue > 0.01 ? "#B91C1C" : "#166534") + '">' + GajananCalc.formatINR(inv.balanceDue, { decimals: 0 }) + '</strong></div>' +
            '</div>' +
            '<div class="doc-amt">' + GajananCalc.formatINR(inv.totals ? inv.totals.grandTotal : 0, { decimals: 0 }) + '<div style="margin-top:4px"><span class="badge ' + stCls + '">' + stTxt + '</span></div></div>' +
          '</div>' +
          '<div class="doc-actions">' +
            '<button type="button" class="btn btn-xs btn-primary" data-inv-pdf="' + esc(inv.id) + '">PDF</button>' +
            '<button type="button" class="btn btn-xs btn-soft" data-inv-pay="' + esc(inv.id) + '">+ Payment</button>' +
            '<button type="button" class="btn btn-xs btn-outline" data-inv-draw="' + esc(inv.id) + '">' + (inv.showDrawingsOnInvoice ? "Drawings: ON" : "Drawings: OFF") + '</button>' +
            '<button type="button" class="btn btn-xs btn-danger" style="margin-left:auto" data-inv-del="' + esc(inv.id) + '">Del</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(el.querySelectorAll("[data-inv-pdf]"), function (b) {
      b.addEventListener("click", function () {
        var inv = invoices.find(function (x) { return x.id === b.getAttribute("data-inv-pdf"); });
        if (inv) openPdfViewer(inv, "invoice", Boolean(inv.showDrawingsOnInvoice));
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll("[data-inv-pay]"), function (b) {
      b.addEventListener("click", function () { openPaymentDialog(b.getAttribute("data-inv-pay")); });
    });
    Array.prototype.forEach.call(el.querySelectorAll("[data-inv-draw]"), function (b) {
      b.addEventListener("click", async function () {
        var inv = invoices.find(function (x) { return x.id === b.getAttribute("data-inv-draw"); });
        if (!inv) return;
        inv.showDrawingsOnInvoice = !inv.showDrawingsOnInvoice;
        await GajananDB.put("invoices", inv);
        await reloadAll();
        renderInvoicesTab();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll("[data-inv-del]"), function (b) {
      b.addEventListener("click", async function () {
        if (!global.confirm("Delete this invoice and unlink its payment history?")) return;
        var id = b.getAttribute("data-inv-del");
        var delInv = invoices.find(function (x) { return x.id === id; });
        await GajananDB.remove("invoices", id);
        if (delInv && delInv.sourceQuoteId) {
          var lq = quotes.find(function (x) { return x.id === delInv.sourceQuoteId; });
          if (lq && lq.linkedInvoiceId === id) { lq.linkedInvoiceId = null; lq.status = "draft"; await GajananDB.put("quotations", lq); }
        }
        await reloadAll();
        renderInvoicesTab();
        toast("Invoice deleted");
      });
    });
  }

  function openPaymentDialog(invId) {
    var inv = invoices.find(function (x) { return x.id === invId; });
    if (!inv) return;
    activePaymentInvId = invId;
    var hist = payments.filter(function (p) { return p.invoiceId === invId; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    $("pay_summary").innerHTML = '<strong>' + esc(inv.invoiceNo) + '</strong> • ' + esc((inv.clientSnapshot && inv.clientSnapshot.name) || "Client") + '<br>Total: <strong>' + GajananCalc.formatINR(inv.totals.grandTotal) + '</strong> | Balance: <strong style="color:#B91C1C">' + GajananCalc.formatINR(inv.balanceDue) + '</strong>';
    $("pay_date").value = GajananSchema.todayYmd();
    $("pay_amount").value = inv.balanceDue > 0 ? inv.balanceDue : "";
    $("pay_mode").value = "upi";
    $("pay_ref").value = "";
    $("pay_note").value = "";

    $("pay_history").innerHTML = hist.length
      ? hist.map(function (p) {
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #E2E8F0;font-size:12px">' +
            '<div><strong>' + GajananCalc.formatINR(p.amount) + '</strong> (' + esc(p.mode.toUpperCase()) + ')<br><span class="hint">' + esc(GajananSchema.formatDisplayDate(p.date)) + (p.referenceNo ? (" • " + esc(p.referenceNo)) : "") + '</span></div>' +
            '<button type="button" class="btn btn-xs btn-danger" data-pdel="' + esc(p.id) + '">Del</button></div>';
        }).join("")
      : '<div class="hint">No payments recorded yet.</div>';

    Array.prototype.forEach.call($("pay_history").querySelectorAll("[data-pdel]"), function (b) {
      b.addEventListener("click", async function () {
        await GajananDB.remove("payments", b.getAttribute("data-pdel"));
        await recalcInvoicePayments(invId);
        openPaymentDialog(invId);
        renderInvoicesTab();
      });
    });
    openSheet("dlgPayment");
  }

  async function recalcInvoicePayments(invId) {
    await reloadAll();
    var inv = invoices.find(function (x) { return x.id === invId; });
    if (!inv) return;
    var paid = payments.filter(function (p) { return p.invoiceId === invId; }).reduce(function (s, p) { return s + (Number(p.amount) || 0); }, 0);
    inv.amountPaid = GajananCalc.r2(paid);
    inv.balanceDue = GajananCalc.r2(Math.max(0, inv.totals.grandTotal - paid));
    inv.paymentStatus = inv.amountPaid >= inv.totals.grandTotal - 0.01 ? "paid" : (inv.amountPaid > 0 ? "partial" : "unpaid");
    inv.updatedAt = GajananSchema.nowIso();
    await GajananDB.put("invoices", inv);
    await reloadAll();
  }

  async function savePaymentEntry() {
    var inv = invoices.find(function (x) { return x.id === activePaymentInvId; });
    if (!inv) return;
    var amt = Math.max(0, parseFloat($("pay_amount").value) || 0);
    if (amt <= 0) { toast("Enter a valid amount"); return; }
    var d = $("pay_date").value || GajananSchema.todayYmd();
    var rcp = await GajananDB.nextSequence(inv.brandId, "receipt", "CLIENT", d);
    await GajananDB.put("payments", {
      id: GajananSchema.uid("pay"),
      invoiceId: inv.id,
      receiptNo: rcp.formatted,
      date: d,
      amount: GajananCalc.r2(amt),
      mode: $("pay_mode").value,
      referenceNo: $("pay_ref").value.trim(),
      notes: $("pay_note").value.trim(),
      createdAt: GajananSchema.nowIso()
    });
    await recalcInvoicePayments(inv.id);
    closeSheet("dlgPayment");
    renderInvoicesTab();
    toast("Payment recorded (" + rcp.formatted + ")");
  }

  // ---- TAB 3: REPORTS ----
  function renderReportsTab() {
    var totalQuoted = quotes.reduce(function (s, q) { return s + ((q.totals && q.totals.grandTotal) || 0); }, 0);
    var totalInvoiced = invoices.reduce(function (s, i) { return s + ((i.totals && i.totals.grandTotal) || 0); }, 0);
    var totalPaid = invoices.reduce(function (s, i) { return s + (Number(i.amountPaid) || 0); }, 0);
    var totalDue = invoices.reduce(function (s, i) { return s + (Number(i.balanceDue) || 0); }, 0);
    var converted = quotes.filter(function (q) { return q.status === "invoiced" || q.status === "converted"; }).length;

    $("rep_kpis").innerHTML =
      '<div class="kpi-card"><div class="kpi-label">Quoted</div><div class="kpi-val">' + GajananCalc.formatINR(totalQuoted, { decimals: 0 }) + '</div><div class="kpi-sub">' + quotes.length + ' quotes (' + converted + ' invoiced)</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Invoiced</div><div class="kpi-val">' + GajananCalc.formatINR(totalInvoiced, { decimals: 0 }) + '</div><div class="kpi-sub">' + invoices.length + ' invoices</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Received</div><div class="kpi-val" style="color:#166534">' + GajananCalc.formatINR(totalPaid, { decimals: 0 }) + '</div><div class="kpi-sub">' + payments.length + ' payments</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Balance Due</div><div class="kpi-val" style="color:' + (totalDue > 0 ? "#B91C1C" : "#166534") + '">' + GajananCalc.formatINR(totalDue, { decimals: 0 }) + '</div><div class="kpi-sub">Pending collection</div></div>';

    var taxable = 0, cgst = 0, sgst = 0, igst = 0;
    invoices.forEach(function (inv) {
      if (!inv.gstEnabled || !inv.totals) return;
      taxable += inv.totals.taxableValue || 0;
      cgst += inv.totals.cgstAmount || 0;
      sgst += inv.totals.sgstAmount || 0;
      igst += inv.totals.igstAmount || 0;
    });
    $("rep_gstBox").innerHTML =
      '<div class="sum-line"><span>Taxable Value (GST Invoices)</span><strong>' + GajananCalc.formatINR(taxable) + '</strong></div>' +
      '<div class="sum-line"><span>CGST Collected</span><span>' + GajananCalc.formatINR(cgst) + '</span></div>' +
      '<div class="sum-line"><span>SGST Collected</span><span>' + GajananCalc.formatINR(sgst) + '</span></div>' +
      '<div class="sum-line"><span>IGST Collected</span><span>' + GajananCalc.formatINR(igst) + '</span></div>' +
      '<div class="sum-line" style="font-weight:800;border-top:1px solid #E2E8F0;padding-top:6px;margin-top:4px"><span>Total GST</span><span>' + GajananCalc.formatINR(cgst + sgst + igst) + '</span></div>';

    var monthly = {};
    invoices.forEach(function (inv) {
      var m = String(inv.date || "").slice(0, 7) || "Unknown";
      monthly[m] = (monthly[m] || 0) + ((inv.totals && inv.totals.grandTotal) || 0);
    });
    var keys = Object.keys(monthly).sort().slice(-6);
    var maxV = Math.max(1, keys.reduce(function (mx, k) { return Math.max(mx, monthly[k]); }, 0));
    $("rep_monthly").innerHTML = keys.length
      ? keys.map(function (k) {
          var pct = Math.max(4, Math.round((monthly[k] / maxV) * 100));
          return '<div class="bar-row"><div class="bar-top"><span>' + esc(k) + '</span><strong>' + GajananCalc.formatINR(monthly[k], { decimals: 0 }) + '</strong></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>';
        }).join("")
      : '<div class="hint">Monthly sales bars will appear once you create invoices.</div>';

    var dueList = invoices.filter(function (i) { return i.balanceDue > 0.01; });
    $("rep_pending").innerHTML = dueList.length
      ? dueList.map(function (i) {
          return '<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #E2E8F0;font-size:12.5px"><div><strong>' + esc((i.clientSnapshot && i.clientSnapshot.name) || "Client") + '</strong><br><span class="hint">' + esc(i.invoiceNo) + '</span></div><strong style="color:#B91C1C">' + GajananCalc.formatINR(i.balanceDue) + '</strong></div>';
        }).join("")
      : '<div class="hint">All invoices are settled. No pending balances!</div>';
  }

  function downloadCsv(name, rows) {
    var csv = rows.map(function (r) {
      return r.map(function (v) {
        var s = String(v === undefined || v === null ? "" : v);
        return '"' + s.replace(/"/g, '""') + '"';
      }).join(",");
    }).join("\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast("Exported " + name);
  }

  // ---- TAB 4: SETTINGS ----
  function renderSettingsTab() {
    var cards = ["ge", "ga"].map(function (bid) {
      var b = settings.brands[bid];
      return (
        '<button type="button" class="brand-card' + (editingBrandId === bid ? " selected" : "") + '" data-st-brand="' + bid + '">' +
          '<div style="font-weight:800;font-size:13px;color:' + esc(b.accentColor) + '">' + esc(b.name) + '</div>' +
          '<div class="hint">' + (settings.activeBrandId === bid ? "Active default letterhead" : "Tap to edit / activate") + '</div>' +
        '</button>'
      );
    }).join("");
    $("st_brandCards").innerHTML = cards;
    Array.prototype.forEach.call($("st_brandCards").querySelectorAll("[data-st-brand]"), function (btn) {
      btn.addEventListener("click", function () {
        var bid = btn.getAttribute("data-st-brand");
        settings.activeBrandId = bid;
        editingBrandId = bid;
        applyBrandTheme();
        renderSettingsTab();
      });
    });

    var b = settings.brands[editingBrandId];
    $("st_bName").value = b.name || "";
    $("st_bTagline").value = b.tagline || "";
    $("st_bAddr").value = b.address || "";
    $("st_bCall").value = b.phoneCalling || "";
    $("st_bWa").value = b.phoneWhatsapp || "";
    $("st_bEmail").value = b.email || "";
    $("st_bGst").value = b.gstin || "";
    $("st_bSign").value = b.signatoryName || "";
    $("st_bColor").value = b.accentColor || "#183B66";

    var bk = b.bankDetails || {};
    $("st_bkName").value = bk.bankName || "";
    $("st_bkAcc").value = bk.accountNumber || "";
    $("st_bkIfsc").value = bk.ifsc || "";
    $("st_bkBranch").value = bk.branch || "";
    $("st_upi").value = b.upiId || "";

    $("st_logoPrev").innerHTML = b.logoDataUrl ? '<img src="' + esc(b.logoDataUrl) + '">' : "No logo";
    $("st_sigPrev").innerHTML = b.signatureDataUrl ? '<img src="' + esc(b.signatureDataUrl) + '">' : "No signature";

    var d = settings.defaults;
    $("st_unitFt").classList.toggle("active", d.dimensionUnit !== "mm");
    $("st_unitMm").classList.toggle("active", d.dimensionUnit === "mm");
    $("st_gstOn").checked = Boolean(d.gstEnabled);
    $("st_gstRate").value = d.gstRate;
    $("st_advPct").value = d.defaultAdvancePct;
    $("st_invDraw").checked = Boolean(d.showDrawingsOnInvoice);

    $("st_qPrefix").value = b.quotePrefix || "GE";
    $("st_iPrefix").value = b.invoicePrefix || "GE-INV";
    $("st_qFmt").value = settings.numbering.quoteFormat;
    $("st_iFmt").value = settings.numbering.invoiceFormat;

    $("st_wcBody").innerHTML = weightChart.map(function (r) {
      return '<tr><td>' + esc(r.item) + '</td><td>' + esc(r.sizeMm) + '</td><td>' + esc(r.weightKgPerM) + '</td><td>' + esc(r.code) + '</td></tr>';
    }).join("");
  }

  async function saveSettingsFromUI() {
    var b = settings.brands[editingBrandId];
    b.name = $("st_bName").value.trim() || b.name;
    b.tagline = $("st_bTagline").value.trim();
    b.address = $("st_bAddr").value.trim();
    b.phoneCalling = $("st_bCall").value.trim();
    b.phoneWhatsapp = $("st_bWa").value.trim();
    b.email = $("st_bEmail").value.trim();
    b.gstin = $("st_bGst").value.trim().toUpperCase();
    b.signatoryName = $("st_bSign").value.trim();
    b.accentColor = $("st_bColor").value || "#183B66";
    b.bankDetails = {
      accountName: b.name,
      bankName: $("st_bkName").value.trim(),
      accountNumber: $("st_bkAcc").value.trim(),
      ifsc: $("st_bkIfsc").value.trim().toUpperCase(),
      branch: $("st_bkBranch").value.trim()
    };
    b.upiId = $("st_upi").value.trim();
    b.quotePrefix = $("st_qPrefix").value.trim().toUpperCase() || b.quotePrefix;
    b.invoicePrefix = $("st_iPrefix").value.trim().toUpperCase() || b.invoicePrefix;

    settings.defaults.gstEnabled = $("st_gstOn").checked;
    settings.defaults.gstRate = Math.max(0, parseFloat($("st_gstRate").value) || 0);
    settings.defaults.defaultAdvancePct = Math.min(100, Math.max(0, parseFloat($("st_advPct").value) || 0));
    settings.defaults.showDrawingsOnInvoice = $("st_invDraw").checked;
    settings.numbering.quoteFormat = $("st_qFmt").value.trim() || "{PREFIX}/{CLIENT_CODE}/QUOT/{SEQ}";
    settings.numbering.invoiceFormat = $("st_iFmt").value.trim() || "{PREFIX}/{FY}/{SEQ}";

    await GajananDB.saveSettings(settings);
    applyBrandTheme();
    toast("Settings saved");
  }

  // ---- A4 PDF VIEWER ----
  function openPdfViewer(doc, kind, showDrawings) {
    activePdfDocHtml = GajananPdf.buildDocumentHtml(doc, {
      kind: kind, settings: settings, weightChart: weightChart, showDrawings: showDrawings
    });
    activePdfFileName = kind === "invoice" ? (doc.invoiceNo || "invoice") : (doc.refNo || "quotation");
    $("pdfTitle").textContent = activePdfFileName;
    $("pdfScaleWrap").innerHTML = activePdfDocHtml;
    pdfZoomMode = "fit";
    $("pdfZoomBtn").textContent = "100%";
    openSheet("sheetPdf");
    setTimeout(applyPdfScale, 40);
  }

  function applyPdfScale() {
    var stage = $("pdfStage");
    var wrap = $("pdfScaleWrap");
    if (!stage || !wrap) return;
    // 190mm ~ 718px
    var naturalW = 720;
    if (pdfZoomMode === "full") {
      wrap.style.transform = "scale(1)";
      wrap.style.width = naturalW + "px";
      wrap.style.marginBottom = "0";
      return;
    }
    var avail = Math.max(260, stage.clientWidth - 22);
    var scale = Math.min(1, avail / naturalW);
    wrap.style.width = naturalW + "px";
    wrap.style.transform = "scale(" + scale.toFixed(3) + ")";
    wrap.style.transformOrigin = "top left";
    var offsetLeft = scale < 1 ? Math.max(0, (avail - naturalW * scale) / 2) : 0;
    wrap.style.marginLeft = offsetLeft + "px";
    wrap.style.marginBottom = Math.round(-(wrap.scrollHeight * (1 - scale)) + 20) + "px";
  }

  function compressImg(file, maxDim) {
    return new Promise(function (resolve, reject) {
      if (file.size > 6 * 1024 * 1024) return reject(new Error("Image too large (max 6 MB)"));
      var r = new FileReader();
      r.onerror = function () { reject(new Error("Could not read file")); };
      r.onload = function (evt) {
        var img = new Image();
        img.onerror = function () { reject(new Error("Invalid image")); };
        img.onload = function () {
          var s = Math.min(1, maxDim / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * s));
          c.height = Math.max(1, Math.round(img.height * s));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.85));
        };
        img.src = evt.target.result;
      };
      r.readAsDataURL(file);
    });
  }

  async function reloadAll() {
    settings = await GajananDB.getSettings();
    termsList = await GajananDB.getAll("terms");
    weightChart = await GajananDB.getAll("weightChart");
    quotes = await GajananDB.getAll("quotations");
    invoices = await GajananDB.getAll("invoices");
    payments = await GajananDB.getAll("payments");
  }

  // ---- WIRE EVENTS ----
  function wire() {
    // Bottom nav
    Array.prototype.forEach.call(document.querySelectorAll(".nav-btn"), function (btn) {
      btn.addEventListener("click", function () { switchTab(btn.getAttribute("data-tab")); });
    });
    // Quick top brand switcher
    $("topSwitchBtn").addEventListener("click", async function () {
      settings.activeBrandId = settings.activeBrandId === "ge" ? "ga" : "ge";
      editingBrandId = settings.activeBrandId;
      await GajananDB.saveSettings(settings);
      applyBrandTheme();
      toast("Switched to " + settings.brands[settings.activeBrandId].name);
    });

    // Home quotes actions
    $("homeNewQuoteBtn").addEventListener("click", openNewQuoteBuilder);
    $("qSearch").addEventListener("input", renderQuotesHome);
    Array.prototype.forEach.call(document.querySelectorAll("[data-qf]"), function (p) {
      p.addEventListener("click", function () {
        quoteFilter = p.getAttribute("data-qf");
        Array.prototype.forEach.call(document.querySelectorAll("[data-qf]"), function (x) { x.classList.toggle("active", x === p); });
        renderQuotesHome();
      });
    });

    // Builder top/bottom controls
    $("qb_closeBtn").addEventListener("click", function () { closeSheet("sheetBuilder"); renderQuotesHome(); });
    $("qb_samplePick").addEventListener("change", function () {
      var k = $("qb_samplePick").value;
      if (!k) return;
      loadSampleIntoBuilder(k);
      $("qb_samplePick").value = "";
    });
    $("qb_brandGeBtn").addEventListener("click", function () { draft.brandId = "ge"; $("qb_brandGeBtn").classList.add("active"); $("qb_brandGaBtn").classList.remove("active"); refreshAutoRef(); });
    $("qb_brandGaBtn").addEventListener("click", function () { draft.brandId = "ga"; $("qb_brandGaBtn").classList.add("active"); $("qb_brandGeBtn").classList.remove("active"); refreshAutoRef(); });
    $("qb_clientName").addEventListener("input", function () { draft.clientName = $("qb_clientName").value; refreshAutoRef(); });
    $("qb_clientPhone").addEventListener("input", function () { draft.clientPhone = $("qb_clientPhone").value; });
    $("qb_clientAddress").addEventListener("input", function () { draft.clientAddress = $("qb_clientAddress").value; });
    $("qb_clientGstin").addEventListener("input", function () { draft.clientGstin = $("qb_clientGstin").value; });
    $("qb_projectTitle").addEventListener("input", function () { draft.projectTitle = $("qb_projectTitle").value; });
    $("qb_refNo").addEventListener("input", function () { draft.refNo = $("qb_refNo").value; draft.refManual = true; });
    $("qb_date").addEventListener("change", function () { draft.date = $("qb_date").value; draft.validUntil = GajananSchema.addDays(draft.date, settings.defaults.quoteValidityDays || 30); $("qb_validUntil").value = draft.validUntil; refreshAutoRef(); });
    $("qb_validUntil").addEventListener("change", function () { draft.validUntil = $("qb_validUntil").value; });
    $("qb_gstOn").addEventListener("change", function () { draft.gstEnabled = $("qb_gstOn").checked; renderBuilderTotals(); });
    $("qb_gstRate").addEventListener("input", function () { draft.gstRate = Math.max(0, parseFloat($("qb_gstRate").value) || 0); renderBuilderTotals(); });
    $("qb_interState").addEventListener("change", function () { draft.isInterState = $("qb_interState").checked; renderBuilderTotals(); });
    $("qb_discount").addEventListener("input", function () { draft.discountAmount = Math.max(0, parseFloat($("qb_discount").value) || 0); renderBuilderTotals(); });
    $("qb_advancePct").addEventListener("input", function () {
      draft.advancePct = Math.min(100, Math.max(0, parseFloat($("qb_advancePct").value) || 0));
      Array.prototype.forEach.call(document.querySelectorAll("[data-qb-adv]"), function (b) { b.classList.toggle("active", Number(b.getAttribute("data-qb-adv")) === Number(draft.advancePct)); });
      renderBuilderTotals();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-qb-adv]"), function (b) {
      b.addEventListener("click", function () {
        draft.advancePct = parseInt(b.getAttribute("data-qb-adv"), 10);
        $("qb_advancePct").value = draft.advancePct;
        Array.prototype.forEach.call(document.querySelectorAll("[data-qb-adv]"), function (x) { x.classList.toggle("active", x === b); });
        renderBuilderTotals();
      });
    });
    $("qb_notes").addEventListener("input", function () { draft.notes = $("qb_notes").value; });
    $("qb_termsPreset").addEventListener("change", function () {
      var t = termsList.find(function (x) { return x.id === $("qb_termsPreset").value; });
      if (t) { draft.termsId = t.id; draft.customTerms = t.lines.slice(); $("qb_termsText").value = draft.customTerms.join("\n"); }
    });
    $("qb_coverLetter").addEventListener("change", function () { draft.showCoverLetter = $("qb_coverLetter").checked; });
    $("qb_weightChart").addEventListener("change", function () { draft.showWeightChart = $("qb_weightChart").checked; });

    $("qb_addProductBtn").addEventListener("click", function () { openProductSheet(-1, "2d"); });
    $("qb_saveBtn").addEventListener("click", async function () {
      var saved = await persistCurrentDraft(false);
      if (saved) $("builderTitle").textContent = saved.refNo;
    });
    $("qb_pdfBtn").addEventListener("click", async function () {
      var saved = await persistCurrentDraft(true);
      if (saved) openPdfViewer(saved, "quotation", true);
    });
    $("qb_invBtn").addEventListener("click", async function () {
      var saved = await persistCurrentDraft(true);
      if (saved) openConvertInvoiceDialog(saved.id);
    });

    // Product Sheet controls
    $("pf_closeBtn").addEventListener("click", function () { closeSheet("sheetProduct"); });
    $("pf_saveBtnTop").addEventListener("click", saveProductFromSheet);
    $("pf_saveBtn").addEventListener("click", saveProductFromSheet);

    function switchProdUnit(newUnit) {
      if (prodForm.inputUnit === newUnit) return;
      var wFt = GajananCalc.toFeet(prodForm.width, prodForm.inputUnit, prodForm.widthIn);
      var hFt = GajananCalc.toFeet(prodForm.height, prodForm.inputUnit, prodForm.heightIn);
      prodForm.inputUnit = newUnit;
      if (newUnit === "mm") {
        prodForm.width = GajananCalc.feetToMmInt(wFt); prodForm.widthIn = 0;
        prodForm.height = GajananCalc.feetToMmInt(hFt); prodForm.heightIn = 0;
      } else {
        prodForm.width = GajananCalc.r2(wFt); prodForm.widthIn = 0;
        prodForm.height = GajananCalc.r2(hFt); prodForm.heightIn = 0;
      }
      renderProductForm();
    }
    $("pf_unitFt").addEventListener("click", function () { switchProdUnit("ft"); });
    $("pf_unitMm").addEventListener("click", function () { switchProdUnit("mm"); });

    ["pf_width", "pf_widthIn", "pf_height", "pf_heightIn", "pf_directArea", "pf_qty", "pf_rate"].forEach(function (id) {
      $(id).addEventListener("input", function () {
        var val = $(id).value;
        var map = { pf_width: "width", pf_widthIn: "widthIn", pf_height: "height", pf_heightIn: "heightIn", pf_directArea: "directArea", pf_qty: "qty", pf_rate: "rate" };
        if (id === "pf_rate") prodForm.rate = val === "" ? "" : (parseFloat(val) || 0);
        else prodForm[map[id]] = parseFloat(val) || 0;
        updateProductLiveVisual();
      });
    });

    $("pf_finalAmount").addEventListener("input", function () {
      var raw = $("pf_finalAmount").value.trim();
      if (raw === "") {
        prodForm.manualAmount = false;
        prodForm.manualAmountValue = 0;
      } else {
        prodForm.manualAmount = true;
        prodForm.manualAmountValue = Math.max(0, parseFloat(raw) || 0);
      }
      var wrap = $("pf_amountWrap");
      wrap.classList.toggle("manual", prodForm.manualAmount);
      $("pf_amtModeBadge").textContent = prodForm.manualAmount ? "Manual amount" : "Auto";
      $("pf_resetAutoBtn").style.display = prodForm.manualAmount ? "inline" : "none";
    });
    $("pf_resetAutoBtn").addEventListener("click", function () {
      prodForm.manualAmount = false;
      updateProductLiveVisual();
    });

    $("pf_rateHintBtn").addEventListener("click", function () {
      var p = PRODUCTS.find(function (x) { return x.id === prodForm.category; });
      if (!p) return;
      prodForm.rate = p.hintRate;
      prodForm.manualAmount = false;
      $("pf_rate").value = p.hintRate;
      updateProductLiveVisual();
    });

    $("pf_unit").addEventListener("change", function () { prodForm.pricingUnit = $("pf_unit").value; renderProductForm(); });
    $("pf_directToggle").addEventListener("change", function () { prodForm.useDirectArea = $("pf_directToggle").checked; $("pf_directInputWrap").style.display = prodForm.useDirectArea ? "flex" : "none"; updateProductLiveVisual(); });
    $("pf_title").addEventListener("input", function () { prodForm.title = $("pf_title").value; });
    $("pf_location").addEventListener("input", function () { prodForm.location = $("pf_location").value; });
    $("pf_desc").addEventListener("input", function () { prodForm.description = $("pf_desc").value; });
    $("pf_optionNote").addEventListener("input", function () { prodForm.optionNote = $("pf_optionNote").value; });
    $("pf_hsn").addEventListener("input", function () { prodForm.hsnSacCode = $("pf_hsn").value; });

    // Grill shape switcher
    Array.prototype.forEach.call(document.querySelectorAll("[data-gshape]"), function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-gshape");
        var u = prodForm.inputUnit;
        var f8 = u === "mm" ? 2438 : 8, f3 = u === "mm" ? 914 : 3;
        if (mode === "flat") {
          prodForm.pricingUnit = "sqft"; prodForm.drawing.config.foldMode = "flat";
        } else if (mode === "L") {
          prodForm.pricingUnit = "multi_sqft"; prodForm.drawing.config.foldMode = "L";
          prodForm.segments = [{ label: "Front", length: f8, unit: u }, { label: "Side Return", length: f3, unit: u }];
        } else {
          prodForm.pricingUnit = "multi_sqft"; prodForm.drawing.config.foldMode = "U";
          prodForm.segments = [{ label: "Left", length: f3, unit: u }, { label: "Front", length: f8, unit: u }, { label: "Right", length: f3, unit: u }];
        }
        renderProductForm();
      });
    });
    $("pf_addSegBtn").addEventListener("click", function () {
      prodForm.segments.push({ label: "Side " + (prodForm.segments.length + 1), length: prodForm.inputUnit === "mm" ? 914 : 3, unit: prodForm.inputUnit });
      renderSegmentsUI();
      updateProductLiveVisual();
    });

    // Contextual drawing inputs
    $("pf_hasMesh").addEventListener("change", function () { prodForm.drawing.config.hasMesh = $("pf_hasMesh").checked; updateProductLiveVisual(); });
    $("pf_doorStyle").addEventListener("change", function () { prodForm.drawing.config.doorStyle = $("pf_doorStyle").value; updateProductLiveVisual(); });
    $("pf_panels").addEventListener("change", function () { prodForm.drawing.config.panels = parseInt($("pf_panels").value, 10) || 3; updateProductLiveVisual(); });
    $("pf_doorBay").addEventListener("change", function () { prodForm.drawing.config.doorBay = $("pf_doorBay").value; updateProductLiveVisual(); });
    $("pf_plantVase").addEventListener("change", function () { prodForm.drawing.config.hasPlantVase = $("pf_plantVase").checked; updateProductLiveVisual(); });
    $("pf_exhaustFan").addEventListener("change", function () { prodForm.drawing.config.exhaustFan = $("pf_exhaustFan").checked; updateProductLiveVisual(); });

    // Drawing mode & 3D controls
    $("pf_tab2d").addEventListener("click", function () { switchProdPreview("2d"); });
    $("pf_tab3d").addEventListener("click", function () { switchProdPreview("3d"); });
    $("pf_tabUp").addEventListener("click", function () { switchProdPreview("upload"); });
    $("camFront").addEventListener("click", function () { if (viewer3d) viewer3d.setView("front"); });
    $("camIso").addEventListener("click", function () { if (viewer3d) viewer3d.setView("iso"); });
    $("camSide").addEventListener("click", function () { if (viewer3d) viewer3d.setView("side"); });
    $("camZoomIn").addEventListener("click", function () { if (viewer3d) viewer3d.zoomBy(1.18); });
    $("camZoomOut").addEventListener("click", function () { if (viewer3d) viewer3d.zoomBy(0.84); });
    $("pf_snap3dBtn").addEventListener("click", function () {
      if (!viewer3d) viewer3d = GajananDraw.create3DViewer($("canvas3d"), function () { return prodForm; });
      prodForm.drawing.snapshotDataUrl = viewer3d.captureSnapshot();
      prodForm.drawing.uploadedImageDataUrl = "";
      updateSnapshotBadge();
      toast("3D image saved for Quotation PDF");
    });
    $("pf_clearSnapBtn").addEventListener("click", function () {
      prodForm.drawing.snapshotDataUrl = "";
      updateSnapshotBadge();
    });
    $("pf_photoInput").addEventListener("change", async function (evt) {
      var f = evt.target.files && evt.target.files[0]; if (!f) return;
      try {
        prodForm.drawing.uploadedImageDataUrl = await compressImg(f, 720);
        prodForm.drawing.type = "upload";
        updateSnapshotBadge();
        toast("Photo sketch attached");
      } catch (e) { toast(e.message || "Upload failed"); }
      evt.target.value = "";
    });
    $("pf_clearPhotoBtn").addEventListener("click", function () {
      prodForm.drawing.uploadedImageDataUrl = "";
      prodForm.drawing.type = "parametric";
      updateSnapshotBadge();
    });

    // Convert to Invoice dialog
    $("cv_closeBtn").addEventListener("click", function () { closeSheet("dlgConvert"); });
    $("cv_cancelBtn").addEventListener("click", function () { closeSheet("dlgConvert"); });
    $("cv_confirmBtn").addEventListener("click", confirmConvertInvoice);
    Array.prototype.forEach.call(document.querySelectorAll("[data-cv-adv]"), function (b) {
      b.addEventListener("click", function () {
        var q = quotes.find(function (x) { return x.id === convertingQuoteId; });
        if (!q || !q.totals) return;
        var pct = parseInt(b.getAttribute("data-cv-adv"), 10);
        $("cv_advAmt").value = pct === 0 ? "" : Math.round(q.totals.grandTotal * pct / 100);
      });
    });

    // Invoices tab
    $("invSearch").addEventListener("input", renderInvoicesTab);
    Array.prototype.forEach.call(document.querySelectorAll("[data-invf]"), function (p) {
      p.addEventListener("click", function () {
        invoiceFilter = p.getAttribute("data-invf");
        Array.prototype.forEach.call(document.querySelectorAll("[data-invf]"), function (x) { x.classList.toggle("active", x === p); });
        renderInvoicesTab();
      });
    });

    // Payment dialog
    $("pay_closeBtn").addEventListener("click", function () { closeSheet("dlgPayment"); });
    $("pay_cancelBtn").addEventListener("click", function () { closeSheet("dlgPayment"); });
    $("pay_saveBtn").addEventListener("click", savePaymentEntry);
    Array.prototype.forEach.call(document.querySelectorAll("[data-pay-pct]"), function (b) {
      b.addEventListener("click", function () {
        var inv = invoices.find(function (x) { return x.id === activePaymentInvId; });
        if (!inv) return;
        var pct = parseInt(b.getAttribute("data-pay-pct"), 10);
        $("pay_amount").value = pct === 100 ? inv.balanceDue : Math.round(inv.totals.grandTotal * pct / 100);
      });
    });

    // Reports CSV export
    $("expInvoicesCsv").addEventListener("click", function () {
      var rows = [["Invoice No", "Type", "Date", "Client", "Quote Ref", "Taxable", "GST", "Grand Total", "Paid", "Balance", "Status"]];
      invoices.forEach(function (i) {
        rows.push([i.invoiceNo, i.invoiceType, i.date, (i.clientSnapshot && i.clientSnapshot.name) || "", i.sourceQuoteRefNo || "", i.totals.taxableValue, i.totals.gstAmount, i.totals.grandTotal, i.amountPaid, i.balanceDue, i.paymentStatus]);
      });
      downloadCsv("gajanan-invoices.csv", rows);
    });
    $("expPaymentsCsv").addEventListener("click", function () {
      var rows = [["Receipt No", "Date", "Invoice ID", "Amount", "Mode", "Ref No", "Notes"]];
      payments.forEach(function (p) { rows.push([p.receiptNo, p.date, p.invoiceId, p.amount, p.mode, p.referenceNo || "", p.notes || ""]); });
      downloadCsv("gajanan-payments.csv", rows);
    });
    $("expQuotesCsv").addEventListener("click", function () {
      var rows = [["Quote No", "Date", "Client", "Project", "Area SqFt", "Total", "Status"]];
      quotes.forEach(function (q) { rows.push([q.refNo, q.date, (q.clientSnapshot && q.clientSnapshot.name) || "", q.projectTitle || "", q.totals.totalAreaSqft, q.totals.grandTotal, q.status]); });
      downloadCsv("gajanan-quotations.csv", rows);
    });

    // PDF viewer controls
    $("pdfCloseBtn").addEventListener("click", function () { closeSheet("sheetPdf"); });
    $("pdfZoomBtn").addEventListener("click", function () {
      pdfZoomMode = pdfZoomMode === "fit" ? "full" : "fit";
      $("pdfZoomBtn").textContent = pdfZoomMode === "fit" ? "100%" : "Fit";
      applyPdfScale();
    });
    $("pdfPrintBtn").addEventListener("click", async function () {
      var res = await GajananPdf.exportOrPrintPdf(activePdfDocHtml, activePdfFileName);
      if (res.mode === "native_share") toast("PDF shared!");
      else if (res.mode === "print") toast("Select 'Save as PDF' in print dialog");
    });
    $("pdfDlBtn").addEventListener("click", function () {
      GajananPdf.downloadHtmlDoc(activePdfDocHtml, activePdfFileName);
      toast("Downloaded HTML copy");
    });
    window.addEventListener("resize", function () {
      if ($("sheetPdf").classList.contains("open")) applyPdfScale();
      if (prodPreviewMode === "3d" && viewer3d && $("sheetProduct").classList.contains("open")) viewer3d.redraw();
    });

    // Settings controls
    $("st_unitFt").addEventListener("click", function () { settings.defaults.dimensionUnit = "ft"; $("st_unitFt").classList.add("active"); $("st_unitMm").classList.remove("active"); });
    $("st_unitMm").addEventListener("click", function () { settings.defaults.dimensionUnit = "mm"; $("st_unitMm").classList.add("active"); $("st_unitFt").classList.remove("active"); });
    $("st_saveBtn").addEventListener("click", saveSettingsFromUI);
    $("st_logoInput").addEventListener("change", async function (evt) {
      var f = evt.target.files && evt.target.files[0]; if (!f) return;
      try { settings.brands[editingBrandId].logoDataUrl = await compressImg(f, 400); await GajananDB.saveSettings(settings); renderSettingsTab(); applyBrandTheme(); toast("Logo updated"); }
      catch (e) { toast(e.message); }
      evt.target.value = "";
    });
    $("st_logoClear").addEventListener("click", async function () { settings.brands[editingBrandId].logoDataUrl = ""; await GajananDB.saveSettings(settings); renderSettingsTab(); applyBrandTheme(); });
    $("st_sigInput").addEventListener("change", async function (evt) {
      var f = evt.target.files && evt.target.files[0]; if (!f) return;
      try { settings.brands[editingBrandId].signatureDataUrl = await compressImg(f, 400); await GajananDB.saveSettings(settings); renderSettingsTab(); toast("Signature updated"); }
      catch (e) { toast(e.message); }
      evt.target.value = "";
    });
    $("st_sigClear").addEventListener("click", async function () { settings.brands[editingBrandId].signatureDataUrl = ""; await GajananDB.saveSettings(settings); renderSettingsTab(); });

    $("st_exportJson").addEventListener("click", async function () {
      await GajananDB.markBackupDone();
      var full = await GajananDB.exportAll();
      var blob = new Blob([JSON.stringify(full, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "gajanan-backup-" + GajananSchema.todayYmd() + ".json";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      toast("Backup downloaded");
    });
    $("st_importJson").addEventListener("change", function (evt) {
      var f = evt.target.files && evt.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = async function (e) {
        try {
          await GajananDB.importAll(JSON.parse(e.target.result));
          await reloadAll(); applyBrandTheme(); renderSettingsTab(); renderQuotesHome();
          toast("Backup restored!");
        } catch (err) { toast("Restore failed: " + err.message); }
      };
      r.readAsText(f); evt.target.value = "";
    });
    $("st_runChecks").addEventListener("click", async function () {
      var math = GajananCalc.runVerificationSuite();
      var okDb = await GajananDB.probeReadWrite();
      var passed = math.filter(function (x) { return x.ok; }).length;
      $("st_checkOut").innerHTML =
        '<div style="font-size:12px;margin-top:8px"><strong>Storage:</strong> ' + (okDb ? "PASS" : "FAIL") + ' &bull; <strong>Math &amp; Words:</strong> ' + passed + '/' + math.length + ' PASS</div>' +
        math.map(function (m) { return '<div class="hint">' + (m.ok ? "✓ " : "✕ ") + esc(m.name) + '</div>'; }).join("");
    });
    $("st_resetBtn").addEventListener("click", async function () {
      if (!global.confirm("Reset all app data to factory defaults? Back up first if needed.")) return;
      await GajananDB.resetToDefaults();
      await reloadAll(); editingBrandId = settings.activeBrandId; applyBrandTheme(); renderSettingsTab(); renderQuotesHome();
      toast("Reset complete");
    });
  }

  function saveProductFromSheet() {
    var copy = clone(prodForm);
    copy.title = (copy.title || "Product").trim();
    if (!copy.manualAmount) {
      var calc = GajananCalc.calculateLineItem(copy, { defaultUnit: copy.inputUnit });
      copy.manualAmountValue = calc.autoAmount;
    }
    if (editingProdIdx >= 0) {
      draft.items[editingProdIdx] = copy;
      toast("Product updated");
    } else {
      draft.items.push(copy);
      toast("Product added");
    }
    closeSheet("sheetProduct");
    renderBuilderItems();
  }

  async function boot() {
    await GajananDB.init();
    await reloadAll();
    editingBrandId = settings.activeBrandId || "ge";
    applyBrandTheme();
    renderQuotesHome();
    wire();
  }

  document.addEventListener("DOMContentLoaded", boot);
})(window);
