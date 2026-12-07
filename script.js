// Logica dell'app: tab dei giorni con scorrimento orizzontale, pannello del giorno, countdown

const ICONS = {
  flight: "✈️",
  city: "🏙️",
  glacier: "🧊",
  border: "🛂",
  mountain: "⛰️"
};

const FLAGS = { AR: "🇦🇷", CL: "🇨🇱" };

const TIP_META = {
  pratico:  { icona: "🧭", etichetta: "Pratico" },
  chicca:   { icona: "💎", etichetta: "Chicca" },
  mangiare: { icona: "🍽️", etichetta: "Mangiare" },
  pianoB:   { icona: "🌧️", etichetta: "Piano B" },
  avviso:   { icona: "⚠️", etichetta: "Attenzione" }
};
const FATTIBILE_META = {
  si:    { icona: "✅", etichetta: "Ci sta" },
  forse: { icona: "🤔", etichetta: "Da incastrare" },
  no:    { icona: "❌", etichetta: "Non ci sta" }
};

function giuseppeFor(d) {
  return (typeof GIUSEPPE !== "undefined" && GIUSEPPE[d.day]) || [];
}

const COUNTRY_NAMES = { AR: "Argentina", CL: "Cile" };

let currentIndex = 0;

function flagsFor(d) {
  return d.countryFrom ? FLAGS[d.countryFrom] + FLAGS[d.country] : FLAGS[d.country];
}

function countryLabel(d) {
  return d.countryFrom
    ? `${COUNTRY_NAMES[d.countryFrom]} → ${COUNTRY_NAMES[d.country]}`
    : COUNTRY_NAMES[d.country];
}

function renderTabs() {
  const bar = document.getElementById("tabs-scroll");
  bar.innerHTML = TRIP.days
    .map(
      (d, i) => `
      <button class="tab c-${d.country}" role="tab" data-index="${i}" id="tab-${i}"
              aria-selected="false" aria-controls="day-panel"
              title="Giorno ${d.day} · ${countryLabel(d)}">
        <span class="tab-flag" aria-hidden="true">${flagsFor(d)}</span>
        <span class="tab-text">
          <span class="tab-day">Giorno ${d.day}</span>
          <span class="tab-date">${d.tabLabel}</span>
        </span>
        ${giuseppeFor(d).length ? `<span class="tab-giuseppe" title="Ci sono consigli di Giuseppe">💬</span>` : ""}
      </button>`
    )
    .join("") + `
      <button class="tab tab-docs" role="tab" data-index="${TRIP.days.length}" id="tab-${TRIP.days.length}"
              aria-selected="false" aria-controls="day-panel" title="Documenti utili">
        <span class="tab-flag" aria-hidden="true">📄</span>
        <span class="tab-text">
          <span class="tab-day">Utile</span>
          <span class="tab-date">Documenti</span>
        </span>
      </button>`;
}

function activityHTML(a) {
  const link = a.link
    ? `<a class="activity-link" href="${a.link.url}" target="_blank" rel="noopener">🔗 ${a.link.label}</a>`
    : "";
  return `
    <div class="activity${a.daGiuseppe ? " is-giuseppe" : ""}">
      ${a.daGiuseppe ? `<div class="giuseppe-stamp">💬 Consiglio di Giuseppe</div>` : ""}
      <div class="activity-title">${a.title}</div>
      ${a.desc ? `<div class="activity-desc">${a.desc}</div>` : ""}
      ${link}
    </div>`;
}

function tipsHTML(tips) {
  if (!tips || !tips.length) return "";
  const items = tips
    .map(t => {
      const meta = TIP_META[t.tipo] || { icona: "•", etichetta: "Consiglio" };
      return `
      <div class="tip t-${t.tipo}">
        <div class="tip-label"><span aria-hidden="true">${meta.icona}</span> ${meta.etichetta}</div>
        <div class="tip-text">${t.testo}</div>
      </div>`;
    })
    .join("");
  return `
    <section class="tips">
      <h3 class="tips-title">Consigli del giorno</h3>
      <div class="tips-grid">${items}</div>
    </section>`;
}

function giuseppeHTML(list) {
  if (!list.length) return "";
  const items = list
    .map(g => {
      const f = FATTIBILE_META[g.fattibile] || FATTIBILE_META.forse;
      return `
      <div class="g-card f-${g.fattibile}">
        <div class="g-head">
          <span class="g-title">${g.titolo}</span>
          <span class="g-badge"><span aria-hidden="true">${f.icona}</span> ${f.etichetta}</span>
        </div>
        <blockquote class="g-quote">“${g.citazione}”</blockquote>
        <div class="g-note">${g.nota}</div>
      </div>`;
    })
    .join("");
  return `
    <section class="giuseppe">
      <h3 class="giuseppe-title"><span aria-hidden="true">💬</span> I consigli di Giuseppe</h3>
      <p class="giuseppe-sub">Tra virgolette le sue parole, sotto cosa ci sta con i nostri giorni e orari.</p>
      <div class="giuseppe-grid">${items}</div>
    </section>`;
}

