import assert from "node:assert/strict";
import test from "node:test";
import plugin from "../main/index.js";

test("registers every bundled skill and disposes", async () => {
  const added = [];
  let disposed = false;
  const cleanup = await plugin.setup({
    skill: {
      async transform(cb) {
        cb({ add: (s) => added.push(s) });
        return { dispose: () => { disposed = true; } };
      },
    },
  });
  assert.deepEqual(added.map((s) => s.id).sort(), ["domain-modeling", "grill-me", "grilling", "init-project", "ponytail", "ponytail-review", "prototype", "research", "wayfinder", "writing-for-agents"]);
  for (const s of added) {
    assert.equal(s.autoinvoke, false);
    assert.ok(s.content.length > 0 && s.description.length > 0 && !s.content.startsWith("---"));
  }
  await cleanup();
  assert.ok(disposed);
});
