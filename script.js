const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const revealTargets = document.querySelectorAll(
  ".hero-copy, .hero-card-panel, .service-card, .experience-card, .testimonial-card, .doctor-card, .appointment-form"
);
const appointmentForm = document.querySelector(".appointment-form");

revealTargets.forEach((element) => {
  element.setAttribute("data-reveal", "");
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealTargets.forEach((element) => observer.observe(element));

if (appointmentForm) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = appointmentForm.querySelector("button");

    if (button) {
      button.textContent = "Request Sent";
      button.disabled = true;
    }
  });
}
