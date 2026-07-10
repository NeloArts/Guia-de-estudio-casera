/**
 * game.js — Lógica del "Laboratorio de la Unidad 2".
 * Cada estación es una función independiente: render<Nombre>(container, onComplete).
 * onComplete() se llama cuando el usuario termina la estación con éxito.
 */

// ---------------------------------------------------------------------------
// Helpers genéricos
// ---------------------------------------------------------------------------
function el(tag, opts = {}) {
  const e = document.createElement(tag);
  if (opts.className) e.className = opts.className;
  if (opts.text !== undefined) e.textContent = opts.text;
  if (opts.html !== undefined) e.innerHTML = opts.html;
  return e;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ---------------------------------------------------------------------------
// Estado global de progreso
// ---------------------------------------------------------------------------
const completed = new Set();
const journalUnlocked = new Set();

// ---------------------------------------------------------------------------
// Estación: Método Científico
// ---------------------------------------------------------------------------
function renderMetodo(container, onComplete) {
  const pool = shuffle(METHOD_STEPS.slice());
  const placed = new Array(5).fill(null);

  container.innerHTML = "";
  container.appendChild(el("p", { text: "Tocá las tarjetas en el orden que creas correcto. Se van acomodando en los casilleros 1 a 5." }));
  const poolWrap = el("div", { className: "pool" });
  const slotsWrap = el("div", { className: "slots" });
  container.appendChild(poolWrap);
  container.appendChild(slotsWrap);
  const actions = el("div", { className: "btn-row" });
  const checkBtn = el("button", { className: "btn", text: "Verificar orden" });
  const resetBtn = el("button", { className: "btn btn-outline", text: "Reiniciar" });
  actions.append(checkBtn, resetBtn);
  container.appendChild(actions);
  const resultBox = el("div", {});
  container.appendChild(resultBox);

  function renderPool() {
    poolWrap.innerHTML = "";
    pool.forEach((step) => {
      const isPlaced = placed.includes(step);
      const card = el("div", { className: "method-card" + (isPlaced ? " placed" : ""), text: step.label });
      if (!isPlaced) {
        card.onclick = () => {
          const idx = placed.findIndex((s) => s === null);
          if (idx === -1) return;
          placed[idx] = step;
          renderAll();
        };
      }
      poolWrap.appendChild(card);
    });
  }

  function renderSlots() {
    slotsWrap.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const step = placed[i];
      const slot = el("div", { className: "slot" + (step ? " filled" : "") });
      slot.appendChild(el("span", { className: "n", text: (i + 1) + "." }));
      slot.appendChild(document.createTextNode(step ? step.label : "Tocá una tarjeta para colocarla acá"));
      if (step) slot.onclick = () => { placed[i] = null; renderAll(); };
      slotsWrap.appendChild(slot);
    }
  }

  function renderAll() { renderPool(); renderSlots(); resultBox.innerHTML = ""; }
  renderAll();

  checkBtn.onclick = () => {
    if (placed.includes(null)) {
      resultBox.innerHTML = "";
      resultBox.appendChild(el("p", { text: "Te faltan tarjetas por colocar." }));
      return;
    }
    let allOk = true;
    const slotEls = slotsWrap.children;
    placed.forEach((step, i) => {
      const ok = step.order === i + 1;
      if (!ok) allOk = false;
      slotEls[i].classList.add(ok ? "correct" : "incorrect");
    });
    resultBox.innerHTML = "";
    if (allOk) {
      resultBox.appendChild(el("p", { text: "¡Perfecto! Ese es el método hipotético-deductivo." }));
      const cont = el("button", { className: "btn", text: "Continuar" });
      cont.onclick = () => onComplete();
      resultBox.appendChild(cont);
    } else {
      resultBox.appendChild(el("p", { text: "Algo no está en el orden correcto (marcado en rojo). Tocá esos casilleros para sacarlos y probá de nuevo." }));
    }
  };
  resetBtn.onclick = () => { placed.fill(null); renderAll(); };
}

