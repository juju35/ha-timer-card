// The ha-* charter: no filled button. Buttons are outlined on a see-through face; the main action and an active one
// show by an accent outline and icon, never by a filled background.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

const rules = (sel) => [...source.matchAll(new RegExp(`(?:^|[}\\s,])${sel.replace(/[.()[\]]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "gm"))].map((m) => m[1]);
const rule = (sel) => rules(sel).join(";");

test("charter: no filled button", () => {
  assert.match(rule(".btn"), /background: transparent/);
  assert.match(rule(".btn"), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color[^)]*\) 18%, transparent\)/);
  assert.match(rule(".btn"), /border-radius: 18px/);
  assert.match(rule(".btn"), /font-size: 13px/);
  assert.match(rule(".btn"), /font-weight: 500/);
  for (const sel of [".btn.primary", ".btn.active", ".preset.on"]) {
    assert.ok(rules(sel).length, `${sel} is styled`);
    assert.doesNotMatch(rule(sel), /background/, sel);
    assert.match(rule(sel), /border-color: color-mix\(in srgb, var\([^)]*\) 60%, transparent\)/, sel);
  }
});
