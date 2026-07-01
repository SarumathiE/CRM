/* ==========================================================================
   SAMPLE DATA
   ========================================================================== */
let customers = [
  { id: "c1", name: "Meridian Textiles", contact: "Ravi Shankar", email: "ravi@meridiantex.in", stage: "active", owner: "Anika K.", lastTouch: "2 days ago", ltv: 186400,
    notes: ["Prefers quarterly invoicing, not monthly.", "Renewal window opens in September."],
    activity: [
      { who: "Anika K.", what: "Logged a call — discussed renewal terms" },
      { who: "System", what: "Payment received for INV-1042" },
      { who: "Dev Malhotra", what: "Sent onboarding follow-up" },
    ] },
  { id: "c2", name: "Bluewave Logistics", contact: "Priya Nair", email: "priya@bluewave.co", stage: "lead", owner: "Dev Malhotra", lastTouch: "Today", ltv: 42000,
    notes: ["Came in via the chatbot demo request."],
    activity: [ { who: "Dev Malhotra", what: "New lead added via chatbot" } ] },
  { id: "c3", name: "Solstice Interiors", contact: "Karan Mehta", email: "karan@solsticeinteriors.com", stage: "active", owner: "Anika K.", lastTouch: "5 days ago", ltv: 268900,
    notes: ["Asked for a discount on the annual plan — approved 8%."],
    activity: [ { who: "Anika K.", what: "Invoice INV-1044 marked overdue" }, { who: "Karan Mehta", what: "Opened support ticket about a receipt" } ] },
  { id: "c4", name: "Orchard & Co.", contact: "Fatima Sheikh", email: "fatima@orchardco.in", stage: "churn", owner: "Dev Malhotra", lastTouch: "3 weeks ago", ltv: 91200,
    notes: ["Cited budget cuts. Revisit in Q3."],
    activity: [ { who: "System", what: "Invoice INV-1046 marked overdue" }, { who: "Dev Malhotra", what: "Left a voicemail, no response" } ] },
  { id: "c5", name: "Northgate Retail", contact: "Suresh Iyer", email: "suresh@northgateretail.com", stage: "active", owner: "Anika K.", lastTouch: "Yesterday", ltv: 341000,
    notes: ["Largest account this quarter. White-glove support."],
    activity: [ { who: "System", what: "Invoice INV-1043 raised" }, { who: "Anika K.", what: "Quarterly review call scheduled" } ] },
  { id: "c6", name: "Vantage Studio", contact: "Meera Pillai", email: "meera@vantagestudio.design", stage: "lead", owner: "Dev Malhotra", lastTouch: "1 week ago", ltv: 18500,
    notes: ["Interested in the Bound Book plan."],
    activity: [ { who: "Dev Malhotra", what: "Sent pricing deck" } ] },
  { id: "c7", name: "Coral Freight", contact: "Arjun Bose", email: "arjun@coralfreight.in", stage: "active", owner: "Anika K.", lastTouch: "4 days ago", ltv: 152300,
    notes: [],
    activity: [ { who: "System", what: "Invoice INV-1045 raised" } ] },
  { id: "c8", name: "Amber & Ash", contact: "Nisha Kulkarni", email: "nisha@amberash.co", stage: "lead", owner: "Anika K.", lastTouch: "3 days ago", ltv: 9800,
    notes: ["Trial started this week."],
    activity: [ { who: "Anika K.", what: "Trial account provisioned" } ] },
  { id: "c9", name: "Pinehill Traders", contact: "Vikram Rao", email: "vikram@pinehill.biz", stage: "active", owner: "Dev Malhotra", lastTouch: "6 days ago", ltv: 124700,
    notes: ["Pays via NEFT, always on time."],
    activity: [ { who: "System", what: "Payment received for INV-1041" } ] },
  { id: "c10", name: "Harbor & Kin", contact: "Divya Menon", email: "divya@harborkin.com", stage: "churn", owner: "Dev Malhotra", lastTouch: "1 month ago", ltv: 56300,
    notes: ["Switched to an in-house tool."],
    activity: [ { who: "Dev Malhotra", what: "Exit interview completed" } ] },
];

