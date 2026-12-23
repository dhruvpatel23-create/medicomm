import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Inflammatory cells and mediators",
  definition: [
    "Inflammatory cells recognise injury, move to the affected tissue, and remove microbes and damaged material. Some also help resolve inflammation and initiate repair.",
    "Chemical mediators are signals or effector molecules that coordinate changes in blood flow and permeability, cell recruitment, killing, and resolution.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Inflammatory cells", types: [
      ["Early responders", "Resident mast cells and macrophages detect injury. Neutrophils typically dominate early in acute bacterial inflammation."],
      ["Other recruited cells", "Monocytes, lymphocytes, eosinophils, and basophils contribute according to the stimulus and stage."],
    ] },
    { group: "Chemical mediators by source", types: [
      ["Cell-derived", "Preformed substances such as histamine and newly made substances such as eicosanoids, cytokines, and nitric oxide."],
      ["Plasma-derived", "Circulating precursors activate in cascades, including complement and the kinin system."],
    ] },
  ],
  highlightTerms: [
    "neutrophils", "macrophages", "mast cells", "eosinophils", "margination", "selectins", "integrins",
    "PECAM-1", "ICAM-1", "CXCL8", "chemotaxis", "C5a", "LTB₄", "opsonins", "NADPH oxidase",
    "myeloperoxidase", "hypochlorous acid", "histamine", "bradykinin", "arachidonic acid", "COX",
    "5-lipoxygenase", "PGE₂", "lipoxins", "TNF", "C3b", "BTK", "pre-B cell", "immunoglobulin replacement",
  ],
  sections: [
    {
      id: "cells", title: "Cells and their roles",
      blocks: [
        table(["Cell", "When and why it matters"], [
          ["Neutrophil", "Rapidly recruited in many acute bacterial reactions. Ingests microbes and deploys granule enzymes and reactive oxidants."],
          ["Monocyte and macrophage", "Blood monocytes enter tissue and mature into macrophages. Resident and recruited macrophages clear debris, present antigen, and release inflammatory or repair signals."],
          ["Mast cell and basophil", "Release histamine. Mast cells are tissue sentinels. Both can respond to IgE-dependent signals."],
          ["Eosinophil", "Typical in many allergic responses and helminth infections. Granules contain major basic protein and other substances that can also injure host tissue."],
          ["Lymphocyte and plasma cell", "Common in chronic inflammation. T cells coordinate or execute cellular responses. Plasma cells make antibodies."],
        ]),
        illustration("inflammatory-cells-neutrophil-macrophage", "Paired H&E-style illustration with multilobed neutrophil nuclei at left and larger macrophages with pale cytoplasm at right.", [
          "1. Neutrophil :- A segmented, dark-purple nucleus.",
          "2. Macrophage :- A single oval nucleus and abundant pale cytoplasm containing debris.",
        ], 1536, 1024, [[20, 49], [73, 49]]),
      ],
    },
    {
      id: "recruitment", title: "Leukocyte recruitment and chemotaxis",
      blocks: [
        flow("Mechanism :- From the bloodstream to the lesion",
          ["1. Margination", "Stasis moves leukocytes towards the wall of postcapillary venules."],
          ["2. Rolling", "Endothelial P-selectin and E-selectin make brief contacts with carbohydrate-bearing leukocyte ligands. Repeated attachment and release slow the cell."],
          ["3. Activation and firm adhesion", "Surface-presented chemokines such as CXCL8 activate leukocyte integrins. LFA-1 and Mac-1 bind ICAM-1, arresting the cell on the venular wall."],
          ["4. Diapedesis", "The adherent cell usually crosses between endothelial cells with help from PECAM-1 (CD31), then traverses the basement membrane."],
          ["5. Chemotaxis", "In the interstitium the cell moves towards higher concentrations of attractants, such as C5a, LTB₄, CXCL8 and bacterial N-formyl peptides."]),
        flow("Mechanism :- How a chemotactic gradient directs movement",
          ["Attractants bind leukocyte surface receptors", "Many chemoattractant receptors signal through G proteins. A cell senses a difference in signal from one side to the other."],
          ["The cell establishes a front and rear", "Actin polymerisation pushes out a leading edge towards the stronger signal. Adhesions form towards the front."],
          ["The rear retracts and movement continues", "The cell repeatedly extends and retracts along the gradient until it reaches the inflammatory focus."]),
      ],
    },
    {
      id: "phagocytosis", title: "Phagocytosis, killing, and tissue injury",
      blocks: [
        flow("Mechanism :- Recognition to intracellular destruction",
          ["Recognise and attach", "Phagocyte receptors bind the target directly or through opsonins. Fc receptors bind IgG, and complement receptors recognise C3 fragments such as C3b or iC3b."],
          ["Engulf", "Actin-driven membrane extensions surround the target to form a phagosome. Fusion with lysosomes or granules delivers enzymes and forms a phagolysosome."],
          ["Generate reactive oxidants", "In the respiratory burst, NADPH oxidase makes superoxide, which leads to hydrogen peroxide. Neutrophil myeloperoxidase uses hydrogen peroxide and chloride to make hypochlorous acid."],
          ["Digest the target", "Lysosomal hydrolases and antimicrobial granule proteins also contribute. Activated macrophages can generate nitric oxide and other reactive nitrogen species."]),
        points("Collateral injury and resolution",
          "Oxidants and proteases released outside the phagocyte can injure nearby host tissue. Neutrophil extracellular traps can immobilise microbes and can also contribute to tissue injury.",
          "After the stimulus is cleared, recruited neutrophils undergo apoptosis. Macrophages engulf them, reducing inflammatory signalling and supporting repair."),
      ],
    },
    {
      id: "cell-derived", title: "Cell-derived mediators",
      blocks: [
        table(["Mediator and source", "Main inflammatory actions"], [
          ["Histamine :- Mast cells, basophils, platelets", "Rapid arteriolar dilation and venular permeability. Mast-cell histamine is preformed and released promptly."],
          ["Serotonin :- Platelet granules", "Released during platelet activation and alters vascular tone. The vascular effect depends on the setting."],
          ["TNF and IL-1 :- Activated macrophages and other cells", "Activate endothelium so leukocytes can adhere. Both contribute to fever. Widespread TNF signalling can contribute to systemic circulatory dysfunction."],
          ["IL-6 :- Macrophages and other activated cells", "Stimulates hepatic production of acute-phase proteins."],
          ["CXCL8 (IL-8) :- Activated leukocytes and tissue cells", "Attracts and activates neutrophils. Endothelial presentation helps switch leukocytes from rolling to firm adhesion."],
          ["Nitric oxide :- Endothelium and activated macrophages", "Endothelial nitric oxide relaxes vascular smooth muscle. Macrophage-derived nitric oxide contributes to microbial killing."],
          ["Platelet-activating factor :- Activated leukocytes, endothelium and platelets", "Can increase permeability and activate platelets and leukocytes."],
        ]),
        flow("Mechanism :- Arachidonic acid becomes distinct lipid mediators",
          ["Membrane phospholipids release arachidonic acid", "Phospholipase A₂ makes arachidonic acid available to downstream enzymes."],
          ["Cyclooxygenase (COX) produces prostanoids", "PGE₂ contributes to pain sensitisation and fever. PGI₂ dilates vessels and inhibits platelet aggregation. TXA₂ promotes platelet aggregation and vasoconstriction."],
          ["5-lipoxygenase forms leukotrienes", "LTB₄ recruits and activates neutrophils. LTC₄, LTD₄, and LTE₄ increase permeability and can cause bronchoconstriction."],
          ["Lipoxins help limit recruitment", "Lipoxygenase products generated through interactions between cells can inhibit further neutrophil recruitment as inflammation resolves."]),
      ],
    },
    {
      id: "plasma-derived", title: "Plasma-derived mediators",
      blocks: [
        flow("Mechanism :- Complement activation to effector functions",
          ["Complement pathways converge at C3", "The classical, lectin and alternative pathways generate C3 convertases. Cleavage yields C3a and C3b."],
          ["Products promote vascular change and phagocytosis", "C3a and C5a can trigger mast-cell degranulation. C5a is a strong leukocyte chemoattractant. C3b deposits on targets and helps phagocytes bind them."],
          ["Terminal components form a membrane pore", "C5 cleavage also yields C5b, which initiates assembly of C5b–9, the membrane attack complex."]),
        flow("Mechanism :- Contact activation to bradykinin",
          ["The contact system becomes active", "Activated factor XII can engage the kallikrein–kinin system."],
          ["Kallikrein releases bradykinin", "Kallikrein cleaves high-molecular-weight kininogen to form bradykinin."],
          ["Bradykinin acts locally", "It promotes pain, vasodilation, and vascular permeability. Kininases rapidly degrade it."]),
        points("How the response is turned down",
          "Loss of the stimulus and the short life of many mediators reduce signalling. IL-10, lipoxins, and other pro-resolving signals help restrain further recruitment."),
      ],
    },
    {
      id: "bruton", title: "Bruton disease (X-linked agammaglobulinaemia)",
      blocks: [
        flow("Mechanism :- BTK deficiency to recurrent infection",
          ["A pathogenic variant disrupts Bruton tyrosine kinase (BTK)", "The disorder is X-linked and typically affects boys. BTK normally transmits survival and differentiation signals during B-cell development."],
          ["B-cell maturation is blocked around the pre-B cell stage", "Few mature B cells reach the circulation. Plasma cells and antibody production are markedly reduced."],
          ["Antibody protection falls", "As maternal IgG wanes, recurrent infections such as otitis, sinusitis and pneumonia become apparent. Small tonsils and lymph nodes reflect reduced B-cell tissue."]),
        points("Diagnostic findings",
          "Measure age-adjusted serum immunoglobulins. IgG, IgA and IgM are typically low. Flow cytometry shows markedly reduced CD19-positive B cells, with T cells generally preserved.",
          "Identification of a pathogenic BTK variant supports a definitive molecular diagnosis in the appropriate clinical setting. BTK deficiency affects antibody production and is distinct from leukocyte adhesion or chemotaxis defects."),
        points("Treatment :- Long-term immunoglobulin replacement",
          "Specialist-managed immunoglobulin replacement supplies IgG and reduces recurrent bacterial infections. Treat breakthrough infections promptly. Monitor infection frequency, lung complications, and IgG trough levels.",
          "One US-labelled option for primary humoral immunodeficiency is 10% IV human immunoglobulin (Privigen, 100 mg/mL), 200–800 mg/kg IV every 3–4 weeks. Its US clinical studies for this indication included children from age 3 years. The immunology team individualises dosing and product choice for ongoing replacement."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["How does a leukocyte reach tissue?", "Margination → selectin-mediated rolling → integrin-mediated adhesion → diapedesis → chemotaxis."],
        ["How does a neutrophil kill ingested material?", "Opsonin-assisted recognition → engulfment → phagolysosome → oxidative and granule-mediated killing."],
        ["Which mediators drive the main events?", "Histamine and bradykinin promote leakage. PGE₂ contributes to pain and fever. LTB₄, C5a, and CXCL8 guide leukocytes. C3b opsonises targets."],
        ["What is the defect in Bruton disease?", "BTK dysfunction blocks B-cell maturation, producing very low circulating B cells and immunoglobulins."],
        ["Treatment :- Bruton disease", "Treat infections promptly, maintain long-term immunoglobulin replacement, and monitor IgG and infection burden."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Inflammation and Repair", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCBI Bookshelf :- Leukocyte–Endothelial Cell Adhesion", "https://www.ncbi.nlm.nih.gov/books/NBK53380/"],
    ["GeneReviews :- X-Linked Agammaglobulinemia", "https://www.ncbi.nlm.nih.gov/books/NBK1453/"],
    ["DailyMed :- Privigen US prescribing information", "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e5649da-75be-4a42-8eeb-4aeba562c401"],
  ],
};
