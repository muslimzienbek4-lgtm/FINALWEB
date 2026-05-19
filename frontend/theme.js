// Load theme from localStorage
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

// Update button label
function updateButton() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.textContent = document.body.classList.contains("dark") ? "☀ Light" : "🌙 Dark";
}

document.addEventListener("DOMContentLoaded", updateButton);

// Toggle theme
document.addEventListener("click", (e) => {
  if (e.target.id === "themeToggle") {
    document.body.classList.toggle("dark");

    // Save to localStorage
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }

    updateButton();
  }
});
