export default {
  "title": "Penis pathology",
  "definition": [
    "Penile pathology includes developmental defects, inflammation of the glans or foreskin, and squamous epithelial neoplasia."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Developmental and inflammatory",
      "types": [
        [
          "Urethral defects",
          "Abnormal meatal position."
        ],
        [
          "Foreskin or glans disease",
          "Phimosis and balanoposthitis."
        ]
      ]
    },
    {
      "group": "Squamous lesions",
      "types": [
        [
          "Condyloma",
          "Benign HPV-related wart."
        ],
        [
          "PeIN",
          "Intraepithelial precursor."
        ],
        [
          "SCC",
          "Invasive carcinoma."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "hypospadias",
    "epispadias",
    "phimosis",
    "koilocytes",
    "PeIN",
    "p16",
    "lichen sclerosus",
    "inguinal nodes"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Developmental and inflammatory lesions",
      "blocks": [
        {
          "headers": [
            "Lesion",
            "Cause and appearance",
            "Clinical significance"
          ],
          "rows": [
            [
              "Hypospadias",
              "Ventral meatus from incomplete urethral development, often with chordee and dorsal preputial hood",
              "May affect urinary stream, sexual function or fertility. Preserve foreskin pending pediatric urology review."
            ],
            [
              "Epispadias",
              "Dorsal meatus, sometimes with bladder exstrophy",
              "May cause urinary incontinence."
            ],
            [
              "Phimosis",
              "Foreskin cannot retract; physiologic in young children, acquired scarring may follow inflammation or lichen sclerosus",
              "Pathologic cases may impair hygiene or voiding. A trapped retracted foreskin (paraphimosis) needs urgent reduction."
            ],
            [
              "Balanitis / balanoposthitis",
              "Inflammation of glans / glans plus foreskin; irritants, Candida, bacterial infection or dermatoses",
              "Erythema, itching, pain or discharge; diabetes increases candidal risk."
            ],
            [
              "Lichen sclerosus",
              "White atrophic plaques with subepithelial hyalinisation and chronic inflammation",
              "Scarring, meatal stenosis and increased squamous cancer risk."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Condyloma, precursors and invasive carcinoma",
      "blocks": [
        {
          "headers": [
            "Lesion",
            "Morphology",
            "Association"
          ],
          "rows": [
            [
              "Condyloma acuminatum",
              "Exophytic papillary fronds with fibrovascular cores, acanthosis and koilocytes",
              "Usually low-risk HPV 6/11."
            ],
            [
              "HPV-associated PeIN",
              "Disordered basal or warty atypia within intact epithelium; block p16",
              "Persistent high-risk HPV, usually HPV16."
            ],
            [
              "Differentiated PeIN",
              "Subtle basal atypia and premature keratinisation; p16 generally non-block, p53 sometimes abnormal",
              "HPV-independent pathway, often chronic dermatosis."
            ],
            [
              "Invasive SCC",
              "Indurated ulcer or exophytic lesion, often glans/prepuce; invasive nests may keratinise",
              "Usual, verrucous, warty and basaloid patterns. Verrucous grows with broad pushing fronts; basaloid is typically HPV-associated."
            ]
          ]
        },
        {
          "label": "Pathogenesis :- dual pathways",
          "flow": [
            [
              "Persistent high-risk HPV",
              "E6 reduces p53 activity and E7 disables RB, permitting abnormal cell cycling."
            ],
            [
              "Alternative HPV-independent route",
              "Chronic inflammation and clonal alterations including TP53 changes can drive differentiated PeIN."
            ],
            [
              "Stromal invasion",
              "Malignant cells cross the basement membrane and may spread to inguinal then pelvic nodes."
            ]
          ]
        },
        {
          "title": "Diagnosis and treatment",
          "points": [
            "Biopsy persistent ulcer, plaque or mass to document invasion and subtype. Depth, grade, lymphovascular invasion and nodal status guide staging.",
            "Treat inflammation by cause. Symptomatic scarred phimosis may need circumcision after assessment.",
            "Selected superficial or localised tumours permit organ-sparing excision or glansectomy. More extensive invasion may require partial or total penectomy."
          ]
        },
        {
          "label": "Surgery :- organ-sparing excision in selected localised SCC",
          "flow": [
            [
              "Plan from biopsy and extent",
              "Define relationship to urethra and corporal bodies; assess groin nodes."
            ],
            [
              "Excise with clear margins",
              "Preserve uninvolved functional structures when oncologically feasible; reconstruct the defect as needed."
            ],
            [
              "Aftercare",
              "Review margins and risk-based groin staging; monitor recurrence, healing and urinary function."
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
              "Development",
              "Hypospadias ventral; epispadias dorsal."
            ],
            [
              "Wart vs PeIN",
              "Koilocytes with HPV 6/11 vs dysplastic epithelium."
            ],
            [
              "Treatment / surgery",
              "Biopsy and stage; select local therapy and assess inguinal nodes by risk."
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
      "NCI penile cancer PDQ",
      "https://www.cancer.gov/types/penile/hp/penile-treatment-pdq"
    ],
    [
      "EAU penile cancer",
      "https://uroweb.org/guidelines/penile-cancer"
    ],
    [
      "CDC anogenital warts",
      "https://www.cdc.gov/std/treatment-guidelines/anogenital-warts.htm"
    ]
  ]
};