let invoices = [
  { id: "INV-1041", customer: "Pinehill Traders", issued: "05 Jun 2026", due: "19 Jun 2026", amount: 58400, status: "paid", method: "NEFT",
    lines: [ { label: "Platform fee — June", qty: 1, rate: 48000 }, { label: "Onboarding support", qty: 1, rate: 6000 } ], tax: 4400 },
  { id: "INV-1042", customer: "Meridian Textiles", issued: "12 Jun 2026", due: "26 Jun 2026", amount: 48200, status: "paid", method: "UPI",
    lines: [ { label: "Platform fee — June", qty: 1, rate: 42000 } ], tax: 6200 },
  { id: "INV-1043", customer: "Northgate Retail", issued: "15 Jun 2026", due: "29 Jun 2026", amount: 112500, status: "pending", method: "Bank transfer",
    lines: [ { label: "Platform fee — Q2", qty: 1, rate: 96000 }, { label: "Extra seats (4)", qty: 4, rate: 3625 } ], tax: 2000 },
  { id: "INV-1044", customer: "Solstice Interiors", issued: "01 Jun 2026", due: "15 Jun 2026", amount: 76300, status: "overdue", method: "Card",
    lines: [ { label: "Platform fee — June", qty: 1, rate: 70000 } ], tax: 6300 },
  { id: "INV-1045", customer: "Coral Freight", issued: "18 Jun 2026", due: "02 Jul 2026", amount: 39900, status: "pending", method: "UPI",
    lines: [ { label: "Platform fee — June", qty: 1, rate: 36000 } ], tax: 3900 },
  { id: "INV-1046", customer: "Orchard & Co.", issued: "22 May 2026", due: "05 Jun 2026", amount: 91200, status: "overdue", method: "Bank transfer",
    lines: [ { label: "Platform fee — May", qty: 1, rate: 84000 } ], tax: 7200 },
  { id: "INV-1047", customer: "Meridian Textiles", issued: "24 Jun 2026", due: "08 Jul 2026", amount: 63800, status: "paid", method: "UPI",
    lines: [ { label: "Platform fee — July (advance)", qty: 1, rate: 58000 } ], tax: 5800 },
  { id: "INV-1048", customer: "Vantage Studio", issued: "26 Jun 2026", due: "10 Jul 2026", amount: 18500, status: "pending", method: "Card",
    lines: [ { label: "Starter plan — annual", qty: 1, rate: 17000 } ], tax: 1500 },
];

let deals = [
  { id: "d1", name: "Bluewave Logistics", amount: 42000, owner: "Dev Malhotra", stage: "lead" },
  { id: "d2", name: "Vantage Studio", amount: 18500, owner: "Dev Malhotra", stage: "lead" },
  { id: "d3", name: "Amber & Ash", amount: 9800, owner: "Anika K.", stage: "lead" },
  { id: "d4", name: "Northgate Retail — expansion", amount: 64000, owner: "Anika K.", stage: "proposal" },
  { id: "d5", name: "Coral Freight — upsell", amount: 22000, owner: "Anika K.", stage: "proposal" },
  { id: "d6", name: "Pinehill Traders — renewal", amount: 124700, owner: "Dev Malhotra", stage: "negotiation" },
  { id: "d7", name: "Solstice Interiors — annual", amount: 268900, owner: "Anika K.", stage: "won" },
  { id: "d8", name: "Harbor & Kin", amount: 30000, owner: "Dev Malhotra", stage: "lost" },
];

let tasks = [
  { id: "t1", title: "Call Northgate Retail about INV-1043", due: "Today, 4:00 PM", done: false },
  { id: "t2", title: "Follow up with Orchard & Co. on overdue balance", due: "Tomorrow", done: false },
  { id: "t3", title: "Send renewal deck to Pinehill Traders", due: "Fri", done: false },
  { id: "t4", title: "Onboard Amber & Ash trial account", due: "Done", done: true },
];

const teamActivity = [
  { who: "Anika K.", what: "closed Solstice Interiors — annual" },
  { who: "Dev Malhotra", what: "added Bluewave Logistics as a lead" },
  { who: "System", what: "auto-flagged 2 overdue invoices" },
  { who: "Anika K.", what: "logged a call with Meridian Textiles" },
];

const recentEntries = [
  { who: "Northgate Retail", what: "Invoice INV-1043 raised", amt: "+₹1,12,500" },
  { who: "Solstice Interiors", what: "Call logged — renewal discussion", amt: "" },
  { who: "Meridian Textiles", what: "Payment received for INV-1042", amt: "+₹48,200" },
  { who: "Vantage Studio", what: "New lead added via chatbot", amt: "" },
  { who: "Orchard & Co.", what: "Invoice INV-1046 marked overdue", amt: "−₹91,200" },
];

