(function (global) {
  "use strict";

  var MM_PER_INCH = 25.4;
  var MM_PER_FOOT = 304.8;
  var IN_PER_FOOT = 12;

  function roundTo(val, decimals) {
    var factor = Math.pow(10, decimals);
    var x = Number(val);
    if (!isFinite(x)) return 0;
    var sign = x < 0 ? -1 : 1;
    var rounded = sign * Math.round(Math.abs(x) * factor + 1e-9) / factor;
    return rounded === 0 ? 0 : rounded;
  }

  function r2(v) { return roundTo(v, 2); }
  function r3(v) { return roundTo(v, 3); }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function trimZeros(n) { return String(n).replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, ""); }

  function toFeet(value, unit, extraInches) {
    var v = num(value);
    var u = unit || "ft";
    if (u === "mm") return v / MM_PER_FOOT;
    if (u === "in") return v / IN_PER_FOOT;
    return v + (num(extraInches) / IN_PER_FOOT);
  }

  function feetToMmInt(feet) { return Math.round(num(feet) * MM_PER_FOOT); }

  function formatFtIn(feet) {
    var f = num(feet);
    if (f <= 0) return "0'";
    var totalIn = f * 12;
    var wholeIn = Math.round(totalIn);
    if (Math.abs(totalIn - wholeIn) < 0.06) {
      var ft = Math.floor(wholeIn / 12);
      var rem = wholeIn % 12;
      return rem === 0 ? (ft + "'") : (ft + "' " + rem + '"');
    }
    return trimZeros(r2(f)) + "'";
  }

  function formatFtDec(feet) { return trimZeros(r2(num(feet))) + "'"; }
  function formatDim(feet, unit) { return unit === "mm" ? (feetToMmInt(feet) + " mm") : formatFtIn(feet); }

  function formatDimCompact(feet, unit) {
    if (unit === "mm") return String(feetToMmInt(feet));
    var f = num(feet);
    var totalIn = f * 12;
    var wholeIn = Math.round(totalIn);
    if (Math.abs(totalIn - wholeIn) < 0.06) {
      var ft = Math.floor(wholeIn / 12);
      var rem = wholeIn % 12;
      return rem === 0 ? (ft + "'") : (ft + "'" + rem + '"');
    }
    return trimZeros(r2(f)) + "'";
  }

  function formatINR(amount, opts) {
    var o = opts || {};
    var decimals = o.decimals !== undefined ? o.decimals : 2;
    var showSymbol = o.symbol !== false;
    var x = Number(amount);
    if (!isFinite(x)) x = 0;
    var neg = x < -0.0001;
    var absStr = Math.abs(roundTo(x, decimals)).toFixed(decimals);
    var parts = absStr.split(".");
    var intPart = parts[0];
    var formattedInt = intPart;
    if (intPart.length > 3) {
      formattedInt = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + intPart.slice(-3);
    }
    return (neg ? "-" : "") + (showSymbol ? "₹" : "") + formattedInt + (decimals > 0 ? ("." + parts[1]) : "");
  }

  // Indian numbering words: e.g., 36438 -> "Rupees Thirty-Six Thousand Four Hundred Thirty-Eight Only"
  var ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
              "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  var TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function twoDigitWords(n) {
    if (n < 20) return ONES[n];
    return TENS[Math.floor(n / 10)] + (n % 10 ? (" " + ONES[n % 10]) : "");
  }

  function numberToWordsINR(amount) {
    var val = Math.abs(r2(amount));
    var rupees = Math.floor(val);
    var paise = Math.round((val - rupees) * 100);
    if (rupees === 0 && paise === 0) return "Rupees Zero Only";

    var parts = [];
    var crore = Math.floor(rupees / 10000000);
    rupees %= 10000000;
    var lakh = Math.floor(rupees / 100000);
    rupees %= 100000;
    var thousand = Math.floor(rupees / 1000);
    rupees %= 1000;
    var hundred = Math.floor(rupees / 100);
    var rem = rupees % 100;

    if (crore) parts.push(twoDigitWords(crore) + " Crore");
    if (lakh) parts.push(twoDigitWords(lakh) + " Lakh");
    if (thousand) parts.push(twoDigitWords(thousand) + " Thousand");
    if (hundred) parts.push(ONES[hundred] + " Hundred");
    if (rem) parts.push((parts.length ? "and " : "") + twoDigitWords(rem));

    var out = "Rupees " + (parts.length ? parts.join(" ") : "Zero");
    if (paise > 0) out += " and " + twoDigitWords(paise) + " Paise";
    return out + " Only";
  }

  function getSegmentTotalFeet(segments, fallbackUnit) {
    var list = Array.isArray(segments) ? segments : [];
    var total = 0, details = [];
    for (var i = 0; i < list.length; i++) {
      var seg = list[i] || {};
      var u = seg.unit || fallbackUnit || "ft";
      var lenFt = toFeet(seg.length, u, seg.lengthIn);
      if (lenFt > 0) {
        total += lenFt;
        details.push({
          label: seg.label || ("S" + (i + 1)),
          rawLength: num(seg.length),
          rawUnit: u,
          feet: r3(lenFt),
          mm: feetToMmInt(lenFt)
        });
      }
    }
    return { totalFeet: r3(total), details: details };
  }

  /**
   * Computes dimensions, area, qty, auto amount, and respects MANUAL Final Amount override!
   */
  function calculateLineItem(item, quoteOpts) {
    var it = item || {};
    var opts = quoteOpts || {};
    var pricingUnit = it.pricingUnit || "sqft";
    var inputUnit = it.inputUnit || opts.defaultUnit || "ft";
    var qty = Math.max(0, num(it.qty));
    if (qty === 0) qty = 1;

    var segCalc = getSegmentTotalFeet(it.segments, inputUnit);
    var widthFt = toFeet(it.width, inputUnit, it.widthIn);
    var heightFt = toFeet(it.height, inputUnit, it.heightIn);
    if (pricingUnit === "multi_sqft" && segCalc.totalFeet > 0) {
      widthFt = segCalc.totalFeet;
    }

    var widthMm = feetToMmInt(widthFt);
    var heightMm = feetToMmInt(heightFt);
    var areaPerUnitSqft = r2(widthFt * heightFt);
    var computedAreaSqft = r2(widthFt * heightFt * qty);
    var computedRft = r2((segCalc.totalFeet > 0 ? segCalc.totalFeet : widthFt) * qty);

    var useDirect = Boolean(it.useDirectArea) && num(it.directArea) > 0;
    var billableQty = 0;
    var unitLabel = "sq.ft.";
    var dimLabel = "";
    var formulaText = "";

    if (pricingUnit === "sqft") {
      unitLabel = "sq.ft.";
      if (useDirect) {
        areaPerUnitSqft = r2(num(it.directArea));
        computedAreaSqft = r2(areaPerUnitSqft * qty);
        dimLabel = trimZeros(areaPerUnitSqft) + " sq.ft." + (qty > 1 ? (" × " + trimZeros(qty)) : "");
        formulaText = computedAreaSqft.toFixed(2) + " sq.ft.";
      } else {
        dimLabel = (widthFt > 0 && heightFt > 0) ? (formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit)) : "—";
        formulaText = computedAreaSqft > 0 ? (computedAreaSqft.toFixed(2) + " sq.ft." + (qty > 1 ? (" (" + trimZeros(qty) + " pcs)") : "")) : "";
      }
      billableQty = computedAreaSqft;
    } else if (pricingUnit === "multi_sqft") {
      unitLabel = "sq.ft.";
      var segParts = segCalc.details.map(function (s) { return formatDimCompact(s.feet, inputUnit); }).join(" + ");
      dimLabel = segParts ? ("(" + segParts + ") × " + formatDim(heightFt, inputUnit)) : (formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit));
      formulaText = computedAreaSqft > 0 ? (computedAreaSqft.toFixed(2) + " sq.ft." + (qty > 1 ? (" (" + trimZeros(qty) + " pcs)") : "")) : "";
      billableQty = computedAreaSqft;
    } else if (pricingUnit === "rft") {
      unitLabel = "Rft";
      if (useDirect) {
        computedRft = r2(num(it.directArea) * qty);
      }
      dimLabel = formatDim(segCalc.totalFeet > 0 ? segCalc.totalFeet : widthFt, inputUnit) + (qty > 1 ? (" × " + trimZeros(qty)) : "");
      formulaText = computedRft.toFixed(2) + " Rft";
      billableQty = computedRft;
    } else if (pricingUnit === "lumpsum") {
      unitLabel = "Job";
      dimLabel = (widthFt > 0 && heightFt > 0) ? (formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit)) : "Lump Sum";
      formulaText = "1 Job";
      billableQty = 1;
    } else {
      // nos
      unitLabel = "Nos.";
      dimLabel = (widthFt > 0 && heightFt > 0) ? (formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit)) : "—";
      formulaText = trimZeros(qty) + " Nos.";
      billableQty = qty;
    }

    var rate = Math.max(0, num(it.rate));
    var autoAmount = r2(billableQty * rate);
    var isManual = Boolean(it.manualAmount);
    var manualVal = Math.max(0, num(it.manualAmountValue));
    var lineAmount = isManual ? r2(manualVal) : autoAmount;

    var altDim = (widthFt > 0 && heightFt > 0)
      ? (inputUnit === "mm"
          ? (formatFtIn(widthFt) + " × " + formatFtIn(heightFt))
          : (widthMm + " × " + heightMm + " mm"))
      : "";

    var descSummary = String(it.description || "").trim();
    if (!descSummary && it.specs && typeof it.specs === "object") {
      var spArr = [];
      ["series", "make", "glass", "mesh", "board", "hardware", "finish", "steel", "notes"].forEach(function (k) {
        if (it.specs[k]) spArr.push(it.specs[k]);
      });
      descSummary = spArr.join("\n");
    }

    return {
      pricingUnit: pricingUnit,
      inputUnit: inputUnit,
      unitLabel: unitLabel,
      qty: qty,
      widthFt: r3(widthFt),
      heightFt: r3(heightFt),
      widthMm: widthMm,
      heightMm: heightMm,
      segmentDetails: segCalc.details,
      areaPerUnitSqft: areaPerUnitSqft,
      computedAreaSqft: computedAreaSqft,
      computedRft: computedRft,
      billableQty: billableQty,
      rate: r2(rate),
      autoAmount: autoAmount,
      isManual: isManual,
      lineAmount: lineAmount,
      dimLabel: dimLabel,
      altDim: altDim,
      formulaText: formulaText,
      descriptionText: descSummary
    };
  }

  function calculateDocumentTotals(items, opts) {
    var list = Array.isArray(items) ? items : [];
    var o = opts || {};
    var gstEnabled = Boolean(o.gstEnabled);
    var gstRate = Math.max(0, num(o.gstRate));
    var isInterState = Boolean(o.isInterState);
    var roundOffGrand = o.roundOffGrandTotal !== false;
    var advancePct = Math.min(100, Math.max(0, num(o.advancePct)));
    var docDiscount = Math.max(0, num(o.discountAmount));

    var totalAreaSqft = 0;
    var totalRft = 0;
    var totalUnits = 0;
    var basicValue = 0;

    for (var i = 0; i < list.length; i++) {
      var c = calculateLineItem(list[i], o);
      if (c.pricingUnit === "sqft" || c.pricingUnit === "multi_sqft") totalAreaSqft += c.computedAreaSqft;
      else if (c.pricingUnit === "rft") totalRft += c.computedRft;
      totalUnits += (c.pricingUnit === "lumpsum") ? 1 : c.qty;
      basicValue += c.lineAmount;
    }

    totalAreaSqft = r2(totalAreaSqft);
    totalRft = r2(totalRft);
    totalUnits = r2(totalUnits);
    basicValue = r2(basicValue);

    var appliedDiscount = r2(Math.min(docDiscount, basicValue));
    var taxableValue = r2(basicValue - appliedDiscount);

    var gstAmount = 0, cgstAmount = 0, sgstAmount = 0, igstAmount = 0;
    if (gstEnabled && gstRate > 0) {
      gstAmount = r2(taxableValue * gstRate / 100);
      if (isInterState) {
        igstAmount = gstAmount;
      } else {
        cgstAmount = r2(gstAmount / 2);
        sgstAmount = r2(gstAmount - cgstAmount);
      }
    }

    var preRoundTotal = r2(taxableValue + gstAmount);
    var grandTotal = roundOffGrand ? Math.round(preRoundTotal) : preRoundTotal;
    var roundOff = roundOffGrand ? r2(grandTotal - preRoundTotal) : 0;

    var advanceAmount = roundOffGrand ? Math.round(grandTotal * advancePct / 100) : r2(grandTotal * advancePct / 100);
    var balanceAmount = r2(grandTotal - advanceAmount);
    var avgRateBeforeGst = totalAreaSqft > 0 ? r2(taxableValue / totalAreaSqft) : 0;

    return {
      totalAreaSqft: totalAreaSqft,
      totalRft: totalRft,
      totalUnits: totalUnits,
      basicValue: basicValue,
      discountTotal: appliedDiscount,
      taxableValue: taxableValue,
      cgstAmount: cgstAmount,
      sgstAmount: sgstAmount,
      igstAmount: igstAmount,
      gstAmount: gstAmount,
      roundOff: roundOff,
      preRoundTotal: preRoundTotal,
      grandTotal: grandTotal,
      advancePct: advancePct,
      advanceAmount: advanceAmount,
      balanceAmount: balanceAmount,
      avgRateBeforeGst: avgRateBeforeGst
    };
  }

  function runVerificationSuite() {
    var tests = [];
    function check(name, actual, expected, tol) {
      var tolerance = tol !== undefined ? tol : 0.01;
      var ok = typeof expected === "number" ? Math.abs(actual - expected) <= tolerance : actual === expected;
      tests.push({ name: name, ok: ok, detail: "Got " + actual + " | Expected " + expected });
    }
    var t1 = calculateLineItem({ pricingUnit: "multi_sqft", inputUnit: "ft", height: 6.5, qty: 1, rate: 160, segments: [{ label: "Front", length: 8, unit: "ft" }, { label: "Side", length: 3, unit: "ft" }] });
    check("L-Shape Grill (8+3)×6.5 @ ₹160", t1.lineAmount, 11440);
    var t2 = calculateLineItem({ pricingUnit: "sqft", inputUnit: "ft", width: 11, height: 8, qty: 1, rate: 310, manualAmount: true, manualAmountValue: 26500 });
    check("Manual Amount Override keeps ₹26,500", t2.lineAmount, 26500);
    var t3 = calculateDocumentTotals([
      { pricingUnit: "sqft", inputUnit: "ft", width: 11, height: 8, qty: 1, rate: 310 },
      { pricingUnit: "sqft", inputUnit: "ft", width: 3, height: 8, qty: 1, rate: 150 }
    ], { gstEnabled: true, gstRate: 18, roundOffGrandTotal: true, advancePct: 75 });
    check("Partition + Door GST Total", t3.grandTotal, 36438);
    check("75% Advance Rounded", t3.advanceAmount, 27329);
    var t4 = calculateLineItem({ pricingUnit: "sqft", inputUnit: "mm", width: 1000, height: 2453, qty: 1, rate: 656.9 });
    check("Metric mm → sq.ft. (1000×2453 mm)", t4.computedAreaSqft, 26.4, 0.02);
    check("INR Grouping", formatINR(1238395.11), "₹12,38,395.11");
    check("INR Words", numberToWordsINR(36438), "Rupees Thirty Six Thousand Four Hundred and Thirty Eight Only");
    return tests;
  }

  global.GajananCalc = {
    MM_PER_INCH: MM_PER_INCH,
    MM_PER_FOOT: MM_PER_FOOT,
    r2: r2, r3: r3,
    toFeet: toFeet,
    feetToMmInt: feetToMmInt,
    formatFtIn: formatFtIn,
    formatFtDec: formatFtDec,
    formatDim: formatDim,
    formatDimCompact: formatDimCompact,
    formatINR: formatINR,
    numberToWordsINR: numberToWordsINR,
    calculateLineItem: calculateLineItem,
    calculateDocumentTotals: calculateDocumentTotals,
    runVerificationSuite: runVerificationSuite
  };
})(window);
