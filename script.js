const DAY_MS = 24 * 60 * 60 * 1000;
const today = new Date();
today.setHours(0, 0, 0, 0);

function atDay(daysFromNow, hour, minute = 0) {
  const date = new Date(today.getTime() + daysFromNow * DAY_MS);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

const starterEvents = [
  { id: "build-night", title: "Build night: ideas into things", category: "workshop", group: "Design Club", location: "Student Union · Room 204", startsAt: atDay(1, 18, 30), attendees: 36, host: "Design Club", description: "Bring a half-formed idea, a laptop, or just your curiosity. We’ll make a tiny thing together, share what we learned, and grab snacks along the way.", art: "violet", mark: "MAKE\nSPACE", icon: "✳" },
  { id: "friday-co-study", title: "Friday co-study", category: "study", group: "Open Study", location: "Main Library · 2nd floor", startsAt: atDay(1, 16), attendees: 18, host: "Open Study", description: "A friendly, quiet-ish study table. Bring the assignment you’ve been avoiding; we’ll do a short focus sprint, take a break, then start another.", art: "green", mark: "STUDY\nTOGETHER", icon: "✦" },
  { id: "film-lawn", title: "Film night under the stars", category: "social", group: "Campus Arts", location: "North Lawn · Bring a blanket", startsAt: atDay(2, 20), attendees: 52, host: "Campus Arts", description: "A relaxed outdoor film night with room for friends, snacks, and a blanket. The movie pick is a campus vote; add your suggestion when you arrive.", art: "orange", mark: "NIGHT\nAT THE\nLAWN", icon: "☾" },
  { id: "web-accessibility", title: "Web accessibility, hands-on", category: "workshop", group: "Web Makers", location: "Innovation Lab · 1A", startsAt: atDay(3, 17, 30), attendees: 24, host: "Web Makers", description: "Try a page with a keyboard, a screen reader, and real contrast checks. Bring a laptop or pair up with someone who has one.", art: "blue", mark: "DESIGN\nFOR ALL", icon: "↗" },
  { id: "dsa-review", title: "Data structures: exam warm-up", category: "study", group: "CSE Study Circle", location: "Engineering Block · 3B", startsAt: atDay(4, 15), attendees: 21, host: "CSE Study Circle", description: "Work through common graph and tree patterns with peers. We’ll compare approaches, not just answers. Bring one problem you want to unpack.", art: "yellow", mark: "THINK\nTOGETHER", icon: "⌘" },
  { id: "music-room", title: "Open mic & new sounds", category: "club", group: "Sound Society", location: "Arts Hall · Studio B", startsAt: atDay(5, 18), attendees: 29, host: "Sound Society", description: "Songs, poetry, demos, and unfinished experiments are all welcome. Come perform or just listen. No sign-up needed for the audience.", art: "pink", mark: "TURN IT\nUP A BIT", icon: "♫" }
];

const studyGroups = [
  { id: "cse-circle", subject: "CSE · DATA STRUCTURES", name: "The Problem Solvers", detail: "Weekly problem practice, friendly explanations, no shame in asking twice.", people: 18, tone: "group-lime", avatar: "⌘" },
  { id: "design-hour", subject: "DESIGN · OPEN STUDIO", name: "Design Hour", detail: "Share works in progress, get thoughtful feedback, make the next draft.", people: 12, tone: "group-lilac", avatar: "✳" },
  { id: "exam-reset", subject: "ANY COURSE · STUDY SPRINTS", name: "The Reset Room", detail: "A low-pressure focus room for the week you need a little structure.", people: 31, tone: "group-peach", avatar: "↗" }
];

const resources = [
  { id: "study-sprint", type: "STUDY TEMPLATE", title: "A 45-minute study sprint", detail: "A simple rhythm for starting, focusing, and wrapping up together.", tone: "resource-lime", icon: "◷", copy: "45-MINUTE STUDY SPRINT\n\n00–05  Pick one specific task and clear your workspace.\n05–30  Focus together. Keep phones away and questions on a notepad.\n30–35  Take a real break: stretch, water, fresh air.\n35–43  One more short focus block.\n43–45  Share what moved forward and pick your next step." },
  { id: "event-checklist", type: "HOST CHECKLIST", title: "A small-event checklist", detail: "The details people need to feel comfortable showing up.", tone: "resource-violet", icon: "☑", copy: "SMALL-EVENT CHECKLIST\n\n□ Give the event a clear name and purpose.\n□ Share the exact place and how to find the room.\n□ Include a start time and an honest end time.\n□ Say what to bring, if anything.\n□ Make it clear who is welcome.\n□ Add one way to ask a question or request access support." },
  { id: "project-kickoff", type: "PROJECT GUIDE", title: "Your first team kickoff", detail: "A quick way to agree on the goal before the tabs multiply.", tone: "resource-orange", icon: "↗", copy: "TEAM PROJECT KICKOFF\n\n1. What are we trying to make easier?\n2. Who is this for, and what do they need first?\n3. What is the smallest complete version we can finish?\n4. Who owns the next step, and when will we check in?\n5. What can wait until we have feedback?" }
];

const categoryNames = { social: "Social", workshop: "Workshop", study: "Study group", club: "Club" };
const storageKey = "campusconnect-demo-v1";
function readState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return { rsvps: new Set(Array.isArray(parsed.rsvps) ? parsed.rsvps : []), joinedGroups: new Set(Array.isArray(parsed.joinedGroups) ? parsed.joinedGroups : []), userEvents: Array.isArray(parsed.userEvents) ? parsed.userEvents : [] };
  } catch {
    return { rsvps: new Set(), joinedGroups: new Set(), userEvents: [] };
  }
}

