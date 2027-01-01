import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Hypersensitivity",
  definition: [
    "Hypersensitivity is tissue injury caused by an inappropriate or excessive immune response. Reactions are classified by the principal effector mechanism.",
    "Type I is immediate hypersensitivity driven by IgE, mast cells, and basophils. An immediate reaction can be followed by a late inflammatory phase.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Antibody-mediated", types: [
      ["Type I :- Immediate", "Allergen cross-links mast-cell-bound IgE. Examples include allergic rhinitis and IgE-mediated anaphylaxis."],
      ["Type II :- Antibody against a fixed target", "IgG or IgM binds a cell-surface or matrix antigen, causing injury or modifying receptor function."],
      ["Type III :- Immune complex", "Soluble antigen–antibody complexes deposit and provoke inflammation."],
    ] },
    { group: "T-cell-mediated", types: [
      ["Type IV :- Cellular", "T cells activate inflammatory cells or directly kill target cells. Contact dermatitis is a common example."],
    ] },
  ],
  highlightTerms: ["IgE", "Th2", "IL-4", "IL-13", "IL-5", "FcεRI", "sensitisation", "cross-linking", "histamine", "tryptase", "leukotrienes", "PGD₂", "eosinophils", "late phase", "anaphylaxis", "epinephrine", "opsonisation", "C3b", "C5a", "granular", "linear", "serum sickness", "Arthus reaction", "Th1", "Th17", "IFN-γ", "IL-17", "perforin", "granzymes"],
  sections: [
    {
      id: "type-i", title: "Type I :- Sensitisation and re-exposure",
      blocks: [
        flow("Mechanism :- First exposure sensitises the mast cell",
          ["An antigen-presenting cell presents allergen", "In a susceptible person, allergen presentation favours differentiation of helper T cells towards a type 2 response."],
          ["B cells switch to IgE production", "IL-4 and IL-13, together with T-cell help, support class switching to allergen-specific IgE."],
          ["IgE binds high-affinity receptors", "The Fc portion of IgE binds FcεRI on mast cells and basophils. The outward antigen-binding ends remain available to recognise the allergen."]),
        flow("Mechanism :- Re-exposure activates the sensitised cell",
          ["Allergen cross-links adjacent bound IgE molecules", "Receptor clustering initiates intracellular signalling and activates the mast cell."],
          ["The immediate phase develops within minutes", "Preformed granule contents are released. Newly synthesised lipid mediators add vascular leakage, bronchoconstriction, and mucus secretion."],
          ["A late phase can follow hours later", "Cytokines and chemokines recruit eosinophils, type 2 lymphocytes, and other inflammatory cells. Inflammation can persist after the early mediator effects have declined."]),
        illustration("type-i-hypersensitivity-mast-cell", "A sensitised mast cell bearing surface IgE on the left and allergen cross-linking IgE with granule release on the right.", [
          "1. Sensitised mast cell :- Allergen-specific IgE is already bound to FcεRI.",
          "2. Re-exposure :- One allergen links adjacent IgE molecules.",
          "3. Degranulation :- The activated cell releases preformed mediators.",
        ], 1536, 1024, [[25, 19], [75, 16], [92, 72]]),
      ],
    },
    {
      id: "mediators", title: "Immediate and late mediators",
      blocks: [
        table(["Mediator group", "Examples", "What they do"], [
          ["Preformed granules", "Histamine, tryptase.", "Histamine increases vascular permeability and contributes to vasodilation, itch, and bronchial smooth-muscle contraction. Tryptase is a marker of mast-cell activation."],
          ["New lipid mediators", "LTC₄, LTD₄, LTE₄ and PGD₂.", "Cysteinyl leukotrienes cause sustained bronchoconstriction and promote leakage and mucus secretion. PGD₂ also contributes to bronchoconstriction and vasodilation."],
          ["Cytokines and chemokines", "IL-5 and eosinophil-recruiting signals.", "IL-5 supports eosinophil production and survival. Recruited eosinophils and other cells sustain inflammation and can injure tissue."],
        ]),
        table(["Clinical pattern", "Features and their basis"], [
          ["Allergic rhinitis", "Sneezing, nasal itch, watery discharge, and congestion follow local mediator release and mucosal swelling."],
          ["Urticaria and angioedema", "Urticaria produces itchy superficial wheals. Angioedema involves deeper dermal or submucosal swelling, which can affect the lips or airway."],
          ["Allergic asthma", "Wheeze, breathlessness, chest tightness, and cough reflect bronchoconstriction, mucosal swelling, and mucus. Late-phase inflammation helps sustain airway hyperreactivity."],
          ["Anaphylaxis", "Rapid combinations of urticaria or flushing, airway swelling, wheeze, gastrointestinal symptoms, hypotension, or collapse. Airway or circulatory compromise can occur without skin signs."],
        ]),
        points("Local and systemic involvement",
          "A local reaction reflects where the allergen and mediators act. Anaphylaxis reflects systemic mediator effects and can also arise through mechanisms other than IgE."),
      ],
    },
    {
      id: "type-ii", title: "Type II :- Antibody against a fixed target",
      blocks: [
        flow("Mechanism :- Target binding followed by one of three effects",
          ["IgG or IgM binds a fixed target", "The antigen is on a cell surface or in extracellular matrix, such as a basement membrane."],
          ["1. Opsonisation and cell loss", "IgG and complement C3b coat the target. Phagocytes bind through Fc or complement receptors and clear the cells. Terminal complement can lyse some targets. NK cells can also bind IgG-coated targets through CD16 and kill them by antibody-dependent cellular cytotoxicity."],
          ["2. Antibody-mediated inflammation", "Complement products such as C5a recruit leukocytes. Fc receptor engagement promotes release of enzymes and oxidants, injuring the tissue to which antibody is bound."],
          ["3. Altered receptor function", "An antibody can stimulate a receptor, block it, or promote its loss. The principal effect is changed cell function, even without major cell destruction."]),
        table(["Example", "Target or effector", "Clinical features"], [
          ["Warm autoimmune haemolytic anaemia", "IgG binds red-cell antigens and favours splenic clearance.", "Anaemia causes fatigue and pallor. Haemolysis can produce jaundice."],
          ["Immune thrombocytopenia", "Antibodies promote platelet clearance.", "Petechiae, easy bruising, and mucosal bleeding."],
          ["Anti-GBM disease", "Antibody binds type IV collagen in glomerular and sometimes alveolar basement membranes. Glomerular immunofluorescence typically shows linear IgG.", "Haematuria and rapidly declining kidney function. Pulmonary involvement can cause haemoptysis."],
          ["Graves disease", "Antibody stimulates the TSH receptor.", "Goitre, heat intolerance, palpitations, tremor, and weight loss from increased thyroid hormone action."],
          ["Acetylcholine receptor-positive myasthenia gravis", "Antibodies impair acetylcholine receptor signalling and reduce functional receptor number.", "Fluctuating fatigable weakness, commonly with ptosis or diplopia. Bulbar muscles can also be affected."],
        ]),
      ],
    },
    {
      id: "type-iii", title: "Type III :- Immune complex-mediated injury",
      blocks: [
        flow("Mechanism :- Soluble complexes to tissue inflammation",
          ["Soluble antigen and antibody form immune complexes", "Antigen may be foreign or self. Complexes that persist after normal clearance are more likely to deposit."],
          ["Complexes deposit in susceptible sites", "They can collect in small vessels, glomeruli, joints, or tissue exposed to antigen locally. On immunofluorescence, deposits often appear granular."],
          ["Complement and Fc receptors recruit and activate leukocytes", "Complement fragments such as C5a attract neutrophils. Neutrophils release oxidants and enzymes at sites of deposition."],
          ["The tissue response determines the symptoms", "Vascular inflammation can produce purpura. Glomerular injury can cause haematuria and proteinuria. Joint deposition can cause pain and swelling."]),
        table(["Example", "Pattern", "Clinical features"], [
          ["Serum sickness", "Systemic immune complex reaction developing days to about two weeks after exposure to a triggering antigen.", "Fever, rash, and arthralgia are typical. Lymph node swelling or renal involvement can occur."],
          ["Arthus reaction", "Local immune complex reaction in a previously sensitised person, usually arising within hours.", "Painful erythema, swelling, and induration at the site. Severe reactions can cause local haemorrhage or necrosis."],
          ["Lupus nephritis", "Glomerular deposition of immune complexes, with complement activation.", "Proteinuria, haematuria, hypertension, or reduced kidney function. Mild urinary abnormalities may be the first clue."],
        ]),
        points("Distinguish Type II from Type III",
          "Type II antibody binds a target already fixed in the tissue, producing linear staining in anti-GBM disease. Type III injury follows accumulation of immune complexes, often producing granular staining."),
      ],
    },
    {
      id: "type-iv", title: "Type IV :- T-cell-mediated injury",
      blocks: [
        flow("Mechanism :- Sensitisation followed by delayed inflammation or cytotoxicity",
          ["Antigen exposure primes T cells", "Antigen-presenting cells activate antigen-specific T cells. Some become memory cells that respond on re-exposure."],
          ["CD4-positive T cells recruit and activate inflammatory cells", "Th1 cells release IFN-γ, which activates macrophages. Th17-cell IL-17 promotes recruitment of neutrophils and other inflammatory cells. Classic delayed reactions take time because cells must accumulate and become active."],
          ["Persistent antigen can sustain a granuloma", "Continuing T-cell activation keeps macrophages activated. Aggregates of epithelioid macrophages and sometimes giant cells can form around poorly cleared stimuli."],
          ["CD8-positive T cells can directly kill target cells", "Cytotoxic T cells recognise peptide on MHC class I. They induce apoptosis through perforin and granzymes or Fas ligand signalling."]),
        table(["Example", "Mechanism", "Clinical features"], [
          ["Allergic contact dermatitis", "Sensitised T cells react after skin re-exposure to a contact allergen such as nickel.", "Itchy erythema, papules or vesicles in the contact area, typically developing after a delay."],
          ["Tuberculin skin reaction", "Recall T-cell response recruits and activates mononuclear cells at the test site.", "Palpable induration develops. The classic test is read at 48–72 hours and measures induration."],
          ["Granulomatous inflammation", "A persistent antigen drives T-cell activation of macrophages.", "Organ-specific findings reflect the site of granulomas. Biopsy may show epithelioid macrophages and giant cells."],
          ["Type 1 diabetes mellitus", "Immune-mediated β-cell loss includes cytotoxic T-cell injury.", "Insulin deficiency can present with polyuria, polydipsia, and weight loss, sometimes with ketoacidosis."],
        ]),
      ],
    },
    {
      id: "anaphylaxis", title: "Anaphylaxis :- Recognition and immediate management",
      blocks: [
        flow("Clinical sequence :- Time-critical priorities",
          ["1. Recognise the emergency and call for help", "Rapid airway, breathing, or circulatory compromise after a likely trigger can indicate anaphylaxis. Skin signs may be absent. Stop exposure when feasible."],
          ["2. Give intramuscular epinephrine promptly", "Use epinephrine 1 mg/mL in the mid-anterolateral thigh, 0.01 mg/kg per dose up to 0.5 mg under WAO guidance. Simplified age examples are 0.15 mg at 1–5 years, 0.3 mg at 6–12 years, and 0.5 mg in teenagers and adults. Use weight-based dosing in small infants."],
          ["3. Position and support circulation and breathing", "Keep the patient supine if tolerated, adjusting for breathing difficulty, pregnancy or vomiting. Give oxygen and IV crystalloid when indicated."],
          ["4. Reassess and repeat if required", "Repeat IM epinephrine every 5–15 minutes for ongoing symptoms under WAO guidance. Escalate refractory cases to a monitored emergency specialist team."],
          ["5. Observe and address recurrence risk", "Use severity and response to guide observation. Arrange trigger assessment, an emergency action plan, and an epinephrine device when indicated."]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["How does sensitisation occur?", "Allergen → type 2 helper response → IL-4/IL-13 and IgE class switching → IgE binds mast-cell FcεRI."],
        ["What triggers the reaction?", "Re-exposure cross-links IgE. Granule release and new lipid mediators cause the rapid phase. Recruited inflammatory cells sustain the late phase."],
        ["What distinguishes Type II?", "Antibody binds a fixed target, producing cell clearance, local inflammation, or altered receptor function."],
        ["What distinguishes Type III?", "Immune complexes accumulate in tissue, activate complement, and recruit neutrophils. Look for serum sickness, Arthus reaction, or immune complex nephritis."],
        ["What distinguishes Type IV?", "Sensitised T cells cause cytokine-driven inflammation or directly kill target cells. Contact dermatitis and the tuberculin reaction illustrate delayed inflammation."],
        ["Management :- Anaphylaxis", "Recognise and call for help, give IM epinephrine promptly, support breathing and circulation, repeat as needed, and plan observation and follow-up."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Hypersensitivity reactions", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["World Allergy Organization :- Anaphylaxis guidance", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/"],
    ["WAO White Book on Allergy (2026) :- Anaphylaxis", "https://www.worldallergyorganizationjournal.org/article/S1939-4551%2826%2900171-7/fulltext"],
  ],
};
