(() => {
  // Brand logo click -> smooth scroll all the way to page top
  document.querySelectorAll('a.brand[href="#top"]').forEach((brandLink) => {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  // Mobile Navigation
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

  // Interactive Pricing Toggle (Monthly Partner vs One-Off Buyout)
  const pricingModes = {
    monthly: {
      primary: {
        badge: "Most Popular — Cashflow Friendly",
        title: "All-In Monthly Partner",
        amount: "£175",
        term: "/ month",
        desc: "Your complete custom website, interactive £/m² Quote Calculator, Smart QR print kit, fast hosting & unlimited WhatsApp photo updates in one simple monthly fee.",
        list: [
          "£0 upfront homepage preview — test on your phone first",
          "Custom Interactive £ or m² Quote Calculator tuned to your rates",
          "Print-ready Van, Scaffold & Neighbour-Card Smart QR Kit",
          "Edge cloud hosting, SSL, domain connection & backups",
          "WhatsApp us new job photos anytime — uploaded within 24h",
        ],
      },
      secondary: {
        badge: "Simpler Brochure Build",
        title: "Trade Launch Website",
        amount: "£950",
        term: "one-off",
        desc: "Need a clean, lightning-fast UK trade website without an interactive calculator? Launch in 5–7 days and own it outright.",
        list: [
          "£0 upfront homepage preview before paying a penny",
          "Bespoke services, completed-jobs gallery, reviews & FAQs",
          "Sticky mobile call bar & instant email lead alerts",
          "Print-ready Van & Business Card QR pack",
          "UK Agencies: 48–72h white-label builds available (£500–£650)",
        ],
      },
    },
    buyout: {
      primary: {
        badge: "100% Outright Ownership",
        title: "Lead Engine + Calculator Buyout",
        amount: "£1,450",
        term: "one-off",
        desc: "Own your entire custom website, £/m² Quote Calculator, and Street-to-WhatsApp Smart QR Kit outright with zero compulsory monthly contract.",
        list: [
          "£0 upfront homepage preview — 50% only after you approve it",
          "Custom Interactive £ or m² Quote Calculator tuned to your rates",
          "Print-ready Van, Scaffold & Neighbour-Card Smart QR Kit",
          "Final 50% on launch day — 100% code & content ownership",
          "Optional £120/mo care & hosting plan if you want hands-off updates",
        ],
      },
      secondary: {
        badge: "Starter One-Off Build",
        title: "Trade Launch Website",
        amount: "£950",
        term: "one-off",
        desc: "Clean, fast mobile-first UK trade website built to convert local Google searches into calls without a calculator.",
        list: [
          "£0 upfront homepage preview before paying a penny",
          "Bespoke services, completed-jobs gallery, reviews & FAQs",
          "Sticky mobile call bar & instant email lead alerts",
          "Print-ready Van & Business Card QR pack",
          "UK Agencies: 48–72h white-label builds available (£500–£650)",
        ],
      },
    },
  };

  const btnMonthly = document.getElementById("btnMonthly");
  const btnBuyout = document.getElementById("btnBuyout");
  const pricingCards = document.getElementById("pricingCards");

  const setPricingMode = (mode) => {
    const cfg = pricingModes[mode];
    if (!cfg) return;

    if (btnMonthly && btnBuyout) {
      btnMonthly.classList.toggle("is-active", mode === "monthly");
      btnBuyout.classList.toggle("is-active", mode === "buyout");
    }

    if (pricingCards) {
      pricingCards.style.opacity = "0.45";
      pricingCards.style.transform = "translateY(6px)";
      setTimeout(() => {
        document.getElementById("planPrimaryBadge").textContent = cfg.primary.badge;
        document.getElementById("planPrimaryTitle").textContent = cfg.primary.title;
        document.getElementById("planPrimaryAmount").textContent = cfg.primary.amount;
        document.getElementById("planPrimaryTerm").textContent = cfg.primary.term;
        document.getElementById("planPrimaryDesc").textContent = cfg.primary.desc;
        document.getElementById("planPrimaryList").innerHTML = cfg.primary.list
          .map((item) => `<li>${item}</li>`)
          .join("");

        document.getElementById("planSecondaryBadge").textContent = cfg.secondary.badge;
        document.getElementById("planSecondaryTitle").textContent = cfg.secondary.title;
        document.getElementById("planSecondaryAmount").textContent = cfg.secondary.amount;
        document.getElementById("planSecondaryTerm").textContent = cfg.secondary.term;
        document.getElementById("planSecondaryDesc").textContent = cfg.secondary.desc;
        document.getElementById("planSecondaryList").innerHTML = cfg.secondary.list
          .map((item) => `<li>${item}</li>`)
          .join("");

        pricingCards.style.transition = "opacity 0.24s ease, transform 0.24s ease";
        pricingCards.style.opacity = "1";
        pricingCards.style.transform = "translateY(0)";
      }, 110);
    }
  };

  if (btnMonthly) btnMonthly.addEventListener("click", () => setPricingMode("monthly"));
  if (btnBuyout) btnBuyout.addEventListener("click", () => setPricingMode("buyout"));

  // Subtle Magnetic Hover on Primary Hero CTA
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // Smooth Scroll-Triggered Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Web3Forms Submission Handler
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
          "✓ Received! Steven has your details and will send over your custom homepage preview within 1–2 business days.";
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
