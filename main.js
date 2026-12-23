(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $(".toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => node.classList.remove("show"), 2600);
  };

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    $$("a", nav).forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // Favourites are stored only in this browser, not sent to a server.
  const STORAGE_KEY = "lily-bloom-favourites-v1";
  const readFavourites = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").map(String); }
    catch { return []; }
  };
  let favourites = readFavourites();
  const saveFavourites = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites)); }
    catch { toast("Your browser could not save favourites on this device."); }
  };
  const paintFavourites = () => {
    $$("[data-favorite]").forEach(button => {
      const active = favourites.includes(String(button.dataset.favorite));
      button.classList.toggle("is-favorite", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", active ? "Remove from favourites" : "Add to favourites");
      const heart = $("span", button);
      if (heart) heart.textContent = active ? "♥" : "♡";
    });
  };
  paintFavourites();

  $$("[data-favorite]").forEach(button => button.addEventListener("click", () => {
    const id = String(button.dataset.favorite);
    favourites = favourites.includes(id) ? favourites.filter(x => x !== id) : [...favourites, id];
    saveFavourites();
    paintFavourites();
    if ($(".filter-chip.selected[data-filter='favorites']")) applyFilters();
    toast(favourites.includes(id) ? "Added to your favourites." : "Removed from your favourites.");
  }));

  const search = $("#bouquet-search");
  const chips = $$(".filter-chip");
  const grid = $("#bouquet-grid");
  const empty = $("#empty-state");
  const resultCount = $("#result-count");
  let activeFilter = chips.find(c => c.classList.contains("selected"))?.dataset.filter || "all";

  function applyFilters() {
    if (!grid) return;
    const term = (search?.value || "").trim().toLowerCase();
    const cards = $$(".bouquet-card", grid);
    let visible = 0;
    cards.forEach(card => {
      const matchesText = !term || `${card.dataset.name} ${card.textContent} ${card.dataset.color}`.toLowerCase().includes(term);
      const matchesCategory = activeFilter === "all" || (activeFilter === "favorites" ? favourites.includes(card.querySelector("[data-favorite]")?.dataset.favorite) : card.dataset.category === activeFilter);
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
    if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? "bouquet" : "bouquets"}`;
    chips.forEach(chip => {
      const selected = chip.dataset.filter === activeFilter;
      chip.classList.toggle("selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
  }

  if (grid) {
    chips.forEach(chip => chip.addEventListener("click", () => { activeFilter = chip.dataset.filter; applyFilters(); }));
    if (search) {
      search.addEventListener("input", applyFilters);
      search.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyFilters(); } });
    }
    const reset = () => {
      activeFilter = "all";
      if (search) search.value = "";
      applyFilters();
    };
    $("#clear-filters")?.addEventListener("click", reset);
    $("#empty-reset")?.addEventListener("click", reset);
    applyFilters();
  }

  // WhatsApp is optional; no personal number is embedded in the source.
  $$("[data-product]").forEach(button => button.addEventListener("click", () => {
    const number = document.body.dataset.whatsapp || "";
    const product = button.dataset.product || "a bouquet";
    const price = button.dataset.price || "";
    const message = `Hello Lily Bloom! I'm interested in ${product}${price ? ` (listed at ${Number(price).toLocaleString("en-US")} IQD)` : ""}. Could you please share more details?`;
    if (!number) {
      toast("WhatsApp is not connected yet. You can add a dedicated number when you’re ready.");
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }));

  $(".whatsapp-demo")?.addEventListener("click", () => toast("Demo mode: no WhatsApp number has been added yet."));
})();
