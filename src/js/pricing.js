export function initPricing() {
  const options = [...document.querySelectorAll("[data-billing]")];
  const prices = [...document.querySelectorAll(".price strong[data-monthly]")];
  if (!options.length || !prices.length) return;

  options.forEach((option) => option.addEventListener("click", () => {
    const yearly = option.dataset.billing === "yearly";
    options.forEach((item) => {
      const active = item === option;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    prices.forEach((price) => {
      const amount = Number(yearly ? price.dataset.yearly : price.dataset.monthly);
      price.textContent = amount === 0 ? "$0" : `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
      const period = price.parentElement?.querySelector("span");
      if (period) period.textContent = Number(price.dataset.monthly) === 0 || !yearly
        ? "/ month"
        : "/ month, billed yearly";
    });
    document.querySelectorAll("[data-billing-note]").forEach((note) => {
      note.textContent = yearly ? "Per user, billed annually" : "Per user, billed monthly";
    });
  }));
}
