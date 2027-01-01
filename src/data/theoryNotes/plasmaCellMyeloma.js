import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Plasma cell myeloma",
  definition: [
    "Multiple myeloma is a malignant clonal proliferation of plasma cells, usually in bone marrow. The clone can produce a monoclonal immunoglobulin or free light chains and cause organ injury.",
    "Active myeloma is distinguished from asymptomatic precursor disorders by defined myeloma-defining events.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Precursor plasma-cell disorders", types: [
      ["MGUS", "Small monoclonal clone without attributable myeloma-defining organ damage."],
      ["Smouldering myeloma", "Larger clonal burden without a myeloma-defining event."],
    ] },
    { group: "Plasma-cell malignancies", types: [
      ["Active multiple myeloma", "Clonal plasma-cell disease with a myeloma-defining event."],
      ["Solitary plasmacytoma", "Localised clonal plasma-cell lesion with careful assessment for systemic disease."],
    ] },
  ],
  highlightTerms: ["monoclonal protein", "RANKL", "osteolysis", "rouleaux", "Bence Jones protein", "cast nephropathy", "CD138", "light-chain restriction", "SLiM-CRAB", "free light chains", "amyloidosis"],
  sections: [
    { id: "pathogenesis", title: "Pathogenesis and effects on organs", blocks: [
      points("Epidemiology and etiology", "Usually older adults; arises through a precursor clone, commonly MGUS.",
        "Precise cause usually unknown.",
        "Progression :- genetic instability, marrow microenvironment and additional oncogenic changes."),
      table(["Molecular abnormality", "Pathogenic relevance"], [
        ["t(11;14)", "IGH enhancer deregulates CCND1 (cyclin D1)."], ["t(4;14)", "Deregulation of NSD2 and often FGFR3; an important adverse-risk abnormality."], ["t(14;16)", "IGH-associated MAF deregulation; associated with adverse risk."], ["Hyperdiploid myeloma", "Multiple trisomies, especially odd-numbered chromosomes; a major initiating pattern."], ["del(17p) / TP53 alteration and 1q gain", "Associated with higher-risk disease, depending on clone and combination of abnormalities."],
      ]),
      flow("Mechanism :- Clonal plasma-cell expansion",
        ["Plasma-cell precursor acquires genetic changes", "Common initiating patterns include immunoglobulin heavy-chain translocations or hyperdiploidy. Additional changes support tumour progression."],
        ["The marrow microenvironment supports survival", "Interactions with stromal cells and cytokine signalling support growth and resistance to death."],
        ["Monoclonal protein and marrow expansion cause injury", "Normal haematopoiesis and antibody production are suppressed. Excess light chains can injure kidneys, while altered bone turnover causes osteolytic lesions."]),
      flow("Mechanism :- Bone destruction",
        ["Osteoclast activity increases", "Tumour-associated signals, including an increased RANKL-driven stimulus, favour osteoclast formation."],
        ["Bone formation also decreases", "Suppression of osteoblast differentiation impairs repair of resorbed bone."],
        ["Lytic lesions develop", "Bone becomes painful and weaker. Calcium release contributes to hypercalcaemia."]),
      table(["Clinical finding", "Pathological basis"], [
        ["Bone pain, fractures", "Focal lytic bone destruction."],
        ["Renal injury", ["Free light chains may form obstructing casts with uromodulin in distal tubules","other forms of monoclonal deposition, dehydration and hypercalcaemia can contribute"]],
        ["Anemia and infections", "Marrow involvement impairs erythropoiesis. Suppressed normal immunoglobulin production predisposes to infection."],
        ["AL amyloidosis", "Misfolded monoclonal light chains can form extracellular fibrils in susceptible organs."],
        ["Hyperviscosity", "Very high paraprotein concentrations can increase serum viscosity, causing visual disturbance, bleeding or neurological symptoms, particularly with some IgA proteins."],
        ["Hypercalcaemia", ["Osteoclast-mediated resorption releases calcium","severe elevations may cause polyuria, dehydration, constipation and confusion"]],
      ]),
      flow("Mechanism :- Myeloma kidney (cast nephropathy)", ["Clonal light-chain production exceeds proximal tubular reabsorptive capacity", "Filtered free light chains reach distal nephron in excess."], ["Light chains interact with uromodulin", "Brittle obstructing casts form, promoting tubular injury and a giant-cell inflammatory reaction."], ["Tubular damage reduces renal function", "Hypercalcaemia, dehydration and nephrotoxins can aggravate kidney injury. AL amyloidosis and monoclonal immunoglobulin deposition disease are distinct renal patterns."]),
    ] },
    { id: "morphology", title: "Morphology and laboratory investigations", blocks: [
      illustration("myeloma-marrow-and-bone", "Paired teaching illustration showing plasma cells with eccentric nuclei and perinuclear clearing, and a skull with round punched-out lytic lesions.", [
        "1. Plasma cell :- Eccentric clock-face nucleus and pale perinuclear hof.",
        "2. Punched-out lesion :- A discrete lucency in the skull.",
      ], 1536, 1024, [[24, 43], [85, 19]]),
      table(["Test", "Expected finding or purpose"], [
        ["CBC and film", "Often normocytic anemia. Excess serum protein may produce rouleaux."],
        ["Marrow examination", ["Clonal plasma-cell infiltration","CD138 and CD38 identify plasma cells","kappa/lambda restriction supports clonality","Cytogenetic testing provides prognostic information"]],
        ["Protein studies", ["Serum electrophoresis may show an M spike","Immunofixation identifies its type","Serum free light chains and urine studies help identify light-chain disease (Bence Jones protein)"]],
        ["Organ assessment", "Measure calcium, creatinine, haemoglobin, and use appropriate whole-body imaging to detect bone or marrow lesions."],
      ]),
      table(["Morphological or laboratory feature", "Details"], [
        ["Gross bone lesions", ["Multiple sharply demarcated punched-out defects in skull, vertebrae, ribs and pelvis","pathological fractures and vertebral collapse may occur"]], ["Marrow", ["Interstitial clusters or sheets of plasma cells with eccentric nuclei, coarse clock-face chromatin, basophilic cytoplasm and pale perinuclear Golgi zone","Immature plasmablasts may have large nuclei and prominent nucleoli"]], ["Immunoglobulin inclusions", ["Russell bodies are cytoplasmic immunoglobulin accumulations","Mott cells contain multiple Russell bodies","Dutcher bodies appear as intranuclear immunoglobulin pseudoinclusions"]], ["Peripheral smear and ESR", ["Rouleaux resembles stacks of coins because excess protein reduces repulsion between red cells","ESR may rise markedly","normocytic normochromic anemia is common"]], ["Paraprotein types", ["IgG predominates (about 50–55%), followed by IgA (around 20%)","light-chain disease and rarer IgD/IgM/IgE or nonsecretory presentations occur"]], ["Bence Jones proteins", ["Monoclonal free light chains in urine","Historically they precipitate on heating at approximately 40–60°C, dissolve near boiling and reappear on cooling","Modern diagnosis uses immunofixation and free light-chain assays"]],
      ]),
    ] },
    { id: "criteria", title: "Diagnosis :- IMWG SLiM-CRAB criteria", blocks: [
      points("Entry requirement", "At least 10% clonal marrow plasma cells or biopsy-proven plasmacytoma, plus at least one attributable myeloma-defining event."),
      table(["Event", "Criterion"], [
        ["S", "At least 60% clonal marrow plasma cells."],
        ["Li", "Involved/uninvolved serum free light-chain ratio at least 100, with involved chain at least 100 mg/L."],
        ["M", "More than one MRI focal lesion, each at least 5 mm."],
        ["C", "Calcium above 11 mg/dL or more than 1 mg/dL above the upper reference limit."],
        ["R", "Creatinine clearance below 40 mL/min or serum creatinine above 2 mg/dL."],
        ["A", "Haemoglobin below 10 g/dL or more than 2 g/dL below the lower reference limit."],
        ["B", ["One or more osteolytic bone lesions on appropriate imaging","If marrow clonal plasma cells are below 10%, more than one bone lesion is required to distinguish myeloma from solitary plasmacytoma with minimal marrow involvement"]],
      ]),
      points("Precursor disorders", "MGUS :- marrow plasma cells <10%, serum M protein <3 g/dL, no attributable organ injury.",
        "Smouldering myeloma :- ≥10% but <60% clonal marrow plasma cells or larger M protein burden, without myeloma-defining events."),
    ] },
    { id: "management", title: "Management and follow-up", blocks: [
      flow("Clinical sequence",
        ["Identify urgent complications", "Assess kidney injury, hypercalcaemia, infection, fracture or suspected cord compression and address immediately."],
        ["Confirm active disease and risk", "Integrate marrow findings, cytogenetics, protein studies and imaging."],
        ["Select systemic treatment", "Myeloma-directed combination therapy and autologous stem-cell transplantation in eligible patients are established approaches. Maintenance and supportive bone and infection care depend on risk and treatment."],
        ["Measure response and monitor complications", "Follow monoclonal protein or free light chains, marrow and imaging when indicated, along with renal function, calcium and blood counts."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Remember"], [
      ["Mechanism", "Clonal plasma cells → monoclonal protein, marrow failure and osteoclast-driven bone destruction."],
      ["Morphology", "Eccentric nuclei, basophilic cytoplasm and perinuclear hof. Punched-out lytic lesions."],
      ["Diagnosis", "Clonal marrow plasma cells/plasmacytoma plus a SLiM or attributable CRAB event."],
      ["Management", "Treat urgent organ injury, define risk and transplant eligibility, begin appropriate systemic therapy and monitor response."],
    ])] },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Plasma Cell Neoplasms", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["IMWG diagnostic criteria", "https://www.myeloma.org/international-myeloma-working-group-imwg-criteria-diagnosis-multiple-myeloma"],
    ["NCI PDQ :- Plasma Cell Neoplasms", "https://www.cancer.gov/types/myeloma/hp/myeloma-treatment-pdq"],
    ["Merck Manual :- Multiple myeloma", "https://www.merckmanuals.com/professional/hematology/plasma-cell-disorders/multiple-myeloma"],
  ],
};