const dueThisWeek = [
  { who: "Coral Freight · INV-1045", amt: "₹39,900" },
  { who: "Northgate Retail · INV-1043", amt: "₹1,12,500" },
  { who: "Vantage Studio · INV-1048", amt: "₹18,500" },
];

const monthlyRevenue = [
  { label: "Jan", value: 312000 },
  { label: "Feb", value: 298000 },
  { label: "Mar", value: 356000 },
  { label: "Apr", value: 341000 },
  { label: "May", value: 389000 },
  { label: "Jun", value: 482600 },
];

const paymentMethods = [
  { label: "UPI", pct: 42 },
  { label: "Bank transfer", pct: 31 },
  { label: "Card", pct: 19 },
  { label: "NEFT", pct: 8 },
];

const money = n => "₹" + n.toLocaleString("en-IN");

/* ==========================================================================
   LEDGER TAPE (hero signature element)
   ========================================================================== */
function buildLedgerTape() {
  const track = document.getElementById("ledgerTrack");
  if (!track) return;
  const lines = [
    ["Meridian Textiles", "+48,200", "in"],
    ["Bluewave Logistics", "+ lead", "in"],
    ["Solstice Interiors", "call logged", ""],
    ["Northgate Retail", "+1,12,500", "in"],
    ["Orchard & Co.", "−91,200", "out"],
    ["Coral Freight", "+39,900", "in"],
    ["Vantage Studio", "new lead", ""],
    ["Meridian Textiles", "+63,800", "in"],
  ];
  const makeSet = () =>
    lines.map(([name, amt, dir]) => {
      const cls = dir === "in" ? "tape-line__amt--in" : dir === "out" ? "tape-line__amt--out" : "";
      return `<div class="tape-line"><span>${name}</span><span class="${cls}">${amt}</span></div>`;
    }).join("");
  track.innerHTML = makeSet() + makeSet();
}

/* ==========================================================================
   CLOCK
   ========================================================================== */
function tickClock() {
  const el = document.getElementById("clockTime");
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

/* ==========================================================================
   APP VIEW SWITCHING
   ========================================================================== */
function initAppNav() {
  const navItems = document.querySelectorAll(".app__nav-item");
  const views = document.querySelectorAll(".app__main > .view");
  navItems.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.view;
      navItems.forEach(b => b.classList.toggle("is-active", b === btn));
      views.forEach(v => v.classList.toggle("is-active", v.dataset.view === target));
      if (target === "pipeline") renderPipeline();
      if (target === "reports") renderReports();
    });
  });
}

/* ==========================================================================
   OVERVIEW: entries, due list, tasks, team activity
   ========================================================================== */
function renderOverview() {
  const entryList = document.getElementById("entryList");
  const dueList = document.getElementById("dueList");
  if (entryList) {
    entryList.innerHTML = recentEntries.map(e => `
      <li>
        <div>
          <div class="entry__who">${e.who}</div>
          <div class="entry__what">${e.what}</div>
        </div>
        <span class="entry__amt">${e.amt}</span>
      </li>
    `).join("");
  }
  if (dueList) {
    dueList.innerHTML = dueThisWeek.map(d => `
      <li><span>${d.who}</span><span class="due__amt">${d.amt}</span></li>
    `).join("");
  }
  renderTasks();
  const teamEl = document.getElementById("teamActivity");
  if (teamEl) {
    teamEl.innerHTML = teamActivity.map(a => `
      <li><span class="timeline__who">${a.who}</span> ${a.what}</li>
    `).join("");
  }
}

function renderTasks() {
  const list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = tasks.map(t => `
    <li class="${t.done ? "is-done" : ""}" data-task="${t.id}">
      <input type="checkbox" ${t.done ? "checked" : ""} />
      <div>
        <div class="task__title">${t.title}</div>
        <span class="task__due">${t.due}</span>
      </div>
    </li>
  `).join("");
  list.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener("change", (e) => {
      const li = e.target.closest("li");
      const task = tasks.find(t => t.id === li.dataset.task);
      if (task) { task.done = e.target.checked; li.classList.toggle("is-done", task.done); }
    });
  });
}

