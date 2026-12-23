const filters = document.querySelectorAll("[data-genre-filter]");
const genres = document.querySelectorAll(".genre");
const genreCount = document.querySelector("#genre-count");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.genreFilter;
    let visibleCount = 0;

    filters.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });

    genres.forEach((genre) => {
      const groups = genre.dataset.genres || "";
      const isVisible = selected === "all" || groups.split(" ").includes(selected);
      genre.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    const label = selected === "all" ? "styles" : `${selected} styles`;
    genreCount.textContent = selected === "all"
      ? `Showing all ${visibleCount} styles`
      : `Showing ${visibleCount} ${label}`;
  });
});