// ---------------------------------------------------------------------------
// Estación: Popper
// ---------------------------------------------------------------------------
function renderPopper(container, onComplete) {
  renderSwans();

  function renderSwans() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "Parte 1: la laguna de los cisnes" }));
    container.appendChild(el("p", { text: 'Hipótesis a probar: "Todos los cisnes son blancos". Tocá los cisnes para observarlos.' }));
    const bar = el("div", { className: "confidence-bar" });
    const fill = el("div", { className: "confidence-fill" });
    bar.appendChild(fill);
    container.appendChild(bar);
    const caption = el("p", { text: "" });
    container.appendChild(caption);
    const pond = el("div", { className: "swan-pond" });
    container.appendChild(pond);

    let clicks = 0;
    let blackShown = false;
    const total = POPPER_SWAN_COUNT;

    for (let i = 0; i < total; i++) {
      const s = el("div", { className: "swan", text: "🦢" });
      s.onclick = () => {
        if (s.classList.contains("clicked")) return;
        s.classList.add("clicked");
        clicks++;
        fill.style.width = Math.min(90, Math.round((clicks / total) * 90)) + "%";
        if (clicks === 5) {
          caption.textContent = "Ya viste 5 cisnes blancos... ¿estás 100% seguro/a de que TODOS los cisnes del mundo son blancos?";
        }
        if (clicks === total && !blackShown) {
          blackShown = true;
          setTimeout(addBlackSwan, 500);
        }
      };
      pond.appendChild(s);
    }

    function addBlackSwan() {
      caption.textContent = "Un cisne más apareció en la laguna...";
      const b = el("div", { className: "swan black", text: "🦢" });
      b.onclick = () => {
        if (b.classList.contains("clicked")) return;
        b.classList.add("clicked", "shatter");
        fill.style.width = "4%";
        fill.style.background = "var(--bad)";
        const msg = el("p", {});
        msg.innerHTML = "<b>¡FALSACIÓN!</b> Con un solo cisne negro alcanza para tirar abajo \"todos los cisnes son blancos\". " +
          "Por más confirmaciones que hayas juntado antes, nunca prueban que algo es 100% verdadero — pero un solo caso en contra prueba que es falso.";
        container.appendChild(msg);
        const next = el("button", { className: "btn", text: "Siguiente: ¿es falsable? →" });
        next.onclick = renderSort;
        container.appendChild(next);
      };
      pond.appendChild(b);
    }
  }

  function renderSort() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "Parte 2: ¿se podría probar que es falsa?" }));
    container.appendChild(el("p", { text: "Tocá cada frase y después elegí el casillero que corresponda." }));

    const statements = POPPER_STATEMENTS.slice();
    let selected = null;
    let doneCount = 0;

    const list = el("div", {});
    container.appendChild(list);
    const row = el("div", { className: "sort-row" });
    const binYes = el("div", { className: "sort-bin", text: "✅ SÍ se puede probar que es falsa" });
    const binNo = el("div", { className: "sort-bin", text: "🚫 NO hay forma de probarla falsa" });
    row.append(binYes, binNo);
    container.appendChild(row);
    const feedback = el("div", {});
    container.appendChild(feedback);
    const cont = el("button", { className: "btn hidden", text: "Continuar" });
    container.appendChild(cont);

    statements.forEach((st, idx) => {
      const card = el("div", { className: "statement-card", text: st.text });
      card.onclick = () => {
        if (card.classList.contains("done")) return;
        list.querySelectorAll(".statement-card").forEach((c) => (c.style.outline = ""));
        card.style.outline = "3px solid var(--accent)";
        selected = idx;
      };
      list.appendChild(card);
    });

    function place(binIsYes) {
      if (selected === null) return;
      const cardEl = list.children[selected];
      if (cardEl.classList.contains("done")) return;
      const st = statements[selected];
      const correct = binIsYes === st.falsable;
      cardEl.classList.add("done");
      cardEl.style.outline = "";
      feedback.innerHTML = "";
      const line = el("div", { className: "feedback-line " + (correct ? "ok" : "bad") });
      line.textContent = (correct ? "¡Bien! " : "No exactamente. ") + st.why;
      feedback.appendChild(line);
      doneCount++;
      selected = null;
      if (doneCount === statements.length) cont.classList.remove("hidden");
    }
    binYes.onclick = () => place(true);
    binNo.onclick = () => place(false);
    cont.onclick = () => onComplete();
  }
}