/* ==========================================================================
   CRM TABLE
   ========================================================================== */
function stageTag(stage) {
  const map = { active: "Active", lead: "Lead", churn: "At risk" };
  return `<span class="tag tag--${stage}">${map[stage]}</span>`;
}

let crmStageFilter = "all";

function renderCrm(filter = "") {
  const body = document.getElementById("crmTableBody");
  if (!body) return;
  const q = filter.trim().toLowerCase();
  const rows = customers.filter(c => {
    const matchesQuery = !q || c.name.toLowerCase().includes(q) || c.contact.toLowerCase().includes(q) || c.owner.toLowerCase().includes(q);
    const matchesStage = crmStageFilter === "all" || c.stage === crmStageFilter;
    return matchesQuery && matchesStage;
  });
  body.innerHTML = rows.map(c => `
    <tr data-id="${c.id}" class="is-clickable">
      <td><div class="cell-primary">${c.name}</div></td>
      <td>${c.contact}</td>
      <td>${stageTag(c.stage)}</td>
      <td>${c.owner}</td>
      <td>${c.lastTouch}</td>
      <td class="cell-mono">${money(c.ltv)}</td>
    </tr>
  `).join("") || `<tr><td colspan="6" style="color:var(--ink-muted); padding:24px 16px;">No customers match this search.</td></tr>`;

  body.querySelectorAll("tr[data-id]").forEach(tr => {
    tr.addEventListener("click", () => openCustomerDrawer(tr.dataset.id));
  });
}

/* ==========================================================================
   BILLING TABLE
   ========================================================================== */
function billingSummary() {
  const sum = (arr) => arr.reduce((s, i) => s + i.amount, 0);
  return {
    total: sum(invoices),
    paid: sum(invoices.filter(i => i.status === "paid")),
    pending: sum(invoices.filter(i => i.status === "pending")),
    overdue: sum(invoices.filter(i => i.status === "overdue")),
  };
}

function renderBillingStats() {
  const s = billingSummary();
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = money(v); };
  set("billTotalInvoiced", s.total);
  set("billTotalPaid", s.paid);
  set("billTotalPending", s.pending);
  set("billTotalOverdue", s.overdue);
}

function renderBilling(filter = "all") {
  const body = document.getElementById("billingTableBody");
  if (!body) return;
  const rows = invoices.filter(i => filter === "all" || i.status === filter);
  body.innerHTML = rows.map(i => `
    <tr data-id="${i.id}" class="is-clickable">
      <td class="cell-mono cell-primary">${i.id}</td>
      <td>${i.customer}</td>
      <td>${i.issued}</td>
      <td>${i.due}</td>
      <td class="cell-mono">${money(i.amount)}</td>
      <td><span class="status status--${i.status}">${i.status[0].toUpperCase() + i.status.slice(1)}</span></td>
    </tr>
  `).join("") || `<tr><td colspan="6" style="color:var(--ink-muted); padding:24px 16px;">Nothing here yet.</td></tr>`;

  body.querySelectorAll("tr[data-id]").forEach(tr => {
    tr.addEventListener("click", () => openInvoiceDrawer(tr.dataset.id));
  });
  renderBillingStats();
}

function initCrmAndBilling() {
  renderCrm();
  renderBilling();

  const search = document.getElementById("crmSearch");
  if (search) search.addEventListener("input", () => renderCrm(search.value));

  const stageBtns = document.querySelectorAll("#crmStageFilter .segmented__btn");
  stageBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      stageBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      crmStageFilter = btn.dataset.stage;
      renderCrm(search ? search.value : "");
    });
  });

  const addBtn = document.getElementById("addCustomerBtn");
  if (addBtn) addBtn.addEventListener("click", () => {
    const name = prompt("Company name for the new account?");
    if (!name) return;
    const id = "c" + (customers.length + 1) + Date.now().toString().slice(-3);
    customers.unshift({ id, name, contact: "—", email: "", stage: "lead", owner: "You", lastTouch: "Just now", ltv: 0, notes: [], activity: [{ who: "You", what: "Account created" }] });
    renderCrm(search ? search.value : "");
  });

  const segBtns = document.querySelectorAll("#billingFilter .segmented__btn");
  segBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      segBtns.forEach(b => b.classList.toggle("is-active", b === btn));
      renderBilling(btn.dataset.filter);
    });
  });

  const newInvBtn = document.getElementById("newInvoiceBtn");
  if (newInvBtn) newInvBtn.addEventListener("click", () => {
    const customer = prompt("Raise an invoice for which customer?");
    if (!customer) return;
    const amount = Number(prompt("Amount (₹)?", "10000")) || 0;
    const id = "INV-" + (1048 + invoices.length + 1);
    invoices.unshift({ id, customer, issued: "Today", due: "In 14 days", amount, status: "pending", method: "—", lines: [{ label: "Custom charge", qty: 1, rate: amount }], tax: 0 });
    const activeFilter = document.querySelector("#billingFilter .segmented__btn.is-active");
    renderBilling(activeFilter ? activeFilter.dataset.filter : "all");
  });
}

