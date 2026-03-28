const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const layerFilters = document.getElementById("layerFilters");
const productsGrid = document.getElementById("productsGrid");
const matrixHead = document.querySelector("#matrixTable thead");
const matrixBody = document.querySelector("#matrixTable tbody");
const resetFilters = document.getElementById("resetFilters");
const sourceList = document.getElementById("sourceList");
const lastChecked = document.getElementById("lastChecked");
const architectureCode = document.getElementById("architectureCode");
const copyArchitecture = document.getElementById("copyArchitecture");
const archTabs = document.querySelectorAll(".arch-tab");

const state = {
  query: "",
  category: "all",
  activeLayers: new Set(),
  architecture: "research",
};

function humanDate() {
  const dt = new Date();
  return dt.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getCategories() {
  return [...new Set(PRODUCTS.map((p) => p.category))].sort();
}

function toTitle(value) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (s) => s.toUpperCase());
}

function renderCategoryOptions() {
  getCategories().forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function renderLayerFilters() {
  LAYERS.forEach((layer) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.type = "button";
    btn.dataset.layer = layer;
    btn.textContent = LAYER_LABELS[layer] || toTitle(layer);
    btn.addEventListener("click", () => {
      if (state.activeLayers.has(layer)) {
        state.activeLayers.delete(layer);
        btn.classList.remove("active");
      } else {
        state.activeLayers.add(layer);
        btn.classList.add("active");
      }
      render();
    });
    layerFilters.appendChild(btn);
  });
}

function matchesFilters(product) {
  const q = state.query.trim().toLowerCase();
  const inSearch =
    !q ||
    product.name.toLowerCase().includes(q) ||
    product.category.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q);
  const inCategory = state.category === "all" || product.category === state.category;
  const inLayers = [...state.activeLayers].every((layer) => product.layers[layer]);
  return inSearch && inCategory && inLayers;
}

function filteredProducts() {
  return PRODUCTS.filter(matchesFilters).sort((a, b) => a.name.localeCompare(b.name));
}

function renderProducts() {
  const items = filteredProducts();
  productsGrid.innerHTML = "";
  if (!items.length) {
    productsGrid.innerHTML = `<p class="muted">No products match your filters.</p>`;
    return;
  }

  items.forEach((product) => {
    const ownedLayers = LAYERS.filter((layer) => product.layers[layer]);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <div class="product-meta">${product.category}</div>
      <p>${product.description}</p>
      <div class="layer-list">
        ${ownedLayers
          .map((layer) => `<span class="layer-pill">${LAYER_LABELS[layer]}</span>`)
          .join("")}
      </div>
      <p class="muted">Recent: ${product.lastNotableUpdate}</p>
      <div class="card-links">
        <a href="${product.docsUrl}" target="_blank" rel="noreferrer">Docs</a>
        <a href="${product.changelogUrl}" target="_blank" rel="noreferrer">Changelog</a>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function renderMatrix() {
  const items = filteredProducts();
  matrixHead.innerHTML = "";
  matrixBody.innerHTML = "";

  const thRow = document.createElement("tr");
  thRow.innerHTML = `<th>Product</th>${LAYERS.map((l) => `<th>${LAYER_LABELS[l]}</th>`).join("")}`;
  matrixHead.appendChild(thRow);

  items.forEach((product) => {
    const tr = document.createElement("tr");
    const cells = LAYERS.map((layer) => {
      const owns = product.layers[layer];
      return `<td class="badge ${owns ? "yes" : "no"}">${owns ? "Y" : "N"}</td>`;
    }).join("");
    tr.innerHTML = `<td>${product.name}</td>${cells}`;
    matrixBody.appendChild(tr);
  });
}

function renderSources() {
  const seen = new Map();
  PRODUCTS.forEach((p) => {
    seen.set(p.docsUrl, `${p.name} docs`);
    seen.set(p.changelogUrl, `${p.name} changelog`);
  });
  sourceList.innerHTML = "";
  [...seen.entries()].forEach(([url, label]) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
    sourceList.appendChild(li);
  });
}

function renderArchitecture() {
  architectureCode.textContent = ARCHITECTURES[state.architecture];
  archTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.arch === state.architecture));
}

function render() {
  renderProducts();
  renderMatrix();
}

function wireEvents() {
  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });

  categoryFilter.addEventListener("change", (event) => {
    state.category = event.target.value;
    render();
  });

  resetFilters.addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.activeLayers.clear();
    searchInput.value = "";
    categoryFilter.value = "all";
    [...layerFilters.querySelectorAll(".chip")].forEach((chip) => chip.classList.remove("active"));
    render();
  });

  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.architecture = tab.dataset.arch;
      renderArchitecture();
    });
  });

  copyArchitecture.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ARCHITECTURES[state.architecture]);
      copyArchitecture.textContent = "Copied";
      setTimeout(() => {
        copyArchitecture.textContent = "Copy current architecture";
      }, 1200);
    } catch (_) {
      copyArchitecture.textContent = "Copy failed";
      setTimeout(() => {
        copyArchitecture.textContent = "Copy current architecture";
      }, 1200);
    }
  });
}

function init() {
  lastChecked.textContent = `Last source refresh: ${humanDate()}`;
  renderCategoryOptions();
  renderLayerFilters();
  renderSources();
  renderArchitecture();
  wireEvents();
  render();
}

init();