function renderDocs() {
  const checklist = DOCS.checklist
    .map(
      g => `
      <div class="doc-card">
        <h4 class="doc-card-title">${g.gruppo}</h4>
        <ul class="doc-list">${g.voci.map(v => `<li>${v}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  const offline = `
    <div class="doc-card doc-offline">
      <h4 class="doc-card-title">${DOCS.offline.titolo}</h4>
      <ol class="doc-list">${DOCS.offline.passi.map(v => `<li>${v}</li>`).join("")}</ol>
    </div>`;

  const contatti = DOCS.contatti
    .map(
      c => `
      <a class="doc-card doc-contact c-${c.paese}" href="${c.url}" target="_blank" rel="noopener">
        <h4 class="doc-card-title">${c.nome}</h4>
        <div class="doc-lines">${c.righe.map(r => `<span>${r}</span>`).join("")}</div>
      </a>`
    )
    .join("");

  const link = DOCS.link
    .map(
      l => `
      <a class="doc-card doc-link" href="${l.url}" target="_blank" rel="noopener">
        <h4 class="doc-card-title">${l.nome} ↗</h4>
        <p class="doc-desc">${l.desc}</p>
      </a>`
    )
    .join("");

  document.getElementById("day-panel").innerHTML = `
    <div class="panel">
      <div class="panel-head">
        <div class="panel-badge">📄</div>
        <div>
          <div class="panel-eyebrow"><span>Sempre a portata di mano</span></div>
          <h2 class="panel-title">${DOCS.titolo}</h2>
        </div>
      </div>
      <p class="panel-intro">${DOCS.intro}</p>

      <a class="drive-btn" href="${DOCS.drive.url}" target="_blank" rel="noopener">
        <span class="drive-icon" aria-hidden="true">
          <svg viewBox="0 0 87 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.6 66.9 10.5 73.6a9 9 0 0 0 3.3 3.3L27.7 52.9H0a9 9 0 0 0 1.2 4.5z" fill="#0066da"/>
            <path d="M43.5 27.1 29.7 3.3a9 9 0 0 0-3.3 3.3L1.2 50.2A9 9 0 0 0 0 54.7h27.7z" fill="#00ac47"/>
            <path d="M73.2 76.9a9 9 0 0 0 3.3-3.3l1.6-2.8 7.8-13.5a9 9 0 0 0 1.2-4.5H59.3l5.9 11.6z" fill="#ea4335"/>
            <path d="M43.5 27.1 57.3 3.3A8.9 8.9 0 0 0 53 2.2H34a9 9 0 0 0-4.3 1.1z" fill="#00832d"/>
            <path d="M59.3 52.9H27.7L13.8 76.9a8.9 8.9 0 0 0 4.3 1.1h50.8a8.9 8.9 0 0 0 4.3-1.1z" fill="#2684fc"/>
            <path d="M73.1 28.6 60.5 6.6a9 9 0 0 0-3.2-3.3L43.5 27.1l15.8 27.6h27.6a9 9 0 0 0-1.2-4.5z" fill="#ffba00"/>
          </svg>
        </span>
        <span class="drive-body">
          <span class="drive-name">${DOCS.drive.nome}</span>
          <span class="drive-desc">${DOCS.drive.desc}</span>
        </span>
        <span class="drive-arrow" aria-hidden="true">↗</span>
      </a>

      <h3 class="tips-title">Checklist</h3>
      <div class="doc-grid">${checklist}${offline}</div>

      <h3 class="tips-title doc-section">Chi chiamare</h3>
      <div class="doc-grid">${contatti}</div>

      <h3 class="tips-title doc-section">Link ufficiali</h3>
      <div class="doc-grid">${link}</div>

      <p class="doc-note">⚠️ ${DOCS.nota}</p>

      <div class="panel-nav">
        <button class="nav-btn" id="btn-prev">${TRIP.days[TRIP.days.length - 1].dateLabel} · ${TRIP.days[TRIP.days.length - 1].title}</button>
        <button class="nav-btn" disabled>Fine</button>
      </div>
    </div>`;

  document.getElementById("btn-prev").addEventListener("click", () => selectDay(TRIP.days.length - 1));
}

function renderPanel(i) {
  const d = TRIP.days[i];

  const flight = d.flight
    ? `<div class="flight-box">
         <span class="flight-route">✈️ ${d.flight.route}</span>
         ${d.flight.carrier ? `<span class="sep">·</span><span>${d.flight.carrier}</span>` : ""}
         <span class="sep">·</span><span>${d.flight.depart} → ${d.flight.arrive}</span>
       </div>`
    : "";

  const bus = d.bus
    ? `<div class="flight-box">
         <span class="flight-route">🚌 ${d.bus.route}</span>
         ${d.bus.carrier ? `<span class="sep">·</span><span>${d.bus.carrier}</span>` : ""}
         <span class="sep">·</span><span>${d.bus.depart} → ${d.bus.arrive}</span>
       </div>`
    : "";

  const overnight = d.overnight
    ? (d.stay
        ? `<a class="overnight-box is-link" href="${d.stay.url}" target="_blank" rel="noopener">
             <span class="stay-icon" aria-hidden="true">🛏️</span>
             <span class="stay-body">
               <span class="stay-top">Notte a ${d.overnight}</span>
               <span class="stay-name">${d.stay.nome} · ${d.stay.zona}</span>
               ${d.stay.periodo ? `<span class="stay-note">📅 ${d.stay.periodo}</span>` : ""}
               ${d.stay.note ? `<span class="stay-note">🔑 ${d.stay.note}</span>` : ""}
             </span>
             <span class="stay-arrow" aria-hidden="true">↗</span>
           </a>`
        : `<div class="overnight-box">🛏️ Notte a ${d.overnight}</div>`)
    : "";

  const infoRow = flight || bus || overnight ? `<div class="info-row">${flight}${bus}${overnight}</div>` : "";

  const link = d.link
    ? `<a class="day-link" href="${d.link.url}" target="_blank" rel="noopener">🔗 ${d.link.label}</a>`
    : "";

  const activities = d.activities.length
    ? `<div class="activities">${d.activities.map(activityHTML).join("")}</div>`
    : `<p class="empty-note">🌤️ Giornata libera, nessuna tappa fissata.</p>`;

  const prev = TRIP.days[i - 1];
  const next = TRIP.days[i + 1];

  document.getElementById("day-panel").innerHTML = `
    <div class="panel">
      <div class="panel-head">
        <div class="panel-badge">${ICONS[d.icon] || "📍"}</div>
        <div>
          <div class="panel-eyebrow">
            <span aria-hidden="true">${flagsFor(d)}</span>
            <span>Giorno ${d.day} · ${d.dateLabel} · ${countryLabel(d)}</span>
          </div>
          <h2 class="panel-title">${d.title}</h2>
          <div class="panel-location">${d.location}</div>
        </div>
      </div>
      ${infoRow}
      ${d.intro ? `<p class="panel-intro">${d.intro}</p>` : ""}
      ${link}
      ${activities}
      ${giuseppeHTML(giuseppeFor(d))}
      ${tipsHTML(d.tips)}
      <div class="panel-nav">
        <button class="nav-btn" id="btn-prev" ${prev ? "" : "disabled"}>
          ${prev ? `${prev.dateLabel} · ${prev.title}` : "Inizio"}
        </button>
        <button class="nav-btn" id="btn-next" ${next ? "" : "disabled"}>
          ${next ? `${next.dateLabel} · ${next.title}` : "Fine"}
        </button>
      </div>
    </div>`;

  document.getElementById("btn-prev").addEventListener("click", () => selectDay(i - 1));
  document.getElementById("btn-next").addEventListener("click", () => selectDay(i + 1));
}

function selectDay(i) {
  if (i < 0 || i > TRIP.days.length) return;
  currentIndex = i;
  const isDocs = i === TRIP.days.length;
  const d = isDocs ? null : TRIP.days[i];

  // ridipinge l'accento della pagina col colore del paese
  document.body.dataset.country = isDocs ? "AR" : d.country;

  document.querySelectorAll(".tab").forEach((t, idx) => {
    const active = idx === i;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
    t.setAttribute("tabindex", active ? "0" : "-1");
  });

  const activeTab = document.getElementById("tab-" + i);
  if (activeTab) activeTab.scrollIntoView({ block: "nearest", inline: "center" });

  if (isDocs) {
    renderDocs();
    history.replaceState(null, "", "#documenti");
  } else {
    renderPanel(i);
    history.replaceState(null, "", "#giorno-" + d.day);
  }
}

function setupTabs() {
  document.getElementById("tabs-scroll").addEventListener("click", e => {
    const tab = e.target.closest(".tab");
    if (tab) selectDay(Number(tab.dataset.index));
  });

  document.addEventListener("keydown", e => {
    if (e.target.closest("a, input, textarea")) return;
    if (e.key === "ArrowRight") selectDay(currentIndex + 1);
    if (e.key === "ArrowLeft") selectDay(currentIndex - 1);
  });
}

function renderCountdown() {
  const el = document.getElementById("countdown-value");
  const target = new Date(TRIP.startDate).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      document.getElementById("countdown-pill").innerHTML = "🎉 <strong>Buon viaggio!</strong>";
      return;
    }
    const day = 86400000;
    const days = Math.floor(diff / day);
    const hours = Math.floor((diff % day) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${days}g ${hours}h ${minutes}m`;
  }

  tick();
  setInterval(tick, 30000);
}

function initialIndexFromHash() {
  if ((location.hash || "").includes("documenti")) return TRIP.days.length;
  const match = (location.hash || "").match(/giorno-(\d+)/);
  if (!match) return 0;
  const idx = TRIP.days.findIndex(d => d.day === Number(match[1]));
  return idx >= 0 ? idx : 0;
}

function init() {
  document.getElementById("trip-title").textContent = TRIP.title;
  document.getElementById("trip-subtitle").textContent = TRIP.subtitle;
  document.getElementById("tz-note").textContent = TRIP.timezoneNote;
  renderTabs();
  setupTabs();
  renderCountdown();
  selectDay(initialIndexFromHash());
}

document.addEventListener("DOMContentLoaded", init);