/* ==========================================================================
   CUSTOMER DRAWER
   ========================================================================== */
function openCustomerDrawer(id) {
  const c = customers.find(x => x.id === id);
  if (!c) return;
  document.getElementById("drawerName").textContent = c.name;
  document.getElementById("drawerContact").textContent = `${c.contact}${c.email ? " · " + c.email : ""}`;
  document.getElementById("drawerOwner").textContent = c.owner;
  document.getElementById("drawerStage").innerHTML = stageTag(c.stage);
  document.getElementById("drawerLtv").textContent = money(c.ltv);

  const custInvoices = invoices.filter(i => i.customer === c.name);
  document.getElementById("drawerInvoices").innerHTML = custInvoices.length
    ? custInvoices.map(i => `<li><span class="mini-list__primary">${i.id}</span><span>${money(i.amount)} · ${i.status}</span></li>`).join("")
    : `<li>No invoices on file yet.</li>`;

  document.getElementById("drawerActivity").innerHTML = c.activity.length
    ? c.activity.map(a => `<li><span class="timeline__who">${a.who}</span> ${a.what}</li>`).join("")
    : `<li>No activity logged yet.</li>`;

  renderDrawerNotes(c);

  document.getElementById("customerDrawer").classList.add("is-open");
  document.getElementById("customerDrawer").dataset.activeId = id;
}
function renderDrawerNotes(c) {
  document.getElementById("drawerNotes").innerHTML = c.notes.length
    ? c.notes.map(n => `<li>${n}</li>`).join("")
    : `<li>No notes yet.</li>`;
}
function closeCustomerDrawer(){ document.getElementById("customerDrawer").classList.remove("is-open"); }

function initCustomerDrawer() {
  document.getElementById("drawerScrim").addEventListener("click", closeCustomerDrawer);
  document.getElementById("drawerClose").addEventListener("click", closeCustomerDrawer);
  document.getElementById("drawerNoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("drawerNoteInput");
    const text = input.value.trim();
    if (!text) return;
    const id = document.getElementById("customerDrawer").dataset.activeId;
    const c = customers.find(x => x.id === id);
    if (c) { c.notes.unshift(text); renderDrawerNotes(c); }
    input.value = "";
  });
}

/* ==========================================================================
   INVOICE DRAWER
   ========================================================================== */
