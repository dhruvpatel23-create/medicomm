export default {
  "title": "Myometrial and endometrial stromal tumours",
  "definition": [
    "Uterine mesenchymal tumours arise from smooth muscle or endometrial stroma. Behaviour depends on histotype, growth pattern, atypia, mitoses and tumour-cell necrosis."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Smooth muscle",
      "types": [
        [
          "Leiomyoma",
          "Benign circumscribed smooth muscle tumour."
        ],
        [
          "STUMP",
          "Uncertain malignant potential."
        ],
        [
          "Leiomyosarcoma",
          "Malignant smooth muscle tumour."
        ]
      ]
    },
    {
      "group": "Stromal and mixed",
      "types": [
        [
          "Endometrial stromal nodule",
          "Benign circumscribed stroma."
        ],
        [
          "Stromal sarcoma",
          "Low- or high-grade infiltrative tumour."
        ],
        [
          "Adenosarcoma",
          "Benign glands and malignant stroma."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "leiomyoma",
    "STUMP",
    "coagulative tumour-cell necrosis",
    "MED12",
    "JAZF1",
    "YWHAE",
    "BCOR",
    "adenosarcoma"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Smooth muscle tumours",
      "blocks": [
        {
          "image": "/theory-notes/pathology/uterine-smooth-muscle.webp",
          "width": 1536,
          "height": 1024,
          "alt": "H&E comparison of bland leiomyoma and pleomorphic leiomyosarcoma.",
          "labels": [
            "1. Leiomyoma :- orderly bland interlacing fascicles.",
            "2. Leiomyosarcoma :- pleomorphic smooth muscle and abrupt tumour necrosis."
          ],
          "markers": [
            [
              25,
              50
            ],
            [
              75,
              52
            ]
          ],
          "caption": "Generated pathology teaching illustration."
        },
        {
          "headers": [
            "Feature",
            "Leiomyoma",
            "Conventional spindle-cell leiomyosarcoma"
          ],
          "rows": [
            [
              "Gross",
              "Firm, circumscribed, white whorled masses, often multiple",
              "Often solitary fleshy soft infiltrative mass with haemorrhage/necrosis"
            ],
            [
              "Microscopy",
              "Uniform spindle cells with cigar-shaped nuclei and few mitoses",
              "Marked atypia, high mitotic activity and abrupt coagulative tumour-cell necrosis"
            ],
            [
              "Mechanism",
              "Hormone-responsive; MED12 alterations common in subsets",
              "Usually arises de novo; complex genomic alterations"
            ],
            [
              "Clinical",
              "Bleeding, pressure, infertility or incidental; submucosal lesions often bleed",
              "Bleeding, enlarging mass or pain; haematogenous spread, often lung"
            ]
          ]
        },
        {
          "title": "Grading pitfalls",
          "points": [
            "Conventional spindle-cell leiomyosarcoma typically shows at least two of diffuse moderate/severe atypia, elevated mitoses (classically ≥10 per 10 HPF), and coagulative tumour-cell necrosis. Epithelioid and myxoid types use different criteria.",
            "STUMP meets neither unequivocally benign nor malignant criteria. Thorough sampling and follow-up matter.",
            "Coagulative tumour-cell necrosis shows abrupt transition between viable and dead tumour. Infarct-type necrosis often has granulation or hyalinisation at its border."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Endometrial stromal and mixed tumours",
      "blocks": [
        {
          "headers": [
            "Entity",
            "Morphology and genetics"
          ],
          "rows": [
            [
              "Stromal nodule",
              "Circumscribed pushing border; no lymphovascular invasion. Adequate interface sampling is decisive."
            ],
            [
              "Low-grade stromal sarcoma",
              "Uniform proliferative-type stromal cells around arterioles, tongue-like myometrial and vascular invasion, often ER/PR and CD10; JAZF1-related fusion in subset."
            ],
            [
              "High-grade stromal sarcoma",
              "High-grade round or spindle morphology; YWHAE or BCOR alterations in defined subsets; aggressive behaviour."
            ],
            [
              "Undifferentiated uterine sarcoma",
              "High-grade destructive tumour without specific differentiation after excluding defined entities."
            ],
            [
              "Adenosarcoma",
              "Benign or mildly atypical glands with malignant periglandular stromal cuffing and leaf-like projections. Sarcomatous overgrowth worsens prognosis."
            ]
          ]
        },
        {
          "label": "Definitive management",
          "flow": [
            [
              "Benign symptomatic leiomyoma",
              "Select medical therapy, hysteroscopic myomectomy for suitable submucosal lesion, other myomectomy for uterine preservation or hysterectomy."
            ],
            [
              "Suspected sarcoma",
              "Plan intact en bloc hysterectomy with oncology input. Avoid uncontained morcellation and protect ureters, bladder and bowel."
            ],
            [
              "Endpoint and aftercare",
              "Obtain intact specimen for classification and margins; tailor adnexal management, adjuvant therapy and surveillance by histotype."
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
              "Smooth muscle triad",
              "Atypia, mitoses and coagulative tumour-cell necrosis."
            ],
            [
              "Stromal nodule vs sarcoma",
              "Pushing border vs infiltrative tongues and vascular invasion."
            ],
            [
              "Treatment / surgery",
              "Preserve uterus for selected benign lesions; suspected sarcoma needs intact oncological resection."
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
      "NCI uterine sarcoma PDQ",
      "https://www.cancer.gov/types/uterine/hp/uterine-sarcoma-treatment-pdq"
    ],
    [
      "NICE heavy menstrual bleeding",
      "https://www.nice.org.uk/guidance/ng88"
    ]
  ]
};
