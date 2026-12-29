// Each row contributes eight binary cells in reading order.
const baseline = [
  "00001000",
  "00011000",
  "00111000",
  "01111000",
  "00001000",
  "11111111",
  "01111110",
  "00111100",
]
  .join("")
  .split("")
  .map(Number);
function sample() {
  return baseline.map((pixel, index) => ([6, 25, 54].includes(index) ? 1 - pixel : pixel));
}
function compare(reference, candidate, budget) {
  if (!Number.isInteger(budget) || budget < 0 || budget > 64)
    throw new RangeError("Choose a pixel budget from 0 to 64.");
  for (const image of [reference, candidate]) {
    if (
      !Array.isArray(image) ||
      image.length !== 64 ||
      Array.from(image).some((pixel) => pixel !== 0 && pixel !== 1)
    )
      throw new Error("Use 64 binary pixels.");
  }
  const changed = [];
  for (let i = 0; i < 64; i++) if (reference[i] !== candidate[i]) changed.push(i);
  return { changed, pass: changed.length <= budget, ratio: changed.length / 64 };
}
if (typeof module !== "undefined") module.exports = { compare, baseline, sample };
