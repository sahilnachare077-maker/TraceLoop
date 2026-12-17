
// ==================================
// TRACELOOP 2.0 - DASHBOARD
// ==================================

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("sidebarOverlay");

  const addProductBtn = document.getElementById("addProductBtn");
  const quickAdd = document.getElementById("quickAdd");
  const emptyAddBtn = document.getElementById("emptyAddBtn");

  // MOBILE SIDEBAR
  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (sidebar.classList.contains("open")) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidebar);
  }

  // CLOSE SIDEBAR AFTER NAVIGATION
  document.querySelectorAll(".nav-item").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
      closeSidebar();
    });
  });

  // ADD PRODUCT ACTION
  function addProduct() {
    alert("Product Registration is coming in the next update!");
  }

  if (addProductBtn) {
    addProductBtn.addEventListener("click", addProduct);
  }

  if (quickAdd) {
    quickAdd.addEventListener("click", addProduct);
  }

  if (emptyAddBtn) {
    emptyAddBtn.addEventListener("click", addProduct);
  }

  // QUICK ACTIONS
  const quickQR = document.getElementById("quickQR");
  const quickWarranty = document.getElementById("quickWarranty");
  const quickRepair = document.getElementById("quickRepair");

  if (quickQR) {
    quickQR.addEventListener("click", () => {
      alert("QR Identity feature is coming soon!");
    });
  }

  if (quickWarranty) {
    quickWarranty.addEventListener("click", () => {
      document.getElementById("warranty").scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  if (quickRepair) {
    quickRepair.addEventListener("click", () => {
      document.getElementById("repairs").scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  // RESPONSIVE SIDEBAR
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
      closeSidebar();
    }
  });

  // DASHBOARD INITIALIZATION
  console.log("TraceLoop 2.0 Dashboard Loaded Successfully!");

});
