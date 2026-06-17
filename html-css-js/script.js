const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 },
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.6 },
);

document.querySelectorAll("[data-counter]").forEach((counter) => counterObserver.observe(counter));

function animateCounter(element) {
  const target = Number(element.dataset.counter);
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const testimonials = [
  {
    name: "Sourav M.",
    quote: "The trainers fixed my form in the first week. The place has serious energy without feeling intimidating.",
  },
  {
    name: "Ananya P.",
    quote: "Clean floor, good equipment, and the timing works perfectly around my college schedule.",
  },
  {
    name: "Debashis R.",
    quote: "Best value near Old Town. The monthly plan and guidance helped me stay consistent.",
  },
];

let testimonialIndex = 0;
const quoteEl = document.getElementById("testimonialQuote");
const nameEl = document.getElementById("testimonialName");
const prevBtn = document.getElementById("prevTestimonial");
const nextBtn = document.getElementById("nextTestimonial");

function renderTestimonial() {
  quoteEl.textContent = `"${testimonials[testimonialIndex].quote}"`;
  nameEl.textContent = testimonials[testimonialIndex].name;
}

prevBtn.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

nextBtn.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});

setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}, 4500);

renderTestimonial();

window.addEventListener("scroll", () => {
  const offset = window.scrollY * 0.18;
  document.querySelector(".hero-video").style.transform = `translateY(${offset}px) scale(1.08)`;
});

document.querySelector(".enquiry").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thank you. Beast Factory will contact you soon.");
});
