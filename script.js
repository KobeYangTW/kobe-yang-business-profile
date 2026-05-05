const body = document.body;
const toggle = document.getElementById("themeToggle");
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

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
  submitBtn.disabled = true;
  submitBtn.textContent = "送出中...";
  message.textContent = "正在送出，請稍候...";

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("送出失敗");
      }
      message.textContent = "已成功送出，我會盡快與你聯繫。";
      form.reset();
    })
    .catch(() => {
      message.textContent = "送出失敗，請稍後再試，或直接來信到 kenkobe7413@gmail.com。";
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "送出需求";
    });
});
