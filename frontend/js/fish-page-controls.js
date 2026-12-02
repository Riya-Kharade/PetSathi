document.addEventListener("DOMContentLoaded", () => {
  const controls = document.querySelector(".fish-page-controls");
  if (!controls) return;

  const searchInput = controls.querySelector(".fish-control-search");
  const clearButton = controls.querySelector(".fish-control-clear");
  const resetButton = controls.querySelector(".fish-control-reset");
  const filterButtons = Array.from(controls.querySelectorAll(".fish-filter-button"));
  const status = controls.querySelector(".fish-filter-status");
  const sections = Array.from(document.querySelectorAll("[data-fish-filter-section]"));

  if (!searchInput || !clearButton || !resetButton || !status || sections.length === 0) return;

  let activeFilter = "all";

  function applyFilters() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleItems = 0;
    let visibleSections = 0;

    sections.forEach((section) => {
      const filterValue = section.getAttribute("data-fish-filter-section");
      const categoryMatches = activeFilter === "all" || filterValue === activeFilter;
      const items = Array.from(section.querySelectorAll("article, .fish-content-panel"));
      const sectionContext = section.querySelector(".section-heading-wrap, .fish-section-heading")?.textContent || "";
      let sectionHasMatch = false;

      items.forEach((item) => {
        const searchableText = `${sectionContext} ${item.textContent || ""} ${item.getAttribute("data-tags") || ""}`.toLocaleLowerCase();
        const matches = categoryMatches && (!query || searchableText.includes(query));
        item.style.display = matches ? "" : "none";
        if (matches) {
          sectionHasMatch = true;
          visibleItems += 1;
        }
      });

      if (items.length === 0) {
        sectionHasMatch = !query || (section.textContent || "").toLocaleLowerCase().includes(query);
      }

      const sectionVisible = categoryMatches && sectionHasMatch;
      section.style.display = sectionVisible ? "" : "none";
      if (sectionVisible) visibleSections += 1;
    });

    clearButton.style.display = query ? "inline-flex" : "none";

    if (visibleItems === 0 && visibleSections === 0) {
      status.textContent = "No matching fish content found. Try another search or reset the filters.";
    } else if (query || activeFilter !== "all") {
      status.textContent = `Showing ${visibleItems} matching item${visibleItems === 1 ? "" : "s"} across ${visibleSections} section${visibleSections === 1 ? "" : "s"}.`;
    } else {
      status.textContent = "All topics are shown.";
    }
  }

  function resetFilters() {
    searchInput.value = "";
    activeFilter = "all";
    filterButtons.forEach((button) => {
      const isAllTopics = button.getAttribute("data-fish-filter") === "all";
      button.classList.toggle("active", isAllTopics);
      button.setAttribute("aria-pressed", String(isAllTopics));
    });
    applyFilters();
  }

  searchInput.addEventListener("input", applyFilters);

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    applyFilters();
    searchInput.focus();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.getAttribute("data-fish-filter") || "all";
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      applyFilters();

      if (activeFilter !== "all") {
        const target = sections.find((section) => section.getAttribute("data-fish-filter-section") === activeFilter);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  resetButton.addEventListener("click", () => {
    resetFilters();
    controls.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const mainContent = document.querySelector("main");
  mainContent?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      const section = target?.closest("[data-fish-filter-section]");
      if (section && section.style.display === "none") resetFilters();
    });
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-fish-filter") === "all"));
  });

  applyFilters();
});
