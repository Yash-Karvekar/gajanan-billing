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

  /**
   * Computes Indian Financial Year string (April - March), e.g., "2026-27".
   */
  function getIndianFY(dateStr) {
    var d = dateStr ? new Date(dateStr + "T00:00:00") : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var year = d.getFullYear();
    var month = d.getMonth(); // 0 = Jan, 3 = Apr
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

  /**
   * Generates a formatted reference/invoice number from template tokens.
   * Supported tokens: {PREFIX}, {FY}, {CLIENT_CODE}, {SEQ}, {YYYY}, {MM}
   */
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
          accentColor: "#1E3A5F"
        },
        ga: {
          id: "ga",
          name: "Gajanan Aluminums",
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
          accentColor: "#0F4C5C"
        }
      },
      defaults: {
        dimensionUnit: "ft", // "ft" (Feet & Inches) or "mm" (Millimeters)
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
        salutation: "Dear Customer,",
        bodyParagraphs: [
          "Thank you for considering us for your Aluminum Windows, Doors, Partitions, Structural Glazing, and Steel Fabrication requirements.",
          "Our proposal has been prepared carefully to match your site dimensions, finish expectations, and long-term durability needs. Please find enclosed the item-wise drawings, technical specifications, pricing summary, and standard terms & conditions for your review.",
          "We look forward to working with you and completing the project on schedule."
        ],
        closing: "Warm regards,"
      }
    };
  }

  function createSeedSpecs() {
    return [
      { id: "sp_01", group: "series", label: "3/4\" Series Medium Weight", value: "3/4\" series medium weight Aluminum section" },
      { id: "sp_02", group: "series", label: "Partition Section 2.5\" × 1.5\"", value: "2.5\" × 1.5\" Partition Section Medium Weight" },
      { id: "sp_03", group: "series", label: "Tubular Partition 40mm × 65mm", value: "Anodized extruded tubular section 40mm × 65mm" },
      { id: "sp_04", group: "make", label: "Jindal Aluminum Ltd.", value: "Jindal Aluminum Ltd. Make" },
      { id: "sp_05", group: "glass", label: "4mm Modi / Saint Gobain", value: "4mm Modiguard / Saint Gobain make glass" },
      { id: "sp_06", group: "glass", label: "5mm Plain Modi / Saint Gobain", value: "5mm thick plain (Modiguard / Saint Gobain)" },
      { id: "sp_07", group: "board", label: "12mm Laminated Particle Board", value: "12mm both-side laminated particle board (Vilson Make)" },
      { id: "sp_08", group: "mesh", label: "SS Mosquito Net", value: "Stainless steel mosquito net" },
      { id: "sp_09", group: "hardware", label: "Star Concealed Lock", value: "Star make concealed locks" },
      { id: "sp_10", group: "hardware", label: "Brass Popat Lock", value: "Brass Popat Lock" },
      { id: "sp_11", group: "hardware", label: "Imported Bearing (10 Yr Warranty)", value: "Imported Bearing — 10 years warranty" },
      { id: "sp_12", group: "hardware", label: "Door Closer (Hyper Make)", value: "Hyper Make Door Closer" },
      { id: "sp_13", group: "finish", label: "Powder Coated", value: "Powder coated finish" },
      { id: "sp_14", group: "finish", label: "Gloss Anodized (+3 microns)", value: "Gloss finish anodizing (+3 microns film thickness)" },
      { id: "sp_15", group: "steel", label: "Grill: 25×5 Flat + 12mm Sq. Bar", value: "25×5mm MS flat frame with 12mm square bars" },
      { id: "sp_16", group: "steel", label: "Fencing: 25×25×5 MS Angle + GI Mesh", value: "25×25×5 MS Angle frame, Standard G.I. chain link mesh (Heavy)" }
    ];
  }

  /**
   * Jindal Aluminum Catalogue No. L-2008 reference rows from Gajanan Engineering's BOQ sample.
   */
  function createSeedWeightChart() {
    return [
      { id: "wc_01", item: "Door Partition Section", sizeMm: "63.50 x 38.10 x 1.17", weightKgPerM: 0.681, page: "9", code: "20054", catalogue: "L-2008" },
      { id: "wc_02", item: "Door Shutter Bottom Rail", sizeMm: "114.30 x 25.40 x 1.29", weightKgPerM: 1.139, page: "1", code: "19541", catalogue: "L-2008" },
      { id: "wc_03", item: "Door Shutter Middle Rail", sizeMm: "49.91 x 44.45 x 0.98", weightKgPerM: 0.607, page: "8", code: "20042", catalogue: "L-2008" },
      { id: "wc_04", item: "Door Shutter Top Rail", sizeMm: "47.62 x 10.15 x 0.99", weightKgPerM: 0.537, page: "1", code: "19576", catalogue: "L-2008" },
      { id: "wc_05", item: "Shutter Styles / Door Vertical", sizeMm: "47.62 x 44.45 x 1.35", weightKgPerM: 0.759, page: "1", code: "19547", catalogue: "L-2008" }
    ];
  }

  /**
   * Editable indicative base rates seeded from the user's sample quotations.
   */
  function createSeedRateCard() {
    return [
      { id: "rc_01", item: "2-Track Sliding Window (Parking)", unit: "sqft", rate: 250, materialRate: 0, labourRate: 0, category: "sliding_2t" },
      { id: "rc_02", item: "3-Track Mesh Window (Standard)", unit: "sqft", rate: 350, materialRate: 0, labourRate: 0, category: "sliding_3t" },
      { id: "rc_03", item: "3-Track Mesh Window (Powder Coated)", unit: "sqft", rate: 375, materialRate: 0, labourRate: 0, category: "sliding_3t" },
      { id: "rc_04", item: "4-Track Mesh Window", unit: "sqft", rate: 475, materialRate: 0, labourRate: 0, category: "sliding_4t" },
      { id: "rc_05", item: "Fixed Window (Partition Section)", unit: "sqft", rate: 250, materialRate: 0, labourRate: 0, category: "fixed_window" },
      { id: "rc_06", item: "Aluminum Partition", unit: "sqft", rate: 310, materialRate: 200, labourRate: 100, category: "partition_door" },
      { id: "rc_07", item: "Single Leaf Shutter Door (Split)", unit: "sqft", rate: 500, materialRate: 350, labourRate: 150, category: "partition_door" },
      { id: "rc_08", item: "Door Extra over Partition", unit: "sqft", rate: 150, materialRate: 0, labourRate: 0, category: "partition_door" },
      { id: "rc_09", item: "MS Grill Work", unit: "sqft", rate: 160, materialRate: 0, labourRate: 0, category: "grill" },
      { id: "rc_10", item: "Plant Vase Platform", unit: "sqft", rate: 150, materialRate: 0, labourRate: 0, category: "grill" },
      { id: "rc_11", item: "Glass Railing", unit: "rft", rate: 1200, materialRate: 0, labourRate: 0, category: "railing_glass" },
      { id: "rc_12", item: "Staircase Railing", unit: "rft", rate: 750, materialRate: 0, labourRate: 0, category: "railing_steel" },
      { id: "rc_13", item: "Chainlink Fencing (Heavy)", unit: "sqft", rate: 200, materialRate: 0, labourRate: 0, category: "fencing" },
      { id: "rc_14", item: "Louvers with Mesh", unit: "nos", rate: 1500, materialRate: 0, labourRate: 0, category: "louver" },
      { id: "rc_15", item: "Door Closer (Hyper Make)", unit: "nos", rate: 995, materialRate: 995, labourRate: 0, category: "custom" },
      { id: "rc_16", item: "Acid (NR) Frosting", unit: "sqft", rate: 80, materialRate: 80, labourRate: 0, category: "custom" }
    ];
  }

  function createSeedTerms() {
    return [
      {
        id: "trm_std",
        name: "Standard Residential / Retail (50% Advance)",
        lines: [
          "50% advance payment along with order confirmation; balance upon completion of work.",
          "Rates are negotiable at the time of final discussion and exact site requirement.",
          "Final billing will be based on actual site measurements after installation.",
          "Quotation validity: 30 days from date of issue.",
          "Any civil, carpentry, or wall-breaking work is excluded unless specified."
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
        name: "Corporate / Institutional BOQ (Material + Labour Split)",
        lines: [
          "Material payment: 50% against pro-invoice as per work requirement, 50% against delivery on site.",
          "Labour payment: 100% after completion of work.",
          "Mode of payment: By cheque / NEFT / UPI in favor of the business entity named above.",
          "Time period: Work to be completed within 60 days from work order and clear site handover.",
          "Scaffolding and power supply at site to be provided by client unless specified.",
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

  /**
   * Runtime validator mirroring docs/schema-v1.json rules.
   */
  function validateState(state) {
    var errors = [];
    if (!state || typeof state !== "object") {
      return { valid: false, errors: ["State must be an object."] };
    }
    if (state.schemaVersion !== SCHEMA_VERSION) {
      errors.push("Unsupported schemaVersion: " + String(state.schemaVersion));
    }
    var s = state.settings;
    if (!s || typeof s !== "object") {
      errors.push("Missing settings object.");
    } else {
      if (s.activeBrandId !== "ge" && s.activeBrandId !== "ga") {
        errors.push("Invalid settings.activeBrandId: " + String(s.activeBrandId));
      }
      ["ge", "ga"].forEach(function (bid) {
        var b = s.brands && s.brands[bid];
        if (!b) {
          errors.push("Missing brand profile: " + bid);
          return;
        }
        if (!b.name || !String(b.name).trim()) errors.push("Brand " + bid + " missing name.");
        if (!b.quotePrefix || !String(b.quotePrefix).trim()) errors.push("Brand " + bid + " missing quotePrefix.");
        if (!b.invoicePrefix || !String(b.invoicePrefix).trim()) errors.push("Brand " + bid + " missing invoicePrefix.");
        if (!/^#[0-9A-Fa-f]{6}$/.test(b.accentColor || "")) errors.push("Brand " + bid + " invalid accentColor.");
        if (!b.bankDetails || typeof b.bankDetails !== "object") errors.push("Brand " + bid + " missing bankDetails.");
      });
      var d = s.defaults;
      if (!d) {
        errors.push("Missing settings.defaults.");
      } else {
        if (d.dimensionUnit !== "ft" && d.dimensionUnit !== "mm") errors.push("Invalid defaults.dimensionUnit.");
        if (typeof d.gstRate !== "number" || d.gstRate < 0 || d.gstRate > 100) errors.push("Invalid defaults.gstRate.");
        if (typeof d.defaultAdvancePct !== "number" || d.defaultAdvancePct < 0 || d.defaultAdvancePct > 100) {
          errors.push("Invalid defaults.defaultAdvancePct.");
        }
      }
      var n = s.numbering;
      if (!n || !n.counters) {
        errors.push("Missing settings.numbering.counters.");
      } else {
        ["ge", "ga"].forEach(function (bid) {
          var c = n.counters[bid];
          if (!c) {
            errors.push("Missing numbering counters for " + bid);
            return;
          }
          ["quote", "proforma", "invoice", "receipt"].forEach(function (k) {
            if (!Number.isInteger(c[k]) || c[k] < 1) {
              errors.push("Counter " + bid + "." + k + " must be integer >= 1.");
            }
          });
        });
      }
    }

    ["clients", "quotations", "invoices", "payments", "specs", "terms", "weightChart", "rateCard"].forEach(function (col) {
      if (!Array.isArray(state[col])) errors.push("Collection '" + col + "' must be an array.");
    });

    if (!state.auditMeta || typeof state.auditMeta !== "object") {
      errors.push("Missing auditMeta.");
    }

    return { valid: errors.length === 0, errors: errors };
  }

  global.GajananSchema = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    uid: uid,
    nowIso: nowIso,
    todayYmd: todayYmd,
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
