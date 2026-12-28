import { test } from "node:test";
import assert from "node:assert/strict";
import { demoOrder, sortByDemoOrder } from "./demo-order.ts";
import { appUrls } from "./app-urls.ts";
import fr from "../dictionaries/fr.json" with { type: "json" };
import en from "../dictionaries/en.json" with { type: "json" };

const sorted = (list: readonly string[]) => [...list].sort();

test("demoOrder : 10 slugs, sans doublon", () => {
  assert.equal(demoOrder.length, 10);
  assert.equal(new Set(demoOrder).size, demoOrder.length);
});

test("demoOrder couvre exactement les démos de appUrls", () => {
  assert.deepEqual(sorted(demoOrder), sorted(Object.keys(appUrls)));
});

test("demoOrder couvre exactement useCases.projects en fr et en en", () => {
  assert.deepEqual(sorted(demoOrder), sorted(Object.keys(fr.useCases.projects)));
  assert.deepEqual(sorted(demoOrder), sorted(Object.keys(en.useCases.projects)));
});

test("sortByDemoOrder renvoie l'ordre cible", () => {
  const entries = Object.entries(fr.useCases.projects);
  assert.deepEqual(
    sortByDemoOrder(entries).map(([slug]) => slug),
    ["assurconseil", "fraud", "mask", "namu", "lexguard", "dvf", "agap", "verifid", "sirene", "comex"],
  );
});

test("sortByDemoOrder place un slug inconnu en fin", () => {
  const out = sortByDemoOrder([["inconnu", 0], ["comex", 1], ["assurconseil", 2]]);
  assert.deepEqual(out.map(([slug]) => slug), ["assurconseil", "comex", "inconnu"]);
});
