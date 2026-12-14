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

      const formData = new FormData(auditForm);
      const payload = {
        name: formData.get("name"),
        business: formData.get("business"),
        contact: formData.get("contact"),
        website: formData.get("website") || "Not provided",
        _subject: `New Free Website Audit Request — ${formData.get("business")}`,
        _template: "table",
      };

      try {
        const res = await fetch("https://formsubmit.co/ajax/steven@seccon.co.za", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Form submission failed");

        auditSuccess.textContent =
          "✓ Got it! Your audit request has been sent to Steven. Expect your 60-second video within 1 business day.";
        auditSuccess.hidden = false;
        auditForm.reset();
      } catch (_err) {
        auditSuccess.textContent =
          "Could not send automatically — please email steven@seccon.co.za directly and I'll reply right away.";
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
