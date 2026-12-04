import { Eye, EyeOff } from "lucide";
import { replaceIcon } from "./icons.js";

export function initRegistration() {
  const form = document.querySelector("#signup-form");
  if (!form) return;
  const name = form.elements.namedItem("name");
  const email = form.elements.namedItem("email");
  const password = form.elements.namedItem("password");
  const feedback = document.querySelector("#form-feedback");
  const submit = form.querySelector('[type="submit"]');
  const toggle = form.querySelector(".password-toggle");

  const setError = (field, message) => {
    const error = document.querySelector(`#${field.id}-error`);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (error) error.textContent = message;
  };
  const validate = () => {
    let valid = true;
    const trimmedName = name.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const passwordValid = password.value.length >= 8;
    setError(name, trimmedName.length >= 2 ? "" : "Please enter your name (at least 2 characters).");
    setError(email, emailValid ? "" : "Enter a valid email address.");
    setError(password, passwordValid ? "" : "Use at least 8 characters.");
    valid = trimmedName.length >= 2 && emailValid && passwordValid;
    return valid;
  };

  [name, email, password].forEach((field) => field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) validate();
    if (feedback) feedback.textContent = "";
  }));
  form.querySelectorAll('input[name="accountType"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      form.querySelectorAll(".radio-card").forEach((card) => card.classList.toggle("selected", card.contains(radio) && radio.checked));
    });
  });
  toggle?.addEventListener("click", () => {
    const showing = password.type === "password";
    password.type = showing ? "text" : "password";
    toggle.setAttribute("aria-label", showing ? "Hide password" : "Show password");
    toggle.setAttribute("aria-pressed", String(showing));
    const icon = toggle.querySelector("svg");
    if (icon) replaceIcon(icon, showing ? EyeOff : Eye);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) {
      feedback.textContent = "Please correct the highlighted fields.";
      feedback.className = "form-feedback error";
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    submit.disabled = true;
    submit.classList.add("is-loading");
    submit.querySelector("span").textContent = "Preparing your demo...";
    feedback.textContent = "";
    window.setTimeout(() => {
      submit.disabled = false;
      submit.classList.remove("is-loading");
      submit.querySelector("span").textContent = "Create account";
      feedback.textContent = "Looks good! This is a frontend demo — your account details were not sent or saved.";
      feedback.className = "form-feedback success";
    }, 650);
  });
}
