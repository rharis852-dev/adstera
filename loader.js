(function () {
  fetch("https://native.041195.xyz/config.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (!cfg || !cfg.enabled || !cfg.native || !cfg.native.src) return;
      const el = document.getElementById(cfg.native.containerId);
      if (!el) return;

      const s = document.createElement("script");
      s.src = cfg.native.src;
      s.async = true;
      el.appendChild(s);
    })
    .catch(() => {});
})();