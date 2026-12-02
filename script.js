const products = {
  underarm: {
    name: "4% AHA BHA Underarm Roll-On",
    type: "UNDERARM CARE",
    focus: "Underarm odour and pigmentation concerns",
    format: "Roll-on",
    detail: "A targeted underarm-care roll-on. The review material includes multiple fragrance variants and mixed experiences with odour control, fragrance and pigmentation results.",
    considerations: ["Check the exact fragrance variant", "Review the full ingredient list and directions", "Results and comfort can vary by individual"],
    review: "Review themes included convenient application and odour-control benefits, alongside comments about fragrance strength, duration and limited pigmentation improvement."
  },
  body: {
    name: "Bodywash + 5% Lactic Acid Lotion",
    type: "BODY CARE",
    focus: "Body skin texture, roughness and hydration concerns",
    format: "Bodywash + lotion",
    detail: "A body-care combination positioned around cleansing, skin texture and hydration. Check the current listing to confirm whether you are purchasing the bodywash, lotion or bundle.",
    considerations: ["Check whether the listing includes one or both products", "Review texture and fragrance details", "Follow the product label and usage directions"],
    review: "Review themes included smoother-feeling skin and hydration, alongside concerns about sticky texture, absorption, pilling and inconsistent visible results."
  },
  hair: {
    name: "Hair Growth Serum Roll-On",
    type: "HAIR & SCALP CARE",
    focus: "Hair fall and hair-growth concerns",
    format: "Targeted scalp roll-on",
    detail: "A hair-care serum roll-on listing 3% Rosemary, 3% Redensyl and 2% Aminexil. Product outcomes and scalp tolerance can vary; review the current product label before use.",
    considerations: ["Check the full ingredient list and directions", "Consider scalp comfort and suitability", "Do not treat review timelines as a guaranteed result"],
    review: "Review themes included convenient targeted application and a lightweight feel, alongside uncertainty about results, scalp discomfort reports and quantity/value concerns."
  }
};

let currentStep = 1;
let selectedConcern = "";
let selectedInfo = "results";
const steps = [...document.querySelectorAll(".step")];
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");

function showStep(n) {
  currentStep = n;
  steps.forEach(s => s.classList.toggle("active", Number(s.dataset.step) === n));
  progressFill.style.width = `${n/3*100}%`;
  progressLabel.textContent = `STEP ${n} OF 3`;
  backBtn.disabled = n === 1;
  nextBtn.textContent = n === 3 ? "See my suggestion →" : "Continue →";
}
document.querySelectorAll("[data-concern]").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedConcern = btn.dataset.concern;
    document.querySelectorAll("[data-concern]").forEach(b => b.classList.toggle("selected", b === btn));
  });
});
document.querySelectorAll("[data-info]").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedInfo = btn.dataset.info;
    document.querySelectorAll("[data-info]").forEach(b => b.classList.toggle("selected", b === btn));
  });
});
backBtn.addEventListener("click", () => { if(currentStep > 1) showStep(currentStep - 1); });
nextBtn.addEventListener("click", () => {
  if(currentStep === 1 && !selectedConcern) {
    alert("Please choose the concern you want to focus on.");
    return;
  }
  if(currentStep < 3) showStep(currentStep + 1);
  else showResult();
});
function showResult() {
  const product = products[selectedConcern];
  const scent = document.getElementById("scent").value;
  const feel = document.getElementById("feel").value;
  const sensitivity = document.getElementById("sensitivity").value;
  const preferenceNotes = [];
  if(scent === "low") preferenceNotes.push("You prefer little or no fragrance: verify the exact variant and its ingredient/fragrance information.");
  if(scent === "pleasant") preferenceNotes.push("You prefer fragrance: check the selected variant, as fragrance options and experiences can differ.");
  if(feel === "light" || feel === "nonsticky") preferenceNotes.push("Texture matters to you: review the current product description and customer feedback for the exact product.");
  if(feel === "easy") preferenceNotes.push("You prioritise targeted application: check the applicator and directions on the product listing.");
  if(sensitivity !== "none") preferenceNotes.push("You flagged a sensitivity consideration: this tool cannot determine suitability. Check ingredients and precautions and consult a qualified professional if needed.");
  const infoMap = {
    results: "You asked for realistic results. Review the product's stated claims and directions; customer experiences vary and no timeline or outcome is guaranteed.",
    ingredients: "You asked for product details. Check the current product page and packaging for the complete ingredient list, variant and directions.",
    experience: "You asked about usage experience. Compare fragrance, texture, format and application details for the exact variant.",
    value: "You asked about value. Compare current price, quantity, pack size and how the product is intended to be used."
  };
  document.getElementById("result-title").textContent = "A relevant place to start";
  document.getElementById("result-card").innerHTML = `
    <span class="product-type">${product.type}</span>
    <h4>${product.name}</h4>
    <p><strong>Why this appeared:</strong> It aligns with the concern you selected: ${product.focus.toLowerCase()}.</p>
    <p>${product.detail}</p>
    <div class="result-meta"><span class="pill">${product.format}</span><span class="pill">Concern-led discovery</span><span class="pill">Check current product details</span></div>
    <p><strong>Before you decide</strong></p>
    <ul>${product.considerations.map(x=>`<li>${x}</li>`).join("")}</ul>
    <p><strong>What review themes suggest:</strong> ${product.review}</p>
    ${preferenceNotes.length ? `<p><strong>Your preference checklist</strong></p><ul>${preferenceNotes.map(x=>`<li>${x}</li>`).join("")}</ul>` : ""}
    <p><strong>Information you asked for:</strong> ${infoMap[selectedInfo]}</p>
  `;
  document.querySelector(".finder-shell").hidden = true;
  document.getElementById("result").hidden = false;
  document.getElementById("result").scrollIntoView({behavior:"smooth",block:"start"});
}
document.getElementById("restart-btn").addEventListener("click", () => {
  selectedConcern = "";
  selectedInfo = "results";
  document.querySelectorAll(".choice").forEach(b=>b.classList.remove("selected"));
  document.querySelector('[data-info="results"]').classList.add("selected");
  document.getElementById("scent").value = "any";
  document.getElementById("feel").value = "any";
  document.getElementById("sensitivity").value = "none";
  document.getElementById("result").hidden = true;
  document.querySelector(".finder-shell").hidden = false;
  showStep(1);
  document.getElementById("discover").scrollIntoView({behavior:"smooth"});
});

const productList = [
  {key:"underarm",num:"01",name:products.underarm.name,type:"UNDERARM CARE",desc:"For customers exploring underarm odour and pigmentation concerns.",className:""},
  {key:"body",num:"02",name:products.body.name,type:"BODY CARE",desc:"For customers exploring body texture, roughness and hydration concerns.",className:""},
  {key:"hair",num:"03",name:products.hair.name,type:"HAIR & SCALP CARE",desc:"For customers exploring hair fall and hair-growth concerns.",className:""}
];
document.getElementById("product-grid").innerHTML = productList.map(p=>`
  <article class="product-card">
    <div class="product-visual"><span class="product-number">${p.num}</span><div class="bottle"></div></div>
    <span class="product-type">${p.type}</span>
    <h3>${p.name}</h3><p>${p.desc}</p>
    <a class="card-link" href="#discover" onclick="document.querySelector('[data-concern=${p.key}]').click()">Explore this product →</a>
  </article>`).join("");
document.getElementById("compare-body").innerHTML = productList.map(p=>`
  <tr><td><strong>${p.name}</strong></td><td>${products[p.key].focus}</td><td>${products[p.key].format}</td><td>${products[p.key].review}</td></tr>
`).join("");
showStep(1);
