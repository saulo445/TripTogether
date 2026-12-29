const STORAGE_KEY = "triptogether_state_v1";
const THEME_KEY = "triptogether_theme_v1";

const SCENE_COLORS = {
  coast: "#34d399",
  sunset: "#fbbf24",
  forest: "#4ade80",
  aurora: "#2dd4bf",
};

const AVATAR_PALETTE = [
  "linear-gradient(135deg, #10b981, #047857)",
  "linear-gradient(135deg, #34d399, #0d9488)",
  "linear-gradient(135deg, #22c55e, #15803d)",
  "linear-gradient(135deg, #14b8a6, #0f766e)",
  "linear-gradient(135deg, #84cc16, #16a34a)",
  "linear-gradient(135deg, #f59e0b, #059669)",
];

function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatBRL(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  });
}

function getDaysCount(startDate, endDate) {
  const s = new Date(`${startDate}T00:00:00`);
  const e = new Date(`${endDate}T00:00:00`);
  const diff = Math.round((e - s) / 86400000) + 1;
  return Math.max(1, Math.min(30, Number.isFinite(diff) ? diff : 3));
}

function formatDateRange(startDate, endDate) {
  const fmt = (d) =>
    new Date(`${d}T00:00:00`).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
    });
  return `${fmt(startDate)} — ${fmt(endDate)}`;
}

function formatCountdown(startDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(`${startDate}T00:00:00`);
  const diff = Math.round((start - today) / 86400000);
  if (diff > 1) return `Faltam ${diff} dias`;
  if (diff === 1) return "É amanhã!";
  if (diff === 0) return "Começa hoje!";
  return "Viagem realizada";
}

function avatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

