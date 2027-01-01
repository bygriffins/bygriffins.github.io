(() => {
  "use strict";

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const motionToggle = document.querySelector(".motion-toggle");
  const year = document.querySelector("#year");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storageKey = "griffins-motion-preference";

  if (year) year.textContent = String(new Date().getFullYear());

  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    if (returnFocus) toggle.focus();
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu({ returnFocus: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  let manualMotion = "system";
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "on" || saved === "off") manualMotion = saved;
  } catch {
    // Motion preferences still work for this session when storage is unavailable.
  }

  const applyMotionPreference = () => {
    const systemReduced = motionQuery.matches;
    const manuallyReduced = manualMotion === "off";
    const reduced = systemReduced || manuallyReduced;

    document.body.classList.toggle("motion-reduced", reduced);

    if (motionToggle) {
      motionToggle.setAttribute("aria-pressed", String(manuallyReduced));
      motionToggle.textContent = systemReduced
        ? "MOTION: DEVICE SETTING"
        : reduced
          ? "MOTION: OFF"
          : "MOTION: ON";
      motionToggle.setAttribute(
        "aria-label",
        systemReduced
          ? "Reduced motion is enabled by your device settings"
          : reduced
            ? "Turn subtle motion on"
            : "Turn subtle motion off"
      );
    }
  };

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      if (motionQuery.matches) return;
      manualMotion = manualMotion === "off" ? "on" : "off";
      try {
        window.localStorage.setItem(storageKey, manualMotion);
      } catch {
        // The selected preference remains active until this page is closed.
      }
      applyMotionPreference();
    });
  }

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", applyMotionPreference);
  } else if (typeof motionQuery.addListener === "function") {
    motionQuery.addListener(applyMotionPreference);
  }

  applyMotionPreference();
})();