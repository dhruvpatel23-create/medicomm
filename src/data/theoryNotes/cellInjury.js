import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Cell injury",
  definition: [
    "Cell injury occurs when a harmful stimulus is too severe for a cell to maintain normal function or adapt.",
    "A brief or mild injury may be reversible. Severe or persistent injury can become irreversible and lead to cell death.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Reversible injury", types: [["Cellular swelling", "Failure of ion pumps causes water to enter the cell."], ["Fatty change", "Triglycerides accumulate, especially in the liver."]] },
    { group: "Irreversible injury", types: [["Necrosis", "Membrane rupture releases cell contents and causes inflammation."], ["Apoptosis", "Regulated cell death removes cells in membrane-bound fragments."]] },
  ],
  highlightTerms: [
    "cellular swelling", "fatty change", "hypoxia", "ischemia", "ATP depletion", "oxidative phosphorylation",
    "Na⁺/K⁺ pump", "reactive oxygen species", "reperfusion injury", "mitochondrial permeability transition",
    "calcium", "lipid peroxidation", "cytochrome c", "lysosomal enzymes", "pyknosis", "karyorrhexis", "karyolysis",
    "superoxide dismutase", "catalase", "glutathione peroxidase", "reduced glutathione", "NADPH", "vitamin E", "vitamin C",
    "necrosis", "apoptosis", "caspases", "membrane rupture",
  ],
  sections: [
    {
      id: "causes", title: "Causes of cell injury",
      blocks: [
        table(["Cause", "What injures the cell", "Example"], [
          ["Oxygen deprivation", "Hypoxia is too little oxygen. Ischemia is inadequate blood flow, so oxygen and nutrient delivery fall and waste removal slows.", "Arterial thrombosis causes ischemia. Severe anemia, carbon monoxide exposure, and respiratory failure can cause hypoxia."],
          ["Physical agents", "Energy or mechanical force damages cells.", "Trauma, heat, cold, radiation, electricity, and sudden pressure changes."],
          ["Chemicals and drugs", "The substance or a reactive metabolite damages a cell component.", "Cyanide inhibits mitochondrial respiration. A toxic paracetamol metabolite injures hepatocytes in overdose."],
          ["Infectious agents", "Organisms or the host response injure tissue.", "Viral cytopathic injury and bacterial toxin-mediated injury."],
          ["Immune reactions", "Immune responses damage self tissue or cause excessive inflammation.", "Autoimmune tissue injury and severe hypersensitivity reactions."],
          ["Genetic abnormalities", "A mutation alters a protein or cellular pathway.", "Sickling damages red cells. Misfolded proteins can accumulate inside cells."],
          ["Nutritional imbalance", "A deficiency or an excess interferes with normal cell function.", "Protein-energy malnutrition, vitamin deficiency, or excess nutrient supply in obesity."],
        ]),
        points("Why the same injury has different effects",
          "Outcome depends on the type, severity, and duration of the insult and on the cell's energy needs, blood supply, and ability to adapt.",
          "Example :- Neurons are especially sensitive to severe ischemia. Fibroblasts tolerate loss of oxygen for longer."),
      ],
    },
    {
      id: "mechanisms", title: "Mechanisms of cell injury",
      blocks: [
        flow("Mechanism :- Ischemia and ATP depletion",
          ["Blood supply falls", "Less oxygen reaches the mitochondria, so oxidative phosphorylation slows."],
          ["ATP depletion", "The Na⁺/K⁺ pump fails. Sodium and water enter the cell, causing cellular swelling."],
          ["Anaerobic glycolysis increases", "Glycogen is used up, lactate rises, and the falling pH causes chromatin clumping."],
          ["Protein synthesis falls", "Ribosomes detach from rough endoplasmic reticulum. The cell may recover if perfusion returns in time."],
          ["Prolonged ischemia causes irreversible injury", "Mitochondria cannot restore ATP production. Severe membrane damage completes the transition to cell death."]),
        table(["Main mechanism", "What happens"], [
          ["Mitochondrial damage", "The mitochondrial permeability transition collapses the energy gradient and reduces ATP. Leakage of cytochrome c from the outer mitochondrial membrane can activate apoptosis."],
          ["Excess cytosolic calcium", "Calcium activates phospholipases, proteases, endonucleases, and ATPases. These damage membranes, the cytoskeleton, and DNA, and consume ATP."],
          ["Oxidative stress", "Reactive oxygen species damage lipids, proteins, and DNA. Membrane lipid peroxidation makes membranes leaky."],
          ["Membrane damage", "Plasma membrane damage allows ion imbalance and leakage. Mitochondrial membrane damage reduces ATP. Lysosomal leakage releases enzymes that digest cell components."],
          ["DNA or protein damage", "DNA damage or accumulated misfolded proteins can activate stress responses. If repair fails, the cell may undergo apoptosis."],
        ]),
        points("Why reperfusion can add injury",
          "Restoring blood flow can save viable tissue. In some already injured cells, reoxygenation adds oxidative stress and calcium overload.",
          "Inflammatory cells and complement can add further damage. This is called ischemia–reperfusion injury."),
      ],
    },
    {
      id: "antioxidants", title: "Reactive oxygen species and antioxidants",
      blocks: [
        points("Reactive oxygen species (ROS)",
          "Important examples :- Superoxide, hydrogen peroxide, and the hydroxyl radical. Hydrogen peroxide is reactive but is not itself a free radical.",
          "Sources include mitochondrial respiration, inflammation, radiation, and metabolism of some chemicals. Iron can convert hydrogen peroxide into highly reactive hydroxyl radicals.",
          "Main targets :- Membrane lipids undergo lipid peroxidation, proteins lose function, and DNA can develop strand breaks and base damage."),
        table(["Type of defence", "Examples and action"], [
          ["Enzymatic antioxidants", "Superoxide dismutase converts superoxide to hydrogen peroxide. Catalase breaks hydrogen peroxide down to water and oxygen. Glutathione peroxidase reduces hydrogen peroxide and lipid peroxides using reduced glutathione."],
          ["Non-enzymatic antioxidants", "Reduced glutathione protects intracellular proteins and supplies glutathione peroxidase. Vitamin E interrupts lipid peroxidation in membranes. Vitamin C acts mainly in aqueous compartments. Vitamin A and carotenoids can also help limit oxidation."],
          ["Metal-binding proteins", "Transferrin and ferritin bind iron, and ceruloplasmin handles copper and aids iron handling. Limiting free transition metals reduces free-radical formation."],
        ]),
        flow("Mechanism :- Glutathione protection",
          ["Peroxide is present", "Glutathione peroxidase reduces it using reduced glutathione (GSH)."],
          ["Glutathione is oxidised", "Glutathione reductase uses NADPH to regenerate GSH."],
          ["The antioxidant cycle continues", "The pentose phosphate pathway supplies NADPH. Red cells depend on this pathway to resist oxidant injury."]),
      ],
    },
    {
      id: "morphology", title: "Reversible and irreversible injury",
      blocks: [
        points("Reversible injury",
          "Cellular swelling is an early change. Fluid can accumulate in dilated endoplasmic reticulum, producing hydropic change.",
          "Other findings :- Membrane blebs, loss of microvilli, mitochondrial swelling, ribosome detachment, and chromatin clumping.",
          "Fatty change can accompany reversible injury, especially in hepatocytes. Mild injury may stop cell function before the cell dies."),
        points("Irreversible injury",
          "Two key changes :- Mitochondria cannot restore ATP generation, and membranes are severely damaged.",
          "Findings include plasma membrane breaks, marked mitochondrial swelling with dense deposits, and lysosomal leakage.",
          "In necrosis, nuclei may shrink and darken (pyknosis), fragment (karyorrhexis), or fade as DNA is digested (karyolysis)."),
        illustration("cell-injury-comparison", "Two epithelial cells comparing reversible swelling with severe injury and disrupted membranes.", [
          "1. Reversible injury :- Swollen cell with dilated endoplasmic reticulum and an intact cell outline.",
          "2. Irreversible injury :- Severe mitochondrial swelling with a dense deposit.",
          "3. Irreversible injury :- Break in the plasma membrane.",
        ], 1536, 1024, [[35, 19], [87, 60], [94, 19]]),
        table(["Feature", "Reversible", "Irreversible"], [
          ["ATP production", "Reduced, with recovery possible when the cause is removed.", "Mitochondrial energy production cannot recover."],
          ["Plasma membrane", "Blebs or loss of microvilli. The barrier is still broadly intact.", "Severe damage or rupture in necrosis. Cell contents can leak out."],
          ["Nucleus", "Chromatin may clump.", "Pyknosis, karyorrhexis, or karyolysis in necrosis."],
          ["Outcome", "Cell survives and can regain function.", "Cell death. In necrosis, nearby tissue develops an inflammatory response."],
        ]),
        points("How necrosis differs from apoptosis",
          "Necrosis :- Cells typically swell, membranes rupture, and leaked contents trigger inflammation.",
          "Apoptosis :- Cells shrink, chromatin condenses, and caspases help form membrane-bound fragments. Phagocytes usually clear them with little inflammation. Apoptosis also occurs normally during development and tissue turnover."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["Causes", "Oxygen deprivation, physical agents, chemicals, infections, immune reactions, genetic abnormalities, and nutritional imbalances."],
        ["First change in ATP depletion", "Ion pump failure causes sodium and water entry, then cellular swelling."],
        ["Key antioxidant enzymes", "Superoxide dismutase handles superoxide. Catalase and glutathione peroxidase handle peroxides."],
        ["Irreversibility", "Failure to restore mitochondrial energy production and severe membrane damage."],
        ["Nuclear changes in necrosis", "Pyknosis :- Shrinkage. Karyorrhexis :- Fragmentation. Karyolysis :- Fading."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 2", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["RCPA Basic Pathological Sciences syllabus :- Cell injury, cell death, and adaptations", "https://www.rcpa.edu.au/getattachment/44cd4d78-c296-4445-b434-8b3aaafc33ae/Basic-Pathological-Sciences-Syllabus.aspx"],
    ["Robbins Basic Pathology, 10th ed. :- Cell injury and adaptation chapter", "https://studylib.net/doc/27847299/robbins-basic-pathology-10th-edition"],
  ],
};
