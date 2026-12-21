(function () {
  const cfgUrl = "https://native.041195.xyz/Popunder.json?t=" + Date.now();
  const storageKey = "adsterra_popunder_last_ts";

  function mountPopunder(cfg) {
    if (!cfg || !cfg.enabled || !cfg.popunder || !cfg.popunder.src) return;
    if (document.querySelector('script[data-adsterra-popunder="1"]')) return;

    const cooldownMs = (Number(cfg.cooldownMinutes) || 0) * 60 * 1000;
    if (cooldownMs > 0) {
      try {
        const lastTs = Number(localStorage.getItem(storageKey) || 0);
        if (lastTs && Date.now() - lastTs < cooldownMs) return;
        localStorage.setItem(storageKey, String(Date.now()));
      } catch (_) {}
    }

    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.setAttribute("data-adsterra-popunder", "1");
    s.src = cfg.popunder.src;

    (document.body || document.documentElement).appendChild(s);
  }

  fetch(cfgUrl, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountPopunder(cfg), {
          once: true
        });
      } else {
        mountPopunder(cfg);
      }
    })
    .catch(() => {});
})();
