import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Cellular pigments",
  definition: [
    "Pigments are coloured substances found in cells or tissues. Some are normal, such as the melanin that gives skin its colour.",
    "Pigments can accumulate after exposure, bleeding, iron overload, or normal ageing. Their colour, location, and special stains help identify them.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Endogenous", types: [["Made within the body", "Melanin and lipofuscin."], ["Related to heme breakdown", "Hemosiderin contains iron. Bilirubin does not."]] },
    { group: "Exogenous", types: [["Inhaled material", "Carbon in lung and lymph-node macrophages."], ["Introduced through the skin", "Tattoo pigment in the dermis."]] },
  ],
  highlightTerms: [
    "melanocytes", "tyrosinase", "melanosomes", "keratinocytes", "melanin", "Fontana–Masson", "albinism", "vitiligo",
    "hemosiderin", "ferritin", "Perls Prussian blue", "siderophages", "heart failure cells", "hemosiderosis", "hemochromatosis",
    "lipofuscin", "lipid peroxidation", "residual bodies", "brown atrophy", "ceroid", "bilirubin", "biliverdin", "cholestasis",
    "anthracosis", "carbon", "tattoo pigment", "macrophages", "transferrin saturation",
  ],
  sections: [
    {
      id: "melanin", title: "Melanin",
      blocks: [
        points("Origin and appearance",
          "Melanin is a brown to black pigment produced by melanocytes. In normal skin, most visible epidermal melanin is in basal and nearby keratinocytes.",
          "Melanin helps protect nuclear DNA from ultraviolet radiation. It is also present in hair and parts of the eye."),
        flow("Mechanism :- Formation and transfer of melanin",
          ["Melanocytes take up tyrosine", "Tyrosinase catalyses the early steps through DOPA and dopaquinone."],
          ["Pigment forms inside melanosomes", "These granules mature inside the melanocyte."],
          ["Melanosomes move into keratinocytes", "Pigment often gathers above the nucleus, where it helps shield DNA from ultraviolet light."]),
        points("When pigmentation changes",
          "Ultraviolet exposure increases melanogenesis. Post-inflammatory hyperpigmentation can include melanin in dermal macrophages, called melanophages.",
          "Albinism :- Inherited impairment of melanin production. In common forms, melanocytes are present but pigment production is reduced.",
          "Vitiligo :- Loss of functional melanocytes in affected areas. Some melanocytic tumours contain melanin, but colour alone cannot establish a diagnosis."),
      ],
    },
    {
      id: "hemosiderin", title: "Hemosiderin",
      blocks: [
        points("Origin and appearance",
          "Hemosiderin is a coarse golden-brown storage pigment containing iron. It consists largely of aggregated, partly degraded ferritin in lysosomes.",
          "Perls Prussian blue stains ferric iron blue. This helps distinguish hemosiderin from other brown pigments."),
        flow("Mechanism :- How a bruise leaves iron pigment",
          ["Red cells escape into tissue", "A bleed leaves hemoglobin outside the normal circulation."],
          ["Macrophages remove the red cells", "Heme is broken down. Iron released from heme can be reused or stored."],
          ["Iron accumulates in lysosomes", "With enough local iron, macrophages develop visible hemosiderin granules."]),
        table(["Setting", "Where the pigment collects", "Classic clue"], [
          ["Local hemorrhage", "Macrophages near the bleed.", "A healing bruise or an old hemorrhage."],
          ["Chronic pulmonary congestion", "Alveolar macrophages after red cells leak into air spaces.", "Siderophages are called heart failure cells in this setting."],
          ["Systemic iron overload", "Variable deposits in macrophages and parenchymal cells, depending on the cause.", "Increased absorption in hereditary hemochromatosis, or repeated transfusions in secondary iron overload."],
        ]),
        points("Hemosiderosis and hemochromatosis",
          "Hemosiderosis describes excess deposition of hemosiderin. Deposition alone does not establish organ injury.",
          "Hereditary hemochromatosis is an iron-loading disorder, most often related to HFE variants. Long-standing overload can injure liver, pancreas, heart, and other organs.",
          "Suspected systemic overload is assessed with transferrin saturation, ferritin, and further tests suited to the cause. Ferritin can also rise with inflammation."),
        illustration("cellular-pigments-microscopy", "Three fields showing basal epidermal melanin, perinuclear cardiac lipofuscin, and Prussian-blue-positive alveolar macrophages.", [
          "1. Melanin :- Brown granules near the basal layer of the epidermis.",
          "2. Lipofuscin :- Fine golden-brown granules beside a cardiac myocyte nucleus.",
          "3. Hemosiderin :- The iron in these alveolar macrophages stains blue with Perls Prussian blue.",
        ], 2172, 724, [[16, 56], [54, 40], [87, 44]]),
      ],
    },
    {
      id: "lipofuscin", title: "Lipofuscin",
      blocks: [
        points("Origin and appearance",
          "Lipofuscin is a fine yellow-brown, often perinuclear pigment in long-lived cells, especially in heart, liver, and neurons.",
          "It is called wear-and-tear pigment. Ordinary age-related deposits usually do not harm the cell.",
          "Brown atrophy :- A small, atrophic organ such as the heart may look brown when lipofuscin is abundant."),
        flow("Mechanism :- Why lipofuscin persists",
          ["Membrane lipids undergo oxidation", "Lipid peroxidation produces material that is hard to degrade."],
          ["Lysosomes digest damaged cell components", "Some oxidised lipid and protein residues remain."],
          ["Residual bodies accumulate over time", "The granules become visible near the nucleus."]),
        points("Related pigment", "Ceroid is a related oxidised lipid-protein pigment that may accumulate in pathologic settings. The terms can overlap in tissue descriptions."),
      ],
    },
    {
      id: "other", title: "Other pigments and how to tell them apart",
      blocks: [
        table(["Pigment", "Typical finding", "Identification clue"], [
          ["Bilirubin", "Yellow-green material in cholestasis, often in bile canaliculi. Its accumulation in tissues causes jaundice.", "Formed from heme through biliverdin. Contains no iron. Hall or Fouchet staining can demonstrate bile pigment."],
          ["Carbon", "Black granules in lung macrophages and draining lymph nodes. This deposition is called anthracosis.", "Inhaled carbon comes from polluted air, smoke, or dust. Simple anthracosis differs from fibrotic coal workers' pneumoconiosis."],
          ["Tattoo pigment", "Persistent coloured material in dermal macrophages and extracellular dermis.", "The location and exposure history help identify it. Some pigment may reach regional nodes."],
          ["Formalin pigment", "Brown-black granules in acidic formalin-fixed, blood-rich tissue.", "Acid formaldehyde hematin is a processing artefact. It can mimic true endogenous pigment."],
        ]),
        points("Practical stain clues",
          "Melanin :- Fontana–Masson can highlight melanin, but other reducing substances can also react. Interpret the stain with the distribution and morphology.",
          "Hemosiderin :- Coarse granules turn blue with Perls Prussian blue.",
          "Lipofuscin :- Fine, often perinuclear granules may autofluoresce. Their distribution helps separate them from iron and melanin."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Pigment", "What to remember"], [
        ["Melanin", "Tyrosinase makes pigment within melanosomes. Melanocytes transfer melanosomes to keratinocytes."],
        ["Hemosiderin", "Coarse golden-brown iron storage granules. Perls Prussian blue is the key stain."],
        ["Lipofuscin", "Fine perinuclear yellow-brown wear-and-tear pigment. Abundant pigment can cause brown atrophy."],
        ["Bilirubin", "Iron-free heme breakdown product. May appear as yellow-green bile plugs in cholestasis."],
        ["Exogenous pigments", "Carbon in pulmonary macrophages and tattoo pigment in the dermis."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 2", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["Robbins Basic Pathology, 10th ed. :- Intracellular accumulations", "https://studylib.net/doc/27847299/robbins-basic-pathology-10th-edition"],
    ["EASL :- Clinical practice guidelines on haemochromatosis", "https://pubmed.ncbi.nlm.nih.gov/35662478/"],
  ],
};
