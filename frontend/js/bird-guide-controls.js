document.addEventListener("DOMContentLoaded", () => {
  const targets = Array.from(
    document.querySelectorAll("[data-bird-filter-target]"),
  );
  const controls = document.querySelectorAll(".bird-guide-controls");

  controls.forEach((control) => {
    const searchInput = control.querySelector(".bird-guide-search");
    const filterButtons = Array.from(
      control.querySelectorAll(".bird-guide-filter"),
    );
    const resetButtons = document.querySelectorAll(".bird-guide-reset");
    const noResults = control.querySelector("[data-bird-no-results]");
    let activeFilter = "all";

    function updateResults() {
      const query = (searchInput?.value || "").trim().toLocaleLowerCase();
      let visibleCount = 0;

      targets.forEach((target) => {
        const category = target.dataset.birdCategory || "";
        const searchableText = [
          target.textContent || "",
          target.dataset.keywords || "",
        ]
          .join(" ")
          .toLocaleLowerCase();
        const matchesCategory =
          activeFilter === "all" || category === activeFilter;
        const matchesQuery = !query || searchableText.includes(query);
        const isVisible = matchesCategory && matchesQuery;

        target.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (noResults) noResults.hidden = visibleCount > 0;
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";
        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle("active", isActive);
          filterButton.setAttribute("aria-pressed", String(isActive));
        });
        updateResults();
      });
    });

    searchInput?.addEventListener("input", updateResults);

    resetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";

        const tableSearch = document.getElementById("tableSearchInput");
        if (tableSearch) {
          tableSearch.value = "";
          tableSearch.dispatchEvent(new Event("input", { bubbles: true }));
        }

        activeFilter = "all";
        filterButtons.forEach((filterButton) => {
          const isActive = filterButton.dataset.filter === "all";
          filterButton.classList.toggle("active", isActive);
          filterButton.setAttribute("aria-pressed", String(isActive));
        });
        updateResults();
      });
    });

    updateResults();
  });
});