import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Pathologic calcification",
  definition: [
    "Pathologic calcification is abnormal deposition of calcium salts in tissues. Calcium phosphate can accumulate as hydroxyapatite.",
    "Classify the deposit by the state of the tissue and the cause of mineral deposition. Local tissue injury produces dystrophic calcification. Systemic disturbances of mineral balance produce metastatic calcification.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Dystrophic calcification", types: [
      ["Injured or dead tissue", "Calcium can deposit despite normal systemic calcium and phosphate homeostasis."],
    ] },
    { group: "Metastatic calcification", types: [
      ["Previously viable tissue", "Hypercalcaemia, hyperphosphataemia, or both promote deposition systemically."],
    ] },
  ],
  highlightTerms: [
    "dystrophic calcification", "metastatic calcification", "calcium phosphate", "hydroxyapatite", "nucleation", "basophilic",
    "caseous necrosis", "hypercalcaemia", "hyperphosphataemia", "nephrocalcinosis", "psammoma bodies",
    "concentric lamellae", "fibrovascular core", "papillary thyroid carcinoma", "serous carcinoma", "meningioma",
  ],
  sections: [
    {
      id: "dystrophic", title: "Dystrophic calcification",
      blocks: [
        flow("Mechanism :- Local tissue damage to crystal growth",
          ["Injury or cell death produces a local mineralisation site", "Damaged membranes, extracellular vesicles and structures within dying cells can act as a surface for nucleation."],
          ["Calcium and phosphate concentrate locally", "Membrane phospholipids can bind calcium. Phosphate promotes formation of calcium phosphate crystals."],
          ["The deposit enlarges", "More mineral accumulates along the initial crystal surface. A gritty focus may become visible on gross examination."]),
        table(["Site", "Example or consequence"], [
          ["Necrotic tissue", "An old tuberculous lymph node with caseous necrosis may become densely calcified."],
          ["Arterial plaque", "Calcium deposits may develop in an established atherosclerotic plaque."],
          ["Damaged or ageing valve", "Nodular calcification of aortic valve cusps can restrict their opening and lead to stenosis."],
          ["Fat necrosis", "Calcium binds liberated fatty acids to form chalky deposits, as in enzymatic fat necrosis."],
        ]),
      ],
    },
    {
      id: "metastatic", title: "Metastatic calcification",
      blocks: [
        points("Systemic causes",
          "Excess parathyroid hormone in primary hyperparathyroidism can raise serum calcium. A tumour that releases parathyroid hormone-related protein can have a similar effect.",
          "Increased bone resorption, for example from lytic bone disease in multiple myeloma, can release calcium into the circulation.",
          "Vitamin D excess or excess calcitriol production in a granulomatous disorder can increase intestinal calcium absorption.",
          "Chronic kidney disease can cause phosphate retention and secondary hyperparathyroidism. An elevated phosphate burden can promote tissue mineralisation even when serum calcium is not elevated."),
        flow("Mechanism :- Mineral imbalance to tissue deposition",
          ["Calcium or phosphate availability increases", "The circulating mineral burden rises because of altered absorption, bone turnover or renal clearance."],
          ["Calcium phosphate precipitates at susceptible sites", "The kidneys, lungs, gastric mucosa and systemic vessels are typical sites. A relatively alkaline local environment can favour precipitation."],
          ["The deposits may impair function", "Extensive renal deposits can produce nephrocalcinosis and renal injury. Extensive pulmonary deposition can impair gas exchange."]),
        table(["Feature", "Dystrophic calcification", "Metastatic calcification"], [
          ["Tissue at onset", "Locally injured, degenerated or necrotic.", "Usually viable, with a systemic mineral imbalance."],
          ["Blood mineral levels", "Systemic calcium and phosphate may be normal.", "Calcium, phosphate or both may be increased."],
          ["Distribution", "Centred on the pre-existing lesion.", "May involve multiple organs."],
          ["Typical example", "Calcified aortic valve cusp or old tuberculous focus.", "Renal or pulmonary deposition in a systemic mineral disorder."],
          ["Histology", "Granular or clumped extracellular or intracellular basophilic mineral.", "Can look similar on routine histology. The clinical context and distribution distinguish the mechanisms."],
        ]),
      ],
    },
    {
      id: "psammoma", title: "Psammoma bodies",
      blocks: [
        points("Microscopic appearance",
          "A psammoma body is a round basophilic calcific structure with concentric lamellae. Its layered pattern resembles an onion in cross-section.",
          "Mineral can accumulate in layers around a degenerating cell cluster or a necrotic papillary tip. The patterned lamellation distinguishes it from an irregular clump of calcium."),
        illustration("calcification-psammoma-body", "H&E-style teaching illustration showing a dark-purple concentric psammoma body beside papillary epithelium and a fibrovascular core.", [
          "1. Psammoma body :- Round calcification with concentric lamellae.",
          "2. Fibrovascular core :- The central stromal and vascular tissue supporting a papillary projection.",
        ], 1536, 1024, [[47, 57], [63, 39]]),
        table(["Classic association", "What to look for alongside the bodies"], [
          ["Papillary thyroid carcinoma", "Papillary architecture and the characteristic nuclear features, such as grooves and clearing."],
          ["Ovarian or tubal serous neoplasm", "The serous epithelial architecture and cytology in the relevant clinical setting."],
          ["Meningioma", "Meningothelial whorls and the characteristic tissue location."],
        ]),
        points("Interpretation",
          "Psammoma bodies are a useful clue with several recognised associations. Identify the background tissue and diagnostic cell features before naming the lesion."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What is deposited?", "Calcium salts, commonly calcium phosphate. Gross deposits are white and gritty. On H&E they are usually basophilic."],
        ["Where is dystrophic calcium deposited?", "In damaged tissue, for example an old caseous lesion, a plaque or a damaged valve."],
        ["Where is metastatic calcium deposited?", "In previously viable tissue during systemic mineral imbalance. Think of kidneys, lungs, gastric mucosa and vessels."],
        ["How do you recognise a psammoma body?", "A round, concentrically laminated calcific body. Interpret it with adjacent histology."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Pathologic Calcification", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Multiple Pathways for Pathological Calcification in the Human Body :- Psammoma bodies", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8724004/"],
  ],
};
