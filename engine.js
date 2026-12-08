(() => {
  "use strict";

  const FACT_LIMIT = 3;
  const INTERPRETATIONS = ["open", "ready", "unknown"];
  const ACTIONS = ["check", "proceed", "wait"];

  function newSession(scenario) {
    if (scenario.facts.length < FACT_LIMIT + 2) throw new Error("A case needs at least five facts.");
    return { scenario, sent: [], question: null, original: null, replay: null };
  }

  function toggleFact(session, id) {
    if (session.original || !session.scenario.facts.some((fact) => fact.id === id)) return session;
    if (session.sent.includes(id)) {
      return { ...session, sent: session.sent.filter((item) => item !== id) };
    }
    if (session.sent.length === FACT_LIMIT) return session;
    return { ...session, sent: [...session.sent, id] };
  }

  function ask(session, id) {
    if (!session.sent.length || session.original || session.question || session.sent.includes(id)) return session;
    if (!session.scenario.facts.some((fact) => fact.id === id)) return session;
    return { ...session, question: id };
  }

  function replayFact(session) {
    const received = session.original?.received || [];
    const missing = session.scenario.facts.filter((fact) => !received.includes(fact.id));
    return missing.find((fact) => fact.critical) || missing[0];
  }

  function finish(session, interpretation, action, replay = false) {
    if (!session.sent.length || !INTERPRETATIONS.includes(interpretation) || !ACTIONS.includes(action)) {
      return session;
    }
    if (replay ? (!session.original || session.replay) : session.original) return session;
    const received = replay ? [...session.original.received, replayFact(session).id] :
      [...session.sent, ...(session.question ? [session.question] : [])];
    const step = { interpretation, action, received };
    return replay ? { ...session, replay: step } : { ...session, original: step };
  }

  function missingCritical(session, attempt) {
    return session.scenario.facts.filter((fact) => fact.critical && !attempt.received.includes(fact.id));
  }

  const api = { FACT_LIMIT, newSession, toggleFact, ask, replayFact, finish, missingCritical };
  if (typeof module === "object" && module.exports) module.exports = api;
  else globalThis.NextShiftEngine = api;
})();
