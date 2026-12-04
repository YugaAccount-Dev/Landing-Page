import { Menu, X } from "lucide";
import { replaceIcon } from "./icons.js";

export function initNavigation() {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation menu");
    const icon = menuToggle?.querySelector("svg");
    if (icon && !icon.classList.contains("lucide-menu")) replaceIcon(icon, Menu);
  };
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    nav?.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    const icon = menuToggle.querySelector("svg");
    if (icon) replaceIcon(icon, open ? X : Menu);
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  if ("IntersectionObserver" in window && trackedSections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    trackedSections.forEach((section) => observer.observe(section));
  }

  document.querySelectorAll("[data-signin]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const dialog = document.querySelector(".signin-dialog");
      if (!dialog) return;
      event.preventDefault();
      closeMenu();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else window.location.hash = "signin";
    });
  });
  const dialog = document.querySelector(".signin-dialog");
  dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  if (window.location.hash === "#signin" && dialog?.showModal) dialog.showModal();

  document.querySelector(".back-to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
