export const points = (title, ...items) => ({ title, points: items });
export const drugClass = (title, ...items) => ({ ...points(title, ...items), drugClass: true });
export const flow = (label, ...steps) => ({ label, flow: steps });
export const table = (headers, rows) => ({ headers, rows });

export function drugProfile(title, mechanism, rows) {
  return [
    drugClass(title, ...mechanism),
    table(["Drug", "Uses", "Adverse effects", "Precautions"], rows.map(([drug, ...details]) => [
      drug, ...details.map(cell => Array.isArray(cell) ? cell : [cell]),
    ])),
  ];
}

export function illustration(filename, alt, labels, width, height, markers) {
  return {
    image: `/theory-notes/pathology/${filename}.webp`,
    width, height, alt, labels, markers,
    caption: "Generated pathology teaching illustration.",
  };
}
