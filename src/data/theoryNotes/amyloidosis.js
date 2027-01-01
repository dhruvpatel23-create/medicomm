import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Amyloidosis",
  definition: [
    "Amyloidosis is a group of disorders in which misfolded proteins accumulate extracellularly as insoluble amyloid fibrils. Deposition can affect multiple organs or remain localised.",
    "Different precursor proteins form fibrils with a shared cross-β-sheet structure. The precursor determines which organs are affected and which treatment is appropriate.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Systemic amyloidosis", types: [
      ["AL", "Immunoglobulin light chain, produced by a plasma-cell clone."],
      ["AA", "Serum amyloid A-derived fibrils, associated with sustained inflammation."],
      ["ATTR", "Hereditary variant or wild-type transthyretin."],
      ["Aβ₂M", "β₂-microglobulin retained during long-term renal replacement therapy, chiefly affecting osteoarticular sites."],
    ] },
    { group: "Localised amyloid", types: [
      ["Aβ", "Cerebral plaques and vessel deposits in Alzheimer disease-related pathology."],
      ["AIAPP (amylin)", "Pancreatic islet deposits in type 2 diabetes."],
      ["ACal", "Calcitonin-derived amyloid in the stroma of medullary thyroid carcinoma."],
    ] },
  ],
  highlightTerms: ["cross-β-sheet", "Congo red", "apple-green birefringence", "AL", "AA", "ATTR", "serum amyloid A", "light chain", "sago spleen", "lardaceous spleen", "mass spectrometry", "nephrotic syndrome"],
  sections: [
    {
      id: "pathogenesis", title: "Pathogenesis :- From precursor protein to organ injury",
      blocks: [
        points("Biochemical composition", "Fibrillar protein forms the bulk of amyloid.",
        "Nonfibrillar components :- serum amyloid P, glycosaminoglycans and extracellular matrix proteins.",
        "Cross-β-sheet structure binds Congo red; fibrils resist proteolytic clearance."),
        flow("Mechanism :- Misfolding and accumulation",
          ["A susceptible precursor becomes abundant or unstable", "AL involves clonal light-chain production. AA follows persistent hepatic serum amyloid A production, driven by inflammatory cytokines including IL-6. In ATTR, dissociation of transthyretin tetramers makes misfolding possible."],
          ["Misfolded proteins assemble into fibrils", "Cross-β-sheet fibrils grow and resist removal. Serum amyloid P component and extracellular matrix molecules accompany deposits."],
          ["Tissue structure and function deteriorate", "Extracellular deposits expand between cells and along vessels, replacing or compressing normal structures. In AL, circulating amyloidogenic light chains may also injure cells."]),
        table(["Type", "Characteristic distribution and examples"], [
          ["AL", ["Kidney, heart, peripheral nerves, and soft tissues","Macroglossia and periorbital purpura are useful clues when present"]],
          ["AA", "Renal involvement is common. Persistent inflammatory disease or chronic infection sustains precursor production."],
          ["ATTR", ["Wild-type ATTR often causes cardiomyopathy in older adults","Hereditary ATTR can produce neuropathy, cardiomyopathy, or both"]],
          ["Aβ₂M", ["Long-term dialysis-associated deposition in joints, bone, and periarticular tissue","Carpal tunnel syndrome can occur"]],
          ["AA in chronic inflammatory disease", ["Examples include rheumatoid arthritis, inflammatory bowel disease, familial Mediterranean fever, chronic osteomyelitis and tuberculosis","IL-1, IL-6 and TNF drive hepatic SAA, which is processed into fibril protein AA"]],
          ["AL in plasma-cell disorders", ["Monoclonal immunoglobulin light chains, frequently lambda, are secreted by abnormal plasma cells and misfold in tissues","AL can occur with a relatively small plasma-cell clone or with myeloma"]],
          ["Familial amyloidosis", ["Hereditary ATTR results from pathogenic transthyretin variants","hereditary autoinflammatory disorders may lead to AA amyloid through prolonged inflammation"]],
          ["Localised deposits", ["Aβ in Alzheimer's plaques and cerebral vessels","AIAPP in pancreatic islets","calcitonin in medullary thyroid carcinoma","atrial natriuretic peptide in isolated atrial amyloid"]],
        ]),
      ],
    },
    {
      id: "morphology", title: "Morphology :- Stains and organ patterns",
      blocks: [
        illustration("amyloid-congo-red", "Paired renal teaching views showing salmon-red amyloid deposits with Congo red and the corresponding apple-green birefringence under crossed polarizers.", [
          "1. Congo red :- Salmon-red extracellular deposits in the glomerulus.",
          "2. Crossed polarizers :- Corresponding deposits show apple-green birefringence.",
        ], 1536, 1024, [[23, 45], [74, 47]]),
        illustration("amyloid-sago-lardaceous", "Gross splenic teaching specimens comparing discrete sago-like follicular amyloid deposits with diffuse waxy red-pulp deposits.", [
          "1. Sago spleen :- Discrete pale translucent follicular deposits resembling tapioca grains.",
          "2. Lardaceous spleen :- Broad waxy geographic amyloid deposits in the red pulp.",
        ], 1536, 1024, [[21, 51], [75, 55]]),
        table(["Site or method", "Characteristic finding"], [
          ["Routine histology", "Amorphous, extracellular eosinophilic material on H&E. Congo red highlights deposits and gives characteristic birefringence under polarised light."],
          ["Electron microscopy", "Randomly arranged, non-branching fibrils of roughly 7.5–10 nm in diameter."],
          ["Kidney", ["Deposits commonly expand the glomerular mesangium and capillary walls","Vessels and interstitium may also be involved","Proteinuria can progress to nephrotic syndrome and kidney dysfunction"]],
          ["Spleen", ["Sago spleen shows tapioca-like follicular deposits","Lardaceous spleen shows more diffuse waxy deposition in red pulp"]],
          ["Liver", "Deposits along the space of Disse can compress hepatocytes and contribute to hepatomegaly."],
          ["Heart", "Interstitial deposits stiffen myocardium, producing restrictive physiology and sometimes conduction disease."],
          ["Gross appearance", ["Affected organs may be enlarged, pale, firm and waxy","Renal cortex may look pale and translucent","liver may be enlarged and firm","In advanced renal disease scarring can reduce size"]],
          ["Sago spleen microscopy", "Amyloid accumulates predominantly in the white-pulp follicles, which appear as discrete translucent granules grossly."],
          ["Lardaceous spleen microscopy", "Amyloid deposits in red pulp, sinusoids and connective tissue, producing broad geographic waxy areas."],
          ["Other histochemical methods", ["Thioflavin T fluorescence may highlight deposits","Congo red with polarisation remains a principal histological demonstration","specific protein typing determines the disease"]],
        ]),
        table(["Organ / site", "Clinical manifestation"], [
          ["Kidney", "Albuminuria, nephrotic syndrome, oedema and progression to renal insufficiency."], ["Heart", "Restrictive cardiomyopathy, heart failure, arrhythmias or conduction block."], ["Peripheral and autonomic nerves", "Sensory neuropathy, orthostatic hypotension and gastrointestinal dysmotility."], ["Tongue and soft tissue", "Macroglossia, carpal tunnel syndrome and periorbital purpura particularly suggest AL when present."], ["Gastrointestinal tract", "Dysmotility, malabsorption, bleeding or weight loss; manifestations depend on extent and site."],
        ]),
      ],
    },
    {
      id: "assessment", title: "Diagnosis and type-directed management",
      blocks: [
        flow("Clinical sequence :- Recognise, confirm, and type",
          ["Identify the involved organs", "Investigate unexplained proteinuria, restrictive cardiomyopathy, or progressive neuropathy when the overall pattern suggests amyloidosis."],
          ["Look promptly for a monoclonal protein", "Order serum and urine immunofixation and serum free light chains if AL is suspected. A monoclonal result raises suspicion, but tissue typing establishes the deposited protein."],
          ["Confirm with an appropriate pathway", "Biopsy an appropriate site when indicated, demonstrate Congo red-positive deposits, and type amyloid using a validated method such as mass spectrometry. In selected suspected cardiac ATTR cases, characteristic bone scintigraphy plus exclusion of a monoclonal process supports a non-biopsy diagnosis."],
          ["Treat the source of the precursor", "AL requires rapid haematology assessment and plasma-cell-directed treatment. AA management targets the inflammatory driver. ATTR requires subtype-specific cardiac or neurological assessment and therapy, alongside organ support."]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What defines amyloid?", "Extracellular, non-branching cross-β-sheet fibrils with characteristic Congo red birefringence."],
        ["AL, AA, and ATTR?", "AL :- light chain. AA :- inflammatory serum amyloid A. ATTR :- transthyretin, either variant or wild-type."],
        ["Sago versus lardaceous spleen?", "Sago :- nodular follicular deposits. Lardaceous :- diffuse waxy red-pulp deposits."],
        ["Management :- Systemic amyloidosis", "Identify organ involvement, expedite AL assessment when suspected, confirm and type the deposits, then treat the precursor source and support affected organs."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Amyloidosis", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["American Society of Hematology (2026) :- Diagnosis of AL amyloidosis", "https://ashpublications.org/bloodadvances/article/doi/10.1182/bloodadvances.2025017073/566264"],
    ["ACC :- Transthyretin cardiac amyloidosis", "https://www.jacc.org/doi/full/10.1016/j.jacc.2025.09.004"],
  ],
};
