"use strict";

const speed = document.querySelector("#speed");
const speedValue = document.querySelector("#speed-value");
const shipTime = document.querySelector("#ship-time");
const gammaValue = document.querySelector("#gamma");
const formatter = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 2 });

function updateExperiment() {
  const fraction = Number(speed.value) / 100;
  const factor = Math.sqrt(1 - fraction * fraction);
  speedValue.textContent = `${formatter.format(Number(speed.value))}%`;
  shipTime.textContent = `${formatter.format(10 * factor)} anni`;
  gammaValue.textContent = formatter.format(1 / factor);
}

speed.addEventListener("input", updateExperiment);
updateExperiment();
