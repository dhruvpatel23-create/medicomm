export default {
  "title": "Vulval pathology",
  "definition": [
    "Vulval disorders include cysts, inflammatory dermatoses, epithelial precursors and invasive tumours. Persistent focal lesions require clinicopathological assessment."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Non-neoplastic",
      "types": [
        [
          "Bartholin disease",
          "Duct obstruction or abscess."
        ],
        [
          "Dermatoses",
          "Lichen sclerosus and lichen simplex chronicus."
        ]
      ]
    },
    {
      "group": "Neoplastic",
      "types": [
        [
          "Squamous",
          "HPV-associated HSIL and HPV-independent dVIN pathways."
        ],
        [
          "Other",
          "Extramammary Paget disease and melanoma."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Bartholin",
    "lichen sclerosus",
    "HSIL",
    "dVIN",
    "p16",
    "p53",
    "Paget cells",
    "sentinel node"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Benign and inflammatory disease",
      "blocks": [
        {
          "image": "/theory-notes/pathology/vulval-vaginal-pathology.webp",
          "width": 1536,
          "height": 1024,
          "alt": "H&E illustrations of vulval lichen sclerosus, extramammary Paget disease and vaginal embryonal rhabdomyosarcoma.",
          "markers": [
            [
              17,
              38
            ],
            [
              54,
              36
            ],
            [
              84,
              26
            ]
          ],
          "labels": [
            "1. Lichen sclerosus :- homogeneous superficial dermal collagen below thinned epithelium.",
            "2. Paget disease :- large pale atypical cells within the epidermis.",
            "3. Sarcoma botryoides :- dense malignant cambium layer under the squamous surface."
          ],
          "caption": "Generated pathology teaching illustration."
        },
        {
          "headers": [
            "Condition",
            "Morphology and presentation"
          ],
          "rows": [
            [
              "Bartholin cyst or abscess",
              "Posterolateral vestibular duct obstruction produces cyst; infection causes tender abscess. Persistent or atypical new mass, especially at age 40 or older, warrants assessment for malignancy."
            ],
            [
              "Lichen sclerosus",
              "Pruritic porcelain-white atrophic plaques, basal injury and homogenised superficial dermal collagen. Can scar and predispose to HPV-independent SCC."
            ],
            [
              "Lichen simplex chronicus / squamous hyperplasia",
              "Itch–scratch cycle with thickened plaques, hyperkeratosis and acanthosis; biopsy atypical areas."
            ],
            [
              "Condyloma acuminatum",
              "Papillary wart with koilocytosis, usually low-risk HPV 6/11."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Precursors, cancer and treatment",
      "blocks": [
        {
          "label": "Two pathways to vulval SCC",
          "flow": [
            [
              "HPV-associated vulval HSIL",
              "Persistent high-risk HPV with E6/E7 activity, block p16 and basaloid or warty atypia; often multifocal."
            ],
            [
              "HPV-independent dVIN",
              "Often in older patients with lichen sclerosus; basal atypia and premature maturation, p16 non-block and frequently abnormal p53."
            ],
            [
              "Invasion and spread",
              "Irregular epithelial nests invade stroma. Depth and groin nodal involvement influence treatment and prognosis."
            ]
          ]
        },
        {
          "headers": [
            "Lesion",
            "Diagnostic clues"
          ],
          "rows": [
            [
              "Invasive SCC",
              "Ulcer, plaque or exophytic mass with itching, pain or bleeding. Biopsy and measure invasion."
            ],
            [
              "Extramammary Paget disease",
              "Chronic red eczematous plaque; large pale mucinous cells in epidermis, usually CK7 positive. Evaluate for underlying or secondary malignancy when indicated."
            ],
            [
              "Melanoma",
              "Irregular pigmented or amelanotic lesion; SOX10/S100 and melanocytic markers support diagnosis."
            ]
          ]
        },
        {
          "title": "Treatment",
          "points": [
            "Persistent suspicious areas need biopsy. Manage inflammatory dermatoses and monitor lichen sclerosus. Confirmed dVIN generally requires excision to exclude occult invasion.",
            "Symptomatic Bartholin abscess can be drained with a Word catheter or marsupialisation as appropriate; persistent atypical lesions require evaluation."
          ]
        },
        {
          "label": "Operation :- local vulval cancer excision",
          "flow": [
            [
              "Define extent",
              "Map tumour location, depth and midline proximity; assess groins."
            ],
            [
              "Resect with adequate margins",
              "Preserve clitoris, urethra and anus where oncologically feasible. Sentinel node staging in eligible selected early disease, with alternate groin treatment by risk."
            ],
            [
              "Aftercare",
              "Review margins and nodes; address wound care, lymphoedema risk and adjuvant treatment."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Question",
            "Recall"
          ],
          "rows": [
            [
              "HSIL vs dVIN",
              "Block p16 HPV-associated vs basal atypia often with lichen sclerosus."
            ],
            [
              "Paget",
              "Pale malignant glandular cells within epidermis."
            ],
            [
              "Treatment / surgery",
              "Biopsy suspicious lesions; local excision and risk-adapted groin staging for eligible SCC."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Robbins & Kumar Basic Pathology, 11th edition",
      "https://shop.elsevier.com/books/robbins-and-kumar-basic-pathology/kumar/978-0-323-79018-5"
    ],
    [
      "NCI vulvar cancer PDQ",
      "https://www.cancer.gov/types/vulvar/hp/vulvar-treatment-pdq"
    ],
    [
      "CDC anogenital warts",
      "https://www.cdc.gov/std/treatment-guidelines/anogenital-warts.htm"
    ]
  ]
};
