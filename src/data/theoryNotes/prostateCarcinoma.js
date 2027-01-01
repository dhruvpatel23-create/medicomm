export default {
  "title": "Prostate carcinoma",
  "definition": [
    "Acinar adenocarcinoma is the commonest prostatic malignancy. It usually arises in the peripheral zone and ranges from indolent to metastatic disease."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Epithelial lesions",
      "types": [
        [
          "HGPIN",
          "Atypical luminal proliferation within pre-existing glands."
        ],
        [
          "Acinar adenocarcinoma",
          "Invasive small glands or higher-grade architectural patterns."
        ],
        [
          "Other forms",
          "Ductal, neuroendocrine and other uncommon variants."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "peripheral zone",
    "HGPIN",
    "basal cells",
    "AMACR",
    "Gleason",
    "PSA",
    "BRCA2",
    "osteoblastic"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Risk factors, pathogenesis and morphology",
      "blocks": [
        {
          "image": "/theory-notes/pathology/prostate-bph-carcinoma.webp",
          "width": 1536,
          "height": 1024,
          "alt": "Comparison of benign prostatic nodular hyperplasia with invasive acinar adenocarcinoma.",
          "labels": [
            "1. BPH :- folded benign glands amid expanded stroma.",
            "2. Carcinoma :- infiltrating small crowded acini."
          ],
          "markers": [
            [
              25,
              47
            ],
            [
              76,
              48
            ]
          ],
          "caption": "Generated pathology teaching illustration."
        },
        {
          "label": "Development and spread",
          "flow": [
            [
              "Susceptibility",
              "Age, family history, African ancestry and inherited variants such as BRCA2 influence risk."
            ],
            [
              "Clonal alterations",
              "Androgen receptor signalling supports growth. TMPRSS2–ERG fusion, PTEN loss and other changes occur in subsets."
            ],
            [
              "Invasion",
              "HGPIN may precede invasive carcinoma. Irregular glands infiltrate stroma, occasionally tracking around nerves."
            ],
            [
              "Dissemination",
              "Spread to pelvic nodes and axial skeleton; osseous metastases are characteristically osteoblastic, with mixed lesions possible."
            ]
          ]
        },
        {
          "headers": [
            "Finding",
            "Diagnostic interpretation"
          ],
          "rows": [
            [
              "Gross",
              "Often subtle firm gritty peripheral lesion, posteriorly accessible on rectal examination."
            ],
            [
              "HGPIN",
              "Atypical secretory cells with prominent nucleoli, retained patchy basal layer and pre-existing gland contours."
            ],
            [
              "Invasive acinar carcinoma",
              "Crowded small infiltrative glands, single luminal layer, enlarged nuclei and nucleoli; perineural invasion supports diagnosis."
            ],
            [
              "Immunostains",
              "Loss of p63/high-molecular-weight cytokeratin basal staining and AMACR positivity support diagnosis in a panel; NKX3.1 supports prostatic origin."
            ],
            [
              "Intraductal carcinoma",
              "Markedly atypical cribriform or solid proliferation within ducts with residual basal cells; commonly associated with aggressive invasive cancer."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Grading and clinical assessment",
      "blocks": [
        {
          "headers": [
            "Grade Group",
            "Gleason score"
          ],
          "rows": [
            [
              "1",
              "≤6 (typically 3+3)."
            ],
            [
              "2",
              "3+4=7."
            ],
            [
              "3",
              "4+3=7."
            ],
            [
              "4",
              "Score 8 (4+4, 3+5 or 5+3)."
            ],
            [
              "5",
              "Scores 9–10."
            ]
          ]
        },
        {
          "title": "Architecture",
          "points": [
            "Pattern 3 forms separate glands. Pattern 4 includes fused, poorly formed or cribriform glands. Pattern 5 shows solid sheets, cords, single cells or comedonecrosis.",
            "PSA is organ-associated. BPH, inflammation and instrumentation may elevate it. Interpret trends, prostate volume and clinical risk with shared decision-making.",
            "Use multiparametric MRI and targeted/systematic biopsy as indicated. Stage by local extension, nodes and distant spread; bone pain, obstruction or haematuria may occur late.",
            "Selected low-risk disease is suitable for active surveillance. Surgery or radiotherapy treats appropriate localised disease; advanced disease requires stage-specific systemic therapy."
          ]
        },
        {
          "label": "Operation :- radical prostatectomy",
          "flow": [
            [
              "Plan by risk and anatomy",
              "Assess local stage, life expectancy and functional goals."
            ],
            [
              "Resect prostate and seminal vesicles",
              "Protect sphincter, rectum and neurovascular bundles as oncologically feasible; sample pelvic nodes when indicated."
            ],
            [
              "Restore urinary continuity",
              "Vesicourethral anastomosis, catheter drainage and pathological staging; follow PSA, continence and sexual function."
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
              "BPH vs carcinoma",
              "Transition zone and basal layer vs commonly peripheral malignant acini lacking basal cells."
            ],
            [
              "Prognostic features",
              "PSA, Grade Group, TNM and clinical risk."
            ],
            [
              "Treatment / surgery",
              "Risk-adapted surveillance or definitive local therapy; systemic treatment for advanced disease."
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
      "NCI prostate cancer PDQ",
      "https://www.cancer.gov/types/prostate/hp/prostate-treatment-pdq"
    ],
    [
      "EAU prostate cancer",
      "https://uroweb.org/guidelines/prostate-cancer"
    ]
  ]
};
