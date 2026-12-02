
const products = {
  underarm: {
    name: "4% AHA BHA Underarm Roll-On",
    category: "UNDERARM CARE",
    description: "A targeted roll-on positioned for underarm odour and appearance concerns.",
    format: "Roll-on",
    focus: "Underarm odour & appearance",
    themes: "Convenient application; mixed feedback on fragrance and pigmentation results.",
    guidance: [
      "Check the ingredient list and directions for use.",
      "Review fragrance details and consider your own skin preferences.",
      "Do not assume pigmentation or odour outcomes are guaranteed."
    ]
  },
  body: {
    name: "Bodywash + 5% Lactic Acid Lotion",
    category: "BODY SKINCARE",
    description: "A body-care combination intended for cleansing, skin texture and hydration routines.",
    format: "Bodywash + lotion",
    focus: "Texture, bumps & hydration",
    themes: "Some users describe softer-feeling skin; feedback also mentions texture, absorption and stickiness.",
    guidance: [
      "Check how the bodywash and lotion are intended to be used.",
      "Consider whether you prefer lightweight or richer textures.",
      "Look for clear usage directions and realistic expectations."
    ]
  },
  hair: {
    name: "Hair Growth Serum Roll-On",
    category: "HAIR & SCALP CARE",
    description: "A targeted scalp roll-on featuring 3% Rosemary, 3% Redensyl and 2% Aminexil.",
    format: "Scalp roll-on",
    focus: "Hair fall & growth concerns",
    themes: "Convenient applicator and lightweight feel; feedback also raises questions about results, irritation and value.",
    guidance: [
      "Check the full ingredient list and application instructions.",
      "Look for realistic information about the expected usage period.",
      "If your scalp is irritated or sensitive, seek professional guidance before use."
    ]
  }
};

const state = {
  step: 1,
  concern: "",
  info: "results"
};

const steps = document.querySelectorAll(".step");
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const finder = document.querySelector(".finder-shell");
const resultPanel = document.getElementById("result");

function updateStep() {
  steps.forEach(step => {
    step.classList.toggle("active", Number(step.dataset.step) === state.step);
  });

  progressFill.style.width = `${state.step * 33.33}%`;
  progressLabel.textContent = `STEP ${state.step} OF 3`;
  backBtn.disabled = state.step === 1;
  nextBtn.innerHTML = state.step === 3
    ? 'Show my result <span>→</span>'
    : 'Continue <span>→</span>';
}

document.querySelectorAll("[data-concern]").forEach(button => {
  button.addEventListener("click", () => {
    state.concern = button.dataset.concern;
    document.querySelectorAll("[data-concern]").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  });
});

document.querySelectorAll("[data-info]").forEach(button => {
  button.addEventListener("click", () => {
    state.info = button.dataset.info;
    document.querySelectorAll("[data-info]").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  });
});

backBtn.addEventListener("click", () => {
  if (state.step > 1) {
    state.step--;
    updateStep();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.step === 1 && !state.concern) {
    alert("Please select a concern before continuing.");
    return;
  }

  if (state.step < 3) {
    state.step++;
    updateStep();
  } else {
    showResult();
  }
});

function showResult() {
  const product = products[state.concern];
  const scent = document.getElementById("scent").selectedOptions[0].text;
  const feel = document.getElementById("feel").selectedOptions[0].text;
  const sensitivity = document.getElementById("sensitivity").selectedOptions[0].text;

  const infoLabels = {
    results: "Realistic results and usage timelines",
    ingredients: "Ingredients and product details",
    experience: "Texture, fragrance and application",
    value: "Price and quantity considerations"
  };

  document.getElementById("result-title").textContent =
    "A product to explore";

  document.getElementById("result-card").innerHTML = `
    <span class="product-category">${product.category}</span>
    <h4>${product.name}</h4>
    <p>${product.description}</p>
    <p><strong>Your selected preferences</strong></p>
    <ul>
      <li>Fragrance: ${scent}</li>
      <li>Product feel: ${feel}</li>
      <li>Sensitivity consideration: ${sensitivity}</li>
      <li>Information priority: ${infoLabels[state.info]}</li>
    </ul>
    <p><strong>What to consider:</strong></p>
    <ul>${product.guidance.map(item => `<li>${item}</li>`).join("")}</ul>
    <p><strong>Customer feedback themes:</strong> ${product.themes}</p>
  `;

  finder.hidden = true;
  resultPanel.hidden = false;
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("restart-btn").addEventListener("click", () => {
  state.step = 1;
  state.concern = "";
  state.info = "results";

  document.querySelectorAll(".choice").forEach(item => {
    item.classList.remove("selected");
  });

  document.querySelector('[data-info="results"]').classList.add("selected");

  document.getElementById("scent").selectedIndex = 0;
  document.getElementById("feel").selectedIndex = 0;
  document.getElementById("sensitivity").selectedIndex = 0;

  resultPanel.hidden = true;
  finder.hidden = false;
  updateStep();
  finder.scrollIntoView({ behavior: "smooth", block: "start" });
});

const productCards = [
  { key: "underarm", visual: "", bottle: "", tags: ["4% AHA + BHA", "Roll-on"] },
  { key: "body", visual: "tone-two", bottle: "tall", tags: ["5% Lactic Acid", "Body routine"] },
  { key: "hair", visual: "tone-three", bottle: "round", tags: ["3% Rosemary", "Scalp roll-on"] }
];

document.getElementById("product-grid").innerHTML =
  productCards.map(item => {
    const product = products[item.key];
    return `
      <article class="product-card">
        <div class="product-visual ${item.visual}">
          <div class="bottle ${item.bottle}"></div>
        </div>
        <div class="product-content">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            ${item.tags.map(tag => `<span>${tag}</span>`).join("")}
          </div>
          <button type="button" data-product="${item.key}">
            Explore product <span>→</span>
          </button>
        </div>
      </article>
    `;
  }).join("");

document.getElementById("compare-body").innerHTML =
  Object.entries(products).map(([key, product]) => `
    <tr>
      <td>${product.name}</td>
      <td>${product.focus}</td>
      <td>${product.format}</td>
      <td>${product.themes}</td>
    </tr>
  `).join("");

document.getElementById("product-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-product]");
  if (!button) return;

  state.concern = button.dataset.product;
  state.step = 3;

  document.querySelectorAll("[data-concern]").forEach(item => {
    item.classList.toggle("selected", item.dataset.concern === state.concern);
  });

  finder.hidden = false;
  resultPanel.hidden = true;
  updateStep();
  finder.scrollIntoView({ behavior: "smooth", block: "start" });
});

updateStep();
