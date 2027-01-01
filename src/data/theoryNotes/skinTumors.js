import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Skin tumors",
  definition: [
    "Skin tumours arise from epidermal keratinocytes, melanocytes, appendages or other cutaneous cells. Melanoma is a malignant melanocytic neoplasm; basal cell carcinoma (BCC) is the commonest cutaneous malignancy in many populations.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Melanocytic tumours",
      types: [
        ["Melanocytic nevus", "Benign melanocytic proliferation."],
        ["Melanoma", "Malignant melanocytes, invasive disease can metastasise."],
      ],
    },
    {
      group: "Keratinocyte tumours",
      types: [
        ["Basal cell carcinoma", "Locally invasive, very rarely metastatic."],
        ["Squamous cell carcinoma", "Keratinocyte malignancy with variable metastatic risk."],
        ["Actinic keratosis", "UV-associated premalignant dysplastic keratinocytes."],
      ],
    },
  ],
  highlightTerms: [
    "melanoma",
    "ABCDE",
    "radial growth",
    "vertical growth",
    "Breslow thickness",
    "ulceration",
    "BRAF",
    "NRAS",
    "CDKN2A",
    "KIT",
    "SOX10",
    "Melan-A",
    "PTCH1",
    "SMO",
    "Hedgehog",
    "peripheral palisading",
    "retraction clefts",
    "rodent ulcer",
    "Mohs surgery",
  ],
  sections: [
    {
      id: "melanoma",
      title: "Melanoma :- risk factors, classification and pathogenesis",
      blocks: [
        points(
          "Risk factors",
          "Intermittent intense UV exposure/sunburn, pale skin, numerous or atypical nevi, family history and immunosuppression.",
          "Acral and mucosal melanomas have different molecular profiles; UV exposure is less central in acral lesions.",
          "Can arise de novo or within pre-existing nevus.",
        ),
        table(
          ["Classical subtype", "Typical site / clinical pattern", "Histology / growth"],
          [
            [
              "Superficial spreading (most common in many light-skinned populations)",
              "Trunk in men and legs in women commonly; irregular variegated patch",
              "Prominent radial growth with pagetoid scatter of atypical melanocytes.",
            ],
            [
              "Nodular",
              "Rapidly growing elevated nodule, any site",
              "Early vertical invasive growth with little radial component; often thicker at diagnosis.",
            ],
            [
              "Lentigo maligna melanoma",
              "Chronically sun-damaged face of older adults",
              "Lentiginous atypical junctional melanocytes, adnexal extension; long radial phase before invasion.",
            ],
            [
              "Acral lentiginous",
              "Palms, soles, nail apparatus; disproportionate share in darker-skinned populations",
              "Acral lentiginous proliferation and eventual invasive growth; subungual pigment may extend onto periungual skin.",
            ],
          ],
        ),
        flow(
          "Mechanism :- melanocyte transformation",
          [
            "UV or other genomic injury",
            "DNA damage and oncogenic signalling initiate abnormal melanocyte clones.",
          ],
          [
            "MAPK pathway activation",
            "BRAF (often V600E) or NRAS changes drive growth in many cutaneous melanomas; KIT alterations in subset acral/mucosal lesions.",
          ],
          [
            "Checkpoint loss and telomere maintenance",
            "CDKN2A, PTEN and TERT alterations may cooperate; hereditary CDKN2A predisposition possible.",
          ],
          [
            "Radial and vertical growth",
            "Atypical cells proliferate within epidermis/superficial dermis; acquisition of invasive growth enables deeper dermal expansion.",
          ],
          [
            "Metastasis",
            "Lymphatic and haematogenous spread; risk strongly related to thickness, ulceration and stage.",
          ],
        ),
      ],
    },
    {
      id: "morphology",
      title: "Melanoma morphology, recognition and prognosis",
      blocks: [
        illustration(
          "skin-tumors-comparison",
          "H&E teaching comparison of invasive cutaneous melanoma and basal cell carcinoma.",
          [
            "1. Melanoma :- pigmented atypical melanocytes and irregular dermal nests.",
            "2. Basal cell carcinoma :- basaloid nests with peripheral palisading and retraction clefts.",
          ],
          1536,
          1024,
          [
            [24, 57],
            [74, 60],
          ],
        ),
        table(
          ["ABCDE", "Clinical clue"],
          [
            ["A – Asymmetry", "Halves differ in shape/pigmentation."],
            ["B – Border", "Irregular, notched or poorly defined."],
            ["C – Colour", "Multiple colours or uneven pigment."],
            ["D – Diameter", "Often >6 mm, but small melanomas occur."],
            ["E – Evolution", "Change in size, shape, colour, surface or symptoms."],
          ],
        ),
        points(
          "Microscopy",
          "Atypical melanocytes with pleomorphism, prominent nucleoli, variable pigment, irregular confluent nests and/or single cells.",
          "Pagetoid upward scatter in superficial spreading type; invasive dermal nests fail normal maturation with depth; mitoses may occur below epidermis.",
          "IHC :- SOX10, S100, Melan-A and HMB45 in appropriate combinations. Amelanotic melanoma may lack visible pigment.",
        ),
        table(
          ["Prognostic feature", "Significance"],
          [
            [
              "Breslow thickness",
              "Depth in mm from granular layer (or ulcer base) to deepest invasive melanoma cell; key staging variable.",
            ],
            ["Ulceration", "Adverse staging feature."],
            ["Regional nodes / metastases", "Nodal and distant stage strongly determine prognosis."],
            [
              "Clark level (historical)",
              "Anatomic depth (I epidermis, II papillary, III fills papillary, IV reticular dermis, V subcutis); less important than Breslow for modern staging.",
            ],
          ],
        ),
        flow(
          "Treatment :- suspected and confirmed melanoma",
          [
            "Diagnostic biopsy",
            "Complete narrow-margin excisional biopsy where feasible, sufficiently deep for Breslow measurement. Adapt technique at difficult sites.",
          ],
          [
            "Stage and plan definitive excision",
            "Histology, Breslow and ulceration guide wide local excision; assess regional nodes and sentinel-node indication.",
          ],
          [
            "Wide local excision",
            "Remove scar/lesion with stage-appropriate lateral margins and adequate depth; preserve uninvolved functional structures and reconstruct if needed.",
          ],
          [
            "Nodal staging and aftercare",
            "Sentinel lymph node biopsy in eligible invasive melanoma; advanced disease may need immunotherapy or BRAF/MEK targeted treatment. Skin and nodal surveillance.",
          ],
        ),
      ],
    },
    {
      id: "bcc",
      title: "Basal cell carcinoma :- etiology, pathogenesis and morphology",
      blocks: [
        points(
          "Epidemiology and risk factors",
          "Commonest skin malignancy in many fair-skinned populations; typically older adults, sun-exposed head/neck, especially face.",
          "UV exposure, fair skin, immunosuppression, arsenic/radiation and inherited Gorlin syndrome (PTCH1).",
        ),
        flow(
          "Mechanism :- Hedgehog activation",
          ["Normal PTCH1 restrains SMO", "Without Hedgehog ligand, PTCH1 inhibits Smoothened signalling."],
          [
            "PTCH1 loss or activating SMO mutation",
            "Constitutive Hedgehog pathway activation removes inhibition.",
          ],
          [
            "GLI transcription and proliferation",
            "Basal/progenitor keratinocytes proliferate; UV mutations including TP53 can cooperate.",
          ],
          [
            "Local invasion",
            "Basaloid tumour grows into dermis, may destroy cartilage/bone if neglected; metastasis extremely rare.",
          ],
        ),
        table(
          ["Clinical / histological subtype", "Typical appearance"],
          [
            [
              "Nodular (commonest)",
              "Pearly papule/nodule with fine telangiectasia, central ulcer and rolled margin (rodent ulcer).",
            ],
            ["Superficial", "Erythematous scaly plaque, often trunk; superficial multiple tumour nests."],
            ["Pigmented", "Brown/black pigment in tumour; may mimic melanoma."],
            [
              "Morpheaform / infiltrative",
              "Indurated scar-like plaque; thin infiltrative cords in dense stroma, higher recurrence risk if incompletely excised.",
            ],
          ],
        ),
        points(
          "Histology",
          "Nests/cords of basaloid cells with scant cytoplasm and hyperchromatic nuclei.",
          "Peripheral palisading of nuclei, retraction clefts between tumour and mucinous stroma; connection to epidermis or appendage may occur.",
          "Infiltrative variants show irregular narrow nests and may lack classic features; BerEP4 often positive.",
        ),
        points(
          "Clinical diagnosis",
          "Persistent nonhealing pearly or ulcerated lesion; biopsy suspicious lesion and determine histologic subtype and site/risk.",
          "Local tissue destruction rather than metastasis is major morbidity.",
        ),
        flow(
          "Treatment :- BCC",
          ["Assess risk", "Site, size, borders, histology, recurrence and immune status determine treatment."],
          [
            "Definitive excision",
            "Standard excision with histological margin assessment for suitable low-risk lesions; selected superficial low-risk cases have other local treatments.",
          ],
          [
            "Mohs micrographic surgery",
            "For selected high-risk/recurrent or tissue-critical lesions, sequential mapped tissue layers are examined until margins clear.",
          ],
          [
            "Endpoint and aftercare",
            "Complete margin clearance preserving normal tissue; reconstruct defect and monitor recurrence/new lesions. Advanced unresectable disease may need Hedgehog inhibitors or immunotherapy.",
          ],
        ),
      ],
    },
    {
      id: "comparison",
      title: "Melanoma versus basal cell carcinoma",
      blocks: [
        table(
          ["Feature", "Melanoma", "BCC"],
          [
            ["Cell lineage", "Melanocyte", "Basal/progenitor keratinocyte"],
            [
              "Gross",
              "Irregular pigmented evolving lesion; may be amelanotic",
              "Pearly papule/ulcer, rolled edge, telangiectasia",
            ],
            [
              "Histology",
              "Atypical melanocytes, pagetoid scatter, dermal invasion",
              "Basaloid nests, peripheral palisading/retraction cleft",
            ],
            ["Key genes", "BRAF, NRAS, CDKN2A, KIT subset", "PTCH1, SMO, Hedgehog"],
            [
              "Spread",
              "Lymphatic and haematogenous metastases",
              "Locally destructive; metastasis exceptionally rare",
            ],
          ],
        ),
      ],
    },
    {
      id: "revision",
      title: "Revision table",
      blocks: [
        table(
          ["Question", "Remember"],
          [
            ["Melanoma recognition", "ABCDE; Breslow thickness and ulceration for staging."],
            ["Melanoma pathogenesis", "MAPK activation + checkpoint and progression changes."],
            ["BCC", "PTCH1/SMO Hedgehog pathway; pearly rodent ulcer and palisading/retraction."],
            [
              "Treatment / surgery",
              "Melanoma diagnostic biopsy → wide excision, sentinel node if indicated; BCC standard excision or Mohs by risk.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Skin", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCI :- Melanoma Treatment PDQ", "https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq"],
    ["NCI :- Skin Cancer Treatment PDQ", "https://www.cancer.gov/types/skin/hp/skin-treatment-pdq"],
    [
      "American Academy of Dermatology :- Melanoma guidelines",
      "https://www.aad.org/member/clinical-quality/guidelines/melanoma",
    ],
  ],
};
