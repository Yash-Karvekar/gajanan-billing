(function (global) {
  "use strict";

  var DB_NAME = "gajanan_billing_db";
  var DB_VERSION = 1;
  var LS_PREFIX = "gajanan_v1_";
  var COLLECTION_STORES = ["clients", "quotations", "invoices", "payments", "specs", "terms", "weightChart", "rateCard"];

  var state = {
    mode: "uninitialized", // "indexeddb" | "localstorage"
    db: null,
    nativeAdapter: null,
    persisted: null
  };

  function openIndexedDb() {
    return new Promise(function (resolve, reject) {
      if (!("indexedDB" in global) || !global.indexedDB) {
        return reject(new Error("IndexedDB unavailable"));
      }
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error("IndexedDB open timeout"));
        }
      }, 2500);

      try {
        var req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function (evt) {
          var db = evt.target.result;
          if (!db.objectStoreNames.contains("meta")) {
            db.createObjectStore("meta", { keyPath: "key" });
          }
          if (!db.objectStoreNames.contains("clients")) {
            var cs = db.createObjectStore("clients", { keyPath: "id" });
            cs.createIndex("name", "name", { unique: false });
          }
          if (!db.objectStoreNames.contains("quotations")) {
            var qs = db.createObjectStore("quotations", { keyPath: "id" });
            qs.createIndex("brandId", "brandId", { unique: false });
            qs.createIndex("status", "status", { unique: false });
            qs.createIndex("date", "date", { unique: false });
          }
          if (!db.objectStoreNames.contains("invoices")) {
            var ins = db.createObjectStore("invoices", { keyPath: "id" });
            ins.createIndex("brandId", "brandId", { unique: false });
            ins.createIndex("paymentStatus", "paymentStatus", { unique: false });
            ins.createIndex("date", "date", { unique: false });
          }
          if (!db.objectStoreNames.contains("payments")) {
            var ps = db.createObjectStore("payments", { keyPath: "id" });
            ps.createIndex("invoiceId", "invoiceId", { unique: false });
            ps.createIndex("date", "date", { unique: false });
          }
          if (!db.objectStoreNames.contains("specs")) {
            var sps = db.createObjectStore("specs", { keyPath: "id" });
            sps.createIndex("group", "group", { unique: false });
          }
          if (!db.objectStoreNames.contains("terms")) {
            db.createObjectStore("terms", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("weightChart")) {
            db.createObjectStore("weightChart", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("rateCard")) {
            var rcs = db.createObjectStore("rateCard", { keyPath: "id" });
            rcs.createIndex("category", "category", { unique: false });
          }
        };
        req.onsuccess = function () {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(req.result);
          }
        };
        req.onerror = function () {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(req.error || new Error("IndexedDB open error"));
          }
        };
        req.onblocked = function () {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(new Error("IndexedDB open blocked"));
          }
        };
      } catch (err) {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      }
    });
  }

  function idbGet(storeName, key) {
    return new Promise(function (resolve, reject) {
      var tx = state.db.transaction(storeName, "readonly");
      var req = tx.objectStore(storeName).get(key);
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbGetAll(storeName) {
    return new Promise(function (resolve, reject) {
      var tx = state.db.transaction(storeName, "readonly");
      var req = tx.objectStore(storeName).getAll();
      req.onsuccess = function () { resolve(req.result || []); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbPut(storeName, val) {
    return new Promise(function (resolve, reject) {
      var tx = state.db.transaction(storeName, "readwrite");
      var req = tx.objectStore(storeName).put(val);
      req.onsuccess = function () { resolve(val); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbDelete(storeName, key) {
    return new Promise(function (resolve, reject) {
      var tx = state.db.transaction(storeName, "readwrite");
      var req = tx.objectStore(storeName).delete(key);
      req.onsuccess = function () { resolve(); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function idbClearAndPutMany(storeName, items) {
    return new Promise(function (resolve, reject) {
      var tx = state.db.transaction(storeName, "readwrite");
      var os = tx.objectStore(storeName);
      os.clear();
      (items || []).forEach(function (item) { os.put(item); });
      tx.oncomplete = function () { resolve(); };
      tx.onerror = function () { reject(tx.error); };
    });
  }

  // localStorage fallback helpers
  function lsRead(key, fallback) {
    try {
      var raw = global.localStorage.getItem(LS_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function lsWrite(key, val) {
    global.localStorage.setItem(LS_PREFIX + key, JSON.stringify(val));
  }

  async function rawGetMeta(key) {
    if (state.mode === "indexeddb") {
      var row = await idbGet("meta", key);
      return row ? row.value : undefined;
    }
    var map = lsRead("meta", {});
    return map[key];
  }

  async function rawSetMeta(key, value) {
    if (state.mode === "indexeddb") {
      await idbPut("meta", { key: key, value: value });
    } else {
      var map = lsRead("meta", {});
      map[key] = value;
      lsWrite("meta", map);
    }
  }

  async function rawDeleteMeta(key) {
    if (state.mode === "indexeddb") {
      await idbDelete("meta", key);
    } else {
      var map = lsRead("meta", {});
      delete map[key];
      lsWrite("meta", map);
    }
  }

  async function getAll(storeName) {
    if (state.mode === "indexeddb") return idbGetAll(storeName);
    return lsRead(storeName, []);
  }

  async function put(storeName, record) {
    if (state.mode === "indexeddb") {
      await idbPut(storeName, record);
    } else {
      var list = lsRead(storeName, []);
      var idx = list.findIndex(function (x) { return x.id === record.id; });
      if (idx >= 0) list[idx] = record;
      else list.push(record);
      lsWrite(storeName, list);
    }
    await touchAudit();
    if (state.nativeAdapter && typeof state.nativeAdapter.onWrite === "function") {
      state.nativeAdapter.onWrite(storeName, record);
    }
    return record;
  }

  async function remove(storeName, id) {
    if (state.mode === "indexeddb") {
      await idbDelete(storeName, id);
    } else {
      var list = lsRead(storeName, []).filter(function (x) { return x.id !== id; });
      lsWrite(storeName, list);
    }
    await touchAudit();
  }

  async function touchAudit() {
    var meta = (await rawGetMeta("auditMeta")) || {
      createdAt: GajananSchema.nowIso(),
      updatedAt: GajananSchema.nowIso(),
      lastBackupAt: null,
      totalBackups: 0
    };
    meta.updatedAt = GajananSchema.nowIso();
    await rawSetMeta("auditMeta", meta);
    return meta;
  }

  async function init() {
    if (state.mode !== "uninitialized") {
      return getInfo();
    }
    try {
      state.db = await openIndexedDb();
      state.mode = "indexeddb";
    } catch (e) {
      state.mode = "localstorage";
    }

    // Request persistent storage gracefully if supported
    try {
      if (navigator.storage && typeof navigator.storage.persist === "function") {
        state.persisted = await navigator.storage.persist();
      }
    } catch (e) {
      state.persisted = null;
    }

    // Seed defaults on first run
    var existingSettings = await rawGetMeta("settings");
    if (!existingSettings) {
      var seed = GajananSchema.createEmptyState();
      await importAll(seed);
    } else {
      // Ensure newer seeded collections exist if empty on upgrade
      var existingWeight = await getAll("weightChart");
      if (!existingWeight.length) {
        await replaceCollection("weightChart", GajananSchema.createSeedWeightChart());
      }
      var existingRates = await getAll("rateCard");
      if (!existingRates.length) {
        await replaceCollection("rateCard", GajananSchema.createSeedRateCard());
      }
    }

    return getInfo();
  }

  async function replaceCollection(storeName, items) {
    if (state.mode === "indexeddb") {
      await idbClearAndPutMany(storeName, items || []);
    } else {
      lsWrite(storeName, items || []);
    }
  }

  async function getSettings() {
    var s = await rawGetMeta("settings");
    return s || GajananSchema.createDefaultSettings();
  }

  async function saveSettings(settings) {
    await rawSetMeta("settings", settings);
    await touchAudit();
    if (state.nativeAdapter && typeof state.nativeAdapter.onSettingsSaved === "function") {
      state.nativeAdapter.onSettingsSaved(settings);
    }
    return settings;
  }

  async function exportAll() {
    var out = {
      schemaVersion: GajananSchema.SCHEMA_VERSION,
      settings: await getSettings(),
      auditMeta: (await rawGetMeta("auditMeta")) || {
        createdAt: GajananSchema.nowIso(),
        updatedAt: GajananSchema.nowIso(),
        lastBackupAt: null,
        totalBackups: 0
      }
    };
    for (var i = 0; i < COLLECTION_STORES.length; i++) {
      var name = COLLECTION_STORES[i];
      out[name] = await getAll(name);
    }
    return out;
  }

  async function importAll(snapshot) {
    var check = GajananSchema.validateState(snapshot);
    if (!check.valid) {
      throw new Error("Invalid backup schema: " + check.errors.join("; "));
    }
    await rawSetMeta("schemaVersion", snapshot.schemaVersion);
    await rawSetMeta("settings", snapshot.settings);
    await rawSetMeta("auditMeta", snapshot.auditMeta);
    for (var i = 0; i < COLLECTION_STORES.length; i++) {
      var name = COLLECTION_STORES[i];
      await replaceCollection(name, snapshot[name] || []);
    }
    return true;
  }

  /**
   * Reserves and increments the next sequential document number for a brand.
   */
  async function nextSequence(brandId, docType, clientCode, dateStr) {
    var settings = await getSettings();
    var bid = (brandId === "ga") ? "ga" : "ge";
    var brand = settings.brands[bid];
    var num = settings.numbering;
    var current = (num.counters[bid] && num.counters[bid][docType]) ? num.counters[bid][docType] : 1;

    var tplMap = {
      quote: num.quoteFormat,
      proforma: num.proformaFormat,
      invoice: num.invoiceFormat,
      receipt: num.receiptFormat
    };
    var pfxMap = {
      quote: brand.quotePrefix,
      proforma: brand.proformaPrefix,
      invoice: brand.invoicePrefix,
      receipt: "RCP"
    };

    var formatted = GajananSchema.formatDocNumber(tplMap[docType], {
      prefix: pfxMap[docType],
      clientCode: clientCode || "CLIENT",
      seq: current,
      seqPadding: num.seqPadding,
      dateStr: dateStr || GajananSchema.todayYmd()
    });

    num.counters[bid][docType] = current + 1;
    await saveSettings(settings);
    return { seq: current, formatted: formatted };
  }

  async function getCounts() {
    var counts = {};
    for (var i = 0; i < COLLECTION_STORES.length; i++) {
      var name = COLLECTION_STORES[i];
      counts[name] = (await getAll(name)).length;
    }
    return counts;
  }

  async function probeReadWrite() {
    var probeKey = "__step1_probe__";
    var marker = "ok_" + Date.now();
    await rawSetMeta(probeKey, marker);
    var readBack = await rawGetMeta(probeKey);
    await rawDeleteMeta(probeKey);
    return readBack === marker;
  }

  async function getInfo() {
    return {
      mode: state.mode,
      persisted: state.persisted,
      dbName: DB_NAME,
      schemaVersion: GajananSchema.SCHEMA_VERSION,
      counts: await getCounts()
    };
  }

  function registerNativeAdapter(adapter) {
    state.nativeAdapter = adapter;
  }

  async function resetToDefaults() {
    var fresh = GajananSchema.createEmptyState();
    await importAll(fresh);
    return fresh;
  }

  global.GajananDB = {
    COLLECTION_STORES: COLLECTION_STORES,
    init: init,
    getInfo: getInfo,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getAll: getAll,
    put: put,
    remove: remove,
    exportAll: exportAll,
    importAll: importAll,
    nextSequence: nextSequence,
    probeReadWrite: probeReadWrite,
    registerNativeAdapter: registerNativeAdapter,
    resetToDefaults: resetToDefaults,
    markBackupDone: async function () {
      var meta = await touchAudit();
      meta.lastBackupAt = GajananSchema.nowIso();
      meta.totalBackups = (meta.totalBackups || 0) + 1;
      await rawSetMeta("auditMeta", meta);
      return meta;
    }
  };
})(window);
