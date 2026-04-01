const yearElements = document.querySelectorAll("#year");
yearElements.forEach(el => {
  el.textContent = new Date().getFullYear();
});

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "Күндізгі режим";
    } else {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "Түнгі режим";
    }
  });

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "Күндізгі режим";
  }
}

const cards = document.querySelectorAll(".section-card, .post-card, .vizitka-card, .hero");
cards.forEach((card, index) => {
  card.classList.add("fade-in");
  card.style.animationDelay = `${index * 0.15}s`;
});
function showDay(day) {
  const info = {
    8: "8 наурыз — Халықаралық әйелдер күні 🌸",
    9: "9 наурыз — демалыс",
    21: "21 наурыз — Наурыз мейрамы 🎉",
    22: "22 наурыз — Наурыз мейрамы 🎉",
    23: "23 наурыз — демалыс"
  };

  const defaultText = "Бұл күн — сабақ немесе жай күн";

  document.getElementById("dayInfo").textContent =
    info[day] || `${day} наурыз — ${defaultText}`;
}