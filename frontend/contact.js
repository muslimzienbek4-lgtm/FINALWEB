document.getElementById("year").textContent = new Date().getFullYear();

// Email check
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, msg) {
  $(input).addClass("is-invalid").removeClass("is-valid");
  $(input).next(".invalid-feedback").remove();
  $(input).after(`<div class="invalid-feedback">${msg}</div>`);
}

function showSuccess(input) {
  $(input).addClass("is-valid").removeClass("is-invalid");
  $(input).next(".invalid-feedback").remove();
}

$("#contactForm").on("submit", async function (e) {
  e.preventDefault();

  const name = $("#name").val().trim();
  const email = $("#email").val().trim();
  const message = $("#messageText").val().trim();

  let valid = true;

  if (name.length < 2) { showError("#name", "Minimum 2 characters"); valid = false; }
  else showSuccess("#name");

  if (!isValidEmail(email)) { showError("#email", "Invalid email"); valid = false; }
  else showSuccess("#email");

  if (message.length < 10) { showError("#messageText", "Minimum 10 characters"); valid = false; }
  else showSuccess("#messageText");

  if (!valid) return;

  // ======== SEND DATA WITH FETCH ========
  const formData = { name, email, message };

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (!response.ok) throw new Error("Server Error");

    $("#contactForm").fadeOut(300, () => {
      $("#formAlert").text("✔ Your message has been sent via AJAX!").removeClass("d-none");
    });

  } catch (err) {
    $("#formAlert")
      .removeClass("d-none")
      .addClass("alert-danger")
      .text("❌ Failed to send. Try again later.");
  }
});
