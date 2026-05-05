const body = document.body;
const toggle = document.getElementById("themeToggle");
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

const savedTheme = localStorage.getItem("demo-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  toggle.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  toggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("demo-theme", isDark ? "dark" : "light");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "已收到你的需求，我會盡快與你聯繫。";
  form.reset();
});
