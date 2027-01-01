"use strict";

(() => {
  const control = document.querySelector("#control");
  const selected = document.querySelector("#selected");
  const primary = document.querySelector("#primary-result");
  const secondary = document.querySelector("#secondary-result");
  const visual = document.querySelector("#visual-result");
  const detail = document.querySelector("#experiment-detail");
  const number = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 2 });
  const integer = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 });

  function update() {
    const value = Number(control.value);
    let first;
    let second;
    let extra = "";

    switch (document.body.dataset.experiment) {
      case "pendolo": {
        const period = 2 * Math.PI * Math.sqrt(value / 9.81);
        selected.textContent = `${number.format(value)} m`;
        first = `${number.format(period)} s`;
        second = `${number.format(1 / period)} Hz`;
        break;
      }
      case "onde":
        selected.textContent = `${integer.format(value)} Hz`;
        first = `${number.format(343 / value)} m`;
        second = `${number.format(1000 / value)} ms`;
        break;
      case "genetica": {
        const q = 1 - value;
        selected.textContent = number.format(value);
        first = `${number.format(100 * value * value)}%`;
        second = `${number.format(200 * value * q)}%`;
        extra = `Frequenza attesa di aa: ${number.format(100 * q * q)}%.`;
        break;
      }
      case "luce": {
        const absorbance = value;
        selected.textContent = `${number.format(value)} mmol/L`;
        first = number.format(absorbance);
        second = `${number.format(100 * 10 ** -absorbance)}%`;
        break;
      }
      case "terremoti":
        selected.textContent = number.format(value);
        first = `${number.format(10 ** (1.5 * value))} ${value === 0 ? "volta" : "volte"}`;
        second = `${number.format(10 ** value)} ${value === 0 ? "volta" : "volte"}`;
        break;
      case "ricerca": {
        let low = 1;
        let high = 100;
        const visited = [];
        while (low <= high) {
          const middle = Math.floor((low + high) / 2);
          visited.push(middle);
          if (middle === value) break;
          if (middle < value) low = middle + 1;
          else high = middle - 1;
        }
        selected.textContent = integer.format(value);
        first = integer.format(visited.length);
        second = integer.format(value);
        extra = `Valori esaminati: ${visited.map((item) => integer.format(item)).join(" → ")}.`;
        break;
      }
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
