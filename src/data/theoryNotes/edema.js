import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Edema",
  definition: [
    "Edema is excess fluid in the interstitial spaces. Fluid can also collect in serous cavities as an effusion. Severe generalized edema with extensive subcutaneous swelling is called anasarca.",
    "Fluid accumulates when capillary filtration exceeds lymphatic removal. The mechanism determines what the fluid contains and which tissues are affected.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "By distribution", types: [
      ["Local", "Confined to a region, for example a limb with obstructed venous drainage."],
      ["Generalized", "Widespread, as in severe cardiac, renal, or hepatic disease."],
    ] },
    { group: "By fluid and mechanism", types: [
      ["Transudate", "Relatively protein-poor fluid produced by pressure or oncotic imbalance across a largely intact barrier."],
      ["Exudate", "Relatively protein-rich fluid associated with increased vascular permeability."],
      ["Lymphatic edema", "Impaired clearance of interstitial fluid and proteins, followed by fibrosis in chronic cases."],
    ] },
  ],
  highlightTerms: ["hydrostatic pressure", "oncotic pressure", "glycocalyx", "lymphatic drainage", "albumin", "anasarca", "pitting edema", "lymphedema", "transudate", "exudate", "pulmonary edema", "cerebral edema", "vasogenic", "cytotoxic", "herniation"],
  sections: [
    {
      id: "filtration", title: "How tissue fluid normally stays in balance",
      blocks: [
        flow("Mechanism :- Filtration balanced by lymphatic return",
          ["Capillary hydrostatic pressure pushes fluid outward", "The pressure gradient across the vascular wall favours filtration into the interstitium."],
          ["Plasma proteins oppose filtration", "Albumin contributes most of plasma oncotic pressure. The endothelial glycocalyx and the local protein gradient across it influence the effective opposing force."],
          ["Lymphatics carry away the filtered fluid and proteins", "In most tissues, steady-state fluid return depends chiefly on lymphatic drainage. Edema appears when drainage cannot match filtration."]),
        illustration("edema-interstitial-fluid-comparison", "Normal subcutaneous fat at left and edematous tissue at right with pale blue fluid expanding spaces between adipocytes and connective tissue strands.", [
          "1. Normal tissue :- Interstitial spaces are narrow.",
          "2. Edematous tissue :- Fluid widens spaces between cells. Blue is used to identify extracellular fluid in this schematic.",
        ], 1536, 1024, [[39, 50], [73, 55]]),
      ],
    },
    {
      id: "causes", title: "Five mechanisms of edema",
      blocks: [
        table(["Mechanism", "Causal sequence and examples"], [
          ["Increased hydrostatic pressure", "Venous obstruction or heart failure raises capillary pressure → more fluid is filtered → local or generalized swelling. A deep venous obstruction may cause unilateral swelling."],
          ["Reduced plasma oncotic pressure", "Urinary albumin loss in nephrotic syndrome, reduced synthesis in cirrhosis, or severe protein deficiency lowers plasma oncotic pressure → filtration increases and effective circulating volume can fall → renal salt and water retention can worsen edema."],
          ["Increased vascular permeability", "Inflammation or endothelial injury disrupts the barrier → proteins and fluid escape → protein-rich edema, as in acute inflammation or acute lung injury."],
          ["Lymphatic obstruction", "Tumour, surgery, radiation or a primary lymphatic disorder impairs lymphatic transport → protein and fluid accumulate → persistent swelling, inflammation and fibrosis can follow."],
          ["Sodium and water retention", "Renal impairment can directly reduce sodium excretion. Reduced effective arterial perfusion, as in heart failure, can activate the renin–angiotensin–aldosterone system → sodium and water retention → blood volume and hydrostatic pressure rise."],
        ]),
        points("When mechanisms coexist",
          "Heart failure combines elevated venous pressure with renal sodium and water retention. Cirrhosis can combine portal hypertension, low albumin, and renal sodium retention.",
          "Transudate and exudate describe the fluid pattern. Clinical interpretation also needs the site, context, and any site-specific diagnostic criteria."),
      ],
    },
    {
      id: "morphology", title: "Morphology and consequences by site",
      blocks: [
        table(["Site", "Gross or microscopic finding", "Consequence"], [
          ["Subcutaneous tissue", "Tissue spaces widen. Freely mobile fluid often leaves a temporary pit when pressed. Cardiac edema tends to be dependent. Renal edema can be prominent around the eyes.", "Skin is more vulnerable to injury. Persistent swelling can delay healing."],
          ["Chronic lymphedema", "Initially it may pit. Fibrosis and skin thickening can make it firm and non-pitting later.", "Chronic swelling impairs mobility and increases vulnerability to skin infection."],
          ["Lung", "Heavy, wet lungs can release frothy fluid. Alveoli may contain pale eosinophilic fluid. Hydrostatic and permeability mechanisms both occur.", "Fluid in the airspaces impairs gas exchange and can cause hypoxaemia."],
          ["Brain", "Swollen gyri, narrowed sulci, and compressed ventricles may be seen with diffuse cerebral edema.", "Increased intracranial pressure can reduce cerebral perfusion and cause herniation."],
          ["Serous cavities", "Pleural effusion, pericardial effusion, or ascites, according to the cavity involved.", "Large collections can compromise the function of adjacent organs. The effect also depends on how fast the fluid accumulates."],
        ]),
        points("Two major mechanisms in cerebral edema",
          "Vasogenic edema follows blood–brain barrier disruption and increases extracellular fluid, for example around some brain tumours.",
          "Cytotoxic edema is cellular swelling after ion-pump failure, as in early ischaemia. Both patterns can coexist as an injury evolves."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["Why does fluid accumulate?", "Filtration exceeds lymphatic return."],
        ["What are the five mechanisms?", "Raised hydrostatic pressure, reduced oncotic pressure, increased permeability, impaired lymph drainage, and sodium and water retention."],
        ["What does pitting show?", "Pressure displaces mobile interstitial fluid. Long-standing fibrotic lymphedema can become non-pitting."],
        ["Why are lung and brain edema dangerous?", "Lung edema impairs oxygen exchange. Brain edema raises pressure in a rigid skull and may cause herniation."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Edema", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCBI Bookshelf :- Physiology, Edema", "https://www.ncbi.nlm.nih.gov/books/NBK537065/"],
    ["Physiological Reviews :- Lymphatic function and the revised Starling principle", "https://journals.physiology.org/doi/full/10.1152/physrev.00006.2020"],
  ],
};
