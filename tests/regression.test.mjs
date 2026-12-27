// Regression tests for the three Must-Fix review findings (2026-12-23):
//   1. Malformed share links (?pin=constructor etc.) must not break initialisation.
//   2. Corrupted localStorage activity logs must not break initialisation.
//   3. Reported-but-uncited licences (Circle) must not count, filter or export as cited.
//
// Runs app.js and suite-utils.js unmodified inside a node:vm context with a
// minimal DOM stub. Zero dependencies: `node --test`.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const APP_SRC = readFileSync(join(ROOT, "app.js"), "utf8");
const UTILS_SRC = readFileSync(join(ROOT, "suite-utils.js"), "utf8");
const INDEX_HTML = readFileSync(join(ROOT, "index.html"), "utf8");
const LOG_KEY = "apac-operator-map.activity.v1";

/* ------------------------------------------------------------ DOM stub */
class ClassList {
  constructor() { this.set = new Set(); }
  add(c) { this.set.add(c); }
  remove(c) { this.set.delete(c); }
  contains(c) { return this.set.has(c); }
  toggle(c, force) {
    const on = force === undefined ? !this.set.has(c) : !!force;
    if (on) this.set.add(c); else this.set.delete(c);
    return on;
  }
}

class El {
  constructor(attrs = {}) {
    this.attrs = { ...attrs };
    this._html = "";
    this._q = new Map();
    this.textContent = "";
    this.hidden = false;
    this.disabled = false;
    this.checked = false;
    this.value = "";
    this.children = [];
    this.listeners = {};
    this.style = { cssText: "", setProperty() {} };
    this.classList = new ClassList();
    this.className = "";
  }
  get innerHTML() { return this._html; }
  set innerHTML(v) {
    this._html = String(v);
    // Enough structure for renderPills(): one child per data-value button.
    this.children = [...this._html.matchAll(/data-value="([^"]*)"/g)].map((m) => new El({ "data-value": m[1] }));
  }
  getAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n) ? this.attrs[n] : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); }
  removeAttribute(n) { delete this.attrs[n]; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  querySelector(sel) { if (!this._q.has(sel)) this._q.set(sel, new El()); return this._q.get(sel); }
  querySelectorAll() { return []; }
  appendChild(c) { return c; }
  removeChild(c) { return c; }
  insertBefore(c) { return c; }
  contains() { return true; }
  closest() { return null; }
  focus() {} scrollIntoView() {} click() {} remove() {} select() {} setSelectionRange() {}
  fire(type, event = {}) { (this.listeners[type] || []).forEach((fn) => fn.call(this, event)); }
}

function makeStorage(initial, { throwOnGet = false } = {}) {
  const map = new Map(Object.entries(initial || {}));
  return {
    map,
    getItem(k) { if (throwOnGet) throw new Error("SecurityError"); return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); }
  };
}

