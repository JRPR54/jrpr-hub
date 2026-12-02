import {
  EMOTES,
  PETS,
  SLOTS,
  STATIONS,
  earnedBadges,
  emoteUnlocked,
  findItem,
  itemUnlocked,
  itemsIn,
  sanitizeLoadout,
  unlockLabel,
} from './catalog.js';
import { MAP_FIELDS, readImport, suggestMap } from './csv.js';
import { paintPreview } from './drawAvatar.js';
import { renderMarkdown } from './markdown.js';
import {
  DAILY_CAP,
  countsInMark,
  isLocked,
  levelFor,
  markSummary,
  missionStatus,
  openPlan,
  passedVolume,
  volumeUnlocked,
  xpIntoLevel,
  xpUsedOn,
  todayET,
} from './rules.js';
import { gradeAnswers, loadClave } from './school/grade.js';
import { VOLUMES } from './school/volumes.js';

const SYMBOLS = [
  { id: 'CME_MINI:NQ1!', label: 'NQ' },
  { id: 'CME_MINI:MNQ1!', label: 'MNQ' },
  { id: 'COMEX:GC1!', label: 'Oro' },
];

const TITLES = {
  avatar: 'Personaje',
  plan: 'Plan antes de operar',
  journal: 'Journal honesto',
  school: 'Escuela JRPR',
  progress: 'Nivel y misión',
  chart: 'Trading Room',
};

