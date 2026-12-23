import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Acute inflammation",
  definition: [
    "Inflammation is the protective response of vascularised tissue to infection or injury. It brings host defences to the affected site, removes damaged tissue, and helps initiate repair.",
    "Acute inflammation develops rapidly. Its main features are increased local blood flow, leakage of protein-rich fluid, and recruitment of leukocytes, usually neutrophils early in the response.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Acute inflammation", types: [
      ["Rapid, usually short-lived response", "Vascular changes, oedema and typically early neutrophil predominance."],
    ] },
    { group: "Chronic inflammation", types: [
      ["Persistent or recurrent response", "Macrophages and lymphocytes accompany tissue injury and ongoing repair."],
    ] },
  ],
  highlightTerms: [
    "vasodilation", "hyperemia", "postcapillary venules", "endothelial contraction", "vascular permeability",
    "oedema", "exudate", "transudate", "haemoconcentration", "stasis", "margination", "histamine", "bradykinin",
    "neutrophils", "macrophages", "serous", "fibrinous", "suppurative", "abscess", "ulcer", "resolution",
    "fibrosis", "hydrostatic pressure", "oncotic pressure",
    "rolling", "firm adhesion", "diapedesis", "chemotaxis", "P-selectin", "E-selectin", "sialyl-Lewis X",
    "integrins", "LFA-1", "Mac-1", "VLA-4", "ICAM-1", "VCAM-1", "PECAM-1", "CD31", "CXCL8",
    "C5a", "LTB₄", "opsonins", "phagocytosis", "phagosome", "phagolysosome", "respiratory burst",
  ],
  sections: [
    {
      id: "causes", title: "Triggers and cardinal signs",
      blocks: [
        points("Common triggers",
          "Microbial products and tissue injury activate resident macrophages, mast cells and other sentinel cells. Ischaemic necrosis, trauma, foreign material and immune reactions can also trigger the response.",
          "Resident cells release mediators that act on nearby vessels. Vasodilation and increased permeability bring defence proteins and leukocytes closer to the site of injury."),
        table(["Cardinal sign", "Underlying change"], [
          ["Rubor (redness) and calor (heat)", "Arteriolar dilation increases local blood flow."],
          ["Tumor (swelling)", "Fluid and proteins accumulate outside vessels as permeability increases."],
          ["Dolor (pain)", "Bradykinin and prostaglandins contribute to pain. Pressure from swelling can intensify it."],
          ["Functio laesa (loss of function)", "Pain, swelling, and direct tissue injury restrict normal function."],
        ]),
      ],
    },
    {
      id: "vascular", title: "Vascular changes in sequence",
      blocks: [
        flow("Mechanism :- Arteriolar dilation to leukocyte margination",
          ["Arterioles dilate and more capillary beds fill", "Transient arteriolar constriction may precede dilation. Histamine and nitric oxide contribute to dilation. Increased local flow causes redness and warmth."],
          ["Postcapillary venules become more permeable", "Endothelial junctions open in the common immediate response. Protein and fluid move into the interstitium as exudate."],
          ["Interstitial fluid accumulates", "The extravascular proteins favour retention of water. When filtration exceeds lymphatic drainage, oedema develops."],
          ["Haemoconcentration slows local flow", "As fluid leaves, red cells become concentrated and blood viscosity rises. Sluggish flow is called stasis."],
          ["Leukocytes move to the vessel wall", "Slower flow brings leukocytes into contact with the endothelium and sets up the cellular response."]),
        illustration("inflammation-venular-leakage", "Postcapillary venule with packed red cells, a small endothelial gap leaking protein-rich fluid, and a neutrophil at the inner vessel wall.", [
          "1. Endothelial gap :- Fluid and plasma proteins enter the tissue through the junction.",
          "2. Margination :- A neutrophil lies next to the endothelium.",
          "3. Haemoconcentration :- Red cells remain in the lumen as plasma fluid leaves.",
        ], 1536, 1024, [[36, 67], [82, 46], [54, 40]]),
        table(["Route of leakage", "Typical setting and timing"], [
          ["Endothelial contraction", "Immediate, usually brief opening of junctions in postcapillary venules. Histamine and bradykinin can contribute."],
          ["Direct endothelial injury", "Severe injury, such as a burn, causes endothelial necrosis or detachment and can produce immediate, sustained leakage."],
          ["Delayed leakage after injury", "Some insults, such as ultraviolet injury, produce leakage after a delay. Leakage can last for hours."],
          ["Leukocyte-mediated endothelial injury", "Activated adherent leukocytes can injure endothelium through released oxidants and enzymes."],
          ["Increased transcytosis", "Vesicles can carry fluid and proteins through endothelial cells. This route is described in experimental models. Its contribution in human acute inflammation is less clear."],
        ]),
        points("Lymphatic drainage",
          "Lymphatics drain excess fluid and proteins. Inflammation of draining lymphatics or nodes can occur if infectious material reaches them."),
      ],
    },
    {
      id: "cellular", title: "Cellular changes in acute inflammation",
      blocks: [
        points("Where recruitment happens",
          "Leukocytes usually leave the circulation through postcapillary venules. They first interact with the vessel wall, then cross it and migrate through the tissue."),
        flow("Mechanism :- Leukocyte recruitment from blood to tissue",
          ["1. Margination", "As flow slows, red cells occupy the central stream and leukocytes move towards the periphery. This brings them close to the endothelial surface."],
          ["2. Rolling", "Endothelial P-selectin and E-selectin bind carbohydrate-bearing ligands on leukocytes, such as ligands carrying sialyl-Lewis X. The weak bonds repeatedly form and break, so the leukocyte rolls along the wall."],
          ["3. Chemokine activation and firm adhesion", "Chemokines displayed on the endothelium, such as CXCL8 (IL-8), increase the binding affinity of leukocyte integrins. LFA-1 and Mac-1 bind endothelial ICAM-1, bringing the leukocyte to a stop. VLA-4 can bind VCAM-1 on activated endothelium."],
          ["4. Diapedesis (transmigration)", "The adherent leukocyte usually squeezes between adjacent endothelial cells. PECAM-1 (CD31) on leukocytes and at endothelial junctions helps this passage. The cell then crosses the basement membrane into the interstitium."],
          ["5. Chemotaxis", "In the tissue, the leukocyte moves along a chemical gradient towards the stimulus. Important attractants include bacterial N-formyl peptides, complement C5a, leukotriene B₄ (LTB₄), and chemokines such as CXCL8."]),
        points("How the endothelium prepares for rolling and adhesion",
          "Histamine rapidly moves stored P-selectin from Weibel–Palade bodies to the endothelial surface. TNF and IL-1 induce endothelial E-selectin and increase the expression of adhesion molecules such as ICAM-1."),
        points("Which cells arrive first?",
          "In many acute bacterial reactions, neutrophils predominate in the first 6–24 hours. Monocytes become more prominent over the next 24–48 hours and differentiate into macrophages in tissue. These are typical intervals.",
          "The pattern varies with the cause. Viral infections often recruit lymphocytes. Eosinophils are prominent in many allergic and parasitic reactions."),
        flow("Mechanism :- Phagocytosis after recruitment",
          ["Recognise and attach", "Phagocytes bind microbes or debris. Opsonins such as IgG and C3b coat a target and make attachment more efficient."],
          ["Engulf", "The cell membrane surrounds the target to form a phagosome. Fusion with lysosomes forms a phagolysosome."],
          ["Kill and degrade", "The respiratory burst generates reactive oxygen species. Lysosomal enzymes and other antimicrobial substances also help destroy the ingested material."]),
      ],
    },
    {
      id: "fluid", title: "Transudate versus exudate",
      blocks: [
        points("Start with the mechanism",
          "A transudate forms when increased hydrostatic pressure or reduced plasma oncotic pressure pushes relatively protein-poor fluid across a largely intact vascular barrier.",
          "An exudate forms when increased vascular permeability allows more protein and often cells to escape. Oedema describes the excess fluid itself and can result from either mechanism."),
        table(["Feature", "Transudate", "Exudate"], [
          ["Main mechanism", "Pressure or oncotic imbalance across a largely intact barrier.", "Increased permeability, often from inflammation."],
          ["Protein content", "Relatively low.", "Relatively high. More severe leakage may permit fibrinogen to escape."],
          ["Cells and debris", "Usually few cells and little cellular debris.", "May contain many leukocytes and cellular debris. The cell pattern depends on the cause."],
          ["Typical appearance", "Often clear and watery.", "May be clear, cloudy, fibrinous or purulent. Appearance alone cannot establish the mechanism."],
          ["Examples", "Pleural fluid from heart failure, or oedema associated with reduced plasma albumin.", "An inflammatory pleural effusion associated with pneumonia, or pus in an abscess."],
        ]),
        points("Exam distinction",
          "Compare mechanism first, then protein and cells. A clear serous inflammatory fluid can still be an exudate."),
      ],
    },
    {
      id: "acute-chronic", title: "Acute versus chronic inflammation",
      blocks: [
        table(["Feature", "Acute inflammation", "Chronic inflammation"], [
          ["Onset and duration", "Rapid onset, often lasting hours to days.", "Develops after persistent injury or starts gradually. Can last weeks or longer."],
          ["Dominant cells", "Usually early neutrophils, with exceptions depending on the cause.", "Mainly macrophages, lymphocytes, and often plasma cells."],
          ["Tissue changes", "Vasodilation, oedema, and exudation are prominent.", "Persistent tissue destruction occurs alongside angiogenesis and repair."],
          ["Outcome or pattern", "May resolve, heal by fibrosis, form an abscess, or progress to chronic inflammation.", "Ongoing injury may lead to fibrosis. Certain causes produce granulomas."],
          ["Typical example", "Early acute bacterial appendicitis.", "Persistent autoimmune synovitis."],
        ]),
      ],
    },
    {
      id: "patterns", title: "Morphologic patterns and outcomes",
      blocks: [
        table(["Pattern", "Defining finding and example"], [
          ["Serous", "Watery, relatively cell-poor fluid, as in a skin blister."],
          ["Fibrinous", "Fibrin forms from leaked fibrinogen, for example on the pericardial surface."],
          ["Suppurative", "Pus contains abundant neutrophils and liquefied tissue debris. An abscess is a localised collection of pus."],
          ["Ulceration", "Loss of an epithelial surface with underlying inflammation. The edge and base may show acute and chronic changes together."],
        ]),
        points("Outcomes",
          "Resolution follows removal of the trigger when tissue damage is limited and the affected tissue can regenerate. Macrophages clear debris and lymphatics remove excess fluid.",
          "Fibrosis replaces tissue after extensive destruction or when lost tissue cannot regenerate. Unremoved fibrin can organise into scar tissue.",
          "A persistent stimulus can sustain injury and lead to chronic inflammation."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What are the vascular events?", "Arteriolar dilation → venular leakage → oedema and haemoconcentration → stasis → margination."],
        ["How do leukocytes reach the lesion?", "Margination → selectin-mediated rolling → integrin-mediated firm adhesion → diapedesis aided by PECAM-1 → chemotaxis to the lesion."],
        ["What happens when they arrive?", "Recognition and attachment, often aided by opsonins → engulfment → killing and degradation in the phagolysosome."],
        ["What produces an exudate?", "Increased permeability lets protein and often cells leave the vessels."],
        ["What produces a transudate?", "Abnormal hydrostatic or oncotic forces across a largely intact barrier."],
        ["What distinguishes acute and chronic inflammation?", "Early vascular changes and usually neutrophils in acute inflammation. Mononuclear cells, persistent injury and concurrent repair in chronic inflammation."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Inflammation and Repair", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Semmelweis University Department of Pathology :- Acute inflammation", "https://semmelweis.hu/patologia1/files/2021/10/EM-Acute-inflammation_SB.pdf"],
    ["NCBI Bookshelf :- Leukocyte–Endothelial Cell Adhesion", "https://www.ncbi.nlm.nih.gov/books/NBK53380/"],
  ],
};
