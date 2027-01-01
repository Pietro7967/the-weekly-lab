"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function node() {
  return {
    children: [],
    addEventListener(type, callback) { this[type] = callback; },
    append(...children) { this.children.push(...children); },
    setAttribute() {},
    replaceWith(replacement) { this.replacement = replacement; }
  };
}
const context = vm.createContext({
  document: { createElement: node, querySelector: node },
  fetch: () => new Promise(() => {}),
  console
});
vm.runInContext(fs.readFileSync("app.js", "utf8"), context);
const edition = {
  fileName: "The_Weekly_Lab_Ed_01_2027-01-01.pdf",
  titolo: "Edizione 01",
  copertinaAutomatica: "The_Weekly_Lab_Ed_01_2027-01-01_post.jpg"
};
context.edition = edition;
const cover = vm.runInContext("createCover(edition)", context);
assert.equal(cover.className, "feature-cover");
assert.equal(cover.children[0].src, "./edizioni/The_Weekly_Lab_Ed_01_2027-01-01_post.jpg");
assert.equal(cover.children[0].alt, "Immagine di copertina: Edizione 01");
cover.children[0].error();
assert.equal(cover.replacement.className, "feature-art");
edition.copertinaAutomatica = "../unrelated.jpg";
assert.equal(vm.runInContext("createCover(edition)", context).className, "feature-art");
delete edition.copertinaAutomatica;
assert.equal(vm.runInContext("createCover(edition)", context).className, "feature-art");
