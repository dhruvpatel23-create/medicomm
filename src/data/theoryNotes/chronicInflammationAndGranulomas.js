import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Chronic inflammation and granulomas",
  definition: [
    "Chronic inflammation is a prolonged response in which active inflammation, tissue injury, and attempts at repair can occur together.",
    "A granuloma is an organised collection of activated macrophages, often with an epithelioid appearance. The collection may contain multinucleated giant cells and a surrounding lymphocyte cuff.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Diffuse chronic inflammation", types: [
      ["Mononuclear infiltrate", "Macrophages, lymphocytes and plasma cells are distributed through the involved tissue."],
    ] },
    { group: "Granulomatous inflammation", types: [
      ["Immune granuloma", "A persistent antigen drives a T-cell–macrophage response. The centre may be necrotising or non-necrotising."],
      ["Foreign-body granuloma", "Macrophages and giant cells collect next to persistent material that is difficult to ingest."],
    ] },
  ],
  highlightTerms: [
    "macrophages", "lymphocytes", "plasma cells", "angiogenesis", "fibrosis", "epithelioid macrophages", "granuloma",
    "granulation tissue", "caseous necrosis", "IL-12", "Th1", "IFN-γ", "TNF", "TGF-β", "foreign-body granuloma",
    "Langhans giant cell", "foreign-body giant cell", "Touton giant cell", "non-necrotising", "necrotising",
  ],
  sections: [
    {
      id: "chronic-response", title: "Chronic inflammation and its causes",
      blocks: [
        table(["Cause", "Example and reason the response persists"], [
          ["Persistent infection", "Tuberculosis can provoke an ongoing cell-mediated response to persistent antigen."],
          ["Immune-mediated disease", "Repeated activation by self antigens can sustain inflammation in rheumatoid arthritis."],
          ["Prolonged exposure to injurious material", "Inhaled silica is poorly cleared and can cause ongoing macrophage activation and fibrosis."],
        ]),
        flow("Mechanism :- Persistent injury, inflammation, and repair",
          ["The stimulus persists or repeatedly recurs", "The tissue continues to receive danger signals or to encounter antigen."],
          ["Mononuclear cells accumulate and sustain the response", "Chemokines recruit monocytes and lymphocytes. Tissue macrophages and antigen-activated lymphocytes release signals that sustain one another."],
          ["Inflammation damages tissue", "Macrophage oxidants, enzymes, and cytokines can injure host structures alongside the original cause."],
          ["Repair accompanies ongoing injury", "Growth factors induce angiogenesis and activate fibroblasts. Continued matrix deposition can produce fibrosis and impair organ function."]),
        table(["Cell or programme", "Major contribution"], [
          ["Classically activated macrophage", "Signals such as IFN-γ and microbial products favour microbial killing and release of inflammatory mediators."],
          ["Repair-associated macrophage", "Signals such as IL-4 and IL-13 favour repair programmes. Macrophage growth factors, including TGF-β, can support matrix deposition and fibrosis."],
          ["T and B lymphocytes", "T cells regulate or execute cellular responses. Activated B cells can differentiate into antibody-producing plasma cells."],
          ["Eosinophil", "Can be prominent when chronic inflammation reflects an allergic response or certain parasitic infections."],
        ]),
        points("How to recognise the pattern",
          "Look for mononuclear inflammation, injury to normal tissue, and repair with small vessels or fibrosis. Neutrophils can coexist during an acute flare or in a chronically active lesion.",
          "Macrophage activation states can overlap. The classical and repair-associated descriptions identify common responses to different signals."),
      ],
    },
    {
      id: "immune-granuloma", title: "Immune granuloma formation",
      blocks: [
        flow("Mechanism :- Persistent antigen to organised granuloma",
          ["Macrophages and dendritic cells encounter a persistent antigen", "Antigen presentation and cytokines such as IL-12 can drive a CD4-positive T-cell response towards the Th1 pattern."],
          ["Th1 cells activate macrophages", "Th1-derived IFN-γ promotes macrophage activation. Activated macrophages and neighbouring cells release cytokines, including TNF, that help recruit cells and sustain the granuloma."],
          ["Macrophages form a compact aggregate", "Many become epithelioid macrophages with abundant pink cytoplasm. Some fuse into multinucleated giant cells. Lymphocytes often form a cuff."],
          ["The lesion may persist, undergo necrosis, or scar", "Some granulomas contain central caseous necrosis. Persistent inflammation can stimulate an outer fibrous rim and eventually leave scarring."]),
        illustration("granuloma-necrotising-histology", "H&E-style diagram of a necrotising granuloma showing central caseous material, epithelioid macrophages, a peripheral lymphocyte cuff, and a Langhans-type giant cell.", [
          "1. Caseous necrosis :- Pink granular material without intact cells at the centre.",
          "2. Epithelioid macrophages :- Pale pink activated macrophages around the necrotic centre.",
          "3. Langhans giant cell :- Multiple nuclei at the periphery of one large cell.",
          "4. Lymphocyte cuff :- Small, densely stained lymphocyte nuclei around the aggregate.",
        ], 1536, 1024, [[44, 54], [24, 33], [78, 27], [12, 15]]),
      ],
    },
    {
      id: "foreign-body", title: "Foreign-body granulomas and the differential",
      blocks: [
        flow("Mechanism :- Persistent material to foreign-body reaction",
          ["Material remains in the tissue", "For example, a retained suture can be too large or resistant for a single macrophage to clear."],
          ["Macrophages adhere to and surround the material", "Persistent local stimulation recruits additional macrophages. Some fuse into foreign-body giant cells at the material's surface."],
          ["The reaction can persist as long as the material remains", "The tissue may develop a fibrous rim. Some particles can be detected by examining tissue with polarised light."]),
        table(["Pattern", "Typical appearances and examples"], [
          ["Necrotising immune granuloma", "An acellular centre surrounded by epithelioid macrophages. Caseous necrosis classically suggests tuberculosis. Some fungal infections can produce a similar pattern."],
          ["Non-necrotising immune granuloma", "An epithelioid aggregate with preserved central cells. Sarcoidosis often has compact granulomas with a sparse lymphocytic cuff. Crohn disease can also show non-necrotising granulomas."],
          ["Foreign-body granuloma", "Giant cells and macrophages abut identifiable foreign material, for example a suture. The degree of lymphocytic inflammation varies."],
        ]),
        points("How to interpret a granuloma",
          "Recognise the pattern, look for any foreign material, and interpret the tissue findings with the organ, exposure history, and relevant diagnostic results. Necrosis and giant-cell shape narrow the differential but do not establish an individual cause."),
      ],
    },
    {
      id: "giant-cells", title: "Multinucleated giant cells",
      blocks: [
        points("How giant cells form",
          "Macrophages can fuse in the tissue, creating one large cell with many nuclei. Local cytokines and the type of stimulus influence the pattern."),
        illustration("giant-cell-types-comparison", "Side-by-side teaching illustration of a Langhans giant cell with a peripheral crescent of nuclei, a foreign-body giant cell with scattered nuclei, and a Touton giant cell with an inner ring of nuclei and a foamy outer rim.", [
          "1. Langhans :- Nuclei form a crescent or horseshoe near the cell margin.",
          "2. Foreign body :- Nuclei are scattered throughout the cytoplasm.",
          "3. Touton :- A ring of nuclei separates the solid pink centre from the pale, foamy outer cytoplasm.",
        ], 1536, 1024, [[16, 54], [51, 69], [84, 47]]),
        table(["Type", "Nuclear arrangement and association"], [
          ["Langhans giant cell", "Nuclei lie mainly at the periphery, often in an arc or horseshoe. Seen in several immune granulomas, including tuberculosis."],
          ["Foreign-body giant cell", "Nuclei are usually scattered through the cytoplasm, often close to an indigestible particle."],
          ["Touton giant cell", "A ring of nuclei separates central eosinophilic cytoplasm from peripheral foamy cytoplasm. Typical of some lipid-rich lesions such as xanthogranulomas."],
        ]),
        points("Granuloma versus granulation tissue",
          "A granuloma is an organised macrophage aggregate in chronic inflammation. Granulation tissue is a repair bed of new capillaries, fibroblasts, and loose extracellular matrix."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What defines chronic inflammation?", "Mononuclear inflammation with ongoing tissue injury and concurrent repair."],
        ["How does an immune granuloma form?", "Persistent antigen → antigen presentation and IL-12 → Th1 response → IFN-γ activates macrophages → epithelioid aggregate, with TNF supporting recruitment and maintenance."],
        ["How does a foreign-body granuloma form?", "Persistent material → adherent macrophages → macrophage fusion and a local giant-cell reaction."],
        ["What are the classic giant-cell patterns?", "Langhans :- peripheral arc. Foreign body :- scattered nuclei. Touton :- ring of nuclei and peripheral foamy cytoplasm."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Chronic and granulomatous inflammation", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Non-Neoplastic Histiocytic and Dendritic Cell Disorders in Lymph Nodes :- Granulomatous inflammation", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5803315/"],
    ["American Journal of Pathology :- Multinucleated giant cells", "https://ajp.amjpathol.org/article/S0002-9440%2818%2930004-X/fulltext"],
  ],
};
