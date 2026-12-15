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

  const auditForm = document.getElementById("auditForm");
  const auditSuccess = document.getElementById("auditSuccess");
  if (auditForm && auditSuccess) {
    auditForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = auditForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending request...";
      }

      try {
        const formData = new FormData(auditForm);
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Submission failed");
        }

        auditSuccess.textContent =
          "✓ Got it! Your audit request has been sent to Steven. Expect your 60-second video within 1 business day.";
        auditSuccess.hidden = false;
        auditForm.reset();
      } catch (_err) {
        auditSuccess.textContent =
          "Something went wrong — please email tradecraftdigital.uk@gmail.com or message Steven on WhatsApp.";
        auditSuccess.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }
})();
