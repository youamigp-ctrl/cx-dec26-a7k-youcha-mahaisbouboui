(() => {
  "use strict";

  // ---------- Utilitaires ----------
  const $view = document.getElementById("view");
  const $show = document.getElementById("show");
  const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const WD = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const WD3 = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Mode test : ajouter ?date=2026-12-21T10:30 à l'adresse
  function now() {
    const q = new URLSearchParams(location.search).get("date");
    if (q) {
      const [d, t = "09:00"] = q.split("T");
      const [y, m, dd] = d.split("-").map(Number);
      const [h, mi] = t.split(":").map(Number);
      return new Date(y, m - 1, dd, h, mi || 0);
    }
    return new Date();
  }
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parseYmd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const mins = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmtT = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`; };
  const fmtLong = (s) => { const d = parseYmd(s); return `${WD[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  const fmtShort = (s) => { const d = parseYmd(s); return `${WD3[d.getDay()]} ${d.getDate()} déc.`; };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const mapUrl = (q) => `https://maps.apple.com/?q=${encodeURIComponent(q)}`;

  const store = {
    get(k, def) { try { const v = localStorage.getItem("cancun:" + k); return v == null ? def : JSON.parse(v); } catch { return def; } },
    set(k, v) { try { localStorage.setItem("cancun:" + k, JSON.stringify(v)); } catch {} },
  };

  const dayIndex = (date) => DAYS.findIndex((d) => d.date === date);

  function dinnerFor(date) {
    const saved = store.get("dinners", {});
    const def = DINNER_DEFAULT[date] || { r: "", t: "19:30" };
    return { done: false, ...def, ...(saved[date] || {}) };
  }
  function saveDinner(date, patch) {
    const all = store.get("dinners", {});
    all[date] = { ...dinnerFor(date), ...patch };
    store.set("dinners", all);
  }

  // ---------- Blocs réutilisables ----------
  function timeline(day, isToday) {
    const t = now();
    const cur = t.getHours() * 60 + t.getMinutes();
    const items = day.items;
    let nowIdx = -1;
    const rows = items.map((it, i) => {
      const s = mins(it.s);
      let e = it.e ? mins(it.e) : null;
      if (e == null) {
        const next = items.slice(i + 1).find((x) => mins(x.s) > s);
        e = next ? mins(next.s) : s + 60;
      }
      let state = "";
      if (isToday) {
        if (cur >= e) state = "past";
        else if (cur >= s && nowIdx === -1) { state = "now"; nowIdx = i; }
      }
      const actions = [];
      if (it.place) actions.push(`<a href="${mapUrl(it.place)}" target="_blank" rel="noopener">📍 Plan</a>`);
      if (it.link) actions.push(`<a href="${it.link}">Ouvrir →</a>`);
      if (it.wa) actions.push(`<a href="https://wa.me/${MTS_WA}?text=${encodeURIComponent(WA_MSG[it.wa])}" target="_blank" rel="noopener">💬 WhatsApp MTS</a>`);
      return `<li class="${it.key ? "key " : ""}${state}">
        <div class="time">${fmtT(it.s)}${it.e ? `<small>→ ${fmtT(it.e)}</small>` : ""}</div>
        <div><div class="txt">${esc(it.txt)}${state === "now" ? '<span class="now-badge">EN COURS</span>' : ""}</div>
        ${it.sub ? `<div class="sub">${esc(it.sub)}</div>` : ""}
        ${actions.length ? `<div class="actions">${actions.join("")}</div>` : ""}</div>
      </li>`;
    });
    return `<div class="card tight"><ul class="tl">${rows.join("")}</ul></div>`;
  }

  function dinnerBlock(day) {
    if (!day.dinner) return "";
    if (!day.dinner.cand) {
      return `<h2>Souper</h2><div class="card dinner"><div class="ico">🍽️</div><div class="grow">${esc(day.dinner.note || "")}</div></div>`;
    }
    const d = dinnerFor(day.date);
    const opt = DINNER_OPTS[d.r] || DINNER_OPTS[""];
    const pills = [];
    if (opt.resa) pills.push(d.done ? '<span class="pill ok">Réservé ✓</span>' : '<span class="pill todo">À réserver</span>');
    if (d.r === "sushi") pills.push('<span class="pill">Sans réservation</span>');
    if (opt.formal) pills.push('<span class="pill">Tenue formelle</span>');
    const menuLink = opt.menu ? `<div class="small" style="margin-top:6px"><a href="#restos/${opt.menu}">Voir mon menu halal ${esc(MENUS[opt.menu].name)} →</a></div>` : "";
    return `<h2>Souper</h2>
      <div class="card"><div class="dinner"><div class="ico">🍽️</div><div class="grow">
        <div><b>${d.r ? esc(opt.label) : "À décider"}</b> · ${fmtT(d.t)}</div>
        <div style="margin-top:4px">${pills.join("")}</div>
        ${day.dinner.note ? `<div class="small muted" style="margin-top:4px">${esc(day.dinner.note)}</div>` : ""}
        ${menuLink}
        <div class="small" style="margin-top:4px"><a href="#restos/soupers">Modifier mes soupers</a></div>
      </div></div></div>`;
  }

  // Programme santé du jour : liste triée par heure
  function healthRows(date) {
    const H = HEALTH, rows = [];
    const mt = H.morningTimes[date] || H.morningDefault;
    rows.push({ t: mt, ico: "🌅", what: "Déjeuner", lui: "1 Bio-K+", elle: "1 Bio-K+ + GABA + berbérine (sa routine)", note: H.diveNote[date] });
    if (date === "2026-12-18") rows.push({ t: "12:30", ico: "✈️", what: "Avant le vol (loading Bio-K+)", both: "1 Bio-K+ chacun" });
    const ly = H.lytes[date];
    if (ly) rows.push({ t: ly.t, ico: "💧", what: "Krono Lytes Fizz", both: "1 comprimé chacun dans une bouteille d'eau", note: ly.note });
    if (date !== "2026-12-28") rows.push({ t: "17:00", ico: "🍫", what: "Chocolat Lindt 85 % (selon l'envie)", both: "≈ 20 g chacun, entre 17 h et 18 h" });
    const en = H.energy[date];
    if (en) rows.push({ t: en.t, ico: "💪", what: "Formule énergie / focus", lui: "L-citrulline 5 g + L-théanine 250 mg (1 capsule) dans un grand verre d'eau, 45 à 60 min avant la soirée", note: en.note });
    const et = H.eveningTimes[date] || H.eveningDefault;
    rows.push({ t: et, ico: "🌙", what: "Soir, avant le coucher", both: "Magnésium en poudre dans de l'eau tiède + 1 safran affron", note: H.eveningNotes[date] });
    return rows.sort((a, b) => mins(a.t) - mins(b.t));
  }

  function suppBlock(day) {
    const rows = healthRows(day.date);
    const label = (t) => (t === "23:59" ? "Retour" : fmtT(t));
    const no = HEALTH.noEnergy[day.date];
    return `<h2>💊 Santé du jour</h2><div class="card tight"><ul class="tl">${rows.map((r) => `
      <li><div class="time">${label(r.t)}</div><div>
        <div class="txt">${r.ico} <b>${esc(r.what)}</b></div>
        ${r.both ? `<div class="sub"><b>Vous deux :</b> ${esc(r.both)}</div>` : ""}
        ${r.lui ? `<div class="sub"><b>Lui :</b> ${esc(r.lui)}</div>` : ""}
        ${r.elle ? `<div class="sub"><b>Elle :</b> ${esc(r.elle)}</div>` : ""}
        ${r.note ? `<div class="sub">→ ${esc(r.note)}</div>` : ""}
      </div></li>`).join("")}</ul></div>
      ${no ? `<p class="small muted" style="padding:0 4px">🚫 ${esc(no)}</p>` : ""}
      <p class="small muted" style="padding:0 4px">Rappel prudent, pas un avis médical.</p>`;
  }

  function dayBody(day, isToday) {
    let h = timeline(day, isToday);
    if (day.reminders && day.reminders.length) {
      h += `<div class="box amber"><h3>⚠️ À ne pas oublier</h3><ul>${day.reminders.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>`;
    }
    const adk = [];
    if (isToday) { const p = periodNow(); adk.push(`<a href="#adhkar/${p}">📿 Adhkar du ${p} →</a>`); }
    if (day.travel) adk.push(`<a href="#adhkar/voyage">🧳 Dua du voyage →</a>`);
    if (adk.length) h += `<div class="box plain adk-links">${adk.join("")}</div>`;
    h += dinnerBlock(day);
    if (day.tips && day.tips.length) {
      h += `<h2>Conseils du jour</h2><div class="box plain"><ul>${day.tips.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>`;
    }
    if (day.ideas && day.ideas.length) {
      h += `<div class="box plain"><details><summary>💡 Idées si l'envie vous prend (facultatif)</summary><ul style="margin-top:8px">${day.ideas.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></details></div>`;
    }
    h += suppBlock(day);
    return h;
  }

  function dayHeader(day, label) {
    const i = dayIndex(day.date);
    const next = DAYS[i + 1];
    return `<div class="hero"><div class="dayhead"><div class="grow">
        <div class="eyebrow">${label ? esc(label) + " · " : ""}${cap(fmtLong(day.date))} · Jour ${i + 1}/${DAYS.length}</div>
        <h1>${esc(day.title)}</h1>
      </div><div class="emoji">${day.emoji}</div></div>
      ${next ? `<a class="tomorrow" href="#day/${next.date}">Demain <span>→</span> <b>${esc(next.short)}</b></a>` : `<div class="tomorrow">Bon retour à la maison ❄️</div>`}</div>`;
  }

  // ---------- Vues ----------
  function viewToday() {
    const t = now();
    const today = ymd(t);
    const day = DAYS.find((d) => d.date === today);
    if (day) return dayHeader(day, "Aujourd'hui") + dayBody(day, true);

    if (today < TRIP.start) {
      const done = store.get("pre", {});
      const first = DAYS[0];
      return `<div class="eyebrow">${cap(fmtLong(today))}</div><h1>Avant le départ</h1>
        <a class="tomorrow" href="#day/${first.date}">Premier jour <span>→</span> <b>${cap(fmtShort(first.date))} · ${esc(first.short)}</b></a>
        <h2>À préparer</h2>
        <div class="card tight"><ul class="check">${PRETRIP.map((p, i) => `
          <li class="${done[i] ? "done" : ""}"><input type="checkbox" data-pre="${i}" ${done[i] ? "checked" : ""} id="pre${i}"><label for="pre${i}"><span>${esc(p)}</span></label></li>`).join("")}
        </ul></div>
        <div class="box plain"><p>Les cases cochées restent sur ce téléphone seulement.</p></div>`;
    }
    return `<h1>Bon retour ! ❄️</h1><p class="muted">Le voyage est terminé. Tout le planning reste consultable dans l'onglet Planning.</p>`;
  }

  function viewPlan() {
    const today = ymd(now());
    return `<h1>Planning</h1><div class="eyebrow">${esc(TRIP.hotel)} · 18 – 28 décembre</div>
      <div class="card tight daylist" style="margin-top:14px">${DAYS.map((d, i) => `
        <a href="#day/${d.date}" class="${d.date === today ? "today" : ""}">
          <div class="emoji">${d.emoji}</div>
          <div class="grow"><div class="d">${cap(fmtShort(d.date))} · Jour ${i + 1}${d.date === today ? " · aujourd'hui" : ""}</div>
          <div class="t">${esc(d.title)}</div><div class="s">${esc(d.short)}</div></div>
          <div class="chev">›</div></a>`).join("")}
      </div>`;
  }

  function viewDay(date) {
    const i = dayIndex(date);
    if (i < 0) return viewPlan();
    const day = DAYS[i];
    const isToday = date === ymd(now());
    const prev = DAYS[i - 1], next = DAYS[i + 1];
    return `<div class="daynav">
        ${prev ? `<a href="#day/${prev.date}">‹ ${cap(fmtShort(prev.date))}</a>` : `<a href="#plan">‹ Planning</a>`}
        ${next ? `<a href="#day/${next.date}">${cap(fmtShort(next.date))} ›</a>` : "<span></span>"}
      </div>` + dayHeader(day, isToday ? "Aujourd'hui" : "") + dayBody(day, isToday);
  }

  let menuFilter = "all";
  function viewRestos(sub) {
    if (!sub) {
      const d = DAYS.find((x) => x.date === ymd(now()));
      const r = d && d.dinner && d.dinner.cand ? DINNER_OPTS[dinnerFor(d.date).r] : null;
      sub = r && r.menu ? r.menu : "soupers";
    }
    const seg = `<div class="seg">
      <a href="#restos/soupers" class="${sub === "soupers" ? "on" : ""}">Mes soupers</a>
      <a href="#restos/chianti" class="${sub === "chianti" ? "on" : ""}">Chianti</a>
      <a href="#restos/umami" class="${sub === "umami" ? "on" : ""}">Umami</a></div>`;
    return `<h1>Restos</h1>${seg}` + (sub === "soupers" ? viewSoupers() : viewMenu(sub));
  }

  function viewMenu(key) {
    const m = MENUS[key];
    if (!m) return "";
    const match = (r) => menuFilter === "all" || (menuFilter === "g" ? r === "g" : r !== "g");
    let count = 0;
    const secs = m.sections.map((s) => {
      const items = s.items.filter((it) => match(it.r));
      count += items.length;
      if (!items.length) return "";
      return `<h2>${esc(s.name)}</h2><div class="card tight">${items.map((it) => `
        <div class="dish"><div class="row"><div class="n">${esc(it.n)}${it.ty ? `<span class="ty">${esc(it.ty)}</span>` : ""}</div>
        <span class="risk ${RISK[it.r].cls}">${RISK[it.r].label}</span></div>
        <div class="o">${esc(it.o)}</div>
        ${it.ask ? `<div class="ask" data-say="${esc(it.ask)}">💬 « ${esc(it.ask)} »</div>` : ""}</div>`).join("")}</div>`;
    }).join("");
    return `<div class="eyebrow" style="margin-top:8px">${esc(m.sub)} · seulement les plats pesco-végé/halal inclus</div>
      <div class="chips">
        <button data-filter="all" class="${menuFilter === "all" ? "on" : ""}">Tout</button>
        <button data-filter="g" class="${menuFilter === "g" ? "on" : ""}">🟢 Sûr seulement</button>
        <button data-filter="ask" class="${menuFilter === "ask" ? "on" : ""}">🟡🟠 À demander</button>
      </div>
      ${secs || '<p class="muted">Aucun plat pour ce filtre.</p>'}
      <div class="box red"><details><summary>🚫 À éviter (porc, viande, poulet)</summary>
        ${m.avoid.map(([k, v]) => `<p><b>${esc(k)} :</b> ${esc(v)}</p>`).join("")}
        ${m.paid ? `<p><b>Payant :</b> ${esc(m.paid)}</p>` : ""}</details></div>
      <div class="box plain"><details><summary>ℹ️ Logistique & légende</summary><ul style="margin-top:8px">
        ${m.logistics.map((l) => `<li>${esc(l)}</li>`).join("")}
        <li>🟢 Sûr : ingrédients sûrs, sans alcool.</li><li>🟡 Alcool : vin, saké ou mirin dans la recette.</li>
        <li>🟠 À vérifier : friteuse ou plaque partagée, bouillon, gélatine.</li>
        <li>Touchez une phrase 💬 pour l'afficher en grand au serveur.</li></ul></details></div>`;
  }

  function viewSoupers() {
    const slots = DAYS.filter((d) => d.dinner && d.dinner.cand);
    const counts = {};
    slots.forEach((d) => { const r = dinnerFor(d.date).r; counts[r] = (counts[r] || 0) + 1; });
    const warns = [];
    if ((counts.chianti || 0) > 3) warns.push("Plus de 3 soupers au Chianti : le site en annonce 1 par tranche de 3 nuits.");
    if ((counts.sushi || 0) > 1) warns.push("Le bar à sushis est limité à 1 souper par séjour.");
    if ((counts.teppan || 0) > 1) warns.push("Plus d'un Teppanyaki : à confirmer au Guest Experience.");
    const todo = slots.filter((d) => { const x = dinnerFor(d.date); return DINNER_OPTS[x.r]?.resa && !x.done; }).length;

    return `
      <div class="box amber"><h3>📌 Au Guest Experience (lobby), dès l'arrivée</h3>
        <p><b>Quand :</b> le 18 déc. après le check-in (≈ 20 h 15). Si c'est fermé, le 19 au matin.</p>
        <p><b>1.</b> Faire confirmer le <b>quota de chaque resto</b> pour nos 10 nuits.<br>
        <b>2.</b> Ajuster les soirs ci-dessous selon la réponse.<br>
        <b>3.</b> Tout réserver d'un coup et faire noter : sans porc, sans alcool en cuisine, pesco-végé.</p>
        <p class="small"><a href="#phrases">Les questions toutes prêtes (Phrases → Guest Experience) →</a></p></div>

      <div class="box plain"><details open><summary>🧭 Ce que dit le site du NYX (quotas par resto, à confirmer)</summary><ul style="margin-top:8px">
        <li><b>Chianti :</b> « 1 souper offert par tranche de 3 nuits », donc probablement <b>3</b> pour 10 nuits. Réservation obligatoire.</li>
        <li><b>Umami Teppanyaki :</b> réservation obligatoire, séjour d'au moins 5 nuits. Le nombre n'est pas précisé : à demander.</li>
        <li><b>Umami bar à sushis :</b> <b>1</b> souper (séjour d'au moins 3 nuits), sans réservation.</li>
        <li>Teppanyaki : demander que la plaque soit nettoyée. Si c'est impossible, prendre le Chianti à la place.</li>
        <li>Soirs exclus : 18 (arrivée), 21 (Xcaret), 24 (réveillon), 27 (centre-ville).</li>
      </ul></details></div>

      ${todo ? `<p class="small muted" style="padding:0 4px">Plan proposé ci-dessous : ${todo} soir${todo > 1 ? "s" : ""} encore à réserver.</p>` : `<div class="box green"><h3>✅ Tous les soupers à réservation sont réservés</h3></div>`}

      ${warns.length ? `<div class="box red"><ul>${warns.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}

      <h2>Mes soirs possibles</h2>
      <div class="card tight">${slots.map((d) => {
        const x = dinnerFor(d.date);
        const opt = DINNER_OPTS[x.r] || DINNER_OPTS[""];
        return `<div class="slot"><div class="top"><b>${cap(fmtShort(d.date))}</b><span class="small muted">${d.emoji} ${esc(d.title)}</span></div>
          ${d.dinner.note ? `<div class="small muted">${esc(d.dinner.note)}</div>` : ""}
          <div class="ctrls">
            <select data-din="${d.date}">${Object.entries(DINNER_OPTS).map(([k, o]) => `<option value="${k}" ${k === x.r ? "selected" : ""}>${esc(o.label)}</option>`).join("")}</select>
            <input type="time" step="900" value="${x.t}" data-dint="${d.date}">
            ${opt.resa ? `<label class="chk"><input type="checkbox" data-dind="${d.date}" ${x.done ? "checked" : ""}> Réservé</label>` : ""}
          </div></div>`;
      }).join("")}</div>
      <p class="small muted" style="padding:0 4px">Proposition de départ, à modifier selon la réponse du Guest Experience. Les choix restent sur ce téléphone seulement.</p>`;
  }

  // Adhkar du matin jusqu'à 15 h (≈ Asr), du soir ensuite
  const periodNow = () => (now().getHours() < 15 ? "matin" : "soir");
  const adhKey = (p) => `adh:${ymd(now())}:${p}`;
  let adhPeriod = null;
  function viewAdhkar(arg) {
    if (arg === "matin" || arg === "soir") adhPeriod = arg;
    const p = adhPeriod || periodNow();
    const counts = store.get(adhKey(p), {});
    let k = 0;
    const secs = ADHKAR.map((s) => {
      const items = s.items.map((it) => {
        const id = k++;
        if (it.period && it.period !== p) return "";
        const c = counts[id] || 0;
        const done = it.n && c >= it.n;
        return `<div class="dk${done ? " done" : ""}"${it.n ? ` data-adh="${id}" data-n="${it.n}"` : ""}>
          <div class="dk-t" dir="rtl">${esc(it.t)}</div>
          <div class="ar" dir="rtl" lang="ar">${esc(it.txt)}</div>
          ${it.n ? `<div class="dk-c">${done ? "✓ " : ""}${Math.min(c, it.n)} / ${it.n}${it.n > 1 && !done ? " · touchez pour compter" : ""}</div>` : ""}
        </div>`;
      }).join("");
      return `<h2 ${s.id ? `id="sec-${s.id}"` : ""}><span dir="rtl" lang="ar" class="ar-h">${esc(s.sec)}</span> · ${esc(s.fr)}</h2><div class="card tight">${items}</div>`;
    }).join("");
    return `<h1>Adhkar</h1>
      <div class="seg"><a href="#adhkar/matin" class="${p === "matin" ? "on" : ""}">☀️ Matin</a><a href="#adhkar/soir" class="${p === "soir" ? "on" : ""}">🌙 Soir</a></div>
      ${secs}
      <p class="small" style="text-align:center"><a href="#adhkar/${p}" data-adh-reset="${p}">Remettre les compteurs à zéro</a></p>`;
  }

  function viewPhrases() {
    let n = 0;
    return `<h1>Phrases utiles</h1><div class="eyebrow">Touchez une phrase pour l'afficher en grand</div>
      ${PHRASES.map((c) => `<h2>${esc(c.cat)}</h2><div class="card tight">${c.items.map((p) => `
        <div class="phr" data-ph="${n++}"><div class="es">${esc(p.es)}</div>${p.en ? `<div class="en">${esc(p.en)}</div>` : ""}<div class="fr">${esc(p.fr)}</div></div>`).join("")}</div>`).join("")}`;
  }
  const allPhrases = () => PHRASES.flatMap((c) => c.items);

  function viewInfos() {
    const places = [
      ["NYX Hotel", "NYX Hotel Cancun"], ["Beach Palace (navette Xcaret)", "Beach Palace Cancun"],
      ["Sotavento (plongée)", "Hotel Sotavento Cancun"], ["La Isla", "La Isla Cancun"],
      ["Musée Maya", "Museo Maya de Cancun"], ["Ferry Playa Tortugas", "Ultramar Playa Tortugas Cancun"],
      ["Mercado 28", "Mercado 28 Cancun"], ["Las Palapas", "Parque Las Palapas Cancun"],
      ["Aéroport CUN", "Cancun International Airport Terminal 3"],
    ];
    return `<h1>Infos</h1>
      ${INFOS.map((b) => `<div class="card tight"><div class="infotitle">${esc(b.title)}</div>${b.rows.map(([k, v]) => `<div class="kv"><div class="k">${esc(k)}</div><div>${/^\+[\d ]+$/.test(v) ? `<a href="https://wa.me/${v.replace(/[^\d]/g, "")}?text=${encodeURIComponent(WA_MSG.retour)}" target="_blank" rel="noopener">💬 ${esc(v)}</a>` : esc(v)}</div></div>`).join("")}</div>`).join("")}
      <h2>Mes notes privées</h2>
      <div class="card"><textarea id="notes" placeholder="Numéros de confirmation, contacts… Ces notes restent sur ce téléphone seulement."></textarea></div>
      <h2>Bonnes pratiques</h2>
      <div class="box plain"><ul>${GOOD_PRACTICES.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></div>
      <h2>💊 Programme santé</h2>
      <div class="box plain"><ul>
        <li><b>🌅 Déjeuner, tous les jours :</b> Lui : 1 Bio-K+. Elle : 1 Bio-K+ + GABA + berbérine (sa routine). Au déjeuner, quelle que soit l'heure.</li>
        <li><b>📦 Loading Bio-K+ le 18 :</b> 1 au déjeuner + 1 avant le vol, puis 1 par jour du 19 au 28 (24 capsules sur 30).</li>
        <li><b>🍫 17 h–18 h, selon l'envie :</b> Lindt 85 %, ≈ 20 g chacun (vérifier le poids d'un carré sur l'emballage).</li>
        <li><b>🌙 Soir, 30 à 60 min avant le coucher (≈ 22 h) :</b> vous deux, magnésium en poudre dans de l'eau tiède + 1 safran affron. Plus tôt le 22 (21 h), au retour le 21.</li>
        <li><b>💧 Krono Lytes :</b> 1 comprimé chacun le 20 (13 h), le 21 (midi), le 23 (fin de matinée) et le 26 (Playa Norte). 2 en réserve pour un coup de chaleur.</li></ul></div>
      <h2>💪 Formule énergie / focus (Lui)</h2>
      <div class="box plain"><ul>
        <li>L-citrulline 5 g + L-théanine 250 mg (1 capsule) dans un grand verre d'eau, 45 à 60 min avant une soirée tranquille.</li>
        <li><b>Jours prévus :</b> 19 (après le souper), 20 (17 h), 22 (17 h), 24 et 25 (17 h–18 h), 26 (≈ 20 h, après un grand verre d'eau), 27 (selon la dispo).</li>
        <li><b>Pas de formule :</b> 21 (Xcaret), 23 (Chichén Itzá), 28 (vol de retour).</li>
        <li class="small muted">Rappel prudent, pas un avis médical : en cas de doute, demander à un pharmacien.</li></ul></div>
      <h2>Plans</h2>
      <div class="maps">${places.map(([l, q]) => `<a href="${mapUrl(q)}" target="_blank" rel="noopener">📍 ${esc(l)}</a>`).join("")}</div>
      <div class="foot">Planning du 16 déc. 2026 · fonctionne hors ligne</div>`;
  }

  // ---------- Routage ----------
  function render() {
    const [route, arg] = (location.hash.slice(1) || "today").split("/");
    let html, tab = route;
    switch (route) {
      case "plan": html = viewPlan(); break;
      case "day": html = viewDay(arg); tab = arg === ymd(now()) ? "today" : "plan"; break;
      case "restos": html = viewRestos(arg); break;
      case "adhkar": html = viewAdhkar(arg); break;
      case "phrases": html = viewPhrases(); break;
      case "infos": html = viewInfos(); break;
      default: html = viewToday(); tab = "today";
    }
    $view.innerHTML = html;
    document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
    const notes = document.getElementById("notes");
    if (notes) notes.value = store.get("notes", "");
  }

  let lastHash = null;
  function onRoute() {
    render();
    if (location.hash === "#adhkar/voyage") document.getElementById("sec-voyage")?.scrollIntoView();
    else if (location.hash !== lastHash) window.scrollTo(0, 0);
    lastHash = location.hash;
  }

  // ---------- Événements ----------
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.pre != null) {
      const done = store.get("pre", {}); done[el.dataset.pre] = el.checked; store.set("pre", done);
      el.closest("li").classList.toggle("done", el.checked);
    } else if (el.dataset.din) { saveDinner(el.dataset.din, { r: el.value }); render(); }
    else if (el.dataset.dint) { saveDinner(el.dataset.dint, { t: el.value || "19:30" }); }
    else if (el.dataset.dind) { saveDinner(el.dataset.dind, { done: el.checked }); render(); }
  });
  document.addEventListener("input", (e) => { if (e.target.id === "notes") store.set("notes", e.target.value); });
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filter]");
    if (f) { menuFilter = f.dataset.filter; render(); return; }
    const rs = e.target.closest("[data-adh-reset]");
    if (rs) { e.preventDefault(); store.set(adhKey(rs.dataset.adhReset), {}); render(); return; }
    const ad = e.target.closest("[data-adh]");
    if (ad) {
      const p = adhPeriod || periodNow();
      const c = store.get(adhKey(p), {});
      const n = +ad.dataset.n, id = ad.dataset.adh;
      if ((c[id] || 0) < n) { c[id] = (c[id] || 0) + 1; store.set(adhKey(p), c); const y = scrollY; render(); scrollTo(0, y); }
      return;
    }
    const ph = e.target.closest("[data-ph]");
    if (ph) { const p = allPhrases()[+ph.dataset.ph]; openShow(p.es, p.en, p.fr); return; }
    const say = e.target.closest("[data-say]");
    if (say) { openShow(say.dataset.say); return; }
    if (e.target.closest("#show")) closeShow();
  });
  function openShow(es, en, fr) {
    $show.innerHTML = `<a class="close">Fermer ✕</a><div class="big">${esc(es)}</div>${en ? `<div class="en">${esc(en)}</div>` : ""}${fr ? `<div class="fr">${esc(fr)}</div>` : ""}`;
    $show.hidden = false;
  }
  function closeShow() { $show.hidden = true; }

  window.addEventListener("hashchange", onRoute);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  // Rafraîchit « en cours » chaque minute, sauf si l'utilisateur est en train de saisir
  setInterval(() => {
    const a = document.activeElement;
    if (a && /^(SELECT|INPUT|TEXTAREA)$/.test(a.tagName)) return;
    const r = (location.hash.slice(1) || "today").split("/")[0];
    if (r === "today" || r === "day") render();
  }, 60000);

  onRoute();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
