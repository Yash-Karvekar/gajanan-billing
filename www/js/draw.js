(function (global) {
  "use strict";

  var FRAME_FINISHES = [
    { id: "silver", label: "Silver Anodized", hex: "#A8B0B8", dark: "#6B7480", light: "#DCE2E8" },
    { id: "champagne", label: "Champagne", hex: "#C8B088", dark: "#8E7550", light: "#E8DCC5" },
    { id: "grey", label: "Sparkle Grey", hex: "#545F6C", dark: "#343D46", light: "#8B95A1" },
    { id: "black", label: "Matte Black", hex: "#282E36", dark: "#14181C", light: "#4E5763" },
    { id: "white", label: "White uPVC", hex: "#E6EBF0", dark: "#AEB7C0", light: "#FFFFFF" },
    { id: "iron", label: "MS Dark Iron", hex: "#38414C", dark: "#1D232A", light: "#5C6875" }
  ];

  var GLASS_TINTS = {
    clear:   { label: "Clear Blue",   fill: "rgba(125,211,252,0.42)", stroke: "#0284C7", rgb: [125, 211, 252], alpha: 0.36 },
    frosted: { label: "Frosted",      fill: "rgba(226,232,240,0.72)", stroke: "#64748B", rgb: [226, 232, 240], alpha: 0.68 },
    tinted:  { label: "Black Tinted", fill: "rgba(51,65,85,0.52)",    stroke: "#1E293B", rgb: [51, 65, 85],    alpha: 0.48 },
    green:   { label: "Green Glass",  fill: "rgba(110,231,183,0.40)", stroke: "#059669", rgb: [110, 231, 183], alpha: 0.35 }
  };

  function getFinish(frameColorHex) {
    var hex = String(frameColorHex || "#A8B0B8").toLowerCase();
    for (var i = 0; i < FRAME_FINISHES.length; i++) {
      if (FRAME_FINISHES[i].hex.toLowerCase() === hex) return FRAME_FINISHES[i];
    }
    return {
      id: "custom", label: "Custom", hex: frameColorHex || "#A8B0B8",
      dark: "#475569", light: "#CBD5E1"
    };
  }

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function defaultDimsForCategory(category) {
    switch (category) {
      case "sliding_2t": return { wFt: 5, hFt: 4 };
      case "sliding_3t": return { wFt: 6, hFt: 5 };
      case "sliding_4t": return { wFt: 9, hFt: 6 };
      case "fixed_window": return { wFt: 2, hFt: 6 };
      case "casement_window": return { wFt: 3.5, hFt: 4.5 };
      case "partition_door": return { wFt: 11, hFt: 8 };
      case "grill": return { wFt: 11, hFt: 6.5 };
      case "railing_glass": return { wFt: 10, hFt: 3.5 };
      case "railing_steel": return { wFt: 10, hFt: 3.5 };
      case "fencing": return { wFt: 13, hFt: 3.5 };
      case "louver": return { wFt: 2, hFt: 2 };
      default: return { wFt: 4, hFt: 4 };
    }
  }

  function resolveDrawingDimensions(item, calc) {
    var d = defaultDimsForCategory(item.category);
    var wFt = (calc && calc.widthFt > 0) ? calc.widthFt : d.wFt;
    var hFt = (calc && calc.heightFt > 0) ? calc.heightFt : d.hFt;
    var segs = (calc && calc.segmentDetails && calc.segmentDetails.length > 0)
      ? calc.segmentDetails.map(function (s) { return s.feet; })
      : [wFt];
    if (segs.length === 1) segs = [wFt];
    return { wFt: wFt, hFt: hFt, segs: segs, isMeasured: Boolean(calc && calc.widthFt > 0 && calc.heightFt > 0) };
  }

  // =========================================================================
  // 1. PARAMETRIC 2D ARCHITECTURAL CAD SVG GENERATOR
  // =========================================================================
  function render2DSvg(item, opts) {
    var o = opts || {};
    var it = item || {};
    var calc = o.calc || global.GajananCalc.calculateLineItem(it, { defaultUnit: o.unit || it.inputUnit || "ft" });
    var unit = o.unit || it.inputUnit || "ft";
    var compact = Boolean(o.compact);
    var cfg = (it.drawing && it.drawing.config) ? it.drawing.config : {};
    var fin = getFinish(cfg.frameColor || (it.category === "grill" || it.category === "fencing" ? "#38414C" : "#A8B0B8"));
    var glass = GLASS_TINTS[cfg.glassTint || "clear"] || GLASS_TINTS.clear;
    var hasMesh = cfg.hasMesh !== undefined ? Boolean(cfg.hasMesh) : (it.category === "sliding_3t" || it.category === "sliding_4t");

    var dims = resolveDrawingDimensions(it, calc);
    var wFt = dims.wFt;
    var hFt = dims.hFt;
    var totalSegW = dims.segs.reduce(function (a, b) { return a + b; }, 0) || wFt;

    var uid = "dg_" + Math.random().toString(36).slice(2, 7);
    var W = 380, H = 268;
    var safeX = 52, safeY = 44, safeW = 258, safeH = 172;

    // Preserve recognizable aspect ratio without becoming unreadably thin
    var rawRatio = totalSegW / Math.max(0.2, hFt);
    var ratio = Math.max(0.32, Math.min(3.4, rawRatio));
    var boxW, boxH;
    if (safeW / safeH > ratio) {
      boxH = safeH;
      boxW = boxH * ratio;
    } else {
      boxW = safeW;
      boxH = boxW / ratio;
    }
    var x0 = safeX + (safeW - boxW) / 2;
    var y0 = safeY + (safeH - boxH) / 2;
    var x1 = x0 + boxW;
    var y1 = y0 + boxH;

    var svg = [];
    svg.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;background:#FFFFFF">');
    svg.push('<defs>');
    svg.push('<marker id="' + uid + '_a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1E3A5F"/></marker>');
    svg.push('<marker id="' + uid + '_b" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6 Z" fill="#1E3A5F"/></marker>');
    svg.push('<pattern id="' + uid + '_mesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0L5 5M5 0L0 5" stroke="#475569" stroke-width="0.45" opacity="0.65"/></pattern>');
    svg.push('<pattern id="' + uid + '_chain" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 0L12 6L6 12L0 6Z" fill="none" stroke="#475569" stroke-width="0.9"/></pattern>');
    svg.push('<pattern id="' + uid + '_board" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#E8DCC5"/><line x1="0" y1="0" x2="0" y2="8" stroke="#A68B64" stroke-width="1.4"/></pattern>');
    svg.push('</defs>');

    // Subtle CAD sheet frame
    if (!compact) {
      svg.push('<rect x="4" y="4" width="' + (W - 8) + '" height="' + (H - 8) + '" rx="6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>');
    }

    function drawGlassPane(x, y, w, h, label) {
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + glass.fill + '" stroke="' + glass.stroke + '" stroke-width="0.8"/>');
      // Subtle reflection streaks
      var sx1 = x + w * 0.22, sy1 = y + h * 0.14;
      var sx2 = x + w * 0.48, sy2 = y + h * 0.36;
      svg.push('<line x1="' + sx1.toFixed(1) + '" y1="' + sy1.toFixed(1) + '" x2="' + sx2.toFixed(1) + '" y2="' + sy2.toFixed(1) + '" stroke="#FFFFFF" stroke-width="1.8" opacity="0.65"/>');
      svg.push('<line x1="' + (sx1 + w * 0.08).toFixed(1) + '" y1="' + (sy1 + h * 0.09).toFixed(1) + '" x2="' + (sx2 + w * 0.08).toFixed(1) + '" y2="' + (sy2 + h * 0.09).toFixed(1) + '" stroke="#FFFFFF" stroke-width="1" opacity="0.5"/>');
      if (label) {
        svg.push('<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + h / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#1E3A5F" opacity="0.8">' + esc(label) + '</text>');
      }
    }

    function drawMeshPane(x, y, w, h) {
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#E2E8F0" opacity="0.45"/>');
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="url(#' + uid + '_mesh)" stroke="#64748B" stroke-width="0.8"/>');
      svg.push('<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 14).toFixed(1) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">MESH</text>');
    }

    function drawHandle(x, y, h) {
      svg.push('<rect x="' + (x - 1.5).toFixed(1) + '" y="' + (y - h / 2).toFixed(1) + '" width="3" height="' + h.toFixed(1) + '" rx="1.2" fill="#0F172A"/>');
    }

    function drawSlideArrow(cx, cy, dir) {
      var len = 14;
      if (dir === "both") {
        svg.push('<line x1="' + (cx - len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      } else if (dir === "right") {
        svg.push('<line x1="' + (cx - len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-end="url(#' + uid + '_a)"/>');
      } else {
        svg.push('<line x1="' + (cx + len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx - len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-end="url(#' + uid + '_a)"/>');
      }
    }

    function drawDimH(lx, rx, y, text) {
      svg.push('<line x1="' + lx.toFixed(1) + '" y1="' + (y + 6).toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (y - 6).toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + rx.toFixed(1) + '" y1="' + (y + 6).toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + (y - 6).toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + (lx + 2).toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (rx - 2).toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#1E3A5F" stroke-width="1.1" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      var tw = Math.max(28, text.length * 6.2 + 8);
      var mid = (lx + rx) / 2;
      svg.push('<rect x="' + (mid - tw / 2).toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="15" rx="2" fill="#F8FAFC"/>');
      svg.push('<text x="' + mid.toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">' + esc(text) + '</text>');
    }

    function drawDimV(ty, by, x, text) {
      svg.push('<line x1="' + (x - 6).toFixed(1) + '" y1="' + ty.toFixed(1) + '" x2="' + (x + 6).toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + (x - 6).toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (x + 6).toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + x.toFixed(1) + '" y1="' + (ty + 2).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (by - 2).toFixed(1) + '" stroke="#1E3A5F" stroke-width="1.1" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      var mid = (ty + by) / 2;
      svg.push('<g transform="translate(' + (x + 13).toFixed(1) + ',' + mid.toFixed(1) + ') rotate(-90)">');
      svg.push('<rect x="-26" y="-8" width="52" height="15" rx="2" fill="#F8FAFC"/>');
      svg.push('<text x="0" y="3.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">' + esc(text) + '</text></g>');
    }

    var cat = it.category || "sliding_2t";
    var fT = 7; // outer frame stroke thickness px

    if (cat === "sliding_2t" || cat === "sliding_3t" || cat === "sliding_4t") {
      var panels = cat === "sliding_2t" ? 2 : (cat === "sliding_3t" ? 3 : 4);
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.4"/>');
      var innerX = x0 + fT, innerY = y0 + fT, innerW = boxW - fT * 2, innerH = boxH - fT * 2;
      svg.push('<rect x="' + innerX.toFixed(1) + '" y="' + innerY.toFixed(1) + '" width="' + innerW.toFixed(1) + '" height="' + innerH.toFixed(1) + '" fill="#E2E8F0"/>');
      var pW = innerW / panels;
      for (var p = 0; p < panels; p++) {
        var px = innerX + p * pW;
        var sashPad = 4;
        svg.push('<rect x="' + (px + 0.5).toFixed(1) + '" y="' + innerY.toFixed(1) + '" width="' + (pW - 1).toFixed(1) + '" height="' + innerH.toFixed(1) + '" fill="' + fin.light + '" stroke="' + fin.dark + '" stroke-width="1.1"/>');
        var isMeshPanel = (cat === "sliding_3t" && hasMesh && p === panels - 1) ||
                          (cat === "sliding_4t" && hasMesh && (p === 1 || p === 2));
        if (isMeshPanel) {
          drawMeshPane(px + sashPad, innerY + sashPad, pW - sashPad * 2, innerH - sashPad * 2);
        } else {
          drawGlassPane(px + sashPad, innerY + sashPad, pW - sashPad * 2, innerH - sashPad * 2, cat === "sliding_2t" ? "" : ("S" + (p + 1)));
        }
        var dir = p === 0 ? "right" : (p === panels - 1 ? "left" : "both");
        drawSlideArrow(px + pW / 2, innerY + innerH * 0.72, dir);
        drawHandle(p === panels - 1 ? px + pW - 3 : px + 4, innerY + innerH * 0.5, Math.min(20, innerH * 0.2));
      }
      // Track indicator below frame
      var trCount = cat === "sliding_2t" ? 2 : (cat === "sliding_3t" ? 3 : 4);
      var ty = y1 + 10;
      if (!compact) {
        svg.push('<rect x="' + x0.toFixed(1) + '" y="' + ty.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="6" fill="#CBD5E1" stroke="#64748B" stroke-width="0.6"/>');
        for (var tr = 1; tr < trCount; tr++) {
          var lY = ty + (6 / trCount) * tr;
          svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + lY.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + lY.toFixed(1) + '" stroke="#334155" stroke-width="0.6"/>');
        }
      }
    } else if (cat === "fixed_window") {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      drawGlassPane(x0 + 8, y0 + 8, boxW - 16, boxH - 16, "FIXED");
      // Subtle cross center mark
      var mcx = x0 + boxW / 2, mcy = y0 + boxH / 2 + 12;
      if (boxH > 60) {
        svg.push('<line x1="' + (mcx - 8).toFixed(1) + '" y1="' + mcy.toFixed(1) + '" x2="' + (mcx + 8).toFixed(1) + '" y2="' + mcy.toFixed(1) + '" stroke="#1E3A5F" stroke-width="0.8" opacity="0.5"/>');
        svg.push('<line x1="' + mcx.toFixed(1) + '" y1="' + (mcy - 8).toFixed(1) + '" x2="' + mcx.toFixed(1) + '" y2="' + (mcy + 8).toFixed(1) + '" stroke="#1E3A5F" stroke-width="0.8" opacity="0.5"/>');
      }
    } else if (cat === "casement_window") {
      var leaves = cfg.panels === 2 ? 2 : 1;
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      var lw = (boxW - 14) / leaves;
      for (var l = 0; l < leaves; l++) {
        var lx = x0 + 7 + l * lw;
        svg.push('<rect x="' + lx.toFixed(1) + '" y="' + (y0 + 7).toFixed(1) + '" width="' + lw.toFixed(1) + '" height="' + (boxH - 14).toFixed(1) + '" fill="' + fin.light + '" stroke="' + fin.dark + '" stroke-width="1.1"/>');
        drawGlassPane(lx + 5, y0 + 12, lw - 10, boxH - 24, "");
        // Hinged opening triangle (dashed)
        if (l === 0) {
          svg.push('<polyline points="' + (lx + lw - 5).toFixed(1) + ',' + (y0 + 12).toFixed(1) + ' ' + (lx + 5).toFixed(1) + ',' + (y0 + boxH / 2).toFixed(1) + ' ' + (lx + lw - 5).toFixed(1) + ',' + (y1 - 12).toFixed(1) + '" fill="none" stroke="#1E3A5F" stroke-width="1" stroke-dasharray="4,3"/>');
          drawHandle(lx + lw - 6, y0 + boxH / 2, 16);
        } else {
          svg.push('<polyline points="' + (lx + 5).toFixed(1) + ',' + (y0 + 12).toFixed(1) + ' ' + (lx + lw - 5).toFixed(1) + ',' + (y0 + boxH / 2).toFixed(1) + ' ' + (lx + 5).toFixed(1) + ',' + (y1 - 12).toFixed(1) + '" fill="none" stroke="#1E3A5F" stroke-width="1" stroke-dasharray="4,3"/>');
          drawHandle(lx + 6, y0 + boxH / 2, 16);
        }
      }
    } else if (cat === "partition_door") {
      var bays = Math.max(2, Math.min(5, parseInt(cfg.panels, 10) || 3));
      var doorPos = cfg.doorBay || "center";
      var doorIdx = doorPos === "left" ? 0 : (doorPos === "right" ? bays - 1 : Math.floor(bays / 2));
      var bayW = (boxW - 10) / bays;
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      var splitY = y0 + boxH * 0.50;
      for (var b = 0; b < bays; b++) {
        var bx = x0 + 5 + b * bayW;
        var isDoor = b === doorIdx;
        if (isDoor) {
          // Slightly recessed door frame + hinged leaf
          svg.push('<rect x="' + (bx + 2).toFixed(1) + '" y="' + (y0 + 5).toFixed(1) + '" width="' + (bayW - 4).toFixed(1) + '" height="' + (boxH - 7).toFixed(1) + '" fill="#FFFFFF" stroke="' + fin.dark + '" stroke-width="1.6"/>');
          drawGlassPane(bx + 6, y0 + 10, bayW - 12, (splitY - y0) - 12, "");
          svg.push('<rect x="' + (bx + 6).toFixed(1) + '" y="' + (splitY + 2).toFixed(1) + '" width="' + (bayW - 12).toFixed(1) + '" height="' + (y1 - splitY - 8).toFixed(1) + '" fill="url(#' + uid + '_board)" stroke="' + fin.dark + '" stroke-width="1"/>');
          // Dashed door swing lines
          svg.push('<polyline points="' + (bx + bayW - 5).toFixed(1) + ',' + (y0 + 8).toFixed(1) + ' ' + (bx + 5).toFixed(1) + ',' + (y0 + boxH / 2).toFixed(1) + ' ' + (bx + bayW - 5).toFixed(1) + ',' + (y1 - 6).toFixed(1) + '" fill="none" stroke="#1E3A5F" stroke-width="0.9" stroke-dasharray="4,3"/>');
          drawHandle(bx + bayW - 8, y0 + boxH * 0.54, 14);
          if (!compact) {
            var dLabel = cfg.doorWidthFt ? (global.GajananCalc.formatDim(cfg.doorWidthFt, unit) + " DOOR") : "DOOR";
            drawDimH(bx + 2, bx + bayW - 2, y1 + 14, dLabel);
          }
        } else {
          drawGlassPane(bx + 4, y0 + 6, bayW - 8, (splitY - y0) - 8, "");
          svg.push('<rect x="' + (bx + 4).toFixed(1) + '" y="' + (splitY + 2).toFixed(1) + '" width="' + (bayW - 8).toFixed(1) + '" height="' + (y1 - splitY - 8).toFixed(1) + '" fill="url(#' + uid + '_board)" stroke="' + fin.dark + '" stroke-width="0.9"/>');
        }
        if (b < bays - 1) {
          svg.push('<rect x="' + (bx + bayW - 2).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="4" height="' + boxH.toFixed(1) + '" fill="' + fin.dark + '"/>');
        }
      }
      // Transom rail bar across partition
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + (splitY - 2).toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="4" fill="' + fin.dark + '"/>');
    } else if (cat === "grill") {
      // Unfolded elevation for Straight, L-shape (2 segments), or U-shape (3+ segments)
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="#FFFFFF" stroke="' + fin.dark + '" stroke-width="3.2"/>');
      var curX = x0;
      var barRows = Math.max(2, Math.min(8, Math.round(hFt / 1.1)));
      for (var hr = 1; hr < barRows; hr++) {
        var ry = y0 + (boxH / barRows) * hr;
        svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + ry.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="' + fin.hex + '" stroke-width="2"/>');
      }
      for (var si = 0; si < dims.segs.length; si++) {
        var swPx = boxW * (dims.segs[si] / totalSegW);
        var vCols = Math.max(2, Math.min(20, Math.round(dims.segs[si] * 2)));
        for (var vc = 1; vc < vCols; vc++) {
          var vx = curX + (swPx / vCols) * vc;
          svg.push('<line x1="' + vx.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + vx.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="' + fin.hex + '" stroke-width="1.4"/>');
        }
        if (si > 0) {
          // 90° fold corner line
          svg.push('<line x1="' + curX.toFixed(1) + '" y1="' + (y0 - 4).toFixed(1) + '" x2="' + curX.toFixed(1) + '" y2="' + (y1 + 4).toFixed(1) + '" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,2"/>');
        }
        if (!compact && dims.segs.length > 1) {
          drawDimH(curX, curX + swPx, y0 - 15, global.GajananCalc.formatDimCompact(dims.segs[si], unit));
        }
        curX += swPx;
      }
      // Existing railing ledge accent if grill has plant vase
      if (cfg.hasPlantVase) {
        svg.push('<rect x="' + (x0 - 4).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + (boxW + 8).toFixed(1) + '" height="10" fill="#CBD5E1" stroke="#475569" stroke-width="1"/>');
        svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y1 + 8).toFixed(1) + '" text-anchor="middle" font-size="7" font-weight="700" fill="#334155">PLANT VASE LEDGE</text>');
      }
    } else if (cat === "railing_glass") {
      // Floor slab line
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="3"/>');
      var gBays = Math.max(2, Math.min(6, Math.round(wFt / 3.5)));
      var gbW = boxW / gBays;
      for (var gb = 0; gb < gBays; gb++) {
        var gx = x0 + gb * gbW;
        drawGlassPane(gx + 3, y0 + 8, gbW - 6, boxH - 16, "");
        // SS spigots at bottom
        svg.push('<rect x="' + (gx + gbW * 0.2).toFixed(1) + '" y="' + (y1 - 12).toFixed(1) + '" width="5" height="12" fill="' + fin.dark + '"/>');
        svg.push('<rect x="' + (gx + gbW * 0.8 - 5).toFixed(1) + '" y="' + (y1 - 12).toFixed(1) + '" width="5" height="12" fill="' + fin.dark + '"/>');
      }
      // Top SS handrail
      svg.push('<rect x="' + (x0 - 3).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + (boxW + 6).toFixed(1) + '" height="7" rx="2" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1"/>');
    } else if (cat === "railing_steel") {
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="3"/>');
      var posts = Math.max(3, Math.min(18, Math.round(wFt * 1.4)));
      for (var pi = 0; pi <= posts; pi++) {
        var pxx = x0 + (boxW / posts) * pi;
        var isEnd = (pi === 0 || pi === posts || pi % 4 === 0);
        svg.push('<line x1="' + pxx.toFixed(1) + '" y1="' + (y0 + 6).toFixed(1) + '" x2="' + pxx.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="' + (isEnd ? fin.dark : fin.hex) + '" stroke-width="' + (isEnd ? '4' : '1.8') + '"/>');
      }
      // Top rail + 2 mid rails
      svg.push('<rect x="' + (x0 - 3).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + (boxW + 6).toFixed(1) + '" height="6" rx="2" fill="' + fin.dark + '"/>');
      svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + (y0 + boxH * 0.28).toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + (y0 + boxH * 0.28).toFixed(1) + '" stroke="' + fin.hex + '" stroke-width="2"/>');
      svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + (y1 - boxH * 0.22).toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + (y1 - boxH * 0.22).toFixed(1) + '" stroke="' + fin.hex + '" stroke-width="2"/>');
    } else if (cat === "fencing") {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="url(#' + uid + '_chain)" stroke="' + fin.dark + '" stroke-width="3"/>');
      var fPosts = Math.max(2, Math.min(6, Math.round(totalSegW / 6.5) + 1));
      for (var fp = 1; fp < fPosts; fp++) {
        var fpx = x0 + (boxW / fPosts) * fp;
        svg.push('<line x1="' + fpx.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + fpx.toFixed(1) + '" y2="' + (y1 + 6).toFixed(1) + '" stroke="' + fin.dark + '" stroke-width="3"/>');
      }
      svg.push('<line x1="' + (x0 - 10).toFixed(1) + '" y1="' + (y1 + 2).toFixed(1) + '" x2="' + (x1 + 10).toFixed(1) + '" y2="' + (y1 + 2).toFixed(1) + '" stroke="#475569" stroke-width="2" stroke-dasharray="5,3"/>');
    } else if (cat === "louver") {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.8"/>');
      var innerLy = y0 + 8, innerLh = boxH - 16;
      svg.push('<rect x="' + (x0 + 8).toFixed(1) + '" y="' + innerLy.toFixed(1) + '" width="' + (boxW - 16).toFixed(1) + '" height="' + innerLh.toFixed(1) + '" fill="#F1F5F9" stroke="#64748B" stroke-width="0.8"/>');
      if (hasMesh) {
        svg.push('<rect x="' + (x0 + 8).toFixed(1) + '" y="' + innerLy.toFixed(1) + '" width="' + (boxW - 16).toFixed(1) + '" height="' + innerLh.toFixed(1) + '" fill="url(#' + uid + '_mesh)"/>');
      }
      var bladeCount = Math.max(4, Math.min(10, Math.round(innerLh / 14)));
      var exhaust = Boolean(cfg.exhaustFan);
      var bladesEnd = exhaust ? (innerLy + innerLh * 0.52) : (innerLy + innerLh);
      for (var bl = 0; bl < bladeCount; bl++) {
        var by = innerLy + ((bladesEnd - innerLy) / bladeCount) * (bl + 0.5);
        if (by < bladesEnd - 2) {
          svg.push('<line x1="' + (x0 + 10).toFixed(1) + '" y1="' + (by + 2).toFixed(1) + '" x2="' + (x1 - 10).toFixed(1) + '" y2="' + (by - 2).toFixed(1) + '" stroke="' + fin.dark + '" stroke-width="2.2"/>');
        }
      }
      if (exhaust) {
        var r = Math.min(boxW * 0.24, innerLh * 0.2);
        var ecx = x0 + boxW / 2, ecy = innerLy + innerLh * 0.76;
        svg.push('<circle cx="' + ecx.toFixed(1) + '" cy="' + ecy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#FFFFFF" stroke="' + fin.dark + '" stroke-width="1.5"/>');
        svg.push('<text x="' + ecx.toFixed(1) + '" y="' + (ecy + 3).toFixed(1) + '" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">FAN</text>');
      }
    } else {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="#EBF1F7" stroke="' + fin.dark + '" stroke-width="2"/>');
      svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="4,3"/>');
      svg.push('<line x1="' + x1.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + x0.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="4,3"/>');
      svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y0 + boxH / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A5F">' + esc((it.title || "CUSTOM").slice(0, 18)) + '</text>');
    }

    // Outer Dimension Arrows
    if (!compact) {
      if (!(cat === "grill" && dims.segs.length > 1)) {
        drawDimH(x0, x1, y0 - 16, global.GajananCalc.formatDim(totalSegW, unit));
      } else {
        svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y0 - 30).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">Total ' + esc(global.GajananCalc.formatDim(totalSegW, unit)) + ' (Red dashed = 90° bend)</text>');
      }
      drawDimV(y0, y1, x1 + 16, global.GajananCalc.formatDim(hFt, unit));

      // Footer summary pill
      var badgeStr = "";
      if (calc.pricingUnit === "rft") badgeStr = calc.computedRft.toFixed(2) + " Rft";
      else if (calc.pricingUnit === "nos") badgeStr = calc.qty + " Nos.";
      else if (calc.pricingUnit === "lumpsum") badgeStr = "Lump Sum";
      else badgeStr = calc.computedAreaSqft.toFixed(2) + " Sq.Ft.";

      var altDim = unit === "mm"
        ? (global.GajananCalc.formatFtIn(totalSegW) + " × " + global.GajananCalc.formatFtIn(hFt))
        : (global.GajananCalc.feetToMmInt(totalSegW) + " × " + global.GajananCalc.feetToMmInt(hFt) + " mm");

      svg.push('<rect x="14" y="' + (H - 34) + '" width="' + (W - 28) + '" height="24" rx="4" fill="#EBF1F7"/>');
      svg.push('<text x="24" y="' + (H - 18) + '" font-size="10.5" font-weight="700" fill="#1E3A5F">' + esc((it.code || "ITEM") + " • " + badgeStr) + '</text>');
      svg.push('<text x="' + (W - 24) + '" y="' + (H - 18) + '" text-anchor="end" font-size="9.5" fill="#475569">' + esc(altDim) + '</text>');
    }

    svg.push("</svg>");
    return svg.join("");
  }

  // =========================================================================
  // 2. OFFLINE INTERACTIVE 3D PROJECTION ENGINE (HTML5 Canvas)
  // =========================================================================
  function create3DViewer(canvas, getItemFn, opts) {
    var o = opts || {};
    var ctx = canvas.getContext("2d");
    var cam = { yaw: -0.52, pitch: 0.24, zoom: 1.0 };
    var dragging = false;
    var lastX = 0, lastY = 0;

    function normVec(v) {
      var len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1;
      return [v[0] / len, v[1] / len, v[2] / len];
    }

    var LIGHT = normVec([0.45, 0.72, 0.56]);

    function hexToRgb(hex) {
      var h = String(hex || "#A8B0B8").replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      var n = parseInt(h, 16);
      if (isNaN(n)) return [168, 176, 184];
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function shade(rgb, nx, ny, nz, alpha, stroke) {
      var dot = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
      var mult = 0.52 + 0.55 * dot;
      var r = Math.min(255, Math.round(rgb[0] * mult));
      var g = Math.min(255, Math.round(rgb[1] * mult));
      var b = Math.min(255, Math.round(rgb[2] * mult));
      return {
        fill: "rgba(" + r + "," + g + "," + b + "," + alpha + ")",
        stroke: stroke || ("rgba(" + Math.round(r * 0.6) + "," + Math.round(g * 0.6) + "," + Math.round(b * 0.6) + "," + Math.min(1, alpha + 0.25) + ")")
      };
    }

    /**
     * Generates a 3D box in a local panel space transformed by (ox, oy, oz) and Y-rotation angle.
     */
    function pushBox(faces, localTransform, x, y, z, w, h, d, rgb, alpha, strokeCol) {
      var x0 = x, x1 = x + w, y0 = y, y1 = y + h, z0 = z, z1 = z + d;
      var pts = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], // back (0..3)
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]  // front (4..7)
      ].map(localTransform);

      var defs = [
        { idx: [4, 5, 6, 7], n: [0, 0, 1] },  // front
        { idx: [1, 0, 3, 2], n: [0, 0, -1] }, // back
        { idx: [3, 2, 6, 7], n: [0, 1, 0] },  // top
        { idx: [0, 1, 5, 4], n: [0, -1, 0] }, // bottom
        { idx: [5, 1, 2, 6], n: [1, 0, 0] },  // right
        { idx: [0, 4, 7, 3], n: [-1, 0, 0] }  // left
      ];

      for (var i = 0; i < defs.length; i++) {
        var f = defs[i];
        var rn = localTransform.rotN(f.n);
        faces.push({
          pts: [pts[f.idx[0]], pts[f.idx[1]], pts[f.idx[2]], pts[f.idx[3]]],
          n: rn,
          rgb: rgb,
          alpha: alpha === undefined ? 1 : alpha,
          stroke: strokeCol
        });
      }
    }

    function makeTransform(ox, oy, oz, angleY) {
      var c = Math.cos(angleY), s = Math.sin(angleY);
      var fn = function (p) {
        return [
          ox + p[0] * c + p[2] * s,
          oy + p[1],
          oz - p[0] * s + p[2] * c
        ];
      };
      fn.rotN = function (n) {
        return [n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c];
      };
      return fn;
    }

    function buildScene(item) {
      var calc = global.GajananCalc.calculateLineItem(item, { defaultUnit: item.inputUnit || "ft" });
      var dims = resolveDrawingDimensions(item, calc);
      var cfg = (item.drawing && item.drawing.config) ? item.drawing.config : {};
      var fin = getFinish(cfg.frameColor || (item.category === "grill" || item.category === "fencing" ? "#38414C" : "#A8B0B8"));
      var glass = GLASS_TINTS[cfg.glassTint || "clear"] || GLASS_TINTS.clear;
      var hasMesh = cfg.hasMesh !== undefined ? Boolean(cfg.hasMesh) : (item.category === "sliding_3t" || item.category === "sliding_4t");

      var frameRgb = hexToRgb(fin.hex);
      var darkRgb = hexToRgb(fin.dark);
      var boardRgb = [212, 189, 152];
      var meshRgb = [130, 145, 160];

      var faces = [];
      var cat = item.category || "sliding_2t";
      var h = Math.max(1.2, dims.hFt);
      var segs = dims.segs;
      var foldMode = cfg.foldMode || (segs.length === 2 ? "L" : (segs.length >= 3 ? "U" : "flat"));

      // Center helper using panel definitions
      var panels = [];
      if (cat === "grill" && segs.length === 2 && foldMode !== "flat") {
        // L-shape: Front panel along +X, Right return bends back along -Z
        var s0 = segs[0], s1 = segs[1];
        panels.push({ w: s0, ox: -s0 / 2, oz: s1 / 3, angle: 0 });
        panels.push({ w: s1, ox: s0 / 2, oz: s1 / 3, angle: Math.PI / 2 });
      } else if (cat === "grill" && segs.length >= 3 && foldMode !== "flat") {
        // U-shape: Left return, Front center, Right return
        var lS = segs[0], mS = segs[1], rS = segs[2];
        panels.push({ w: lS, ox: -mS / 2, oz: -lS / 2 + lS / 3, angle: -Math.PI / 2 });
        panels.push({ w: mS, ox: -mS / 2, oz: lS / 2 + lS / 3, angle: 0 });
        panels.push({ w: rS, ox: mS / 2, oz: lS / 2 + lS / 3, angle: Math.PI / 2 });
      } else {
        var totalW = Math.max(1.2, segs.reduce(function (a, b) { return a + b; }, 0));
        panels.push({ w: totalW, ox: -totalW / 2, oz: 0, angle: 0 });
      }

      function addWindowFrame(tr, pw, ph, depth) {
        var ft = Math.max(0.14, Math.min(0.24, Math.min(pw, ph) * 0.04));
        pushBox(faces, tr, 0, -ph / 2, -depth / 2, pw, ft, depth, frameRgb, 1);
        pushBox(faces, tr, 0, ph / 2 - ft, -depth / 2, pw, ft, depth, frameRgb, 1);
        pushBox(faces, tr, 0, -ph / 2 + ft, -depth / 2, ft, ph - ft * 2, depth, frameRgb, 1);
        pushBox(faces, tr, pw - ft, -ph / 2 + ft, -depth / 2, ft, ph - ft * 2, depth, frameRgb, 1);
        return ft;
      }

      for (var pi = 0; pi < panels.length; pi++) {
        var p = panels[pi];
        var tr = makeTransform(p.ox, 0, p.oz, p.angle);
        var pw = p.w;

        if (cat === "sliding_2t" || cat === "sliding_3t" || cat === "sliding_4t") {
          var depth = cat === "sliding_2t" ? 0.28 : (cat === "sliding_3t" ? 0.38 : 0.44);
          var ft = addWindowFrame(tr, pw, h, depth);
          var count = cat === "sliding_2t" ? 2 : (cat === "sliding_3t" ? 3 : 4);
          var iw = pw - ft * 2, ih = h - ft * 2;
          var sw = iw / count;
          for (var s = 0; s < count; s++) {
            var sx = ft + s * sw;
            var sz = (s % 2 === 0 ? -depth * 0.16 : depth * 0.16);
            var st = 0.08;
            // Sash stiles/rails
            pushBox(faces, tr, sx, -ih / 2, sz - 0.04, sw, st, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx, ih / 2 - st, sz - 0.04, sw, st, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx, -ih / 2 + st, sz - 0.04, st, ih - st * 2, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx + sw - st, -ih / 2 + st, sz - 0.04, st, ih - st * 2, 0.08, frameRgb, 1);
            // Pane
            var isMesh = (cat === "sliding_3t" && hasMesh && s === count - 1) ||
                         (cat === "sliding_4t" && hasMesh && (s === 1 || s === 2));
            if (isMesh) {
              pushBox(faces, tr, sx + st, -ih / 2 + st, sz - 0.015, sw - st * 2, ih - st * 2, 0.03, meshRgb, 0.52, "rgba(71,85,105,0.65)");
            } else {
              pushBox(faces, tr, sx + st, -ih / 2 + st, sz - 0.015, sw - st * 2, ih - st * 2, 0.03, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
            }
          }
        } else if (cat === "fixed_window" || cat === "casement_window") {
          var ft2 = addWindowFrame(tr, pw, h, 0.28);
          var nLeaves = (cat === "casement_window" && cfg.panels === 2) ? 2 : 1;
          var iw2 = (pw - ft2 * 2) / nLeaves;
          for (var lv = 0; lv < nLeaves; lv++) {
            var lx = ft2 + lv * iw2;
            if (lv > 0) pushBox(faces, tr, lx - 0.06, -h / 2 + ft2, -0.11, 0.12, h - ft2 * 2, 0.22, darkRgb, 1);
            pushBox(faces, tr, lx + 0.03, -h / 2 + ft2 + 0.03, -0.02, iw2 - 0.06, h - ft2 * 2 - 0.06, 0.04, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
          }
        } else if (cat === "partition_door") {
          var bays = Math.max(2, Math.min(5, parseInt(cfg.panels, 10) || 3));
          var doorPos = cfg.doorBay || "center";
          var dIdx = doorPos === "left" ? 0 : (doorPos === "right" ? bays - 1 : Math.floor(bays / 2));
          var ftP = 0.18, dP = 0.26;
          addWindowFrame(tr, pw, h, dP);
          var bayW = (pw - ftP * 2) / bays;
          var midY = 0; // split halfway
          pushBox(faces, tr, ftP, midY - 0.08, -dP / 2, pw - ftP * 2, 0.16, dP, frameRgb, 1);
          for (var bi = 0; bi < bays; bi++) {
            var bx = ftP + bi * bayW;
            if (bi > 0) pushBox(faces, tr, bx - 0.07, -h / 2 + ftP, -dP / 2, 0.14, h - ftP * 2, dP, darkRgb, 1);
            if (bi === dIdx) {
              // Slight outward swing door leaf for dramatic 3D realism!
              var dTr = makeTransform(p.ox + bx + 0.04, 0, p.oz + 0.06, p.angle - 0.28);
              pushBox(faces, dTr, 0, -h / 2 + ftP, -0.09, bayW - 0.08, h - ftP * 2, 0.18, frameRgb, 1);
              pushBox(faces, dTr, 0.14, midY + 0.08, -0.02, bayW - 0.36, h / 2 - ftP - 0.22, 0.04, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
              pushBox(faces, dTr, 0.14, -h / 2 + ftP + 0.14, -0.03, bayW - 0.36, h / 2 - ftP - 0.22, 0.06, boardRgb, 1);
              pushBox(faces, dTr, bayW - 0.28, -0.15, 0.08, 0.06, 0.55, 0.14, darkRgb, 1);
            } else {
              pushBox(faces, tr, bx + 0.06, midY + 0.08, -0.02, bayW - 0.12, h / 2 - ftP - 0.08, 0.04, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
              pushBox(faces, tr, bx + 0.06, -h / 2 + ftP, -0.04, bayW - 0.12, h / 2 - ftP - 0.08, 0.08, boardRgb, 1);
            }
          }
        } else if (cat === "grill") {
          var gft = 0.14, gd = 0.16;
          // 25x5 flat outer frame
          pushBox(faces, tr, 0, -h / 2, -gd / 2, pw, gft, gd, darkRgb, 1);
          pushBox(faces, tr, 0, h / 2 - gft, -gd / 2, pw, gft, gd, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -gd / 2, gft, h, gd, darkRgb, 1);
          pushBox(faces, tr, pw - gft, -h / 2, -gd / 2, gft, h, gd, darkRgb, 1);
          // 12mm square bar grid
          var rows = Math.max(2, Math.min(7, Math.round(h / 1.1)));
          for (var rr = 1; rr < rows; rr++) {
            var ry = -h / 2 + (h / rows) * rr;
            pushBox(faces, tr, gft, ry - 0.045, -0.045, pw - gft * 2, 0.09, 0.09, frameRgb, 1);
          }
          var cols = Math.max(2, Math.min(18, Math.round(pw * 1.6)));
          for (var cc = 1; cc < cols; cc++) {
            var cx = (pw / cols) * cc;
            pushBox(faces, tr, cx - 0.04, -h / 2 + gft, -0.04, 0.08, h - gft * 2, 0.08, frameRgb, 1);
          }
          // Plant vase ledge projection
          if (cfg.hasPlantVase) {
            pushBox(faces, tr, 0, -h / 2 - 0.1, -gd / 2, pw, 0.1, 0.9, darkRgb, 0.92);
          }
        } else if (cat === "railing_glass") {
          var rh = h;
          pushBox(faces, tr, -0.1, rh / 2 - 0.14, -0.12, pw + 0.2, 0.16, 0.24, frameRgb, 1);
          var gSegs = Math.max(2, Math.min(5, Math.round(pw / 3.2)));
          var gw = pw / gSegs;
          for (var gi = 0; gi < gSegs; gi++) {
            var gx = gi * gw;
            pushBox(faces, tr, gx + 0.08, -rh / 2 + 0.1, -0.03, gw - 0.16, rh - 0.24, 0.06, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
            pushBox(faces, tr, gx + gw * 0.2, -rh / 2, -0.08, 0.12, 0.42, 0.16, darkRgb, 1);
            pushBox(faces, tr, gx + gw * 0.8 - 0.12, -rh / 2, -0.08, 0.12, 0.42, 0.16, darkRgb, 1);
          }
        } else if (cat === "railing_steel") {
          pushBox(faces, tr, -0.08, h / 2 - 0.14, -0.1, pw + 0.16, 0.16, 0.20, darkRgb, 1);
          pushBox(faces, tr, 0, h * 0.22, -0.06, pw, 0.08, 0.12, frameRgb, 1);
          pushBox(faces, tr, 0, -h * 0.28, -0.06, pw, 0.08, 0.12, frameRgb, 1);
          var bp = Math.max(3, Math.min(16, Math.round(pw * 1.4)));
          for (var bi2 = 0; bi2 <= bp; bi2++) {
            var px2 = (pw / bp) * bi2;
            var heavy = bi2 === 0 || bi2 === bp || bi2 % 4 === 0;
            var sz2 = heavy ? 0.14 : 0.07;
            pushBox(faces, tr, px2 - sz2 / 2, -h / 2, -sz2 / 2, sz2, h - 0.1, sz2, heavy ? darkRgb : frameRgb, 1);
          }
        } else if (cat === "fencing") {
          var ff = 0.14;
          pushBox(faces, tr, 0, -h / 2, -0.1, pw, ff, 0.2, darkRgb, 1);
          pushBox(faces, tr, 0, h / 2 - ff, -0.1, pw, ff, 0.2, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -0.1, ff, h, 0.2, darkRgb, 1);
          pushBox(faces, tr, pw - ff, -h / 2, -0.1, ff, h, 0.2, darkRgb, 1);
          var fp = Math.max(2, Math.min(6, Math.round(pw / 6) + 1));
          for (var fk = 1; fk < fp; fk++) {
            pushBox(faces, tr, (pw / fp) * fk - 0.08, -h / 2, -0.12, 0.16, h, 0.24, darkRgb, 1);
          }
          // Translucent GI mesh plane
          pushBox(faces, tr, ff, -h / 2 + ff, -0.02, pw - ff * 2, h - ff * 2, 0.04, meshRgb, 0.42, "rgba(51,65,85,0.65)");
        } else if (cat === "louver") {
          var lft = addWindowFrame(tr, pw, h, 0.28);
          var nB = Math.max(4, Math.min(8, Math.round(h * 2.5)));
          for (var lb = 0; lb < nB; lb++) {
            var ly = -h / 2 + lft + ((h - lft * 2) / nB) * (lb + 0.5);
            pushBox(faces, tr, lft, ly - 0.04, -0.1, pw - lft * 2, 0.08, 0.2, darkRgb, 1);
          }
        } else {
          addWindowFrame(tr, pw, h, 0.26);
          pushBox(faces, tr, 0.16, -h / 2 + 0.16, -0.04, pw - 0.32, h - 0.32, 0.08, glass.rgb, 0.45);
        }
      }

      return { faces: faces, dims: dims, calc: calc, fin: fin, item: item };
    }

    function project(pt, w, h, scale) {
      var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      var x = pt[0], y = pt[1], z = pt[2];
      // Yaw around Y
      var x1 = x * cy + z * sy;
      var z1 = -x * sy + z * cy;
      // Pitch around X
      var y2 = y * cp - z1 * sp;
      var z2 = y * sp + z1 * cp;
      var fov = 26;
      var persp = fov / (fov - z2 + 12);
      return [w / 2 + x1 * scale * persp, h / 2 - y2 * scale * persp + 6, z2];
    }

    function render(targetCtx, w, h, captionMeta) {
      var item = getItemFn();
      if (!item) return;
      var scene = buildScene(item);

      // Compute bounding radius for auto-framing
      var maxR = 1.5;
      for (var i = 0; i < scene.faces.length; i++) {
        var pts = scene.faces[i].pts;
        for (var j = 0; j < pts.length; j++) {
          var r = Math.sqrt(pts[j][0] * pts[j][0] + pts[j][1] * pts[j][1] + pts[j][2] * pts[j][2]);
          if (r > maxR) maxR = r;
        }
      }
      var baseScale = (Math.min(w, h) * 0.62) / maxR * cam.zoom;

      // Clean studio gradient background
      var grad = targetCtx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#F8FAFC");
      grad.addColorStop(1, "#E7EEF5");
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(0, 0, w, h);

      // Subtle floor perspective grid beneath model
      var floorY = -scene.dims.hFt / 2 - 0.16;
      var gExt = Math.max(4, Math.ceil(maxR * 0.9));
      targetCtx.strokeStyle = "rgba(100,116,139,0.16)";
      targetCtx.lineWidth = 1;
      for (var g = -gExt; g <= gExt; g += Math.max(1, Math.round(gExt / 3))) {
        var a = project([g, floorY, -gExt], w, h, baseScale);
        var b = project([g, floorY, gExt], w, h, baseScale);
        targetCtx.beginPath();
        targetCtx.moveTo(a[0], a[1]);
        targetCtx.lineTo(b[0], b[1]);
        targetCtx.stroke();

        var c = project([-gExt, floorY, g], w, h, baseScale);
        var d = project([gExt, floorY, g], w, h, baseScale);
        targetCtx.beginPath();
        targetCtx.moveTo(c[0], c[1]);
        targetCtx.lineTo(d[0], d[1]);
        targetCtx.stroke();
      }

      // Project & depth sort faces (painter's algorithm)
      var projected = scene.faces.map(function (f) {
        var pp = f.pts.map(function (pt) { return project(pt, w, h, baseScale); });
        var avgZ = (pp[0][2] + pp[1][2] + pp[2][2] + pp[3][2]) / 4;
        return { pp: pp, z: avgZ, n: f.n, rgb: f.rgb, alpha: f.alpha, stroke: f.stroke };
      });
      projected.sort(function (a, b) { return a.z - b.z; });

      for (var fi = 0; fi < projected.length; fi++) {
        var pf = projected[fi];
        var sh = shade(pf.rgb, pf.n[0], pf.n[1], pf.n[2], pf.alpha, pf.stroke);
        targetCtx.beginPath();
        targetCtx.moveTo(pf.pp[0][0], pf.pp[0][1]);
        targetCtx.lineTo(pf.pp[1][0], pf.pp[1][1]);
        targetCtx.lineTo(pf.pp[2][0], pf.pp[2][1]);
        targetCtx.lineTo(pf.pp[3][0], pf.pp[3][1]);
        targetCtx.closePath();
        targetCtx.fillStyle = sh.fill;
        targetCtx.fill();
        targetCtx.strokeStyle = sh.stroke;
        targetCtx.lineWidth = 0.8;
        targetCtx.stroke();
      }

      // Overlay badge
      var unit = item.inputUnit || "ft";
      var totalW = scene.dims.segs.reduce(function (a, b) { return a + b; }, 0);
      var dimLabel = global.GajananCalc.formatDim(totalW, unit) + " × " + global.GajananCalc.formatDim(scene.dims.hFt, unit);
      targetCtx.fillStyle = "rgba(15,23,42,0.78)";
      targetCtx.fillRect(10, 10, Math.min(w - 20, Math.max(150, dimLabel.length * 8 + 46)), 24);
      targetCtx.fillStyle = "#FFFFFF";
      targetCtx.font = "bold 11.5px sans-serif";
      targetCtx.textBaseline = "middle";
      targetCtx.fillText("3D • " + dimLabel, 18, 22);

      if (captionMeta) {
        targetCtx.fillStyle = "rgba(255,255,255,0.92)";
        targetCtx.fillRect(0, h - 28, w, 28);
        targetCtx.fillStyle = "#1E3A5F";
        targetCtx.font = "bold 11px sans-serif";
        targetCtx.fillText(captionMeta.left || "", 12, h - 14);
        targetCtx.textAlign = "right";
        targetCtx.fillStyle = "#475569";
        targetCtx.font = "11px sans-serif";
        targetCtx.fillText(captionMeta.right || "", w - 12, h - 14);
        targetCtx.textAlign = "left";
      } else {
        targetCtx.fillStyle = "rgba(30,58,95,0.65)";
        targetCtx.font = "10px sans-serif";
        targetCtx.textAlign = "right";
        targetCtx.fillText("Drag to rotate • Finish: " + scene.fin.label, w - 10, h - 10);
        targetCtx.textAlign = "left";
      }
    }

    function drawLive() {
      var rect = canvas.getBoundingClientRect();
      var cssW = Math.max(240, Math.round(rect.width || 320));
      var cssH = Math.max(200, Math.round(rect.height || 240));
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(ctx, cssW, cssH, null);
      ctx.restore();
    }

    // Pointer / Touch orbit controls
    function onDown(clientX, clientY) {
      dragging = true;
      lastX = clientX;
      lastY = clientY;
    }
    function onMove(clientX, clientY) {
      if (!dragging) return;
      var dx = clientX - lastX;
      var dy = clientY - lastY;
      lastX = clientX;
      lastY = clientY;
      cam.yaw += dx * 0.012;
      cam.pitch = Math.max(-0.9, Math.min(1.05, cam.pitch + dy * 0.010));
      drawLive();
    }
    function onUp() { dragging = false; }

    canvas.addEventListener("mousedown", function (e) { onDown(e.clientX, e.clientY); });
    window.addEventListener("mousemove", function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener("mouseup", onUp);

    canvas.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) {
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
    canvas.addEventListener("touchmove", function (e) {
      if (dragging && e.touches && e.touches.length === 1) {
        e.preventDefault();
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    window.addEventListener("touchend", onUp);
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var f = e.deltaY < 0 ? 1.1 : 0.9;
      cam.zoom = Math.max(0.6, Math.min(2.2, cam.zoom * f));
      drawLive();
    }, { passive: false });

    return {
      redraw: drawLive,
      setView: function (preset) {
        if (preset === "front") { cam.yaw = 0; cam.pitch = 0.02; cam.zoom = 1.05; }
        else if (preset === "side") { cam.yaw = -1.35; cam.pitch = 0.14; cam.zoom = 1.0; }
        else if (preset === "top") { cam.yaw = -0.35; cam.pitch = 0.85; cam.zoom = 1.0; }
        else { cam.yaw = -0.52; cam.pitch = 0.24; cam.zoom = 1.0; }
        drawLive();
      },
      zoomBy: function (factor) {
        cam.zoom = Math.max(0.6, Math.min(2.2, cam.zoom * factor));
        drawLive();
      },
      captureSnapshot: function () {
        var item = getItemFn();
        var calc = global.GajananCalc.calculateLineItem(item, { defaultUnit: item.inputUnit || "ft" });
        var off = document.createElement("canvas");
        off.width = 720;
        off.height = 500;
        var octx = off.getContext("2d");
        var rightLabel = calc.pricingUnit === "rft"
          ? (calc.computedRft.toFixed(2) + " Rft")
          : (calc.pricingUnit === "nos" ? (calc.qty + " Nos.") : (calc.computedAreaSqft.toFixed(2) + " Sq.Ft."));
        render(octx, 720, 500, {
          left: (item.code || "ITEM") + " — " + (item.title || ""),
          right: rightLabel
        });
        return off.toDataURL("image/jpeg", 0.88);
      }
    };
  }

  global.GajananDraw = {
    FRAME_FINISHES: FRAME_FINISHES,
    GLASS_TINTS: GLASS_TINTS,
    render2DSvg: render2DSvg,
    create3DViewer: create3DViewer
  };
})(window);