function initials(name) {
  const parts = String(name || "?").trim().split(/\s+/);
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

function addDaysISO(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function createDefaultTrips() {
  return [
    {
      id: "trip_floripa",
      apiId: 3,
      destination: "Florianópolis",
      subtitle: "Praias do leste, pôr do sol na Lagoa e frutos do mar sem pressa.",
      startDate: addDaysISO(24),
      endDate: addDaysISO(27),
      budget: 3600,
      scene: "coast",
      members: ["Saulo", "Nathiely"],
      itinerary: [
        {
          id: uid("act"),
          day: 1,
          time: "10:30",
          title: "Check-in e café perto da Lagoa da Conceição",
          category: "Hospedagem",
          cost: 90,
          note: "Deixar malas e pegar dicas locais no anfitrião",
          author: "Nathiely",
          done: false,
        },
        {
          id: uid("act"),
          day: 1,
          time: "15:00",
          title: "Praia da Joaquina + Dunas no fim da tarde",
          category: "Passeio",
          cost: 60,
          note: "Levar protetor e casaco leve pro vento",
          author: "Saulo",
          done: false,
        },
        {
          id: uid("act"),
          day: 2,
          time: "09:00",
          title: "Trilha leve até a Praia da Lagoinha do Leste",
          category: "Passeio",
          cost: 0,
          note: "Água, boné e tênis confortável",
          author: "Saulo",
          done: false,
        },
        {
          id: uid("act"),
          day: 2,
          time: "19:30",
          title: "Jantar de sequência de camarão em Santo Antônio de Lisboa",
          category: "Gastronomia",
          cost: 240,
          note: "Chegar cedo para pegar mesa na beira do mar",
          author: "Nathiely",
          done: false,
        },
        {
          id: uid("act"),
          day: 3,
          time: "10:00",
          title: "Passeio de barco para a Ilha do Campeche",
          category: "Passeio",
          cost: 360,
          note: "Reservar com 48h de antecedência",
          author: "Nathiely",
          done: false,
        },
      ],
      ideas: [
        {
          id: uid("idea"),
          title: "Mirante do Morro da Cruz no pôr do sol",
          category: "Passeio",
          cost: 0,
          author: "Saulo",
          votes: ["Saulo", "Nathiely"],
        },
        {
          id: uid("idea"),
          title: "Café colonial no Ribeirão da Ilha",
          category: "Gastronomia",
          cost: 150,
          author: "Nathiely",
          votes: ["Nathiely"],
        },
        {
          id: uid("idea"),
          title: "Alugar caiaque na Lagoa da Conceição",
          category: "Praia / Natureza",
          cost: 120,
          author: "Saulo",
          votes: ["Saulo"],
        },
      ],
      expenses: [
        {
          id: uid("exp"),
          title: "Airbnb 3 diárias · Lagoa",
          category: "Hospedagem",
          amount: 1260,
          paidBy: "Saulo",
        },
        {
          id: uid("exp"),
          title: "Aluguel de carro + seguro",
          category: "Transporte",
          amount: 640,
          paidBy: "Nathiely",
        },
        {
          id: uid("exp"),
          title: "Reserva barco Ilha do Campeche",
          category: "Passeios",
          amount: 360,
          paidBy: "Saulo",
        },
      ],
      checklist: [
        { id: uid("chk"), group: "Reservas", title: "Confirmar check-in do Airbnb", assignee: "Saulo", done: true },
        { id: uid("chk"), group: "Reservas", title: "Reservar barco para Ilha do Campeche", assignee: "Nathiely", done: false },
        { id: uid("chk"), group: "Documentos", title: "CNH + documento com foto", assignee: "Saulo", done: true },
        { id: uid("chk"), group: "Mala", title: "Protetor solar + óculos escuros", assignee: "Nathiely", done: false },
        { id: uid("chk"), group: "Carro / Voo", title: "Baixar mapa offline de Floripa", assignee: "Saulo", done: false },
      ],
    },
    {
      id: "trip_rio",
      apiId: 1,
      destination: "Rio de Janeiro",
      subtitle: "Pão de Açúcar, praias da Zona Sul e fim de tarde no Arpoador.",
      startDate: addDaysISO(55),
      endDate: addDaysISO(57),
      budget: 2800,
      scene: "sunset",
      members: ["Ana", "Saulo", "Nathiely"],
      itinerary: [
        {
          id: uid("act"),
          day: 1,
          time: "16:30",
          title: "Pôr do sol na Pedra do Arpoador",
          category: "Passeio",
          cost: 0,
          note: "Clássico do primeiro dia",
          author: "Ana",
          done: false,
        },
        {
          id: uid("act"),
          day: 2,
          time: "08:30",
          title: "Cristo Redentor pelo trem do Corcovado",
          category: "Passeio",
          cost: 360,
          note: "Ir cedo para evitar fila e nuvens",
          author: "Ana",
          done: false,
        },
      ],
      ideas: [
        {
          id: uid("idea"),
          title: "Bondinho do Pão de Açúcar no fim da tarde",
          category: "Passeio",
          cost: 540,
          author: "Ana",
          votes: ["Ana", "Saulo"],
        },
        {
          id: uid("idea"),
          title: "Café da manhã no Parque Lage",
          category: "Gastronomia",
          cost: 180,
          author: "Nathiely",
          votes: ["Nathiely", "Ana"],
        },
      ],
      expenses: [
        {
          id: uid("exp"),
          title: "Hospedagem em Botafogo (2 noites)",
          category: "Hospedagem",
          amount: 1080,
          paidBy: "Ana",
        },
      ],
      checklist: [
        { id: uid("chk"), group: "Reservas", title: "Comprar ingresso do Corcovado online", assignee: "Ana", done: false },
        { id: uid("chk"), group: "Mala", title: "Roupas leves e tênis de caminhada", assignee: "Saulo", done: false },
      ],
    },
    {
      id: "trip_curitiba",
      apiId: 2,
      destination: "Curitiba",
      subtitle: "Parques, cafés especiais, trem da Serra Verde e gastronomia.",
      startDate: addDaysISO(90),
      endDate: addDaysISO(92),
      budget: 2200,
      scene: "forest",
      members: ["Marina", "Saulo"],
      itinerary: [
        {
          id: uid("act"),
          day: 1,
          time: "10:00",
          title: "Jardim Botânico + café no centro histórico",
          category: "Passeio",
          cost: 70,
          note: "Aproveitar a luz da manhã para fotos",
          author: "Marina",
          done: false,
        },
        {
          id: uid("act"),
          day: 2,
          time: "08:15",
          title: "Passeio de trem para Morretes + barreado",
          category: "Gastronomia",
          cost: 420,
          note: "Lado esquerdo do trem tem a melhor vista",
          author: "Marina",
          done: false,
        },
      ],
      ideas: [
        {
          id: uid("idea"),
          title: "Museu Oscar Niemeyer (Museu do Olho)",
          category: "Passeio",
          cost: 60,
          author: "Marina",
          votes: ["Marina", "Saulo"],
        },
      ],
      expenses: [
        {
          id: uid("exp"),
          title: "Passagens do trem Serra Verde",
          category: "Transporte",
          amount: 340,
          paidBy: "Marina",
        },
      ],
      checklist: [
        { id: uid("chk"), group: "Mala", title: "Jaqueta corta-vento e guarda-chuva", assignee: "Marina", done: false },
      ],
    },
  ];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.trips) && parsed.trips.length > 0) {
        return {
          trips: parsed.trips,
          activeTripId: parsed.activeTripId || parsed.trips[0].id,
          activeTab: "itinerary",
          activeDay: 1,
          activeTraveler: parsed.activeTraveler || parsed.trips[0].members[0],
        };
      }
    }
  } catch {
    // ignore corrupted storage
  }
  const trips = createDefaultTrips();
  return {
    trips,
    activeTripId: trips[0].id,
    activeTab: "itinerary",
    activeDay: 1,
    activeTraveler: trips[0].members[0],
  };
}

