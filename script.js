const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

// Gentle pointer movement gives the hero artwork a subtle 3D feel.
const visual = document.querySelector(".hero-visual");
if (visual && window.matchMedia("(pointer:fine)").matches) {
  visual.addEventListener("mousemove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });
  visual.addEventListener("mouseleave", () => {
    visual.style.transform = "";
  });
}