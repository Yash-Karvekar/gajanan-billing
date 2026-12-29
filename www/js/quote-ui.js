(function (global) {
  "use strict";

  var CATEGORIES = [
    { id: "sliding_2t",      label: "2-Track Sliding Window",      defaultUnit: "sqft", defaultCode: "W", defaultRate: 250, defaultW: 5, defaultH: 4 },
    { id: "sliding_3t",      label: "3-Track Sliding w/ Mesh",     defaultUnit: "sqft", defaultCode: "W", defaultRate: 350, defaultW: 6, defaultH: 5 },
    { id: "sliding_4t",      label: "4-Track Sliding Window",      defaultUnit: "sqft", defaultCode: "W", defaultRate: 475, defaultW: 9, defaultH: 6 },
    { id: "fixed_window",    label: "Fixed Window",                defaultUnit: "sqft", defaultCode: "F", defaultRate: 250, defaultW: 2, defaultH: 6 },
    { id: "casement_window", label: "Casement / Openable Window",  defaultUnit: "sqft", defaultCode: "C", defaultRate: 420, defaultW: 3.5, defaultH: 4.5 },
    { id: "partition_door",  label: "Aluminum Partition + Door",   defaultUnit: "sqft", defaultCode: "P", defaultRate: 310, defaultW: 11, defaultH: 8 },
    { id: "grill",           label: "MS Grill (Straight / L / U)", defaultUnit: "multi_sqft", defaultCode: "G", defaultRate: 160, defaultW: 11, defaultH: 6.5 },
    { id: "railing_glass",   label: "Glass Railing",               defaultUnit: "rft",  defaultCode: "R", defaultRate: 1200, defaultW: 10, defaultH: 3.5 },
    { id: "railing_steel",   label: "Staircase / Steel Railing",   defaultUnit: "rft",  defaultCode: "R", defaultRate: 750, defaultW: 10, defaultH: 3.5 },
    { id: "fencing",         label: "Chainlink Fencing",           defaultUnit: "sqft", defaultCode: "FN", defaultRate: 200, defaultW: 13, defaultH: 3 },
    { id: "louver",          label: "Louvers / Exhaust Window",    defaultUnit: "nos",  defaultCode: "LV", defaultRate: 1500, defaultW: 2, defaultH: 2 },
    { id: "custom",          label: "Custom Fabrication Item",     defaultUnit: "sqft", defaultCode: "X", defaultRate: 200, defaultW: 4, defaultH: 4 }
  ];

  var SAMPLE_QUOTES = {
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
        pricingMode: "combined",
        gstEnabled: true,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 75,
        termsId: "trm_part",
        notes: "Door closer extra from ₹750 to ₹1,500 depending on make.",
        items: [
          {
            id: GajananSchema.uid("it"),
            code: "P1",
            location: "Main Office",
            title: "Aluminum Partition",
            category: "partition_door",
            pricingUnit: "sqft",
            inputUnit: "ft",
            useDirectArea: false,
            directArea: 0,
            width: 11, widthIn: 0, height: 8, heightIn: 0,
            segments: [],
            qty: 1,
            rate: 310,
            useSplitRate: false,
            materialRate: 200, labourRate: 100,
            discountAmount: 0,
            hsnSacCode: "",
            hasOptions: false, options: [], selectedOptionId: null,
            addOns: [
              { id: GajananSchema.uid("ao"), title: "Door Extra (3' × 8')", unit: "sqft", inputUnit: "ft", width: 3, widthIn: 0, height: 8, heightIn: 0, qty: 1, rate: 150 }
            ],
            specs: {
              series: "2.5\" × 1.5\" Partition Section Medium Weight",
              glass: "5mm thick plain (Modiguard / Saint Gobain)",
              board: "12mm both-side laminated particle board (Vilson Make)",
              hardware: "Concealed Lock System"
            },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", panels: 3, doorBay: "center", doorWidthFt: 3, hasMesh: false }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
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
        pricingMode: "combined",
        gstEnabled: false,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 50,
        termsId: "trm_std",
        notes: "25×5 MS flat frame with 12mm square bars over existing railing.",
        items: [
          {
            id: GajananSchema.uid("it"), code: "G1", location: "Balcony 1 (L-Shape)", title: "MS Balcony Grill (L-Shape)",
            category: "grill", pricingUnit: "multi_sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 11, widthIn: 0, height: 6.5, heightIn: 0,
            segments: [{ label: "Front", length: 8, unit: "ft" }, { label: "Side Return", length: 3, unit: "ft" }],
            qty: 1, rate: 160, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hsnSacCode: "",
            hasOptions: false, options: [], selectedOptionId: null, addOns: [],
            specs: { steel: "25×5mm MS flat frame with 12mm square bars", finish: "Primer + Paint" },
            drawing: { type: "parametric", config: { frameColor: "#38414C", foldMode: "L", hasPlantVase: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "PV1", location: "Balcony 1", title: "Plant Vase Platform",
            category: "custom", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 11, widthIn: 0, height: 1, heightIn: 0, segments: [],
            qty: 1, rate: 150, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hsnSacCode: "",
            hasOptions: false, options: [], selectedOptionId: null, addOns: [],
            specs: { steel: "MS flat support platform for plant pots" },
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "G2", location: "Balcony 2 (U-Shape)", title: "MS Balcony Grill (U-Shape)",
            category: "grill", pricingUnit: "multi_sqft", inputUnit: "ft", useDirectArea: false, directArea: 0,
            width: 14.5, widthIn: 0, height: 5, heightIn: 0,
            segments: [{ label: "Left", length: 3, unit: "ft" }, { label: "Front", length: 8.5, unit: "ft" }, { label: "Right", length: 3, unit: "ft" }],
            qty: 1, rate: 160, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hsnSacCode: "",
            hasOptions: false, options: [], selectedOptionId: null, addOns: [],
            specs: { steel: "25×5mm MS flat frame with 12mm square bars" },
            drawing: { type: "parametric", config: { frameColor: "#38414C", foldMode: "U", hasPlantVase: false }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    windows_or_2023: function () {
      return {
        brandId: "ge",
        refNo: "GE/WIN/QUOT/01",
        projectTitle: "Aluminum Windows (with 3T OR 4T Option)",
        clientName: "Window Project Client",
        clientPhone: "",
        clientAddress: "Kolhapur",
        date: "2023-10-14",
        defaultUnit: "ft",
        pricingMode: "combined",
        gstEnabled: false,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 50,
        termsId: "trm_std",
        notes: "Corrected 5'×6' 3T calculation: 30 sq.ft. × ₹375 = ₹11,250. Big 9'×6' window offers 3T OR 4T option.",
        items: [
          {
            id: GajananSchema.uid("it"), code: "W1", location: "Hall", title: "3-Track Window w/ Mesh & Powder Coating",
            category: "sliding_3t", pricingUnit: "sqft", inputUnit: "ft", width: 5, widthIn: 0, height: 6, heightIn: 0, segments: [],
            qty: 1, rate: 375, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hasOptions: false, options: [], addOns: [],
            specs: { glass: "Plain glass", mesh: "SS Mosquito Net", finish: "Powder coated finish" },
            drawing: { type: "parametric", config: { frameColor: "#545F6C", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "F1", location: "Passage", title: "Fixed Window in Partition Section",
            category: "fixed_window", pricingUnit: "sqft", inputUnit: "ft", width: 2, widthIn: 0, height: 6, heightIn: 0, segments: [],
            qty: 2, rate: 250, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hasOptions: false, options: [], addOns: [],
            specs: { series: "Partition Section", glass: "Plain glass" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "W2", location: "Big Window", title: "Big Sliding Window w/ Mesh (3T OR 4T)",
            category: "sliding_4t", pricingUnit: "sqft", inputUnit: "ft", width: 9, widthIn: 0, height: 6, heightIn: 0, segments: [],
            qty: 1, rate: 375, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0,
            hasOptions: true, selectedOptionId: "opt_3t",
            options: [
              { id: "opt_3t", label: "Option A: 3-Track Mesh Window", specNote: "₹375/sqft", rate: 375, materialRate: 0, labourRate: 0 },
              { id: "opt_4t", label: "Option B: 4-Track Mesh Window", specNote: "₹475/sqft", rate: 475, materialRate: 0, labourRate: 0 }
            ],
            addOns: [], specs: { mesh: "SS Mosquito Net", finish: "Powder coated finish" },
            drawing: { type: "parametric", config: { frameColor: "#545F6C", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "LV1", location: "Toilet", title: "Exhaust Fan Window w/ Louvers",
            category: "louver", pricingUnit: "lumpsum", inputUnit: "ft", width: 2, widthIn: 0, height: 1, heightIn: 0, segments: [],
            qty: 1, rate: 2500, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hasOptions: false, options: [],
            addOns: [{ id: GajananSchema.uid("ao"), title: "Outside Mesh", unit: "lumpsum", qty: 1, rate: 1200 }],
            specs: { mesh: "Outside SS mesh included as add-on" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", hasMesh: true, exhaustFan: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "LV2", location: "Utility", title: "Louvers with Mesh",
            category: "louver", pricingUnit: "nos", inputUnit: "ft", width: 2, widthIn: 0, height: 2, heightIn: 0, segments: [],
            qty: 3, rate: 1500, useSplitRate: false, materialRate: 0, labourRate: 0, discountAmount: 0, hasOptions: false, options: [], addOns: [],
            specs: { mesh: "SS Mosquito Net" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", hasMesh: true, exhaustFan: false }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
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
        pricingMode: "combined",
        gstEnabled: false,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 50,
        termsId: "trm_std",
        notes: "3/4\" series medium weight Aluminum section, 4mm Modi/Saint Gobain glass, SS net, Imported bearing (10 yr warranty), Star locks.",
        items: [
          {
            id: GajananSchema.uid("it"), code: "W1", location: "Parking", title: "2-Track Window (Parking)",
            category: "sliding_2t", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: true, directArea: 78,
            width: 6, widthIn: 0, height: 4, heightIn: 0, qty: 1, rate: 250, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { series: "3/4\" series medium weight Aluminum section", glass: "4mm Modiguard / Saint Gobain make glass" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", hasMesh: false }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "W2", location: "Rooms", title: "3-Track Mesh Window",
            category: "sliding_3t", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: true, directArea: 360,
            width: 6, widthIn: 0, height: 5, heightIn: 0, qty: 1, rate: 350, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { mesh: "Stainless steel mosquito net", hardware: "Imported Bearing (10 Yr) + Star Concealed Lock" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", hasMesh: true }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "R1", location: "Balcony", title: "Glass Railing",
            category: "railing_glass", pricingUnit: "rft", inputUnit: "ft", useDirectArea: true, directArea: 35,
            width: 35, widthIn: 0, height: 3.5, heightIn: 0, qty: 1, rate: 1200, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { glass: "Toughened glass railing with SS handrail" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "R2", location: "Staircase", title: "Staircase Railing",
            category: "railing_steel", pricingUnit: "rft", inputUnit: "ft", useDirectArea: true, directArea: 80,
            width: 20, widthIn: 0, height: 3, heightIn: 0, qty: 1, rate: 750, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { steel: "SS/MS Staircase railing" },
            drawing: { type: "parametric", config: { frameColor: "#545F6C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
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
        pricingMode: "combined",
        gstEnabled: false,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 50,
        termsId: "trm_std",
        notes: "25×25×5 MS angle frame, heavy standard G.I. chain link mesh.",
        items: [
          {
            id: GajananSchema.uid("it"), code: "FN1", location: "Side A", title: "Chainlink Fencing (Heavy)",
            category: "fencing", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: false,
            width: 13, widthIn: 0, height: 3, heightIn: 0, qty: 1, rate: 200, discountAmount: 1000, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { steel: "25×25×5 MS Angle frame, Standard G.I. chain link mesh (Heavy)" },
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "FN2", location: "Side B", title: "Chainlink Fencing (Standard)",
            category: "fencing", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: false,
            width: 42, widthIn: 0, height: 4, heightIn: 0, qty: 1, rate: 175, discountAmount: 0, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { steel: "25×25×5 MS Angle frame, G.I. chain link mesh" },
            drawing: { type: "parametric", config: { frameColor: "#38414C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    },
    apple_boq: function () {
      return {
        brandId: "ge",
        refNo: "GE/APPLE/QUOT/03",
        projectTitle: "Aluminum Partitions & Doors BOQ — Hospital Project",
        clientName: "Apple Hospitals & Research Institute Ltd.",
        clientPhone: "",
        clientAddress: "Bhosalewadi, Kolhapur",
        date: GajananSchema.todayYmd(),
        defaultUnit: "ft",
        pricingMode: "split_material_labour",
        gstEnabled: true,
        gstRate: 18,
        isInterState: false,
        roundOffGrandTotal: true,
        advancePct: 50,
        showCoverLetter: true,
        showWeightChart: true,
        termsId: "trm_boq",
        notes: "Material rates inclusive of onsite delivery. Weight chart Cat. L-2008 attached.",
        items: [
          {
            id: GajananSchema.uid("it"), code: "D1", location: "Ward Entry", title: "Single Leaf Shutter Door",
            category: "partition_door", pricingUnit: "sqft", inputUnit: "ft", width: 3, widthIn: 0, height: 7, heightIn: 0, qty: 1,
            useSplitRate: true, materialRate: 350, labourRate: 150, rate: 500, discountAmount: 0, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { make: "Jindal Aluminum Ltd. Make", glass: "5mm thick plain (Modiguard / Saint Gobain)", hardware: "Brass Popat Lock", finish: "Gloss anodizing (+3 microns)" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", panels: 2, doorBay: "left", doorWidthFt: 3 }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "P1", location: "OPD Cabin", title: "Anodized Aluminum Partition",
            category: "partition_door", pricingUnit: "sqft", inputUnit: "ft", width: 12, widthIn: 0, height: 8, heightIn: 0, qty: 1,
            useSplitRate: true, materialRate: 200, labourRate: 100, rate: 300, discountAmount: 0, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { make: "Jindal Aluminum Ltd. Make", board: "12mm both-side laminated particle board (Vilson Make)" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "clear", panels: 3, doorBay: "center", doorWidthFt: 3 }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "HW1", location: "Doors", title: "Door Closer (Hyper Make)",
            category: "custom", pricingUnit: "nos", inputUnit: "ft", width: 1, widthIn: 0, height: 1, heightIn: 0, qty: 2,
            useSplitRate: true, materialRate: 995, labourRate: 0, rate: 995, discountAmount: 0, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { hardware: "Hyper Make Door Closer (Fixing Included)" },
            drawing: { type: "parametric", config: { frameColor: "#545F6C" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          },
          {
            id: GajananSchema.uid("it"), code: "GL1", location: "Double Doors", title: "Acid (NR) Frosting",
            category: "fixed_window", pricingUnit: "sqft", inputUnit: "ft", useDirectArea: true, directArea: 24,
            width: 4, widthIn: 0, height: 6, heightIn: 0, qty: 1,
            useSplitRate: true, materialRate: 80, labourRate: 0, rate: 80, discountAmount: 0, segments: [], addOns: [], options: [], hasOptions: false,
            specs: { glass: "Acid (NR) Frosting (Labour Included)" },
            drawing: { type: "parametric", config: { frameColor: "#A8B0B8", glassTint: "frosted" }, uploadedImageDataUrl: "", snapshotDataUrl: "" }
          }
        ]
      };
    }
  };

  var settings = null;
  var specsCatalog = [];
  var rateCatalog = [];
  var termsCatalog = [];
  var draft = null;
  var itemForm = null;
  var editingItemIndex = -1;
  var previewMode = "2d"; // "2d" | "3d" | "upload"
  var viewer3d = null;
  var toastTimer = null;

  function byId(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg) {
    var el = byId("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  function addDays(ymd, days) {
    var d = ymd ? new Date(ymd + "T00:00:00") : new Date();
    if (isNaN(d.getTime())) d = new Date();
    d.setDate(d.getDate() + (parseInt(days, 10) || 30));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function makeBlankDraft() {
    var d = settings.defaults;
    var bid = settings.activeBrandId || "ge";
    var today = GajananSchema.todayYmd();
    var brand = settings.brands[bid];
    var seq = (settings.numbering.counters[bid] && settings.numbering.counters[bid].quote) || 1;
    var autoRef = GajananSchema.formatDocNumber(settings.numbering.quoteFormat, {
      prefix: brand.quotePrefix, clientCode: "CLIENT", seq: seq, seqPadding: settings.numbering.seqPadding, dateStr: today
    });
    var stdTerms = termsCatalog[0] ? termsCatalog[0].lines.slice() : [];
    return {
      id: GajananSchema.uid("qt"),
      isNew: true,
      refManuallyEdited: false,
      refNo: autoRef,
      brandId: bid,
      clientId: null,
      clientName: "",
      clientPhone: "",
      clientAddress: "",
      clientGstin: "",
      projectTitle: "",
      date: today,
      validUntil: addDays(today, d.quoteValidityDays || 30),
      status: "draft",
      defaultUnit: d.dimensionUnit || "ft",
      pricingMode: "combined",
      gstEnabled: Boolean(d.gstEnabled),
      gstRate: Number(d.gstRate) || 18,
      isInterState: Boolean(d.interStateDefault),
      roundOffGrandTotal: d.roundOffGrandTotal !== false,
      advancePct: Number(d.defaultAdvancePct) || 50,
      showCoverLetter: Boolean(d.includeCoverLetter),
      showWeightChart: Boolean(d.includeWeightChart),
      termsId: termsCatalog[0] ? termsCatalog[0].id : null,
      customTerms: stdTerms,
      notes: "",
      items: []
    };
  }

  function makeBlankItem(catId) {
    var cat = CATEGORIES.find(function (c) { return c.id === catId; }) || CATEGORIES[1];
    var unit = (draft && draft.defaultUnit) || "ft";
    var nextIdx = (draft ? draft.items.length : 0) + 1;
    var isSteel = (cat.id === "grill" || cat.id === "fencing" || cat.id === "railing_steel");
    return {
      id: GajananSchema.uid("it"),
      code: cat.defaultCode + nextIdx,
      location: "",
      title: cat.label,
      category: cat.id,
      pricingUnit: cat.defaultUnit,
      inputUnit: unit,
      useDirectArea: false,
      directArea: 0,
      width: unit === "mm" ? Math.round(cat.defaultW * 304.8) : cat.defaultW,
      widthIn: 0,
      height: unit === "mm" ? Math.round(cat.defaultH * 304.8) : cat.defaultH,
      heightIn: 0,
      segments: cat.defaultUnit === "multi_sqft"
        ? [{ label: "Front", length: 8, unit: "ft" }, { label: "Side Return", length: 3, unit: "ft" }]
        : [],
      qty: 1,
      rate: cat.defaultRate,
      useSplitRate: Boolean(draft && draft.pricingMode === "split_material_labour"),
      materialRate: 0,
      labourRate: 0,
      discountAmount: 0,
      hsnSacCode: (settings && settings.defaults.defaultHsnSac) || "",
      hasOptions: false,
      options: [],
      selectedOptionId: null,
      addOns: [],
      specs: { series: "", make: "", glass: "", mesh: "", hardware: "", finish: "", steel: "", board: "", notes: "" },
      drawing: {
        type: "parametric",
        config: {
          frameColor: isSteel ? "#38414C" : "#A8B0B8",
          glassTint: "clear",
          hasMesh: cat.id === "sliding_3t" || cat.id === "sliding_4t" || cat.id === "louver",
          panels: cat.id === "partition_door" ? 3 : 2,
          foldMode: cat.id === "grill" ? "L" : "flat",
          doorBay: "center",
          doorWidthFt: 3,
          exhaustFan: false,
          hasPlantVase: false
        },
        uploadedImageDataUrl: "",
        snapshotDataUrl: ""
      }
    };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function refreshRefPreviewIfAuto() {
    if (!draft.isNew || draft.refManuallyEdited) return;
    var brand = settings.brands[draft.brandId];
    var seq = (settings.numbering.counters[draft.brandId] && settings.numbering.counters[draft.brandId].quote) || 1;
    var code = draft.clientName ? draft.clientName.split(" ")[0] : "CLIENT";
    draft.refNo = GajananSchema.formatDocNumber(settings.numbering.quoteFormat, {
      prefix: brand.quotePrefix, clientCode: code, seq: seq, seqPadding: settings.numbering.seqPadding, dateStr: draft.date
    });
    byId("q_refNo").value = draft.refNo;
  }

  // ---- Render Quote Header ----
  function renderDraftHeader() {
    byId("q_brand").value = draft.brandId;
    byId("q_refNo").value = draft.refNo;
    byId("q_date").value = draft.date;
    byId("q_validUntil").value = draft.validUntil;
    byId("q_clientName").value = draft.clientName || "";
    byId("q_clientPhone").value = draft.clientPhone || "";
    byId("q_clientAddress").value = draft.clientAddress || "";
    byId("q_clientGstin").value = draft.clientGstin || "";
    byId("q_projectTitle").value = draft.projectTitle || "";
    byId("q_gstEnabled").checked = Boolean(draft.gstEnabled);
    byId("q_gstRate").value = draft.gstRate;
    byId("q_interState").checked = Boolean(draft.isInterState);
    byId("q_roundOff").checked = Boolean(draft.roundOffGrandTotal);
    byId("q_advancePct").value = draft.advancePct;
    byId("q_coverLetter").checked = Boolean(draft.showCoverLetter);
    byId("q_weightChart").checked = Boolean(draft.showWeightChart);
    byId("q_notes").value = draft.notes || "";
    byId("q_termsText").value = (draft.customTerms || []).join("\n");

    byId("q_unitFtBtn").classList.toggle("active", draft.defaultUnit === "ft");
    byId("q_unitMmBtn").classList.toggle("active", draft.defaultUnit === "mm");
    byId("q_modeCombBtn").classList.toggle("active", draft.pricingMode !== "split_material_labour");
    byId("q_modeSplitBtn").classList.toggle("active", draft.pricingMode === "split_material_labour");

    var termSel = byId("q_termsPreset");
    termSel.innerHTML = '<option value="">— Select Terms Template —</option>' + termsCatalog.map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (draft.termsId === t.id ? " selected" : "") + '>' + esc(t.name) + '</option>';
    }).join("");

    // Advance quick chips
    Array.prototype.forEach.call(document.querySelectorAll("[data-adv-pct]"), function (chip) {
      chip.classList.toggle("active", Number(chip.getAttribute("data-adv-pct")) === Number(draft.advancePct));
    });
  }

  // ---- Item Form Populate & Dynamic Sections ----
  function populateSelects() {
    byId("it_category").innerHTML = CATEGORIES.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.label) + '</option>';
    }).join("");

    byId("it_ratePreset").innerHTML = '<option value="">— Auto-fill from Rate Card —</option>' + rateCatalog.map(function (r) {
      var splitStr = (r.materialRate || r.labourRate) ? (" [Mat ₹" + r.materialRate + " + Lab ₹" + r.labourRate + "]") : "";
      return '<option value="' + esc(r.id) + '">' + esc(r.item) + " — ₹" + r.rate + "/" + r.unit + splitStr + '</option>';
    }).join("");

    byId("it_frameFinish").innerHTML = GajananDraw.FRAME_FINISHES.map(function (f) {
      return '<option value="' + f.hex + '">' + esc(f.label) + '</option>';
    }).join("");

    byId("it_glassTint").innerHTML = Object.keys(GajananDraw.GLASS_TINTS).map(function (k) {
      return '<option value="' + k + '">' + esc(GajananDraw.GLASS_TINTS[k].label) + '</option>';
    }).join("");

    // Spec preset dropdowns
    var groups = ["series", "make", "glass", "mesh", "hardware", "finish", "steel", "board"];
    groups.forEach(function (g) {
      var sel = byId("sp_pick_" + g);
      if (!sel) return;
      var list = specsCatalog.filter(function (sp) { return sp.group === g; });
      sel.innerHTML = '<option value="">— Pick preset —</option>' + list.map(function (sp) {
        return '<option value="' + esc(sp.value) + '">' + esc(sp.label) + '</option>';
      }).join("");
    });
  }

  function renderItemFormFields() {
    byId("itemBuilderTitle").textContent = editingItemIndex >= 0
      ? ("Edit Item #" + (editingItemIndex + 1) + " (" + (itemForm.code || "") + ")")
      : "Add New Item to Quotation";
    byId("addItemBtn").textContent = editingItemIndex >= 0 ? "Update Item" : "+ Add Item to Quote";
    byId("cancelEditItemBtn").style.display = editingItemIndex >= 0 ? "inline-flex" : "none";

    byId("it_category").value = itemForm.category;
    byId("it_code").value = itemForm.code || "";
    byId("it_location").value = itemForm.location || "";
    byId("it_title").value = itemForm.title || "";
    byId("it_pricingUnit").value = itemForm.pricingUnit;
    byId("it_useDirectArea").checked = Boolean(itemForm.useDirectArea);
    byId("it_directArea").value = itemForm.directArea || "";
    byId("it_width").value = itemForm.width !== undefined ? itemForm.width : "";
    byId("it_widthIn").value = itemForm.widthIn || "";
    byId("it_height").value = itemForm.height !== undefined ? itemForm.height : "";
    byId("it_heightIn").value = itemForm.heightIn || "";
    byId("it_qty").value = itemForm.qty || 1;
    byId("it_rate").value = itemForm.rate !== undefined ? itemForm.rate : 0;
    byId("it_useSplit").checked = Boolean(itemForm.useSplitRate || draft.pricingMode === "split_material_labour");
    byId("it_matRate").value = itemForm.materialRate || 0;
    byId("it_labRate").value = itemForm.labourRate || 0;
    byId("it_discount").value = itemForm.discountAmount || 0;
    byId("it_hsn").value = itemForm.hsnSacCode || "";
    byId("it_hasOptions").checked = Boolean(itemForm.hasOptions);

    byId("it_unitFtBtn").classList.toggle("active", itemForm.inputUnit !== "mm");
    byId("it_unitMmBtn").classList.toggle("active", itemForm.inputUnit === "mm");

    var cfg = (itemForm.drawing && itemForm.drawing.config) || {};
    byId("it_frameFinish").value = cfg.frameColor || "#A8B0B8";
    byId("it_glassTint").value = cfg.glassTint || "clear";
    byId("it_hasMesh").checked = Boolean(cfg.hasMesh);
    byId("it_panels").value = cfg.panels || (itemForm.category === "partition_door" ? 3 : 2);
    byId("it_foldMode").value = cfg.foldMode || "flat";
    byId("it_doorBay").value = cfg.doorBay || "center";
    byId("it_doorWidth").value = cfg.doorWidthFt || 3;
    byId("it_exhaustFan").checked = Boolean(cfg.exhaustFan);
    byId("it_plantVase").checked = Boolean(cfg.hasPlantVase);

    var sp = itemForm.specs || {};
    ["series", "make", "glass", "mesh", "hardware", "finish", "steel", "board"].forEach(function (g) {
      byId("sp_" + g).value = sp[g] || "";
    });
    byId("sp_notes").value = sp.notes || "";

    toggleItemFormVisibility();
    renderSegmentsList();
    renderAddOnsList();
    renderOptionsList();
    updateItemSnapshotStatus();
    refreshItemLiveCalcAndDrawing();
  }

  function toggleItemFormVisibility() {
    var pu = itemForm.pricingUnit;
    var isMm = itemForm.inputUnit === "mm";
    var direct = Boolean(itemForm.useDirectArea);

    byId("directToggleWrap").style.display = (pu === "sqft" || pu === "rft") ? "flex" : "none";
    byId("directAreaWrap").style.display = ((pu === "sqft" || pu === "rft") && direct) ? "flex" : "none";
    byId("directAreaLabel").textContent = pu === "rft" ? "Direct Length (Rft)" : "Direct Area (Sq.Ft.)";

    byId("singleDimWrap").style.display = (!direct || pu === "multi_sqft" || pu === "nos" || pu === "lumpsum") ? "grid" : "none";
    byId("widthFieldWrap").style.display = (pu === "multi_sqft") ? "none" : "flex";
    byId("widthInWrap").style.display = isMm ? "none" : "flex";
    byId("heightInWrap").style.display = isMm ? "none" : "flex";
    byId("widthLabel").textContent = isMm ? "Width (mm)" : (pu === "rft" ? "Length (ft)" : "Width (ft)");
    byId("heightLabel").textContent = isMm ? "Height (mm)" : "Height (ft)";
    byId("heightFieldWrap").style.display = (pu === "rft") ? "none" : "flex";

    byId("segmentsWrap").style.display = (pu === "multi_sqft") ? "block" : "none";

    var splitOn = Boolean(itemForm.useSplitRate || draft.pricingMode === "split_material_labour");
    byId("combinedRateWrap").style.display = splitOn ? "none" : "block";
    byId("splitRateWrap").style.display = splitOn ? "grid" : "none";
    byId("optionsWrap").style.display = itemForm.hasOptions ? "block" : "none";

    // Drawing category-specific controls
    var cat = itemForm.category;
    byId("ctrlMeshWrap").style.display = (cat === "sliding_3t" || cat === "sliding_4t" || cat === "louver") ? "flex" : "none";
    byId("ctrlPanelsWrap").style.display = (cat === "partition_door" || cat === "casement_window") ? "flex" : "none";
    byId("ctrlDoorWrap").style.display = (cat === "partition_door") ? "grid" : "none";
    byId("ctrlFoldWrap").style.display = (cat === "grill") ? "grid" : "none";
    byId("ctrlExhaustWrap").style.display = (cat === "louver") ? "flex" : "none";
  }

  function renderSegmentsList() {
    var box = byId("segmentsList");
    if (!itemForm.segments.length) {
      box.innerHTML = '<div class="field-hint">No segments yet — tap "+ Add Segment".</div>';
      return;
    }
    box.innerHTML = itemForm.segments.map(function (s, idx) {
      return (
        '<div class="inline-row-3">' +
          '<input type="text" value="' + esc(s.label || "") + '" placeholder="Label" data-seg-idx="' + idx + '" data-seg-k="label">' +
          '<input type="number" step="any" min="0" value="' + esc(s.length) + '" placeholder="Len" data-seg-idx="' + idx + '" data-seg-k="length">' +
          '<select data-seg-idx="' + idx + '" data-seg-k="unit">' +
            '<option value="ft"' + (s.unit === "ft" ? " selected" : "") + '>ft</option>' +
            '<option value="in"' + (s.unit === "in" ? " selected" : "") + '>in</option>' +
            '<option value="mm"' + (s.unit === "mm" ? " selected" : "") + '>mm</option>' +
          '</select>' +
          '<button type="button" class="btn btn-sm btn-danger" data-del-seg="' + idx + '">✕</button>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(box.querySelectorAll("[data-seg-idx]"), function (el) {
      el.addEventListener("input", function () {
        var idx = parseInt(el.getAttribute("data-seg-idx"), 10);
        var key = el.getAttribute("data-seg-k");
        itemForm.segments[idx][key] = key === "length" ? (parseFloat(el.value) || 0) : el.value;
        if (itemForm.category === "grill") {
          itemForm.drawing.config.foldMode = itemForm.segments.length === 2 ? "L" : (itemForm.segments.length >= 3 ? "U" : "flat");
          byId("it_foldMode").value = itemForm.drawing.config.foldMode;
        }
        refreshItemLiveCalcAndDrawing();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-del-seg]"), function (btn) {
      btn.addEventListener("click", function () {
        itemForm.segments.splice(parseInt(btn.getAttribute("data-del-seg"), 10), 1);
        if (itemForm.category === "grill") {
          itemForm.drawing.config.foldMode = itemForm.segments.length === 2 ? "L" : (itemForm.segments.length >= 3 ? "U" : "flat");
          byId("it_foldMode").value = itemForm.drawing.config.foldMode;
        }
        renderSegmentsList();
        refreshItemLiveCalcAndDrawing();
      });
    });
  }

  function renderAddOnsList() {
    var box = byId("addOnsList");
    if (!itemForm.addOns.length) {
      box.innerHTML = '<div class="field-hint">Optional: extra door over partition, outside mesh, hyper door closer, frosting, etc.</div>';
      return;
    }
    box.innerHTML = itemForm.addOns.map(function (ao, idx) {
      var c = GajananCalc.calculateAddOn(ao, itemForm.inputUnit);
      return (
        '<div class="subcard">' +
          '<div class="subcard-head">' +
            '<strong>' + esc(ao.title || "Add-on") + '</strong>' +
            '<span>' + esc(GajananCalc.formatINR(c.amount)) + ' <button type="button" class="btn btn-sm btn-danger" data-del-ao="' + idx + '" style="min-height:28px;padding:0 7px">✕</button></span>' +
          '</div>' +
          '<div class="form-grid" style="margin-top:6px">' +
            '<input type="text" value="' + esc(ao.title || "") + '" placeholder="Title (e.g., Door Extra)" data-ao-idx="' + idx + '" data-ao-k="title">' +
            '<select data-ao-idx="' + idx + '" data-ao-k="unit">' +
              '<option value="sqft"' + (ao.unit === "sqft" ? " selected" : "") + '>sq.ft. (W×H or Qty)</option>' +
              '<option value="rft"' + (ao.unit === "rft" ? " selected" : "") + '>Rft</option>' +
              '<option value="nos"' + (ao.unit === "nos" ? " selected" : "") + '>Nos.</option>' +
              '<option value="lumpsum"' + (ao.unit === "lumpsum" ? " selected" : "") + '>Lump Sum</option>' +
            '</select>' +
            (ao.unit === "sqft" ? '<input type="number" step="any" min="0" value="' + esc(ao.width || "") + '" placeholder="W (' + esc(ao.inputUnit || itemForm.inputUnit) + ')" data-ao-idx="' + idx + '" data-ao-k="width">' : '') +
            (ao.unit === "sqft" ? '<input type="number" step="any" min="0" value="' + esc(ao.height || "") + '" placeholder="H (' + esc(ao.inputUnit || itemForm.inputUnit) + ')" data-ao-idx="' + idx + '" data-ao-k="height">' : '') +
            (ao.unit !== "lumpsum" ? '<input type="number" step="any" min="0" value="' + esc(ao.qty || 1) + '" placeholder="Qty" data-ao-idx="' + idx + '" data-ao-k="qty">' : '') +
            '<input type="number" step="any" min="0" value="' + esc(ao.rate || 0) + '" placeholder="Rate ₹" data-ao-idx="' + idx + '" data-ao-k="rate">' +
          '</div>' +
          '<div class="field-hint" style="margin-top:4px">' + esc(c.description) + ' × ' + esc(GajananCalc.formatINR(c.rate)) + '</div>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(box.querySelectorAll("[data-ao-idx]"), function (el) {
      el.addEventListener("input", function () {
        var idx = parseInt(el.getAttribute("data-ao-idx"), 10);
        var key = el.getAttribute("data-ao-k");
        var ao = itemForm.addOns[idx];
        if (key === "width" || key === "height" || key === "qty" || key === "rate") {
          ao[key] = parseFloat(el.value) || 0;
        } else {
          ao[key] = el.value;
        }
        if (key === "unit") {
          renderAddOnsList();
        }
        refreshItemLiveCalcAndDrawing();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-del-ao]"), function (btn) {
      btn.addEventListener("click", function () {
        itemForm.addOns.splice(parseInt(btn.getAttribute("data-del-ao"), 10), 1);
        renderAddOnsList();
        refreshItemLiveCalcAndDrawing();
      });
    });
  }

  function renderOptionsList() {
    var box = byId("optionsList");
    var splitOn = Boolean(itemForm.useSplitRate || draft.pricingMode === "split_material_labour");
    box.innerHTML = itemForm.options.map(function (opt, idx) {
      var checked = itemForm.selectedOptionId === opt.id || (!itemForm.selectedOptionId && idx === 0);
      return (
        '<div class="subcard">' +
          '<div class="subcard-head">' +
            '<label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:700">' +
              '<input type="radio" name="optActive" value="' + esc(opt.id) + '"' + (checked ? " checked" : "") + ' data-opt-pick="' + esc(opt.id) + '"> Use for total' +
            '</label>' +
            '<button type="button" class="btn btn-sm btn-danger" data-del-opt="' + idx + '" style="min-height:28px;padding:0 7px">✕</button>' +
          '</div>' +
          '<div class="form-grid" style="margin-top:6px">' +
            '<input type="text" value="' + esc(opt.label || "") + '" placeholder="Label (e.g., 3-Track Mesh)" data-opt-idx="' + idx + '" data-opt-k="label">' +
            (splitOn
              ? '<input type="number" step="any" min="0" value="' + esc(opt.materialRate || 0) + '" placeholder="Mat ₹" data-opt-idx="' + idx + '" data-opt-k="materialRate">' +
                '<input type="number" step="any" min="0" value="' + esc(opt.labourRate || 0) + '" placeholder="Lab ₹" data-opt-idx="' + idx + '" data-opt-k="labourRate">'
              : '<input type="number" step="any" min="0" value="' + esc(opt.rate || 0) + '" placeholder="Rate ₹" data-opt-idx="' + idx + '" data-opt-k="rate">'
            ) +
          '</div>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(box.querySelectorAll("[data-opt-pick]"), function (r) {
      r.addEventListener("change", function () {
        itemForm.selectedOptionId = r.getAttribute("data-opt-pick");
        refreshItemLiveCalcAndDrawing();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-opt-idx]"), function (el) {
      el.addEventListener("input", function () {
        var idx = parseInt(el.getAttribute("data-opt-idx"), 10);
        var k = el.getAttribute("data-opt-k");
        itemForm.options[idx][k] = k === "label" ? el.value : (parseFloat(el.value) || 0);
        refreshItemLiveCalcAndDrawing();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-del-opt]"), function (btn) {
      btn.addEventListener("click", function () {
        itemForm.options.splice(parseInt(btn.getAttribute("data-del-opt"), 10), 1);
        if (itemForm.options.length && !itemForm.options.some(function (o) { return o.id === itemForm.selectedOptionId; })) {
          itemForm.selectedOptionId = itemForm.options[0].id;
        }
        renderOptionsList();
        refreshItemLiveCalcAndDrawing();
      });
    });
  }

  function updateItemSnapshotStatus() {
    var badge = byId("snapshotStatusBadge");
    if (itemForm.drawing.snapshotDataUrl) {
      badge.className = "badge badge-ok";
      badge.textContent = "3D Snapshot Saved";
    } else if (itemForm.drawing.uploadedImageDataUrl) {
      badge.className = "badge badge-ok";
      badge.textContent = "Photo Attached";
    } else {
      badge.className = "badge badge-neutral";
      badge.textContent = "Auto 2D Vector";
    }
    var upBox = byId("itemPhotoPreview");
    if (itemForm.drawing.uploadedImageDataUrl) {
      upBox.innerHTML = '<img src="' + esc(itemForm.drawing.uploadedImageDataUrl) + '" alt="Sketch" style="max-width:100%;max-height:190px;object-fit:contain">';
    } else {
      upBox.textContent = "Upload a photo of a handwritten site sketch or custom fabrication shape.";
    }
  }

  function refreshItemLiveCalcAndDrawing() {
    var calc = GajananCalc.calculateLineItem(itemForm, { defaultUnit: draft.defaultUnit, pricingMode: draft.pricingMode });
    byId("liveFormulaText").textContent = calc.formulaFull;
    byId("liveItemTotal").textContent = GajananCalc.formatINR(calc.lineAmount);

    var convHint = "";
    if (itemForm.inputUnit === "mm") {
      convHint = "≈ " + GajananCalc.formatFtIn(calc.widthFt) + (itemForm.pricingUnit === "rft" ? "" : (" × " + GajananCalc.formatFtIn(calc.heightFt)));
    } else if (calc.widthMm > 0) {
      convHint = "≈ " + calc.widthMm + (itemForm.pricingUnit === "rft" ? " mm" : (" × " + calc.heightMm + " mm"));
    }
    byId("liveDimConversion").textContent = convHint;

    if (previewMode === "2d") {
      byId("drawing2dStage").innerHTML = GajananDraw.render2DSvg(itemForm, { calc: calc, unit: itemForm.inputUnit });
    } else if (previewMode === "3d" && viewer3d) {
      viewer3d.redraw();
    }
  }

  function switchPreviewMode(mode) {
    previewMode = mode;
    byId("pm2dBtn").classList.toggle("active", mode === "2d");
    byId("pm3dBtn").classList.toggle("active", mode === "3d");
    byId("pmUpBtn").classList.toggle("active", mode === "upload");

    byId("drawing2dStage").style.display = mode === "2d" ? "block" : "none";
    byId("drawing3dStage").style.display = mode === "3d" ? "block" : "none";
    byId("drawingUpStage").style.display = mode === "upload" ? "block" : "none";

    if (mode === "3d") {
      if (!viewer3d) {
        viewer3d = GajananDraw.create3DViewer(byId("canvas3d"), function () { return itemForm; });
      }
      setTimeout(function () { viewer3d.redraw(); }, 30);
    } else {
      refreshItemLiveCalcAndDrawing();
    }
  }

  // ---- Line Items List & Quote Summary ----
  function renderQuoteItems() {
    var box = byId("quoteItemsList");
    byId("quoteItemCountBadge").textContent = draft.items.length + (draft.items.length === 1 ? " item" : " items");
    if (!draft.items.length) {
      box.innerHTML = '<div class="empty-hint">No items added yet. Use the Item Builder below — or tap <strong>Load Sample Quote</strong> above to test a real Gajanan job immediately.</div>';
      renderQuoteTotals();
      return;
    }

    box.innerHTML = draft.items.map(function (it, idx) {
      var c = GajananCalc.calculateLineItem(it, { defaultUnit: draft.defaultUnit, pricingMode: draft.pricingMode });
      var thumbHtml = "";
      if (it.drawing && it.drawing.uploadedImageDataUrl) {
        thumbHtml = '<img src="' + esc(it.drawing.uploadedImageDataUrl) + '" alt="sketch">';
      } else if (it.drawing && it.drawing.snapshotDataUrl) {
        thumbHtml = '<img src="' + esc(it.drawing.snapshotDataUrl) + '" alt="3d">';
      } else {
        thumbHtml = GajananDraw.render2DSvg(it, { calc: c, unit: it.inputUnit || draft.defaultUnit, compact: true });
      }

      var specParts = [];
      if (it.specs) {
        ["series", "make", "glass", "mesh", "board", "hardware", "finish", "steel"].forEach(function (k) {
          if (it.specs[k]) specParts.push(it.specs[k]);
        });
      }

      var optHtml = "";
      if (c.hasOptions) {
        optHtml = '<div class="item-chip-row">' + c.optionsComputed.map(function (o) {
          var sel = o.id === c.selectedOptionId;
          return '<button type="button" class="opt-pill' + (sel ? " active" : "") + '" data-item-opt="' + idx + ':' + esc(o.id) + '">' +
            esc(o.label) + ": " + esc(GajananCalc.formatINR(o.amount, { decimals: 0 })) +
          '</button>';
        }).join("") + '</div>';
      }

      var aoHtml = c.addOnsComputed.length
        ? '<div class="item-subline">+ ' + c.addOnsComputed.map(function (a) { return esc(a.title) + " (" + esc(GajananCalc.formatINR(a.amount, { decimals: 0 })) + ")"; }).join(" • ") + '</div>'
        : "";

      var discHtml = c.discountAmount > 0
        ? '<div class="item-subline" style="color:#B91C1C">− Line Discount: ' + esc(GajananCalc.formatINR(c.discountAmount)) + '</div>'
        : "";

      return (
        '<div class="qitem-card">' +
          '<div class="qitem-top">' +
            '<div class="qitem-thumb">' + thumbHtml + '</div>' +
            '<div class="qitem-body">' +
              '<div class="qitem-title-row">' +
                '<span class="qitem-code">' + esc(it.code || ("#" + (idx + 1))) + '</span>' +
                '<strong>' + esc(it.title) + '</strong>' +
              '</div>' +
              (it.location ? '<div class="item-subline">Location: ' + esc(it.location) + '</div>' : '') +
              '<div class="item-formula">' + esc(c.formulaText) + ' &times; ' + esc(GajananCalc.formatINR(c.effectiveRate)) + '</div>' +
              (c.splitMode ? '<div class="item-subline">Mat ' + esc(GajananCalc.formatINR(c.materialRate, { decimals: 0 })) + ' + Lab ' + esc(GajananCalc.formatINR(c.labourRate, { decimals: 0 })) + '</div>' : '') +
              aoHtml + discHtml + optHtml +
              (specParts.length ? '<div class="item-specs">' + esc(specParts.slice(0, 3).join(" • ")) + (specParts.length > 3 ? (" +" + (specParts.length - 3) + " more") : "") + '</div>' : '') +
            '</div>' +
            '<div class="qitem-amt">' + esc(GajananCalc.formatINR(c.lineAmount)) + '</div>' +
          '</div>' +
          '<div class="qitem-actions">' +
            '<button type="button" class="btn btn-sm btn-outline" data-qi-edit="' + idx + '">Edit</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-qi-dup="' + idx + '">Dup</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-qi-up="' + idx + '"' + (idx === 0 ? " disabled" : "") + '>↑</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-qi-dn="' + idx + '"' + (idx === draft.items.length - 1 ? " disabled" : "") + '>↓</button>' +
            '<button type="button" class="btn btn-sm btn-danger" data-qi-del="' + idx + '">Del</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    // Wire item card actions
    Array.prototype.forEach.call(box.querySelectorAll("[data-item-opt]"), function (b) {
      b.addEventListener("click", function () {
        var parts = b.getAttribute("data-item-opt").split(":");
        draft.items[parseInt(parts[0], 10)].selectedOptionId = parts[1];
        renderQuoteItems();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qi-edit]"), function (b) {
      b.addEventListener("click", function () {
        editingItemIndex = parseInt(b.getAttribute("data-qi-edit"), 10);
        itemForm = clone(draft.items[editingItemIndex]);
        renderItemFormFields();
        byId("itemBuilderCard").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qi-dup]"), function (b) {
      b.addEventListener("click", function () {
        var copy = clone(draft.items[parseInt(b.getAttribute("data-qi-dup"), 10)]);
        copy.id = GajananSchema.uid("it");
        copy.code = (copy.code || "I") + "C";
        draft.items.push(copy);
        renderQuoteItems();
        toast("Item duplicated");
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qi-up]"), function (b) {
      b.addEventListener("click", function () {
        var i = parseInt(b.getAttribute("data-qi-up"), 10);
        if (i <= 0) return;
        var tmp = draft.items[i - 1];
        draft.items[i - 1] = draft.items[i];
        draft.items[i] = tmp;
        renderQuoteItems();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qi-dn]"), function (b) {
      b.addEventListener("click", function () {
        var i = parseInt(b.getAttribute("data-qi-dn"), 10);
        if (i >= draft.items.length - 1) return;
        var tmp = draft.items[i + 1];
        draft.items[i + 1] = draft.items[i];
        draft.items[i] = tmp;
        renderQuoteItems();
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qi-del]"), function (b) {
      b.addEventListener("click", function () {
        var i = parseInt(b.getAttribute("data-qi-del"), 10);
        draft.items.splice(i, 1);
        if (editingItemIndex === i) { editingItemIndex = -1; itemForm = makeBlankItem("sliding_3t"); renderItemFormFields(); }
        renderQuoteItems();
        toast("Item removed");
      });
    });

    renderQuoteTotals();
  }

  function renderQuoteTotals() {
    var t = GajananCalc.calculateDocumentTotals(draft.items, {
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      pricingMode: draft.pricingMode,
      advancePct: draft.advancePct
    });

    var rows = [];
    rows.push('<div class="sum-meta-grid">' +
      '<div><span>Total Area</span><strong>' + t.totalAreaSqft.toFixed(2) + ' sq.ft.</strong></div>' +
      '<div><span>Total Rft</span><strong>' + t.totalRft.toFixed(2) + ' Rft</strong></div>' +
      '<div><span>Total Units</span><strong>' + t.totalUnits + '</strong></div>' +
      '<div><span>Avg / sq.ft.</span><strong>' + (t.totalAreaSqft > 0 ? GajananCalc.formatINR(draft.gstEnabled ? t.avgRateAfterGst : t.avgRateBeforeGst) : "—") + '</strong></div>' +
    '</div>');

    if (draft.pricingMode === "split_material_labour") {
      rows.push('<div class="sum-line"><span>Material Total</span><span>' + GajananCalc.formatINR(t.materialTotal) + '</span></div>');
      rows.push('<div class="sum-line"><span>Labour Total</span><span>' + GajananCalc.formatINR(t.labourTotal) + '</span></div>');
    }
    rows.push('<div class="sum-line"><span>Basic Value</span><span>' + GajananCalc.formatINR(t.basicValue) + '</span></div>');
    if (t.discountTotal > 0) {
      rows.push('<div class="sum-line" style="color:#B91C1C"><span>Total Line Discounts</span><span>−' + GajananCalc.formatINR(t.discountTotal) + '</span></div>');
    }
    rows.push('<div class="sum-line" style="font-weight:700"><span>Taxable / Sub Total</span><span>' + GajananCalc.formatINR(t.taxableValue) + '</span></div>');
    if (draft.gstEnabled) {
      if (draft.isInterState) {
        rows.push('<div class="sum-line"><span>IGST @ ' + draft.gstRate + '%</span><span>' + GajananCalc.formatINR(t.igstAmount) + '</span></div>');
      } else {
        rows.push('<div class="sum-line"><span>CGST @ ' + (draft.gstRate / 2) + '%</span><span>' + GajananCalc.formatINR(t.cgstAmount) + '</span></div>');
        rows.push('<div class="sum-line"><span>SGST @ ' + (draft.gstRate / 2) + '%</span><span>' + GajananCalc.formatINR(t.sgstAmount) + '</span></div>');
      }
    }
    if (Math.abs(t.roundOff) > 0.001) {
      rows.push('<div class="sum-line"><span>Round Off</span><span>' + (t.roundOff > 0 ? "+" : "") + GajananCalc.formatINR(t.roundOff) + '</span></div>');
    }
    rows.push('<div class="sum-grand"><span>Grand Total' + (draft.gstEnabled ? " (Incl. GST)" : " (Non-GST)") + '</span><span>' + GajananCalc.formatINR(t.grandTotal) + '</span></div>');
    rows.push('<div class="sum-line" style="margin-top:6px;color:#0F4C5C;font-weight:600"><span>Advance (' + t.advancePct + '%)</span><span>' + GajananCalc.formatINR(t.advanceAmount) + '</span></div>');
    rows.push('<div class="sum-line"><span>Balance on Completion</span><span>' + GajananCalc.formatINR(t.balanceAmount) + '</span></div>');

    byId("quoteTotalsBox").innerHTML = rows.join("");
  }

  // ---- Save & Manage Quotations ----
  async function saveQuotation() {
    if (!draft.items.length) {
      toast("Add at least 1 item before saving");
      return;
    }
    var totals = GajananCalc.calculateDocumentTotals(draft.items, {
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      pricingMode: draft.pricingMode,
      advancePct: draft.advancePct
    });

    if (draft.isNew && !draft.refManuallyEdited) {
      var code = draft.clientName ? draft.clientName.split(" ")[0] : "CLIENT";
      var seqRes = await GajananDB.nextSequence(draft.brandId, "quote", code, draft.date);
      draft.refNo = seqRes.formatted;
    }

    var record = {
      id: draft.id,
      refNo: draft.refNo.trim() || "QUOT-DRAFT",
      brandId: draft.brandId,
      clientId: draft.clientId,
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
      pricingMode: draft.pricingMode,
      gstEnabled: draft.gstEnabled,
      gstRate: draft.gstRate,
      isInterState: draft.isInterState,
      roundOffGrandTotal: draft.roundOffGrandTotal,
      advancePct: draft.advancePct,
      showCoverLetter: draft.showCoverLetter,
      showWeightChart: draft.showWeightChart,
      termsId: draft.termsId,
      customTerms: (byId("q_termsText").value || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      notes: draft.notes.trim(),
      items: clone(draft.items),
      totals: totals,
      linkedInvoiceId: draft.linkedInvoiceId || null,
      createdAt: draft.createdAt || GajananSchema.nowIso(),
      updatedAt: GajananSchema.nowIso()
    };

    await GajananDB.put("quotations", record);
    draft.isNew = false;
    draft.refNo = record.refNo;
    draft.createdAt = record.createdAt;
    draft.linkedInvoiceId = record.linkedInvoiceId;
    byId("q_refNo").value = record.refNo;
    await renderQuotesRegister();
    if (global.GajananSettingsUI && global.GajananSettingsUI.refreshCounts) {
      await global.GajananSettingsUI.refreshCounts();
    }
    toast("Quotation " + record.refNo + " saved offline!");
  }

  async function renderQuotesRegister() {
    var list = await GajananDB.getAll("quotations");
    list.sort(function (a, b) { return String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date)); });
    var qSearch = (byId("quotesSearchInput").value || "").trim().toLowerCase();
    var brandFilter = byId("quotesBrandFilter").value;
    var filtered = list.filter(function (q) {
      if (brandFilter && q.brandId !== brandFilter) return false;
      if (!qSearch) return true;
      var hay = [q.refNo, q.projectTitle, q.clientSnapshot && q.clientSnapshot.name, q.date].join(" ").toLowerCase();
      return hay.indexOf(qSearch) >= 0;
    });

    byId("quotesCountText").textContent = filtered.length + " saved quotation" + (filtered.length === 1 ? "" : "s");
    var box = byId("quotesRegisterList");
    if (!filtered.length) {
      box.innerHTML = '<div class="card roadmap-card"><div class="roadmap-icon">&#128196;</div><h3 class="card-title">No Saved Quotations Yet</h3><p class="card-desc">Go to <strong>New Quote</strong>, load a real Gajanan sample or enter your dimensions, and tap <strong>Save Quotation</strong>.</p></div>';
      return;
    }

    box.innerHTML = filtered.map(function (q) {
      var bName = q.brandId === "ga" ? "Gajanan Aluminums" : "Gajanan Engg.";
      var stClass = q.status === "approved" || q.status === "converted" ? "badge-ok" : (q.status === "rejected" ? "badge-err" : "badge-neutral");
      return (
        '<div class="card" style="margin-bottom:10px">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
            '<div>' +
              '<div style="font-weight:800;font-size:14px;color:var(--brand)">' + esc(q.refNo) + '</div>' +
              '<div style="font-weight:600;font-size:13px">' + esc((q.clientSnapshot && q.clientSnapshot.name) || "Client") + '</div>' +
              (q.projectTitle ? '<div class="field-hint">' + esc(q.projectTitle) + '</div>' : '') +
              '<div class="field-hint">' + esc(bName) + ' • ' + esc(q.date) + ' • ' + (q.items ? q.items.length : 0) + ' items • ' + (q.totals ? q.totals.totalAreaSqft.toFixed(1) : "0") + ' sq.ft.</div>' +
            '</div>' +
            '<div style="text-align:right">' +
              '<div style="font-weight:800;font-size:15px">' + esc(GajananCalc.formatINR(q.totals ? q.totals.grandTotal : 0)) + '</div>' +
              '<span class="badge ' + stClass + '" style="margin-top:4px;text-transform:uppercase">' + esc(q.status || "draft") + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="btn-row" style="margin-top:10px">' +
            '<button type="button" class="btn btn-sm btn-primary" data-qr-open="' + esc(q.id) + '">Open / Edit</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-qr-approve="' + esc(q.id) + '">' + (q.status === "approved" ? "Mark Draft" : "Mark Approved") + '</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-qr-dup="' + esc(q.id) + '">Duplicate</button>' +
            '<button type="button" class="btn btn-sm btn-danger" data-qr-del="' + esc(q.id) + '">Del</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    Array.prototype.forEach.call(box.querySelectorAll("[data-qr-open]"), function (btn) {
      btn.addEventListener("click", async function () {
        var id = btn.getAttribute("data-qr-open");
        var all = await GajananDB.getAll("quotations");
        var found = all.find(function (x) { return x.id === id; });
        if (!found) return;
        loadSavedIntoDraft(found, false);
        global.GajananApp.switchTab("new");
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qr-dup]"), function (btn) {
      btn.addEventListener("click", async function () {
        var id = btn.getAttribute("data-qr-dup");
        var all = await GajananDB.getAll("quotations");
        var found = all.find(function (x) { return x.id === id; });
        if (!found) return;
        loadSavedIntoDraft(found, true);
        global.GajananApp.switchTab("new");
        toast("Duplicated as new draft");
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qr-approve]"), function (btn) {
      btn.addEventListener("click", async function () {
        var id = btn.getAttribute("data-qr-approve");
        var all = await GajananDB.getAll("quotations");
        var found = all.find(function (x) { return x.id === id; });
        if (!found) return;
        found.status = found.status === "approved" ? "draft" : "approved";
        found.updatedAt = GajananSchema.nowIso();
        await GajananDB.put("quotations", found);
        await renderQuotesRegister();
        toast("Status updated to " + found.status);
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll("[data-qr-del]"), function (btn) {
      btn.addEventListener("click", async function () {
        if (!global.confirm("Delete this saved quotation?")) return;
        await GajananDB.remove("quotations", btn.getAttribute("data-qr-del"));
        await renderQuotesRegister();
        if (global.GajananSettingsUI && global.GajananSettingsUI.refreshCounts) {
          await global.GajananSettingsUI.refreshCounts();
        }
        toast("Quotation deleted");
      });
    });
  }

  function loadSavedIntoDraft(q, asDuplicate) {
    var cs = q.clientSnapshot || {};
    draft = {
      id: asDuplicate ? GajananSchema.uid("qt") : q.id,
      isNew: Boolean(asDuplicate),
      refManuallyEdited: !asDuplicate,
      refNo: asDuplicate ? (q.refNo + "-COPY") : q.refNo,
      brandId: q.brandId || "ge",
      clientId: q.clientId || null,
      clientName: cs.name || "",
      clientPhone: cs.phone || "",
      clientAddress: cs.address || "",
      clientGstin: cs.gstin || "",
      projectTitle: q.projectTitle || "",
      date: asDuplicate ? GajananSchema.todayYmd() : q.date,
      validUntil: q.validUntil || addDays(q.date, 30),
      status: asDuplicate ? "draft" : (q.status || "draft"),
      defaultUnit: q.defaultUnit || "ft",
      pricingMode: q.pricingMode || "combined",
      gstEnabled: Boolean(q.gstEnabled),
      gstRate: Number(q.gstRate) || 18,
      isInterState: Boolean(q.isInterState),
      roundOffGrandTotal: q.roundOffGrandTotal !== false,
      advancePct: q.advancePct !== undefined ? Number(q.advancePct) : 50,
      showCoverLetter: Boolean(q.showCoverLetter),
      showWeightChart: Boolean(q.showWeightChart),
      termsId: q.termsId || null,
      customTerms: Array.isArray(q.customTerms) ? q.customTerms.slice() : [],
      notes: q.notes || "",
      items: clone(q.items || []),
      linkedInvoiceId: asDuplicate ? null : (q.linkedInvoiceId || null),
      createdAt: asDuplicate ? GajananSchema.nowIso() : q.createdAt
    };
    editingItemIndex = -1;
    itemForm = makeBlankItem("sliding_3t");
    renderDraftHeader();
    renderItemFormFields();
    renderQuoteItems();
  }

  function compressPhoto(file) {
    return new Promise(function (resolve, reject) {
      if (file.size > 6 * 1024 * 1024) return reject(new Error("Image exceeds 6 MB"));
      var r = new FileReader();
      r.onerror = function () { reject(new Error("Read error")); };
      r.onload = function (evt) {
        var img = new Image();
        img.onerror = function () { reject(new Error("Invalid image")); };
        img.onload = function () {
          var scale = Math.min(1, 720 / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          var ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.82));
        };
        img.src = evt.target.result;
      };
      r.readAsDataURL(file);
    });
  }

  // ---- Wire Events ----
  function wireQuoteEvents() {
    // Load sample quote
    byId("loadSampleBtn").addEventListener("click", function () {
      var key = byId("sampleQuotePicker").value;
      if (!key || !SAMPLE_QUOTES[key]) { toast("Select a sample quote first"); return; }
      var s = SAMPLE_QUOTES[key]();
      var tmpl = termsCatalog.find(function (t) { return t.id === s.termsId; });
      draft = Object.assign(makeBlankDraft(), s, {
        id: GajananSchema.uid("qt"),
        isNew: true,
        refManuallyEdited: true,
        customTerms: tmpl ? tmpl.lines.slice() : []
      });
      editingItemIndex = -1;
      itemForm = makeBlankItem(draft.items[0] ? draft.items[0].category : "sliding_3t");
      renderDraftHeader();
      renderItemFormFields();
      renderQuoteItems();
      toast("Loaded sample: " + s.projectTitle);
    });

    byId("newBlankQuoteBtn").addEventListener("click", function () {
      draft = makeBlankDraft();
      editingItemIndex = -1;
      itemForm = makeBlankItem("sliding_3t");
      renderDraftHeader();
      renderItemFormFields();
      renderQuoteItems();
      toast("Started blank quotation");
    });

    // Header field bindings
    byId("q_brand").addEventListener("change", function () { draft.brandId = byId("q_brand").value; refreshRefPreviewIfAuto(); });
    byId("q_refNo").addEventListener("input", function () { draft.refNo = byId("q_refNo").value; draft.refManuallyEdited = true; });
    byId("q_date").addEventListener("change", function () { draft.date = byId("q_date").value; draft.validUntil = addDays(draft.date, settings.defaults.quoteValidityDays || 30); byId("q_validUntil").value = draft.validUntil; refreshRefPreviewIfAuto(); });
    byId("q_validUntil").addEventListener("change", function () { draft.validUntil = byId("q_validUntil").value; });
    byId("q_clientName").addEventListener("input", function () { draft.clientName = byId("q_clientName").value; refreshRefPreviewIfAuto(); });
    byId("q_clientPhone").addEventListener("input", function () { draft.clientPhone = byId("q_clientPhone").value; });
    byId("q_clientAddress").addEventListener("input", function () { draft.clientAddress = byId("q_clientAddress").value; });
    byId("q_clientGstin").addEventListener("input", function () { draft.clientGstin = byId("q_clientGstin").value; });
    byId("q_projectTitle").addEventListener("input", function () { draft.projectTitle = byId("q_projectTitle").value; });
    byId("q_gstEnabled").addEventListener("change", function () { draft.gstEnabled = byId("q_gstEnabled").checked; renderQuoteTotals(); });
    byId("q_gstRate").addEventListener("input", function () { draft.gstRate = Math.max(0, parseFloat(byId("q_gstRate").value) || 0); renderQuoteTotals(); });
    byId("q_interState").addEventListener("change", function () { draft.isInterState = byId("q_interState").checked; renderQuoteTotals(); });
    byId("q_roundOff").addEventListener("change", function () { draft.roundOffGrandTotal = byId("q_roundOff").checked; renderQuoteTotals(); });
    byId("q_advancePct").addEventListener("input", function () {
      draft.advancePct = Math.min(100, Math.max(0, parseFloat(byId("q_advancePct").value) || 0));
      Array.prototype.forEach.call(document.querySelectorAll("[data-adv-pct]"), function (chip) {
        chip.classList.toggle("active", Number(chip.getAttribute("data-adv-pct")) === Number(draft.advancePct));
      });
      renderQuoteTotals();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-adv-pct]"), function (chip) {
      chip.addEventListener("click", function () {
        draft.advancePct = parseInt(chip.getAttribute("data-adv-pct"), 10);
        byId("q_advancePct").value = draft.advancePct;
        Array.prototype.forEach.call(document.querySelectorAll("[data-adv-pct]"), function (c) { c.classList.toggle("active", c === chip); });
        renderQuoteTotals();
      });
    });
    byId("q_coverLetter").addEventListener("change", function () { draft.showCoverLetter = byId("q_coverLetter").checked; });
    byId("q_weightChart").addEventListener("change", function () { draft.showWeightChart = byId("q_weightChart").checked; });
    byId("q_notes").addEventListener("input", function () { draft.notes = byId("q_notes").value; });
    byId("q_termsPreset").addEventListener("change", function () {
      var id = byId("q_termsPreset").value;
      draft.termsId = id || null;
      var tmpl = termsCatalog.find(function (t) { return t.id === id; });
      if (tmpl) {
        draft.customTerms = tmpl.lines.slice();
        byId("q_termsText").value = draft.customTerms.join("\n");
      }
    });

    byId("q_unitFtBtn").addEventListener("click", function () { draft.defaultUnit = "ft"; byId("q_unitFtBtn").classList.add("active"); byId("q_unitMmBtn").classList.remove("active"); });
    byId("q_unitMmBtn").addEventListener("click", function () { draft.defaultUnit = "mm"; byId("q_unitMmBtn").classList.add("active"); byId("q_unitFtBtn").classList.remove("active"); });

    byId("q_modeCombBtn").addEventListener("click", function () {
      draft.pricingMode = "combined";
      byId("q_modeCombBtn").classList.add("active");
      byId("q_modeSplitBtn").classList.remove("active");
      toggleItemFormVisibility();
      refreshItemLiveCalcAndDrawing();
      renderQuoteItems();
    });
    byId("q_modeSplitBtn").addEventListener("click", function () {
      draft.pricingMode = "split_material_labour";
      byId("q_modeSplitBtn").classList.add("active");
      byId("q_modeCombBtn").classList.remove("active");
      toggleItemFormVisibility();
      refreshItemLiveCalcAndDrawing();
      renderQuoteItems();
    });

    // Item category / rate card auto-fill
    byId("it_category").addEventListener("change", function () {
      var catId = byId("it_category").value;
      var cat = CATEGORIES.find(function (c) { return c.id === catId; });
      if (!cat) return;
      itemForm.category = catId;
      itemForm.title = cat.label;
      if (editingItemIndex < 0) itemForm.code = cat.defaultCode + (draft.items.length + 1);
      itemForm.pricingUnit = cat.defaultUnit;
      itemForm.rate = cat.defaultRate;
      if (catId === "grill" || catId === "fencing" || catId === "railing_steel") itemForm.drawing.config.frameColor = "#38414C";
      else itemForm.drawing.config.frameColor = "#A8B0B8";
      itemForm.drawing.config.hasMesh = (catId === "sliding_3t" || catId === "sliding_4t" || catId === "louver");
      if (cat.defaultUnit === "multi_sqft" && !itemForm.segments.length) {
        itemForm.segments = [{ label: "Front", length: 8, unit: "ft" }, { label: "Side Return", length: 3, unit: "ft" }];
        itemForm.drawing.config.foldMode = "L";
      }
      renderItemFormFields();
    });

    byId("it_ratePreset").addEventListener("change", function () {
      var r = rateCatalog.find(function (x) { return x.id === byId("it_ratePreset").value; });
      if (!r) return;
      itemForm.title = r.item;
      itemForm.rate = r.rate;
      if (r.category) itemForm.category = r.category;
      if (r.unit === "rft" || r.unit === "nos" || r.unit === "sqft") {
        if (itemForm.pricingUnit !== "multi_sqft" || r.unit !== "sqft") itemForm.pricingUnit = r.unit;
      }
      if (r.materialRate || r.labourRate) {
        itemForm.materialRate = r.materialRate || 0;
        itemForm.labourRate = r.labourRate || 0;
        if (draft.pricingMode === "split_material_labour") itemForm.useSplitRate = true;
      }
      renderItemFormFields();
      toast("Applied rate card: " + r.item);
    });

    // Item unit switch (converts current W/H values gracefully!)
    function switchItemUnit(newUnit) {
      if (itemForm.inputUnit === newUnit) return;
      var wFt = GajananCalc.toFeet(itemForm.width, itemForm.inputUnit, itemForm.widthIn);
      var hFt = GajananCalc.toFeet(itemForm.height, itemForm.inputUnit, itemForm.heightIn);
      itemForm.inputUnit = newUnit;
      if (newUnit === "mm") {
        itemForm.width = GajananCalc.feetToMmInt(wFt);
        itemForm.widthIn = 0;
        itemForm.height = GajananCalc.feetToMmInt(hFt);
        itemForm.heightIn = 0;
      } else {
        itemForm.width = GajananCalc.r2(wFt);
        itemForm.widthIn = 0;
        itemForm.height = GajananCalc.r2(hFt);
        itemForm.heightIn = 0;
      }
      renderItemFormFields();
    }
    byId("it_unitFtBtn").addEventListener("click", function () { switchItemUnit("ft"); });
    byId("it_unitMmBtn").addEventListener("click", function () { switchItemUnit("mm"); });

    // Item numeric & text bindings
    var binds = [
      ["it_code", "code", "str"], ["it_location", "location", "str"], ["it_title", "title", "str"],
      ["it_pricingUnit", "pricingUnit", "str"], ["it_directArea", "directArea", "num"],
      ["it_width", "width", "num"], ["it_widthIn", "widthIn", "num"],
      ["it_height", "height", "num"], ["it_heightIn", "heightIn", "num"],
      ["it_qty", "qty", "num"], ["it_rate", "rate", "num"],
      ["it_matRate", "materialRate", "num"], ["it_labRate", "labourRate", "num"],
      ["it_discount", "discountAmount", "num"], ["it_hsn", "hsnSacCode", "str"]
    ];
    binds.forEach(function (b) {
      byId(b[0]).addEventListener("input", function () {
        itemForm[b[1]] = b[2] === "num" ? (parseFloat(byId(b[0]).value) || 0) : byId(b[0]).value;
        if (b[0] === "it_pricingUnit") {
          if (itemForm.pricingUnit === "multi_sqft" && !itemForm.segments.length) {
            itemForm.segments = [{ label: "Front", length: 8, unit: "ft" }, { label: "Side Return", length: 3, unit: "ft" }];
            renderSegmentsList();
          }
          toggleItemFormVisibility();
        }
        refreshItemLiveCalcAndDrawing();
      });
    });

    byId("it_useDirectArea").addEventListener("change", function () { itemForm.useDirectArea = byId("it_useDirectArea").checked; toggleItemFormVisibility(); refreshItemLiveCalcAndDrawing(); });
    byId("it_useSplit").addEventListener("change", function () { itemForm.useSplitRate = byId("it_useSplit").checked; toggleItemFormVisibility(); renderOptionsList(); refreshItemLiveCalcAndDrawing(); });
    byId("it_hasOptions").addEventListener("change", function () {
      itemForm.hasOptions = byId("it_hasOptions").checked;
      if (itemForm.hasOptions && !itemForm.options.length) {
        var o1 = GajananSchema.uid("opt"), o2 = GajananSchema.uid("opt");
        itemForm.options = [
          { id: o1, label: "Option A (3-Track)", rate: itemForm.rate || 375, materialRate: itemForm.materialRate || 0, labourRate: itemForm.labourRate || 0 },
          { id: o2, label: "Option B (4-Track)", rate: (itemForm.rate || 375) + 100, materialRate: itemForm.materialRate || 0, labourRate: itemForm.labourRate || 0 }
        ];
        itemForm.selectedOptionId = o1;
        renderOptionsList();
      }
      toggleItemFormVisibility();
      refreshItemLiveCalcAndDrawing();
    });

    // Segments / Add-ons / Options add buttons
    byId("addSegmentBtn").addEventListener("click", function () {
      itemForm.segments.push({ label: "Side " + (itemForm.segments.length + 1), length: 3, unit: itemForm.inputUnit === "mm" ? "mm" : "ft" });
      if (itemForm.category === "grill") {
        itemForm.drawing.config.foldMode = itemForm.segments.length === 2 ? "L" : (itemForm.segments.length >= 3 ? "U" : "flat");
        byId("it_foldMode").value = itemForm.drawing.config.foldMode;
      }
      renderSegmentsList();
      refreshItemLiveCalcAndDrawing();
    });
    byId("addAddOnBtn").addEventListener("click", function () {
      itemForm.addOns.push({ id: GajananSchema.uid("ao"), title: "Door Extra", unit: "sqft", inputUnit: itemForm.inputUnit, width: itemForm.inputUnit === "mm" ? 914 : 3, height: itemForm.inputUnit === "mm" ? 2438 : 8, qty: 1, rate: 150 });
      renderAddOnsList();
      refreshItemLiveCalcAndDrawing();
    });
    byId("addOptionBtn").addEventListener("click", function () {
      var id = GajananSchema.uid("opt");
      itemForm.options.push({ id: id, label: "Option " + (itemForm.options.length + 1), rate: itemForm.rate || 0, materialRate: 0, labourRate: 0 });
      if (!itemForm.selectedOptionId) itemForm.selectedOptionId = id;
      renderOptionsList();
      refreshItemLiveCalcAndDrawing();
    });

    // Drawing controls
    byId("pm2dBtn").addEventListener("click", function () { switchPreviewMode("2d"); });
    byId("pm3dBtn").addEventListener("click", function () { switchPreviewMode("3d"); });
    byId("pmUpBtn").addEventListener("click", function () { switchPreviewMode("upload"); });

    ["it_frameFinish", "it_glassTint", "it_panels", "it_foldMode", "it_doorBay", "it_doorWidth"].forEach(function (id) {
      byId(id).addEventListener("input", function () {
        var c = itemForm.drawing.config;
        c.frameColor = byId("it_frameFinish").value;
        c.glassTint = byId("it_glassTint").value;
        c.panels = parseInt(byId("it_panels").value, 10) || 2;
        c.foldMode = byId("it_foldMode").value;
        c.doorBay = byId("it_doorBay").value;
        c.doorWidthFt = parseFloat(byId("it_doorWidth").value) || 3;
        refreshItemLiveCalcAndDrawing();
      });
    });
    ["it_hasMesh", "it_exhaustFan", "it_plantVase"].forEach(function (id) {
      byId(id).addEventListener("change", function () {
        var c = itemForm.drawing.config;
        c.hasMesh = byId("it_hasMesh").checked;
        c.exhaustFan = byId("it_exhaustFan").checked;
        c.hasPlantVase = byId("it_plantVase").checked;
        refreshItemLiveCalcAndDrawing();
      });
    });

    // 3D camera controls & Snapshot capture
    byId("camFrontBtn").addEventListener("click", function () { if (viewer3d) viewer3d.setView("front"); });
    byId("camIsoBtn").addEventListener("click", function () { if (viewer3d) viewer3d.setView("iso"); });
    byId("camSideBtn").addEventListener("click", function () { if (viewer3d) viewer3d.setView("side"); });
    byId("camZoomInBtn").addEventListener("click", function () { if (viewer3d) viewer3d.zoomBy(1.18); });
    byId("camZoomOutBtn").addEventListener("click", function () { if (viewer3d) viewer3d.zoomBy(0.84); });
    byId("capture3dBtn").addEventListener("click", function () {
      if (!viewer3d) viewer3d = GajananDraw.create3DViewer(byId("canvas3d"), function () { return itemForm; });
      itemForm.drawing.snapshotDataUrl = viewer3d.captureSnapshot();
      itemForm.drawing.type = "parametric";
      updateItemSnapshotStatus();
      toast("3D snapshot saved for PDF & thumbnail!");
    });
    byId("clearSnapshotBtn").addEventListener("click", function () {
      itemForm.drawing.snapshotDataUrl = "";
      updateItemSnapshotStatus();
      toast("3D snapshot cleared (using 2D CAD)");
    });

    // Photo sketch upload
    byId("itemPhotoInput").addEventListener("change", async function (evt) {
      var f = evt.target.files && evt.target.files[0];
      if (!f) return;
      try {
        itemForm.drawing.uploadedImageDataUrl = await compressPhoto(f);
        itemForm.drawing.type = "upload";
        updateItemSnapshotStatus();
        toast("Site sketch photo attached");
      } catch (err) {
        toast(err.message || "Photo upload failed");
      }
      evt.target.value = "";
    });
    byId("clearItemPhotoBtn").addEventListener("click", function () {
      itemForm.drawing.uploadedImageDataUrl = "";
      itemForm.drawing.type = "parametric";
      updateItemSnapshotStatus();
    });

    // Specs presets -> input fields
    ["series", "make", "glass", "mesh", "hardware", "finish", "steel", "board"].forEach(function (g) {
      byId("sp_pick_" + g).addEventListener("change", function () {
        var val = byId("sp_pick_" + g).value;
        if (!val) return;
        byId("sp_" + g).value = val;
        itemForm.specs[g] = val;
      });
      byId("sp_" + g).addEventListener("input", function () { itemForm.specs[g] = byId("sp_" + g).value; });
    });
    byId("sp_notes").addEventListener("input", function () { itemForm.specs.notes = byId("sp_notes").value; });

    // Add / Update item into draft
    byId("addItemBtn").addEventListener("click", function () {
      var copy = clone(itemForm);
      if (editingItemIndex >= 0) {
        draft.items[editingItemIndex] = copy;
        editingItemIndex = -1;
        toast("Item updated");
      } else {
        draft.items.push(copy);
        toast("Item added to quotation");
      }
      itemForm = makeBlankItem(copy.category);
      renderItemFormFields();
      renderQuoteItems();
      byId("quoteItemsCard").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    byId("cancelEditItemBtn").addEventListener("click", function () {
      editingItemIndex = -1;
      itemForm = makeBlankItem("sliding_3t");
      renderItemFormFields();
    });

    byId("saveQuoteBtn").addEventListener("click", saveQuotation);
    byId("saveQuoteBtnTop").addEventListener("click", saveQuotation);
    byId("quotesSearchInput").addEventListener("input", renderQuotesRegister);
    byId("quotesBrandFilter").addEventListener("change", renderQuotesRegister);
  }

  async function reloadCatalogs() {
    settings = await GajananDB.getSettings();
    specsCatalog = await GajananDB.getAll("specs");
    rateCatalog = await GajananDB.getAll("rateCard");
    termsCatalog = await GajananDB.getAll("terms");
    populateSelects();
  }

  async function boot() {
    await GajananDB.init();
    await reloadCatalogs();
    draft = makeBlankDraft();
    itemForm = makeBlankItem("sliding_3t");
    renderDraftHeader();
    renderItemFormFields();
    renderQuoteItems();
    await renderQuotesRegister();
    wireQuoteEvents();
  }

  global.GajananQuoteUI = {
    boot: boot,
    refresh: async function () {
      await reloadCatalogs();
      await renderQuotesRegister();
    },
    renderQuotesRegister: renderQuotesRegister,
    redraw3dIfActive: function () {
      if (previewMode === "3d" && viewer3d) setTimeout(function () { viewer3d.redraw(); }, 30);
    }
  };
})(window);
