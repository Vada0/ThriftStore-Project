document.currentScript.insertAdjacentHTML(
  "beforebegin",
  `
    <header>
      <div class="header-left">
        <a class="mobile-logo" href="index.html">styles<span>.</span></a>
        <nav class="account-links" aria-label="Account">
          <a href="login.html">Log in</a>
          <a href="signup.html">Sign up</a>
        </nav>
        <p>Pre-loved, re-loved</p>
      </div>
      <label>Search <input id="search" type="search" placeholder="Find a piece"></label>
      <a id="cart" href="bag.html" aria-label="Shopping bag, 0 items">
        <svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 8h14l1 12H4L5 8Z"></path>
          <path d="M9 9V6a3 3 0 0 1 6 0v3"></path>
        </svg>
        <span class="cart-count" id="cart-count" aria-hidden="true">0</span>
      </a>
    </header>
  `,
);
