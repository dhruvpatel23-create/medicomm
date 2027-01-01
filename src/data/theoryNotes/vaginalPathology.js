export default {
  "title": "Vaginal pathology",
  "definition": [
    "Vaginal pathology includes congenital defects, inflammation, ectopic glandular epithelium, and uncommon primary malignancies."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Non-neoplastic",
      "types": [
        [
          "Developmental",
          "Septum, agenesis or obstruction."
        ],
        [
          "Inflammatory",
          "Infectious or hypoestrogenic vaginitis."
        ],
        [
          "Adenosis",
          "Glandular epithelium within vagina."
        ]
      ]
    },
    {
      "group": "Neoplastic",
      "types": [
        [
          "Squamous",
          "VaIN and invasive SCC."
        ],
        [
          "Glandular",
          "Clear cell adenocarcinoma."
        ],
        [
          "Mesenchymal",
          "Embryonal rhabdomyosarcoma."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "adenosis",
    "DES",
    "VaIN",
    "p16",
    "clear cell",
    "hobnail",
    "sarcoma botryoides",
    "cambium layer"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Developmental and inflammatory abnormalities",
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
            "Key features"
          ],
          "rows": [
            [
              "Müllerian agenesis",
              "Absent or hypoplastic uterus and upper vagina, generally functioning ovaries. Primary amenorrhoea; assess associated renal anomalies."
            ],
            [
              "Transverse vaginal septum or imperforate hymen",
              "Outflow obstruction may present with cyclic pain and hematocolpos."
            ],
            [
              "Candida vaginitis",
              "Pruritus and thick discharge; budding yeast and pseudohyphae in appropriate clinical setting."
            ],
            [
              "Trichomoniasis",
              "Inflammatory vaginitis with motile protozoa on wet mount or positive NAAT; strawberry cervix can occur."
            ],
            [
              "Bacterial vaginosis",
              "Dysbiosis, clue cells, elevated pH and fishy odour; limited inflammation typical."
            ],
            [
              "Genitourinary syndrome of menopause",
              "Low estrogen causes thin epithelium, loss of maturation, dryness and discomfort."
            ],
            [
              "Vaginal adenosis",
              "Endocervical, endometrioid or tubal-type glands in vaginal mucosa; classical in prenatal DES exposure."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Vaginal neoplasia",
      "blocks": [
        {
          "label": "Squamous pathway",
          "flow": [
            [
              "Persistent high-risk HPV",
              "Vaginal HSIL (VaIN 2/3) develops, often with history of cervical or vulval disease."
            ],
            [
              "Loss of epithelial maturation",
              "Atypia expands upward with increased mitoses; diffuse p16 can support HPV-associated high-grade disease."
            ],
            [
              "Invasion",
              "Tumour extends into stroma. Confirm primary site and exclude cervical/vulval origin or metastasis."
            ]
          ]
        },
        {
          "headers": [
            "Tumour",
            "Distinctive presentation and histology"
          ],
          "rows": [
            [
              "Squamous carcinoma",
              "Most frequent primary vaginal cancer, usually older adults; bleeding and upper vaginal lesion. Invasive squamous nests with variable keratinisation."
            ],
            [
              "Clear cell adenocarcinoma",
              "Classically young patients after in utero DES exposure, also sporadic. Tubulocystic, papillary or solid patterns with clear or hobnail cells."
            ],
            [
              "Sarcoma botryoides",
              "Embryonal rhabdomyosarcoma in infants/young children; grape-like vaginal mass. Subepithelial cambium layer, desmin and skeletal muscle differentiation markers."
            ],
            [
              "Other",
              "Melanoma and secondary tumours are important differentials; biopsy and site assessment guide classification."
            ]
          ]
        },
        {
          "title": "Treatment",
          "points": [
            "Correct obstructive anomaly after defining anatomy. Treat vaginitis according to test and clinical cause.",
            "Biopsy high-grade or invasive lesions. VaIN may receive excision, ablation or selected topical therapy. Invasive cancer often receives external-beam radiation and brachytherapy, with surgery in selected localised cases. Pediatric rhabdomyosarcoma needs multimodal specialist therapy."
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
              "DES association",
              "Adenosis and clear cell carcinoma."
            ],
            [
              "Botryoides",
              "Grape-like mass with cambium layer."
            ],
            [
              "Treatment",
              "Biopsy and establish primary site; stage-directed oncological therapy."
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
      "NCI vaginal cancer PDQ",
      "https://www.cancer.gov/types/vaginal/hp/vaginal-treatment-pdq"
    ],
    [
      "CDC vaginitis evaluation",
      "https://www.cdc.gov/std/treatment-guidelines/vaginal-discharge.htm"
    ],
    [
      "NCI childhood rhabdomyosarcoma",
      "https://www.cancer.gov/types/soft-tissue-sarcoma/hp/rhabdomyosarcoma-treatment-pdq"
    ]
  ]
};
