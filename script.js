(() => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const auditSuccess = document.getElementById("auditSuccess");
  if (auditSuccess && new URLSearchParams(window.location.search).get("sent") === "1") {
    auditSuccess.textContent =
      "✓ Got it! Your audit request has been sent to Steven. Expect your 60-second video within 1 business day.";
    auditSuccess.hidden = false;
  }
})();
