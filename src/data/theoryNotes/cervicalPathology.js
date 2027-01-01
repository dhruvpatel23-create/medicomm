export default {
  "title": "Cervical pathology",
  "definition": [
    "Persistent high-risk HPV at the transformation zone drives most cervical squamous precancers and cancers. Cervical pathology also includes inflammation, benign polyps and HPV-independent glandular tumours."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Benign",
      "types": [
        [
          "Cervicitis",
          "Inflammatory injury."
        ],
        [
          "Polyp and metaplasia",
          "Common benign findings."
        ]
      ]
    },
    {
      "group": "Precursor and invasive",
      "types": [
        [
          "Squamous",
          "LSIL, HSIL and invasive SCC."
        ],
        [
          "Glandular",
          "AIS and invasive adenocarcinoma."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "transformation zone",
    "E6",
    "E7",
    "koilocytosis",
    "CIN",
    "LSIL",
    "HSIL",
    "p16",
    "AIS",
    "LEEP"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Benign lesions and HPV pathogenesis",
      "blocks": [
        {
          "headers": [
            "Finding",
            "Morphology or significance"
          ],
          "rows": [
            [
              "Transformation zone",
              "Region between original and current squamocolumnar junctions with active squamous metaplasia."
            ],
            [
              "Acute cervicitis",
              "Neutrophils, discharge and friability; test for STI causes where indicated."
            ],
            [
              "Chronic cervicitis",
              "Lymphocytes, plasma cells and reactive metaplasia; Nabothian cysts result from blocked gland openings."
            ],
            [
              "Endocervical polyp",
              "Benign inflamed fibrovascular stalk lined by endocervical epithelium; may bleed."
            ]
          ]
        },
        {
          "label": "HPV-driven progression",
          "flow": [
            [
              "Infection of basal cells",
              "Microabrasions permit high-risk HPV entry, usually HPV16 or 18 among cancer-associated types."
            ],
            [
              "Persistence and oncoproteins",
              "E6 promotes p53 degradation; E7 inactivates RB and increases p16 through feedback."
            ],
            [
              "Intraepithelial atypia",
              "Disordered proliferation and maturation produce LSIL or HSIL. Most low-grade lesions clear; persistent high-grade disease carries invasion risk."
            ],
            [
              "Carcinoma",
              "Tumour breaches basement membrane, invades cervical stroma and may spread to parametria or pelvic nodes."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Morphology, screening and treatment",
      "blocks": [
        {
          "image": "/theory-notes/pathology/cervical-cin-comparison.webp",
          "width": 1536,
          "height": 1024,
          "alt": "Illustrated H&E comparison of low-grade CIN, full-thickness CIN3 and invasive squamous carcinoma.",
          "labels": [
            "1. LSIL (CIN1) :- lower-third atypia and surface koilocytes.",
            "2. HSIL (CIN3) :- full-thickness atypia with intact stromal boundary.",
            "3. Invasive SCC :- irregular malignant nests in stroma."
          ],
          "markers": [
            [
              16,
              36
            ],
            [
              50,
              38
            ],
            [
              83,
              65
            ]
          ],
          "caption": "Generated pathology teaching illustration."
        },
        {
          "headers": [
            "Lesion",
            "Diagnostic morphology"
          ],
          "rows": [
            [
              "LSIL (CIN1)",
              "Basal atypia in lower third, upper-layer koilocytosis, productive HPV."
            ],
            [
              "HSIL (CIN2–3)",
              "Loss of maturation and atypical mitoses above basal zone. CIN2 extends roughly into middle third, CIN3 often full thickness; block p16 supports selected equivocal cases."
            ],
            [
              "Invasive SCC",
              "Atypical nests or cords invade stroma, with variable keratinisation."
            ],
            [
              "Adenocarcinoma in situ (AIS)",
              "Atypical glandular epithelium with nuclear stratification, mitoses and apoptotic debris, without destructive invasion."
            ],
            [
              "Invasive adenocarcinoma",
              "Infiltrative abnormal glands or destructive stromal response. Usual type often HPV-related; gastric-type is HPV-independent."
            ]
          ]
        },
        {
          "title": "Diagnostic sequence",
          "points": [
            " HPV testing and/or cytology identify risk according to local screening programme. Symptoms such as postcoital bleeding require diagnostic assessment regardless of screening results.",
            "Colposcopy with directed biopsy establishes grade. Endocervical sampling is selected by findings and is avoided during pregnancy. MRI and staging evaluation follow confirmed invasive disease."
          ]
        },
        {
          "label": "Treatment :- excision of cervical precancer",
          "flow": [
            [
              "Select by risk",
              "Observe most CIN1. Treat CIN3 outside pregnancy; selected CIN2 may be observed under protocol."
            ],
            [
              "Excisional treatment",
              "LEEP or cone removes the transformation zone and provides intact oriented tissue for margins; suspected AIS/invasion requires an appropriate diagnostic cone."
            ],
            [
              "Aftercare",
              "Review margins and invasion; use HPV-based surveillance. Confirmed invasive cancer receives stage-based surgery or chemoradiation with brachytherapy."
            ]
          ]
        },
        {
          "label": "Surgery :- selected early invasive cervical cancer",
          "flow": [
            [
              "Determine extent and risk",
              "Stage tumour, assess nodal risk and fertility goals; choose simple hysterectomy, radical surgery or other treatment by risk."
            ],
            [
              "Radical hysterectomy when indicated",
              "Remove cervix, uterus, parametria and upper vaginal cuff with nodal assessment. Identify and protect ureters, bladder, rectum and pelvic nerves where feasible."
            ],
            [
              "Aftercare",
              "Review margins, nodes and parametria for adjuvant therapy; monitor bladder function, lymphoedema and recurrence. Eligible low-risk disease may require less radical surgery."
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
              "E6 / E7",
              "p53 degradation and RB inactivation."
            ],
            [
              "CIN vs invasion",
              "Intraepithelial atypia with intact basement membrane vs stromal invasion."
            ],
            [
              "Treatment / surgery",
              "HPV-based risk assessment → biopsy → surveillance or excision; stage-confirmed cancer directs definitive care."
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
      "ASCCP risk-based management",
      "https://app.asccp.org/"
    ],
    [
      "NCI cervical cancer PDQ",
      "https://www.cancer.gov/types/cervical/hp/cervical-treatment-pdq"
    ]
  ]
};
