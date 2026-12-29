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

  function r2(val) { return roundTo(val, 2); }
  function r3(val) { return roundTo(val, 3); }

  function num(val) {
    var n = parseFloat(val);
    return isFinite(n) ? n : 0;
  }

  /**
   * Converts a measurement in ft (+ optional inches), in, or mm to decimal feet.
   */
  function toFeet(value, unit, extraInches) {
    var v = num(value);
    var u = unit || "ft";
    if (u === "mm") return v / MM_PER_FOOT;
    if (u === "in") return v / IN_PER_FOOT;
    var inc = num(extraInches);
    return v + (inc / IN_PER_FOOT);
  }

  function toMm(value, unit, extraInches) {
    return toFeet(value, unit, extraInches) * MM_PER_FOOT;
  }

  function feetToMmInt(feet) {
    return Math.round(num(feet) * MM_PER_FOOT);
  }

  /**
   * Formats decimal feet cleanly: e.g., 8 -> 8', 6.5 -> 6' 6", 6.25 -> 6' 3", 8.33 -> 8.33'
   */
  function formatFtIn(feet) {
    var f = num(feet);
    if (f <= 0) return "0'";
    var totalInches = f * 12;
    var wholeIn = Math.round(totalInches);
    if (Math.abs(totalInches - wholeIn) < 0.06) {
      var ft = Math.floor(wholeIn / 12);
      var rem = wholeIn % 12;
      if (rem === 0) return ft + "'";
      return ft + "' " + rem + '"';
    }
    return trimZeros(r2(f)) + "'";
  }

  function trimZeros(n) {
    return String(n).replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "");
  }

  function formatFtDec(feet) {
    return trimZeros(r2(num(feet))) + "'";
  }

  function formatDim(feet, unit) {
    if (unit === "mm") return feetToMmInt(feet) + " mm";
    return formatFtIn(feet);
  }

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

  /**
   * Indian numbering format: 126000 -> ₹1,26,000.00
   */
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
    var fracPart = parts[1];

    var formattedInt = intPart;
    if (intPart.length > 3) {
      var last3 = intPart.slice(-3);
      var rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
      formattedInt = rest + "," + last3;
    }
    var out = formattedInt + (decimals > 0 ? "." + fracPart : "");
    return (neg ? "-" : "") + (showSymbol ? "₹" : "") + out;
  }

  function getSegmentTotalFeet(segments, fallbackUnit) {
    var list = Array.isArray(segments) ? segments : [];
    var total = 0;
    var details = [];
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
   * Computes a single add-on line (e.g., extra door 3' x 8' @ 150/sqft, or outside mesh lumpsum).
   */
  function calculateAddOn(addon, fallbackUnit) {
    var a = addon || {};
    var unit = a.unit || "nos";
    var rate = Math.max(0, num(a.rate));
    var inUnit = a.inputUnit || fallbackUnit || "ft";
    var qty = num(a.qty);
    var wFt = toFeet(a.width, inUnit, a.widthIn);
    var hFt = toFeet(a.height, inUnit, a.heightIn);
    var measure = 0;
    var desc = "";

    if (unit === "sqft") {
      if (wFt > 0 && hFt > 0) {
        var pcs = qty > 0 ? qty : 1;
        measure = r2(wFt * hFt * pcs);
        desc = formatDim(wFt, inUnit) + " × " + formatDim(hFt, inUnit) + (pcs > 1 ? (" × " + pcs) : "") + " = " + measure.toFixed(2) + " sq.ft.";
      } else {
        measure = r2(Math.max(0, qty));
        desc = measure.toFixed(2) + " sq.ft.";
      }
    } else if (unit === "rft") {
      measure = r2(Math.max(0, qty));
      desc = measure.toFixed(2) + " Rft";
    } else if (unit === "lumpsum") {
      measure = 1;
      desc = "Lump sum";
    } else {
      measure = Math.max(0, qty > 0 ? qty : 1);
      desc = trimZeros(measure) + " Nos.";
    }

    var amount = r2(measure * rate);
    return {
      id: a.id || "",
      title: a.title || "Add-On",
      unit: unit,
      measure: measure,
      rate: r2(rate),
      amount: amount,
      description: desc
    };
  }

  /**
   * Computes all dimensions, areas, rates, OR options, add-ons, and net total for a single line item.
   */
  function calculateLineItem(item, quoteOpts) {
    var it = item || {};
    var opts = quoteOpts || {};
    var pricingUnit = it.pricingUnit || "sqft";
    var inputUnit = it.inputUnit || opts.defaultUnit || "ft";
    var qty = Math.max(0, num(it.qty));
    if (qty === 0 && pricingUnit !== "lumpsum") qty = 1;
    var splitMode = (opts.pricingMode === "split_material_labour") || Boolean(it.useSplitRate);

    // Dimensions in feet (used for both math & drawing)
    var widthFt = toFeet(it.width, inputUnit, it.widthIn);
    var heightFt = toFeet(it.height, inputUnit, it.heightIn);
    var segCalc = getSegmentTotalFeet(it.segments, inputUnit);

    if (pricingUnit === "multi_sqft" && segCalc.totalFeet > 0) {
      widthFt = segCalc.totalFeet;
    }

    var widthMm = feetToMmInt(widthFt);
    var heightMm = feetToMmInt(heightFt);

    var areaPerUnitSqft = 0;
    var computedAreaSqft = 0;
    var computedRft = 0;
    var billableQty = 0;
    var unitLabel = "sq.ft.";
    var formulaText = "";

    var useDirect = Boolean(it.useDirectArea) && num(it.directArea) > 0;

    if (pricingUnit === "sqft") {
      unitLabel = "sq.ft.";
      if (useDirect) {
        areaPerUnitSqft = r2(num(it.directArea));
        computedAreaSqft = r2(areaPerUnitSqft * (qty > 0 ? qty : 1));
        formulaText = trimZeros(areaPerUnitSqft) + " sq.ft." + (qty > 1 ? (" × " + qty + " Nos.") : "") + " = " + computedAreaSqft.toFixed(2) + " sq.ft.";
      } else {
        areaPerUnitSqft = r2(widthFt * heightFt);
        // Compute from unrounded feet product for exactness (e.g. 96"x75" or 1000x2453mm)
        var rawSqft = widthFt * heightFt * qty;
        computedAreaSqft = r2(rawSqft);
        if (inputUnit === "mm") {
          formulaText = widthMm + "×" + heightMm + " mm (" + areaPerUnitSqft.toFixed(2) + " sq.ft.)" + (qty > 1 ? (" × " + qty) : "") + " = " + computedAreaSqft.toFixed(2) + " sq.ft.";
        } else {
          formulaText = formatFtDec(widthFt) + " × " + formatFtDec(heightFt) + (qty > 1 ? (" × " + qty + " Nos.") : "") + " = " + computedAreaSqft.toFixed(2) + " sq.ft.";
        }
      }
      billableQty = computedAreaSqft;
    } else if (pricingUnit === "multi_sqft") {
      unitLabel = "sq.ft.";
      var segW = segCalc.totalFeet > 0 ? segCalc.totalFeet : widthFt;
      widthFt = segW;
      widthMm = feetToMmInt(segW);
      areaPerUnitSqft = r2(segW * heightFt);
      computedAreaSqft = r2(segW * heightFt * qty);
      var partsStr = segCalc.details.length
        ? segCalc.details.map(function (s) {
            return inputUnit === "mm" ? (s.mm + "mm") : trimZeros(s.feet);
          }).join(" + ")
        : trimZeros(r2(segW));
      formulaText = "(" + partsStr + ") × " + (inputUnit === "mm" ? (heightMm + " mm") : formatFtDec(heightFt)) +
        (qty > 1 ? (" × " + qty) : "") + " = " + computedAreaSqft.toFixed(2) + " sq.ft.";
      billableQty = computedAreaSqft;
    } else if (pricingUnit === "rft") {
      unitLabel = "Rft";
      if (useDirect) {
        computedRft = r2(num(it.directArea) * qty);
        formulaText = trimZeros(num(it.directArea)) + " Rft" + (qty > 1 ? (" × " + qty) : "") + " = " + computedRft.toFixed(2) + " Rft";
      } else {
        var runFt = segCalc.totalFeet > 0 ? segCalc.totalFeet : widthFt;
        computedRft = r2(runFt * qty);
        formulaText = formatDim(runFt, inputUnit) + (qty > 1 ? (" × " + qty) : "") + " = " + computedRft.toFixed(2) + " Rft";
      }
      billableQty = computedRft;
    } else if (pricingUnit === "lumpsum") {
      unitLabel = "Job";
      billableQty = 1;
      formulaText = "Lump sum";
      if (widthFt > 0 && heightFt > 0) {
        areaPerUnitSqft = r2(widthFt * heightFt);
        computedAreaSqft = r2(areaPerUnitSqft);
        formulaText = "Lump sum (" + formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit) + ")";
      }
    } else {
      // nos
      unitLabel = "Nos.";
      billableQty = qty;
      formulaText = trimZeros(qty) + " Nos.";
      if (widthFt > 0 && heightFt > 0) {
        areaPerUnitSqft = r2(widthFt * heightFt);
        computedAreaSqft = r2(areaPerUnitSqft * qty);
        formulaText = trimZeros(qty) + " Nos. (" + formatDim(widthFt, inputUnit) + " × " + formatDim(heightFt, inputUnit) + ")";
      }
    }

    // Add-ons
    var addOnsInput = Array.isArray(it.addOns) ? it.addOns : [];
    var addOnsComputed = addOnsInput.map(function (a) { return calculateAddOn(a, inputUnit); });
    var addOnsTotal = 0;
    for (var j = 0; j < addOnsComputed.length; j++) {
      addOnsTotal = r2(addOnsTotal + addOnsComputed[j].amount);
    }

    // Line discount (applied once per line item)
    var rawDiscount = Math.max(0, num(it.discountAmount));

    // Resolve rate & OR options
    var matRate = Math.max(0, num(it.materialRate));
    var labRate = Math.max(0, num(it.labourRate));
    var combRate = Math.max(0, num(it.rate));

    var baseRate = splitMode ? r2(matRate + labRate) : r2(combRate);
    var activeMatRate = splitMode ? r2(matRate) : 0;
    var activeLabRate = splitMode ? r2(labRate) : 0;

    var hasOptions = Boolean(it.hasOptions) && Array.isArray(it.options) && it.options.length > 0;
    var optionsComputed = [];
    var selectedOptionId = it.selectedOptionId || null;
    var activeOption = null;

    if (hasOptions) {
      optionsComputed = it.options.map(function (opt, idx) {
        var oMat = Math.max(0, num(opt.materialRate));
        var oLab = Math.max(0, num(opt.labourRate));
        var oRate = splitMode ? r2(oMat + oLab) : r2(num(opt.rate));
        var oBase = r2(billableQty * oRate);
        var oGross = r2(oBase + addOnsTotal);
        var oDisc = Math.min(rawDiscount, oGross);
        var oNet = r2(oGross - oDisc);
        return {
          id: opt.id || ("opt_" + idx),
          label: opt.label || ("Option " + (idx + 1)),
          specNote: opt.specNote || "",
          rate: oRate,
          materialRate: splitMode ? r2(oMat) : 0,
          labourRate: splitMode ? r2(oLab) : 0,
          baseAmount: oBase,
          grossAmount: oGross,
          amount: oNet
        };
      });
      activeOption = optionsComputed.find(function (o) { return o.id === selectedOptionId; }) || optionsComputed[0];
      selectedOptionId = activeOption.id;
      baseRate = activeOption.rate;
      activeMatRate = activeOption.materialRate;
      activeLabRate = activeOption.labourRate;
    }

    var baseAmount = r2(billableQty * baseRate);
    var materialTotal = splitMode ? r2(billableQty * activeMatRate) : 0;
    var labourTotal = splitMode ? r2(billableQty * activeLabRate) : 0;
    var grossAmount = r2(baseAmount + addOnsTotal);
    var appliedDiscount = r2(Math.min(rawDiscount, grossAmount));
    var lineAmount = r2(grossAmount - appliedDiscount);

    var formulaFull = formulaText + " × " + formatINR(baseRate, { decimals: 2 }) + " = " + formatINR(baseAmount, { decimals: 2 });
    if (addOnsTotal > 0) formulaFull += " + Add-ons " + formatINR(addOnsTotal, { decimals: 2 });
    if (appliedDiscount > 0) formulaFull += " − Disc " + formatINR(appliedDiscount, { decimals: 2 });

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
      splitMode: splitMode,
      effectiveRate: baseRate,
      materialRate: activeMatRate,
      labourRate: activeLabRate,
      materialTotal: materialTotal,
      labourTotal: labourTotal,
      baseAmount: baseAmount,
      addOnsComputed: addOnsComputed,
      addOnsTotal: addOnsTotal,
      grossAmount: grossAmount,
      discountAmount: appliedDiscount,
      lineAmount: lineAmount,
      hasOptions: hasOptions,
      optionsComputed: optionsComputed,
      selectedOptionId: selectedOptionId,
      activeOptionLabel: activeOption ? activeOption.label : "",
      formulaText: formulaText,
      formulaFull: formulaFull
    };
  }

  /**
   * Aggregates document-level summary totals across all line items.
   */
  function calculateDocumentTotals(items, opts) {
    var list = Array.isArray(items) ? items : [];
    var o = opts || {};
    var gstEnabled = Boolean(o.gstEnabled);
    var gstRate = Math.max(0, num(o.gstRate));
    var isInterState = Boolean(o.isInterState);
    var roundOffGrand = o.roundOffGrandTotal !== false;
    var advancePct = Math.min(100, Math.max(0, num(o.advancePct)));

    var totalAreaSqft = 0;
    var areaAmountBeforeGst = 0;
    var totalRft = 0;
    var totalUnits = 0;
    var materialTotal = 0;
    var labourTotal = 0;
    var basicValue = 0;
    var discountTotal = 0;
    var taxableValue = 0;

    for (var i = 0; i < list.length; i++) {
      var c = calculateLineItem(list[i], o);
      if (c.pricingUnit === "sqft" || c.pricingUnit === "multi_sqft") {
        totalAreaSqft += c.computedAreaSqft;
        areaAmountBeforeGst += c.lineAmount;
      } else if (c.pricingUnit === "rft") {
        totalRft += c.computedRft;
      }
      if (c.pricingUnit === "lumpsum") totalUnits += 1;
      else totalUnits += c.qty;

      materialTotal += c.materialTotal;
      labourTotal += c.labourTotal;
      basicValue += c.grossAmount;
      discountTotal += c.discountAmount;
      taxableValue += c.lineAmount;
    }

    totalAreaSqft = r2(totalAreaSqft);
    totalRft = r2(totalRft);
    totalUnits = r2(totalUnits);
    materialTotal = r2(materialTotal);
    labourTotal = r2(labourTotal);
    basicValue = r2(basicValue);
    discountTotal = r2(discountTotal);
    taxableValue = r2(taxableValue);

    var gstAmount = 0;
    var cgstAmount = 0;
    var sgstAmount = 0;
    var igstAmount = 0;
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
    var grandTotal = preRoundTotal;
    var roundOff = 0;
    if (roundOffGrand) {
      grandTotal = Math.round(preRoundTotal);
      roundOff = r2(grandTotal - preRoundTotal);
    }

    var avgRateBeforeGst = totalAreaSqft > 0 ? r2(areaAmountBeforeGst / totalAreaSqft) : 0;
    var avgRateAfterGst = totalAreaSqft > 0
      ? r2((areaAmountBeforeGst * (gstEnabled ? (1 + gstRate / 100) : 1)) / totalAreaSqft)
      : 0;

    var advanceAmount = roundOffGrand
      ? Math.round(grandTotal * advancePct / 100)
      : r2(grandTotal * advancePct / 100);
    var balanceAmount = r2(grandTotal - advanceAmount);

    return {
      totalAreaSqft: totalAreaSqft,
      totalRft: totalRft,
      totalUnits: totalUnits,
      materialTotal: materialTotal,
      labourTotal: labourTotal,
      avgRateBeforeGst: avgRateBeforeGst,
      avgRateAfterGst: avgRateAfterGst,
      basicValue: basicValue,
      discountTotal: discountTotal,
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
      balanceAmount: balanceAmount
    };
  }

  /**
   * 10 verification tests covering all 6 Gajanan sample quotations + mm conversion + GST + rounding.
   */
  function runVerificationSuite() {
    var tests = [];
    function check(name, actual, expected, tol) {
      var tolerance = tol !== undefined ? tol : 0.01;
      var ok = typeof expected === "number"
        ? Math.abs(actual - expected) <= tolerance
        : actual === expected;
      tests.push({
        name: name,
        ok: ok,
        detail: "Got " + actual + " | Expected " + expected
      });
    }

    // 1. L-shaped MS Grill (26/3/25): (8 + 3) x 6.5 = 71.5 sqft x 160 = 11440
    var t1 = calculateLineItem({
      pricingUnit: "multi_sqft", inputUnit: "ft", height: 6.5, qty: 1, rate: 160,
      segments: [{ label: "Front", length: 8, unit: "ft" }, { label: "Side", length: 3, unit: "ft" }]
    });
    check("L-Shape MS Grill (8+3)×6.5 @ ₹160", t1.lineAmount, 11440);

    // 2. U-shaped MS Grill (26/3/25): (3 + 8.5 + 3) x 5 = 72.5 sqft x 160 = 11600
    var t2 = calculateLineItem({
      pricingUnit: "multi_sqft", inputUnit: "ft", height: 5, qty: 1, rate: 160,
      segments: [
        { label: "L", length: 3, unit: "ft" },
        { label: "Front", length: 8.5, unit: "ft" },
        { label: "R", length: 3, unit: "ft" }
      ]
    });
    check("U-Shape MS Grill (3+8.5+3)×5 @ ₹160", t2.lineAmount, 11600);

    // 3. Aluminum Partition + Door Extra (26/5/26) + 18% GST + Round Off + 75% Advance
    var t3 = calculateDocumentTotals([
      {
        pricingUnit: "sqft", inputUnit: "ft", width: 11, height: 8, qty: 1, rate: 310,
        addOns: [{ title: "Door Extra", unit: "sqft", inputUnit: "ft", width: 3, height: 8, qty: 1, rate: 150 }]
      }
    ], { gstEnabled: true, gstRate: 18, isInterState: false, roundOffGrandTotal: true, advancePct: 75 });
    check("Partition + Door Basic Value", t3.taxableValue, 30880);
    check("Partition + Door Grand Total (18% GST)", t3.grandTotal, 36438);
    check("Partition 75% Advance (Rounded)", t3.advanceAmount, 27329);

    // 4. Direct Area Windows & Rft Railings (15/2/26)
    var t4 = calculateDocumentTotals([
      { pricingUnit: "sqft", useDirectArea: true, directArea: 78, qty: 1, rate: 250 },
      { pricingUnit: "sqft", useDirectArea: true, directArea: 360, qty: 1, rate: 350 },
      { pricingUnit: "rft", useDirectArea: true, directArea: 35, qty: 1, rate: 1200 },
      { pricingUnit: "rft", useDirectArea: true, directArea: 80, qty: 1, rate: 750 }
    ], { gstEnabled: false, roundOffGrandTotal: true });
    check("Windows & Railings Total (15/2/26)", t4.grandTotal, 247500);

    // 5. Oct 2023 3T window slip check: 5x6=30 sqft @ 375 = 11250 (NOT handwritten 11400)
    var t5 = calculateLineItem({ pricingUnit: "sqft", inputUnit: "ft", width: 5, height: 6, qty: 1, rate: 375 });
    check("3T Window 5'×6' @ ₹375 (catches ₹11,400 slip)", t5.lineAmount, 11250);

    // 6. OR Options on 9'x6' Big Window: 3T @ 375 (20250) OR 4T @ 475 (25650)
    var t6 = calculateLineItem({
      pricingUnit: "sqft", inputUnit: "ft", width: 9, height: 6, qty: 1, hasOptions: true, selectedOptionId: "opt_4t",
      options: [
        { id: "opt_3t", label: "3T Mesh", rate: 375 },
        { id: "opt_4t", label: "4T Mesh", rate: 475 }
      ]
    });
    check("OR Option Selected (4T @ ₹475)", t6.lineAmount, 25650);

    // 7. Chainlink Fencing with line discount
    var t7 = calculateDocumentTotals([
      { pricingUnit: "sqft", inputUnit: "ft", width: 13, height: 3, qty: 1, rate: 200, discountAmount: 1000 },
      { pricingUnit: "sqft", inputUnit: "ft", width: 42, height: 4, qty: 1, rate: 175 }
    ], { gstEnabled: false });
    check("Chainlink Fencing Net after ₹1,000 Disc", t7.taxableValue, 36200);

    // 8. Metric mm conversion (Rohit Aluminium W1: 1000 x 2453 mm = 26.40 sqft)
    var t8 = calculateLineItem({ pricingUnit: "sqft", inputUnit: "mm", width: 1000, height: 2453, qty: 1, rate: 656.9 });
    check("Metric mm → sq.ft. (1000×2453 mm)", t8.computedAreaSqft, 26.4, 0.02);

    // 9. Split Material + Labour BOQ (Apple Hospitals: Door 350+150=500)
    var t9 = calculateLineItem({
      pricingUnit: "sqft", inputUnit: "ft", width: 3, height: 7, qty: 1, useSplitRate: true, materialRate: 350, labourRate: 150
    }, { pricingMode: "split_material_labour" });
    check("Split Mat+Lab (₹350+₹150 × 21 sqft)", t9.lineAmount, 10500);

    // 10. Indian currency formatting
    check("Indian INR Grouping", formatINR(1238395.11), "₹12,38,395.11");

    return tests;
  }

  global.GajananCalc = {
    MM_PER_INCH: MM_PER_INCH,
    MM_PER_FOOT: MM_PER_FOOT,
    r2: r2,
    r3: r3,
    toFeet: toFeet,
    toMm: toMm,
    feetToMmInt: feetToMmInt,
    formatFtIn: formatFtIn,
    formatFtDec: formatFtDec,
    formatDim: formatDim,
    formatDimCompact: formatDimCompact,
    formatINR: formatINR,
    calculateAddOn: calculateAddOn,
    calculateLineItem: calculateLineItem,
    calculateDocumentTotals: calculateDocumentTotals,
    runVerificationSuite: runVerificationSuite
  };
})(window);