// ---------------------------------------------------------------------------
// Estación: Kuhn
// ---------------------------------------------------------------------------
function renderKuhn(container, onComplete) {
  renderVase();

  function renderVase() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "Antes de empezar: la misma imagen, dos miradas" }));
    const wrap = el("div", { className: "vase-wrap" });
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "160"); svg.setAttribute("height", "200"); svg.setAttribute("viewBox", "0 0 160 200");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M80 10 C60 10 55 35 65 55 C75 75 45 85 40 115 C35 150 55 175 80 190 C105 175 125 150 120 115 C115 85 85 75 95 55 C105 35 100 10 80 10 Z");
    path.setAttribute("fill", "#26313c");
    svg.appendChild(path);
    wrap.appendChild(svg);
    container.appendChild(wrap);
    const label = el("p", { text: "La mayoría, al principio, ve acá una copa." });
    container.appendChild(label);
    const btn = el("button", { className: "btn btn-secondary", text: "Cambiar de lente 🔍" });
    let inverted = false;
    btn.onclick = () => {
      inverted = !inverted;
      wrap.classList.toggle("inverted", inverted);
      path.setAttribute("fill", inverted ? "#f7f1e2" : "#26313c");
      label.textContent = inverted
        ? "Ahora fijate en los bordes: también se pueden leer como dos perfiles mirándose de frente."
        : "La mayoría, al principio, ve acá una copa.";
    };
    container.appendChild(btn);
    container.appendChild(el("p", { text: "Es la MISMA imagen. Lo que \"ves\" depende del marco con que la mirás. Kuhn dice que en ciencia pasa algo parecido: el paradigma es el marco con el que la comunidad mira el mundo." }));
    const next = el("button", { className: "btn", text: "A resolver acertijos →" });
    next.onclick = renderNormalScience;
    container.appendChild(next);
  }

  function renderNormalScience() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "Ciencia normal" }));
    container.appendChild(el("p", { text: 'Tocá cada casillero para "resolver el acertijo". Ojo: no todos se van a dejar resolver...' }));
    const grid = el("div", { className: "kuhn-grid" });
    container.appendChild(grid);
    const status = el("p", { text: "Anomalías encontradas: 0/" + KUHN_ANOMALY_INDEXES.length });
    container.appendChild(status);

    let anomaliesFound = 0;
    let crisisShown = false;

    for (let i = 0; i < KUHN_GRID_SIZE; i++) {
      const isAnomaly = KUHN_ANOMALY_INDEXES.includes(i);
      const tile = el("div", { className: "kuhn-tile" + (isAnomaly ? " anomaly" : ""), text: isAnomaly ? "?" : "🧩" });
      tile.onclick = () => {
        if (tile.classList.contains("solved")) return;
        if (isAnomaly) {
          tile.classList.add("shake");
          setTimeout(() => tile.classList.remove("shake"), 400);
          if (!tile.dataset.counted) {
            tile.dataset.counted = "1";
            anomaliesFound++;
            status.textContent = "Anomalías encontradas: " + anomaliesFound + "/" + KUHN_ANOMALY_INDEXES.length;
            if (anomaliesFound === KUHN_ANOMALY_INDEXES.length && !crisisShown) {
              crisisShown = true;
              setTimeout(showCrisis, 500);
            }
          }
        } else {
          tile.classList.add("solved");
          tile.textContent = "✔";
        }
      };
      grid.appendChild(tile);
    }

    function showCrisis() {
      const banner = el("div", { className: "crisis-banner", text: "CRISIS: hay anomalías que el paradigma actual no puede explicar." });
      container.insertBefore(banner, grid);
      const actions = el("div", { className: "btn-row" });
      const patch = el("button", { className: "btn btn-outline", text: "Parchar con excusas" });
      const revolt = el("button", { className: "btn", text: "¡REVOLUCIÓN! (cambiar de paradigma)" });
      actions.append(patch, revolt);
      container.appendChild(actions);
      const note = el("p", {});
      container.appendChild(note);
      patch.onclick = () => {
        note.textContent = "Podés seguir así un rato agregando excusas ad hoc, pero en el fondo las anomalías siguen sin explicarse...";
      };
      revolt.onclick = renderRevolution;
    }
  }

  function renderRevolution() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "Revolución científica" }));
    container.appendChild(el("p", { text: "Se instala un paradigma nuevo. Lo que antes era una anomalía sin explicación, ahora encaja perfecto en las nuevas reglas." }));
    const grid = el("div", { className: "kuhn-grid" });
    container.appendChild(grid);
    for (let i = 0; i < KUHN_GRID_SIZE; i++) grid.appendChild(el("div", { className: "kuhn-tile solved", text: "✔" }));
    container.appendChild(el("p", { text: "Esto es lo que Kuhn llama REVOLUCIÓN CIENTÍFICA: no se trata de sumar un dato más, sino de cambiar todo el marco (el paradigma) con el que se mira el problema." }));
    const cont = el("button", { className: "btn", text: "Continuar" });
    cont.onclick = () => onComplete();
    container.appendChild(cont);
  }
}

