"use strict";

(() => {
  const container = document.querySelector("#recent-editions");

  function validEdition(edition) {
    if (!edition || typeof edition.fileName !== "string" || typeof edition.titolo !== "string") return false;
    const match = /^The_Weekly_Lab_Ed_(\d+)_(\d{4}-\d{2}-\d{2})\.pdf$/.exec(edition.fileName);
    if (!match || match[1] !== edition.numero || match[2] !== edition.data) return false;
    const date = new Date(`${edition.data}T00:00:00Z`);
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === edition.data;
  }

  async function loadRecentEditions() {
    try {
      const response = await fetch("./edizioni.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const catalog = await response.json();
      if (!Array.isArray(catalog.edizioni) || !catalog.edizioni.every(validEdition)) {
        throw new Error("Il formato di edizioni.json non è valido.");
      }
      const editions = catalog.edizioni.slice().sort((a, b) =>
        b.data.localeCompare(a.data) || b.numero.localeCompare(a.numero, "it", { numeric: true })
      ).slice(0, 10);
      container.replaceChildren();
      if (!editions.length) {
        const status = document.createElement("p");
        status.className = "sidebar-status";
        status.textContent = "Non ci sono ancora edizioni pubblicate.";
        container.append(status);
        return;
      }
      const list = document.createElement("ol");
      list.className = "sidebar-editions";
      const formatter = new Intl.DateTimeFormat("it-IT", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
      });
      editions.forEach((edition) => {
        const item = document.createElement("li");
        const date = document.createElement("time");
        date.dateTime = edition.data;
        date.textContent = formatter.format(new Date(`${edition.data}T00:00:00Z`));
        item.append(date);
        const title = document.createElement(edition.disponibile === false ? "span" : "a");
        title.textContent = edition.titolo;
        if (edition.disponibile !== false) {
          title.href = `./edizioni/${encodeURIComponent(edition.fileName)}`;
          title.setAttribute("aria-label", `${edition.titolo} — apri PDF`);
        }
        item.append(title);
        if (edition.disponibile === false) {
          const note = document.createElement("span");
          note.className = "sidebar-status";
          note.textContent = "PDF non disponibile";
          item.append(note);
        }
        list.append(item);
      });
      container.append(list);
    } catch (error) {
      console.error("Impossibile caricare le edizioni nella barra laterale:", error);
      const status = document.createElement("p");
      status.className = "sidebar-status";
      status.textContent = "Impossibile caricare le edizioni. Riprova più tardi.";
      container.replaceChildren(status);
    }
  }

  loadRecentEditions();
})();
