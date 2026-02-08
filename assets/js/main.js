const nav = document.querySelector(".top-nav");
const toggle = document.querySelector(".nav-toggle");
const yearNode = document.querySelector("[data-year]");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) {
      nav.classList.remove("open");
    }
  });
}

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealables = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealables.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealables.forEach((node) => observer.observe(node));
} else {
  revealables.forEach((node) => node.classList.add("in"));
}