// ---------------------------------------------------------------------------
// Estación: Lakatos
// ---------------------------------------------------------------------------
function renderLakatos(container, onComplete) {
  let coreHP = LAKATOS_CORE_HP;
  let absorbed = 0;
  let slotsFilled = 0;
  let roundIndex = 0;

  container.innerHTML = "";
  container.appendChild(el("h2", { text: "Defendé el núcleo duro" }));
  container.appendChild(el("p", { text: 'Van a llegar anomalías. Tocá "Agregar hipótesis auxiliar" antes de que se acabe el tiempo para que el CINTURÓN PROTECTOR absorba el golpe. Si no llegás, el golpe pega directo al núcleo.' }));

  const coreWrap = el("div", { className: "lakatos-core" });
  const coreCircle = el("div", { className: "core-circle", text: "NÚCLEO DURO" });
  coreWrap.appendChild(coreCircle);
  const hpBar = el("div", { className: "hp-bar" });
  coreWrap.appendChild(hpBar);
  container.appendChild(coreWrap);

  const beltRow = el("div", { className: "belt-row" });
  container.appendChild(beltRow);
  const beltSlots = [];
  for (let i = 0; i < LAKATOS_BELT_SLOTS; i++) {
    const slot = el("div", { className: "belt-slot", text: "" });
    beltSlots.push(slot);
    beltRow.appendChild(slot);
  }

  const incomingBox = el("div", { className: "incoming-box" });
  container.appendChild(incomingBox);
  const scoreLine = el("p", { text: "" });
  container.appendChild(scoreLine);

  function renderHP() {
    hpBar.innerHTML = "";
    for (let i = 0; i < LAKATOS_CORE_HP; i++) hpBar.appendChild(el("div", { className: "hp-pip" + (i < coreHP ? " on" : "") }));
  }
  function updateScore() {
    scoreLine.textContent = "Anomalías absorbidas: " + absorbed + " · golpes al núcleo: " + (LAKATOS_CORE_HP - coreHP);
  }
  renderHP();
  updateScore();

  function nextRound() {
    if (!document.body.contains(container)) return;
    if (coreHP <= 0) return endGame(false);
    if (roundIndex >= LAKATOS_ROUNDS.length) return endGame(absorbed >= LAKATOS_WIN_THRESHOLD);

    const round = LAKATOS_ROUNDS[roundIndex];
    incomingBox.innerHTML = "";
    incomingBox.appendChild(el("div", { className: "incoming-anomaly", text: "☄️" }));
    const timerBar = el("div", { className: "timer-bar" });
    const timerFill = el("div", { className: "timer-fill", text: "" });
    timerBar.appendChild(timerFill);
    incomingBox.appendChild(timerBar);
    const btn = el("button", { className: "btn", text: "Agregar hipótesis auxiliar 🛡️" });
    incomingBox.appendChild(btn);

    let remaining = round.timeLimitMs;
    const stepMs = 100;
    timerFill.style.width = "100%";
    let resolved = false;

    const handle = setInterval(() => {
      if (!document.body.contains(container)) { clearInterval(handle); return; }
      remaining -= stepMs;
      timerFill.style.width = Math.max(0, (remaining / round.timeLimitMs) * 100) + "%";
      if (remaining <= 0 && !resolved) {
        resolved = true;
        clearInterval(handle);
        hitCore();
      }
    }, stepMs);

    btn.onclick = () => {
      if (resolved) return;
      resolved = true;
      clearInterval(handle);
      absorb();
    };

    function absorb() {
      absorbed++;
      if (slotsFilled < LAKATOS_BELT_SLOTS) {
        beltSlots[slotsFilled].classList.add("filled");
        beltSlots[slotsFilled].textContent = "🛡️";
        slotsFilled++;
      }
      updateScore();
      roundIndex++;
      setTimeout(nextRound, 500);
    }
    function hitCore() {
      coreHP--;
      renderHP();
      updateScore();
      coreCircle.style.background = "var(--bad)";
      setTimeout(() => { coreCircle.style.background = "var(--accent)"; }, 300);
      roundIndex++;
      setTimeout(nextRound, 500);
    }
  }
  nextRound();

  function endGame(win) {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: win ? "¡Programa progresivo! 🎉" : "Programa degenerativo 💥" }));
    if (win) {
      container.appendChild(el("p", { text: "Lograste proteger el núcleo agregando hipótesis auxiliares (el cinturón protector) cada vez que apareció una anomalía, sin tocar las ideas centrales." }));
      const cont = el("button", { className: "btn", text: "Continuar" });
      cont.onclick = () => onComplete();
      container.appendChild(cont);
    } else {
      container.appendChild(el("p", { text: "Demasiadas anomalías llegaron directo al núcleo, sin protección. Un programa así, para Lakatos, está en decadencia." }));
      const retry = el("button", { className: "btn", text: "Reintentar" });
      retry.onclick = () => renderLakatos(container, onComplete);
      container.appendChild(retry);
    }
  }
}

