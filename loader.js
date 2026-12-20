(function () {
  const cfgUrl = "https://native.041195.xyz/Native.json?t=" + Date.now();

  fetch(cfgUrl, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (!cfg || !cfg.enabled || !cfg.native || !cfg.native.src) return;

      const targetId = cfg.native.containerId || "container-a244a6f4df13283e74b46daac2e5bc60";
      let container = document.getElementById(targetId);

      if (!container) {
        const wrapper = document.getElementById("ad-native");
        if (!wrapper) return;
        container = document.createElement("div");
        container.id = targetId;
        wrapper.appendChild(container);
      }

      const s = document.createElement("script");
      s.async = true;
      s.setAttribute("data-cfasync", "false");
      s.src = cfg.native.src;
      container.parentNode.insertBefore(s, container);
    })
    .catch(() => {});
})();