const state = readState();
let activeFilter = "all";
let activeSearch = "";
let activeSort = "soonest";
let activeEvent = null;
let toastTimer;

function persistState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ rsvps: [...state.rsvps], joinedGroups: [...state.joinedGroups], userEvents: state.userEvents }));
  } catch {
    showToast("Browser storage is unavailable. Changes may not stick after refresh.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function allEvents() {
  return [...state.userEvents, ...starterEvents].sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
}

function eventDateParts(iso) {
  const date = new Date(iso);
  return {
    weekday: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
    day: new Intl.DateTimeFormat("en", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("en", { month: "short" }).format(date).toUpperCase(),
    full: new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(date),
    time: new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(date)
  };
}

function eventArt(event, className = "event-art") {
  return `<div class="${className} art-${escapeHTML(event.art || "violet")}" aria-hidden="true"><span class="art-orbit art-orbit-one"></span><span class="art-orbit art-orbit-two"></span><span class="art-mark">${escapeHTML(event.mark || "CAMPUS\nCONNECT").replace(/\n/g, "<br />")}</span><span class="art-icon">${escapeHTML(event.icon || "✳")}</span></div>`;
}

function eventCard(event) {
  const date = eventDateParts(event.startsAt);
  const joined = state.rsvps.has(event.id);
  const attendeeCount = Number(event.attendees || 0) + (joined ? 1 : 0);
  return `<article class="event-card">
    <button class="event-card-open" type="button" data-event-details="${escapeHTML(event.id)}" aria-label="View details for ${escapeHTML(event.title)}">${eventArt(event)}<span class="date-badge"><b>${date.day}</b><small>${date.month}</small></span><span class="event-type type-${escapeHTML(event.category)}">${escapeHTML(categoryNames[event.category] || "Campus")}</span></button>
    <div class="event-card-body"><div class="event-card-meta"><span>${escapeHTML(event.group)}</span><span class="meta-dot">·</span><span>${date.weekday}, ${date.time}</span></div><h3><button class="title-button" type="button" data-event-details="${escapeHTML(event.id)}">${escapeHTML(event.title)}</button></h3><p class="event-location"><span aria-hidden="true">⌖</span> ${escapeHTML(event.location)}</p><div class="event-card-footer"><span class="attending"><span class="avatar-pile" aria-hidden="true"><i>J</i><i>M</i><i>A</i></span>${attendeeCount} going</span><button class="rsvp-button ${joined ? "is-joined" : ""}" type="button" data-rsvp="${escapeHTML(event.id)}" aria-pressed="${joined}">${joined ? "You’re in" : "RSVP"}<span aria-hidden="true">${joined ? "✓" : "↗"}</span></button></div></div>
  </article>`;
}

function renderFeatured() {
  const event = allEvents()[0];
  if (!event) return;
  const date = eventDateParts(event.startsAt);
  document.querySelector("#featured-event").innerHTML = `<div class="feature-top"><span class="feature-label"><i></i> THIS WEEK</span><span class="feature-number">FEATURED / 01</span></div>${eventArt(event, "feature-art")}<div class="feature-info"><div class="feature-event-meta">${escapeHTML(event.group)} <span>·</span> ${date.weekday}, ${date.time}</div><h2>${escapeHTML(event.title)}</h2><div class="feature-bottom"><span><b>${date.day}</b><small>${date.month}</small></span><span class="feature-location">${escapeHTML(event.location)}</span><button class="feature-arrow" type="button" data-event-details="${escapeHTML(event.id)}" aria-label="View featured event details">↗</button></div></div>`;
}

function filterEvents() {
  const query = activeSearch.trim().toLowerCase();
  let events = allEvents().filter((event) => {
    const matchesCategory = activeFilter === "all" || (activeFilter === "going" ? state.rsvps.has(event.id) : event.category === activeFilter);
    const haystack = `${event.title} ${event.group} ${event.location} ${event.description} ${categoryNames[event.category] || ""}`.toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });
  if (activeSort === "popular") events = events.sort((a, b) => Number(b.attendees || 0) - Number(a.attendees || 0));
  return events;
}

function renderEvents() {
  const events = filterEvents();
  document.querySelector("#events-grid").innerHTML = events.map(eventCard).join("");
  document.querySelector("#empty-state").hidden = events.length > 0;
  document.querySelector('[data-count="all"]').textContent = allEvents().length;
  document.querySelector('[data-count="going"]').textContent = state.rsvps.size;
}

function renderGroups() {
  document.querySelector("#group-list").innerHTML = studyGroups.map((group) => {
    const joined = state.joinedGroups.has(group.id);
    return `<article class="group-card"><div class="group-avatar ${group.tone}">${group.avatar}</div><div class="group-copy"><p>${group.subject}</p><h3>${group.name}</h3><span>${group.detail}</span><small><b>${group.people + (joined ? 1 : 0)}</b> people in the circle</small></div><button type="button" class="group-join ${joined ? "joined" : ""}" data-group-join="${group.id}" aria-pressed="${joined}">${joined ? "Joined" : "Join group"}<span aria-hidden="true">${joined ? "✓" : "↗"}</span></button></article>`;
  }).join("");
}

function renderResources() {
  document.querySelector("#resource-grid").innerHTML = resources.map((resource) => `<article class="resource-card ${resource.tone}"><div class="resource-top"><span class="resource-icon" aria-hidden="true">${resource.icon}</span><span>${resource.type}</span></div><h3>${resource.title}</h3><p>${resource.detail}</p><button type="button" class="resource-copy" data-resource="${resource.id}">Copy the useful bits <span aria-hidden="true">↗</span></button></article>`).join("");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function toggleRsvp(eventId) {
  if (state.rsvps.has(eventId)) {
    state.rsvps.delete(eventId);
    showToast("RSVP removed. You can join again any time.");
  } else {
    state.rsvps.add(eventId);
    showToast("You’re on the list. See you there ✳");
  }
  persistState();
  renderEvents();
  if (activeEvent?.id === eventId && document.querySelector("#event-modal").open) fillEventModal(activeEvent);
}

function fillEventModal(event) {
  activeEvent = event;
  const date = eventDateParts(event.startsAt);
  document.querySelector("#modal-art").innerHTML = eventArt(event, "modal-event-art");
  document.querySelector("#modal-kicker").textContent = `${categoryNames[event.category] || "Campus"} · ${event.group}`;
  document.querySelector("#event-modal-title").textContent = event.title;
  document.querySelector("#modal-description").textContent = event.description;
  document.querySelector("#modal-details").innerHTML = `<span><i>◷</i><b>${date.full}</b><small>${date.time}</small></span><span><i>⌖</i><b>${escapeHTML(event.location)}</b><small>Meet there</small></span>`;
  document.querySelector("#host-avatar").textContent = (event.host || event.group || "C").slice(0, 1).toUpperCase();
  document.querySelector("#modal-host").textContent = event.host || event.group;
  document.querySelector("#modal-attendees").textContent = `${Number(event.attendees || 0) + (state.rsvps.has(event.id) ? 1 : 0)} going`;
  const button = document.querySelector("#modal-rsvp");
  const joined = state.rsvps.has(event.id);
  button.dataset.rsvp = event.id;
  button.setAttribute("aria-pressed", String(joined));
  button.innerHTML = joined ? 'You’re in <span aria-hidden="true">✓</span>' : 'RSVP <span aria-hidden="true">↗</span>';
}

function openEvent(eventId) {
  const event = allEvents().find((item) => item.id === eventId);
  if (!event) return;
  fillEventModal(event);
  document.querySelector("#event-modal").showModal();
}

function openHostModal() {
  const form = document.querySelector("#host-form");
  const dateInput = form.elements.date;
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const tomorrowDate = new Date(now.getTime() + DAY_MS - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localDate;
  dateInput.value = tomorrowDate;
  const timeInput = form.elements.time;
  timeInput.value = "17:00";
  document.querySelector("#host-modal").showModal();
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  activeSearch = document.querySelector("#search-input").value;
  renderEvents();
  document.querySelector("#events").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#search-input").addEventListener("input", (event) => {
  activeSearch = event.target.value;
  renderEvents();
});

document.querySelectorAll("[data-search-term]").forEach((button) => button.addEventListener("click", () => {
  const input = document.querySelector("#search-input");
  input.value = button.dataset.searchTerm;
  activeSearch = input.value;
  renderEvents();
  document.querySelector("#events").scrollIntoView({ behavior: "smooth", block: "start" });
}));

document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderEvents();
}));