// ---------------------------------------------------------------------------
// Estación: Feyerabend
// ---------------------------------------------------------------------------
function renderFeyerabend(container, onComplete) {
  let allowVertical = false;
  let pos = { row: 0, col: 0 };
  let finished = false;

  container.innerHTML = "";
  container.appendChild(el("h2", { text: "El camino con una sola regla" }));
  const ruleP = el("p", { text: "REGLA: solo podés moverte hacia la DERECHA →" });
  container.appendChild(ruleP);
  const grid = el("div", { className: "feyer-grid" });
  container.appendChild(grid);
  const dpad = el("div", { className: "dpad" });
  container.appendChild(dpad);
  const msg = el("p", { text: "" });
  container.appendChild(msg);
  const breakBtn = el("button", { className: "btn btn-secondary hidden", text: "Romper la regla 🚫📏" });
  container.appendChild(breakBtn);

  const btnUp = el("button", { text: "▲" });
  const btnLeft = el("button", { text: "◀" });
  const btnRight = el("button", { text: "▶" });
  const btnDown = el("button", { text: "▼" });
  const blank = () => document.createElement("div");
  dpad.append(blank(), btnUp, blank(), btnLeft, blank(), btnRight, blank(), btnDown, blank());

  function cellType(r, c) {
    if (r < 0 || r >= FEYER_GRID.length || c < 0 || c >= FEYER_GRID[0].length) return "void";
    return FEYER_GRID[r][c];
  }

  function renderGrid() {
    grid.innerHTML = "";
    for (let r = 0; r < FEYER_GRID.length; r++) {
      for (let c = 0; c < FEYER_GRID[0].length; c++) {
        const type = FEYER_GRID[r][c];
        const isPlayer = pos.row === r && pos.col === c;
        const cell = el("div", { className: "feyer-cell " + type + (isPlayer ? " player" : "") });
        if (isPlayer) cell.textContent = "🧑‍🔬";
        else if (type === "goal") cell.textContent = "🏁";
        else if (type === "start") cell.textContent = "🚩";
        grid.appendChild(cell);
      }
    }
    btnUp.disabled = !allowVertical;
    btnDown.disabled = !allowVertical;
    btnLeft.disabled = !allowVertical;
  }
  renderGrid();

  function tryMove(dr, dc) {
    const nr = pos.row + dr, nc = pos.col + dc;
    const type = cellType(nr, nc);
    if (type === "void" || type === "gap") {
      msg.textContent = type === "gap" ? "¡Ahí hay un pozo! No podés pisarlo." : "No hay camino de ese lado.";
      return;
    }
    pos = { row: nr, col: nc };
    msg.textContent = "";
    renderGrid();
    if (type === "goal") finish();
  }

  btnRight.onclick = () => tryMove(0, 1);
  btnLeft.onclick = () => { if (allowVertical) tryMove(0, -1); };
  btnUp.onclick = () => { if (allowVertical) tryMove(-1, 0); };
  btnDown.onclick = () => { if (allowVertical) tryMove(1, 0); };

  let stuckWarned = false;
  const checkStuck = setInterval(() => {
    if (!document.body.contains(container)) { clearInterval(checkStuck); return; }
    if (allowVertical || finished) return;
    const t = cellType(pos.row, pos.col + 1);
    if ((t === "gap" || t === "void") && !stuckWarned) {
      stuckWarned = true;
      msg.textContent = 'Estás atascado/a: la regla dice "solo a la derecha", pero el camino tiene un pozo.';
      breakBtn.classList.remove("hidden");
    }
  }, 1000);

  breakBtn.onclick = () => {
    allowVertical = true;
    clearInterval(checkStuck);
    ruleP.textContent = "Regla rota: ahora podés moverte en cualquier dirección.";
    breakBtn.classList.add("hidden");
    msg.textContent = "";
    renderGrid();
  };

  function finish() {
    finished = true;
    clearInterval(checkStuck);
    dpad.querySelectorAll("button").forEach((b) => (b.disabled = true));
    const win = el("p", {});
    win.innerHTML = '<b>¡Lo lograste rompiendo la regla!</b> Esto es lo que Feyerabend llama "anarquismo metodológico": no hay un único método que sirva siempre. Su frase resumen: "todo vale".';
    container.appendChild(win);
    const cont = el("button", { className: "btn", text: "Continuar" });
    cont.onclick = () => onComplete();
    container.appendChild(cont);
  }
}

