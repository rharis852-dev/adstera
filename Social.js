(function () {
  const cfgUrl = "https://native.041195.xyz/Social.json?t=" + Date.now();

  function mountSocialBar(cfg) {
    if (!cfg || !cfg.enabled || !cfg.socialBar || !cfg.socialBar.src) return;
    if (document.querySelector('script[data-adsterra-social="1"]')) return;

    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.setAttribute("data-adsterra-social", "1");
    s.src = cfg.socialBar.src;

    (document.body || document.documentElement).appendChild(s);
  }

  fetch(cfgUrl, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountSocialBar(cfg), {
          once: true
        });
      } else {
        mountSocialBar(cfg);
      }
    })
    .catch(() => {});
})();
