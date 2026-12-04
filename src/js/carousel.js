export function initCarousel() {
  const slides = [...document.querySelectorAll(".testimonial-card")];
  const dots = [...document.querySelectorAll(".carousel-dot")];
  if (!slides.length || !dots.length) return;
  let current = 0;
  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-current", i === current);
      slide.setAttribute("aria-hidden", String(i !== current));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      if (i === current) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => show(current - 1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => show(current + 1));
  dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
  show(0);
}