// ---------------------------------------------------------------------------
// Estación final: la balanza + repaso + certificado
// ---------------------------------------------------------------------------
function renderFinal(container, onComplete) {
  renderBalance();

  function renderBalance() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "La balanza de la comunidad científica" }));
    container.appendChild(el("p", { text: BALANCE_INTRO }));

    const scaleWrap = el("div", { className: "scale-wrap" });
    const beam = el("div", { className: "beam" });
    scaleWrap.appendChild(beam);
    const pansRow = el("div", { className: "pans" });
    const panLeft = el("div", { className: "pan" });
    const panRight = el("div", { className: "pan" });
    panLeft.appendChild(el("b", { text: "✅ ACEPTAR" }));
    panRight.appendChild(el("b", { text: "🚫 RECHAZAR" }));
    pansRow.append(panLeft, panRight);
    scaleWrap.appendChild(pansRow);
    container.appendChild(scaleWrap);

    const pool = el("div", { className: "chip-pool" });
    container.appendChild(pool);
    const cont = el("button", { className: "btn hidden", text: "Ver conclusión" });
    container.appendChild(cont);

    let leftCount = 0, rightCount = 0, placedCount = 0, selected = null;

    BALANCE_CHIPS.forEach((chipData, idx) => {
      const chip = el("div", { className: "chip", text: chipData.text });
      chip.onclick = () => {
        if (chip.classList.contains("placed")) return;
        pool.querySelectorAll(".chip").forEach((c) => (c.style.outline = ""));
        chip.style.outline = "3px solid var(--accent)";
        selected = idx;
      };
      pool.appendChild(chip);
    });

    function place(side) {
      if (selected === null) return;
      const chipEl = pool.children[selected];
      if (chipEl.classList.contains("placed")) return;
      const data = BALANCE_CHIPS[selected];
      chipEl.classList.add("placed");
      chipEl.style.outline = "";
      const mini = el("div", { className: "chip-mini", text: data.text });
      if (side === "aceptar") { panLeft.appendChild(mini); leftCount++; } else { panRight.appendChild(mini); rightCount++; }
      selected = null;
      placedCount++;
      const diff = Math.max(-8, Math.min(8, (rightCount - leftCount) * 4));
      beam.style.transform = "rotate(" + diff + "deg)";
      if (placedCount === BALANCE_CHIPS.length) cont.classList.remove("hidden");
    }
    panLeft.onclick = () => place("aceptar");
    panRight.onclick = () => place("rechazar");
    cont.onclick = showConclusion;
  }

  function showConclusion() {
    container.innerHTML = "";
    container.appendChild(el("h2", { text: "La conclusión" }));
    const p = el("p", {});
    p.innerHTML = 'Fijate: no fue una fórmula matemática la que decidió esto. Fue la <b>comunidad científica</b>, sopesando estos argumentos ' +
      '—incluyendo cosas "no tan lógicas" como la conveniencia o el paradigma vigente— la que tomó la decisión. A esto se refiere Heler con la ' +
      '<b>"garantía de verdad"</b>: la ciencia no tiene una balanza perfecta y neutral; la decisión final es, en el fondo, un proceso social.';
    container.appendChild(p);
    const next = el("button", { className: "btn", text: "Último repaso →" });
    next.onclick = () => renderReview(0, 0);
    container.appendChild(next);
  }

  function renderReview(index, score) {
    container.innerHTML = "";
    if (index >= REVIEW_QUESTIONS.length) return renderCertificate(score);
    container.appendChild(el("h2", { text: "Repaso rápido (" + (index + 1) + "/" + REVIEW_QUESTIONS.length + ")" }));
    const card = el("div", { className: "card review-card" });
    const q = REVIEW_QUESTIONS[index];
    card.appendChild(el("div", { className: "statement", text: q.text }));
    const row = el("div", { className: "vf-row" });
    const trueBtn = el("button", { className: "btn", text: "Verdadero" });
    const falseBtn = el("button", { className: "btn btn-outline", text: "Falso" });
    row.append(trueBtn, falseBtn);
    card.appendChild(row);
    const fb = el("p", { text: "" });
    card.appendChild(fb);
    container.appendChild(card);

    function answer(val) {
      trueBtn.disabled = true; falseBtn.disabled = true;
      const correct = val === q.answer;
      fb.textContent = correct ? "¡Correcto!" : "La respuesta correcta era: " + (q.answer ? "Verdadero" : "Falso");
      setTimeout(() => renderReview(index + 1, score + (correct ? 1 : 0)), 1100);
    }
    trueBtn.onclick = () => answer(true);
    falseBtn.onclick = () => answer(false);
  }

  function renderCertificate(score) {
    container.innerHTML = "";
    const c = el("div", { className: "certificate card" });
    c.appendChild(el("div", { className: "medal", text: "🎓" }));
    c.appendChild(el("h2", { text: "¡Completaste la Unidad 2!" }));
    c.appendChild(el("p", { text: "Repaso final: " + score + " / " + REVIEW_QUESTIONS.length + " correctas." }));
    c.appendChild(el("p", { text: "Entraste sin saber nada de Popper, Kuhn, Lakatos ni Feyerabend... y ahora podés explicar falsabilidad, paradigmas, programas de investigación, anarquismo metodológico y cómo decide realmente la comunidad científica." }));
    const cont = el("button", { className: "btn", text: "Volver al mapa" });
    cont.onclick = () => onComplete();
    c.appendChild(cont);
    container.appendChild(c);
  }
}

