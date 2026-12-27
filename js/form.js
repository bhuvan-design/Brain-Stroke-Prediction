const $ = (q) => document.querySelector(q),
  form = $("form"),
  results = $("#result");
const names = {
  age: "Age (years)",
  gender: "Gender",
  ever_married: "Ever married",
  Residence_type: "Residence",
  avg_glucose_level: "Average glucose (mg/dL)",
  bmi: "Body mass index (kg/m²)",
  hypertension: "Hypertension",
  heart_disease: "Heart disease",
  work_type: "Work type",
  smoking_status: "Smoking status",
};
const titles = { 0: "Patient profile", 4: "Health indicators", 8: "Lifestyle" };
const labels = {
  0: "No",
  1: "Yes",
  Govt_job: "Government job",
  "Self-employed": "Self-employed",
};
const pretty = (v) => labels[v] || v[0].toUpperCase() + v.slice(1);
let grid;
Object.entries(names).forEach(([k, title], i) => {
  if (titles[i]) {
    $("#fields").insertAdjacentHTML(
      "beforeend",
      "<h3><span>0" +
        (i / 4 + 1) +
        "</span>" +
        titles[i] +
        '</h3><div class="grid"></div>',
    );
    grid = $("#fields").lastElementChild;
  }
  let label = document.createElement("label");
  label.textContent = title;
  const limits = net.limits[k],
    input = document.createElement(limits ? "input" : "select");
  input.name = k;
  input.required = true;
  if (limits) {
    input.type = "number";
    input.step = "any";
    input.min = limits[0];
    input.max = limits[1];
    input.placeholder = limits.join(" – ");
  } else {
    input.add(new Option("Select", ""));
    for (let v of net.cats[k] || ["0", "1"])
      input.add(new Option(pretty(v), v));
  }
  label.append(input);
  grid.append(label);
});
const [tn, fp, fn, tp] = net.matrix;
$("#stats").textContent =
  "On 1,028 original test records, the model detected " +
  tp +
  " of 81 positives, missed " +
  fn +
  " and flagged " +
  fp +
  " of 947 negatives incorrectly.";
form.onsubmit = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form)),
    positive = infer(data) >= net.cut;
  $("#date").textContent = new Date().toLocaleString();
  $("#badge").textContent =
    "Model prediction: " + (positive ? "Positive" : "Negative");
  $("#advice").textContent = positive
    ? "The model flagged this record. Please share this report with a qualified doctor or neurologist for assessment."
    : "The model did not flag this record. It can miss stroke cases. Talk to a doctor about any concerns.";
  $("#warning").textContent =
    "This academic model is not 100% accurate. It cannot diagnose or rule out stroke. It missed " +
    fn +
    " of 81 positive test records. Do not use this result for treatment decisions.";
  const dl = $("dl");
  dl.replaceChildren();
  for (const [key, title] of Object.entries(names)) {
    const block = document.createElement("div"),
      dt = document.createElement("dt"),
      dd = document.createElement("dd");
    dt.textContent = title;
    dd.textContent = net.limits[key] ? data[key] : pretty(data[key]);
    block.append(dt, dd);
    dl.append(block);
  }
  form.hidden = true;
  results.hidden = false;
  document.body.classList.add("ready");
  results.focus();
  window.scrollTo(0, 0);
};
$("#edit").onclick = () => {
  results.hidden = true;
  form.hidden = false;
  document.body.classList.remove("ready");
  $("dl").replaceChildren();
  $("#badge").textContent = "";
  $("#advice").textContent = "";
  form.elements.age.focus();
};
$("#clear").onclick = () => {
  form.reset();
  $("#edit").click();
};

// Fictional examples for classroom demonstrations
const samples = [
  [
    64,
    "Female",
    "Yes",
    "Urban",
    149.79,
    28.2,
    1,
    0,
    "Private",
    "formerly smoked",
  ],
  [29, "Male", "No", "Urban", 91.47, 23.2, 0, 0, "Private", "never smoked"],
];
document.querySelectorAll(".demo button").forEach((button, i) => {
  button.onclick = () =>
    Object.keys(names).forEach(
      (field, j) => (form.elements[field].value = samples[i][j]),
    );
});
