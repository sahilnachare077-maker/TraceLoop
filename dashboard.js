
// ==================================
// TRACELOOP 2.0 - PRODUCT SYSTEM
// ==================================

document.addEventListener("DOMContentLoaded", () => {

  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("sidebarOverlay");

  const modal = document.getElementById("productModal");
  const form = document.getElementById("productForm");

  const addButtons = [
    document.getElementById("addProductBtn"),
    document.getElementById("quickAdd"),
    document.getElementById("emptyAddBtn")
  ];

  const productList = document.getElementById("productList");
  const emptyProducts = document.getElementById("emptyProducts");
  const totalProducts = document.getElementById("totalProducts");
  const purchaseDate = document.getElementById("purchaseDate");

  const STORAGE_KEY = "traceloop_products";

  let products = [];

  // LOAD SAVED PRODUCTS
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    products = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(products)) products = [];
  } catch (error) {
    products = [];
    console.error("Could not load saved products:", error);
  }

  // MOBILE SIDEBAR
  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  menuToggle.addEventListener("click", () => {
    sidebar.classList.contains("open")
      ? closeSidebar()
      : openSidebar();
  });

  overlay.addEventListener("click", closeSidebar);

  document.querySelectorAll(".nav-item").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
      closeSidebar();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeSidebar();
  });

  // TOAST MESSAGE
  let toastTimer;

  function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // OPEN REGISTRATION FORM
  function openProductModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    purchaseDate.max = new Date().toISOString().split("T")[0];

    document.getElementById("productName").focus();
  }

  // CLOSE REGISTRATION FORM
  function closeProductModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  addButtons.forEach(button => {
    if (button) {
      button.addEventListener("click", openProductModal);
    }
  });

  document.getElementById("closeProductModal")
    .addEventListener("click", closeProductModal);

  document.getElementById("cancelProduct")
    .addEventListener("click", closeProductModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeProductModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeProductModal();
    }
  });

  // SAVE TO LOCAL STORAGE
  function saveProducts() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      return true;
    } catch (error) {
      showToast("Unable to save products. Storage may be full.");
      console.error(error);
      return false;
    }
  }

  // CREATE PRODUCT CARD
  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-item";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const brand = document.createElement("p");
    brand.textContent = "Brand: " + product.brand;

    const date = document.createElement("p");
    date.textContent = "Purchase Date: " + product.date;

    const id = document.createElement("p");
    id.textContent = "Product ID: " + product.id;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-product";
    deleteButton.textContent = "Delete Product";

    deleteButton.addEventListener("click", () => {
      const confirmed = confirm(
        "Are you sure you want to delete this product?"
      );

      if (!confirmed) return;

      products = products.filter(item => item.id !== product.id);

      if (saveProducts()) {
        renderProducts();
        showToast("Product deleted successfully!");
      }
    });

    card.append(category, name, brand, date, id, deleteButton);

    return card;
  }

  // UPDATE DASHBOARD
  function renderProducts() {
    productList.replaceChildren();

    emptyProducts.style.display =
      products.length === 0 ? "block" : "none";

    products.forEach(product => {
      productList.appendChild(createProductCard(product));
    });

    totalProducts.textContent =
      String(products.length).padStart(2, "0");
  }

  // REGISTER PRODUCT
  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const brand = document.getElementById("brandName").value.trim();
    const category = document.getElementById("productCategory").value;
    const date = purchaseDate.value;

    if (!name || !brand || !category || !date) {
      showToast("Please fill in all fields.");
      return;
    }

    if (date > new Date().toISOString().split("T")[0]) {
      showToast("Purchase date cannot be in the future.");
      return;
    }

    const product = {
      id: "TL-" + Date.now() + "-" +
        Math.random().toString(36).slice(2, 7),
      name,
      brand,
      category,
      date,
      createdAt: new Date().toISOString()
    };

    products.unshift(product);

    if (!saveProducts()) {
      products.shift();
      return;
    }

    renderProducts();
    form.reset();
    closeProductModal();

    showToast("Product registered successfully! 🎉");

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });
  });

  // QUICK ACTIONS
  document.getElementById("quickQR").addEventListener("click", () => {
    showToast("QR Identity feature is coming soon!");
  });

  document.getElementById("quickWarranty").addEventListener("click", () => {
    document.getElementById("warranty").scrollIntoView({
      behavior: "smooth"
    });
  });

  document.getElementById("quickRepair").addEventListener("click", () => {
    document.getElementById("repairs").scrollIntoView({
      behavior: "smooth"
    });
  });

  // INITIALIZE DASHBOARD
  renderProducts();

  console.log("TraceLoop 2.0 Product System Loaded Successfully!");

});
