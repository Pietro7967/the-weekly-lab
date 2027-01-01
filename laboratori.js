"use strict";

const growth = document.querySelector("#growth");
const water = document.querySelector("#water");
const integer = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 2 });
const concentrationFormat = new Intl.NumberFormat("it-IT", { maximumSignificantDigits: 3 });

function populationAt(year, rate) {
  return 1000 / (1 + 9 * Math.exp(-rate * year));
}

function updatePopulation() {
  const rate = Number(growth.value);
  document.querySelector("#growth-value").textContent = decimal.format(rate);
  document.querySelector("#population-result").textContent = integer.format(populationAt(10, rate));
  const points = Array.from({ length: 101 }, (_, index) => {
    const year = index / 10;
    const x = 35 + (year / 10) * 275;
    const y = 180 - (populationAt(year, rate) / 1000) * 170;
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  document.querySelector("#population-curve").setAttribute("d", points.join(" "));
}

function updateDilution() {
  const addedWater = Number(water.value);
  const volume = 10 + addedWater;
  const concentration = 0.01 * 10 / volume;
  const ph = -Math.log10(concentration);
  document.querySelector("#water-value").textContent = `${integer.format(addedWater)} mL`;
  document.querySelector("#final-volume").textContent = `${integer.format(volume)} mL`;
  document.querySelector("#concentration").textContent = `${concentrationFormat.format(concentration)} mol/L`;
  document.querySelector("#ph-result").textContent = decimal.format(ph);
  document.querySelector("#ph-visual-value").textContent = decimal.format(ph);
}

if (growth) {
  growth.addEventListener("input", updatePopulation);
  updatePopulation();
}
if (water) {
  water.addEventListener("input", updateDilution);
  updateDilution();
}
