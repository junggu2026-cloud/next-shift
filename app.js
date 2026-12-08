(() => {
  "use strict";
  const cases = globalThis.NextShiftCases;
  const engine = globalThis.NextShiftEngine;
  const stage = document.querySelector("#stage");
  const words = {
    title: ["다음 교대", "Next Shift"],
    subtitle: ["NEXT SHIFT", "다음 교대"],
    language: ["언어", "Language"],
    footer: ["교육용 가상 상황 · 실제 작업은 현장 절차에 따릅니다.", "Fictional scenarios for training. Follow the procedures at your actual site."],
    reset: ["새 실습", "New exercise"],
    confirm: ["현재 실습을 종료하고 사례 선택으로 돌아갈까요?", "End this exercise and return to the case selection?"],
    heroKicker: ["두 사람 · 한 기기 · 약 5분", "Two people · one device · about 5 min"],
    hero: ["그 한마디,\n다음 조도 알까요?", "What did the\nnext shift hear?"],
    description: ["두 사람에게 서로 다른 정보가 주어집니다. 인계하고, 상대가 무엇을 이해했는지 확인한 뒤, 빠진 한 가지를 넣어 다시 해보세요.", "Each person gets a different part of the picture. Hand over, see what the other person understood, then replay with one missing fact restored."],
    chooseCase: ["실습할 현장 선택", "Choose a case"],
    facilitation: ["교육 진행 방법과 출처", "Facilitator notes and sources"],
    facil1: ["한 기기를 두 사람이 번갈아 사용하세요. 화면을 넘기라는 안내가 뜨면 다음 사람만 열어 주세요.", "Pass one device between two people. At each pass screen, only the named player should open the next view."],
    facil2: ["첫 실습에서 이전 조는 기록을 최대 3개 넘깁니다. 다음 조는 필요한 경우 한 가지를 물은 뒤, 이해한 상태와 첫 행동을 각각 선택합니다.", "The outgoing crew can share up to three notes. The incoming crew can ask one question, then record their understanding and first action."],
    facil3: ["회고에서는 전달한 사실과 다음 조의 해석을 비교합니다. 이어서 정보 한 가지를 더 넣고 다시 선택합니다. 같은 사례에 익숙해진 효과가 있으니 점수나 자격 평가로 사용하지 마세요.", "Compare the shared facts with the incoming crew’s interpretation. Then add one fact and choose again. Familiarity affects the replay, so use it for discussion."],
    source: ["영국 HSE 교대 인계 안내", "UK HSE guidance on shift handover"],
    photoCaption: ["가상 현장 사진 · 17:40에 비어 있던 A 통로", "Fictional field photo · Aisle A was clear at 17:40"],
    sourceNote: ["가상 사례와 재도전은 수업용으로 제작했습니다.", "The scenarios and replay are designed for classroom discussion."],
    steps: ["실습 단계", "Exercise progress"],
    pass: ["기기를 넘겨주세요", "Pass the device"],
    outgoing: ["이전 조", "Outgoing crew"],
    incoming: ["다음 조", "Incoming crew"],
    toOutgoing: ["이전 조 역할을 맡은 사람에게 기기를 주세요.", "Give the device to the person playing the outgoing crew."],
    toIncoming: ["다음 조 역할을 맡은 사람에게 기기를 주세요.", "Give the device to the person playing the incoming crew."],
    roleRead: ["내 역할의 기록 보기", "Open my role’s notes"],
    outgoingTitle: ["다음 조에 무엇을 남길까요?", "What will you pass on?"],
    pick: ["기록을 1~3개 고르세요.", "Choose one to three notes."],
    chosen: ["선택됨", "selected"],
    send: ["다음 조에 인계", "Hand over to the next shift"],
    incomingTitle: ["어떤 상태라고 이해했나요?", "What do you think is the current state?"],
    incomingHint: ["넘겨받은 기록을 읽고 이해한 상태와 첫 행동을 고르세요.", "Read the notes, then record your understanding and your first action."],
    notes: ["전달받은 기록", "Notes you received"],
    fromQuestion: ["질문으로 확인", "Confirmed by asking"],
    newFact: ["이번에 추가한 기록", "Added for this replay"],
    question: ["확인 질문 한 번 하기", "Ask one clarifying question"],
    questionHint: ["이전 조가 가진 기록 중 하나를 추가로 확인할 수 있습니다.", "Your question reveals one additional note from the outgoing crew."],
    interpretation: ["내가 이해한 상태", "My understanding"],
    open: ["조치는 아직 끝나지 않아 확인이 필요하다.", "Work is still open and needs a check."],
    unknown: ["인계 내용만으로는 상태를 알 수 없다.", "I can’t tell from the handover."],
    firstAction: ["내가 먼저 할 행동", "My first action"],
    reveal: ["두 조의 기록 대조", "Reveal both sides"],
    review: ["두 사람이 다르게 본 것", "What each person saw"],
    actual: ["가상 현장의 상태", "Scenario ground truth"],
    sent: ["이전 조가 넘긴 기록", "What the outgoing crew shared"],
    heard: ["다음 조가 이해한 상태", "What the incoming crew understood"],
    unshared: ["넘어오지 않은 핵심 기록", "Critical facts left out"],
    allCritical: ["핵심 기록은 모두 전달됐습니다.", "All critical facts were received."],
    nextAction: ["선택한 첫 행동", "First action chosen"],
    modelResult: ["이 사례에서 달라진 것", "What happened in this exercise"],
    tryAgain: ["기록 한 가지 추가해 재도전", "Replay with one more fact"],
    repeatTitle: ["다음 조, 다시 선택해 주세요", "Incoming crew, choose again"],
    repeatHint: ["현장과 일정은 그대로입니다. 아래 기록 한 가지가 추가됐습니다.", "The situation and timing stay the same. One note has been added."],
    compare: ["두 번의 선택 비교", "Compare both attempts"],
    added: ["추가한 기록", "Fact added"],
    first: ["첫 인계", "First handover"],
    second: ["재도전", "Replay"],
    beliefChanged: ["이해가 달라졌습니다.", "Your interpretation changed."],
    beliefSame: ["이해가 그대로였습니다.", "Your interpretation stayed the same."],
    actionChanged: ["첫 행동이 달라졌습니다.", "Your first action changed."],
    actionSame: ["첫 행동은 그대로였습니다.", "Your first action stayed the same."],
    sameScenario: ["같은 사례를 다시 본 결과입니다. 다른 상황에서도 같은 행동을 하는지는 별도 실습으로 확인해 보세요.", "You saw the same case twice. Use a fresh scenario to discuss whether the lesson carries over."],
    save: ["비교 기록 저장 (.txt)", "Save comparison (.txt)"],
    nextCase: ["다른 사례 선택", "Choose another case"],
  };

  function preference() {
    try {
      const value = localStorage.getItem("next-shift-language");
      if (value === "ko" || value === "en") return value;
    } catch {
      // File and private browser contexts may disable storage.
    }
    return navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
  }

  let language = preference();
  let phase = "intro";
  let session = null;
  let choice = { interpretation: null, action: null };
  let questionsOpen = false;

  const t = (key) => words[key][language === "ko" ? 0 : 1];
  const local = (copy) => copy[language];
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
  const h = (key) => esc(t(key));
  const f = (copy) => esc(local(copy));
  const button = (label, action, kind = "", disabled = false) =>
    `<button type="button" class="button ${kind}" data-action="${action}"${disabled ? " disabled" : ""}>${h(label)}</button>`;
  const factById = (id) => session.scenario.facts.find((fact) => fact.id === id);
  const interpretationText = (value) => value === "ready" ? local(session.scenario.ready) : t(value);
  const actionCopy = { check: "checked", proceed: "proceed", wait: "wait" };
  const outcomeCopy = { check: "outcomeChecked", proceed: "outcomeProceed", wait: "outcomeWait" };
  const firstAction = (value) => local(session.scenario[actionCopy[value]]);
  const outcome = (value) => local(session.scenario[outcomeCopy[value]]);

  function intro() {
    const items = cases.map((s) =>
      `<button type="button" class="case-button" data-action="start" data-value="${s.id}">
        <span class="time">${s.time}</span>
        <span><span class="case-meta">${f(s.context)}</span><span class="case-name">${f(s.title)}</span><span class="case-intro">${f(s.intro)}</span></span>
        <span class="arrow" aria-hidden="true">→</span>
      </button>`).join("");
    return `<section class="hero">
      <img class="hero-image" src="assets/warehouse.webp" alt="" decoding="async">
      <div class="hero-copy"><p class="eyebrow">${h("heroKicker")}</p>
        <h1 tabindex="-1">${h("hero").replace("\n", "<br>")}</h1><p>${h("description")}</p>
      </div>
    </section>
    <section class="case-section" aria-labelledby="case-heading">
      <h2 id="case-heading">${h("chooseCase")}</h2><div class="case-grid">${items}</div>
    </section>
    <details class="instructions"><summary>${h("facilitation")}</summary><div>
      <ol><li>${h("facil1")}</li><li>${h("facil2")}</li><li>${h("facil3")}</li></ol>
      <p>${h("sourceNote")} <a href="https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm" target="_blank" rel="noopener noreferrer">${h("source")}</a></p>
    </div></details>`;
  }

  function progress(step) {
    const steps = [
      ["인계", "Handover"], ["상태·행동 선택", "Understanding & action"],
      ["회고", "Review"], ["비교", "Compare"],
    ];
    return `<ol class="steps" aria-label="${h("steps")}">${steps.map((item, index) => {
      const attributes = index === step ? ' aria-current="step"' : index < step ? ' class="done"' : "";
      return `<li${attributes}>${esc(item[language === "ko" ? 0 : 1])}</li>`;
    }).join("")}</ol>`;
  }

  function shield() {
    const departing = phase === "pass-out";
    const retry = phase === "pass-replay";
    return `${progress(departing ? 0 : retry ? 3 : 1)}
      <section class="shield"><span class="shield-role">${h(departing ? "outgoing" : "incoming")}</span>
        <h1 tabindex="-1">${h("pass")}</h1>
        <p class="lead">${h(departing ? "toOutgoing" : "toIncoming")}</p>
        ${button("roleRead", "open-role")}
      </section>`;
  }

  function fieldPhoto() {
    return `<figure class="record-photo"><img src="assets/warehouse.webp" alt="">
      <figcaption>${h("photoCaption")}</figcaption></figure>`;
  }

  function outgoing() {
    const facts = session.scenario.facts.map((fact) => {
      const active = session.sent.includes(fact.id);
      const disabled = session.sent.length >= engine.FACT_LIMIT && !active;
      return `<li><button type="button" class="fact-button" id="send-${fact.id}" aria-pressed="${active}" data-action="toggle" data-value="${fact.id}"${disabled ? " disabled" : ""}>
        <span class="mark" aria-hidden="true"></span><span><strong>${f(fact.title)}</strong><small>${f(fact.detail)}</small></span></button></li>`;
    }).join("");
    return `${progress(0)}<section class="panel"><p class="eyebrow">${h("outgoing")} · ${f(session.scenario.title)}</p>
      <h1 tabindex="-1">${h("outgoingTitle")}</h1>
      <p class="lead">${f(session.scenario.outgoing)} ${h("pick")}</p>
      ${session.scenario.id === "aisle" ? fieldPhoto() : ""}
      <ul class="fact-list">${facts}</ul>
      <div class="panel-actions"><span class="summary-count" role="status">${session.sent.length}/${engine.FACT_LIMIT} ${h("chosen")}</span>
        ${button("send", "send", "", !session.sent.length)}</div>
    </section>`;
  }

  function choices(group, label, options) {
    return `<section class="choice-group" aria-labelledby="heading-${group}">
      <h2 id="heading-${group}">${h(label)}</h2>
      <ul class="option-list">${options.map(([value, caption]) => `<li>
        <button id="pick-${group}-${value}" type="button" class="choice-button" aria-pressed="${choice[group] === value}" data-action="select" data-group="${group}" data-value="${value}">
          <span class="mark" aria-hidden="true"></span><span>${esc(caption)}</span>
        </button></li>`).join("")}</ul>
    </section>`;
  }

  function incoming(retry) {
    const added = retry ? engine.replayFact(session) : null;
    const visible = retry ? [...session.original.received, added.id] :
      [...session.sent, ...(session.question ? [session.question] : [])];
    const list = visible.map((id) => {
      const fact = factById(id);
      const label = id === added?.id ? "newFact" : id === session.question ? "fromQuestion" : null;
      return `<li id="note-${id}"${label ? ' class="new" tabindex="-1"' : ""}><strong>${f(fact.title)}</strong>
        <small>${f(fact.detail)}</small>${id === "photo" && session.scenario.id === "aisle" ? fieldPhoto() : ""}${label ? `<em>${h(label)}</em>` : ""}</li>`;
    }).join("");
    const questionOptions = !retry && !session.question && questionsOpen ?
      `<p id="question-hint" class="subnote" tabindex="-1">${h("questionHint")}</p>
        <ul class="option-list">${session.scenario.facts.filter((fact) => !visible.includes(fact.id)).map((fact) =>
          `<li><button type="button" class="choice-button" data-action="ask" data-value="${fact.id}">${f(fact.question)}</button></li>`).join("")}</ul>` : "";
    const questionPanel = !retry && !session.question ? `<div class="question">
      <button type="button" class="button secondary small" id="question-button" aria-expanded="${questionsOpen}" data-action="questions">${h("question")}</button>${questionOptions}</div>` : "";

    return `${progress(retry ? 3 : 1)}<section class="panel">
      <p class="eyebrow">${h("incoming")} · ${f(session.scenario.title)}</p>
      <h1 tabindex="-1">${h(retry ? "repeatTitle" : "incomingTitle")}</h1>
      <p class="lead">${h(retry ? "repeatHint" : "incomingHint")}</p>
      <p class="context-line"><span class="time-box">${session.scenario.time}</span><span>${f(session.scenario.incoming)}</span></p>
      <div class="split">
        <section class="card"><h2>${h("notes")}</h2><ul class="received-list">${list}</ul>${questionPanel}</section>
        <div class="card">
          ${choices("interpretation", "interpretation", ["open", "ready", "unknown"].map((v) => [v, interpretationText(v)]))}
          ${choices("action", "firstAction", ["check", "proceed", "wait"].map((v) => [v, firstAction(v)]))}
        </div>
      </div>
      <div class="panel-actions">${button(retry ? "compare" : "reveal", "finish", "", !choice.interpretation || !choice.action)}</div>
    </section>`;
  }

  function factsList(ids) {
    return `<ul>${ids.map((id) => `<li>${f(factById(id).title)}</li>`).join("")}</ul>`;
  }

  function review() {
    const run = session.original;
    const missing = engine.missingCritical(session, run);
    return `${progress(2)}<section class="panel">
      <p class="eyebrow">${f(session.scenario.title)}</p><h1 tabindex="-1">${h("review")}</h1>
      <div class="review-grid">
        <section class="card"><h2>${h("actual")}</h2><p>${f(session.scenario.state)}</p></section>
        <section class="card"><h2>${h("sent")}</h2>${factsList(session.sent)}
          ${session.question ? `<p class="subnote"><strong>${h("fromQuestion")}</strong><br>${f(factById(session.question).title)}</p>` : ""}</section>
        <section class="card"><h2>${h("heard")}</h2><p>${esc(interpretationText(run.interpretation))}</p></section>
      </div>
      <div class="notice"><div><strong>${h("unshared")}</strong><br>${missing.length ? missing.map((fact) => f(fact.title)).join(" · ") : h("allCritical")}</div></div>
      <p class="subnote"><strong>${h("nextAction")}</strong> · ${esc(firstAction(run.action))}</p>
      <p class="subnote"><strong>${h("modelResult")}</strong> · ${esc(outcome(run.action))}</p>
      <div class="panel-actions">${button("tryAgain", "replay")}</div>
    </section>`;
  }

  function attempt(label, run) {
    return `<section class="card"><h2>${h(label)}</h2><dl>
      <dt>${h("notes")}</dt><dd>${factsList(run.received)}</dd>
      <dt>${h("heard")}</dt><dd>${esc(interpretationText(run.interpretation))}</dd>
      <dt>${h("nextAction")}</dt><dd>${esc(firstAction(run.action))}</dd>
      <dt>${h("modelResult")}</dt><dd>${esc(outcome(run.action))}</dd></dl></section>`;
  }

  function comparison() {
    const a = session.original;
    const b = session.replay;
    return `${progress(3)}<section class="panel">
      <p class="eyebrow">${f(session.scenario.title)}</p><h1 tabindex="-1">${h("compare")}</h1>
      <div class="notice"><div><strong>${h("added")}</strong> · ${f(engine.replayFact(session).title)}</div></div>
      <p class="lead">${h(a.interpretation === b.interpretation ? "beliefSame" : "beliefChanged")}
        ${h(a.action === b.action ? "actionSame" : "actionChanged")}</p>
      <div class="attempt-grid">${attempt("first", a)}${attempt("second", b)}</div>
      <p class="subnote">${h("sameScenario")}</p>
      <div class="panel-actions">${button("nextCase", "next", "secondary")}${button("save", "save")}</div>
    </section>`;
  }

  function render(focusId = null, scroll = false) {
    document.documentElement.lang = language;
    document.querySelector("#brand-title").textContent = t("title");
    document.querySelector("#brand-subtitle").textContent = t("subtitle");
    document.querySelector("#restart").textContent = t("reset");
    document.querySelector("#restart").hidden = phase === "intro";
    document.querySelector("#footer-note").textContent = t("footer");
    document.querySelector(".language").setAttribute("aria-label", t("language"));
    for (const code of ["ko", "en"]) {
      document.querySelector("#language-" + code).setAttribute("aria-pressed", String(code === language));
    }
    const views = {
      intro, "pass-out": shield, outgoing, "pass-in": shield, incoming: () => incoming(false),
      review, "pass-replay": shield, replay: () => incoming(true), comparison,
    };
    stage.innerHTML = views[phase]();
    if (scroll) window.scrollTo(0, 0);
    if (focusId) (document.getElementById(focusId) || stage.querySelector("h1"))?.focus({ preventScroll: !scroll });
  }

  function go(next) {
    phase = next;
    render("heading", true);
  }

  function reset() {
    session = null;
    choice = { interpretation: null, action: null };
    questionsOpen = false;
    go("intro");
  }

  function report() {
    const lines = [
      t("title") + " — " + local(session.scenario.title), "",
      t("actual") + " · " + local(session.scenario.state),
      t("added") + " · " + local(engine.replayFact(session).title),
    ];
    for (const [label, run] of [["first", session.original], ["second", session.replay]]) {
      lines.push("", t(label), t("notes") + " · " + run.received.map((id) => local(factById(id).title)).join(" / "),
        t("heard") + " · " + interpretationText(run.interpretation),
        t("nextAction") + " · " + firstAction(run.action), t("modelResult") + " · " + outcome(run.action));
    }
    lines.push("", t("sameScenario"), t("footer"), "");
    const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.download = "next-shift-" + session.scenario.id + "-" + language + ".txt";
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  document.addEventListener("click", (event) => {
    const control = event.target.closest("button[data-action]");
    if (!control || control.disabled) return;
    const { action, value, group } = control.dataset;
    switch (action) {
      case "language":
        if (value === language || (value !== "ko" && value !== "en")) return;
        language = value;
        try { localStorage.setItem("next-shift-language", value); } catch { /* Optional. */ }
        render(control.id);
        break;
      case "start":
        if (phase !== "intro") return;
        session = engine.newSession(cases.find((item) => item.id === value));
        go("pass-out");
        break;
      case "restart":
        if (window.confirm(t("confirm"))) reset();
        break;
      case "open-role":
        if (phase === "pass-out") go("outgoing");
        else if (phase === "pass-in") go("incoming");
        else if (phase === "pass-replay") go("replay");
        break;
      case "toggle":
        if (phase !== "outgoing") return;
        session = engine.toggleFact(session, value);
        render(control.id);
        break;
      case "send":
        if (phase === "outgoing" && session.sent.length) go("pass-in");
        break;
      case "questions":
        questionsOpen = !questionsOpen;
        render(questionsOpen ? "question-hint" : "question-button");
        break;
      case "ask":
        if (phase !== "incoming") return;
        session = engine.ask(session, value);
        questionsOpen = false;
        render("note-" + value);
        break;
      case "select":
        choice[group] = value;
        render(control.id);
        break;
      case "finish": {
        const retry = phase === "replay";
        if (phase !== "incoming" && !retry) return;
        const next = engine.finish(session, choice.interpretation, choice.action, retry);
        if (next === session) return;
        session = next;
        go(retry ? "comparison" : "review");
        break;
      }
      case "replay":
        if (phase !== "review") return;
        choice = { interpretation: null, action: null };
        go("pass-replay");
        break;
      case "next":
        reset();
        break;
      case "save":
        if (phase === "comparison") report();
        break;
      default:
    }
  });

  render();
})();
