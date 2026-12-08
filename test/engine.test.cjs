"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const cases = require("../cases.js");
const engine = require("../engine.js");

test("a handover allows one to three known notes and one new answer", () => {
  const initial = engine.newSession(cases[0]);
  assert.strictEqual(engine.ask(initial, "temporary"), initial);
  assert.strictEqual(engine.finish(initial, "open", "check"), initial);
  const handover = ["photo", "fork", "log"].reduce(engine.toggleFact, initial);
  assert.deepEqual(initial.sent, []);
  assert.strictEqual(engine.toggleFact(handover, "recheck"), handover);
  assert.strictEqual(engine.toggleFact(handover, "nonexistent"), handover);
  assert.deepEqual(engine.toggleFact(handover, "fork").sent, ["photo", "log"]);
  assert.strictEqual(engine.ask(handover, "photo"), handover);
  const answered = engine.ask(handover, "recheck");
  assert.strictEqual(engine.ask(answered, "temporary"), answered);
  assert.strictEqual(engine.finish(answered, "unknown", "invalid"), answered);
  assert.strictEqual(engine.finish(answered, "unknown", "wait", true), answered);
});

for (const scenario of cases) {
  test(scenario.id + ": every allowed handover changes exactly one note on replay", () => {
    const facts = scenario.facts.map((fact) => fact.id);
    for (let mask = 1; mask < 2 ** facts.length; mask++) {
      const selected = facts.filter((_, i) => mask & (1 << i));
      if (selected.length > engine.FACT_LIMIT) continue;
      const start = selected.reduce(engine.toggleFact, engine.newSession(scenario));
      for (const question of [null, ...facts.filter((id) => !selected.includes(id))]) {
        const session = question ? engine.ask(start, question) : start;
        const first = engine.finish(session, "unknown", "proceed");
        assert.deepEqual(first.original.received, [...selected, ...(question ? [question] : [])]);
        const missing = engine.missingCritical(first, first.original);
        const extra = engine.replayFact(first);
        assert.ok(extra && !first.original.received.includes(extra.id));
        if (missing.length) assert.equal(extra.id, missing[0].id);
        const second = engine.finish(first, "open", "check", true);
        assert.deepEqual(second.replay.received, [...first.original.received, extra.id]);
        assert.strictEqual(first.original, second.original);
        assert.strictEqual(engine.finish(second, "ready", "proceed", true), second);
        assert.strictEqual(engine.ask(first, extra.id), first);
        assert.strictEqual(engine.toggleFact(first, extra.id), first);
      }
    }
  });
}
