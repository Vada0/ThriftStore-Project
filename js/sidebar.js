document.currentScript.insertAdjacentHTML(
  "beforebegin",
  `
    <aside>
      <a class="logo" href="index.html">styles<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <a href="shop.html">Shop</a>
        <a href="collections.html">Bundles</a>
        <a href="sell.html">Sell with Us</a>
        <a href="about.html">Our story</a>
      </nav>
    </aside>
  `,
);

let currentPage = location.pathname.split("/").pop();

document.querySelectorAll("aside nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});
