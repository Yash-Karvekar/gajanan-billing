(function (global) {
  "use strict";

  var SCHEMA_VERSION = 1;

  function uid(prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function todayYmd() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function addDays(ymd, days) {
    var d = ymd ? new Date(ymd + "T00:00:00") : new Date();
    if (isNaN(d.getTime())) d = new Date();
    d.setDate(d.getDate() + (parseInt(days, 10) || 0));
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function formatDisplayDate(ymd) {
    if (!ymd) return "";
    var parts = String(ymd).split("-");
    if (parts.length !== 3) return String(ymd);
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  function getIndianFY(dateStr) {
    var d = dateStr ? new Date(dateStr + "T00:00:00") : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var year = d.getFullYear();
    var month = d.getMonth();
    var startYear = month >= 3 ? year : year - 1;
    var endShort = String((startYear + 1) % 100).padStart(2, "0");
    return startYear + "-" + endShort;
  }

  function sanitizeClientCode(raw) {
    var s = String(raw || "CLIENT").toUpperCase().replace(/[^A-Z0-9]/g, "");
    return (s.slice(0, 8) || "CLIENT");
  }

  function padSeq(num, padding) {
    var p = Math.max(1, Math.min(6, parseInt(padding, 10) || 2));
    return String(Math.max(1, parseInt(num, 10) || 1)).padStart(p, "0");
  }

  function formatDocNumber(template, opts) {
    var tpl = String(template || "{PREFIX}/{FY}/{SEQ}");
    var d = opts.dateStr ? new Date(opts.dateStr + "T00:00:00") : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var map = {
      "{PREFIX}": opts.prefix || "GE",
      "{FY}": getIndianFY(opts.dateStr),
      "{CLIENT_CODE}": sanitizeClientCode(opts.clientCode || "CLIENT"),
      "{SEQ}": padSeq(opts.seq || 1, opts.seqPadding || 2),
      "{YYYY}": String(d.getFullYear()),
      "{MM}": String(d.getMonth() + 1).padStart(2, "0")
    };
    return tpl.replace(/\{PREFIX\}|\{FY\}|\{CLIENT_CODE\}|\{SEQ\}|\{YYYY\}|\{MM\}/g, function (m) {
      return map[m] !== undefined ? map[m] : m;
    });
  }

  function createDefaultSettings() {
    return {
      activeBrandId: "ge",
      brands: {
        ge: {
          id: "ge",
          name: "Gajanan Engineering & Steel Fabrication",
          shortName: "Gajanan Engg.",
          tagline: "Aluminum Windows, Doors, Partitions, Structural Glazing, Aluminum Panelling & Glass Curtain Wall.",
          address: "Plot No. 11, Unit No. 1, Ambai Defense Colony, Near Siber College, Kolhapur.",
          phoneCalling: "9422044476",
          phoneWhatsapp: "8055262562",
          landline: "",
          email: "",
          website: "",
          gstin: "",
          chequePayee: "Gajanan Engineering & Steel Fabrication",
          signatoryName: "Arvind P. Patel",
          signatoryRole: "Authorized Signatory",
          bankDetails: {
            accountName: "",
            bankName: "",
            accountNumber: "",
            ifsc: "",
            branch: ""
          },
          upiId: "",
          logoDataUrl: "",
          signatureDataUrl: "",
          quotePrefix: "GE",
          proformaPrefix: "GE-PI",
          invoicePrefix: "GE-INV",
          accentColor: "#183B66"
        },
        ga: {
          id: "ga",
          name: "Gajanan Aluminums",
          shortName: "Gajanan Aluminums",
          tagline: "Aluminum Windows, Doors, Partitions, Structural Glazing, Aluminum Panelling & Glass Curtain Wall.",
          address: "Plot No. 11, Unit No. 1, Ambai Defense Colony, Near Siber College, Kolhapur.",
          phoneCalling: "9422044476",
          phoneWhatsapp: "8055262562",
          landline: "",
          email: "",
          website: "",
          gstin: "",
          chequePayee: "Gajanan Aluminums",
          signatoryName: "Arvind P. Patel",
          signatoryRole: "Authorized Signatory",
          bankDetails: {
            accountName: "",
            bankName: "",
            accountNumber: "",
            ifsc: "",
            branch: ""
          },
          upiId: "",
          logoDataUrl: "",
          signatureDataUrl: "",
          quotePrefix: "GA",
          proformaPrefix: "GA-PI",
          invoicePrefix: "GA-INV",
          accentColor: "#0F515B"
        }
      },
      defaults: {
        dimensionUnit: "ft",
        gstEnabled: true,
        gstRate: 18,
        quoteValidityDays: 30,
        defaultAdvancePct: 50,
        deliveryDays: 30,
        includeCoverLetter: false,
        includeWeightChart: false,
        showDrawingsOnInvoice: false,
        roundOffGrandTotal: true,
        interStateDefault: false,
        defaultHsnSac: "",
        jurisdiction: "Kolhapur"
      },
      numbering: {
        quoteFormat: "{PREFIX}/{CLIENT_CODE}/QUOT/{SEQ}",
        proformaFormat: "{PREFIX}/{FY}/{SEQ}",
        invoiceFormat: "{PREFIX}/{FY}/{SEQ}",
        receiptFormat: "RCP/{FY}/{SEQ}",
        seqPadding: 2,
        counters: {
          ge: { quote: 1, proforma: 1, invoice: 1, receipt: 1 },
          ga: { quote: 1, proforma: 1, invoice: 1, receipt: 1 }
        }
      },
      coverLetter: {
        salutation: "Dear Sir / Madam,",
        bodyParagraphs: [
          "Thank you for giving us the opportunity to submit our quotation for your Aluminum Windows, Doors, Partitions, Structural Glazing, and Steel Fabrication work.",
          "Our proposal has been prepared as per your site dimensions and quality specifications. Please find enclosed the product-wise 2D/3D drawings, technical descriptions, pricing summary, and standard terms & conditions.",
          "We look forward to your valued order and assure you of timely execution and quality workmanship."
        ],
        closing: "Warm regards,"
      }
    };
  }

  function createSeedSpecs() {
    return [
      { id: "sp_01", group: "series", label: "3/4\" Series Medium", value: "3/4\" series medium weight Aluminum section" },
      { id: "sp_02", group: "series", label: "Partition 2.5\"×1.5\"", value: "2.5\" × 1.5\" Partition Section Medium Weight" },
      { id: "sp_03", group: "series", label: "Tubular 40×65mm", value: "Anodized extruded tubular section 40mm × 65mm" },
      { id: "sp_04", group: "make", label: "Jindal Aluminum", value: "Jindal Aluminum Ltd. Make" },
      { id: "sp_05", group: "glass", label: "4mm Modi/SG Glass", value: "4mm Modiguard / Saint Gobain make glass" },
      { id: "sp_06", group: "glass", label: "5mm Plain Glass", value: "5mm thick plain glass (Modiguard / Saint Gobain)" },
      { id: "sp_07", group: "board", label: "12mm Particle Board", value: "12mm both-side laminated particle board (Vilson Make)" },
      { id: "sp_08", group: "mesh", label: "SS Mosquito Net", value: "Stainless steel mosquito net" },
      { id: "sp_09", group: "hardware", label: "Star Concealed Lock", value: "Star make concealed locks" },
      { id: "sp_10", group: "hardware", label: "Brass Popat Lock", value: "Brass Popat Lock" },
      { id: "sp_11", group: "hardware", label: "Imported Bearing (10 Yr)", value: "Imported Bearing — 10 years warranty" },
      { id: "sp_12", group: "hardware", label: "Hyper Door Closer", value: "Hyper Make Door Closer" },
      { id: "sp_13", group: "finish", label: "Powder Coated", value: "Powder coated finish" },
      { id: "sp_14", group: "finish", label: "Anodized (+3 µm)", value: "Gloss finish anodizing (+3 microns film thickness)" },
      { id: "sp_15", group: "steel", label: "25×5 Flat + 12mm Bar", value: "25×5mm MS flat frame with 12mm square bars" },
      { id: "sp_16", group: "steel", label: "25×25×5 Angle + GI Mesh", value: "25×25×5 MS Angle frame, heavy G.I. chain link mesh" }
    ];
  }

  function createSeedWeightChart() {
    return [
      { id: "wc_01", item: "Door Partition Section", sizeMm: "63.50 x 38.10 x 1.17", weightKgPerM: 0.681, page: "9", code: "20054", catalogue: "L-2008" },
      { id: "wc_02", item: "Door Shutter Bottom Rail", sizeMm: "114.30 x 25.40 x 1.29", weightKgPerM: 1.139, page: "1", code: "19541", catalogue: "L-2008" },
      { id: "wc_03", item: "Door Shutter Middle Rail", sizeMm: "49.91 x 44.45 x 0.98", weightKgPerM: 0.607, page: "8", code: "20042", catalogue: "L-2008" },
      { id: "wc_04", item: "Door Shutter Top Rail", sizeMm: "47.62 x 10.15 x 0.99", weightKgPerM: 0.537, page: "1", code: "19576", catalogue: "L-2008" },
      { id: "wc_05", item: "Shutter Styles / Door Vertical", sizeMm: "47.62 x 44.45 x 1.35", weightKgPerM: 0.759, page: "1", code: "19547", catalogue: "L-2008" }
    ];
  }

  function createSeedRateCard() {
    return [
      { id: "rc_01", item: "2-Track Sliding Window", unit: "sqft", rate: 250, category: "sliding_2t" },
      { id: "rc_02", item: "3-Track Mesh Window", unit: "sqft", rate: 350, category: "sliding_3t" },
      { id: "rc_03", item: "3-Track Powder Coated", unit: "sqft", rate: 375, category: "sliding_3t" },
      { id: "rc_04", item: "4-Track Mesh Window", unit: "sqft", rate: 475, category: "sliding_4t" },
      { id: "rc_05", item: "Fixed Window", unit: "sqft", rate: 250, category: "fixed_window" },
      { id: "rc_06", item: "Aluminum Partition", unit: "sqft", rate: 310, category: "partition_door" },
      { id: "rc_07", item: "Single Leaf Shutter Door", unit: "sqft", rate: 500, category: "door_single" },
      { id: "rc_08", item: "Door Extra over Partition", unit: "sqft", rate: 150, category: "door_single" },
      { id: "rc_09", item: "MS Grill Work", unit: "sqft", rate: 160, category: "grill" },
      { id: "rc_10", item: "Plant Vase Platform", unit: "sqft", rate: 150, category: "custom" },
      { id: "rc_11", item: "Glass Railing", unit: "rft", rate: 1200, category: "railing_glass" },
      { id: "rc_12", item: "Staircase Railing", unit: "rft", rate: 750, category: "railing_steel" },
      { id: "rc_13", item: "Chainlink Fencing (Heavy)", unit: "sqft", rate: 200, category: "fencing" },
      { id: "rc_14", item: "Louvers with Mesh", unit: "nos", rate: 1500, category: "louver" },
      { id: "rc_15", item: "Door Closer (Hyper Make)", unit: "nos", rate: 995, category: "custom" },
      { id: "rc_16", item: "Acid (NR) Frosting", unit: "sqft", rate: 80, category: "custom" }
    ];
  }

  function createSeedTerms() {
    return [
      {
        id: "trm_std",
        name: "Standard (50% Advance)",
        lines: [
          "50% advance payment with order confirmation; balance on completion of work.",
          "Rates are negotiable at the time of discussion and final site requirement.",
          "Final billing will be based on actual site measurements after installation.",
          "Quotation validity: 30 days from date of issue.",
          "Civil, carpentry, or wall-breaking work excluded unless mentioned."
        ]
      },
      {
        id: "trm_part",
        name: "Aluminum Partition (75% Advance)",
        lines: [
          "75% advance payment expected along with order confirmation.",
          "Door closer charged extra (₹750 to ₹1,500 per unit depending on make).",
          "Final billing based on actual completed measurements.",
          "Quotation validity: 30 days from date of issue."
        ]
      },
      {
        id: "trm_boq",
        name: "Corporate / BOQ (Material + Labour)",
        lines: [
          "Material payment: 50% against pro-invoice as per work requirement, 50% against delivery on site.",
          "Labour payment: 100% after completion of work.",
          "Mode of payment: By cheque / NEFT / UPI in favor of the business entity above.",
          "Work completion: Within 60 days from work order and clear site handover.",
          "Warranty: 1 year against manufacturing defects (excluding glass breakage).",
          "Subject to Kolhapur jurisdiction."
        ]
      }
    ];
  }

  function createEmptyState() {
    var ts = nowIso();
    return {
      schemaVersion: SCHEMA_VERSION,
      settings: createDefaultSettings(),
      clients: [],
      quotations: [],
      invoices: [],
      payments: [],
      specs: createSeedSpecs(),
      terms: createSeedTerms(),
      weightChart: createSeedWeightChart(),
      rateCard: createSeedRateCard(),
      auditMeta: {
        createdAt: ts,
        updatedAt: ts,
        lastBackupAt: null,
        totalBackups: 0
      }
    };
  }

  function validateState(state) {
    var errors = [];
    if (!state || typeof state !== "object") return { valid: false, errors: ["State must be an object."] };
    if (state.schemaVersion !== SCHEMA_VERSION) errors.push("Unsupported schemaVersion: " + String(state.schemaVersion));
    var s = state.settings;
    if (!s || typeof s !== "object") {
      errors.push("Missing settings object.");
    } else {
      if (s.activeBrandId !== "ge" && s.activeBrandId !== "ga") errors.push("Invalid activeBrandId.");
      ["ge", "ga"].forEach(function (bid) {
        var b = s.brands && s.brands[bid];
        if (!b || !b.name) errors.push("Missing brand: " + bid);
      });
    }
    ["clients", "quotations", "invoices", "payments", "specs", "terms", "weightChart", "rateCard"].forEach(function (col) {
      if (!Array.isArray(state[col])) errors.push("Collection '" + col + "' must be an array.");
    });
    return { valid: errors.length === 0, errors: errors };
  }

  global.GajananSchema = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    uid: uid,
    nowIso: nowIso,
    todayYmd: todayYmd,
    addDays: addDays,
    formatDisplayDate: formatDisplayDate,
    getIndianFY: getIndianFY,
    sanitizeClientCode: sanitizeClientCode,
    padSeq: padSeq,
    formatDocNumber: formatDocNumber,
    createDefaultSettings: createDefaultSettings,
    createSeedSpecs: createSeedSpecs,
    createSeedWeightChart: createSeedWeightChart,
    createSeedRateCard: createSeedRateCard,
    createSeedTerms: createSeedTerms,
    createEmptyState: createEmptyState,
    validateState: validateState
  };
})(window);
