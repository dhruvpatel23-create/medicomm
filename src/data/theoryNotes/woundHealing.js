import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Wound healing",
  definition: [
    "Wound healing restores the barrier and structural continuity of injured tissue. It combines regeneration of surviving cells with repair by connective tissue where normal structure has been lost.",
    "The four overlapping phases are haemostasis, inflammation, proliferation, and remodelling.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Primary union (first intention)", types: [
      ["Closely opposed wound edges", "A clean incision with little tissue loss heals with a narrow scar and minimal contraction."],
    ] },
    { group: "Secondary union (second intention)", types: [
      ["Open defect with tissue loss", "Granulation tissue fills the gap. Epithelial migration, contraction, and scarring are more extensive."],
    ] },
    { group: "Delayed primary closure (third intention)", types: [
      ["Initial open management followed by closure", "Selected wounds are closed later, when contamination and tissue viability have been reassessed."],
    ] },
  ],
  highlightTerms: [
    "haemostasis", "inflammation", "proliferation", "remodelling", "fibrin", "neutrophils", "macrophages",
    "VEGF", "TGF-β", "PDGF", "angiogenesis", "granulation tissue", "fibroblasts", "keratinocytes",
    "myofibroblasts", "type III collagen", "type I collagen", "MMPs", "TIMPs", "tensile strength",
    "dehiscence", "hypertrophic scar", "keloid", "contracture", "vitamin C", "ischaemia",
  ],
  sections: [
    {
      id: "early-phases", title: "Phase 1 and 2 :- Haemostasis and inflammation",
      blocks: [
        flow("Mechanism :- Seal the wound and clear the damaged tissue",
          ["Haemostasis :- Vascular injury exposes matrix and tissue factor", "Transient vasoconstriction limits bleeding. Platelets adhere to exposed matrix, including through von Willebrand factor, then activate and aggregate."],
          ["Fibrin stabilises the platelet plug", "Thrombin converts fibrinogen to fibrin. The clot limits blood loss and provides a temporary matrix for incoming cells. Activated platelets release signals such as PDGF and TGF-β."],
          ["Inflammation :- Neutrophils enter early", "Inflammatory mediators recruit neutrophils. They remove microbes and damaged material near the wound."],
          ["Macrophages take over clearance and promote repair", "Recruited monocytes differentiate into macrophages. These remove debris and spent neutrophils, and release growth factors that support new vessels, fibroblasts and epithelial repair."]),
      ],
    },
    {
      id: "proliferation", title: "Phase 3 :- Proliferation and granulation tissue",
      blocks: [
        points("What fills the defect?",
          "Granulation tissue consists of newly formed capillaries, fibroblasts, and loose extracellular matrix. The many delicate vessels give it a red, granular appearance.",
          "Keratinocytes at the wound margin loosen their attachments, migrate over the provisional matrix, proliferate, and re-establish the epidermal barrier. Surviving skin appendages can also supply keratinocytes in partial-thickness wounds."),
        flow("Mechanism :- Angiogenesis",
          ["Hypoxia and repair signals stimulate nearby vessels", "VEGF promotes endothelial activity. Local vessels dilate and become more permeable."],
          ["Capillary sprouts grow into the wound", "Basement membrane is remodelled. Endothelial cells migrate along the matrix and proliferate behind the leading tip."],
          ["Vessels develop lumens and stabilise", "Sprouts connect and carry blood. Recruitment of pericytes and restoration of basement membrane support vessel maturation."]),
        flow("Mechanism :- Fill the gap and reduce its size",
          ["Fibroblasts enter and expand", "PDGF and other signals recruit and stimulate fibroblasts. TGF-β favours deposition of extracellular matrix."],
          ["Fibroblasts build the early scaffold", "The repair bed accumulates fibronectin and early collagen, notably type III collagen."],
          ["Myofibroblasts contract the wound", "Fibroblasts with a contractile phenotype pull the edges inward. This contributes especially to closure of large wounds healing by second intention."]),
      ],
    },
    {
      id: "remodelling", title: "Phase 4 :- Remodelling and wound strength",
      blocks: [
        flow("Mechanism :- Granulation tissue to mature scar",
          ["Collagen turnover changes the matrix", "Matrix metalloproteinases (MMPs) degrade matrix components. Their tissue inhibitors (TIMPs) help regulate the balance between degradation and deposition."],
          ["Stronger collagen predominates", "Type I collagen becomes more prominent as early type III collagen is remodelled. Fibres reorganise and cross-link, increasing tensile strength."],
          ["Cellularity and vascularity decline", "Many capillaries and fibroblasts regress. The scar becomes paler, less cellular, and mechanically stronger over weeks to months."]),
        points("Strength and timing",
          "A freshly closed wound has little intrinsic tensile strength and relies on external support or tissue apposition. Strength increases over time. A mature scar generally reaches only about 70–80% of normal skin strength.",
          "The phases overlap. Wound size, infection, circulation, and comorbidities change the timing."),
      ],
    },
    {
      id: "primary-secondary", title: "Healing by first and second intention",
      blocks: [
        illustration("wound-healing-primary-secondary", "Cross-sections of a narrow apposed wound and a wider open wound with a vascular granulation bed and migrating epidermal edges.", [
          "1. First intention :- A narrow incision has little space to fill.",
          "2. Second intention :- A broad capillary-rich granulation bed fills the open defect.",
          "3. Epithelial edge :- Keratinocytes migrate inward from the wound margin.",
        ], 1536, 1024, [[25, 39], [76, 57], [86, 42]]),
        table(["Feature", "First intention", "Second intention"], [
          ["Wound", "Clean surgical incision with edges held together.", "Open or large tissue defect with edges separated."],
          ["Clot and inflammation", "Small clot and limited inflammatory response.", "Larger clot, more debris and generally more inflammation."],
          ["Granulation tissue", "Small amount bridges the narrow gap.", "More tissue is needed to fill the defect before surface closure."],
          ["Re-epithelialisation and contraction", "Short migration distance and little contraction.", "Longer migration distance and prominent myofibroblast-driven contraction."],
          ["Scar", "Usually narrow.", "Usually broader because of greater tissue loss and matrix deposition."],
        ]),
        points("A clean apposed incision :- Approximate sequence",
          "By about 24 hours, neutrophils collect at the edges and epithelial migration begins. Over the next few days macrophages become prominent and granulation tissue enters the defect.",
          "Around the end of the first week, the epidermal covering is restored and the incision contains capillaries and developing collagen. In later weeks collagen accumulates as the early vessels regress."),
      ],
    },
    {
      id: "factors", title: "Factors affecting wound healing",
      blocks: [
        table(["Local factor", "Why it delays or alters repair"], [
          ["Infection", "Prolongs inflammation and can add tissue damage, delaying progression to proliferation."],
          ["Poor perfusion, venous stasis, or oedema", "Reduces effective oxygen and nutrient delivery. Oxygen supports antimicrobial killing and collagen formation."],
          ["Pressure, shear, or excessive tension", "Causes repeated tissue injury or pulls healing edges apart."],
          ["Foreign material or devitalised tissue", "Sustains inflammation and can act as a focus for infection."],
          ["Wound size, depth, and tissue type", "A larger gap needs more granulation tissue, collagen, and epithelial migration. Tissue with limited regenerative ability heals mainly by scarring."],
        ]),
        table(["Systemic factor", "Mechanism"], [
          ["Diabetes", "Vascular disease, altered leukocyte function, and neuropathy can impair repair or permit repeated injury."],
          ["Protein deficiency", "Limits the substrate needed for new tissue and matrix."],
          ["Vitamin C deficiency", "Impairs hydroxylation of collagen precursors, weakening collagen and repair."],
          ["Glucocorticoids", "Can reduce inflammatory repair signalling, TGF-β activity and collagen deposition, leading to a weaker scar."],
          ["Smoking", "Reduces oxygen delivery and impairs perfusion, slowing repair."],
        ]),
      ],
    },
    {
      id: "complications", title: "Abnormal healing and complications",
      blocks: [
        illustration("wound-healing-hypertrophic-scar-keloid", "Side-by-side clinical illustrations on brown skin. The raised hypertrophic scar remains inside a dashed outline of the original wound. The lobulated keloid extends outside the same-sized outline.", [
          "1. Hypertrophic scar :- The raised linear scar stays within the original wound, shown by the dashed outline.",
          "2. Keloid :- The raised, lobulated scar grows beyond the dashed outline into nearby skin.",
        ], 1774, 887, [[23, 44], [80, 62]]),
        table(["Complication", "Distinguishing feature"], [
          ["Dehiscence", "A healing wound separates when its strength is insufficient for the load on it."],
          ["Chronic ulcer", "Persistent injury, often due to vascular insufficiency, venous disease, or pressure, prevents durable surface closure."],
          ["Hypertrophic scar", "Raised scar remains within the original wound boundaries and can regress."],
          ["Keloid", "Excess scar extends beyond the original wound boundaries and tends to persist."],
          ["Exuberant granulation tissue", "Granulation tissue rises above the surrounding skin and can impede epithelial migration."],
          ["Contracture", "Excess contraction distorts tissue or restricts movement, for example across a joint following a deep burn."],
        ]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What is the order of the phases?", "Haemostasis → inflammation → proliferation → remodelling. The phases overlap."],
        ["What defines granulation tissue?", "New capillaries, fibroblasts, and loose matrix. VEGF promotes angiogenesis and TGF-β promotes matrix deposition."],
        ["Why does a secondary wound contract more?", "A wider defect needs more granulation tissue and greater myofibroblast-driven contraction."],
        ["How does a scar strengthen?", "Type I collagen predominates as the matrix is remodelled. Reorganisation and cross-linking increase strength."],
        ["What delays healing?", "Look for infection, poor perfusion, pressure or tension, retained material, diabetes, nutritional deficiency, and glucocorticoid exposure."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Tissue Repair", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCBI Bookshelf :- Wound Healing Phases", "https://www.ncbi.nlm.nih.gov/books/NBK470443/"],
    ["Wound Healing: A Comprehensive Review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8432991/"],
    ["DermNet :- Keloids and hypertrophic scars", "https://dermnetnz.org/topics/keloid-and-hypertrophic-scar"],
  ],
};
