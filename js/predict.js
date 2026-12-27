function infer(record) {
  let x = net.nums.map(
    (k, i) => (Number(record[k]) - net.mean[i]) / net.std[i],
  );
  for (const [k, opts] of Object.entries(net.cats))
    x.push(...opts.map((v) => Number(v === record[k])));
  net.layers.forEach(([w, b, mean, variance], i) => {
    if (mean)
      x = x.map(
        (v, j) =>
          (w[j] * (v - mean[j])) / Math.sqrt(variance[j] + 0.001) + b[j],
      );
    else
      x = b.map((bias, j) => {
        const z = x.reduce((t, v, k) => t + v * w[k][j], bias);
        return i === net.layers.length - 1
          ? 1 / (1 + Math.exp(-z))
          : Math.max(0, z);
      });
  });
  return x[0];
}
