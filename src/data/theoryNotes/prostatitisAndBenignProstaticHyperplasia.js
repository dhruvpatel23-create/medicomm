export default {
  "title": "Prostatitis and benign prostatic hyperplasia",
  "definition": [
    "Prostatitis includes infectious and noninfectious syndromes. Benign prostatic hyperplasia (BPH) is age-associated nodular proliferation of glands and stroma around the prostatic urethra."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Prostatitis",
      "types": [
        [
          "Acute bacterial",
          "Febrile urinary infection."
        ],
        [
          "Chronic bacterial",
          "Recurrent bacteriuria with same organism."
        ],
        [
          "Chronic pelvic pain syndrome",
          "Pain without documented bacterial infection."
        ],
        [
          "Granulomatous",
          "Idiopathic, infectious or post-BCG."
        ]
      ]
    },
    {
      "group": "BPH",
      "types": [
        [
          "Static obstruction",
          "Hyperplastic tissue compresses urethra."
        ],
        [
          "Dynamic obstruction",
          "Adrenergic smooth muscle tone."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "DHT",
    "5α-reductase",
    "transition zone",
    "chronic pelvic pain",
    "static obstruction",
    "dynamic obstruction",
    "TURP"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Prostatitis",
      "blocks": [
        {
          "headers": [
            "Form",
            "Findings and clinical implications"
          ],
          "rows": [
            [
              "Acute bacterial",
              "Ascending gram-negative infection, often E. coli; neutrophils fill acini, sometimes with abscess. Fever, dysuria, pelvic pain and tender gland. Obtain urine culture; avoid prostatic massage in acute disease."
            ],
            [
              "Chronic bacterial",
              "Recurrent UTIs, often same organism; pelvic symptoms may be mild. Chronic inflammatory infiltrate is nonspecific."
            ],
            [
              "Chronic pelvic pain syndrome",
              "Pelvic or perineal pain with urinary/sexual symptoms; inflammatory or noninflammatory by leukocytes in selected specimens."
            ],
            [
              "Granulomatous",
              "Epithelioid histiocytes and giant cells after ruptured ducts, intravesical BCG or specific infection; may mimic carcinoma."
            ]
          ]
        },
        {
          "title": "Management",
          "points": [
            "Acute sepsis or retention requires urgent assessment. Use culture-directed antibiotic therapy and assess suspected abscess for drainage.",
            "Chronic pelvic pain warrants multimodal management after infection and other causes are assessed."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "BPH morphology and mechanism",
      "blocks": [
        {
          "label": "DHT-driven hyperplasia and obstruction",
          "flow": [
            [
              "Testosterone is converted to DHT",
              "Stromal 5α-reductase produces DHT. Androgen signalling and epithelial–stromal growth factors support survival and proliferation."
            ],
            [
              "Nodules expand around urethra",
              "Transition and periurethral zones enlarge. Glands retain basal and luminal layers; papillary infoldings and corpora amylacea may occur."
            ],
            [
              "Static plus dynamic obstruction",
              "Bulk and α1-mediated tone narrow outlet. Bladder detrusor hypertrophies, then may decompensate."
            ],
            [
              "Urinary complications",
              "Residual urine predisposes to infection, calculi and diverticula; severe obstruction may cause hydronephrosis and renal dysfunction."
            ]
          ]
        },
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
          "title": "Assessment",
          "points": [
            "Weak stream, hesitancy and incomplete emptying reflect voiding symptoms. Urgency, nocturia and frequency reflect storage symptoms.",
            "Examine urine and assess symptoms, residual urine and flow as indicated. PSA and examination can inform cancer evaluation when appropriate. BPH itself is not a precursor of carcinoma."
          ]
        },
        {
          "label": "Treatment :- transurethral resection (TURP)",
          "flow": [
            [
              "Select intervention",
              "Watchful waiting or medications for suitable patients; severe refractory symptoms, recurrent retention or obstructive complications can warrant surgery."
            ],
            [
              "Open the prostatic channel",
              "Resect obstructing transition-zone tissue endoscopically while protecting sphincter and ureteric orifices."
            ],
            [
              "Endpoint and aftercare",
              "Control bleeding, drain bladder with catheter as indicated, review tissue and reassess flow and complications."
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
              "BPH zone and mediator",
              "Transition zone, DHT."
            ],
            [
              "Histology",
              "Nodular glandular and stromal hyperplasia with basal layer."
            ],
            [
              "Treatment / surgery",
              "Treat infection by culture; select symptom-directed BPH care, with outlet surgery for refractory or complicated obstruction."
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
      "EAU urological infections",
      "https://uroweb.org/guidelines/urological-infections"
    ],
    [
      "EAU male lower urinary tract symptoms",
      "https://uroweb.org/guidelines/management-of-non-neurogenic-male-luts"
    ]
  ]
};
