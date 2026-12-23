import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Apoptosis",
  definition: [
    "Apoptosis is regulated cell death in which activated proteases dismantle a cell. The cell shrinks and breaks into membrane-bound apoptotic bodies that are cleared by phagocytes.",
    "It removes individual cells during normal development and tissue turnover. It also removes cells damaged beyond repair. Prompt clearance usually produces little surrounding inflammation.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Intrinsic (mitochondrial) pathway", types: [
      ["Internal stress or loss of survival signals", "Mitochondria release cytochrome c, leading to activation of caspase-9."],
    ] },
    { group: "Extrinsic (death receptor) pathway", types: [
      ["Death ligand binds a surface receptor", "Fas signalling assembles a receptor complex that activates caspase-8."],
    ] },
  ],
  highlightTerms: [
    "apoptotic bodies", "caspases", "caspase-3", "caspase-6", "caspase-7", "caspase-8", "caspase-9",
    "chromatin condensation", "membrane blebbing", "phosphatidylserine", "efferocytosis", "BH3-only proteins",
    "BAX", "BAK", "BCL-2", "BCL-XL", "cytochrome c", "APAF-1", "apoptosome", "Fas", "Fas ligand",
    "FADD", "DISC", "BID", "p53", "granzyme B", "perforin",
  ],
  sections: [
    {
      id: "settings", title: "When apoptosis occurs",
      blocks: [
        table(["Physiological setting", "Why the cell is removed"], [
          ["Embryogenesis", "Removes interdigital cells as individual digits form."],
          ["Hormone-dependent involution", "Withdrawal of hormonal support contributes to endometrial breakdown during menstruation and breast involution after weaning."],
          ["Tissue turnover", "Removes senescent cells and helps match cell number to the needs of a renewing epithelium."],
          ["Immune regulation", "Eliminates many self-reactive lymphocytes and removes excess activated lymphocytes after an immune response."],
        ]),
        points("Pathological settings",
          "Irreparable DNA damage, for example after radiation or a cytotoxic insult, can activate p53-dependent apoptosis.",
          "Accumulation of misfolded proteins causes endoplasmic reticulum stress. Persistent stress can activate the mitochondrial pathway.",
          "Cytotoxic lymphocytes can induce apoptosis in infected or tumour cells. Apoptotic hepatocytes in viral hepatitis may appear as rounded eosinophilic acidophil bodies."),
      ],
    },
    {
      id: "intrinsic", title: "Intrinsic pathway",
      blocks: [
        flow("Mechanism :- Mitochondrial stress to caspase-9",
          ["Internal injury or survival factor withdrawal", "DNA damage, unresolved protein-folding stress, or loss of growth signals activates BH3-only proteins."],
          ["BAX and BAK become active", "BH3-only proteins relieve inhibition by pro-survival proteins such as BCL-2 and BCL-XL. Some also help activate BAX or BAK directly."],
          ["The outer mitochondrial membrane becomes permeable", "BAX and BAK oligomerise, allowing cytochrome c to enter the cytosol."],
          ["The apoptosome assembles", "Cytochrome c binds APAF-1. The assembled complex recruits and activates procaspase-9."],
          ["The execution phase begins", "Caspase-9 activates executioner caspases, especially caspase-3 and caspase-7."]),
        points("Applied example :- Follicular lymphoma",
          "The characteristic t(14;18) rearrangement in many follicular lymphomas increases BCL-2 expression. Increased cell survival helps the tumour cell population accumulate."),
      ],
    },
    {
      id: "extrinsic", title: "Extrinsic pathway",
      blocks: [
        flow("Mechanism :- Fas signalling to caspase-8",
          ["Fas ligand binds Fas on the target cell", "Activated lymphocytes can express Fas ligand, which clusters Fas receptors on susceptible cells."],
          ["The death-inducing signalling complex assembles", "The adaptor FADD recruits procaspase-8 at the activated receptor. This assembly is called the DISC."],
          ["Caspase-8 activates the execution machinery", "Active caspase-8 cleaves executioner procaspases. It can also cleave BID, linking the receptor signal to mitochondrial amplification."]),
        points("Cytotoxic lymphocyte pathway",
          "Cytotoxic T cells and natural killer cells can release perforin and granzymes. Perforin facilitates granzyme entry. Granzyme B activates execution machinery and can also engage the mitochondrial pathway."),
      ],
    },
    {
      id: "execution", title: "Execution and clearance",
      blocks: [
        flow("Mechanism :- Caspase activation to phagocytosis",
          ["Executioner caspases cleave key proteins", "Caspases such as 3, 6 and 7 dismantle structural and nuclear proteins. Caspase-3 also releases a DNA-cleaving nuclease from its inhibitor."],
          ["The cell shrinks and fragments", "Chromatin condenses against the nuclear membrane, the nucleus fragments, and membrane blebbing produces apoptotic bodies."],
          ["Phagocytes recognise the fragments", "Phosphatidylserine appears on the outer membrane leaflet and helps mark the cell or fragments for uptake."],
          ["Clearance limits inflammation", "Macrophages or neighbouring cells engulf the membrane-bound material. This clearance is called efferocytosis."]),
        illustration("apoptosis-morphology", "Teaching illustration with a shrunken apoptotic epithelial cell at left, membrane-bound apoptotic bodies at right, and a macrophage engulfing one body.", [
          "1. Apoptotic cell :- Shrunken cell with dense, peripheral chromatin.",
          "2. Apoptotic body :- A membrane-bound fragment containing condensed nuclear material.",
          "3. Macrophage :- Engulfing one of the apoptotic bodies.",
        ], 1536, 1024, [[22, 52], [69, 63], [84, 27]]),
      ],
    },
    {
      id: "revision", title: "Apoptosis and necrosis at a glance",
      blocks: [
        table(["Feature", "Apoptosis", "Typical necrosis"], [
          ["Distribution", "Usually individual cells or small groups.", "Often a contiguous group of injured cells."],
          ["Cell size", "Shrinks, with dense eosinophilic cytoplasm.", "Often swells early, then breaks down."],
          ["Nucleus", "Chromatin condenses and fragments.", "Pyknosis, fragmentation or nuclear fading may occur."],
          ["Plasma membrane", "Contains the fragments in apoptotic bodies during orderly clearance.", "Breaks down and releases cellular contents."],
          ["Inflammation", "Usually minimal with prompt clearance.", "Typically present around the injured tissue."],
        ]),
        table(["Mechanism", "Recall"], [
          ["Intrinsic", "BH3-only proteins → BAX/BAK → cytochrome c and APAF-1 → caspase-9."],
          ["Extrinsic", "Fas → FADD and DISC → caspase-8."],
          ["Shared execution", "Executioner caspases → cell fragmentation → phagocytic clearance."],
        ]),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Cell Injury, Cell Death, and Adaptations", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Molecular Biology of the Cell :- Programmed Cell Death (Apoptosis)", "https://www.ncbi.nlm.nih.gov/books/NBK26873/"],
    ["The Cell :- Regulation of Programmed Cell Death", "https://www.ncbi.nlm.nih.gov/books/NBK9922/"],
  ],
};
