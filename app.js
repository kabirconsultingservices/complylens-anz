const data = window.COMPLIANCE_DATA;

const els = {
  cameraFeed: document.querySelector("#cameraFeed"),
  cameraStatus: document.querySelector("#cameraStatus"),
  snapshotPreview: document.querySelector("#snapshotPreview"),
  snapshotCanvas: document.querySelector("#snapshotCanvas"),
  emptyCamera: document.querySelector("#emptyCamera"),
  startCameraBtn: document.querySelector("#startCameraBtn"),
  captureBtn: document.querySelector("#captureBtn"),
  imageUpload: document.querySelector("#imageUpload"),
  form: document.querySelector("#assessmentForm"),
  productName: document.querySelector("#productName"),
  productNotes: document.querySelector("#productNotes"),
  visionEndpoint: document.querySelector("#visionEndpoint"),
  resetBtn: document.querySelector("#resetBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  resultSubhead: document.querySelector("#resultSubhead"),
  matchSummary: document.querySelector("#matchSummary"),
  output: document.querySelector("#requirementsOutput"),
  noticeArea: document.querySelector("#noticeArea")
};

// Store the original disclaimer text so we can restore it after transient notices
const ORIGINAL_NOTICE = els.noticeArea ? els.noticeArea.textContent : "";

let cameraStream = null;
let capturedImage = "";
let latestResult = null;
let mobileNetModel = null;

// Fix #3 (loadScriptOnce race condition): cache in-flight promises by src
const scriptPromises = Object.create(null);

const sampleMap = {
  "phone charger": {
    name: "Phone charger",
    notes: "Mains power supply for consumer phone. USB-C output.",
    flags: ["electrical"]
  },
  "baby toy with button battery": {
    name: "Baby toy with button battery",
    notes: "Toy marketed for infants. Includes sound module and coin cell.",
    flags: ["childProduct", "buttonBattery", "electrical"]
  },
  "sunscreen SPF 50 lotion": {
    name: "Sunscreen SPF 50 lotion",
    notes: "Primary UV protection product with SPF 50 claim.",
    flags: ["cosmetic", "therapeutic"]
  },
  "portable gas heater": {
    name: "Portable gas heater",
    notes: "Portable LPG appliance for domestic use.",
    flags: ["gas"]
  },
  "shower head": {
    name: "Shower head",
    notes: "Bathroom water fixture for retail sale.",
    flags: ["water"]
  }
};

init();

function init() {
  els.visionEndpoint.value = localStorage.getItem("visionEndpoint") || "";
  els.startCameraBtn.addEventListener("click", startCamera);
  els.captureBtn.addEventListener("click", captureFrame);
  els.imageUpload.addEventListener("change", handleUpload);
  els.form.addEventListener("submit", handleSubmit);
  els.resetBtn.addEventListener("click", resetForm);
  els.exportBtn.addEventListener("click", exportResult);
  els.visionEndpoint.addEventListener("change", () => {
    localStorage.setItem("visionEndpoint", els.visionEndpoint.value.trim());
  });
  document.querySelectorAll("[data-sample]").forEach((button) => {
    button.addEventListener("click", () => applySample(button.dataset.sample));
  });
  renderEmptyState();
  registerServiceWorker();
}

async function startCamera() {
  try {
    stopCamera();
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 960 }
      },
      audio: false
    });
    els.cameraFeed.srcObject = cameraStream;
    els.cameraFeed.dataset.active = "true";
    els.captureBtn.disabled = false;
    els.emptyCamera.hidden = true;
    els.snapshotPreview.hidden = true;
    setCameraStatus("Camera ready");
  } catch (error) {
    setCameraStatus("Camera blocked");
    showNotice(`Camera unavailable: ${friendlyError(error)}`);
  }
}

function stopCamera() {
  if (!cameraStream) return;
  cameraStream.getTracks().forEach((track) => track.stop());
  cameraStream = null;
}

function captureFrame() {
  const video = els.cameraFeed;
  if (!video.videoWidth) return;
  const canvas = els.snapshotCanvas;
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  capturedImage = canvas.toDataURL("image/jpeg", 0.86);
  els.snapshotPreview.src = capturedImage;
  els.snapshotPreview.hidden = false;
  els.cameraFeed.dataset.active = "false";
  els.emptyCamera.hidden = true;
  setCameraStatus("Captured");
}

function handleUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    capturedImage = String(reader.result || "");
    els.snapshotPreview.src = capturedImage;
    els.snapshotPreview.hidden = false;
    els.cameraFeed.dataset.active = "false";
    els.emptyCamera.hidden = true;
    setCameraStatus("Image loaded");
  };
  reader.readAsDataURL(file);
}

