const entriesKey = "nourish-web-entries";

const foods = [
  { name: "Greek Yoghurt Bowl", calories: 320, protein: 31, carbs: 28, fat: 8, density: "green" },
  { name: "Chicken Rice Bowl", calories: 610, protein: 48, carbs: 66, fat: 16, density: "green" },
  { name: "Whey 360 Vanilla Creme", calories: 111, protein: 20, carbs: 6, fat: 1, density: "green" },
  { name: "Dark Chocolate", calories: 139, protein: 2, carbs: 10, fat: 11, density: "orange" }
];

function readEntries() {
  try {
    return JSON.parse(localStorage.getItem(entriesKey)) || foods.slice(0, 3);
  } catch {
    return foods.slice(0, 3);
  }
}

function saveEntries(entries) {
  localStorage.setItem(entriesKey, JSON.stringify(entries));
}

function totals(entries) {
  return entries.reduce(
    (acc, item) => ({
      calories: acc.calories + Number(item.calories || 0),
      protein: acc.protein + Number(item.protein || 0),
      carbs: acc.carbs + Number(item.carbs || 0),
      fat: acc.fat + Number(item.fat || 0)
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

function updateDashboard(entries) {
  const total = totals(entries);
  const target = 2134;
  const left = target - total.calories;
  const calorieNumber = document.querySelector("[data-calories]");
  const leftNumber = document.querySelector("[data-left]");
  const bar = document.querySelector("[data-bar]");
  const result = document.querySelector("[data-results]");

  if (calorieNumber) calorieNumber.textContent = total.calories.toLocaleString();
  if (leftNumber) leftNumber.textContent = `${left >= 0 ? left : Math.abs(left)} ${left >= 0 ? "left" : "over"}`;
  if (bar) bar.style.width = `${Math.min(100, Math.max(0, (total.calories / target) * 100))}%`;

  [["protein", 120], ["carbs", 267], ["fat", 65]].forEach(([key, goal]) => {
    const value = total[key];
    const node = document.querySelector(`[data-${key}]`);
    const mini = document.querySelector(`[data-${key}-bar]`);
    if (node) node.textContent = `${Math.round(value)}/${goal}g`;
    if (mini) mini.style.width = `${Math.min(100, (value / goal) * 100)}%`;
  });

  if (result) {
    result.innerHTML = entries.map((item, index) => `
      <div class="result-item">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <small>${item.protein}g P · ${item.carbs}g C · ${item.fat}g F</small>
        </div>
        <div style="text-align:right">
          <strong>${item.calories} kcal</strong><br>
          <button type="button" data-remove="${index}" style="border:0;background:none;color:#70747c;font:inherit;font-size:12px;cursor:pointer">Remove</button>
        </div>
      </div>
    `).join("");
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function initTracker() {
  const form = document.querySelector("[data-form]");
  if (!form) return;

  const entries = readEntries();
  updateDashboard(entries);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const entry = {
      name: data.get("name") || "Food",
      calories: Number(data.get("calories") || 0),
      protein: Number(data.get("protein") || 0),
      carbs: Number(data.get("carbs") || 0),
      fat: Number(data.get("fat") || 0),
      density: data.get("density") || "green"
    };
    entries.unshift(entry);
    saveEntries(entries);
    updateDashboard(entries);
    form.reset();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    entries.splice(Number(button.dataset.remove), 1);
    saveEntries(entries);
    updateDashboard(entries);
  });
}

initTracker();
