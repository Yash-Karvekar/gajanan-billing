(function (global) {
  "use strict";

  var FRAME_FINISHES = [
    { id: "silver",    label: "Silver",       hex: "#A8B0B8", dark: "#64707D", light: "#DCE2E8" },
    { id: "champagne", label: "Champagne",    hex: "#C8B088", dark: "#8C724A", light: "#EAE0CC" },
    { id: "grey",      label: "Sparkle Grey", hex: "#525E6B", dark: "#323B45", light: "#8792A0" },
    { id: "black",     label: "Matte Black",  hex: "#262C34", dark: "#111519", light: "#4C5562" },
    { id: "white",     label: "White uPVC",   hex: "#E8EDF2", dark: "#A7B2BD", light: "#FFFFFF" },
    { id: "wood",      label: "Wood / Teak",  hex: "#8E6240", dark: "#5D3E25", light: "#B88C66" },
    { id: "iron",      label: "MS Dark Iron", hex: "#38414C", dark: "#1D232A", light: "#5C6875" }
  ];

  var GLASS_TINTS = {
    clear:   { label: "Clear",   swatch: "#7DD3FC", fill: "rgba(125,211,252,0.40)", stroke: "#0284C7", rgb: [125, 211, 252], alpha: 0.36 },
    frosted: { label: "Frosted", swatch: "#CBD5E1", fill: "rgba(226,232,240,0.78)", stroke: "#64748B", rgb: [226, 232, 240], alpha: 0.72 },
    tinted:  { label: "Tinted",  swatch: "#475569", fill: "rgba(51,65,85,0.52)",    stroke: "#1E293B", rgb: [51, 65, 85],    alpha: 0.48 },
    green:   { label: "Green",   swatch: "#6EE7B7", fill: "rgba(110,231,183,0.40)", stroke: "#059669", rgb: [110, 231, 183], alpha: 0.36 }
  };

  function getFinish(hex) {
    var h = String(hex || "#A8B0B8").toLowerCase();
    for (var i = 0; i < FRAME_FINISHES.length; i++) {
      if (FRAME_FINISHES[i].hex.toLowerCase() === h) return FRAME_FINISHES[i];
    }
    return { id: "custom", label: "Custom", hex: hex || "#A8B0B8", dark: "#475569", light: "#CBD5E1" };
  }

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function defaultDimsForCategory(category) {
    switch (category) {
      case "sliding_2t": return { wFt: 5, hFt: 4 };
      case "sliding_3t": return { wFt: 6, hFt: 5 };
      case "sliding_4t": return { wFt: 9, hFt: 6 };
      case "fixed_window": return { wFt: 3, hFt: 5 };
      case "casement_window": return { wFt: 4, hFt: 4.5 };
      case "door_single": return { wFt: 3, hFt: 7 };
      case "door_double": return { wFt: 6, hFt: 7 };
      case "partition_door": return { wFt: 11, hFt: 8 };
      case "grill": return { wFt: 11, hFt: 6.5 };
      case "railing_glass": return { wFt: 10, hFt: 3.5 };
      case "railing_steel": return { wFt: 10, hFt: 3.5 };
      case "fencing": return { wFt: 13, hFt: 4 };
      case "louver": return { wFt: 2, hFt: 2 };
      default: return { wFt: 4, hFt: 4 };
    }
  }

  function resolveDims(item, calc) {
    var d = defaultDimsForCategory(item.category);
    var wFt = (calc && calc.widthFt > 0) ? calc.widthFt : d.wFt;
    var hFt = (calc && calc.heightFt > 0) ? calc.heightFt : d.hFt;
    var segs = (calc && calc.segmentDetails && calc.segmentDetails.length > 0)
      ? calc.segmentDetails.map(function (s) { return s.feet; })
      : [wFt];
    if (segs.length === 1) segs = [wFt];
    return { wFt: wFt, hFt: hFt, segs: segs };
  }

  // Crisp small icons for Product Picker cards (40x32 SVG)
  function renderCategoryIcon(catId) {
    var st = 'stroke="#183B66" stroke-width="1.6" fill="none" stroke-linejoin="round"';
    var gl = 'fill="#BAE6FD" stroke="#0284C7" stroke-width="0.8"';
    var wd = 'fill="#E8DCC5" stroke="#8C724A" stroke-width="0.9"';
    var inner = "";
    switch (catId) {
      case "sliding_2t":
        inner = '<rect x="4" y="4" width="32" height="24" rx="1" ' + st + '/><rect x="7" y="7" width="12.5" height="18" ' + gl + '/><rect x="20.5" y="7" width="12.5" height="18" ' + gl + '/><path d="M10 16h5m9 0h5" stroke="#0F172A" stroke-width="1.2"/>';
        break;
      case "sliding_3t":
        inner = '<rect x="3" y="4" width="34" height="24" rx="1" ' + st + '/><rect x="6" y="7" width="9" height="18" ' + gl + '/><rect x="15.5" y="7" width="9" height="18" ' + gl + '/><rect x="25" y="7" width="9" height="18" fill="#E2E8F0" stroke="#475569" stroke-width="0.8"/><path d="M26 9l7 14m-7 0l7-14" stroke="#64748B" stroke-width="0.6"/>';
        break;
      case "sliding_4t":
        inner = '<rect x="2" y="5" width="36" height="22" rx="1" ' + st + '/><rect x="5" y="8" width="7" height="16" ' + gl + '/><rect x="12.5" y="8" width="7" height="16" fill="#E2E8F0" stroke="#475569" stroke-width="0.7"/><rect x="20.5" y="8" width="7" height="16" fill="#E2E8F0" stroke="#475569" stroke-width="0.7"/><rect x="28" y="8" width="7" height="16" ' + gl + '/>';
        break;
      case "fixed_window":
        inner = '<rect x="6" y="3" width="28" height="26" rx="1" ' + st + '/><rect x="10" y="7" width="20" height="18" ' + gl + '/><line x1="17" y1="16" x2="23" y2="16" stroke="#0284C7" stroke-width="0.9"/><line x1="20" y1="13" x2="20" y2="19" stroke="#0284C7" stroke-width="0.9"/>';
        break;
      case "casement_window":
        inner = '<rect x="5" y="4" width="30" height="24" rx="1" ' + st + '/><rect x="8" y="7" width="11.5" height="18" ' + gl + '/><rect x="20.5" y="7" width="11.5" height="18" ' + gl + '/><polyline points="19.5,7 8,16 19.5,25" fill="none" stroke="#183B66" stroke-width="0.9" stroke-dasharray="2,2"/><polyline points="20.5,7 32,16 20.5,25" fill="none" stroke="#183B66" stroke-width="0.9" stroke-dasharray="2,2"/>';
        break;
      case "door_single":
        inner = '<rect x="11" y="2" width="18" height="28" rx="1" ' + st + '/><rect x="14" y="5" width="12" height="10" ' + gl + '/><rect x="14" y="16.5" width="12" height="10.5" ' + wd + '/><circle cx="24" cy="17.5" r="1.4" fill="#0F172A"/>';
        break;
      case "door_double":
        inner = '<rect x="5" y="2" width="30" height="28" rx="1" ' + st + '/><rect x="8" y="5" width="11" height="10" ' + gl + '/><rect x="8" y="16.5" width="11" height="10.5" ' + wd + '/><rect x="21" y="5" width="11" height="10" ' + gl + '/><rect x="21" y="16.5" width="11" height="10.5" ' + wd + '/><line x1="20" y1="2" x2="20" y2="30" stroke="#183B66" stroke-width="1.3"/>';
        break;
      case "partition_door":
        inner = '<rect x="2" y="4" width="36" height="24" rx="1" ' + st + '/><rect x="4" y="6" width="10" height="9" ' + gl + '/><rect x="4" y="16" width="10" height="10" ' + wd + '/><rect x="15" y="6" width="10" height="20" fill="#fff" stroke="#183B66" stroke-width="1.2"/><rect x="16.5" y="7.5" width="7" height="8" ' + gl + '/><rect x="16.5" y="16.5" width="7" height="8" ' + wd + '/><rect x="26" y="6" width="10" height="9" ' + gl + '/><rect x="26" y="16" width="10" height="10" ' + wd + '/>';
        break;
      case "grill":
        inner = '<rect x="4" y="4" width="32" height="24" fill="#fff" stroke="#334155" stroke-width="2"/><path d="M10 4v24M16 4v24M22 4v24M28 4v24M4 10h32M4 16h32M4 22h32" stroke="#475569" stroke-width="1.1"/>';
        break;
      case "railing_glass":
        inner = '<line x1="2" y1="26" x2="38" y2="26" stroke="#334155" stroke-width="2"/><rect x="4" y="8" width="32" height="3" fill="#64748B"/><rect x="6" y="12" width="12" height="12" ' + gl + '/><rect x="22" y="12" width="12" height="12" ' + gl + '/><rect x="9" y="22" width="2" height="4" fill="#334155"/><rect x="29" y="22" width="2" height="4" fill="#334155"/>';
        break;
      case "railing_steel":
        inner = '<line x1="2" y1="26" x2="38" y2="26" stroke="#334155" stroke-width="2"/><rect x="3" y="7" width="34" height="3" fill="#334155"/><path d="M6 10v16M11 10v16M16 10v16M21 10v16M26 10v16M31 10v16M35 10v16" stroke="#475569" stroke-width="1.3"/>';
        break;
      case "fencing":
        inner = '<rect x="4" y="5" width="32" height="22" fill="#F1F5F9" stroke="#334155" stroke-width="1.8"/><path d="M4 12l7-7M4 22l17-17M9 27L31 5M19 27L36 10M29 27l7-7M11 27L4 20M21 27L4 10M31 27L9 5M36 22L19 5M36 12L29 5" stroke="#475569" stroke-width="0.9"/>';
        break;
      case "louver":
        inner = '<rect x="8" y="4" width="24" height="24" rx="1" ' + st + '/><path d="M11 9h18M11 14h18M11 19h18M11 24h18" stroke="#334155" stroke-width="1.6"/>';
        break;
      default:
        inner = '<rect x="6" y="5" width="28" height="22" rx="2" fill="#EBF1F7" stroke="#183B66" stroke-width="1.6" stroke-dasharray="3,2"/><path d="M20 11v10M15 16h10" stroke="#183B66" stroke-width="1.8" stroke-linecap="round"/>';
        break;
    }
    return '<svg viewBox="0 0 40 32" width="40" height="32" aria-hidden="true">' + inner + '</svg>';
  }

  // =========================================================================
  // 1. 2D ARCHITECTURAL CAD SVG GENERATOR
  // =========================================================================
  function render2DSvg(item, opts) {
    var o = opts || {};
    var it = item || {};
    var calc = o.calc || global.GajananCalc.calculateLineItem(it, { defaultUnit: o.unit || it.inputUnit || "ft" });
    var unit = o.unit || it.inputUnit || "ft";
    var compact = Boolean(o.compact);
    var cfg = (it.drawing && it.drawing.config) ? it.drawing.config : {};
    var isSteel = (it.category === "grill" || it.category === "fencing" || it.category === "railing_steel");
    var fin = getFinish(cfg.frameColor || (isSteel ? "#38414C" : "#A8B0B8"));
    var glass = GLASS_TINTS[cfg.glassTint || "clear"] || GLASS_TINTS.clear;
    var hasMesh = cfg.hasMesh !== undefined ? Boolean(cfg.hasMesh) : (it.category === "sliding_3t" || it.category === "sliding_4t");
    var doorStyle = cfg.doorStyle || "half"; // "half" | "full_glass" | "full_panel"

    var dims = resolveDims(it, calc);
    var wFt = dims.wFt;
    var hFt = dims.hFt;
    var totalSegW = dims.segs.reduce(function (a, b) { return a + b; }, 0) || wFt;

    var uid = "d2_" + Math.random().toString(36).slice(2, 7);
    var W = 380, H = 268;
    var safeX = compact ? 16 : 52, safeY = compact ? 14 : 44, safeW = compact ? 348 : 258, safeH = compact ? 240 : 172;
    var rawRatio = totalSegW / Math.max(0.2, hFt);
    var ratio = Math.max(0.32, Math.min(3.3, rawRatio));
    var boxW, boxH;
    if (safeW / safeH > ratio) { boxH = safeH; boxW = boxH * ratio; }
    else { boxW = safeW; boxH = boxW / ratio; }
    var x0 = safeX + (safeW - boxW) / 2;
    var y0 = safeY + (safeH - boxH) / 2;
    var x1 = x0 + boxW, y1 = y0 + boxH;

    var svg = [];
    svg.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;background:#FFFFFF">');
    svg.push('<defs>');
    svg.push('<marker id="' + uid + '_a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#183B66"/></marker>');
    svg.push('<marker id="' + uid + '_b" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M6,0 L0,3 L6,6 Z" fill="#183B66"/></marker>');
    svg.push('<pattern id="' + uid + '_mesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0L5 5M5 0L0 5" stroke="#475569" stroke-width="0.45" opacity="0.7"/></pattern>');
    svg.push('<pattern id="' + uid + '_chain" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M6 0L12 6L6 12L0 6Z" fill="none" stroke="#475569" stroke-width="0.9"/></pattern>');
    svg.push('<pattern id="' + uid + '_board" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#EFE4CE"/><line x1="0" y1="0" x2="0" y2="8" stroke="#A68B64" stroke-width="1.3"/></pattern>');
    svg.push('</defs>');
    if (!compact) svg.push('<rect x="3" y="3" width="' + (W - 6) + '" height="' + (H - 6) + '" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>');

    function drawGlass(x, y, w, h, label) {
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + glass.fill + '" stroke="' + glass.stroke + '" stroke-width="0.85"/>');
      svg.push('<line x1="' + (x + w * 0.22).toFixed(1) + '" y1="' + (y + h * 0.14).toFixed(1) + '" x2="' + (x + w * 0.50).toFixed(1) + '" y2="' + (y + h * 0.38).toFixed(1) + '" stroke="#FFFFFF" stroke-width="2" opacity="0.68"/>');
      if (label && w > 24 && h > 24) {
        svg.push('<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + h / 2 + 3.5).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#183B66" opacity="0.82">' + esc(label) + '</text>');
      }
    }
    function drawBoard(x, y, w, h) {
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="url(#' + uid + '_board)" stroke="' + fin.dark + '" stroke-width="0.9"/>');
    }
    function drawMesh(x, y, w, h) {
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#E2E8F0" opacity="0.4"/>');
      svg.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="url(#' + uid + '_mesh)" stroke="#64748B" stroke-width="0.8"/>');
      if (w > 26 && h > 24) svg.push('<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 14).toFixed(1) + '" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">MESH</text>');
    }
    function drawHandle(x, y, h) {
      svg.push('<rect x="' + (x - 1.6).toFixed(1) + '" y="' + (y - h / 2).toFixed(1) + '" width="3.2" height="' + h.toFixed(1) + '" rx="1.3" fill="#0F172A"/>');
    }
    function drawSlideArrow(cx, cy, dir) {
      var len = 13;
      if (dir === "both") svg.push('<line x1="' + (cx - len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      else if (dir === "right") svg.push('<line x1="' + (cx - len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-end="url(#' + uid + '_a)"/>');
      else svg.push('<line x1="' + (cx + len).toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx - len).toFixed(1) + '" y2="' + cy.toFixed(1) + '" stroke="#0F172A" stroke-width="1.2" marker-end="url(#' + uid + '_a)"/>');
    }
    function drawDimH(lx, rx, y, text) {
      svg.push('<line x1="' + lx.toFixed(1) + '" y1="' + (y + 5).toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (y - 5).toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + rx.toFixed(1) + '" y1="' + (y + 5).toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + (y - 5).toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + (lx + 2).toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (rx - 2).toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#183B66" stroke-width="1.1" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      var tw = Math.max(28, text.length * 6.1 + 8), mid = (lx + rx) / 2;
      svg.push('<rect x="' + (mid - tw / 2).toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="15" rx="2" fill="#F8FAFC"/>');
      svg.push('<text x="' + mid.toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">' + esc(text) + '</text>');
    }
    function drawDimV(ty, by, x, text) {
      svg.push('<line x1="' + (x - 5).toFixed(1) + '" y1="' + ty.toFixed(1) + '" x2="' + (x + 5).toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + (x - 5).toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (x + 5).toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.8"/>');
      svg.push('<line x1="' + x.toFixed(1) + '" y1="' + (ty + 2).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (by - 2).toFixed(1) + '" stroke="#183B66" stroke-width="1.1" marker-start="url(#' + uid + '_b)" marker-end="url(#' + uid + '_a)"/>');
      var mid = (ty + by) / 2;
      svg.push('<g transform="translate(' + (x + 13).toFixed(1) + ',' + mid.toFixed(1) + ') rotate(-90)">');
      svg.push('<rect x="-26" y="-8" width="52" height="15" rx="2" fill="#F8FAFC"/>');
      svg.push('<text x="0" y="3.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">' + esc(text) + '</text></g>');
    }
    function drawDoorLeafContent(lx, ly, lw, lh, hingeLeft) {
      svg.push('<rect x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" width="' + lw.toFixed(1) + '" height="' + lh.toFixed(1) + '" fill="' + fin.light + '" stroke="' + fin.dark + '" stroke-width="1.2"/>');
      var pad = 5;
      if (doorStyle === "full_glass") {
        drawGlass(lx + pad, ly + pad, lw - pad * 2, lh - pad * 2, "");
      } else if (doorStyle === "full_panel") {
        drawBoard(lx + pad, ly + pad, lw - pad * 2, lh - pad * 2);
        // Subtle recessed inner molding
        if (lw > 26 && lh > 40) {
          svg.push('<rect x="' + (lx + pad + 5).toFixed(1) + '" y="' + (ly + pad + 5).toFixed(1) + '" width="' + (lw - pad * 2 - 10).toFixed(1) + '" height="' + (lh * 0.42 - 10).toFixed(1) + '" fill="none" stroke="' + fin.dark + '" stroke-width="0.7" opacity="0.5"/>');
          svg.push('<rect x="' + (lx + pad + 5).toFixed(1) + '" y="' + (ly + lh * 0.50).toFixed(1) + '" width="' + (lw - pad * 2 - 10).toFixed(1) + '" height="' + (lh * 0.44 - 6).toFixed(1) + '" fill="none" stroke="' + fin.dark + '" stroke-width="0.7" opacity="0.5"/>');
        }
      } else {
        var splitH = lh * 0.52;
        drawGlass(lx + pad, ly + pad, lw - pad * 2, splitH - pad - 2, "");
        svg.push('<rect x="' + lx.toFixed(1) + '" y="' + (ly + splitH - 2).toFixed(1) + '" width="' + lw.toFixed(1) + '" height="4" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="0.7"/>');
        drawBoard(lx + pad, ly + splitH + 2, lw - pad * 2, lh - splitH - pad - 2);
      }
      // Dashed swing lines
      if (hingeLeft) {
        svg.push('<polyline points="' + (lx + lw - 4).toFixed(1) + ',' + (ly + 6).toFixed(1) + ' ' + (lx + 4).toFixed(1) + ',' + (ly + lh / 2).toFixed(1) + ' ' + (lx + lw - 4).toFixed(1) + ',' + (ly + lh - 6).toFixed(1) + '" fill="none" stroke="#183B66" stroke-width="0.9" stroke-dasharray="4,3"/>');
        drawHandle(lx + lw - 7, ly + lh * 0.54, Math.min(18, lh * 0.16));
      } else {
        svg.push('<polyline points="' + (lx + 4).toFixed(1) + ',' + (ly + 6).toFixed(1) + ' ' + (lx + lw - 4).toFixed(1) + ',' + (ly + lh / 2).toFixed(1) + ' ' + (lx + 4).toFixed(1) + ',' + (ly + lh - 6).toFixed(1) + '" fill="none" stroke="#183B66" stroke-width="0.9" stroke-dasharray="4,3"/>');
        drawHandle(lx + 7, ly + lh * 0.54, Math.min(18, lh * 0.16));
      }
    }

    var cat = it.category || "sliding_3t";
    var fT = 7;

    if (cat === "sliding_2t" || cat === "sliding_3t" || cat === "sliding_4t") {
      var panels = cat === "sliding_2t" ? 2 : (cat === "sliding_3t" ? 3 : 4);
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.4"/>');
      var ix = x0 + fT, iy = y0 + fT, iw = boxW - fT * 2, ih = boxH - fT * 2;
      svg.push('<rect x="' + ix.toFixed(1) + '" y="' + iy.toFixed(1) + '" width="' + iw.toFixed(1) + '" height="' + ih.toFixed(1) + '" fill="#E2E8F0"/>');
      var pw = iw / panels;
      for (var p = 0; p < panels; p++) {
        var px = ix + p * pw;
        svg.push('<rect x="' + (px + 0.5).toFixed(1) + '" y="' + iy.toFixed(1) + '" width="' + (pw - 1).toFixed(1) + '" height="' + ih.toFixed(1) + '" fill="' + fin.light + '" stroke="' + fin.dark + '" stroke-width="1.1"/>');
        var isMesh = (cat === "sliding_3t" && hasMesh && p === panels - 1) || (cat === "sliding_4t" && hasMesh && (p === 1 || p === 2));
        if (isMesh) drawMesh(px + 4, iy + 4, pw - 8, ih - 8);
        else drawGlass(px + 4, iy + 4, pw - 8, ih - 8, compact || cat === "sliding_2t" ? "" : ("S" + (p + 1)));
        if (!compact) {
          drawSlideArrow(px + pw / 2, iy + ih * 0.72, p === 0 ? "right" : (p === panels - 1 ? "left" : "both"));
          drawHandle(p === panels - 1 ? px + pw - 3.5 : px + 4, iy + ih * 0.5, Math.min(18, ih * 0.2));
        }
      }
      if (!compact) {
        var ty = y1 + 10;
        svg.push('<rect x="' + x0.toFixed(1) + '" y="' + ty.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="6" fill="#CBD5E1" stroke="#64748B" stroke-width="0.6"/>');
        for (var tr = 1; tr < panels; tr++) svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + (ty + (6 / panels) * tr).toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + (ty + (6 / panels) * tr).toFixed(1) + '" stroke="#334155" stroke-width="0.6"/>');
      }
    } else if (cat === "fixed_window") {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      drawGlass(x0 + 8, y0 + 8, boxW - 16, boxH - 16, compact ? "" : "FIXED");
    } else if (cat === "casement_window") {
      var lvCount = cfg.panels === 1 ? 1 : 2;
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      var lw = (boxW - 14) / lvCount;
      for (var lv = 0; lv < lvCount; lv++) {
        var lx = x0 + 7 + lv * lw;
        svg.push('<rect x="' + lx.toFixed(1) + '" y="' + (y0 + 7).toFixed(1) + '" width="' + lw.toFixed(1) + '" height="' + (boxH - 14).toFixed(1) + '" fill="' + fin.light + '" stroke="' + fin.dark + '" stroke-width="1.1"/>');
        drawGlass(lx + 5, y0 + 12, lw - 10, boxH - 24, "");
        if (lv === 0) {
          svg.push('<polyline points="' + (lx + lw - 5).toFixed(1) + ',' + (y0 + 12).toFixed(1) + ' ' + (lx + 5).toFixed(1) + ',' + (y0 + boxH / 2).toFixed(1) + ' ' + (lx + lw - 5).toFixed(1) + ',' + (y1 - 12).toFixed(1) + '" fill="none" stroke="#183B66" stroke-width="1" stroke-dasharray="4,3"/>');
          drawHandle(lx + lw - 6, y0 + boxH / 2, 16);
        } else {
          svg.push('<polyline points="' + (lx + 5).toFixed(1) + ',' + (y0 + 12).toFixed(1) + ' ' + (lx + lw - 5).toFixed(1) + ',' + (y0 + boxH / 2).toFixed(1) + ' ' + (lx + 5).toFixed(1) + ',' + (y1 - 12).toFixed(1) + '" fill="none" stroke="#183B66" stroke-width="1" stroke-dasharray="4,3"/>');
          drawHandle(lx + 6, y0 + boxH / 2, 16);
        }
      }
    } else if (cat === "door_single") {
      // Ground threshold + outer door frame
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="2.5"/>');
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.6"/>');
      drawDoorLeafContent(x0 + 7, y0 + 7, boxW - 14, boxH - 9, true);
    } else if (cat === "door_double") {
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="2.5"/>');
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.6"/>');
      var halfW = (boxW - 16) / 2;
      drawDoorLeafContent(x0 + 7, y0 + 7, halfW, boxH - 9, true);
      drawDoorLeafContent(x0 + 9 + halfW, y0 + 7, halfW, boxH - 9, false);
    } else if (cat === "partition_door") {
      var bays = Math.max(2, Math.min(5, parseInt(cfg.panels, 10) || 3));
      var doorPos = cfg.doorBay || "center";
      var dIdx = doorPos === "left" ? 0 : (doorPos === "right" ? bays - 1 : Math.floor(bays / 2));
      var bayW = (boxW - 10) / bays;
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1.5"/>');
      var splitY = y0 + boxH * 0.50;
      for (var b = 0; b < bays; b++) {
        var bx = x0 + 5 + b * bayW;
        if (b === dIdx) {
          drawDoorLeafContent(bx + 2, y0 + 5, bayW - 4, boxH - 7, true);
          if (!compact) {
            drawDimH(bx + 2, bx + bayW - 2, y1 + 14, (cfg.doorWidthFt ? global.GajananCalc.formatDim(cfg.doorWidthFt, unit) + " " : "") + "DOOR");
          }
        } else {
          drawGlass(bx + 4, y0 + 6, bayW - 8, (splitY - y0) - 8, "");
          drawBoard(bx + 4, splitY + 2, bayW - 8, y1 - splitY - 8);
        }
        if (b < bays - 1) svg.push('<rect x="' + (bx + bayW - 2).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="4" height="' + boxH.toFixed(1) + '" fill="' + fin.dark + '"/>');
      }
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + (splitY - 2).toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="3.5" fill="' + fin.dark + '"/>');
    } else if (cat === "grill") {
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
        if (si > 0) svg.push('<line x1="' + curX.toFixed(1) + '" y1="' + (y0 - 4).toFixed(1) + '" x2="' + curX.toFixed(1) + '" y2="' + (y1 + 4).toFixed(1) + '" stroke="#DC2626" stroke-width="1.7" stroke-dasharray="4,2"/>');
        if (!compact && dims.segs.length > 1) drawDimH(curX, curX + swPx, y0 - 14, global.GajananCalc.formatDimCompact(dims.segs[si], unit));
        curX += swPx;
      }
      if (cfg.hasPlantVase) {
        svg.push('<rect x="' + (x0 - 4).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + (boxW + 8).toFixed(1) + '" height="10" fill="#CBD5E1" stroke="#475569" stroke-width="1"/>');
        if (!compact) svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y1 + 7.5).toFixed(1) + '" text-anchor="middle" font-size="6.8" font-weight="700" fill="#334155">PLANT VASE LEDGE</text>');
      }
    } else if (cat === "railing_glass") {
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="3"/>');
      var gBays = Math.max(2, Math.min(6, Math.round(wFt / 3.5)));
      var gbW = boxW / gBays;
      for (var gb = 0; gb < gBays; gb++) {
        var gx = x0 + gb * gbW;
        drawGlass(gx + 3, y0 + 8, gbW - 6, boxH - 16, "");
        svg.push('<rect x="' + (gx + gbW * 0.2).toFixed(1) + '" y="' + (y1 - 12).toFixed(1) + '" width="5" height="12" fill="' + fin.dark + '"/>');
        svg.push('<rect x="' + (gx + gbW * 0.8 - 5).toFixed(1) + '" y="' + (y1 - 12).toFixed(1) + '" width="5" height="12" fill="' + fin.dark + '"/>');
      }
      svg.push('<rect x="' + (x0 - 3).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + (boxW + 6).toFixed(1) + '" height="7" rx="2" fill="' + fin.hex + '" stroke="' + fin.dark + '" stroke-width="1"/>');
    } else if (cat === "railing_steel") {
      svg.push('<line x1="' + (x0 - 12).toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + (x1 + 12).toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#334155" stroke-width="3"/>');
      var posts = Math.max(3, Math.min(18, Math.round(wFt * 1.4)));
      for (var pi = 0; pi <= posts; pi++) {
        var pxx = x0 + (boxW / posts) * pi;
        var isEnd = (pi === 0 || pi === posts || pi % 4 === 0);
        svg.push('<line x1="' + pxx.toFixed(1) + '" y1="' + (y0 + 6).toFixed(1) + '" x2="' + pxx.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="' + (isEnd ? fin.dark : fin.hex) + '" stroke-width="' + (isEnd ? "4" : "1.8") + '"/>');
      }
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
      if (hasMesh) svg.push('<rect x="' + (x0 + 8).toFixed(1) + '" y="' + innerLy.toFixed(1) + '" width="' + (boxW - 16).toFixed(1) + '" height="' + innerLh.toFixed(1) + '" fill="url(#' + uid + '_mesh)"/>');
      var bladeCount = Math.max(4, Math.min(10, Math.round(innerLh / 14)));
      var exhaust = Boolean(cfg.exhaustFan);
      var bladesEnd = exhaust ? (innerLy + innerLh * 0.52) : (innerLy + innerLh);
      for (var bl = 0; bl < bladeCount; bl++) {
        var by = innerLy + ((bladesEnd - innerLy) / bladeCount) * (bl + 0.5);
        if (by < bladesEnd - 2) svg.push('<line x1="' + (x0 + 10).toFixed(1) + '" y1="' + (by + 2).toFixed(1) + '" x2="' + (x1 - 10).toFixed(1) + '" y2="' + (by - 2).toFixed(1) + '" stroke="' + fin.dark + '" stroke-width="2.2"/>');
      }
      if (exhaust) {
        var r = Math.min(boxW * 0.24, innerLh * 0.2), ecx = x0 + boxW / 2, ecy = innerLy + innerLh * 0.76;
        svg.push('<circle cx="' + ecx.toFixed(1) + '" cy="' + ecy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#FFFFFF" stroke="' + fin.dark + '" stroke-width="1.5"/>');
        if (!compact) svg.push('<text x="' + ecx.toFixed(1) + '" y="' + (ecy + 3).toFixed(1) + '" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">FAN</text>');
      }
    } else {
      svg.push('<rect x="' + x0.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + boxW.toFixed(1) + '" height="' + boxH.toFixed(1) + '" fill="#EBF1F7" stroke="' + fin.dark + '" stroke-width="2"/>');
      svg.push('<line x1="' + x0.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="4,3"/>');
      svg.push('<line x1="' + x1.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + x0.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="4,3"/>');
      svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y0 + boxH / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#183B66">' + esc((it.title || "CUSTOM").slice(0, 18)) + '</text>');
    }

    if (!compact) {
      if (!(cat === "grill" && dims.segs.length > 1)) drawDimH(x0, x1, y0 - 16, global.GajananCalc.formatDim(totalSegW, unit));
      else svg.push('<text x="' + (x0 + boxW / 2).toFixed(1) + '" y="' + (y0 - 29).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">Total ' + esc(global.GajananCalc.formatDim(totalSegW, unit)) + ' (Red dashed = 90° bend)</text>');
      drawDimV(y0, y1, x1 + 16, global.GajananCalc.formatDim(hFt, unit));

      var badgeStr = calc.pricingUnit === "rft" ? (calc.computedRft.toFixed(2) + " Rft")
        : (calc.pricingUnit === "nos" ? (calc.qty + " Nos.")
        : (calc.pricingUnit === "lumpsum" ? "Lump Sum" : (calc.computedAreaSqft.toFixed(2) + " sq.ft.")));
      var altDim = unit === "mm"
        ? (global.GajananCalc.formatFtIn(totalSegW) + " × " + global.GajananCalc.formatFtIn(hFt))
        : (global.GajananCalc.feetToMmInt(totalSegW) + " × " + global.GajananCalc.feetToMmInt(hFt) + " mm");

      svg.push('<rect x="14" y="' + (H - 34) + '" width="' + (W - 28) + '" height="24" rx="4" fill="#EEF3F9"/>');
      svg.push('<text x="24" y="' + (H - 18) + '" font-size="10.5" font-weight="700" fill="#183B66">' + esc((it.title || "Item").slice(0, 22) + " • " + badgeStr) + '</text>');
      svg.push('<text x="' + (W - 24) + '" y="' + (H - 18) + '" text-anchor="end" font-size="9.5" fill="#475569">' + esc(altDim) + '</text>');
    }
    svg.push("</svg>");
    return svg.join("");
  }

  // =========================================================================
  // 2. INTERACTIVE 3D CANVAS ENGINE (OFFLINE PURE JS — NO EXTERNAL LIBS)
  // =========================================================================
  function create3DViewer(canvas, getItemFn) {
    var ctx = canvas.getContext("2d");
    var cam = { yaw: -0.48, pitch: 0.22, zoom: 1.0 };
    var dragging = false, lastX = 0, lastY = 0;

    function normVec(v) {
      var len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1;
      return [v[0] / len, v[1] / len, v[2] / len];
    }
    var LIGHT = normVec([0.46, 0.72, 0.56]);

    function hexToRgb(hex) {
      var h = String(hex || "#A8B0B8").replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      var n = parseInt(h, 16);
      return isNaN(n) ? [168, 176, 184] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function shade(rgb, nx, ny, nz, alpha, stroke) {
      var dot = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
      var mult = 0.52 + 0.56 * dot;
      var r = Math.min(255, Math.round(rgb[0] * mult));
      var g = Math.min(255, Math.round(rgb[1] * mult));
      var b = Math.min(255, Math.round(rgb[2] * mult));
      return {
        fill: "rgba(" + r + "," + g + "," + b + "," + alpha + ")",
        stroke: stroke || ("rgba(" + Math.round(r * 0.6) + "," + Math.round(g * 0.6) + "," + Math.round(b * 0.6) + "," + Math.min(1, alpha + 0.25) + ")")
      };
    }

    function pushBox(faces, tr, x, y, z, w, h, d, rgb, alpha, strokeCol) {
      var x0 = x, x1 = x + w, y0 = y, y1 = y + h, z0 = z, z1 = z + d;
      var pts = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
      ].map(tr);
      var defs = [
        { idx: [4, 5, 6, 7], n: [0, 0, 1] },
        { idx: [1, 0, 3, 2], n: [0, 0, -1] },
        { idx: [3, 2, 6, 7], n: [0, 1, 0] },
        { idx: [0, 1, 5, 4], n: [0, -1, 0] },
        { idx: [5, 1, 2, 6], n: [1, 0, 0] },
        { idx: [0, 4, 7, 3], n: [-1, 0, 0] }
      ];
      for (var i = 0; i < defs.length; i++) {
        var f = defs[i];
        faces.push({ pts: [pts[f.idx[0]], pts[f.idx[1]], pts[f.idx[2]], pts[f.idx[3]]], n: tr.rotN(f.n), rgb: rgb, alpha: alpha === undefined ? 1 : alpha, stroke: strokeCol });
      }
    }

    function makeTr(ox, oy, oz, angleY) {
      var c = Math.cos(angleY), s = Math.sin(angleY);
      var fn = function (p) { return [ox + p[0] * c + p[2] * s, oy + p[1], oz - p[0] * s + p[2] * c]; };
      fn.rotN = function (n) { return [n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c]; };
      return fn;
    }

    function buildScene(item) {
      var calc = global.GajananCalc.calculateLineItem(item, { defaultUnit: item.inputUnit || "ft" });
      var dims = resolveDims(item, calc);
      var cfg = (item.drawing && item.drawing.config) ? item.drawing.config : {};
      var isSteel = (item.category === "grill" || item.category === "fencing" || item.category === "railing_steel");
      var fin = getFinish(cfg.frameColor || (isSteel ? "#38414C" : "#A8B0B8"));
      var glass = GLASS_TINTS[cfg.glassTint || "clear"] || GLASS_TINTS.clear;
      var hasMesh = cfg.hasMesh !== undefined ? Boolean(cfg.hasMesh) : (item.category === "sliding_3t" || item.category === "sliding_4t");
      var doorStyle = cfg.doorStyle || "half";

      var frameRgb = hexToRgb(fin.hex), darkRgb = hexToRgb(fin.dark), boardRgb = [212, 189, 152], meshRgb = [130, 145, 160];
      var faces = [], cat = item.category || "sliding_3t", h = Math.max(1.2, dims.hFt), segs = dims.segs;
      var foldMode = cfg.foldMode || (segs.length === 2 ? "L" : (segs.length >= 3 ? "U" : "flat"));

      var panels = [];
      if (cat === "grill" && segs.length === 2 && foldMode !== "flat") {
        panels.push({ w: segs[0], ox: -segs[0] / 2, oz: segs[1] / 3, angle: 0 });
        panels.push({ w: segs[1], ox: segs[0] / 2, oz: segs[1] / 3, angle: Math.PI / 2 });
      } else if (cat === "grill" && segs.length >= 3 && foldMode !== "flat") {
        panels.push({ w: segs[0], ox: -segs[1] / 2, oz: -segs[0] / 2 + segs[0] / 3, angle: -Math.PI / 2 });
        panels.push({ w: segs[1], ox: -segs[1] / 2, oz: segs[0] / 2 + segs[0] / 3, angle: 0 });
        panels.push({ w: segs[2], ox: segs[1] / 2, oz: segs[0] / 2 + segs[0] / 3, angle: Math.PI / 2 });
      } else {
        var totalW = Math.max(1.2, segs.reduce(function (a, b) { return a + b; }, 0));
        panels.push({ w: totalW, ox: -totalW / 2, oz: 0, angle: 0 });
      }

      function addFrame(tr, pw, ph, depth) {
        var ft = Math.max(0.14, Math.min(0.24, Math.min(pw, ph) * 0.04));
        pushBox(faces, tr, 0, -ph / 2, -depth / 2, pw, ft, depth, frameRgb, 1);
        pushBox(faces, tr, 0, ph / 2 - ft, -depth / 2, pw, ft, depth, frameRgb, 1);
        pushBox(faces, tr, 0, -ph / 2 + ft, -depth / 2, ft, ph - ft * 2, depth, frameRgb, 1);
        pushBox(faces, tr, pw - ft, -ph / 2 + ft, -depth / 2, ft, ph - ft * 2, depth, frameRgb, 1);
        return ft;
      }

      function addDoorLeaf3D(dTr, lw, lh, handleRight) {
        pushBox(faces, dTr, 0, -lh / 2, -0.09, lw, 0.14, 0.18, frameRgb, 1);
        pushBox(faces, dTr, 0, lh / 2 - 0.14, -0.09, lw, 0.14, 0.18, frameRgb, 1);
        pushBox(faces, dTr, 0, -lh / 2 + 0.14, -0.09, 0.14, lh - 0.28, 0.18, frameRgb, 1);
        pushBox(faces, dTr, lw - 0.14, -lh / 2 + 0.14, -0.09, 0.14, lh - 0.28, 0.18, frameRgb, 1);
        if (doorStyle === "full_glass") {
          pushBox(faces, dTr, 0.14, -lh / 2 + 0.14, -0.025, lw - 0.28, lh - 0.28, 0.05, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
        } else if (doorStyle === "full_panel") {
          pushBox(faces, dTr, 0.14, -lh / 2 + 0.14, -0.04, lw - 0.28, lh - 0.28, 0.08, boardRgb, 1);
          pushBox(faces, dTr, 0.14, -0.07, -0.07, lw - 0.28, 0.14, 0.14, frameRgb, 1);
        } else {
          pushBox(faces, dTr, 0.14, -0.07, -0.08, lw - 0.28, 0.14, 0.16, frameRgb, 1);
          pushBox(faces, dTr, 0.14, 0.07, -0.025, lw - 0.28, lh / 2 - 0.21, 0.05, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
          pushBox(faces, dTr, 0.14, -lh / 2 + 0.14, -0.04, lw - 0.28, lh / 2 - 0.21, 0.08, boardRgb, 1);
        }
        var hx = handleRight ? (lw - 0.24) : 0.18;
        pushBox(faces, dTr, hx, -0.22, 0.09, 0.07, 0.48, 0.16, darkRgb, 1);
      }

      for (var pi = 0; pi < panels.length; pi++) {
        var p = panels[pi], tr = makeTr(p.ox, 0, p.oz, p.angle), pw = p.w;

        if (cat === "sliding_2t" || cat === "sliding_3t" || cat === "sliding_4t") {
          var depth = cat === "sliding_2t" ? 0.28 : (cat === "sliding_3t" ? 0.38 : 0.44);
          var ft = addFrame(tr, pw, h, depth);
          var cnt = cat === "sliding_2t" ? 2 : (cat === "sliding_3t" ? 3 : 4);
          var iw = pw - ft * 2, ih = h - ft * 2, sw = iw / cnt;
          for (var s = 0; s < cnt; s++) {
            var sx = ft + s * sw, sz = (s % 2 === 0 ? -depth * 0.16 : depth * 0.16), st = 0.08;
            pushBox(faces, tr, sx, -ih / 2, sz - 0.04, sw, st, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx, ih / 2 - st, sz - 0.04, sw, st, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx, -ih / 2 + st, sz - 0.04, st, ih - st * 2, 0.08, frameRgb, 1);
            pushBox(faces, tr, sx + sw - st, -ih / 2 + st, sz - 0.04, st, ih - st * 2, 0.08, frameRgb, 1);
            var isMesh = (cat === "sliding_3t" && hasMesh && s === cnt - 1) || (cat === "sliding_4t" && hasMesh && (s === 1 || s === 2));
            if (isMesh) pushBox(faces, tr, sx + st, -ih / 2 + st, sz - 0.015, sw - st * 2, ih - st * 2, 0.03, meshRgb, 0.54, "rgba(71,85,105,0.65)");
            else pushBox(faces, tr, sx + st, -ih / 2 + st, sz - 0.015, sw - st * 2, ih - st * 2, 0.03, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
          }
        } else if (cat === "fixed_window" || cat === "casement_window") {
          var ft2 = addFrame(tr, pw, h, 0.28);
          var nLv = (cat === "casement_window" && cfg.panels !== 1) ? 2 : 1;
          var iw2 = (pw - ft2 * 2) / nLv;
          for (var lv = 0; lv < nLv; lv++) {
            var lx = ft2 + lv * iw2;
            if (lv > 0) pushBox(faces, tr, lx - 0.06, -h / 2 + ft2, -0.11, 0.12, h - ft2 * 2, 0.22, darkRgb, 1);
            pushBox(faces, tr, lx + 0.03, -h / 2 + ft2 + 0.03, -0.02, iw2 - 0.06, h - ft2 * 2 - 0.06, 0.04, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
          }
        } else if (cat === "door_single") {
          var ftD = 0.18;
          // Outer jambs (left, right, top)
          pushBox(faces, tr, 0, h / 2 - ftD, -0.16, pw, ftD, 0.32, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -0.16, ftD, h, 0.32, darkRgb, 1);
          pushBox(faces, tr, pw - ftD, -h / 2, -0.16, ftD, h, 0.32, darkRgb, 1);
          var leafTr = makeTr(p.ox + ftD, 0, p.oz + 0.04, -0.32);
          addDoorLeaf3D(leafTr, pw - ftD * 2, h - ftD, true);
        } else if (cat === "door_double") {
          var ftDD = 0.18;
          pushBox(faces, tr, 0, h / 2 - ftDD, -0.16, pw, ftDD, 0.32, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -0.16, ftDD, h, 0.32, darkRgb, 1);
          pushBox(faces, tr, pw - ftDD, -h / 2, -0.16, ftDD, h, 0.32, darkRgb, 1);
          var leafW = (pw - ftDD * 2) / 2;
          var lTr = makeTr(p.ox + ftDD, 0, p.oz + 0.04, -0.26);
          addDoorLeaf3D(lTr, leafW - 0.02, h - ftDD, true);
          var rPivotX = p.ox + pw - ftDD;
          var rTr = makeTr(rPivotX, 0, p.oz + 0.04, 0.26);
          // Build right leaf from negative X to pivot cleanly
          pushBox(faces, rTr, -(leafW - 0.02), -(h - ftDD) / 2, -0.09, leafW - 0.02, 0.14, 0.18, frameRgb, 1);
          pushBox(faces, rTr, -(leafW - 0.02), (h - ftDD) / 2 - 0.14, -0.09, leafW - 0.02, 0.14, 0.18, frameRgb, 1);
          pushBox(faces, rTr, -0.14, -(h - ftDD) / 2 + 0.14, -0.09, 0.14, (h - ftDD) - 0.28, 0.18, frameRgb, 1);
          pushBox(faces, rTr, -(leafW - 0.02), -(h - ftDD) / 2 + 0.14, -0.09, 0.14, (h - ftDD) - 0.28, 0.18, frameRgb, 1);
          if (doorStyle === "full_glass") {
            pushBox(faces, rTr, -(leafW - 0.16), -(h - ftDD) / 2 + 0.14, -0.025, leafW - 0.30, (h - ftDD) - 0.28, 0.05, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
          } else if (doorStyle === "full_panel") {
            pushBox(faces, rTr, -(leafW - 0.16), -(h - ftDD) / 2 + 0.14, -0.04, leafW - 0.30, (h - ftDD) - 0.28, 0.08, boardRgb, 1);
          } else {
            pushBox(faces, rTr, -(leafW - 0.16), -0.07, -0.08, leafW - 0.30, 0.14, 0.16, frameRgb, 1);
            pushBox(faces, rTr, -(leafW - 0.16), 0.07, -0.025, leafW - 0.30, (h - ftDD) / 2 - 0.21, 0.05, glass.rgb, glass.alpha, "rgba(2,132,199,0.55)");
            pushBox(faces, rTr, -(leafW - 0.16), -(h - ftDD) / 2 + 0.14, -0.04, leafW - 0.30, (h - ftDD) / 2 - 0.21, 0.08, boardRgb, 1);
          }
          pushBox(faces, rTr, -(leafW - 0.22), -0.22, 0.09, 0.07, 0.48, 0.16, darkRgb, 1);
        } else if (cat === "partition_door") {
          var bays = Math.max(2, Math.min(5, parseInt(cfg.panels, 10) || 3));
          var doorPos = cfg.doorBay || "center";
          var dIdx = doorPos === "left" ? 0 : (doorPos === "right" ? bays - 1 : Math.floor(bays / 2));
          var ftP = 0.18, dP = 0.26;
          addFrame(tr, pw, h, dP);
          var bayW = (pw - ftP * 2) / bays;
          pushBox(faces, tr, ftP, -0.08, -dP / 2, pw - ftP * 2, 0.16, dP, frameRgb, 1);
          for (var bi = 0; bi < bays; bi++) {
            var bx = ftP + bi * bayW;
            if (bi > 0) pushBox(faces, tr, bx - 0.07, -h / 2 + ftP, -dP / 2, 0.14, h - ftP * 2, dP, darkRgb, 1);
            if (bi === dIdx) {
              var dTr = makeTr(p.ox + bx + 0.04, 0, p.oz + 0.06, -0.28);
              addDoorLeaf3D(dTr, bayW - 0.08, h - ftP * 2, true);
            } else {
              pushBox(faces, tr, bx + 0.06, 0.08, -0.02, bayW - 0.12, h / 2 - ftP - 0.08, 0.04, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
              pushBox(faces, tr, bx + 0.06, -h / 2 + ftP, -0.04, bayW - 0.12, h / 2 - ftP - 0.08, 0.08, boardRgb, 1);
            }
          }
        } else if (cat === "grill") {
          var gft = 0.14, gd = 0.16;
          pushBox(faces, tr, 0, -h / 2, -gd / 2, pw, gft, gd, darkRgb, 1);
          pushBox(faces, tr, 0, h / 2 - gft, -gd / 2, pw, gft, gd, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -gd / 2, gft, h, gd, darkRgb, 1);
          pushBox(faces, tr, pw - gft, -h / 2, -gd / 2, gft, h, gd, darkRgb, 1);
          var rows = Math.max(2, Math.min(7, Math.round(h / 1.1)));
          for (var rr = 1; rr < rows; rr++) pushBox(faces, tr, gft, -h / 2 + (h / rows) * rr - 0.045, -0.045, pw - gft * 2, 0.09, 0.09, frameRgb, 1);
          var cols = Math.max(2, Math.min(18, Math.round(pw * 1.6)));
          for (var cc = 1; cc < cols; cc++) pushBox(faces, tr, (pw / cols) * cc - 0.04, -h / 2 + gft, -0.04, 0.08, h - gft * 2, 0.08, frameRgb, 1);
          if (cfg.hasPlantVase) pushBox(faces, tr, 0, -h / 2 - 0.1, -gd / 2, pw, 0.1, 0.9, darkRgb, 0.92);
        } else if (cat === "railing_glass") {
          pushBox(faces, tr, -0.1, h / 2 - 0.14, -0.12, pw + 0.2, 0.16, 0.24, frameRgb, 1);
          var gSegs = Math.max(2, Math.min(5, Math.round(pw / 3.2))), gw = pw / gSegs;
          for (var gi = 0; gi < gSegs; gi++) {
            var gx = gi * gw;
            pushBox(faces, tr, gx + 0.08, -h / 2 + 0.1, -0.03, gw - 0.16, h - 0.24, 0.06, glass.rgb, glass.alpha, "rgba(2,132,199,0.5)");
            pushBox(faces, tr, gx + gw * 0.2, -h / 2, -0.08, 0.12, 0.42, 0.16, darkRgb, 1);
            pushBox(faces, tr, gx + gw * 0.8 - 0.12, -h / 2, -0.08, 0.12, 0.42, 0.16, darkRgb, 1);
          }
        } else if (cat === "railing_steel") {
          pushBox(faces, tr, -0.08, h / 2 - 0.14, -0.1, pw + 0.16, 0.16, 0.20, darkRgb, 1);
          pushBox(faces, tr, 0, h * 0.22, -0.06, pw, 0.08, 0.12, frameRgb, 1);
          pushBox(faces, tr, 0, -h * 0.28, -0.06, pw, 0.08, 0.12, frameRgb, 1);
          var bp = Math.max(3, Math.min(16, Math.round(pw * 1.4)));
          for (var bi2 = 0; bi2 <= bp; bi2++) {
            var heavy = bi2 === 0 || bi2 === bp || bi2 % 4 === 0, sz2 = heavy ? 0.14 : 0.07;
            pushBox(faces, tr, (pw / bp) * bi2 - sz2 / 2, -h / 2, -sz2 / 2, sz2, h - 0.1, sz2, heavy ? darkRgb : frameRgb, 1);
          }
        } else if (cat === "fencing") {
          var ff = 0.14;
          pushBox(faces, tr, 0, -h / 2, -0.1, pw, ff, 0.2, darkRgb, 1);
          pushBox(faces, tr, 0, h / 2 - ff, -0.1, pw, ff, 0.2, darkRgb, 1);
          pushBox(faces, tr, 0, -h / 2, -0.1, ff, h, 0.2, darkRgb, 1);
          pushBox(faces, tr, pw - ff, -h / 2, -0.1, ff, h, 0.2, darkRgb, 1);
          var fp = Math.max(2, Math.min(6, Math.round(pw / 6) + 1));
          for (var fk = 1; fk < fp; fk++) pushBox(faces, tr, (pw / fp) * fk - 0.08, -h / 2, -0.12, 0.16, h, 0.24, darkRgb, 1);
          pushBox(faces, tr, ff, -h / 2 + ff, -0.02, pw - ff * 2, h - ff * 2, 0.04, meshRgb, 0.44, "rgba(51,65,85,0.65)");
        } else if (cat === "louver") {
          var lft = addFrame(tr, pw, h, 0.28), nB = Math.max(4, Math.min(8, Math.round(h * 2.5)));
          for (var lb = 0; lb < nB; lb++) pushBox(faces, tr, lft, -h / 2 + lft + ((h - lft * 2) / nB) * (lb + 0.5) - 0.04, -0.1, pw - lft * 2, 0.08, 0.2, darkRgb, 1);
        } else {
          addFrame(tr, pw, h, 0.26);
          pushBox(faces, tr, 0.16, -h / 2 + 0.16, -0.04, pw - 0.32, h - 0.32, 0.08, glass.rgb, 0.45);
        }
      }
      return { faces: faces, dims: dims, calc: calc, fin: fin, item: item };
    }

    function project(pt, w, h, scale) {
      var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      var x1 = pt[0] * cy + pt[2] * sy;
      var z1 = -pt[0] * sy + pt[2] * cy;
      var y2 = pt[1] * cp - z1 * sp;
      var z2 = pt[1] * sp + z1 * cp;
      var persp = 26 / (26 - z2 + 12);
      return [w / 2 + x1 * scale * persp, h / 2 - y2 * scale * persp + 6, z2];
    }

    function render(targetCtx, w, h, captionMeta) {
      var item = getItemFn();
      if (!item) return;
      var scene = buildScene(item);
      var maxR = 1.5;
      for (var i = 0; i < scene.faces.length; i++) {
        var pts = scene.faces[i].pts;
        for (var j = 0; j < pts.length; j++) {
          var r = Math.sqrt(pts[j][0] * pts[j][0] + pts[j][1] * pts[j][1] + pts[j][2] * pts[j][2]);
          if (r > maxR) maxR = r;
        }
      }
      var baseScale = (Math.min(w, h) * 0.62) / maxR * cam.zoom;
      var grad = targetCtx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#F8FAFC");
      grad.addColorStop(1, "#E6EEF6");
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(0, 0, w, h);

      var floorY = -scene.dims.hFt / 2 - 0.16, gExt = Math.max(4, Math.ceil(maxR * 0.9));
      targetCtx.strokeStyle = "rgba(100,116,139,0.16)";
      targetCtx.lineWidth = 1;
      for (var g = -gExt; g <= gExt; g += Math.max(1, Math.round(gExt / 3))) {
        var a = project([g, floorY, -gExt], w, h, baseScale), b = project([g, floorY, gExt], w, h, baseScale);
        targetCtx.beginPath(); targetCtx.moveTo(a[0], a[1]); targetCtx.lineTo(b[0], b[1]); targetCtx.stroke();
        var c = project([-gExt, floorY, g], w, h, baseScale), d = project([gExt, floorY, g], w, h, baseScale);
        targetCtx.beginPath(); targetCtx.moveTo(c[0], c[1]); targetCtx.lineTo(d[0], d[1]); targetCtx.stroke();
      }

      var projected = scene.faces.map(function (f) {
        var pp = f.pts.map(function (pt) { return project(pt, w, h, baseScale); });
        return { pp: pp, z: (pp[0][2] + pp[1][2] + pp[2][2] + pp[3][2]) / 4, n: f.n, rgb: f.rgb, alpha: f.alpha, stroke: f.stroke };
      });
      projected.sort(function (a, b) { return a.z - b.z; });

      for (var fi = 0; fi < projected.length; fi++) {
        var pf = projected[fi], sh = shade(pf.rgb, pf.n[0], pf.n[1], pf.n[2], pf.alpha, pf.stroke);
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

      var unit = item.inputUnit || "ft";
      var totalW = scene.dims.segs.reduce(function (a, b) { return a + b; }, 0);
      var dimLabel = global.GajananCalc.formatDim(totalW, unit) + " × " + global.GajananCalc.formatDim(scene.dims.hFt, unit);
      targetCtx.fillStyle = "rgba(15,23,42,0.80)";
      targetCtx.fillRect(10, 10, Math.min(w - 20, Math.max(145, dimLabel.length * 7.8 + 42)), 24);
      targetCtx.fillStyle = "#FFFFFF";
      targetCtx.font = "bold 11.5px sans-serif";
      targetCtx.textBaseline = "middle";
      targetCtx.fillText("3D • " + dimLabel, 18, 22);

      if (captionMeta) {
        targetCtx.fillStyle = "rgba(255,255,255,0.94)";
        targetCtx.fillRect(0, h - 28, w, 28);
        targetCtx.fillStyle = "#183B66";
        targetCtx.font = "bold 11px sans-serif";
        targetCtx.fillText(captionMeta.left || "", 12, h - 14);
        targetCtx.textAlign = "right";
        targetCtx.fillStyle = "#475569";
        targetCtx.font = "11px sans-serif";
        targetCtx.fillText(captionMeta.right || "", w - 12, h - 14);
        targetCtx.textAlign = "left";
      } else {
        targetCtx.fillStyle = "rgba(24,59,102,0.72)";
        targetCtx.font = "10.5px sans-serif";
        targetCtx.textAlign = "right";
        targetCtx.fillText("Drag to rotate • " + scene.fin.label, w - 10, h - 10);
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

    function onDown(cx, cy) { dragging = true; lastX = cx; lastY = cy; }
    function onMove(cx, cy) {
      if (!dragging) return;
      cam.yaw += (cx - lastX) * 0.012;
      cam.pitch = Math.max(-0.9, Math.min(1.05, cam.pitch + (cy - lastY) * 0.010));
      lastX = cx; lastY = cy;
      drawLive();
    }
    function onUp() { dragging = false; }

    canvas.addEventListener("mousedown", function (e) { onDown(e.clientX, e.clientY); });
    window.addEventListener("mousemove", function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("touchstart", function (e) { if (e.touches && e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    canvas.addEventListener("touchmove", function (e) { if (dragging && e.touches && e.touches.length === 1) { e.preventDefault(); onMove(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
    window.addEventListener("touchend", onUp);
    canvas.addEventListener("wheel", function (e) { e.preventDefault(); cam.zoom = Math.max(0.6, Math.min(2.2, cam.zoom * (e.deltaY < 0 ? 1.1 : 0.9))); drawLive(); }, { passive: false });

    return {
      redraw: drawLive,
      setView: function (preset) {
        if (preset === "front") { cam.yaw = 0; cam.pitch = 0.02; cam.zoom = 1.05; }
        else if (preset === "side") { cam.yaw = -1.35; cam.pitch = 0.14; cam.zoom = 1.0; }
        else { cam.yaw = -0.48; cam.pitch = 0.22; cam.zoom = 1.0; }
        drawLive();
      },
      zoomBy: function (f) { cam.zoom = Math.max(0.6, Math.min(2.2, cam.zoom * f)); drawLive(); },
      captureSnapshot: function () {
        var item = getItemFn();
        var calc = global.GajananCalc.calculateLineItem(item, { defaultUnit: item.inputUnit || "ft" });
        var off = document.createElement("canvas");
        off.width = 720; off.height = 500;
        var octx = off.getContext("2d");
        var rightLabel = calc.pricingUnit === "rft" ? (calc.computedRft.toFixed(2) + " Rft")
          : (calc.pricingUnit === "nos" ? (calc.qty + " Nos.") : (calc.computedAreaSqft.toFixed(2) + " sq.ft."));
        render(octx, 720, 500, { left: (item.title || "Item") + " • " + calc.dimLabel, right: rightLabel });
        return off.toDataURL("image/jpeg", 0.88);
      }
    };
  }

  global.GajananDraw = {
    FRAME_FINISHES: FRAME_FINISHES,
    GLASS_TINTS: GLASS_TINTS,
    renderCategoryIcon: renderCategoryIcon,
    render2DSvg: render2DSvg,
    create3DViewer: create3DViewer
  };
})(window);
