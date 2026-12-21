(function () {
  const cfgUrl = "https://native.041195.xyz/Native.json?t=" + Date.now();

  function mountNative(cfg) {
    if (!cfg || !cfg.enabled || !cfg.native || !cfg.native.src) return;

    const containerId =
      cfg.native.containerId || "container-a244a6f4df13283e74b46daac2e5bc60";
    const wrapper = document.getElementById("ad-native");

    let container = document.getElementById(containerId);
    if (!container) {
      if (!wrapper) return;
      container = document.createElement("div");
      container.id = containerId;
      wrapper.appendChild(container);
    }

    const parent = container.parentNode;
    if (!parent) return;

    if (parent.querySelector('script[data-adsterra-native="1"]')) return;

    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("fetchpriority", "high");
    s.setAttribute("data-cfasync", "false");
    s.setAttribute("data-adsterra-native", "1");
    s.src = cfg.native.src;

    parent.insertBefore(s, container);
  }

  fetch(cfgUrl, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountNative(cfg), {
          once: true
        });
      } else {
        mountNative(cfg);
      }
    })
    .catch(() => {});
})();
