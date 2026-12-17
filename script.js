const elements = [...document.querySelectorAll(".element")];
const searchInput = document.querySelector("#element-search");
const clearButton = document.querySelector("#clear-search");
const resultCount = document.querySelector("#result-count");
const legendButtons = [...document.querySelectorAll(".legend-item")];

const detailFields = {
  symbol: document.querySelector("#detail-symbol"),
  name: document.querySelector("#detail-name"),
  number: document.querySelector("#detail-number"),
  mass: document.querySelector("#detail-mass"),
  category: document.querySelector("#detail-category"),
  group: document.querySelector("#detail-group"),
  period: document.querySelector("#detail-period"),
  fact: document.querySelector("#detail-fact")
};

const categoryClasses = {
  "Alkali Metals": "alkali-metal",
  "Alkaline Earth Metals": "alkaline-earth",
  "Transition Metals": "transition-metal",
  "Post-Transition Metals": "post-transition",
  "Metalloids": "metalloid",
  "Nonmetals": "nonmetal",
  "Halogens": "halogen",
  "Noble Gases": "noble-gas"
};

function showDetails(element) {
  elements.forEach((item) => item.classList.toggle("selected", item === element));
  detailFields.symbol.textContent = element.dataset.symbol;
  detailFields.symbol.className = "details-symbol " + categoryClasses[element.dataset.category];
  detailFields.name.textContent = element.dataset.name;
  detailFields.number.textContent = element.dataset.number;
  detailFields.mass.textContent = element.dataset.mass;
  detailFields.category.textContent = element.dataset.category;
  detailFields.group.textContent = element.dataset.group;
  detailFields.period.textContent = element.dataset.period;
  detailFields.fact.textContent = element.dataset.fact;
}

function applyFilter(predicate, message) {
  let visible = 0;
  elements.forEach((element) => {
    const matches = predicate(element);
    element.classList.toggle("dimmed", !matches);
    element.classList.toggle("match", matches && message !== "all");
    if (matches) visible += 1;
  });
  resultCount.textContent = message === "all"
    ? "Showing all 20 elements"
    : `${visible} matching element${visible === 1 ? "" : "s"} highlighted`;
}

function clearFilters() {
  searchInput.value = "";
  legendButtons.forEach((button) => button.classList.remove("active"));
  applyFilter(() => true, "all");
}

elements.forEach((element) => {
  element.addEventListener("click", () => showDetails(element));
  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showDetails(element);
    }
  });
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  legendButtons.forEach((button) => button.classList.remove("active"));
  if (!query) {
    applyFilter(() => true, "all");
    return;
  }
  applyFilter((element) => {
    const searchable = [
      element.dataset.number,
      element.dataset.symbol,
      element.dataset.name,
      element.dataset.category
    ].join(" ").toLowerCase();
    return searchable.includes(query);
  }, "search");
});

legendButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const wasActive = button.classList.contains("active");
    searchInput.value = "";
    legendButtons.forEach((item) => item.classList.remove("active"));
    if (wasActive) {
      applyFilter(() => true, "all");
      return;
    }
    button.classList.add("active");
    applyFilter((element) => element.dataset.category === button.dataset.category, "category");
  });
});

clearButton.addEventListener("click", clearFilters);
showDetails(elements[0]);
