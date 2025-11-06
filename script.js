const checkboxes = document.querySelectorAll('input[type="checkbox"]');
const progress = document.getElementById("progress");
const progressText = document.getElementById("progress-text");
const form = document.getElementById("reflection-form");
const saveMessage = document.getElementById("save-message");

// Load habit data
let habits = JSON.parse(localStorage.getItem("habits")) || {};
let lastReset = localStorage.getItem("lastReset");

// Reset daily at midnight
const today = new Date().toDateString();
if (lastReset !== today) {
  habits = {};
  localStorage.setItem("lastReset", today);
  localStorage.setItem("habits", JSON.stringify(habits));
}

// Update UI
checkboxes.forEach((cb) => {
  cb.checked = habits[cb.dataset.habit] || false;
  cb.addEventListener("change", () => {
    habits[cb.dataset.habit] = cb.checked;
    localStorage.setItem("habits", JSON.stringify(habits));
    updateProgress();
  });
});

function updateProgress() {
  const total = checkboxes.length;
  const done = Array.from(checkboxes).filter((c) => c.checked).length;
  const percent = Math.round((done / total) * 100);
  progress.style.width = `${percent}%`;
  progressText.textContent = `Progression : ${percent}%`;
}
updateProgress();

// Save reflection
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = {
    date: today,
    good: document.getElementById("good").value,
    improve: document.getElementById("improve").value,
    gratitude: document.getElementById("gratitude").value,
  };

  let reflections = JSON.parse(localStorage.getItem("reflections")) || [];
  reflections = reflections.filter((r) => r.date !== today);
  reflections.push(entry);
  localStorage.setItem("reflections", JSON.stringify(reflections));

  saveMessage.textContent = "✨ Réflexion sauvegardée !";
  setTimeout(() => (saveMessage.textContent = ""), 2500);
});
