/**
 * mode: "placeholder" draws the sample chart and says so.
 * mode: "client" plots `series` and lists `records`.
 * Series shape: { label: "Jan", value: 12000 }
 * Record shape: { id, date, market, outcome, source, verified, image }
 * Set verified only after an independent check. Otherwise the table marks it unverified.
 */
export const performance = {
  mode: "placeholder",
  series: [],
  records: [],
};

export const sampleShapes = {
  A: [
    { label: "S1", value: 12 },
    { label: "S2", value: 18 },
    { label: "S3", value: 15 },
    { label: "S4", value: 22 },
    { label: "S5", value: 21 },
    { label: "S6", value: 28 },
    { label: "S7", value: 26 },
    { label: "S8", value: 33 },
  ],
  B: [
    { label: "S1", value: 30 },
    { label: "S2", value: 26 },
    { label: "S3", value: 28 },
    { label: "S4", value: 20 },
    { label: "S5", value: 24 },
    { label: "S6", value: 18 },
    { label: "S7", value: 22 },
    { label: "S8", value: 16 },
  ],
};