let state = loadState();
let apiConnected = false;

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        trips: state.trips,
        activeTripId: state.activeTripId,
        activeTraveler: state.activeTraveler,
      }),
    );
  } catch {
    // ignore quota errors
  }
}

function getActiveTrip() {
  return state.trips.find((t) => t.id === state.activeTripId) || state.trips[0];
}

function encodeSharePayload(trip) {
  const json = JSON.stringify(trip);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(encoded) {
  const pad = "=".repeat((4 - (encoded.length % 4)) % 4);
  const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function checkIncomingSharedTrip() {
  const hash = window.location.hash || "";
  if (!hash.startsWith("#trip=")) return;
  try {
    const payload = decodeSharePayload(hash.slice(6));
    if (!payload || !payload.destination || !Array.isArray(payload.members)) return;
    const imported = {
      ...payload,
      id: payload.id || uid("trip"),
    };
    const idx = state.trips.findIndex((t) => t.id === imported.id);
    if (idx >= 0) {
      state.trips[idx] = imported;
    } else {
      state.trips.unshift(imported);
    }
    state.activeTripId = imported.id;
    state.activeTraveler = imported.members[0] || "Viajante";
    saveState();
    history.replaceState(null, "", window.location.pathname + window.location.search);
    showToast(`Viagem "${imported.destination}" carregada pelo link!`);
  } catch {
    showToast("Não foi possível ler o link compartilhado.");
  }
}

async function syncWithSpringBootApi() {
  const btn = document.getElementById("apiStatusBtn");
  const label = document.getElementById("apiLabel");
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const res = await fetch("/api/viagens", {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json();
    if (!Array.isArray(list)) throw new Error("Unexpected payload");

    let added = 0;
    for (const item of list) {
      if (!item?.destino) continue;
      const exists = state.trips.some(
        (t) =>
          (item.id && t.apiId === item.id) ||
          t.destination.toLowerCase() === String(item.destino).toLowerCase(),
      );
      if (!exists) {
        state.trips.push({
          id: uid("trip"),
          apiId: item.id ?? null,
          destination: String(item.destino),
          subtitle: "Importada automaticamente da API Spring Boot.",
          startDate: addDaysISO(30),
          endDate: addDaysISO(33),
          budget: 2500,
          scene: "aurora",
          members: item.viajante ? [String(item.viajante), "Saulo"] : ["Saulo"],
          itinerary: [],
          ideas: [],
          expenses: [],
          checklist: [],
        });
        added += 1;
      }
    }

    apiConnected = true;
    btn.classList.add("online");
    label.textContent = `Spring Boot conectado (${list.length})`;
    if (added > 0) {
      saveState();
      render();
      showToast(`${added} viagem(ns) sincronizada(s) da API Java.`);
    }
  } catch {
    apiConnected = false;
    btn.classList.remove("online");
    label.textContent = "Modo web · Salvo no navegador";
  }
}

function calculateSettlements(trip) {
  const members = trip.members.length > 0 ? trip.members : ["Viajante"];
  const total = trip.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const share = total / members.length;

  const balances = members.map((name) => {
    const paid = trip.expenses
      .filter((e) => e.paidBy === name)
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
    return { name, balance: Number((paid - share).toFixed(2)) };
  });

  const debtors = balances.filter((b) => b.balance < -0.5).sort((a, b) => a.balance - b.balance);
  const creditors = balances.filter((b) => b.balance > 0.5).sort((a, b) => b.balance - a.balance);

  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const owe = Math.abs(debtors[i].balance);
    const receive = creditors[j].balance;
    const amount = Math.min(owe, receive);
    if (amount >= 0.5) {
      transfers.push({
        from: debtors[i].name,
        to: creditors[j].name,
        amount: Number(amount.toFixed(2)),
      });
    }
    debtors[i].balance += amount;
    creditors[j].balance -= amount;
    if (Math.abs(debtors[i].balance) < 0.5) i += 1;
    if (creditors[j].balance < 0.5) j += 1;
  }

  return { total, share, transfers };
}

let toastTimer;
function showToast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function renderSidebar() {
  const container = document.getElementById("tripList");
  container.innerHTML = state.trips
    .map((trip) => {
      const active = trip.id === state.activeTripId ? "active" : "";
      const dotColor = SCENE_COLORS[trip.scene] || SCENE_COLORS.coast;
      return `
        <button class="trip-item ${active}" type="button" data-select-trip="${escapeHtml(trip.id)}">
          <div class="trip-item-top">
            <strong>${escapeHtml(trip.destination)}</strong>
            <span class="scene-dot" style="background:${dotColor};box-shadow:0 0 12px ${dotColor}"></span>
          </div>
          <div class="trip-item-meta">
            <span>${formatDateRange(trip.startDate, trip.endDate)}</span>
            <span>${trip.members.length}p</span>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderHero(trip) {
  document.documentElement.dataset.scene = trip.scene || "coast";
  const daysCount = getDaysCount(trip.startDate, trip.endDate);
  if (state.activeDay > daysCount) state.activeDay = 1;

  document.getElementById("heroDates").textContent = formatDateRange(trip.startDate, trip.endDate);
  document.getElementById("heroCountdown").textContent = formatCountdown(trip.startDate);
  document.getElementById("heroDaysCount").textContent = `${daysCount} ${daysCount === 1 ? "dia" : "dias"}`;
  document.getElementById("heroTitle").textContent = trip.destination;
  document.getElementById("heroSubtitle").textContent = trip.subtitle || "Roteiro colaborativo em construção.";

  const stack = document.getElementById("avatarStack");
  stack.innerHTML = trip.members
    .map(
      (name) =>
        `<span class="avatar" style="background:${avatarColor(name)}" title="${escapeHtml(name)}">${escapeHtml(initials(name))}</span>`,
    )
    .join("");

  if (!trip.members.includes(state.activeTraveler)) {
    state.activeTraveler = trip.members[0] || "Viajante";
  }

  const travelerSelect = document.getElementById("activeTraveler");
  travelerSelect.innerHTML = trip.members
    .map(
      (name) =>
        `<option value="${escapeHtml(name)}" ${name === state.activeTraveler ? "selected" : ""}>${escapeHtml(name)}</option>`,
    )
    .join("");

  // Populate dependent member selects
  const memberOptions = trip.members
    .map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`)
    .join("");
  document.getElementById("expensePaidBy").innerHTML = memberOptions;
  document.getElementById("expensePaidBy").value = state.activeTraveler;
  document.getElementById("checkAssignee").innerHTML = `<option value="Todos">Todos</option>${memberOptions}`;

  const totalSpent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const checkTotal = trip.checklist.length;
  const checkDone = trip.checklist.filter((c) => c.done).length;
  const checkPct = checkTotal > 0 ? Math.round((checkDone / checkTotal) * 100) : 0;

  document.getElementById("kpiActivities").textContent = `${trip.itinerary.length} paradas`;
  document.getElementById("kpiSpent").textContent = formatBRL(totalSpent);
  document.getElementById("kpiChecklist").textContent = `${checkPct}%`;
  document.getElementById("tabVoteCount").textContent = String(trip.ideas.length);
}

function renderItinerary(trip) {
  const daysCount = getDaysCount(trip.startDate, trip.endDate);
  const dayPills = document.getElementById("dayPills");
  dayPills.innerHTML = Array.from({ length: daysCount }, (_, i) => {
    const day = i + 1;
    const count = trip.itinerary.filter((a) => Number(a.day) === day).length;
    return `<button class="day-pill ${day === state.activeDay ? "active" : ""}" type="button" data-select-day="${day}">Dia ${day} (${count})</button>`;
  }).join("");

  const actDaySelect = document.getElementById("actDay");
  actDaySelect.innerHTML = Array.from(
    { length: daysCount },
    (_, i) => `<option value="${i + 1}" ${i + 1 === state.activeDay ? "selected" : ""}>Dia ${i + 1}</option>`,
  ).join("");

  const items = trip.itinerary
    .filter((a) => Number(a.day) === state.activeDay)
    .sort((a, b) => String(a.time).localeCompare(String(b.time)));

  const list = document.getElementById("itineraryList");
  if (items.length === 0) {
    list.innerHTML = `
      <div class="glass-panel empty-state">
        Nenhuma parada planejada para o Dia ${state.activeDay} ainda. Clique em <strong>Adicionar parada</strong> ou promova uma ideia da aba <strong>Votação</strong>!
      </div>
    `;
    return;
  }

  list.innerHTML = items
    .map(
      (item) => `
      <article class="glass-panel activity-card ${item.done ? "done" : ""}">
        <button class="check-circle ${item.done ? "checked" : ""}" type="button" data-toggle-act="${escapeHtml(item.id)}" aria-label="Marcar como concluído">
          <svg class="ic"><use href="#ic-check"/></svg>
        </button>
        <div class="act-time">${escapeHtml(item.time)}</div>
        <div class="act-body">
          <div class="act-title">${escapeHtml(item.title)}</div>
          ${item.note ? `<div class="act-note">${escapeHtml(item.note)}</div>` : ""}
          <div class="act-tags">
            <span class="glass-chip">${escapeHtml(item.category)}</span>
            <span class="glass-chip">por ${escapeHtml(item.author || "Grupo")}</span>
          </div>
        </div>
        <div class="act-right">
          ${Number(item.cost) > 0 ? `<span class="price-tag">${formatBRL(item.cost)}</span>` : ""}
          <button class="ghost-del" type="button" data-del-act="${escapeHtml(item.id)}" aria-label="Remover parada">
            <svg class="ic"><use href="#ic-trash"/></svg>
          </button>
        </div>
      </article>
    `,
    )
    .join("");
}

function renderVotes(trip) {
  const grid = document.getElementById("ideasGrid");
  const sorted = [...trip.ideas].sort((a, b) => b.votes.length - a.votes.length);

  if (sorted.length === 0) {
    grid.innerHTML = `
      <div class="glass-panel empty-state" style="grid-column:1/-1">
        Nenhuma sugestão ainda. Lance uma ideia acima para o grupo votar!
      </div>
    `;
    return;
  }

  grid.innerHTML = sorted
    .map((idea) => {
      const voted = idea.votes.includes(state.activeTraveler);
      return `
        <article class="glass-panel idea-card">
          <div class="idea-top">
            <div>
              <span class="glass-chip">${escapeHtml(idea.category)}</span>
            </div>
            <button class="ghost-del" type="button" data-del-idea="${escapeHtml(idea.id)}" aria-label="Excluir sugestão">
              <svg class="ic"><use href="#ic-trash"/></svg>
            </button>
          </div>
          <h3>${escapeHtml(idea.title)}</h3>
          <div class="act-tags">
            <span class="glass-chip">por ${escapeHtml(idea.author)}</span>
            ${Number(idea.cost) > 0 ? `<span class="glass-chip">${formatBRL(idea.cost)}</span>` : ""}
          </div>
          <div class="idea-foot">
            <button class="vote-btn ${voted ? "voted" : ""}" type="button" data-vote-idea="${escapeHtml(idea.id)}">
              <svg class="ic"><use href="#ic-heart"/></svg>
              <span>${idea.votes.length}</span>
            </button>
            <button class="pill-btn small" type="button" data-promote-idea="${escapeHtml(idea.id)}">
              Pro Dia ${state.activeDay}
              <svg class="ic"><use href="#ic-arrow-right"/></svg>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderBudget(trip) {
  const { total, share, transfers } = calculateSettlements(trip);
  const budget = Number(trip.budget || 1);
  const pct = Math.min(100, Math.round((total / budget) * 100));

  document.getElementById("budgetHeadline").textContent = `${formatBRL(total)} de ${formatBRL(budget)}`;
  document.getElementById("budgetPerPerson").textContent = `${formatBRL(share)} / pessoa`;

  const bar = document.getElementById("budgetBar");
  bar.style.width = `${pct}%`;
  bar.classList.toggle("over", total > budget);

  const settlementList = document.getElementById("settlementList");
  if (transfers.length === 0) {
    settlementList.innerHTML = `<div class="settlement-row"><span>Tudo acertado entre o grupo!</span><strong>R$ 0</strong></div>`;
  } else {
    settlementList.innerHTML = transfers
      .map(
        (t) => `
        <div class="settlement-row">
          <span><strong>${escapeHtml(t.from)}</strong> paga para <strong>${escapeHtml(t.to)}</strong></span>
          <strong>${formatBRL(t.amount)}</strong>
        </div>
      `,
      )
      .join("");
  }

  const expList = document.getElementById("expenseList");
  if (trip.expenses.length === 0) {
    expList.innerHTML = `<div class="empty-state">Nenhum gasto registrado ainda.</div>`;
    return;
  }

  expList.innerHTML = [...trip.expenses]
    .reverse()
    .map(
      (exp) => `
      <div class="expense-row">
        <div>
          <strong>${escapeHtml(exp.title)}</strong>
          <small>${escapeHtml(exp.category)} · pago por ${escapeHtml(exp.paidBy)}</small>
        </div>
        <div class="expense-right">
          <strong>${formatBRL(exp.amount)}</strong>
          <button class="ghost-del" type="button" data-del-exp="${escapeHtml(exp.id)}" aria-label="Excluir despesa">
            <svg class="ic"><use href="#ic-trash"/></svg>
          </button>
        </div>
      </div>
    `,
    )
    .join("");
}

function renderChecklist(trip) {
  const container = document.getElementById("checklistGroups");
  const groups = new Map();
  for (const item of trip.checklist) {
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group).push(item);
  }

  if (groups.size === 0) {
    container.innerHTML = `<div class="glass-panel empty-state" style="grid-column:1/-1">Checklist vazio. Adicione itens acima para ninguém esquecer nada!</div>`;
    return;
  }

  container.innerHTML = [...groups.entries()]
    .map(([groupName, items]) => {
      const done = items.filter((i) => i.done).length;
      return `
        <div class="glass-panel check-group-card">
          <h3>
            <span>${escapeHtml(groupName)}</span>
            <span class="glass-chip">${done}/${items.length}</span>
          </h3>
          <div class="check-items">
            ${items
              .map(
                (item) => `
              <div class="check-row ${item.done ? "done" : ""}">
                <button class="check-circle ${item.done ? "checked" : ""}" type="button" data-toggle-chk="${escapeHtml(item.id)}" aria-label="Marcar item">
                  <svg class="ic"><use href="#ic-check"/></svg>
                </button>
                <span>${escapeHtml(item.title)}</span>
                <em class="assignee">${escapeHtml(item.assignee)}</em>
                <button class="ghost-del" type="button" data-del-chk="${escapeHtml(item.id)}" aria-label="Remover item">
                  <svg class="ic"><use href="#ic-trash"/></svg>
                </button>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderGroupModal(trip) {
  const list = document.getElementById("groupMembersList");
  list.innerHTML = trip.members
    .map(
      (name) => `
      <div class="member-row">
        <div class="member-row-left">
          <span class="avatar" style="background:${avatarColor(name)};margin:0">${escapeHtml(initials(name))}</span>
          <span>${escapeHtml(name)}</span>
        </div>
        ${
          trip.members.length > 1
            ? `<button class="ghost-del" type="button" data-remove-member="${escapeHtml(name)}" aria-label="Remover participante"><svg class="ic"><use href="#ic-trash"/></svg></button>`
            : `<span class="glass-chip">Organizador</span>`
        }
      </div>
    `,
    )
    .join("");
}

function renderTabs() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    const active = btn.dataset.tab === state.activeTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const active = panel.id === `panel-${state.activeTab}`;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
}

function render() {
  const trip = getActiveTrip();
  renderSidebar();
  renderHero(trip);
  renderTabs();
  renderItinerary(trip);
  renderVotes(trip);
  renderBudget(trip);
  renderChecklist(trip);
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach((m) => {
    m.hidden = true;
  });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") {
    document.documentElement.dataset.theme = saved;
  }
}

function bindEvents() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  });

  // API status info
  document.getElementById("apiStatusBtn").addEventListener("click", () => {
    if (apiConnected) {
      showToast("Conectado ao backend Java Spring Boot em /api/viagens.");
    } else {
      showToast("Rodando no navegador. Ao iniciar o Spring Boot local, sincroniza com /api/viagens.");
    }
  });

  // Sidebar trip selection
  document.getElementById("tripList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-trip]");
    if (!btn) return;
    state.activeTripId = btn.dataset.selectTrip;
    state.activeDay = 1;
    saveState();
    render();
  });

  // Active traveler switcher
  document.getElementById("activeTraveler").addEventListener("change", (e) => {
    state.activeTraveler = e.target.value;
    saveState();
    render();
  });

  // Tabs
  document.querySelector(".segmented-glass").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    renderTabs();
  });

  // Day selection
  document.getElementById("dayPills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-day]");
    if (!btn) return;
    state.activeDay = Number(btn.dataset.selectDay);
    renderItinerary(getActiveTrip());
    renderVotes(getActiveTrip());
  });

  // Itinerary interactions
  document.getElementById("itineraryList").addEventListener("click", (e) => {
    const trip = getActiveTrip();
    const toggle = e.target.closest("[data-toggle-act]");
    if (toggle) {
      const item = trip.itinerary.find((a) => a.id === toggle.dataset.toggleAct);
      if (item) {
        item.done = !item.done;
        saveState();
        renderItinerary(trip);
      }
      return;
    }
    const del = e.target.closest("[data-del-act]");
    if (del) {
      trip.itinerary = trip.itinerary.filter((a) => a.id !== del.dataset.delAct);
      saveState();
      render();
      showToast("Parada removida.");
    }
  });

  // Ideas form & votes
  document.getElementById("ideaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = getActiveTrip();
    const title = document.getElementById("ideaTitle").value.trim();
    if (!title) return;
    trip.ideas.unshift({
      id: uid("idea"),
      title,
      category: document.getElementById("ideaCategory").value,
      cost: Number(document.getElementById("ideaCost").value || 0),
      author: state.activeTraveler,
      votes: [state.activeTraveler],
    });
    e.target.reset();
    saveState();
    render();
    showToast("Sugestão adicionada para votação!");
  });

  document.getElementById("ideasGrid").addEventListener("click", (e) => {
    const trip = getActiveTrip();
    const voteBtn = e.target.closest("[data-vote-idea]");
    if (voteBtn) {
      const idea = trip.ideas.find((i) => i.id === voteBtn.dataset.voteIdea);
      if (!idea) return;
      const idx = idea.votes.indexOf(state.activeTraveler);
      if (idx >= 0) idea.votes.splice(idx, 1);
      else idea.votes.push(state.activeTraveler);
      saveState();
      renderVotes(trip);
      return;
    }
    const promoteBtn = e.target.closest("[data-promote-idea]");
    if (promoteBtn) {
      const idea = trip.ideas.find((i) => i.id === promoteBtn.dataset.promoteIdea);
      if (!idea) return;
      trip.itinerary.push({
        id: uid("act"),
        day: state.activeDay,
        time: "14:00",
        title: idea.title,
        category: idea.category === "Praia / Natureza" || idea.category === "Noite" ? "Passeio" : idea.category,
        cost: idea.cost || 0,
        note: `Aprovado na votação (${idea.votes.length} voto${idea.votes.length === 1 ? "" : "s"})`,
        author: idea.author,
        done: false,
      });
      trip.ideas = trip.ideas.filter((i) => i.id !== idea.id);
      state.activeTab = "itinerary";
      saveState();
      render();
      showToast(`"${idea.title}" entrou no Dia ${state.activeDay}!`);
      return;
    }
    const delBtn = e.target.closest("[data-del-idea]");
    if (delBtn) {
      trip.ideas = trip.ideas.filter((i) => i.id !== delBtn.dataset.delIdea);
      saveState();
      render();
    }
  });

  // Expenses
  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = getActiveTrip();
    const title = document.getElementById("expenseTitle").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    if (!title || !amount || amount <= 0) return;
    trip.expenses.push({
      id: uid("exp"),
      title,
      amount,
      category: document.getElementById("expenseCategory").value,
      paidBy: document.getElementById("expensePaidBy").value,
    });
    e.target.reset();
    saveState();
    render();
    showToast("Despesa registrada e dividida!");
  });

  document.getElementById("expenseList").addEventListener("click", (e) => {
    const del = e.target.closest("[data-del-exp]");
    if (!del) return;
    const trip = getActiveTrip();
    trip.expenses = trip.expenses.filter((x) => x.id !== del.dataset.delExp);
    saveState();
    render();
  });

  // Checklist
  document.getElementById("checkForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = getActiveTrip();
    const title = document.getElementById("checkTitle").value.trim();
    if (!title) return;
    trip.checklist.push({
      id: uid("chk"),
      title,
      group: document.getElementById("checkGroup").value,
      assignee: document.getElementById("checkAssignee").value,
      done: false,
    });
    e.target.reset();
    saveState();
    render();
    showToast("Item adicionado ao checklist.");
  });

  document.getElementById("checklistGroups").addEventListener("click", (e) => {
    const trip = getActiveTrip();
    const toggle = e.target.closest("[data-toggle-chk]");
    if (toggle) {
      const item = trip.checklist.find((c) => c.id === toggle.dataset.toggleChk);
      if (item) {
        item.done = !item.done;
        saveState();
        render();
      }
      return;
    }
    const del = e.target.closest("[data-del-chk]");
    if (del) {
      trip.checklist = trip.checklist.filter((c) => c.id !== del.dataset.delChk);
      saveState();
      render();
    }
  });

  // Modals open/close
  document.getElementById("newTripBtn").addEventListener("click", () => {
    document.getElementById("tripStart").value = addDaysISO(14);
    document.getElementById("tripEnd").value = addDaysISO(17);
    openModal("tripModal");
  });

  document.getElementById("addActivityBtn").addEventListener("click", () => {
    openModal("activityModal");
  });

  document.getElementById("addMemberBtn").addEventListener("click", () => {
    renderGroupModal(getActiveTrip());
    openModal("groupModal");
  });

  document.getElementById("shareTripBtn").addEventListener("click", () => {
    const trip = getActiveTrip();
    const encoded = encodeSharePayload(trip);
    const url = `${window.location.origin}${window.location.pathname}#trip=${encoded}`;
    document.getElementById("shareLinkInput").value = url;
    openModal("shareModal");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Create new trip
  document.getElementById("newTripForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const destination = document.getElementById("tripDest").value.trim();
    const startDate = document.getElementById("tripStart").value;
    const endDate = document.getElementById("tripEnd").value;
    const members = document
      .getElementById("tripMembers")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!destination || members.length === 0) return;

    const trip = {
      id: uid("trip"),
      apiId: null,
      destination,
      subtitle: document.getElementById("tripSub").value.trim() || "Roteiro colaborativo em grupo.",
      startDate,
      endDate: endDate >= startDate ? endDate : startDate,
      budget: Number(document.getElementById("tripBudget").value || 2000),
      scene: document.getElementById("tripScene").value,
      members,
      itinerary: [],
      ideas: [],
      expenses: [],
      checklist: [],
    };

    state.trips.unshift(trip);
    state.activeTripId = trip.id;
    state.activeDay = 1;
    state.activeTraveler = members[0];
    e.target.reset();
    closeAllModals();
    saveState();
    render();
    showToast(`Viagem para ${destination} criada!`);
  });

  // Add itinerary activity
  document.getElementById("activityForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = getActiveTrip();
    const title = document.getElementById("actTitle").value.trim();
    if (!title) return;
    const day = Number(document.getElementById("actDay").value || 1);
    trip.itinerary.push({
      id: uid("act"),
      day,
      time: document.getElementById("actTime").value || "10:00",
      title,
      category: document.getElementById("actCategory").value,
      cost: Number(document.getElementById("actCost").value || 0),
      note: document.getElementById("actNote").value.trim(),
      author: state.activeTraveler,
      done: false,
    });
    state.activeDay = day;
    e.target.reset();
    closeAllModals();
    saveState();
    render();
    showToast("Parada salva no roteiro!");
  });

  // Group management
  document.getElementById("addMemberForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const trip = getActiveTrip();
    const name = document.getElementById("newMemberName").value.trim();
    if (!name) return;
    if (trip.members.some((m) => m.toLowerCase() === name.toLowerCase())) {
      showToast("Essa pessoa já está no grupo.");
      return;
    }
    trip.members.push(name);
    e.target.reset();
    saveState();
    render();
    renderGroupModal(trip);
    showToast(`${name} entrou na viagem!`);
  });

  document.getElementById("groupMembersList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-member]");
    if (!btn) return;
    const trip = getActiveTrip();
    if (trip.members.length <= 1) return;
    trip.members = trip.members.filter((m) => m !== btn.dataset.removeMember);
    saveState();
    render();
    renderGroupModal(trip);
  });

  // Share / Export / Import
  document.getElementById("copyShareLinkBtn").addEventListener("click", async () => {
    const input = document.getElementById("shareLinkInput");
    try {
      await navigator.clipboard.writeText(input.value);
      showToast("Link copiado! Agora é só mandar no WhatsApp.");
    } catch {
      input.select();
      document.execCommand("copy");
      showToast("Link copiado!");
    }
  });

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const trip = getActiveTrip();
    const blob = new Blob([JSON.stringify(trip, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `triptogether-${trip.destination.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON da viagem baixado.");
  });

  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed?.destination || !Array.isArray(parsed.members)) {
          throw new Error("Invalid file");
        }
        const imported = { ...parsed, id: uid("trip") };
        state.trips.unshift(imported);
        state.activeTripId = imported.id;
        state.activeDay = 1;
        closeAllModals();
        saveState();
        render();
        showToast(`Viagem "${imported.destination}" importada!`);
      } catch {
        showToast("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
}

initTheme();
checkIncomingSharedTrip();
bindEvents();
render();
syncWithSpringBootApi();
