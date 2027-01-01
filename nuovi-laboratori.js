"use strict";

(() => {
  const control = document.querySelector("#control");
  const selected = document.querySelector("#selected");
  const primary = document.querySelector("#primary-result");
  const secondary = document.querySelector("#secondary-result");
  const visual = document.querySelector("#visual-result");
  const detail = document.querySelector("#experiment-detail");
  const format = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 2 });
  const show = (value) => format.format(value);

  function update() {
    const value = Number(control.value);
    let first;
    let second;
    let extra = "";
    switch (document.body.dataset.experiment) {
      case "orbita": {
        const period = Math.sqrt(value ** 3);
        selected.textContent = `${show(value)} UA`;
        first = `${show(period)} ${period === 1 ? "anno" : "anni"}`;
        second = `${show(29.78 / Math.sqrt(value))} km/s`;
        break;
      }
      case "decadimento": {
        const remaining = 100 * 2 ** (-value / 5);
        selected.textContent = `${show(value)} giorni`;
        first = `${show(remaining)}%`;
        second = `${show(100 - remaining)}%`;
        break;
      }
      case "enzimi":
        selected.textContent = `${show(value)} mmol/L`;
        first = `${show(100 * value / (2 + value))} unità/s`;
        second = `${show(100 * value / (2 + value))}%`;
        break;
      case "gas":
        selected.textContent = `${show(value)} K`;
        first = `${show(10 * value / 300)} L`;
        second = `${show(value - 273.15)} °C`;
        break;
      case "sismiche":
        selected.textContent = `${show(value)} km`;
        first = `${show(value / 6)} s`;
        second = `${show(value / 3.5)} s`;
        extra = `Ritardo S rispetto a P: ${show(value / 3.5 - value / 6)} s.`;
        break;
      case "pixel":
        selected.textContent = `${show(value)} bit/canale`;
        first = `${show(2 ** value)} livelli`;
        second = `${show((2 ** value) ** 3)} colori`;
        break;
      default:
        throw new Error("Esperimento non riconosciuto.");
    }
    primary.textContent = first;
    secondary.textContent = second;
    visual.textContent = first;
    detail.textContent = extra;
  }

  control.addEventListener("input", update);
  update();
})();
