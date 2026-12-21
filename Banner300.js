(function () {
  const cfgUrl = "https://native.041195.xyz/Banner300.json?t=" + Date.now();

  function mountBanner300(cfg) {
    if (!cfg || !cfg.enabled || !cfg.banner || !cfg.banner.src) return;

    const containerId = cfg.containerId || "ad-300";
    const wrapper = document.getElementById(containerId);
    if (!wrapper) return;

    if (wrapper.querySelector('script[data-adsterra-300="1"]')) return;

    window.atOptions = {
      key: cfg.banner.key || "9508db094a443f5edf5a683acced7938",
      format: cfg.banner.format || "iframe",
      height: Number(cfg.banner.height) || 250,
      width: Number(cfg.banner.width) || 300,
      params: cfg.banner.params || {}
    };

    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.setAttribute("data-adsterra-300", "1");
    s.src = cfg.banner.src;

    wrapper.innerHTML = "";
    wrapper.appendChild(s);
  }

  fetch(cfgUrl, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountBanner300(cfg), {
          once: true
        });
      } else {
        mountBanner300(cfg);
      }
    })
    .catch(() => {});
})();
