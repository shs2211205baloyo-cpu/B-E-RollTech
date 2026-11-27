if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(
    ".section-heading, .hero-bottom, .project, .about-grid, .service, .comparison, .contact-grid"
  );

  revealTargets.forEach((target) => target.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((target) => observer.observe(target));

  Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
    .then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to(".hero-image img", {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-image",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    })
    .catch((error) => {
      console.error("Scroll animation could not be initialized.", error);
    });
}
