import { Minus, Plus } from "lucide";
import { replaceIcon } from "./icons.js";

export function initAccordion() {
  const items = [...document.querySelectorAll(".faq-item")];
  items.forEach((item) => {
    const button = item.querySelector("h3 button");
    button?.addEventListener("click", () => {
      const willOpen = button.getAttribute("aria-expanded") !== "true";
      items.forEach((other) => {
        const otherButton = other.querySelector("h3 button");
        const otherAnswer = other.querySelector(".faq-answer");
        const isOpen = other === item && willOpen;
        other.classList.toggle("open", isOpen);
        otherButton?.setAttribute("aria-expanded", String(isOpen));
        otherAnswer?.setAttribute("aria-hidden", String(!isOpen));
        const otherIcon = otherButton?.querySelector("svg");
        if (otherIcon) replaceIcon(otherIcon, isOpen ? Minus : Plus);
      });
    });
  });
}