export function mountPanels() {
  const root = document.getElementById('panel');
  const title = document.getElementById('panel-title');
  const body = document.getElementById('panel-body');
  const card = root.querySelector('.panel-card');
  let hub = null;
  let current = '';

  function paintLevel() {
    const el = document.getElementById('hud-level');
    if (!el || !hub) return;
    const state = hub.snapshot();
    el.textContent = `Nv ${levelFor(state.xp)} · ${state.xp} XP`;
  }

  async function open(name) {
    if (!hub) return;
    current = name;
    card.classList.toggle('is-chart', name === 'chart');
    title.textContent = TITLES[name];
    body.replaceChildren();
    root.hidden = false;
    const view = document.createElement('div');
    body.append(view);
    if (name === 'avatar') renderAvatar(view);
    if (name === 'plan') renderPlan(view);
    if (name === 'journal') renderJournal(view);
    if (name === 'school') renderSchool(view);
    if (name === 'progress') renderProgress(view);
    if (name === 'chart') renderChart(view);
    paintLevel();
  }

  function close() {
    root.hidden = true;
    current = '';
    body.replaceChildren();
    card.classList.remove('is-chart');
  }

  document.getElementById('panel-close').addEventListener('click', close);
  root.addEventListener('click', (event) => {
    if (event.target === root) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !root.hidden) close();
  });
  for (const button of document.querySelectorAll('[data-panel]')) {
    button.addEventListener('click', () => open(button.dataset.panel));
  }

  function renderAvatar(view) {
    const state = hub.snapshot();
    const draft = sanitizeLoadout(state.loadout);
    view.append(p('El mismo dibujo camina en el lobby. Las capas comparten la rejilla: color, patrón, ropa, sombrero e insignia. El XP no mira el tamaño de la operación.'));
    const preview = document.createElement('canvas');
    preview.className = 'avatar-preview';
    preview.dataset.scale = '2';
    view.append(preview);
    const paint = () => paintPreview(preview, draft, 'down', 1);
    paint();
    for (const slot of SLOTS) {
      view.append(h3(slot.label));
      const row = document.createElement('div');
      row.className = 'choice-row';
      for (const item of itemsIn(slot.id)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice';
        button.textContent = item.name;
        const openItem = itemUnlocked(item, state);
        button.disabled = !openItem;
        button.title = unlockLabel(item);
        if (!openItem) button.textContent = `${item.name} · ${unlockLabel(item)}`;
        if (draft[slot.id] === item.id) button.classList.add('is-on');
        button.addEventListener('click', async () => {
          draft[slot.id] = item.id;
          const saved = await hub.setLoadout(draft);
          if (saved.error) return note(view, saved.error, true);
          document.dispatchEvent(new CustomEvent('jrpr-loadout'));
          open('avatar');
        });
        row.append(button);
      }
      view.append(row);
    }
    view.append(h3('Gestos'));
    const emotes = document.createElement('div');
    emotes.className = 'choice-row';
    for (const emote of EMOTES) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      const openEmote = emoteUnlocked(emote, state);
      button.disabled = !openEmote;
      button.textContent = openEmote ? emote.name : `${emote.name} · ${unlockLabel(emote)}`;
      button.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('jrpr-emote', { detail: emote.id }));
        note(view, `En el lobby se ve: ${emote.name}.`);
      });
      emotes.append(button);
    }
    view.append(emotes);
    view.append(h3('Mascota'));
    view.append(soonRow(PETS));
    view.append(h3('Estación de trading'));
    view.append(soonRow(STATIONS));
    const owned = earnedBadges(state);
    view.append(p(owned.length ? `Insignias ganadas: ${owned.map((id) => findItem('badge', id)?.name || id).join(', ')}.` : 'Las insignias salen de la racha, del journal importado y de la escuela.'));
  }

  function renderPlan(view) {
    const state = hub.snapshot();
    const currentPlan = openPlan(state);
    const last = state.plans.at(-1);
    view.append(p('Se escribe antes del primer fill. La hora queda fija. Después de ese fill no se edita. El riesgo en R es tu unidad: no da más XP ni más ropa.'));
    if (last && isLocked(last, state.trades)) {
      view.append(p(`Plan cerrado ${stamp(last.created_at)} · ${last.instrument} · ${last.bias}. Ya tuvo un fill.`));
    }
    const form = document.createElement('form');
    form.className = 'stack-form';
    const instrument = field(form, 'Instrumento', 'select', {
      options: ['MNQ', 'NQ', 'GC', 'MGC', 'MES', 'ES'],
      value: currentPlan?.instrument || 'MNQ',
    });
    const bias = field(form, 'Sesgo', 'select', {
      options: [
        ['alcista', 'Alcista'],
        ['bajista', 'Bajista'],
        ['neutral', 'Neutral'],
      ],
      value: currentPlan?.bias || 'neutral',
    });
    const entry = field(form, 'Idea de entrada', 'text', { value: currentPlan?.entry_idea || '' });
    const stop = field(form, 'Idea de stop', 'text', { value: currentPlan?.stop_idea || '' });
    const target = field(form, 'Idea de objetivo', 'text', { value: currentPlan?.target_idea || '' });
    const risk = field(form, 'Riesgo en R', 'number', { value: currentPlan?.risk_r || 1, min: 0.25, max: 5, step: 0.25 });
    const reason = field(form, 'Por qué este plan', 'area', { value: currentPlan?.reason || '' });
    const button = document.createElement('button');
    button.className = 'btn btn-primary';
    button.type = 'submit';
    button.textContent = currentPlan ? 'Corregir el plan abierto' : 'Guardar plan';
    form.append(button);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const result = await hub.submitPlan({
        instrument: instrument.value,
        bias: bias.value,
        entry_idea: entry.value,
        stop_idea: stop.value,
        target_idea: target.value,
        risk_r: risk.value,
        reason: reason.value,
      });
      if (result.error) return note(view, result.error, true);
      const when = stamp(result.plan.created_at);
      note(view, result.edited
        ? `Corregido. La hora sigue siendo ${when}.`
        : `Quedó guardado a las ${when}. XP de hoy por el plan: ${result.awarded}.`);
      paintLevel();
    });
    view.append(form);
    if (currentPlan) view.append(p(`Hora de este plan: ${stamp(currentPlan.created_at)}. En demo la pone este navegador. Con Supabase la pone el servidor.`));
  }

  function renderJournal(view) {
    const state = hub.snapshot();
    view.append(p('Tres niveles. El verde todavía no conecta con ningún broker. Una pérdida suma el mismo XP que una ganancia. El tope de hoy evita operar por puntos.'));
    const verified = document.createElement('article');
    verified.className = 'tier-card';
    verified.innerHTML = '<h3>🟢 Verificado por broker</h3>';
    verified.append(p('Próximamente. En esta fase no hay API de broker ni llaves. No pegues contraseñas aquí.'));
    view.append(verified);

    view.append(h3('🟡 Importado de statement'));
    view.append(p('TopstepX se reconoce solo: exporta la pestaña Trades (no Orders). El archivo trae Id, ContractName, EnteredAt, ExitedAt, EntryPrice, ExitPrice, Fees, PnL, Size y Type. Lucid Trading no tiene un CSV único confirmado: si operas por Tradovate, NinjaTrader o Rithmic, mapea las columnas. Entran todas las filas. No se escogen las ganadoras.'));
    const source = document.createElement('select');
    source.innerHTML = '<option value="topstep">Topstep</option><option value="lucid">Lucid Trading</option>';
    const sim = document.createElement('label');
    sim.className = 'check';
    const simInput = document.createElement('input');
    simInput.type = 'checkbox';
    sim.append(simInput, document.createTextNode(' Esta cuenta es simulación o evaluación. Queda fuera de la marca real.'));
    const file = document.createElement('input');
    file.type = 'file';
    file.accept = '.csv,text/csv';
    const example = document.createElement('button');
    example.type = 'button';
    example.className = 'btn btn-ghost';
    example.textContent = 'Cargar CSV de ejemplo de Topstep';
    const preview = document.createElement('div');
    view.append(source, sim, file, example, preview);

    const show = (text, forcedSource) => {
      const chosen = forcedSource || source.value;
      const first = readImport(text, { source: chosen, sim: simInput.checked || Boolean(forcedSource) });
      preview.replaceChildren();
      if (forcedSource) {
        preview.append(p('Cifras de ejemplo. No son operaciones reales.'));
        source.value = 'topstep';
        simInput.checked = true;
      }
      if (first.format === 'topstep' && chosen === 'topstep') {
        preview.append(p(`Reconocí el export de Trades de TopstepX. ${first.rows.length} operaciones, todas.`));
        preview.append(tradeTable(first.rows));
        confirmButton(preview, () => readImport(text, { source: 'topstep', sim: simInput.checked }));
        return;
      }
      if (chosen === 'lucid' || first.format !== 'topstep') {
        preview.append(p(chosen === 'lucid'
          ? 'Lucid no tiene un formato que pueda confirmar. Revisa el mapeo antes de importar. Van a entrar todas las filas legibles. Si una fila no se lee, no entra ninguna.'
          : 'Este archivo no coincide con el export de Trades de TopstepX. Mapea las columnas o vuelve a exportar esa pestaña.'));
        const mapping = suggestMap(first.headers);
        const picks = {};
        for (const field of MAP_FIELDS) {
          const label = document.createElement('label');
          label.textContent = field.label + (field.required ? ' *' : '');
          const select = document.createElement('select');
          const empty = document.createElement('option');
          empty.value = '-1';
          empty.textContent = '—';
          select.append(empty);
          first.headers.forEach((header, index) => {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = header || `Columna ${index + 1}`;
            if (mapping[field.key] === index) option.selected = true;
            select.append(option);
          });
          picks[field.key] = select;
          label.append(select);
          preview.append(label);
        }
        confirmButton(preview, () => {
          const map = {};
          for (const field of MAP_FIELDS) map[field.key] = Number(picks[field.key].value);
          return readImport(text, { source: chosen, sim: simInput.checked, mapping: map });
        });
      }
    };

    file.addEventListener('change', async () => {
      const picked = file.files?.[0];
      if (!picked) return;
      show(await picked.text());
    });
    example.addEventListener('click', async () => {
      const response = await fetch(`${import.meta.env.BASE_URL}ejemplos/topstep-trades-ejemplo.csv`);
      show(await response.text(), 'topstep');
    });

    view.append(h3('⚪ Manual'));
    view.append(p('Suma 2 XP, igual si sale a favor o en contra, y no entra en la marca. Tampoco se puede borrar.'));
    const manual = document.createElement('form');
    manual.className = 'stack-form';
    const symbol = field(manual, 'Instrumento', 'text', { value: 'MNQ' });
    const side = field(manual, 'Dirección', 'select', { options: [['long', 'Largo'], ['short', 'Corto']] });
    const qty = field(manual, 'Contratos', 'number', { value: 1, min: 1, step: 1 });
    const entryPrice = field(manual, 'Precio de entrada', 'number', { value: '', step: 0.25 });
    const exitPrice = field(manual, 'Precio de salida', 'number', { value: '', step: 0.25 });
    const when = field(manual, 'Hora de entrada', 'text', { value: localStamp(new Date()) });
    const pnl = field(manual, 'Resultado del statement (no cambia el XP)', 'number', { value: '', step: 0.01 });
    const manualSim = document.createElement('label');
    manualSim.className = 'check';
    const manualSimInput = document.createElement('input');
    manualSimInput.type = 'checkbox';
    manualSimInput.checked = true;
    manualSim.append(manualSimInput, document.createTextNode(' Simulación'));
    const saveManual = document.createElement('button');
    saveManual.className = 'btn btn-primary';
    saveManual.type = 'submit';
    saveManual.textContent = 'Agregar al registro';
    manual.append(manualSim, saveManual);
    manual.addEventListener('submit', async (event) => {
      event.preventDefault();
      const result = await hub.addManual({
        symbol: symbol.value,
        side: side.value,
        qty: qty.value,
        entry_price: entryPrice.value,
        exit_price: exitPrice.value,
        entry_at: when.value,
        pnl: pnl.value,
        sim: manualSimInput.checked,
      });
      if (result.error) return note(view, result.error, true);
      if (!result.accepted.length) return note(view, 'Ese fill ya estaba. No lo duplico.', true);
      note(view, `Quedó en el registro. XP: ${result.awarded}. No se edita.`);
      paintLevel();
      renderList(list);
    });
    view.append(manual);

    view.append(h3('Registro'));
    view.append(p('Solo se agrega. No hay botón de editar ni de borrar.'));
    const list = document.createElement('div');
    list.className = 'trade-list';
    view.append(list);
    renderList(list);
    const mark = markSummary(hub.snapshot());
    view.append(h3('Tu marca de disciplina'));
    view.append(p(`Importadas que cuentan: ${mark.imported}. Manuales, fuera: ${mark.manual}. Simulación, fuera de la marca real: ${mark.sim}. Verificadas: ${mark.verified}. Coincidieron con un plan anterior al fill: ${mark.followed}. Esto no es un ranking por dinero.`));

    function confirmButton(host, produce) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-primary';
      button.textContent = 'Importar todas las operaciones del archivo';
      button.addEventListener('click', async () => {
        const parsed = produce();
        if (!parsed.ok) return note(host, parsed.error || 'No se pudo leer.', true);
        const result = await hub.importRows(parsed.rows);
        if (result.error) return note(host, result.error, true);
        note(host, `Entraron ${result.accepted.length}. Ya estaban ${result.dupes.length}. XP de esta tanda: ${result.awarded}. Pérdida y ganancia suman igual.`);
        paintLevel();
        renderList(list);
      });
      host.append(button);
    }

    function renderList(host) {
      host.replaceChildren();
      const trades = hub.snapshot().trades;
      if (!trades.length) {
        host.append(p('Todavía no hay operaciones en este registro.'));
        return;
      }
      for (const trade of trades) {
        const row = document.createElement('article');
        row.className = 'trade-row';
        const tier = document.createElement('span');
        tier.className = 'tier';
        tier.textContent = trade.tier === 'importado' ? '🟡 Importado' : '⚪ Manual';
        const title = document.createElement('strong');
        title.textContent = `${trade.symbol} · ${trade.side === 'long' ? 'largo' : 'corto'} · ${trade.qty}`;
        const meta = document.createElement('p');
        const bits = [stamp(trade.entry_at)];
        if (trade.pnl != null) bits.push(`statement ${trade.pnl}`);
        if (trade.sim) bits.push('simulación');
        if (!countsInMark(trade)) bits.push('fuera de la marca');
        if (trade.followed_plan) bits.push('coincide con el plan');
        meta.textContent = bits.join(' · ');
        row.append(tier, title, meta);
        host.append(row);
      }
    }
  }

  function renderSchool(view) {
    const state = hub.snapshot();
    view.append(p('Diez volúmenes, diez grados. Para abrir el siguiente hay que sacar 8 de 10. La clave sale después de enviar, no antes.'));
    const nav = document.createElement('div');
    nav.className = 'choice-row';
    const stage = document.createElement('div');
    view.append(nav, stage);
    for (let volume = 1; volume <= 10; volume += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      const unlocked = volumeUnlocked(state, volume);
      const passed = passedVolume(state, volume);
      button.textContent = passed ? `Vol. ${volume} · aprobado` : unlocked ? `Vol. ${volume}` : `Vol. ${volume} · cerrado`;
      button.disabled = !unlocked;
      button.addEventListener('click', () => showVolume(volume));
      nav.append(button);
    }
    const firstOpen = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find((volume) => volumeUnlocked(state, volume) && !passedVolume(state, volume)) || 1;
    showVolume(firstOpen);

    function showVolume(volume) {
      const data = VOLUMES[volume];
      stage.replaceChildren();
      stage.append(h3(data.title));
      if (!volumeUnlocked(hub.snapshot(), volume)) {
        stage.append(p('Aprueba el volumen anterior con 8 de 10 para abrir este grado.'));
        return;
      }
      hub.readLesson(volume, 0);
      const lesson = document.createElement('div');
      lesson.className = 'lesson';
      lesson.innerHTML = renderMarkdown(data.lessonMd);
      stage.append(lesson);
      const quizButton = document.createElement('button');
      quizButton.type = 'button';
      quizButton.className = 'btn btn-primary';
      quizButton.textContent = `Tomar el quiz del volumen ${volume}`;
      quizButton.addEventListener('click', () => showQuiz(volume));
      stage.append(quizButton);
    }

    function showQuiz(volume) {
      const data = VOLUMES[volume];
      stage.replaceChildren();
      stage.append(h3(`Quiz · volumen ${volume}`));
      stage.append(p('10 preguntas. Las de opción se califican solas. Las cortas se comparan con las ideas de la clave. 8 de 10 abre el siguiente grado.'));
      const form = document.createElement('form');
      form.className = 'quiz';
      for (const question of data.questions) {
        const box = document.createElement('fieldset');
        const legend = document.createElement('legend');
        legend.textContent = `${question.n}. ${question.prompt}`;
        box.append(legend);
        if (question.kind === 'mc') {
          for (const option of question.options) {
            const label = document.createElement('label');
            label.className = 'check';
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = `q-${question.n}`;
            input.value = option.id;
            label.append(input, document.createTextNode(` ${option.id}) ${option.text}`));
            box.append(label);
          }
        } else {
          const area = document.createElement('textarea');
          area.name = `q-${question.n}`;
          area.rows = 3;
          box.append(area);
        }
        form.append(box);
      }
      const submit = document.createElement('button');
      submit.className = 'btn btn-primary';
      submit.type = 'submit';
      submit.textContent = 'Enviar quiz';
      form.append(submit);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const answers = {};
        for (const question of data.questions) {
          if (question.kind === 'mc') {
            const picked = form.querySelector(`input[name="q-${question.n}"]:checked`);
            answers[question.n] = picked ? picked.value : '';
          } else {
            answers[question.n] = form.querySelector(`[name="q-${question.n}"]`).value;
          }
        }
        const key = await loadClave(volume);
        const graded = gradeAnswers(data.questions, answers, key);
        const saved = await hub.submitQuiz({
          volume,
          score: graded.score,
          passed: graded.passed,
          answers,
        });
        showResult(volume, graded, saved.awarded || 0);
        paintLevel();
      });
      stage.append(form);
    }

    function showResult(volume, graded, awarded) {
      stage.replaceChildren();
      stage.append(h3(`${graded.score} de ${graded.total}`));
      stage.append(p(graded.passed
        ? `Aprobado. La insignia Estudiante Vol. ${volume} ya está en Personaje. XP de este pase: ${awarded}.`
        : 'Todavía no. Hace falta 8 de 10. Puedes volver a intentarlo. La clave está abajo para estudiar.'));
      if (graded.passed && volume < 10) stage.append(p(`El volumen ${volume + 1} quedó abierto.`));
      const keyBox = document.createElement('div');
      keyBox.className = 'lesson';
      for (const item of graded.details) {
        const block = document.createElement('article');
        const heading = document.createElement('h3');
        heading.textContent = `${item.n}. ${item.ok ? 'Bien' : 'Revisa'}${item.letter ? ` · clave ${item.letter}` : ''}`;
        const text = document.createElement('p');
        text.textContent = item.explanation;
        block.append(heading, text);
        keyBox.append(block);
      }
      stage.append(keyBox);
    }
  }

  function renderProgress(view) {
    const state = hub.snapshot();
    const day = todayET();
    const mission = missionStatus(state);
    view.append(p(`Nivel ${state.level}. ${xpIntoLevel(state.xp)} / 100 XP hacia el siguiente. Hoy van ${xpUsedOn(state, day)} de ${DAILY_CAP}. El tope es para todos: pérdida, ganancia, plan y quiz.`));
    const bar = document.createElement('div');
    bar.className = 'xp-bar';
    const fill = document.createElement('span');
    fill.style.width = `${xpIntoLevel(state.xp)}%`;
    bar.append(fill);
    view.append(bar);
    view.append(p(`Racha: ${state.streak} día${state.streak === 1 ? '' : 's'}. Congeladores: ${state.streakFreezes}. Si falta un día y tienes uno, se usa solo. Se ganan en los días 7, 30 y 100.`));
    view.append(h3('Misión de hoy'));
    view.append(checkLine(mission.plan, 'Escribir el plan'));
    view.append(checkLine(mission.trade, 'Registrar una operación, aunque sea de simulación'));
    view.append(checkLine(mission.lesson, 'Abrir una lección'));
    const claim = document.createElement('button');
    claim.type = 'button';
    claim.className = 'btn btn-primary';
    claim.textContent = mission.claimed ? 'Misión de hoy reclamada' : 'Reclamar misión';
    claim.disabled = !mission.done || mission.claimed;
    claim.addEventListener('click', async () => {
      const result = await hub.claimMission();
      note(view, result.error || `Listo. XP: ${result.awarded}.`);
      paintLevel();
      if (current === 'progress') open('progress');
    });
    view.append(claim);
    const badges = earnedBadges(state);
    view.append(h3('Insignias'));
    view.append(p(badges.length ? badges.map((id) => findItem('badge', id)?.name || id).join(' · ') : 'Todavía no hay insignias. Salen de la constancia y de la escuela, no del resultado.'));
  }

  function renderChart(view) {
    view.append(p('Widget gratis de TradingView. No es una señal y no es tu plataforma de ejecución. No hay otra fuente de datos.'));
    const delay = document.createElement('p');
    delay.className = 'delay-flag';
    delay.textContent = 'Datos con 10 min de retraso';
    view.append(delay);
    const limit = document.createElement('p');
    limit.className = 'help';
    limit.append(document.createTextNode('Los símbolos son CME_MINI:NQ1!, CME_MINI:MNQ1! y COMEX:GC1!. El embed gratis responde que el futuro CME solo está en TradingView, así que el recuadro puede quedar vacío. Ábrelo allá, con el mismo retraso: '));
    const links = [
      ['NQ', 'https://es.tradingview.com/chart/?symbol=CME_MINI%3ANQ1!'],
      ['MNQ', 'https://es.tradingview.com/chart/?symbol=CME_MINI%3AMNQ1!'],
      ['Oro', 'https://es.tradingview.com/chart/?symbol=COMEX%3AGC1!'],
    ];
    links.forEach((item, index) => {
      if (index) limit.append(document.createTextNode(' · '));
      const a = document.createElement('a');
      a.href = item[1];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = item[0];
      limit.append(a);
    });
    limit.append(document.createTextNode('.'));
    view.append(limit);
    const row = document.createElement('div');
    row.className = 'choice-row';
    const host = document.createElement('div');
    host.className = 'tv-host';
    view.append(row, host);
    const mount = (symbol) => {
      host.replaceChildren();
      const wrap = document.createElement('div');
      wrap.className = 'tradingview-widget-container';
      const widget = document.createElement('div');
      widget.className = 'tradingview-widget-container__widget';
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
      script.async = true;
      script.type = 'text/javascript';
      script.textContent = JSON.stringify({
        autosize: true,
        symbol,
        interval: '5',
        timezone: 'America/New_York',
        theme: 'dark',
        style: '1',
        locale: 'es',
        backgroundColor: '#0B1A33',
        hide_top_toolbar: false,
        allow_symbol_change: false,
        save_image: false,
        calendar: false,
        support_host: 'https://www.tradingview.com',
      });
      wrap.append(widget, script);
      host.append(wrap);
    };
    SYMBOLS.forEach((symbol, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      if (index === 0) button.classList.add('is-on');
      button.textContent = symbol.label;
      button.addEventListener('click', () => {
        for (const other of row.querySelectorAll('button')) other.classList.remove('is-on');
        button.classList.add('is-on');
        mount(symbol.id);
      });
      row.append(button);
    });
    mount(SYMBOLS[0].id);
  }

  return {
    attach(next) {
      hub = next;
      paintLevel();
      if (next.warning) {
        const banner = document.getElementById('hud-banner');
        if (banner) {
          banner.hidden = false;
          banner.textContent = next.warning;
        }
      }
    },
    close,
    paintLevel,
  };
}

