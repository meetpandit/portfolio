import { SHEET_ENDPOINT } from "../data/tracking";

// Logs one row per visit to a Google Sheet, then updates that row with the
// time the visitor actually spent looking at the page.
// Nothing personal is collected: no IP address, no cookies, no names.

const NOTRACK_KEY = "pf-notrack";
const VISIT_KEY = "pf-visit-id";

const isLocalhost = () => ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

function safeStorage(kind) {
  try {
    return window[kind];
  } catch {
    return null;
  }
}

function newId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function deviceType() {
  const ua = navigator.userAgent || "";
  if (/iPad|Tablet/i.test(ua)) return "tablet";
  if (/Mobi|Android|iPhone/i.test(ua)) return "mobile";
  return "desktop";
}

function send(payload) {
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(SHEET_ENDPOINT, body)) return;
  } catch {
    // fall through to fetch
  }
  try {
    // text/plain keeps this a "simple" request, so the browser sends no preflight.
    fetch(SHEET_ENDPOINT, { method: "POST", mode: "no-cors", body, keepalive: true }).catch(() => {});
  } catch {
    // tracking must never break the site
  }
}

export function trackVisit() {
  if (!SHEET_ENDPOINT || isLocalhost()) return;

  const local = safeStorage("localStorage");
  const session = safeStorage("sessionStorage");

  // Open your site once with ?notrack=1 to stop logging your own visits in this browser.
  // Use ?notrack=0 to switch it back on.
  const flag = new URLSearchParams(window.location.search).get("notrack");
  try {
    if (flag === "1") local?.setItem(NOTRACK_KEY, "1");
    if (flag === "0") local?.removeItem(NOTRACK_KEY);
    if (local?.getItem(NOTRACK_KEY) === "1") return;
  } catch {
    // storage blocked: carry on and track
  }

  // One row per browsing session: a reload does not add a second row.
  let visitId = null;
  try {
    visitId = session?.getItem(VISIT_KEY);
  } catch {
    visitId = null;
  }
  const isNewVisit = !visitId;
  if (isNewVisit) {
    visitId = newId();
    try {
      session?.setItem(VISIT_KEY, visitId);
    } catch {
      // ignore
    }
  }

  if (isNewVisit) {
    send({
      type: "visit",
      visitId,
      page: window.location.pathname + window.location.hash,
      referrer: document.referrer ? new URL(document.referrer).hostname : "direct",
      device: deviceType(),
      language: navigator.language || "",
      screen: `${window.screen.width}x${window.screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    });
  }

  // Time on page counts only while the tab is visible.
  let visibleSince = document.visibilityState === "visible" ? Date.now() : null;
  let visibleMs = 0;
  try {
    visibleMs = Number(session?.getItem(`${VISIT_KEY}-ms`)) || 0;
  } catch {
    visibleMs = 0;
  }

  const flush = () => {
    if (visibleSince !== null) {
      visibleMs += Date.now() - visibleSince;
      visibleSince = null;
    }
    try {
      session?.setItem(`${VISIT_KEY}-ms`, String(visibleMs));
    } catch {
      // ignore
    }
    send({ type: "leave", visitId, seconds: Math.round(visibleMs / 1000) });
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
    else visibleSince = Date.now();
  });
  window.addEventListener("pagehide", flush);
}
