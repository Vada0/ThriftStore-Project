const search = document.querySelector("#search");
const shopSearch = document.querySelector("#shop-search");
const sortSelect = document.querySelector("#sort-products");
const cards = [...document.querySelectorAll(".shop-products .card")];
const filterButtons = [...document.querySelectorAll(".filters button")];
const themeStylesheet = document.querySelector("#theme-stylesheet");
const footer = document.querySelector(".site-footer");
const message = document.querySelector("#message");
const cart = document.querySelector("#cart");
const cartCount = document.querySelector("#cart-count");
let selectedFilter = "all";
const bagItems = JSON.parse(localStorage.getItem("styles-bag") || "[]");
let messageTimer;

if (themeStylesheet && footer) {
  const themeToggle = document.createElement("button");
  themeToggle.type = "button";
  themeToggle.className = "theme-toggle";

  const svgNamespace = "http://www.w3.org/2000/svg";
  const moonIcon = document.createElementNS(svgNamespace, "svg");
  moonIcon.setAttribute("viewBox", "0 0 24 24");
  moonIcon.setAttribute("aria-hidden", "true");
  moonIcon.classList.add("theme-icon", "theme-icon-moon");
  const moonPath = document.createElementNS(svgNamespace, "path");
  moonPath.setAttribute(
    "d",
    "M20.9 13.1A8.6 8.6 0 0 1 10.9 3a8.8 8.8 0 1 0 10 10.1Z",
  );
  moonIcon.append(moonPath);

  const sunIcon = document.createElementNS(svgNamespace, "svg");
  sunIcon.setAttribute("viewBox", "0 0 24 24");
  sunIcon.setAttribute("aria-hidden", "true");
  sunIcon.classList.add("theme-icon", "theme-icon-sun");
  const sunPath = document.createElementNS(svgNamespace, "path");
  sunPath.setAttribute(
    "d",
    "M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  );
  sunIcon.append(sunPath);
  themeToggle.append(moonIcon, sunIcon);

  function setTheme(theme) {
    const isDark = theme === "dark";
    const stylesheet = isDark ? "css/blacktheme.css" : "css/styles.css";
    if (themeStylesheet.getAttribute("href") !== stylesheet) {
      themeStylesheet.href = stylesheet;
    }
    themeToggle.dataset.theme = isDark ? "dark" : "light";
    themeToggle.setAttribute(
      "aria-label",
      `Switch to ${isDark ? "light" : "dark"} theme`,
    );
    themeToggle.setAttribute("aria-pressed", String(isDark));
    document.querySelector('meta[name="theme-color"]').content = isDark
      ? "#191b1a"
      : "#f8f1e5";
  }

  setTheme(localStorage.getItem("styles-theme"));
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      localStorage.getItem("styles-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("styles-theme", nextTheme);
    setTheme(nextTheme);
  });
  footer.append(themeToggle);
}

function updateCart() {
  if (!cartCount) return;
  const itemCount = bagItems.reduce((count, item) => count + item.quantity, 0);
  cartCount.textContent = itemCount;
  if (cart) {
    cart.setAttribute(
      "aria-label",
      `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`,
    );
  }
}

function saveBag() {
  localStorage.setItem("styles-bag", JSON.stringify(bagItems));
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function renderBag() {
  const bagContent = document.querySelector("#bag-content");
  if (!bagContent) return;

  const bagList = document.querySelector("#bag-items");
  const emptyMessage = document.querySelector("#bag-empty");
  const subtotal = document.querySelector("#bag-subtotal");
  bagList.replaceChildren();

  if (bagItems.length === 0) {
    emptyMessage.hidden = false;
    bagContent.hidden = true;
    return;
  }

  emptyMessage.hidden = true;
  bagContent.hidden = false;

  bagItems.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "bag-item";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;

    const details = document.createElement("div");
    details.className = "bag-item-details";

    const name = document.createElement("h2");
    name.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    const quantity = document.createElement("p");
    quantity.textContent = `Quantity: ${item.quantity}`;
    details.append(name, description, quantity);

    const actions = document.createElement("div");
    actions.className = "bag-item-actions";

    const price = document.createElement("strong");
    price.className = "bag-item-price";
    price.textContent = formatPrice(item.price * item.quantity);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "bag-remove";
    removeButton.dataset.removeIndex = index;
    removeButton.textContent = "Remove";
    actions.append(price, removeButton);

    row.append(image, details, actions);
    bagList.append(row);
  });

  const total = bagItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  subtotal.textContent = formatPrice(total);
}

