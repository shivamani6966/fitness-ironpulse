// All the content of the site is in this list. Add a line here to add an item.
const ITEMS = [
  {"id": 1, "name": "Strength Basics", "type": "Strength", "tag": "Mon · 7 AM", "img": "1", "about": "Learn squats, presses and pulls with good form."},
  {"id": 2, "name": "Power Lifting", "type": "Strength", "tag": "Wed · 6 PM", "img": "2", "about": "Build heavy lifts with a clear weekly plan."},
  {"id": 3, "name": "Morning Yoga", "type": "Mind & Body", "tag": "Tue · 6 AM", "img": "3", "about": "Stretch, breathe and start the day calm."},
  {"id": 4, "name": "HIIT Blast", "type": "Cardio", "tag": "Thu · 7 PM", "img": "4", "about": "Short, hard intervals that burn fast."},
  {"id": 5, "name": "Road Runners", "type": "Cardio", "tag": "Sat · 6 AM", "img": "5", "about": "Group runs from 3 km up to 10 km."},
  {"id": 6, "name": "Boxing Club", "type": "Cardio", "tag": "Fri · 6 PM", "img": "6", "about": "Footwork, pads and a serious sweat."},
];

const $ = (selector) => document.querySelector(selector);

// Saved ids stay in the browser, even after closing the page.
let saved = JSON.parse(localStorage.getItem("classes") || "[]");

function toggleSave(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  localStorage.setItem("classes", JSON.stringify(saved));
  draw();
}

const card = (item) => `
  <a class="card" href="detail.html?id=${item.id}">
    <img src="images/${item.img}.jpg" alt="${item.name}" loading="lazy">
    <div><h3>${item.name}</h3><p>${item.type} · ${item.tag}</p></div>
  </a>`;

// search box + category buttons on the list page
let activeType = "All";

function pickType(type) {
  activeType = type;
  draw();
}

function draw() {
  if ($("#featured")) $("#featured").innerHTML = ITEMS.slice(0, 3).map(card).join("");

  if ($("#all")) {
    const word = $("#search").value.toLowerCase();
    const found = ITEMS.filter((i) => (activeType === "All" || i.type === activeType) && i.name.toLowerCase().includes(word));
    $("#all").innerHTML = found.map(card).join("") || "<p>Nothing found.</p>";
    const types = ["All", ...new Set(ITEMS.map((i) => i.type))];
    $("#types").innerHTML = types.map((t) => `<button class="${t === activeType ? "on" : ""}" onclick="pickType('${t}')">${t}</button>`).join("");
  }

  // detail page: the id comes from the address, e.g. detail.html?id=2
  if ($("#detail")) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const item = ITEMS.find((i) => i.id === id) || ITEMS[0];
    $("#detail").innerHTML = `
      <img src="images/${item.img}.jpg" alt="${item.name}">
      <section>
        <h2>${item.name}</h2>
        <p>${item.type} · ${item.tag}</p>
        <p>${item.about}</p><br>
        <button class="btn" onclick="toggleSave(${item.id})">${saved.includes(item.id) ? "✓ Joined" : "Join this class"}</button>
      </section>`;
  }

  if ($("#saved")) {
    const mine = ITEMS.filter((i) => saved.includes(i.id));
    $("#saved").innerHTML = mine.length
      ? mine.map((i) => `<li><span>${i.name} · ${i.tag}</span><button class="btn" onclick="toggleSave(${i.id})">Remove</button></li>`).join("")
      : "<p>Nothing here yet.</p>";

  }
}

function calculate(event) {
  event.preventDefault();
  const metres = $("#height").value / 100;
  const bmi = $("#weight").value / (metres * metres);
  const group = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy" : bmi < 30 ? "Overweight" : "Obese";
  $("#out").textContent = `BMI ${bmi.toFixed(1)}: ${group}`;
}

draw();