function boot({ search = "", storage = {}, storageOpts } = {}) {
  const byId = new Map();
  const startHidden = new Set(["compare-drawer", "compare-backdrop", "tooltip"]);
  const gates = ["category", "jurisdiction", "access", "licence"].map((g) => new El({ "data-gate": g }));
  const selected = new Map();
  const blobs = [];
  const body = new El();
  const document = {
    body,
    documentElement: { clientWidth: 1024 },
    activeElement: null,
    getElementById(id) {
      if (!byId.has(id)) { const e = new El({ id }); e.hidden = startHidden.has(id); byId.set(id, e); }
      return byId.get(id);
    },
    querySelectorAll(sel) { return sel === "[data-gate]" ? gates : []; },
    querySelector(sel) { if (!selected.has(sel)) selected.set(sel, new El()); return selected.get(sel); },
    createElement() { return new El(); },
    addEventListener() {},
    execCommand() { return false; }
  };
  const localStorage = makeStorage(storage, storageOpts);
  const ctx = {
    document,
    localStorage,
    location: { search, hash: "", pathname: "/", origin: "http://localhost", href: "http://localhost/" + search },
    history: { state: null, replaceState() {} },
    navigator: {},
    URLSearchParams, TextEncoder, TextDecoder, atob, btoa,
    Blob: class { constructor(parts) { this.text = parts.join(""); blobs.push(this.text); } },
    URL: { createObjectURL: () => "blob:test", revokeObjectURL() {} },
    setTimeout: () => 0,
    clearTimeout() {},
    addEventListener() {},
    getSelection: () => "",
    innerHeight: 768,
    print() {}
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(UTILS_SRC, ctx, { filename: "suite-utils.js" });
  vm.runInContext(APP_SRC, ctx, { filename: "app.js" });
  return { ctx, el: (id) => document.getElementById(id), gates, blobs, localStorage };
}

function parseCsv(text) {
  const src = text.replace(/^\uFEFF/, "");
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (q) {
      if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\r") { /* CRLF */ }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  const [head, ...data] = rows;
  return data.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

function exportCsv(app) {
  const before = app.blobs.length;
  app.el("export-csv").fire("click");
  assert.equal(app.blobs.length, before + 1, "a CSV blob was produced");
  return parseCsv(app.blobs[app.blobs.length - 1]);
}
function exportJson(app) {
  app.el("export").fire("click");
  return JSON.parse(app.blobs[app.blobs.length - 1]);
}
const shownIds = (app) => [...app.el("rows").innerHTML.matchAll(/class="op-row[^"]*" data-op="([^"]+)"/g)].map((m) => m[1]);
const pinCount = (app) => app.el("pin-count").textContent;
const pillCount = (app, gate, value) => {
  const box = app.gates.find((g) => g.getAttribute("data-gate") === gate);
  return box.children.find((c) => c.getAttribute("data-value") === value).querySelector(".n").textContent;
};
const b64url = (s) => Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/* ---------------------------------------------- 1. malformed share links */
describe("Must-Fix 1: prototype keys in ?pin= share links", () => {
  for (const key of ["constructor", "__proto__", "toString", "valueOf", "hasOwnProperty", "isPrototypeOf", "prototype", "__defineGetter__"]) {
    test(`?pin=${key} initialises cleanly with an empty shortlist`, () => {
      const app = boot({ search: "?pin=" + encodeURIComponent(key) });
      assert.equal(pinCount(app), "0 / 4 pinned");
      assert.match(app.el("shortlist-chips").innerHTML, /chip-empty/);
      assert.equal(shownIds(app).length, 10, "comparison table still renders");
      assert.ok(app.el("news-list").innerHTML.length > 0, "news still renders");
    });
  }

  test("prototype keys mixed with valid pins keep only the valid ones", () => {
    const app = boot({ search: "?pin=constructor,circle,__proto__,paxos,toString" });
    assert.equal(pinCount(app), "2 / 4 pinned");
    const chips = app.el("shortlist-chips").innerHTML;
    assert.match(chips, /data-unpin="circle"/);
    assert.match(chips, /data-unpin="paxos"/);
    assert.doesNotMatch(chips, /constructor|__proto__|toString/);
  });

  test("valid pins are deduplicated and capped at 4", () => {
    const app = boot({ search: "?pin=circle,paxos,circle,hsbc,jpyc,franklin" });
    assert.equal(pinCount(app), "4 / 4 pinned");
    assert.equal(app.el("compare-btn").disabled, false);
  });

  test("non-string pins smuggled through the ?state= JSON param are ignored", () => {
    const state = b64url(JSON.stringify({ pin: [123, { id: "circle" }, null, ["paxos"], "constructor", "hsbc"] }));
    const app = boot({ search: "?state=" + state });
    assert.equal(pinCount(app), "1 / 4 pinned");
    assert.match(app.el("shortlist-chips").innerHTML, /data-unpin="hsbc"/);
  });

  test("prototype keys from DOM events (pin button, chart bar) are rejected without throwing", () => {
    const app = boot();
    const fakeTarget = (attr, id) => ({ closest: (sel) => (sel === attr ? { getAttribute: () => id } : null) });
    for (const id of ["constructor", "__proto__", "toString"]) {
      app.el("rows").fire("click", { target: fakeTarget("[data-pin]", id) });
      app.el("chart").fire("click", { target: fakeTarget(".bar", id) });
    }
    assert.equal(pinCount(app), "0 / 4 pinned");
  });

  test("invalid gate values in the URL are ignored", () => {
    const app = boot({ search: "?jurisdiction=constructor&licence=__proto__&category=toString" });
    assert.equal(shownIds(app).length, 10);
    assert.match(app.el("summary").innerHTML, /No filters are set/);
  });
});

/* ---------------------------------------------- 2. corrupted local storage */
describe("Must-Fix 2: corrupted activity log in localStorage", () => {
  const valid = (i, ops = ["circle"]) => ({ at: new Date(Date.UTC(2026, 11, 1, 0, i)).toISOString(), action: "shown", operators: ops });

  const corrupt = {
    "[null]": "[null]",
    "[123, \"bad\", {}]": JSON.stringify([123, "bad", {}]),
    "non-JSON string": "not json {",
    "JSON object, not array": JSON.stringify({ at: "x", action: "y" }),
    "JSON string": JSON.stringify("hello"),
    "nested arrays and booleans": JSON.stringify([[], true, false, [null]]),
    "wrong field types": JSON.stringify([{ at: 5, action: "shown", operators: [] }, { at: "2026-12-01T00:00:00Z", action: 7 }, { at: "not a date", action: "shown" }, { at: "2026-12-01T00:00:00Z", action: "" }])
  };
  for (const [name, raw] of Object.entries(corrupt)) {
    test(`${name} loads cleanly and shows no entries`, () => {
      const app = boot({ storage: { [LOG_KEY]: raw } });
      assert.equal(app.el("log-count").textContent, "No entries yet.");
      assert.equal(app.el("log-list").innerHTML, "");
      assert.equal(app.el("log-clear").hidden, true);
      assert.ok(app.el("news-list").innerHTML.length > 0, "news initialised after the log");
      assert.equal(shownIds(app).length, 10, "comparison table initialised after the log");
    });
  }

  test("bad entries are discarded and good ones kept", () => {
    const raw = JSON.stringify([null, 123, "bad", {}, valid(1), { at: valid(2).at, action: "opened", operators: "circle" }, { at: valid(3).at, action: "pinned", operators: ["paxos", 7, null, "constructor"] }]);
    const app = boot({ storage: { [LOG_KEY]: raw } });
    assert.equal(app.el("log-count").textContent, "3 entries, newest first.");
    const list = app.el("log-list").innerHTML;
    assert.match(list, /shown: Circle/);
    assert.match(list, /opened: <\/li>/, "non-array operators become an empty list");
    assert.match(list, /pinned: Paxos, constructor/, "prototype-key ids render as plain text, non-strings dropped");
  });

  test("more than 200 entries are capped at the newest 200", () => {
    const entries = Array.from({ length: 260 }, (_, i) => valid(i));
    entries.splice(100, 0, null, 42, {});
    const app = boot({ storage: { [LOG_KEY]: JSON.stringify(entries) } });
    assert.equal(app.el("log-count").textContent, "200 entries, newest first.");
    assert.equal((app.el("log-list").innerHTML.match(/<li>/g) || []).length, 200);
  });

  test("writing a new entry rewrites storage with clean, capped records", () => {
    const entries = [null, "bad"].concat(Array.from({ length: 205 }, (_, i) => valid(i)));
    const app = boot({ search: "?pin=circle", storage: { [LOG_KEY]: JSON.stringify(entries) } });
    exportCsv(app); // logs an "exported CSV" entry
    const stored = JSON.parse(app.localStorage.getItem(LOG_KEY));
    assert.equal(stored.length, 200);
    assert.ok(stored.every((e) => e && typeof e.at === "string" && typeof e.action === "string" && Array.isArray(e.operators)));
    assert.deepEqual(stored[stored.length - 1].operators, ["circle"]);
  });

  test("storage that throws on read does not break initialisation", () => {
    const app = boot({ storageOpts: { throwOnGet: true } });
    assert.equal(app.el("log-count").textContent, "No entries yet.");
    assert.equal(shownIds(app).length, 10);
  });
});

/* ---------------------------------- 3. reported vs cited licensing evidence */
describe("Must-Fix 3: reported-but-uncited licences are never reported as cited", () => {
  const CITED = ["paxos", "straitsx", "hsbc", "anchorpoint", "jpyc", "franklin", "chinaamc"];

  test("APAC-licensed only filter excludes Circle and keeps only cited operators", () => {
    const app = boot({ search: "?licence=cited" });
    assert.deepEqual(shownIds(app).sort(), [...CITED].sort());
    assert.match(app.el("summary").innerHTML, /Showing 7 of 10 operators/);
    assert.equal(pillCount(app, "licence", "cited"), "(7)");
    const excluded = app.el("excluded-list").innerHTML;
    assert.match(excluded, /<strong>Circle<\/strong>: APAC licence: has no APAC licence[^<]*reported, but no licensing source is cited/);
  });

  test("Singapore filter requires a cited licence: Circle does not pass", () => {
    const app = boot({ search: "?jurisdiction=sg" });
    assert.deepEqual(shownIds(app).sort(), ["franklin", "paxos", "straitsx"]);
    assert.match(app.el("excluded-list").innerHTML, /<strong>Circle<\/strong>: Jurisdiction: has no cited MAS licence[^<]*reported, but no licensing source is cited/);
  });

  test("Circle still passes Japan (cited registered distributor) and Global", () => {
    assert.ok(shownIds(boot({ search: "?jurisdiction=jp" })).includes("circle"));
    assert.ok(shownIds(boot({ search: "?jurisdiction=global" })).includes("circle"));
  });

  test("shortlist CSV never exports Yes for Circle", () => {
    const rows = exportCsv(boot({ search: "?pin=circle,paxos,blackrock" }));
    const by = Object.fromEntries(rows.map((r) => [r.ID, r]));
    assert.equal(by.circle["Has cited APAC licence"], "No (reported; licensing source not cited)");
    assert.doesNotMatch(by.circle["APAC jurisdictions (cited)"], /Singapore/);
    assert.equal(by.circle["Reported licence, source not cited"], "Singapore (MAS)");
    assert.equal(by.paxos["Has cited APAC licence"], "Yes");
    assert.equal(by.paxos["Reported licence, source not cited"], "");
    assert.equal(by.blackrock["Has cited APAC licence"], "No (no cited APAC licence)");
  });

  test("filtered CSV: every Yes row is a cited operator and the count matches the filter", () => {
    const all = exportCsv(boot());
    assert.equal(all.length, 10);
    const yes = all.filter((r) => r["Has cited APAC licence"] === "Yes").map((r) => r.ID);
    assert.deepEqual(yes.sort(), [...CITED].sort());
    const licensed = exportCsv(boot({ search: "?licence=cited" }));
    assert.equal(licensed.length, 7);
    assert.ok(licensed.every((r) => r["Has cited APAC licence"] === "Yes"));
  });

  test("JSON export carries the licence status and cited jurisdictions", () => {
    const data = exportJson(boot());
    const circle = data.operators.find((o) => o.id === "circle");
    assert.equal(circle.hasCitedApacLicence, false);
    assert.equal(circle.apacLicenceStatus, "reported");
    assert.ok(!circle.jurisdictions.includes("Singapore (MAS)"));
    assert.deepEqual(circle.reportedJurisdictions, ["Singapore (MAS)"]);
    assert.equal(data.operators.filter((o) => o.hasCitedApacLicence).length, 7);
  });

  test("table badge and compare drawer flag Circle as reported, not cited", () => {
    const app = boot({ search: "?pin=circle,paxos" });
    const circleRow = app.el("rows").innerHTML.split('data-op="circle"')[1].split('class="op-row')[0];
    assert.match(circleRow, /badge-warn-licence[^>]*>Reported; licensing source not cited</);
    app.el("compare-btn").fire("click");
    const cmp = app.el("compare-table").innerHTML;
    const licenceRow = cmp.split("APAC licence cited")[1].split("</tr>")[0];
    const [circleCell, paxosCell] = licenceRow.split("<td>").slice(1);
    assert.match(circleCell, /Reported; licensing source not cited/);
    assert.doesNotMatch(circleCell, />Yes</);
    assert.match(paxosCell, />Yes</);
  });

  test("KPI copy is derived from the data and matches the static HTML fallback", () => {
    const app = boot();
    const text = app.el("kpi-licence").textContent;
    assert.match(text, /^7 have a cited APAC licence/);
    assert.match(text, /Circle’s licence is reported, but no licensing source is cited, so it is not counted\./);
    assert.match(text, /BlackRock and Ondo Finance have none cited\./);
    const staticText = INDEX_HTML.match(/id="kpi-licence">([^<]*)</)[1];
    assert.equal(text, staticText);
    assert.equal(app.el("kpi-operators").textContent, INDEX_HTML.match(/id="kpi-operators">([^<]*)</)[1]);
    assert.equal(pillCount(app, "licence", "cited"), "(7)", "KPI count agrees with the filter pill");
  });

  test("methodology copy no longer claims Circle passes the licence or Singapore filters", () => {
    assert.doesNotMatch(INDEX_HTML, /Eight have a cited APAC licence/);
    assert.match(INDEX_HTML, /Circle does not pass Singapore/);
  });
});
