import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Necrosis",
  definition: [
    "Necrosis is the set of changes seen after cells die in living tissue following irreversible injury.",
    "The plasma membrane loses its integrity. Enzymes digest the cells, and the leaked contents usually trigger inflammation around them.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Common tissue patterns", types: [["Coagulative", "Cell outlines persist for a time."], ["Liquefactive", "Enzymes digest tissue into liquid or debris."], ["Caseous", "Friable, cheese-like necrosis often enclosed by a granuloma."]] },
    { group: "Special patterns and terms", types: [["Fat", "Necrosis of adipose tissue, sometimes with calcium soaps."], ["Fibrinoid", "Bright pink material replaces part of an injured vessel wall."], ["Gangrenous", "Clinical term for extensive tissue necrosis, often in a limb."]] },
  ],
  highlightTerms: [
    "irreversible injury", "necrosis", "coagulative necrosis", "liquefactive necrosis", "caseous necrosis", "fat necrosis", "fibrinoid necrosis",
    "gangrenous necrosis", "membrane rupture", "lysosomal enzymes", "inflammation", "eosinophilia", "pyknosis", "karyorrhexis", "karyolysis",
    "ghost outlines", "ischemia", "infarction", "neutrophils", "macrophages", "granuloma", "tuberculosis", "saponification", "calcium soaps",
    "fibrin", "dystrophic calcification", "apoptosis", "myelin figures", "troponin",
  ],
  sections: [
    {
      id: "mechanism", title: "Mechanism and general morphology",
      blocks: [
        flow("Mechanism :- Irreversible injury to inflammation",
          ["A severe insult damages the cell", "Ischemia, toxins, infection, or immune injury can cause ATP failure and damage membranes."],
          ["Membranes lose integrity", "Calcium enters, mitochondria fail, and lysosomal enzymes escape into cytoplasm."],
          ["The cell breaks down", "The cell's enzymes and enzymes from incoming leukocytes digest cellular components."],
          ["Cell contents spill into surrounding tissue", "Released signals attract inflammatory cells. Macrophages later remove the dead tissue."]),
        table(["What changes", "Microscopic appearance"], [
          ["Cytoplasm", "More pink on H&E (eosinophilia), due to denatured proteins and loss of cytoplasmic RNA. The cytoplasm may become glassy or vacuolated."],
          ["Membranes and organelles", "Plasma and organelle membranes break. Broken membrane phospholipids may form whorls called myelin figures."],
          ["Nucleus :- Pyknosis", "It shrinks and becomes dark blue-purple as chromatin condenses."],
          ["Nucleus :- Karyorrhexis", "A condensed nucleus breaks into fragments."],
          ["Nucleus :- Karyolysis", "The nucleus fades as DNA is digested. Eventually no nucleus remains visible."],
        ]),
        points("What happens next", "Inflammation and macrophages clear the debris. Depending on the tissue and extent of loss, healing can leave a scar, a cavity, or dystrophic calcification.", "Cell proteins can enter the blood. Troponin release is a classic clue to myocardial injury, interpreted with the clinical setting."),
      ],
    },
    {
      id: "coagulative-liquefactive", title: "Coagulative and liquefactive necrosis",
      blocks: [
        points("Coagulative necrosis",
          "Typical cause :- Ischemia in solid organs such as the kidney, spleen, and heart. The brain is the classic exception.",
          "Mechanism :- Injury denatures structural proteins and enzymes. Digestion is delayed, so the tissue stays firm and the outlines of dead cells remain briefly visible.",
          "Gross and microscopy :- A pale, firm infarct may form. On H&E, anucleate pink cells preserve ghost outlines until leukocytes remove them."),
        points("Liquefactive necrosis",
          "Typical settings :- Bacterial or some fungal infections, and infarction in the central nervous system.",
          "Mechanism :- Enzymatic digestion dominates. Tissue loses its architecture and becomes fluid or soft debris.",
          "In an abscess, dead cells and neutrophils form pus. In a brain infarct, macrophages clear necrotic tissue, and a cavity can remain."),
        illustration("necrosis-coagulative-liquefactive", "Microscopy of ghost kidney tubules versus a disorganised abscess rich in neutrophils.", [
          "1. Coagulative necrosis :- Renal tubule outlines survive after most nuclei disappear.",
          "2. Liquefactive necrosis :- Neutrophils and debris replace the normal tissue structure in an abscess.",
        ], 1774, 887, [[23, 48], [74, 41]]),
      ],
    },
    {
      id: "caseous-fat-fibrinoid", title: "Caseous, fat, and fibrinoid necrosis",
      blocks: [
        points("Caseous necrosis",
          "Classic example :- Tuberculosis. Some fungal infections also produce caseating granulomas.",
          "Gross :- Soft, friable, yellow-white material resembling cheese.",
          "Microscopy :- Granular, structureless, pink debris with loss of cell outlines. A surrounding granuloma can contain epithelioid macrophages, giant cells, and lymphocytes."),
        flow("Mechanism :- Enzymatic fat necrosis in acute pancreatitis",
          ["Pancreatic enzymes reach surrounding fat", "Pancreatic lipases digest triglycerides in adipocytes."],
          ["Free fatty acids bind calcium", "Insoluble calcium soaps form. This is called saponification."],
          ["White chalky deposits appear", "H&E shows ghost adipocytes, basophilic calcium deposits, and inflammation."]),
        points("Traumatic fat necrosis",
          "Local injury can kill fat cells, for example in the breast. Macrophages and giant cells remove the released lipid.",
          "Fibrosis or calcification can leave a firm lesion that resembles a tumour clinically or on imaging."),
        points("Fibrinoid necrosis",
          "Occurs in injured blood vessel walls. In immune-mediated vasculitis, deposited immune complexes and leaked plasma proteins, including fibrin, produce a bright pink smudgy wall on H&E.",
          "Classic exam example :- Polyarteritis nodosa. Severe vascular injury, such as malignant hypertension, can also give fibrinoid change."),
        illustration("necrosis-caseous-fat-fibrinoid", "Three microscopy panels showing a caseating granuloma, fat necrosis with calcium deposits, and fibrinoid damage to a vessel wall.", [
          "1. Caseous necrosis :- Structureless material with a surrounding cellular rim.",
          "2. Fat necrosis :- Ghost outlines of adipocytes and purple-blue calcium deposits.",
          "3. Fibrinoid necrosis :- Intensely pink material in a vessel wall, around its lumen.",
        ], 2172, 724, [[20, 49], [53, 41], [84, 25]]),
      ],
    },
    {
      id: "gangrene", title: "Gangrenous necrosis",
      blocks: [
        points(null,
          "Gangrene is a clinical or gross term. A black, ischemic limb segment often shows coagulative necrosis across multiple layers. This is dry gangrene.",
          "When infection supervenes, additional enzymatic digestion makes the tissue moist and swollen. This is wet gangrene.",
          "Gas gangrene is a distinct, rapidly progressive form of infectious myonecrosis. Necrosis pattern and gas alone do not identify the organism."),
        table(["Feature", "Necrosis", "Apoptosis"], [
          ["Cells", "Often groups of injured cells swell and break down.", "Usually individual cells shrink and fragment."],
          ["Membrane", "Loss of integrity lets intracellular contents leak.", "Membrane-bound fragments are removed by phagocytes."],
          ["Inflammation", "Usually present around dead tissue.", "Little inflammation when fragments are cleared promptly."],
        ]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Pattern", "Recognition clue", "Example"], [
        ["Coagulative", "Pink anucleate cells with preserved outlines.", "Renal infarct."],
        ["Liquefactive", "Tissue architecture dissolves.", "Brain infarct or bacterial abscess."],
        ["Caseous", "Granular acellular debris within a granuloma.", "Tuberculosis."],
        ["Fat", "Dead adipocytes, often with chalky calcium soaps in pancreatic injury.", "Acute pancreatitis."],
        ["Fibrinoid", "Bright pink injury to a vessel wall.", "Polyarteritis nodosa."],
        ["Gangrenous", "Grossly dead tissue. Dry is mainly ischemic. Wet adds infection.", "Ischemic or infected foot."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 2", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["Robbins Basic Pathology, 10th ed. :- Morphologic patterns of necrosis", "https://studylib.net/doc/27847299/robbins-basic-pathology-10th-edition"],
    ["StatPearls :- Liquefactive necrosis", "https://www.ncbi.nlm.nih.gov/books/NBK430935/"],
  ],
};
