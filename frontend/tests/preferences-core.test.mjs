import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULT_LOCALE,
  DEFAULT_THINKING_EFFORT,
  MODEL_ID,
  parseStoredEffort,
  parseStoredLocale,
  resolveTheme,
  THINKING_EFFORTS,
} from "../src/lib/preferences-core.ts";

test("model id and effort list are fixed", () => {
  assert.equal(MODEL_ID, "gpt-6-luna");
  assert.deepEqual([...THINKING_EFFORTS], [
    "none",
    "low",
    "medium",
    "high",
    "xhigh",
    "max",
  ]);
  assert.equal(DEFAULT_THINKING_EFFORT, "low");
});

test("parseStoredLocale accepts supported values and falls back", () => {
  assert.equal(parseStoredLocale("en"), "en");
  assert.equal(parseStoredLocale("id"), "id");
  assert.equal(parseStoredLocale("fr"), "id");
  assert.equal(parseStoredLocale(null), DEFAULT_LOCALE);
});

test("parseStoredEffort accepts supported values and falls back", () => {
  for (const effort of THINKING_EFFORTS) {
    assert.equal(parseStoredEffort(effort), effort);
  }
  assert.equal(parseStoredEffort("ultra"), "low");
  assert.equal(parseStoredEffort(""), "low");
  assert.equal(parseStoredEffort(null), "low");
});

test("resolveTheme prefers stored value then system preference", () => {
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme(null, true), "dark");
  assert.equal(resolveTheme(null, false), "light");
  assert.equal(resolveTheme("invalid", true), "dark");
});
