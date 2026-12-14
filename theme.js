// Day or Night, the same setting the rest of immensity.com keeps. Loaded in <head> so the page never flashes.
try { if (localStorage.getItem("immensity-theme") === "night") document.documentElement.setAttribute("data-theme", "night"); } catch { /* no storage */ }