function openInvoiceDrawer(id) {
  const inv = invoices.find(x => x.id === id);
  if (!inv) return;
  document.getElementById("invDrawerId").textContent = inv.id;
  document.getElementById("invDrawerCustomer").textContent = inv.customer;
  document.getElementById("invDrawerStatus").innerHTML = `<span class="status status--${inv.status}">${inv.status[0].toUpperCase() + inv.status.slice(1)}</span>`;
  document.getElementById("invDrawerIssued").textContent = inv.issued;
  document.getElementById("invDrawerDue").textContent = inv.due;

  const subtotal = inv.lines.reduce((s, l) => s + l.qty * l.rate, 0);
  document.querySelector("#invDrawerLines tbody").innerHTML = inv.lines.map(l => `
    <tr><td>${l.label} ${l.qty > 1 ? `× ${l.qty}` : ""}</td><td>${money(l.qty * l.rate)}</td></tr>
  `).join("");
  document.getElementById("invDrawerTotals").innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    <div class="total-row"><span>Tax</span><span>${money(inv.tax)}</span></div>
    <div class="total-row grand"><span>Total</span><span>${money(inv.amount)}</span></div>
  `;

  const paidBtn = document.getElementById("markPaidBtn");
  paidBtn.disabled = inv.status === "paid";
  paidBtn.textContent = inv.status === "paid" ? "Already paid" : "Mark as paid";

  document.getElementById("invoiceDrawer").classList.add("is-open");
  document.getElementById("invoiceDrawer").dataset.activeId = id;
}
function closeInvoiceDrawer(){ document.getElementById("invoiceDrawer").classList.remove("is-open"); }

function initInvoiceDrawer() {
  document.getElementById("invoiceScrim").addEventListener("click", closeInvoiceDrawer);
  document.getElementById("invoiceClose").addEventListener("click", closeInvoiceDrawer);
  document.getElementById("markPaidBtn").addEventListener("click", () => {
    const id = document.getElementById("invoiceDrawer").dataset.activeId;
    const inv = invoices.find(x => x.id === id);
    if (inv && inv.status !== "paid") {
      inv.status = "paid";
      openInvoiceDrawer(id);
      const activeFilter = document.querySelector("#billingFilter .segmented__btn.is-active");
      renderBilling(activeFilter ? activeFilter.dataset.filter : "all");
    }
  });
  document.getElementById("sendReminderBtn").addEventListener("click", () => {
    alert("Reminder queued — this is a demo, so nothing is actually sent.");
  });
}

/* ==========================================================================
   PIPELINE (kanban with drag & drop)
   ========================================================================== */
const stageLabels = { lead: "Lead", proposal: "Proposal", negotiation: "Negotiation", won: "Won", lost: "Lost" };
const kanbanStages = ["lead", "proposal", "negotiation", "won"];

function renderPipeline() {
  const board = document.getElementById("kanbanBoard");
  if (!board) return;
  board.innerHTML = kanbanStages.map(stage => {
    const cards = deals.filter(d => d.stage === stage);
    return `
      <div class="kanban__col" data-stage="${stage}">
        <div class="kanban__col-head">
          <span>${stageLabels[stage]}</span>
          <span class="kanban__count">${cards.length}</span>
        </div>
        <div class="kanban__cards" data-stage="${stage}">
          ${cards.map(d => `
            <div class="kanban__card" draggable="true" data-id="${d.id}">
              <div class="kanban__card-name">${d.name}</div>
              <div class="kanban__card-amt">${money(d.amount)}</div>
              <div class="kanban__card-owner">${d.owner}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  const openTotal = deals.filter(d => d.stage !== "lost" && d.stage !== "won").reduce((s, d) => s + d.amount, 0);
  document.getElementById("pipelineTotal").innerHTML = `Open pipeline: <strong>${money(openTotal)}</strong>`;

  initDragAndDrop();
}

function initDragAndDrop() {
  const cards = document.querySelectorAll(".kanban__card");
  const cols = document.querySelectorAll(".kanban__col");

  cards.forEach(card => {
    card.addEventListener("dragstart", () => card.classList.add("is-dragging"));
    card.addEventListener("dragend", () => card.classList.remove("is-dragging"));
  });

  cols.forEach(col => {
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      col.classList.add("is-dragover");
    });
    col.addEventListener("dragleave", () => col.classList.remove("is-dragover"));
    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("is-dragover");
      const dragging = document.querySelector(".kanban__card.is-dragging");
      if (!dragging) return;
      const deal = deals.find(d => d.id === dragging.dataset.id);
      if (deal) deal.stage = col.dataset.stage;
      renderPipeline();
    });
  });
}

function initPipelineExtras() {
  const addDealBtn = document.getElementById("addDealBtn");
  if (addDealBtn) addDealBtn.addEventListener("click", () => {
    const name = prompt("Deal name?");
    if (!name) return;
    const amount = Number(prompt("Deal value (₹)?", "20000")) || 0;
    deals.unshift({ id: "d" + Date.now(), name, amount, owner: "You", stage: "lead" });
    renderPipeline();
  });
}

/* ==========================================================================
   REPORTS
   ========================================================================== */
function renderReports() {
  const chart = document.getElementById("revenueChart");
  if (chart) {
    const max = Math.max(...monthlyRevenue.map(m => m.value));
    chart.innerHTML = monthlyRevenue.map(m => `
      <div class="bar-chart__col">
        <span class="bar-chart__value">${money(m.value)}</span>
        <div class="bar-chart__bar" style="height:${Math.round((m.value / max) * 100)}%"></div>
        <span class="bar-chart__label">${m.label}</span>
      </div>
    `).join("");
  }

  const methods = document.getElementById("paymentMethods");
  if (methods) {
    methods.innerHTML = paymentMethods.map(m => `
      <li>
        <span>${m.label}</span>
        <span class="method__bar-track"><span class="method__bar-fill" style="width:${m.pct}%"></span></span>
        <span>${m.pct}%</span>
      </li>
    `).join("");
  }

  const top = document.getElementById("topAccounts");
  if (top) {
    const ranked = [...customers].sort((a, b) => b.ltv - a.ltv).slice(0, 6);
    top.innerHTML = ranked.map((c, idx) => `
      <li><span><span class="rank__idx">${String(idx + 1).padStart(2, "0")}</span>${c.name}</span><span class="rank__amt">${money(c.ltv)}</span></li>
    `).join("");
  }

  const byStage = document.getElementById("pipelineByStage");
  if (byStage) {
    const stages = ["lead", "proposal", "negotiation", "won", "lost"];
    byStage.innerHTML = stages.map(s => {
      const total = deals.filter(d => d.stage === s).reduce((sum, d) => sum + d.amount, 0);
      return `<li><span>${stageLabels[s]}</span><span class="rank__amt">${money(total)}</span></li>`;
    }).join("");
  }
}

/* ==========================================================================
   CHATBOT
   ========================================================================== */
function initChatbot() {
  const widget = document.getElementById("chatbot");
  const toggle = document.getElementById("chatbotToggle");
  const closeBtn = document.getElementById("chatbotClose");
  const body = document.getElementById("chatbotBody");
  const form = document.getElementById("chatbotForm");
  const input = document.getElementById("chatbotInput");
  const quick = document.getElementById("chatbotQuick");

  const addMsg = (text, from = "bot") => {
    const div = document.createElement("div");
    div.className = `msg msg--${from}`;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  };

  const respond = (raw) => {
    const q = raw.toLowerCase();
    if (q.includes("overdue")) {
      const overdue = invoices.filter(i => i.status === "overdue");
      if (!overdue.length) return "Nothing is overdue right now — the book is clean.";
      const list = overdue.map(i => `${i.id} (${i.customer}, ${money(i.amount)})`).join("; ");
      return `${overdue.length} invoice(s) overdue: ${list}.`;
    }
    if (q.includes("add") && q.includes("customer")) {
      return "Head to Customers → “+ New customer” and I'll log it straight to the ledger.";
    }
    if (q.includes("human") || q.includes("agent") || q.includes("talk to")) {
      return "Opening a ticket for the support team — someone will follow up within a business day.";
    }
    if (q.includes("pipeline") || q.includes("deal")) {
      const open = deals.filter(d => d.stage !== "won" && d.stage !== "lost").reduce((s, d) => s + d.amount, 0);
      return `Open pipeline is worth ${money(open)} across ${deals.filter(d => d.stage !== "won" && d.stage !== "lost").length} deals.`;
    }
    if (q.includes("invoice")) {
      return "You can raise, filter, and review invoices from the Billing tab. Ask me “what's overdue?” for a quick summary.";
    }
    if (q.includes("balance") || q.includes("outstanding")) {
      const s = billingSummary();
      return `Outstanding balance is ${money(s.pending + s.overdue)} — ${money(s.overdue)} of that is overdue.`;
    }
    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return "Hello! Ask about an invoice, a customer, the pipeline, or say “talk to a human” to reach the team.";
    }
    if (q.includes("thank")) {
      return "Anytime — that's what the margin's for.";
    }
    return "I noted that. In this demo I can answer questions about overdue invoices, balances, and the pipeline — try one of the quick replies below.";
  };

  const send = (text) => {
    if (!text.trim()) return;
    addMsg(text, "user");
    input.value = "";
    setTimeout(() => addMsg(respond(text), "bot"), 420);
  };

  toggle.addEventListener("click", () => {
    widget.classList.toggle("is-open");
    if (widget.classList.contains("is-open")) input.focus();
  });
  closeBtn.addEventListener("click", () => widget.classList.remove("is-open"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    send(input.value);
  });

  quick.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (btn) send(btn.dataset.q);
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  buildLedgerTape();
  tickClock();
  setInterval(tickClock, 30000);
  initAppNav();
  renderOverview();
  initCrmAndBilling();
  initCustomerDrawer();
  initInvoiceDrawer();
  initPipelineExtras();
  initChatbot();
});