function soonRow(items) {
  const row = document.createElement('div');
  row.className = 'choice-row';
  for (const item of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.disabled = true;
    button.textContent = `${item.name} · Próximamente`;
    row.append(button);
  }
  return row;
}

function tradeTable(rows) {
  const table = document.createElement('table');
  const head = document.createElement('tr');
  for (const label of ['Fill', 'Instrumento', 'Lado', 'Hora', 'Statement']) {
    const cell = document.createElement('th');
    cell.textContent = label;
    head.append(cell);
  }
  table.append(head);
  for (const row of rows) {
    const line = document.createElement('tr');
    for (const value of [row.fill_id, row.symbol, row.side, stamp(row.entry_at), row.pnl ?? '']) {
      const cell = document.createElement('td');
      cell.textContent = String(value);
      line.append(cell);
    }
    table.append(line);
  }
  return table;
}

function field(form, label, type, opts = {}) {
  const wrap = document.createElement('label');
  wrap.textContent = label;
  let input;
  if (type === 'select') {
    input = document.createElement('select');
    for (const option of opts.options) {
      const node = document.createElement('option');
      if (Array.isArray(option)) {
        node.value = option[0];
        node.textContent = option[1];
      } else {
        node.value = option;
        node.textContent = option;
      }
      if (node.value === opts.value) node.selected = true;
      input.append(node);
    }
  } else if (type === 'area') {
    input = document.createElement('textarea');
    input.rows = 3;
    input.value = opts.value || '';
  } else {
    input = document.createElement('input');
    input.type = type === 'number' ? 'number' : 'text';
    if (opts.min != null) input.min = String(opts.min);
    if (opts.max != null) input.max = String(opts.max);
    if (opts.step != null) input.step = String(opts.step);
    input.value = opts.value ?? '';
  }
  wrap.append(input);
  form.append(wrap);
  return input;
}

function h3(text) {
  const node = document.createElement('h3');
  node.textContent = text;
  return node;
}

function p(text) {
  const node = document.createElement('p');
  node.className = 'help';
  node.textContent = text;
  return node;
}

function note(host, text, bad = false) {
  let node = host.querySelector('.form-note');
  if (!node) {
    node = document.createElement('p');
    node.className = 'form-note';
    host.append(node);
  }
  node.classList.toggle('is-bad', bad);
  node.textContent = text;
}

function checkLine(on, text) {
  const node = document.createElement('p');
  node.className = 'mission-line';
  node.textContent = `${on ? '✓' : '○'} ${text}`;
  return node;
}

function stamp(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('es-PR', {
    timeZone: 'America/New_York',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function localStamp(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
