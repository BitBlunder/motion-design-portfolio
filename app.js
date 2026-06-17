(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.dataset.theme = "dark";

  const copyButton = document.querySelector("[data-copy-email]");
  copyButton?.addEventListener("click", async function () {
    const email = copyButton.dataset.copyEmail || "";
    try {
      await navigator.clipboard.writeText(email);
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = email;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }

    const original = copyButton.textContent;
    copyButton.textContent = "Email Copied";
    copyButton.classList.add("is-copied");

    if (!reduceMotion && window.anime) {
      anime({
        targets: copyButton,
        scale: [1, 1.04, 1],
        boxShadow: [
          "0 0 0 0 rgba(72, 82, 101, 0.0)",
          "0 0 0 10px rgba(72, 82, 101, 0.22)",
          "0 0 0 0 rgba(72, 82, 101, 0.0)"
        ],
        duration: 620,
        easing: "easeOutCubic"
      });
    }

    window.setTimeout(function () {
      copyButton.textContent = original;
      copyButton.classList.remove("is-copied");
    }, 1800);
  });

  function setupAnimations() {
    if (reduceMotion || !window.anime) return;

    anime.set([".nav", ".main-frame"], { opacity: 0, translateY: -18 });
    anime.set(".nav-links a", { opacity: 0, translateY: -8 });
    anime.set([".identity h1", ".hero-copy"], { opacity: 0, translateY: 18 });
    anime.set([".projects-panel", ".project-card", ".services-panel"], { opacity: 0, translateY: 18 });

    document.querySelectorAll(".draw-surface").forEach(function (element, index) {
      window.setTimeout(function () {
        element.classList.add("draw-animated");
      }, 120 + index * 42);
    });

    anime.timeline({ easing: "easeOutCubic" })
      .add({ targets: ".nav", opacity: 1, translateY: 0, duration: 620 })
      .add({ targets: ".nav-links a", opacity: 1, translateY: 0, delay: anime.stagger(48), duration: 460 }, "-=360")
      .add({ targets: ".main-frame", opacity: 1, translateY: 0, duration: 620 }, "-=220")
      .add({ targets: [".identity h1", ".hero-copy"], opacity: 1, translateY: 0, delay: anime.stagger(58), duration: 620 }, "-=300")
      .add({ targets: [".projects-panel", ".project-card"], opacity: 1, translateY: 0, delay: anime.stagger(70), duration: 620 }, "-=280")
      .add({ targets: ".services-panel", opacity: 1, translateY: 0, duration: 560 }, "-=180");

    document.querySelectorAll(".project-card").forEach(function (card) {
      const video = card.querySelector("video");
      card.addEventListener("mouseenter", function () {
        anime.remove(card);
        anime({ targets: card, translateY: -10, scale: 1.035, duration: 360, easing: "easeOutCubic" });
        if (video) anime({ targets: video, scale: 1.065, duration: 520, easing: "easeOutCubic" });
      });
      card.addEventListener("mouseleave", function () {
        anime.remove(card);
        anime({ targets: card, translateY: 0, scale: 1, duration: 420, easing: "easeOutCubic" });
        if (video) anime({ targets: video, scale: 1, duration: 520, easing: "easeOutCubic" });
      });
    });

    document.querySelectorAll(".service-card").forEach(function (card) {
      const number = card.querySelector("span");
      card.addEventListener("mouseenter", function () {
        anime({ targets: number, translateY: -5, duration: 220, easing: "easeOutCubic" });
      });
      card.addEventListener("mouseleave", function () {
        anime({ targets: number, translateY: 0, duration: 260, easing: "easeOutCubic" });
      });
    });

    document.querySelectorAll(".magnetic").forEach(function (element) {
      element.addEventListener("mousemove", function (event) {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
        anime({ targets: element, translateX: x, translateY: y - 1, duration: 260, easing: "easeOutCubic" });
      });
      element.addEventListener("mouseleave", function () {
        anime({ targets: element, translateX: 0, translateY: 0, duration: 420, easing: "easeOutCubic" });
      });
    });
  }

  function setupScrollReveals() {
    if (reduceMotion || !window.anime || !("IntersectionObserver" in window)) return;

    const revealTargets = Array.from(document.querySelectorAll(".reveal-block"));
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || entry.target.dataset.revealed) return;
        entry.target.dataset.revealed = "true";
        anime({
          targets: entry.target,
          opacity: [0, 1],
          clipPath: ["inset(16% 0 0 0)", "inset(0% 0 0 0)"],
          duration: 680,
          easing: "easeOutCubic"
        });

        if (entry.target.classList.contains("services-panel")) {
          anime({
            targets: ".service-card",
            opacity: [0, 1],
            clipPath: ["inset(20% 0 0 0)", "inset(0% 0 0 0)"],
            delay: anime.stagger(60),
            duration: 560,
            easing: "easeOutCubic"
          });
        }
      });
    }, { threshold: 0.18 });

    revealTargets.forEach(function (target) {
      if (!target.closest(".main-frame")) {
        anime.set(target, { opacity: 0, clipPath: "inset(16% 0 0 0)" });
      }
      observer.observe(target);
    });
  }

  window.addEventListener("load", function () {
    setupAnimations();
    setupScrollReveals();
  });
})();
