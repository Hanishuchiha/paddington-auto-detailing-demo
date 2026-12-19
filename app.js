/* ==========================================================================
   Paddington Auto Detailing — Interactive Controls (Concept Preview)
   ========================================================================== */

(function () {
  "use strict";

  // Mobile menu toggle
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".mobile-menu-btn");
  if (header && menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Vehicle size guide pricing switcher (illustrative placeholder pricing)
  const sizeButtons = document.querySelectorAll(".size-btn[data-size]");
  const priceEls = document.querySelectorAll("[data-price-sedan]");
  const vehicleSelect = document.getElementById("quote-vehicle");
  let activeSize = "sedan";

  const sizeLabelMap = {
    sedan: "Hatch / Sedan",
    suv: "SUV / 4WD",
    wagon: "Large SUV / Van"
  };

  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-size");
      if (!size) return;
      activeSize = size;

      sizeButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      priceEls.forEach((el) => {
        const nextPrice = el.getAttribute(`data-price-${size}`);
        if (nextPrice) el.textContent = nextPrice;
      });

      if (vehicleSelect && sizeLabelMap[size]) {
        vehicleSelect.value = sizeLabelMap[size];
      }
    });
  });

  // Package quick-select buttons
  const packageSelect = document.getElementById("quote-package");
  document.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = btn.getAttribute("data-select-package");
      if (packageSelect && pkg) packageSelect.value = pkg;
      if (vehicleSelect && sizeLabelMap[activeSize]) {
        vehicleSelect.value = sizeLabelMap[activeSize];
      }
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Preview booking form validation
  const form = document.getElementById("quote-form");
  const successBox = document.getElementById("quote-success");
  if (form && successBox) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById("quote-name").value.trim();
      const pkg = packageSelect ? packageSelect.value : "Detailing Package";
      const refCode = "PAD-" + Math.floor(1000 + Math.random() * 9000);

      successBox.innerHTML =
        `<strong>Preview booking captured (${refCode}).</strong> Thanks, ${escapeHtml(name)} — ` +
        `on the live website, this request for <strong>${escapeHtml(pkg)}</strong> ` +
        `will go directly to Paddington Auto Detailing's inbox or SMS.`;
      successBox.classList.add("visible");
      form.reset();
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