async function handleSubmit(event) {
  event.preventDefault();
  const context = getContext();
  if (!context.name && !capturedImage) {
    showNotice("Add a product name or capture an image before analysing.");
    els.productName.focus();
    return;
  }

  els.output.innerHTML = "";
  els.resultSubhead.textContent = "Analysing product signal";
  const vision = await identifyFromImage(context);
  const mergedContext = mergeVision(context, vision);
  const matches = rankProfiles(mergedContext).slice(0, 4);
  latestResult = { context: mergedContext, vision, matches, createdAt: new Date().toISOString() };
  renderResults(latestResult);
}

function getContext() {
  const markets = Array.from(document.querySelectorAll('input[name="market"]:checked')).map((input) => input.value);
  const flags = Array.from(document.querySelectorAll('input[name="flag"]:checked')).map((input) => input.value);
  return {
    name: els.productName.value.trim(),
    notes: els.productNotes.value.trim(),
    markets: markets.length ? markets : ["AU", "NZ"],
    flags,
    text: `${els.productName.value} ${els.productNotes.value}`.toLowerCase()
  };
}

async function identifyFromImage(context) {
  const endpoint = els.visionEndpoint.value.trim();

  // Fix #1: check barcode FIRST, before MobileNet, so it is never silently ignored
  const barcode = await detectBarcode();
  if (barcode) {
    return {
      source: "barcode",
      label: context.name || "Barcode-labelled product",
      confidence: 0.5,
      tags: inferTags("barcode labelled product")
    };
  }

  // Try on-device MobileNet when no endpoint is configured and we have an image
  if (!endpoint && capturedImage) {
    const localVision = await identifyWithMobileNet();
    if (localVision) return localVision;
  }

  // Fall back to manual/context-only when no endpoint or no image
  if (!endpoint || !capturedImage) {
    return {
      source: "manual",
      label: context.name || "Unconfirmed product",
      confidence: null,
      tags: []
    };
  }

  // Call the configured vision endpoint
  try {
    // Fix #6: downscale image before sending to keep payload small
    const imageToSend = await resizeImageForEndpoint(capturedImage, 1024);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: imageToSend,
        currentLabel: context.name,
        notes: context.notes,
        requestedOutput: {
          label: "short product category",
          confidence: "number from 0 to 1",
          tags: ["electrical", "wireless", "buttonBattery", "childProduct", "food", "cosmetic", "therapeutic", "gas", "water", "hazardous"]
        }
      })
    });
    if (!response.ok) throw new Error(`Endpoint returned ${response.status}`);
    const payload = await response.json();
    return {
      source: "vision-endpoint",
      label: String(payload.label || payload.product || context.name || "Unconfirmed product"),
      confidence: Number.isFinite(payload.confidence) ? payload.confidence : null,
      tags: Array.isArray(payload.tags) ? payload.tags : inferTags(String(payload.label || payload.product || ""))
    };
  } catch (error) {
    showNotice(`Vision endpoint did not return a result. Using local triage from confirmed details. ${friendlyError(error)}`);
    return {
      source: "manual-fallback",
      label: context.name || "Unconfirmed product",
      confidence: null,
      tags: []
    };
  }
}

// Fix #6: resize a data-URL image to max `maxPx` on its longest side before sending
function resizeImageForEndpoint(dataUrl, maxPx) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => resolve(dataUrl); // fallback: send original on error
    img.src = dataUrl;
  });
}

async function identifyWithMobileNet() {
  if (!capturedImage || !els.snapshotPreview.src) return null;
  try {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js");
    if (!window.mobilenet) return null;
    if (!mobileNetModel) mobileNetModel = await window.mobilenet.load({ version: 2, alpha: 1.0 });
    const predictions = await mobileNetModel.classify(els.snapshotPreview, 3);
    const best = predictions[0];
    if (!best) return null;
    const label = predictions.map((prediction) => prediction.className).join(", ");
    return {
      source: "on-device image model",
      label,
      confidence: best.probability,
      tags: inferTags(label)
    };
  } catch {
    return null;
  }
}

async function detectBarcode() {
  if (!capturedImage || !("BarcodeDetector" in window)) return null;
  try {
    const detector = new window.BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e", "qr_code"] });
    const image = await createImageBitmap(dataUrlToBlob(capturedImage));
    const codes = await detector.detect(image);
    return codes[0] || null;
  } catch {
    return null;
  }
}

function mergeVision(context, vision) {
  const inferredFlags = new Set(context.flags);
  [...(vision.tags || []), ...inferTags(`${vision.label || ""} ${context.text}`)].forEach((tag) => {
    if (["electrical", "wireless", "buttonBattery", "childProduct", "food", "cosmetic", "therapeutic", "gas", "water", "hazardous"].includes(tag)) {
      inferredFlags.add(tag);
    }
  });
  const label = context.name || vision.label || "";
  const text = `${label} ${context.notes} ${(vision.tags || []).join(" ")}`.toLowerCase();
  return {
    ...context,
    name: label,
    flags: Array.from(inferredFlags),
    text
  };
}

