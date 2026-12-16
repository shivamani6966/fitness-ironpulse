// Builds the header, footer and each page. <body data-page="classes"> picks which function runs.
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const param = (k) => new URLSearchParams(location.search).get(k);
const byId = (list, id) => list.find((x) => x.id === id);
const pic = (n) => `images/${n}.jpg`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

// Saved in the browser. "ironPulse." prefix: all my GitHub Pages sites share one storage.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("ironPulse." + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem("ironPulse." + k, JSON.stringify(v));
let mine = load("classes", []);

const NAV = [["index","Home"],["classes","Classes"],["timetable","Timetable"],["programs","Programs"],["exercises","Exercises"],["nutrition","Nutrition"],["trainers","Coaches"],["plans","Plans"],["gallery","Gallery"],["tools","Tools"]];

function layout(page) {
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="logo" href="index.html">IRON<b>PULSE</b></a>
    <nav id="links">${NAV.map(([h, t]) => `<a href="${h}.html"${h === page ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
    <div class="tools"><a class="pill" href="my.html">My classes <sup id="count"></sup></a>
      <button id="burger" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
  </header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div><h3>IRON<b>PULSE</b></h3><p>Train hard, recover well. A demo gym website.</p></div>
    <div><h4>Train</h4><a href="classes.html">Classes</a><a href="programs.html">Programs</a><a href="exercises.html">Exercises</a></div>
    <div><h4>Visit</h4><a href="locations.html">Gyms</a><a href="plans.html">Plans</a><a href="join.html">Free trial</a></div>
    <div><h4>More</h4><a href="blog.html">Blog</a><a href="reviews.html">Reviews</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>
    <small>Demo content. Photos: Unsplash.</small>
  </footer>
  <div class="bottom"><a href="index.html">Home</a><a href="classes.html">Classes</a><a href="timetable.html">Times</a><a href="plans.html">Plans</a><a href="join.html">Join</a></div>`);
  $("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
  badge();
}
const badge = () => ($("#count").textContent = mine.length || "");

function toggle(id, button) {
  mine = mine.includes(id) ? mine.filter((x) => x !== id) : [...mine, id];
  save("classes", mine); badge();
  button.textContent = mine.includes(id) ? "Joined" : "Join class";
  if (document.body.dataset.page === "my") PAGES.my();
}

/* ---------- building blocks ---------- */
const banner = (title, sub, img) => `<section class="banner" style="background-image:url('${pic(img)}')"><div><h1>${title}</h1><p>${sub}</p></div></section>`;
const head = (title, href) => `<div class="head"><h2>${title}</h2>${href ? `<a href="${href}">See all</a>` : ""}</div>`;
const ticks = (list) => `<ul class="ticks">${list.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const tile = (href, img, tag, title, text) => `<a class="card" href="${href}"><img src="${pic(img)}" alt="${title}" loading="lazy"><div><span class="tag">${tag}</span><h3>${title}</h3><p>${text}</p></div></a>`;
const grid = (html) => `<div class="grid">${html}</div>`;
const classCard = (c) => tile(`class.html?id=${c.id}`, c.img, c.level, c.name, `${c.cat} · ${c.mins} min · ${c.days.join(", ")} ${c.time}`);
const programCard = (p) => tile(`program.html?id=${p.id}`, p.img, `${p.weeks} weeks`, p.name, `${p.goal} · ${p.per} days a week`);
const exerciseCard = (e) => tile(`exercise.html?id=${e.id}`, e.img, e.muscle, e.name, e.sets);
const mealCard = (m) => tile(`meal.html?id=${m.id}`, m.img, m.type, m.name, `${m.kcal} kcal · ${m.protein} g protein`);
const postCard = (p) => tile(`post.html?id=${p.id}`, p.img, p.tag, p.title, p.text[0]);
const trainerCard = (t) => `<a class="trainer" href="trainer.html?id=${t.id}"><span>${t.name[0]}</span><h3>${t.name}</h3><p>${t.role}</p></a>`;
const planCard = (p) => `<div class="box plan${p.best ? " best" : ""}">${p.best ? '<span class="tag">Most chosen</span>' : ""}<h3>${p.name}</h3><strong>₹${p.price}<small> / month</small></strong>${ticks(p.points)}<a class="btn" href="join.html?plan=${p.id}">Choose ${p.name}</a></div>`;
const review = ([n, w, s, t]) => `<blockquote><b>Rated ${s} / 5</b><p>"${t}"</p><cite>${esc(n)} · ${esc(w)}</cite></blockquote>`;
const show = (html) => ($("#app").innerHTML = html);
const missing = () => show(banner("Page not found", "Nothing here.", "night") + `<main><a class="btn" href="index.html">Back home</a></main>`);
const listPage = (title, sub, img, html) => show(`${banner(title, sub, img)}<main>${html}</main>`);
const detail = (img, title, body) => `<main><div class="split"><img class="round" src="${pic(img)}" alt="${title}"><section><h1>${title}</h1>${body}</section></div>`;

// shared search + category chips
function filterPage(title, sub, img, items, key, card) {
  listPage(title, sub, img, `<input id="q" type="search" placeholder="Search by name" aria-label="Search">
    <div class="chips">${["All", ...new Set(items.map((i) => i[key]))].map((c, n) => `<button class="${n ? "" : "on"}" data-c="${c}">${c}</button>`).join("")}</div><div id="list"></div>`);
  let cat = "All";
  const draw = () => {
    const found = items.filter((i) => (cat === "All" || i[key] === cat) && i.name.toLowerCase().includes($("#q").value.trim().toLowerCase()));
    $("#list").innerHTML = found.length ? grid(found.map(card).join("")) : "<p>Nothing found.</p>";
  };
  $$(".chips button").forEach((b) => (b.onclick = () => { cat = b.dataset.c; $$(".chips button").forEach((x) => x.classList.toggle("on", x === b)); draw(); }));
  $("#q").oninput = draw;
  draw();
}

/* ---------- pages ---------- */
const PAGES = {
  index() {
    show(`<section class="hero"><div>
        <span class="tag">Bengaluru · 3 gyms (demo)</span>
        <h1>Build your<br><em>strongest</em> self</h1>
        <p>${CLASSES.length} classes, coached programs and simple nutrition.</p>
        <a class="btn" href="join.html">Start free trial</a> <a class="btn ghost" href="classes.html">See classes</a>
        <div class="stats"><span><b>${CLASSES.length}</b>classes</span><span><b>${TRAINERS.length}</b>coaches</span><span><b>${PLACES.length}</b>gyms</span></div>
      </div></section>
    <main>
      <div class="cats">${[...new Set(CLASSES.map((c) => c.cat))].map((cat) => `<a href="classes.html?cat=${encodeURIComponent(cat)}" style="background-image:url('${pic(CLASSES.find((c) => c.cat === cat).img)}')"><span>${cat}</span></a>`).join("")}</div>
      ${head("Popular classes", "classes.html")}${grid(CLASSES.slice(0, 8).map(classCard).join(""))}
      ${head("Programs", "programs.html")}${grid(PROGRAMS.map(programCard).join(""))}
      ${head("Coaches", "trainers.html")}<div class="grid small">${TRAINERS.map(trainerCard).join("")}</div>
      ${head("Membership", "plans.html")}${grid(PLANS.map(planCard).join(""))}
      ${head("Learn the lifts", "exercises.html")}${grid(EXERCISES.slice(0, 4).map(exerciseCard).join(""))}
      ${head("Members say", "reviews.html")}${grid(REVIEWS.slice(0, 3).map(review).join(""))}
      ${head("From the blog", "blog.html")}${grid(POSTS.map(postCard).join(""))}
    </main>`);
  },
  classes() {
    filterPage("Classes", "Tap a class for details and join it.", "team", CLASSES, "cat", classCard);
    $$(".chips button").find((b) => b.dataset.c === param("cat"))?.click();
  },
  class() {
    const c = byId(CLASSES, param("id"));
    if (!c) return missing();
    document.title = c.name + " | IronPulse";
    show(detail(c.img, c.name, `<p class="meta">${c.cat} · ${c.level}</p><p>${c.about}</p>
      <div class="facts"><span><b>${c.mins}</b>minutes</span><span><b>${c.kcal}</b>kcal approx.</span><span><b>${c.time}</b>${c.days.join(", ")}</span></div>
      ${ticks(c.points)}<button class="btn" onclick="toggle('${c.id}', this)">${mine.includes(c.id) ? "Joined" : "Join class"}</button>`)
      + head("More like this", "classes.html") + grid(CLASSES.filter((x) => x.cat === c.cat && x !== c).map(classCard).join("")) + "</main>");
  },
  my() {
    const list = CLASSES.filter((c) => mine.includes(c.id));
    listPage("My classes", "Saved in this browser.", "floor", list.length
      ? `<ul class="lines">${list.map((c) => `<li><a href="class.html?id=${c.id}"><img src="${pic(c.img)}" alt=""></a><div><b>${c.name}</b><span>${c.days.join(", ")} ${c.time}</span></div><button class="btn" onclick="toggle('${c.id}', this)">Leave</button></li>`).join("")}</ul>`
      : `<p>No classes yet.</p><a class="btn" href="classes.html">Browse classes</a>`);
  },
  timetable() {
    listPage("Timetable", "Pick a day.", "racks", `<div class="chips">${DAYS.map((d) => `<button data-d="${d}">${d}</button>`).join("")}</div><ul class="lines" id="day"></ul>`);
    const pick = (day) => {
      $$(".chips button").forEach((b) => b.classList.toggle("on", b.dataset.d === day));
      $("#day").innerHTML = CLASSES.filter((c) => c.days.includes(day)).map((c) => `<li><a href="class.html?id=${c.id}"><img src="${pic(c.img)}" alt=""></a><div><b>${c.name}</b><span>${c.mins} min · ${c.level}</span></div><strong>${c.time}</strong></li>`).join("");
    };
    $$(".chips button").forEach((b) => (b.onclick = () => pick(b.dataset.d)));
    pick(DAYS[(new Date().getDay() + 6) % 7]);
  },
  programs() { listPage("Programs", "Follow a plan, not a guess.", "coach", grid(PROGRAMS.map(programCard).join(""))); },
  program() {
    const p = byId(PROGRAMS, param("id"));
    if (!p) return missing();
    show(detail(p.img, p.name, `<p class="meta">${p.goal}</p><div class="facts"><span><b>${p.weeks}</b>weeks</span><span><b>${p.per}</b>days a week</span></div>${ticks(p.plan)}<a class="btn" href="join.html">Start this program</a>`) + "</main>");
  },
  exercises() { filterPage("Exercise library", "How to do each move.", "dumbbells", EXERCISES, "muscle", exerciseCard); },
  exercise() {
    const e = byId(EXERCISES, param("id"));
    if (!e) return missing();
    show(detail(e.img, e.name, `<p class="meta">${e.muscle} · ${e.sets}</p><h3>Steps</h3><ol class="steps">${e.steps.map((s) => `<li>${s}</li>`).join("")}</ol><p class="note"><b>Common mistake:</b> ${e.mistake}</p>`)
      + head("Next moves", "exercises.html") + grid(EXERCISES.filter((x) => x !== e).slice(0, 4).map(exerciseCard).join("")) + "</main>");
  },
  nutrition() { filterPage("Nutrition", "Simple meals around your training.", "veggies", MEALS, "type", mealCard); },
  meal() {
    const m = byId(MEALS, param("id"));
    if (!m) return missing();
    show(detail(m.img, m.name, `<p class="meta">${m.type}</p><div class="facts"><span><b>${m.kcal}</b>kcal approx.</span><span><b>${m.protein} g</b>protein</span></div><h3>What is in it</h3>${ticks(m.items)}<p class="note">Estimates only, not medical advice.</p>`) + "</main>");
  },
  trainers() { listPage("Coaches", "Meet the team (demo profiles).", "assess", `<div class="grid small">${TRAINERS.map(trainerCard).join("")}</div>`); },
  trainer() {
    const t = byId(TRAINERS, param("id"));
    if (!t) return missing();
    listPage(t.name, t.role, "coach", `<p class="note">${t.bio} ${t.years} years of coaching.</p>${head("Classes by " + t.name)}${grid(t.classes.map((id) => classCard(byId(CLASSES, id))).join(""))}`);
  },
  plans() { listPage("Membership plans", "Demo prices.", "weights", grid(PLANS.map(planCard).join(""))); },
  join() {
    listPage("Free trial", "Demo form: nothing is sent.", "deadlift", `<form class="box narrow" id="f"><input id="who" placeholder="Name" aria-label="Name" required><input type="tel" placeholder="Phone (10 digits)" pattern="[0-9]{10}" aria-label="Phone" required>
      <select id="plan" aria-label="Plan">${PLANS.map((p) => `<option value="${p.id}">${p.name} plan</option>`).join("")}</select>
      <select aria-label="Gym">${PLACES.map((p) => `<option>${p.name}</option>`).join("")}</select><input type="date" aria-label="Trial date" required><button class="btn">Request trial</button></form>`);
    if (byId(PLANS, param("plan"))) $("#plan").value = param("plan");
    $("#f").onsubmit = (e) => { e.preventDefault(); const n = $("#who").value; e.target.innerHTML = `<h2>See you soon, ${esc(n)}!</h2><p>This is a demo, so nothing was sent.</p>`; };
  },
  tools() {
    listPage("Fitness tools", "BMI and daily calories. General estimates only.", "stretch", `<div class="split">
      <form class="box" id="bmi"><h2>BMI</h2><input id="h" type="number" min="100" max="230" placeholder="Height in cm" aria-label="Height in cm" required><input id="w" type="number" min="30" max="250" placeholder="Weight in kg" aria-label="Weight in kg" required><button class="btn">Calculate BMI</button><p class="out" id="o1" role="status"></p></form>
      <form class="box" id="cal"><h2>Daily calories</h2><input id="h2" type="number" min="100" max="230" placeholder="Height in cm" aria-label="Height in cm" required><input id="w2" type="number" min="30" max="250" placeholder="Weight in kg" aria-label="Weight in kg" required><input id="age" type="number" min="18" max="90" placeholder="Age (18+)" aria-label="Age" required>
      <select id="sex" aria-label="Sex"><option value="5">Male</option><option value="-161">Female</option></select><select id="act" aria-label="Activity"><option value="1.2">Little exercise</option><option value="1.45">3 days a week</option><option value="1.7">6 days a week</option></select><button class="btn">Calculate calories</button><p class="out" id="o2" role="status"></p></form></div>`);
    $("#bmi").onsubmit = (e) => { e.preventDefault(); const v = $("#w").value / ($("#h").value / 100) ** 2; $("#o1").textContent = `BMI ${v.toFixed(1)}: ${v < 18.5 ? "Underweight" : v < 25 ? "Healthy" : v < 30 ? "Overweight" : "Obese"}`; };
    // Mifflin-St Jeor estimate
    $("#cal").onsubmit = (e) => { e.preventDefault(); const base = 10 * $("#w2").value + 6.25 * $("#h2").value - 5 * $("#age").value + +$("#sex").value; $("#o2").textContent = `About ${Math.round(base * $("#act").value)} kcal a day to stay the same weight`; };
  },
  gallery() { listPage("Gallery", "Tap a photo.", "floor", `<div class="gallery">${PHOTOS.map((p, i) => `<a href="photo.html?n=${i}"><img src="${pic(p)}" alt="Gym photo ${i + 1}" loading="lazy"></a>`).join("")}</div>`); },
  photo() {
    const all = PHOTOS.length, n = Math.min(Math.max(parseInt(param("n")) || 0, 0), all - 1);
    show(`<main class="center"><img class="round full" src="${pic(PHOTOS[n])}" alt="Gym photo ${n + 1}"><p class="pager"><a href="photo.html?n=${(n + all - 1) % all}">Previous</a><a href="gallery.html">All photos</a><a href="photo.html?n=${(n + 1) % all}">Next</a></p></main>`);
  },
  blog() { listPage("Blog", "Short, useful reads.", "bag", grid(POSTS.map(postCard).join(""))); },
  post() {
    const p = byId(POSTS, param("id"));
    if (!p) return missing();
    listPage(p.title, p.tag, p.img, `<div class="read">${p.text.map((t) => `<p>${t}</p>`).join("")}</div>${head("Read next", "blog.html")}${grid(POSTS.filter((x) => x !== p).slice(0, 3).map(postCard).join(""))}`);
  },
  locations() { listPage("Our gyms", "Three gyms in Bengaluru (demo).", "hall", grid(PLACES.map((p) => tile(`location.html?id=${p.id}`, p.img, p.hours, p.name, p.notes.join(", "))).join(""))); },
  location() {
    const p = byId(PLACES, param("id"));
    if (!p) return missing();
    show(detail(p.img, p.name, `<p class="meta">Open ${p.hours}</p>${ticks(p.notes)}<a class="btn" href="join.html">Book a trial</a>`) + "</main>");
  },
  reviews() { listPage("Reviews", "Sample reviews.", "yogagroup", grid(REVIEWS.map(review).join(""))); },
  faq() { listPage("FAQ", "Quick answers.", "studio", `<div class="read">${FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`); },
  contact() {
    listPage("Contact", "Ask us anything.", "night", `<div class="split"><section><h2>Reach us</h2>${ticks(["Phone: +91 00000 00000 (demo)", "Email: hello@example.com"])}<a class="btn ghost" href="faq.html">Read the FAQ</a></section>
      <form class="box" id="f"><input placeholder="Name" aria-label="Name" required><input type="email" placeholder="Email" aria-label="Email" required><textarea rows="4" placeholder="Message" aria-label="Message" required></textarea><button class="btn">Send</button></form></div>`);
    $("#f").onsubmit = (e) => { e.preventDefault(); e.target.innerHTML = "<h2>Thank you</h2><p>This is a demo, so nothing was sent.</p>"; };
  },
  404: missing,
};

layout(document.body.dataset.page);
PAGES[document.body.dataset.page]();
