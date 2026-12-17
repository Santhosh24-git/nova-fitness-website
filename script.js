/* =========================================
   NOVA FITNESS STUDIO - script.js
   ========================================= */

// ---------- 1. Mobile navigation menu ----------
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenu(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(!navMenu.classList.contains("open"));
});

// Close the menu when the Escape key is pressed
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// ---------- 2. Smooth scrolling ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });
});

// Highlight the menu link of the section you are viewing
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-link");

function highlightLink() {
  let currentId = "home";

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", highlightLink);
highlightLink();

// ---------- 3. Interactive plan buttons ----------
const planSelect = document.getElementById("plan");
const formStatus = document.getElementById("form-status");

document.querySelectorAll(".plan-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const plan = button.dataset.plan;
    planSelect.value = plan; // pre-select the plan in the form
    formStatus.textContent = "You selected the " + plan + " plan. Fill in your details above.";
  });
});

// ---------- 4. Contact form validation ----------
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

// Use our own error messages instead of the browser's
form.noValidate = true;

// Each function returns an error message, or "" if the value is fine
const rules = [
  {
    input: nameInput,
    check: function (value) {
      if (value === "") return "Please enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return "";
    }
  },
  {
    input: emailInput,
    check: function (value) {
      if (value === "") return "Please enter your email.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Please enter a valid email, like name@example.com.";
      }
      return "";
    }
  },
  {
    input: phoneInput,
    check: function (value) {
      if (value === "") return ""; // phone is optional
      const digits = value.replace(/[\s\-+()]/g, "");
      if (!/^\d{10,15}$/.test(digits)) {
        return "Please enter a valid phone number (10 to 15 digits).";
      }
      return "";
    }
  },
  {
    input: messageInput,
    check: function (value) {
      if (value === "") return "Please write a message.";
      if (value.length < 10) return "Message must be at least 10 characters.";
      return "";
    }
  }
];

// Create an empty error message under each field
rules.forEach(function (rule) {
  const error = document.createElement("small");
  error.id = rule.input.id + "-error";
  error.style.color = "#ff6b6b";
  error.style.margin = "-0.9rem 0 1rem";
  error.style.display = "none";
  rule.input.after(error);
  rule.input.setAttribute("aria-describedby", error.id);
  rule.error = error;
});

function validateField(rule) {
  const message = rule.check(rule.input.value.trim());

  rule.error.textContent = message;
  rule.error.style.display = message ? "block" : "none";
  rule.input.style.borderColor = message ? "#ff6b6b" : "";
  rule.input.setAttribute("aria-invalid", message !== "");

  return message === "";
}

// Re-check a field while the user is fixing it
rules.forEach(function (rule) {
  rule.input.addEventListener("input", function () {
    if (rule.error.textContent) validateField(rule);
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const invalid = rules.filter(function (rule) {
    return !validateField(rule);
  });

  if (invalid.length > 0) {
    formStatus.textContent = "Please fix the errors above.";
    invalid[0].input.focus();
    return;
  }

  const firstName = nameInput.value.trim().split(" ")[0];
  form.reset();
  formStatus.textContent =
    "Thanks, " + firstName + "! Your details look good. (Demo form: nothing was sent.)";
});

// ---------- 5. Current year in the footer ----------
document.getElementById("year").textContent = new Date().getFullYear();