function inferTags(text) {
  const value = String(text).toLowerCase();
  const tests = [
    ["electrical", /charger|adapter|power|plug|appliance|toaster|kettle|lamp|fan|heater|vacuum|dishwasher|washing machine|dryer|electrical|electronic|modem|router|phone|laptop|computer/],
    ["wireless", /wireless|wifi|wi-fi|bluetooth|radio|transmitter|router|modem|phone|cellular|antenna|remote|nfc|rfid/],
    ["buttonBattery", /button battery|coin battery|cr2032|lr44|watch battery/],
    ["childProduct", /toy|baby|infant|toddler|child|children|kids|rattle|teether|doll|plush|cot|stroller|pram/],
    ["food", /food|drink|beverage|snack|sauce|meal|ingredient|nutrition|allergen|tea|coffee|honey|jam/],
    ["cosmetic", /cosmetic|soap|shampoo|lotion|cream|perfume|makeup|lipstick|deodorant|toothpaste|sunscreen|spf/],
    ["therapeutic", /medical|therapeutic|medicine|treat|cure|diagnos|prevent|disease|supplement|vitamin|sunscreen|spf/],
    ["gas", /gas|lpg|propane|butane|barbecue|bbq|burner|camping stove/],
    ["water", /shower|tap|faucet|toilet|lavatory|urinal|dishwasher|washing machine|water rating|wels/],
    ["hazardous", /chemical|cleaner|paint|glue|resin|hazard|flammable|corrosive|toxic/]
  ];
  return tests.filter(([, pattern]) => pattern.test(value)).map(([tag]) => tag);
}

// Fix #3 (loadScriptOnce race condition): return the same promise for concurrent callers
function loadScriptOnce(src) {
  if (scriptPromises[src]) return scriptPromises[src];
  scriptPromises[src] = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") { resolve(); return; }
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error(`Could not load ${src}`)), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.loaded = "false";
    script.onload = () => { script.dataset.loaded = "true"; resolve(); };
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(script);
  });
  return scriptPromises[src];
}

function rankProfiles(context) {
  const scored = data.profiles.map((profile) => {
    let score = profile.id === "general-consumer" ? 12 : 0;
    for (const keyword of profile.keywords || []) {
      if (context.text.includes(keyword)) score += keyword.length > 8 ? 16 : 11;
    }
    for (const flag of context.flags) {
      score += profile.flags?.[flag] || 0;
    }
    if (profile.id === "radio-emc" && context.flags.includes("wireless")) score += 10;
    if (profile.id === "sunscreen" && /spf\s*\d+|sunscreen|sunblock/.test(context.text)) score += 35;
    if (profile.id === "medical-therapeutic" && /treat|cure|diagnos|prevent|disease|therapeutic/.test(context.text)) score += 28;
    return {
      profile,
      score: Math.min(100, score)
    };
  });

  const strong = scored
    .filter((item) => item.score >= 20 || item.profile.id === "general-consumer")
    .sort((a, b) => b.score - a.score);

  // Fix #4 (rankProfiles undefined push): guard against missing general-consumer profile
  if (!strong.some((item) => item.profile.id === "general-consumer")) {
    const gc = scored.find((item) => item.profile.id === "general-consumer");
    if (gc) strong.push(gc);
  }
  return strong;
}

function renderResults(result) {
  const { context, vision, matches } = result;
  const topMatch = matches[0];
  els.resultSubhead.textContent = `${context.name || "Unconfirmed product"} · ${context.markets.join(" + ")}`;
  els.exportBtn.disabled = false;

  els.matchSummary.hidden = false;
  els.matchSummary.innerHTML = [
    tagHtml(`Detected: ${escapeHtml(vision.label || context.name || "manual")}`),
    tagHtml(`Source: ${escapeHtml(vision.source)}`),
    vision.confidence !== null ? tagHtml(`Confidence: ${Math.round(vision.confidence * 100)}%`) : tagHtml("Confidence: confirm"),
    ...matches.slice(0, 3).map((match) => tagHtml(`${escapeHtml(match.profile.title)} · ${match.score}`))
  ].join("");

  els.output.innerHTML = "";
  if (!topMatch) {
    renderEmptyState();
    return;
  }

  for (const market of context.markets) {
    const section = document.createElement("section");
    section.className = "market-block";
    const marketName = market === "AU" ? "Australia" : "New Zealand";
    section.innerHTML = `
      <div class="market-title">
        <div>
          <h2>${marketName}</h2>
          <p class="small-note">${escapeHtml(topMatch.profile.summary)}</p>
        </div>
        <span class="score-badge">Top match ${topMatch.score}</span>
      </div>
    `;

    const combined = combineMarketRequirements(matches, market);
    section.appendChild(renderRequirementGrid(combined));
    section.appendChild(renderSources(combined.sources));

    const warnings = matches.map((match) => match.profile.warning).filter(Boolean);
    if (warnings.length) {
      const note = document.createElement("div");
      note.className = "risk-note";
      note.textContent = warnings[0];
      section.appendChild(note);
    }

    els.output.appendChild(section);
  }
}

