document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  // Mobile nav
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;
    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          const btn = other.querySelector(".faq-question");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("open", !isOpen);
      button.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  });

  // Purchase toggle on product page
  const toggleButtons = document.querySelectorAll(".toggle-option");
  const purchasePanels = document.querySelectorAll(".purchase-panel");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      if (!target) return;

      toggleButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });

      purchasePanels.forEach((panel) => {
        const type = panel.getAttribute("data-type");
        panel.classList.toggle("active", type === target);
      });
    });
  });

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href === "#0") return;
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 72;
        const rect = targetEl.getBoundingClientRect();
        const offsetTop = rect.top + window.scrollY - headerOffset;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }
    });
  });

  // Quantity controls (product page)
  document.querySelectorAll(".quantity-control").forEach((control) => {
    const valueEl = control.querySelector(".qty-value");
    if (!valueEl) return;

    const type = control.getAttribute("data-type");
    const totalEl = type
      ? document.querySelector(`.total-amount[data-type="${type}"]`)
      : null;

    const unitPrices = {
      bottle: 1.89,
      tray: 10.99,
    };

    let value = Number(control.getAttribute("data-quantity")) || 1;

    const render = () => {
      valueEl.textContent = String(value);
      control.setAttribute("data-quantity", String(value));

      if (type && totalEl && unitPrices[type] != null) {
        const total = unitPrices[type] * value;
        const formatted = `€${total.toFixed(2).replace(".", ",")}`;
        totalEl.textContent = formatted;
      }
    };

    render();

    control.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const change = Number(btn.getAttribute("data-change")) || 0;
        let next = value + change;
        if (next < 1) next = 1;
        if (next > 99) next = 99;
        value = next;
        render();
      });
    });
  });

  // T‑rex laten lopen als je onderaan de productpagina bent
  const trexEl = document.getElementById("trex");
  if (trexEl) {
    let trexHasRun = false;
    const threshold = 10; // kleine marge zodat hij iets vóór het absolute einde start

    const handleScrollForTrex = () => {
      if (trexHasRun) return;
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.body.offsetHeight;

      if (scrollPosition >= pageHeight - threshold) {
        trexHasRun = true;
        trexEl.classList.add("walk");

        trexEl.addEventListener(
          "animationend",
          () => {
            trexEl.classList.remove("walk");
          },
          { once: true }
        );
      }
    };

    window.addEventListener("scroll", handleScrollForTrex);
  }
});

