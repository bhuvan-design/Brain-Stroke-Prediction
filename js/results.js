// Each row contains true positives and false positives from the notebook.
const counts = {
  ANN: [34, 120],
  "Logistic regression": [46, 160],
  "Decision tree": [47, 167],
  "Random forest": [38, 69],
  SVM: [42, 129],
  KNN: [50, 171],
};
const metric = document.querySelector("#metric");
function draw() {
  const index = metric.selectedIndex;
  document.querySelector("#description").textContent = [
    "Accuracy measures the share of all records classified correctly.",
    "Recall measures how many actual positives the model detected.",
    "Precision measures how many positive predictions were correct.",
  ][index];
  document.querySelector("#chart").innerHTML = Object.entries(counts)
    .map(([name, [tp, fp]]) => {
      const value = (
        100 * [(tp + 947 - fp) / 1028, tp / 81, tp / (tp + fp)][index]
      ).toFixed(2);
      return (
        '<div class="data"><b>' +
        name +
        '</b><trackbar><i style="width:' +
        value +
        '%"></i></trackbar><strong>' +
        value +
        "%</strong></div>"
      );
    })
    .join("");
}
metric.onchange = draw;
draw();
