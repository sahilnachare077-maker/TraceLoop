
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const demoBtn = document.getElementById("demoBtn");
const demoModal = document.getElementById("demoModal");
const closeModal = document.getElementById("closeModal");

// Mobile navigation
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  menuBtn.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Open sample product modal
demoBtn.addEventListener("click", () => {
  demoModal.classList.add("open");
  demoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

// Close modal
function closeDemo() {
  demoModal.classList.remove("open");
  demoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeDemo);

// Close when clicking outside the modal
demoModal.addEventListener("click", (event) => {
  if (event.target === demoModal) {
    closeDemo();
  }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDemo();
  }
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

console.log("TraceLoop initialized successfully!");
