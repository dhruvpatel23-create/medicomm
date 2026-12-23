import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Hyperemia and congestion",
  definition: [
    "Hyperemia is an active increase in tissue blood flow and blood volume due to increased arterial inflow. Congestion is a passive increase in blood volume due to impaired venous drainage.",
    "Chronic venous congestion (CVC) can cause oedema, hypoxic tissue injury, small haemorrhages, and fibrosis.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Hyperemia", types: [
      ["Physiological", "Arterioles dilate in exercising skeletal muscle."],
      ["Pathological", "Inflammatory mediators dilate arterioles around an injured site."],
    ] },
    { group: "Congestion", types: [
      ["Local", "A blocked vein impedes drainage from its territory."],
      ["Systemic or regional cardiac", "Heart failure raises systemic venous pressure, pulmonary venous pressure, or both."],
    ] },
  ],
  highlightTerms: ["hyperemia", "congestion", "arteriolar dilation", "venous pressure", "hydrostatic pressure", "oedema", "hypoxia", "heart failure cells", "haemosiderin", "brown induration", "nutmeg liver", "centrilobular necrosis", "congestive splenomegaly", "Gamna–Gandy bodies", "portal hypertension"],
  sections: [
    {
      id: "comparison", title: "Increased inflow versus impaired outflow",
      blocks: [
        flow("Mechanism :- Active hyperemia",
          ["Demand rises or inflammatory mediators are released", "Local metabolites in active muscle or vasoactive mediators at an inflamed site relax arteriolar smooth muscle."],
          ["Arteriolar resistance falls", "More oxygenated blood enters and perfuses the local capillary bed."],
          ["The tissue looks bright red", "Increased warm arterial blood explains the redness and warmth of active hyperemia."]),
        flow("Mechanism :- Passive venous congestion",
          ["Venous drainage is restricted", "A local obstruction or elevated downstream venous pressure impedes outflow."],
          ["Hydrostatic pressure rises upstream", "Blood accumulates in the venules and capillaries. More fluid filters into tissue and oedema can develop."],
          ["Stagnant blood becomes relatively deoxygenated", "The tissue becomes dusky red-blue. Persistent congestion can impair oxygen delivery, cause haemorrhage, and lead to fibrosis."]),
        illustration("hyperemia-congestion-comparison", "Two vascular beds showing a wide arterial inlet in active hyperemia and a distended dark venous outlet upstream of restricted drainage in passive congestion.", [
          "1. Hyperemia :- Arteriolar dilation increases inflow.",
          "2. Congestion :- Blood pools upstream of impaired venous outflow.",
        ], 1536, 1024, [[7, 54], [87, 53]]),
        table(["Feature", "Hyperemia", "Congestion"], [
          ["Primary change", "Increased arterial inflow.", "Reduced venous outflow."],
          ["Colour", "Bright red from oxygenated blood.", "Dusky red-blue from relatively deoxygenated blood."],
          ["Example", "An exercising muscle or inflamed skin.", "Pulmonary congestion from left-sided heart failure."],
        ]),
      ],
    },
    {
      id: "lung-liver", title: "Chronic venous congestion of the lung and liver",
      blocks: [
        flow("Mechanism :- Pulmonary congestion and heart failure cells",
          ["Pulmonary venous pressure rises", "Left-sided heart failure transmits pressure back through the left atrium and pulmonary veins."],
          ["Alveolar capillaries engorge and leak", "Acute changes include septal oedema and focal leakage of red cells into alveoli."],
          ["Macrophages ingest extravasated red cells", "Haemoglobin breakdown leaves haemosiderin. These alveolar macrophages are called heart failure cells."],
          ["Persistent congestion produces brown induration", "Septal fibrosis makes the lung firmer. Haemosiderin contributes a dusky-brown colour."]),
        flow("Mechanism :- Hepatic congestion and nutmeg liver",
          ["Systemic venous pressure rises", "Right-sided heart failure transmits pressure to the hepatic veins, central veins and sinusoids."],
          ["Centrilobular hepatocytes are most vulnerable", "Zone 3 cells lie furthest from incoming arterial blood. Congestion and reduced oxygen delivery can produce haemorrhagic centrilobular necrosis."],
          ["The cut surface acquires a nutmeg pattern", "Dark, sometimes depressed centrilobular areas contrast with paler surrounding parenchyma. Long-standing injury can produce centrilobular fibrosis and, in severe longstanding cases, cardiac cirrhosis."]),
      ],
    },
    {
      id: "spleen", title: "Congestive splenomegaly",
      blocks: [
        flow("Mechanism :- Portal pressure to splenic enlargement",
          ["Splenic venous drainage is impaired", "Portal hypertension or obstruction in the splenic venous pathway raises pressure in the splenic red pulp."],
          ["Red pulp sinuses become distended", "Persistent pooling enlarges the spleen. Fibrosis in long-standing disease can make it firm."],
          ["Small haemorrhages can organise", "Some become Gamna–Gandy bodies, which are siderofibrotic nodules containing iron pigment and sometimes calcium."],
          ["Sequestration may contribute to cytopenias", "When an enlarged spleen holds or clears more circulating blood cells, hypersplenism may occur."]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Finding", "Mechanism to recall"], [
        ["Bright-red hyperemia", "Arteriolar dilation → more oxygenated blood enters."],
        ["Dusky congestion", "Outflow restriction → engorgement, elevated hydrostatic pressure, oedema, and possible hypoxic injury."],
        ["Heart failure cells and brown induration", "Alveolar red cell leakage → haemosiderin in macrophages. Chronic septal fibrosis adds firmness."],
        ["Nutmeg liver", "Raised hepatic venous pressure → dark congested centrilobular zones alternating with paler parenchyma."],
        ["Congestive splenomegaly", "Raised splenic venous pressure → red pulp congestion, fibrosis, and occasional Gamna–Gandy bodies."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Hemodynamic Disorders", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Essentials of Rubin’s Pathology :- Liver and splenic congestion", "https://www.unilus.ac.zm/lms/e-books/books/Basic_Sciences/Pathology/Essentials-of-Rubin-s-Pathology-5th-Ed-2009.pdf#page=197"],
  ],
};
