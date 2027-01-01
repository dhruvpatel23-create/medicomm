import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Systemic lupus erythematosus",
  definition: [
    "Systemic lupus erythematosus (SLE) is a relapsing autoimmune disease in which loss of tolerance to self antigens leads to autoantibody production and injury in several organ systems.",
    "An LE body is altered, smooth, homogeneous nuclear material. An LE cell is a phagocyte, usually a neutrophil, that has engulfed an LE body.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Immune complex injury", types: [
      ["Type III mechanism", "Deposited immune complexes activate complement and recruit inflammatory cells, particularly in lupus nephritis."],
    ] },
    { group: "Other autoantibody effects", types: [
      ["Type II mechanism", "Antibodies to blood cell targets can produce haemolytic anaemia or thrombocytopenia."],
      ["Antiphospholipid antibodies", "In a compatible clinical setting, persistent antiphospholipid antibodies can be associated with thrombosis or pregnancy morbidity."],
    ] },
  ],
  highlightTerms: ["loss of tolerance", "type I interferons", "immune complexes", "complement", "ANA", "anti-dsDNA", "anti-Sm", "anti-Ro/SSA", "anti-La/SSB", "anti-histone", "LE body", "LE cell", "hematoxylin body", "lupus nephritis", "full house", "wire-loop lesions", "lupus band", "interface dermatitis", "Libman–Sacks endocarditis", "antiphospholipid antibodies", "hydroxychloroquine", "subendothelial", "subepithelial"],
  sections: [
    {
      id: "pathogenesis", title: "Pathogenesis of SLE",
      blocks: [
        flow("Mechanism :- Nuclear material to autoimmune tissue injury",
          ["Susceptibility interacts with environmental triggers", "Genetic predisposition and impaired clearance of apoptotic material increase exposure to nuclear antigens. Ultraviolet light can increase cell injury and trigger cutaneous or systemic activity."],
          ["Nucleic acid sensing amplifies the immune response", "Self DNA and RNA can stimulate innate nucleic-acid sensors. Plasmacytoid dendritic cells can produce type I interferons that support autoreactive immune responses."],
          ["Autoreactive B cells produce autoantibodies", "Loss of tolerance and T-cell help allow antibody responses to nuclear components, including double-stranded DNA and Sm proteins."],
          ["Autoantibodies and immune complexes injure organs", "Complexes deposit in susceptible sites, activate complement and recruit inflammatory cells. Some antibodies instead target blood cells or are associated with thrombosis."]),
      ],
    },
    {
      id: "le-body", title: "LE bodies and the LE cell phenomenon",
      blocks: [
        flow("Mechanism :- Altered nuclear material to LE cell",
          ["Damaged cells release nuclear material", "Chromatin from injured or disrupted cells becomes accessible to antinuclear antibodies."],
          ["Antibody coats the material", "The altered nuclear material becomes a smooth, homogeneous round mass called a hematoxylin body or LE body. It may be extracellular in tissue."],
          ["A phagocyte engulfs the body", "The ingested, homogeneous body fills much of the phagocyte. In a classic LE cell, the neutrophil’s own segmented nucleus is compressed and displaced to one side."]),
        illustration("lupus-le-cell-morphology", "Historic LE-cell morphology showing a large homogeneous hematoxylin body within a neutrophil and the neutrophil’s lobulated nucleus pushed to the periphery.", [
          "1. LE body :- A smooth, homogeneous inclusion of ingested nuclear material.",
          "2. Host neutrophil nucleus :- The cell’s own lobulated nucleus is displaced to the edge.",
        ], 1536, 1024, [[43, 51], [70, 46]]),
        table(["Term", "What the examiner is asking for"], [
          ["LE body", "The altered homogeneous nuclear material, extracellular or ingested."],
          ["LE cell", "The whole phagocyte containing the inclusion, with its own nucleus displaced."],
          ["Tart cell", "A phagocyte containing ingested nuclear material in which a recognisable chromatin pattern remains."],
          ["Historical LE-cell test", "An older demonstration of the phenomenon. Current evaluation uses clinical findings, immunoassays, and organ assessment."],
        ]),
      ],
    },
    {
      id: "organs", title: "Clinical features of SLE",
      blocks: [
        table(["System", "Typical clinical findings"], [
          ["General", "Fatigue, fever, and sometimes weight loss. In a patient with fever, consider infection as well as active lupus."],
          ["Skin and mucosa", "Photosensitive malar erythema often spares the nasolabial folds. Chronic discoid plaques can scar and cause permanent hair loss. Painless oral or nasal ulcers and non-scarring alopecia can also occur."],
          ["Joints", "Inflammatory arthralgia, morning stiffness, or typically non-erosive arthritis, often affecting small joints."],
          ["Kidney", "Proteinuria, microscopic haematuria, or red-cell casts may precede symptoms. Hypertension, oedema, nephritic or nephrotic features, and falling kidney function can develop."],
          ["Blood", "Autoimmune haemolytic anaemia can cause fatigue or jaundice. Leucopenia, lymphopenia, and thrombocytopenia can also occur."],
          ["Serosa, heart, and lungs", "Pleuritic chest pain and pleural effusion, pericarditic pain and pericardial effusion, or sterile valvular vegetations in Libman–Sacks endocarditis."],
          ["Nervous system", "Seizures, psychosis, or other neuropsychiatric manifestations can occur. Evaluate other causes before attributing symptoms to lupus."],
          ["Vascular and obstetric", "Venous or arterial thrombosis or pregnancy morbidity can accompany antiphospholipid syndrome in patients with persistent antiphospholipid antibodies."],
        ]),
      ],
    },
    {
      id: "autoantibodies", title: "Autoantibodies and what they indicate",
      blocks: [
        table(["Test or antibody", "Interpretation and association"], [
          ["ANA", "Sensitive screening marker, frequently positive in SLE. Can also be positive in other diseases and in healthy people. A positive result alone does not establish SLE."],
          ["Anti-dsDNA", "Relatively specific for SLE with an appropriately specific assay. Associated with lupus nephritis. A rising titre can support concern for increased activity when interpreted with complement, urine findings, and symptoms."],
          ["Anti-Sm", "Highly specific but less sensitive. Its presence strongly supports SLE in the right clinical setting."],
          ["Anti-Ro/SSA and anti-La/SSB", "Seen in SLE and other autoimmune diseases. Anti-Ro/SSA is associated with subacute cutaneous lupus. Maternal anti-Ro, sometimes with anti-La, can be associated with neonatal lupus and congenital heart block."],
          ["Anti-U1 RNP", "Can be present in SLE. Strong anti-U1 RNP reactivity with the characteristic overlap phenotype can support mixed connective tissue disease."],
          ["Anti-histone", "Common in classic drug-induced lupus, but also occurs in idiopathic SLE. Interpret alongside medication exposure and symptoms."],
          ["aPL", "Antiphospholipid antibodies include lupus anticoagulant, anticardiolipin, and anti-β₂-glycoprotein I. Persistent positivity plus qualifying thrombosis or pregnancy morbidity supports antiphospholipid syndrome."],
        ]),
        points("Complement helps assess activity",
          "Low C3 and C4 can reflect complement consumption during active immune complex disease. Interpret trends with clinical and urinary findings."),
        flow("Diagnostic approach :- Clinical findings and targeted tests",
          ["Assess the pattern of organ involvement", "Check symptoms and examination, blood counts, kidney function, urinalysis, and urine protein. Renal abnormalities may warrant prompt nephrology assessment and biopsy."],
          ["Interpret immunologic tests in context", "ANA is sensitive but has limited specificity. Anti-dsDNA and anti-Sm are more specific. Low C3 or C4 can reflect complement consumption with active immune complex disease."],
          ["Use formal classification criteria for their intended purpose", "The 2019 EULAR/ACR criteria use ANA at least 1:80 on HEp-2 cells or an equivalent positive assay as an entry criterion, then require at least one clinical criterion and a weighted score of at least 10, with attribution to SLE. Clinical diagnosis still requires individual judgement."]),
      ],
    },
    {
      id: "histopathology", title: "Histopathology in SLE",
      blocks: [
        table(["Tissue or method", "Characteristic findings"], [
          ["Kidney :- LM", "On light microscopy, findings range from an apparently normal glomerulus to proliferation, necrosis, crescents, membranous change, or sclerosis. Large subendothelial deposits produce capillary-wall thickening called wire-loop lesions."],
          ["Kidney :- IF", "On immunofluorescence, classic full-house staining detects IgG, IgA, IgM, C3, and C1q in the glomeruli. Distribution varies with class. Interpret the pattern with the biopsy and clinical context."],
          ["Kidney :- EM", "Electron microscopy shows mesangial, subendothelial, or subepithelial electron-dense immune deposits that help define the location of injury."],
          ["Skin :- Routine histology", "Interface dermatitis with basal keratinocyte vacuolisation and apoptotic keratinocytes. Perivascular or periadnexal lymphocytes and dermal mucin can be present. Discoid lesions can show follicular plugging."],
          ["Skin :- Direct immunofluorescence", "The lupus band is a band of immunoglobulin and complement at the dermoepidermal junction. Findings support the diagnosis in context."],
          ["Heart valves", "Libman–Sacks endocarditis produces sterile vegetations rich in fibrin and platelets. They often affect the mitral valve and can involve either leaflet surface."],
          ["Spleen and lymph nodes", "The spleen can show concentric thickening of small arterial walls, the onion-skin lesion. Lupus lymphadenitis can show necrosis with hematoxylin bodies."],
        ]),
      ],
    },
    {
      id: "nephritis", title: "Lupus nephritis :- ISN/RPS classes I–VI",
      blocks: [
        points("How to read the classification",
          "Light microscopy shows how many glomeruli are involved and what injury is present. Immunofluorescence and electron microscopy locate the immune deposits. The class describes the pattern, while activity and chronicity describe ongoing injury and established damage."),
        table(["Class", "Pattern and defining biopsy features"], [
          ["I", "Minimal mesangial :- Glomeruli look normal on light microscopy. Mesangial immune deposits are detectable by immunofluorescence or electron microscopy."],
          ["II", "Mesangial proliferative :- Mesangial hypercellularity or expansion of mesangial matrix on light microscopy, with mesangial immune deposits."],
          ["III", "Focal :- Active or chronic proliferative or sclerosing lesions involve fewer than 50% of glomeruli. Subendothelial deposits are often present in affected glomeruli."],
          ["IV", "Diffuse :- Active or chronic lesions involve at least 50% of glomeruli. Endocapillary hypercellularity, subendothelial deposits with wire loops, necrosis, or crescents can be seen."],
          ["V", "Membranous :- Predominantly subepithelial deposits, often with capillary-wall thickening and sometimes spikes on silver stain. Heavy proteinuria can occur. If findings also meet class III or IV criteria, report both patterns."],
          ["VI", "Advanced sclerosing :- At least 90% of glomeruli are globally sclerosed, with no residual activity. This represents advanced chronic damage."],
        ]),
        table(["Biopsy component", "What it tells you"], [
          ["Activity index (0–24)", "Active lesions include endocapillary hypercellularity, neutrophils or karyorrhexis, fibrinoid necrosis, wire-loop or hyaline deposits, cellular or fibrocellular crescents, and interstitial inflammation."],
          ["Chronicity index (0–12)", "Glomerulosclerosis, fibrous crescents, tubular atrophy, and interstitial fibrosis identify established scarring."],
        ]),
        points("High-yield distinctions",
          "I and II are primarily mesangial. III versus IV depends on the fraction of glomeruli involved. V is the subepithelial membranous pattern. VI is advanced global scarring.",
          "The 2018 ISN/RPS revision removed the IV-S and IV-G subdivisions and favours reporting modified NIH activity and chronicity indices."),
      ],
    },
    {
      id: "management", title: "Management :- Establish activity and protect organs",
      blocks: [
        points("Decisions follow the organs involved",
          "Assess disease activity and the severity of organ involvement, especially possible nephritis. Use photoprotection and monitor for flares, cardiovascular risk, and complications of treatment.",
          "Hydroxychloroquine is used long-term in most patients unless contraindicated. An adult oral daily target is up to 5 mg/kg of actual body weight, to a maximum of 400 mg/day, adjusted for individual risk. Arrange retinal screening.",
          "Organ-threatening disease needs specialist-directed therapy. Active class III or IV lupus nephritis generally needs induction followed by maintenance immunosuppression. In pure class V, the severity of proteinuria influences treatment. Advanced inactive scarring shifts the focus to chronic kidney disease care."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What drives typical tissue injury?", "Loss of self-tolerance → autoantibodies → immune complex deposition, complement activation, and inflammation."],
        ["What is an LE body?", "A smooth, homogeneous mass of altered nuclear material."],
        ["What is an LE cell?", "A phagocyte containing an LE body, with the phagocyte’s own nucleus displaced."],
        ["Which clinical clues should you name?", "Photosensitive or discoid rash, oral ulcers, inflammatory joint symptoms, cytopenias, serositis, and renal or neurological involvement."],
        ["Which antibodies help?", "ANA is sensitive. Anti-dsDNA and anti-Sm are more specific. Anti-Ro is linked to neonatal lupus, anti-histone to classic drug-induced lupus, and antiphospholipid antibodies to thrombosis or pregnancy morbidity."],
        ["What are the renal histology clues?", "Large subendothelial deposits can make wire loops. Full-house immunofluorescence stains for IgG, IgA, IgM, C3 and C1q. Electron microscopy locates the deposits."],
        ["What are the nephritis classes?", "I minimal mesangial. II mesangial proliferative. III focal below 50%. IV diffuse at or above 50%. V membranous. VI at least 90% global sclerosis without activity."],
        ["Management :- SLE", "Assess organ involvement, start baseline therapy when appropriate, direct specialist treatment to severe disease, and monitor activity and treatment effects."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Diseases of the Immune System", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["ASH Image Bank :- LE cells and hematoxylin bodies", "https://imagebank.hematology.org/image/63307/le-cells-in-cerebrospinal-fluid"],
    ["2019 EULAR/ACR :- SLE classification criteria", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6827566/"],
    ["DermNet :- Discoid lupus erythematosus pathology", "https://dermnetnz.org/topics/discoid-lupus-erythematosus-pathology"],
    ["KDIGO 2024 :- Lupus nephritis and biopsy activity and chronicity", "https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline.pdf"],
    ["The Journal of Applied Laboratory Medicine :- ISN/RPS lupus nephritis classification", "https://academic.oup.com/jalm/article/7/6/1450/6657631"],
    ["GLADEL–PANLAR :- SLE management update", "https://www.nature.com/articles/s41584-026-01450-x"],
  ],
};
