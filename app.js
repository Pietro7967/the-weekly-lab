"use strict";

const latest = document.querySelector("#latest");
const archive = document.querySelector("#archive");
const archiveCount = document.querySelector("#archive-count");
const search = document.querySelector("#search");
const year = document.querySelector("#year");
const reader = document.querySelector("#reader");
const frame = document.querySelector("#pdf-frame");
const readerTitle = document.querySelector("#reader-title");
const openPdf = document.querySelector("#open-pdf");
let previousEditions = [];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  }).format(new Date(`${date}T00:00:00Z`));
}

function pdfPath(edition) {
  return `./edizioni/${encodeURIComponent(edition.fileName)}`;
}

function createMeta(edition) {
  const meta = element("div", "issue-meta");
  [`N. ${edition.numero}`, formatDate(edition.data), edition.annoEditoriale]
    .filter(Boolean)
    .forEach((value) => meta.append(element("span", "", value)));
  return meta;
}

function createSummary(edition) {
  const list = element("ul", "summary");
  summaryFor(edition).forEach((item) => list.append(element("li", "", item)));
  return list;
}

function summaryFor(edition) {
  return edition.sommario?.length ? edition.sommario : (edition.sommarioAutomatico || []);
}

function createActions(edition) {
  const container = element("div");
  if (edition.disponibile === false) {
    container.append(element("p", "availability", "Edizione di esempio: PDF non ancora disponibile."));
    return container;
  }
  const actions = element("div", "actions");
  const preview = element("button", "button", "Leggi anteprima ↗");
  preview.type = "button";
  preview.addEventListener("click", () => {
    readerTitle.textContent = edition.titolo;
    frame.src = pdfPath(edition);
    openPdf.href = pdfPath(edition);
    reader.showModal();
  });
  const download = element("a", "button secondary", "Scarica PDF ↓");
  download.href = pdfPath(edition);
  download.download = edition.fileName;
  actions.append(preview, download);
  container.append(actions);
  return container;
}

function createArt() {
  const art = element("div", "feature-art");
  art.setAttribute("aria-hidden", "true");
  art.innerHTML = `<span class="art-index">Fig. 01 / Osservare</span>
    <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="115" stroke="#718863" stroke-width="1"/>
      <circle cx="200" cy="200" r="77" stroke="#718863" stroke-width="1"/>
      <circle cx="200" cy="200" r="38" fill="#728763"/>
      <ellipse cx="200" cy="200" rx="165" ry="70" transform="rotate(-35 200 200)" stroke="#718863" stroke-width="1"/>
      <ellipse cx="200" cy="200" rx="165" ry="70" transform="rotate(35 200 200)" stroke="#718863" stroke-width="1"/>
      <path d="M200 25V375M25 200H375" stroke="#718863" stroke-width=".6" stroke-dasharray="3 7"/>
      <circle cx="309" cy="101" r="5" fill="#536d47"/>
      <circle cx="84" cy="237" r="4" fill="#536d47"/>
    </svg><span class="art-label">La curiosità è un metodo</span>`;
  return art;
}

function createCover(edition) {
  const expectedStem = edition.fileName.slice(0, -4) + "_post";
  const name = edition.copertinaAutomatica;
  if (typeof name !== "string" ||
      ![".jpg", ".jpeg", ".png", ".webp"].some((ext) => name === expectedStem + ext)) {
    return createArt();
  }
  const cover = element("div", "feature-cover");
  const image = element("img", "cover-image");
  image.alt = `Immagine di copertina: ${edition.titolo}`;
  image.addEventListener("error", () => cover.replaceWith(createArt()), { once: true });
  image.src = `./edizioni/${encodeURIComponent(name)}`;
  cover.append(image);
  return cover;
}

function renderLatest(edition) {
  latest.replaceChildren();
  if (!edition) {
    latest.append(element("p", "status", "Non ci sono ancora edizioni pubblicate."));
    return;
  }
  const card = element("article", "feature");
  const content = element("div", "feature-content");
  content.append(createMeta(edition), element("h3", "", edition.titolo));
  if (summaryFor(edition).length) {
    content.append(element("p", "feature-description", "In questo numero"), createSummary(edition));
  }
  content.append(createActions(edition));
  card.append(content, createCover(edition));
  latest.append(card);
}

function renderArchive() {
  const query = search.value.trim().toLocaleLowerCase("it");
  const selectedYear = year.value;
  const filtered = previousEditions.filter((edition) => {
    const text = [edition.numero, edition.titolo, edition.annoEditoriale, ...summaryFor(edition)]
      .filter(Boolean).join(" ").toLocaleLowerCase("it");
    return (!selectedYear || edition.data.startsWith(`${selectedYear}-`)) && (!query || text.includes(query));
  });
  archive.replaceChildren();
  archiveCount.textContent = `${filtered.length} ${filtered.length === 1 ? "edizione" : "edizioni"}`;
  if (!filtered.length) {
    archive.append(element("p", "status", previousEditions.length
      ? "Nessuna edizione corrisponde alla ricerca."
      : "Le prossime edizioni troveranno posto qui."));
    return;
  }
  filtered.forEach((edition) => {
    const card = element("article", "archive-card");
    card.append(createMeta(edition), element("h3", "", edition.titolo));
    if (summaryFor(edition).length) card.append(createSummary(edition));
    card.append(createActions(edition));
    archive.append(card);
  });
}

function validateEdition(edition) {
  const match = typeof edition.fileName === "string" &&
    /^The_Weekly_Lab_Ed_(\d+)_(\d{4}-\d{2}-\d{2})\.pdf$/.exec(edition.fileName);
  const date = typeof edition.data === "string" ? new Date(`${edition.data}T00:00:00Z`) : new Date(NaN);
  return match && match[1] === edition.numero && match[2] === edition.data &&
    !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === edition.data &&
    typeof edition.titolo === "string" &&
    (edition.annoEditoriale === undefined || typeof edition.annoEditoriale === "string") &&
    (edition.sommario === undefined || (Array.isArray(edition.sommario) && edition.sommario.every((item) => typeof item === "string"))) &&
    (edition.sommarioAutomatico === undefined || (Array.isArray(edition.sommarioAutomatico) && edition.sommarioAutomatico.every((item) => typeof item === "string")));
}

async function loadEditions() {
  try {
    const response = await fetch("./edizioni.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.edizioni) || !data.edizioni.every(validateEdition)) {
      throw new Error("Il formato di edizioni.json non è valido.");
    }
    const editions = data.edizioni.slice().sort((a, b) =>
      b.data.localeCompare(a.data) || b.numero.localeCompare(a.numero, "it", { numeric: true }));
    renderLatest(editions[0]);
    previousEditions = editions.slice(1);
    [...new Set(previousEditions.map((edition) => edition.data.slice(0, 4)))]
      .sort((a, b) => b.localeCompare(a))
      .forEach((value) => year.add(new Option(value, value)));
    renderArchive();
  } catch (error) {
    console.error("Impossibile caricare le edizioni:", error);
    latest.replaceChildren(element("p", "status", "Impossibile caricare le edizioni. Riprova più tardi."));
    archive.replaceChildren(element("p", "status", "Archivio non disponibile."));
    archiveCount.textContent = "Archivio non disponibile";
    search.disabled = true;
    year.disabled = true;
  }
}

search.addEventListener("input", renderArchive);
year.addEventListener("change", renderArchive);
document.querySelector("#close-reader").addEventListener("click", () => reader.close());
reader.addEventListener("close", () => {
  frame.removeAttribute("src");
});
loadEditions();