document.querySelector("#sort-select").addEventListener("change", (event) => {
  activeSort = event.target.value;
  renderEvents();
});

document.querySelector("#events-grid").addEventListener("click", (event) => {
  const details = event.target.closest("[data-event-details]");
  const rsvp = event.target.closest("[data-rsvp]");
  if (details) openEvent(details.dataset.eventDetails);
  if (rsvp) toggleRsvp(rsvp.dataset.rsvp);
});

document.querySelector("#featured-event").addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-event-details]");
  if (trigger) openEvent(trigger.dataset.eventDetails);
});

document.querySelector("#modal-rsvp").addEventListener("click", (event) => toggleRsvp(event.currentTarget.dataset.rsvp));
document.querySelectorAll("[data-open-host]").forEach((button) => button.addEventListener("click", openHostModal));
document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", () => document.querySelector("#event-modal").close()));
document.querySelectorAll("[data-close-host]").forEach((button) => button.addEventListener("click", () => document.querySelector("#host-modal").close()));

document.querySelector("#event-modal").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
document.querySelector("#host-modal").addEventListener("click", (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });

document.querySelector("#host-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const startsAt = new Date(`${data.get("date")}T${data.get("time")}`);
  if (Number.isNaN(startsAt.getTime()) || startsAt <= new Date()) {
    form.elements.date.setCustomValidity("Choose a future date and time.");
    form.elements.date.reportValidity();
    form.elements.date.setCustomValidity("");
    return;
  }
  const title = String(data.get("title")).trim();
  const category = String(data.get("category"));
  const newEvent = { id: `you-${Date.now()}`, title, category, group: "YOUR EVENT", location: String(data.get("location")).trim(), startsAt: startsAt.toISOString(), attendees: 0, host: "You", description: String(data.get("description") || "A new plan for the campus community.").trim(), art: "blue", mark: "YOUR\nIDEA\nHERE", icon: "✳" };
  state.userEvents.unshift(newEvent);
  persistState();
  form.reset();
  document.querySelector("#host-modal").close();
  activeFilter = "all";
  activeSearch = "";
  document.querySelector("#search-input").value = "";
  document.querySelectorAll("[data-filter]").forEach((chip) => {
    const selected = chip.dataset.filter === "all";
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderFeatured();
  renderEvents();
  showToast("Your event is on the calendar in this browser ✳");
  document.querySelector("#events").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#group-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-group-join]");
  if (!button) return;
  const groupId = button.dataset.groupJoin;
  if (state.joinedGroups.has(groupId)) {
    state.joinedGroups.delete(groupId);
    showToast("You left the study group.");
  } else {
    state.joinedGroups.add(groupId);
    showToast("You’re in. Bring one question to the next session ✳");
  }
  persistState();
  renderGroups();
});

document.querySelector("#resource-grid").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-resource]");
  if (!button) return;
  const resource = resources.find((item) => item.id === button.dataset.resource);
  if (!resource) return;
  try {
    await navigator.clipboard.writeText(resource.copy);
    showToast("Copied. Pass it along when someone needs it ✳");
  } catch {
    showToast("Clipboard access isn’t available here. Try the button on the live HTTPS site.");
  }
});

document.querySelector("[data-reset-events]").addEventListener("click", () => {
  activeFilter = "all";
  activeSearch = "";
  document.querySelector("#search-input").value = "";
  document.querySelectorAll("[data-filter]").forEach((chip) => {
    const selected = chip.dataset.filter === "all";
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderEvents();
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
renderFeatured();
renderEvents();
renderGroups();
renderResources();