const featuredProducts = document.querySelector("#featured-products");
if (featuredProducts) {
  const previousButton = document.querySelector("#featured-previous");
  const nextButton = document.querySelector("#featured-next");
  const firstProduct = featuredProducts.querySelector(".card");

  function updateFeaturedControls() {
    const maxScroll = featuredProducts.scrollWidth - featuredProducts.clientWidth;
    previousButton.disabled = featuredProducts.scrollLeft <= 1;
    nextButton.disabled = featuredProducts.scrollLeft >= maxScroll - 1;
  }

  function scrollFeaturedProducts(direction) {
    const styles = getComputedStyle(featuredProducts);
    const gap = Number.parseFloat(styles.columnGap) || 0;
    featuredProducts.scrollBy({
      left: direction * (firstProduct.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  previousButton.addEventListener("click", () => scrollFeaturedProducts(-1));
  nextButton.addEventListener("click", () => scrollFeaturedProducts(1));
  featuredProducts.addEventListener("scroll", updateFeaturedControls, {
    passive: true,
  });
  window.addEventListener("resize", updateFeaturedControls);
  updateFeaturedControls();
}

function announce(text) {
  if (!message) return;
  message.textContent = text;
  message.classList.add("show");
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => message.classList.remove("show"), 2400);
}

function filterProducts() {
  if (cards.length === 0) return;
  const query = (shopSearch || search).value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesSearch = card.dataset.search.toLowerCase().includes(query);
    const matchesFilter =
      selectedFilter === "all" || card.dataset.category === selectedFilter;
    card.hidden = !(matchesSearch && matchesFilter);
    if (!card.hidden) visibleCount++;
  });

  document.querySelector("#total").textContent =
    `${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"}`;
  document.querySelector("#empty").hidden = visibleCount > 0;
}

function sortProducts() {
  if (!sortSelect) return;

  const compare = {
    newest: (a, b) => Date.parse(b.dataset.added) - Date.parse(a.dataset.added),
    "price-low": (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
    "price-high": (a, b) => Number(b.dataset.price) - Number(a.dataset.price),
    bestseller: (a, b) =>
      Number(a.dataset.bestseller) - Number(b.dataset.bestseller),
    alphabetical: (a, b) =>
      a
        .querySelector("h3")
        .textContent.localeCompare(b.querySelector("h3").textContent),
  };

  cards.sort(compare[sortSelect.value]);
  document.querySelector(".shop-products").append(...cards);
}

if (search) {
  search.addEventListener("input", () => {
    if (!cards.length && search.value.trim()) {
      localStorage.setItem("styles-search", search.value);
      window.location.href = "shop.html";
      return;
    }
    if (shopSearch) shopSearch.value = search.value;
    filterProducts();
  });
}

if (shopSearch) {
  shopSearch.addEventListener("input", () => {
    if (search) search.value = shopSearch.value;
    filterProducts();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", sortProducts);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) =>
      item.classList.toggle("selected", item === button),
    );
    filterProducts();
  });
});

document.querySelectorAll(".add").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const existingItem = bagItems.find(
      (item) => item.name === button.dataset.item,
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      bagItems.push({
        name: button.dataset.item,
        price: Number(card.dataset.price),
        description:
          card.dataset.description || card.querySelector("p").textContent,
        image: card.querySelector("img").src,
        quantity: 1,
      });
    }

    saveBag();
    updateCart();
    announce(`${button.dataset.item} added to your bag.`);
  });
});

const bagList = document.querySelector("#bag-items");
if (bagList) {
  bagList.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-index]");
    if (!removeButton) return;
    const index = Number(removeButton.dataset.removeIndex);
    if (!Number.isInteger(index) || index < 0 || index >= bagItems.length) {
      return;
    }
    bagItems.splice(index, 1);
    saveBag();
    updateCart();
    renderBag();
  });
}

const clearBagButton = document.querySelector("#clear-bag");
if (clearBagButton) {
  clearBagButton.addEventListener("click", () => {
    bagItems.length = 0;
    saveBag();
    updateCart();
    renderBag();
  });
}

const checkoutForm = document.querySelector("#checkout-form");
if (checkoutForm) {
  const checkoutContent = document.querySelector("#checkout-content");
  const checkoutEmpty = document.querySelector("#checkout-empty");
  const checkoutItems = document.querySelector("#checkout-items");
  const checkoutSuccess = document.querySelector("#checkout-success");

  if (bagItems.length === 0) {
    checkoutEmpty.hidden = false;
    checkoutContent.hidden = true;
  } else {
    checkoutEmpty.hidden = true;
    checkoutContent.hidden = false;
    let subtotal = 0;
    bagItems.forEach((item) => {
      const lineTotal = item.price * item.quantity;
      subtotal += lineTotal;

      const row = document.createElement("li");
      row.className = "checkout-item";

      const itemName = document.createElement("span");
      itemName.textContent = item.name;

      const quantity = document.createElement("span");
      quantity.textContent = `x${item.quantity}`;

      const price = document.createElement("strong");
      price.textContent = formatPrice(lineTotal);

      row.append(itemName, quantity, price);
      checkoutItems.append(row);
    });

    document.querySelector("#checkout-subtotal").textContent =
      formatPrice(subtotal);
    document.querySelector("#checkout-total").textContent =
      formatPrice(subtotal);
  }

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!checkoutForm.reportValidity()) return;

    bagItems.length = 0;
    saveBag();
    updateCart();
    checkoutContent.hidden = true;
    checkoutSuccess.hidden = false;
    checkoutSuccess.focus();
  });
}

const sellForm = document.querySelector("#sell-form");
if (sellForm) {
  sellForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!sellForm.reportValidity()) return;
    document.querySelector("#form-success").hidden = false;
    sellForm.reset();
  });
}

const authForm = document.querySelector("#auth-form");
if (authForm) {
  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!authForm.reportValidity()) return;
    authForm.querySelector(".auth-result").hidden = false;
  });
}

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const password = document.getElementById(
      button.getAttribute("aria-controls"),
    );
    const isVisible = password.type === "text";
    password.type = isVisible ? "password" : "text";
    button.textContent = isVisible ? "Show" : "Hide";
    button.setAttribute("aria-pressed", String(!isVisible));
  });
});

if (cards.length && localStorage.getItem("styles-search")) {
  search.value = localStorage.getItem("styles-search");
  if (shopSearch) shopSearch.value = search.value;
  localStorage.removeItem("styles-search");
}

sortProducts();
updateCart();
filterProducts();
renderBag();