function combineMarketRequirements(matches, market) {
  const buckets = { testing: [], certification: [], registration: [], sources: [] };
  for (const match of matches) {
    const marketData = match.profile.markets?.[market];
    if (!marketData) continue;
    for (const key of ["testing", "certification", "registration"]) {
      for (const item of marketData[key] || []) addUnique(buckets[key], item);
    }
    for (const source of marketData.sources || []) addUniqueSource(buckets.sources, source);
  }
  return buckets;
}

function renderRequirementGrid(combined) {
  const grid = document.createElement("div");
  grid.className = "requirement-grid";
  grid.appendChild(renderRequirementCard("Testing", combined.testing));
  grid.appendChild(renderRequirementCard("Certification", combined.certification));
  grid.appendChild(renderRequirementCard("Registration & Labelling", combined.registration));
  return grid;
}

function renderRequirementCard(title, items) {
  const card = document.createElement("article");
  card.className = "requirement-card";
  card.innerHTML = `<h3>${title}</h3>`;
  const list = document.createElement("ul");
  for (const item of items.slice(0, 8)) {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  }
  card.appendChild(list);
  return card;
}

function renderSources(sources) {
  const list = document.createElement("div");
  list.className = "source-list";
  for (const [label, url] of sources.slice(0, 9)) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = label;
    list.appendChild(link);
  }
  return list;
}

function applySample(sampleKey) {
  const sample = sampleMap[sampleKey];
  if (!sample) return;
  els.productName.value = sample.name;
  els.productNotes.value = sample.notes;
  document.querySelectorAll('input[name="flag"]').forEach((input) => {
    input.checked = sample.flags.includes(input.value);
  });
  els.form.requestSubmit();
}

function resetForm() {
  stopCamera();
  els.cameraFeed.srcObject = null;
  els.cameraFeed.dataset.active = "false";
  els.captureBtn.disabled = true;
  els.snapshotPreview.hidden = true;
  els.snapshotPreview.removeAttribute("src");
  els.emptyCamera.hidden = false;
  capturedImage = "";
  els.form.reset();
  // Restore endpoint from storage after form.reset() clears it
  els.visionEndpoint.value = localStorage.getItem("visionEndpoint") || "";
  latestResult = null;
  els.exportBtn.disabled = true;
  setCameraStatus("Idle");
  // Restore the permanent disclaimer text
  restoreNotice();
  renderEmptyState();
}

function exportResult() {
  if (!latestResult) return;
  const result = {
    app: "ComplyLens ANZ",
    reviewedOn: data.meta.reviewedOn,
    product: latestResult.context.name,
    notes: latestResult.context.notes,
    markets: latestResult.context.markets,
    flags: latestResult.context.flags,
    matches: latestResult.matches.map((match) => ({
      id: match.profile.id,
      title: match.profile.title,
      score: match.score
    }))
  };
  const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  // Fix #8: create anchor without appending to DOM
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `complylens-${Date.now()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

function renderEmptyState() {
  els.resultSubhead.textContent = "Awaiting product signal";
  els.matchSummary.hidden = true;
  els.matchSummary.innerHTML = "";
  els.output.innerHTML = `<div class="empty-state">Results will appear here.</div>`;
}

function setCameraStatus(text) {
  els.cameraStatus.textContent = text;
}

// Fix #5: use a separate transient notice element so the permanent disclaimer is never overwritten.
// The notice fades back to the disclaimer after 8 seconds.
let noticeTimer = null;
function showNotice(message) {
  if (!els.noticeArea) return;
  els.noticeArea.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(restoreNotice, 8000);
}

function restoreNotice() {
  clearTimeout(noticeTimer);
  if (els.noticeArea) els.noticeArea.textContent = ORIGINAL_NOTICE;
}

function addUnique(list, item) {
  if (!list.includes(item)) list.push(item);
}

function addUniqueSource(list, source) {
  if (!list.some((item) => item[1] === source[1])) list.push(source);
}

function tagHtml(text) {
  return `<span class="tag">${text}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function dataUrlToBlob(dataUrl) {
  const [meta, base64] = dataUrl.split(",");
  const mime = meta.match(/:(.*?);/)?.[1] || "image/jpeg";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function friendlyError(error) {
  if (!error) return "";
  if (error.name === "NotAllowedError") return "camera permission was denied.";
  if (error.name === "NotFoundError") return "no camera was found.";
  return error.message || String(error);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