// ---------------------------------------------------------------------------
// Registro de estaciones -> función de render
// ---------------------------------------------------------------------------
const STATION_RENDERERS = {
  metodo: renderMetodo,
  popper: renderPopper,
  kuhn: renderKuhn,
  lakatos: renderLakatos,
  feyerabend: renderFeyerabend,
  final: renderFinal
};

// ---------------------------------------------------------------------------
// Navegación / pantallas
// ---------------------------------------------------------------------------
function showScreen(id) {
  document.querySelectorAll(".screen-block").forEach((s) => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function renderMap() {
  const list = document.getElementById("map-list");
  list.innerHTML = "";
  STATIONS.forEach((st, idx) => {
    const isDone = completed.has(st.id);
    const isLocked = idx > 0 && !completed.has(STATIONS[idx - 1].id);
    const node = el("div", { className: "station-node" + (isLocked ? " locked" : "") + (isDone ? " done" : "") });
    node.appendChild(el("div", { className: "num", text: String(idx + 1) }));
    const info = el("div", { className: "info" });
    info.appendChild(el("b", { text: st.title }));
    info.appendChild(el("span", { text: st.subtitle }));
    node.appendChild(info);
    if (isDone) node.appendChild(el("div", { className: "check", text: "✔" }));
    if (!isLocked) node.onclick = () => openStation(st.id);
    list.appendChild(node);
  });
}

function openStation(id) {
  const meta = STATIONS.find((s) => s.id === id);
  document.getElementById("station-title").textContent = meta.title;
  showScreen("screen-station");
  const body = document.getElementById("station-body");
  const renderer = STATION_RENDERERS[id];
  renderer(body, () => {
    completed.add(id);
    journalUnlocked.add(id);
    renderJournal();
    renderMap();
    showScreen("screen-map");
  });
}

// ---------------------------------------------------------------------------
// Bitácora
// ---------------------------------------------------------------------------
function renderJournal() {
  const list = document.getElementById("journal-list");
  list.innerHTML = "";
  if (journalUnlocked.size === 0) {
    list.appendChild(el("div", { className: "journal-empty", text: "Todavía no desbloqueaste ninguna definición. ¡Completá una estación!" }));
    return;
  }
  STATIONS.forEach((st) => {
    if (!journalUnlocked.has(st.id)) return;
    const entry = GLOSSARY[st.id];
    const box = el("div", { className: "journal-entry" });
    box.appendChild(el("b", { text: entry.term }));
    box.appendChild(el("span", { text: entry.text }));
    list.appendChild(box);
  });
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------
document.getElementById("btn-go-map").onclick = () => showScreen("screen-map");
document.getElementById("btn-back-map").onclick = () => showScreen("screen-map");
document.getElementById("journal-btn").onclick = () => document.getElementById("journal-modal").classList.remove("hidden");
document.getElementById("btn-close-journal").onclick = () => document.getElementById("journal-modal").classList.add("hidden");

renderMap();
renderJournal();
showScreen("screen-intro");
