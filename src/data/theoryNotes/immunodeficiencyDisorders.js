export default {
  "title": "Immunodeficiency disorders",
  "definition": [
    "Immunodeficiency results from impaired development or function of immune components. Defects can affect humoral, cellular, combined, phagocyte or complement functions."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Affected immune component",
      "types": [
        [
          "Humoral",
          "B-cell or antibody defect"
        ],
        [
          "Cellular",
          "Predominant T-cell or pathway defect"
        ],
        [
          "Combined",
          "Both T-cell and antibody functions affected"
        ],
        [
          "Phagocytic",
          "Defective ingestion, trafficking or killing"
        ],
        [
          "Complement",
          "Component or regulation defect"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "BTK",
    "CVID",
    "IgA deficiency",
    "DiGeorge",
    "PNP",
    "SCID",
    "WAS",
    "CGD",
    "LYST",
    "STAT3",
    "DOCK8"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Humoral immunodeficiencies",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/immunodeficiency-checkpoints.webp",
          "alt": "Three comparisons show blocked B-cell maturation, reduced cell output from a hypoplastic thymus, and a neutrophil containing a microbe in a phagosome.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              14,
              53
            ],
            [
              61,
              49
            ],
            [
              89,
              60
            ]
          ],
          "labels": [
            "1. Pre-B-cell maturation block in BTK deficiency",
            "2. Thymic hypoplasia and reduced T-cell output",
            "3. Phagosome, the site of oxidative killing impaired in CGD"
          ],
          "caption": "The figure illustrates where B-cell, T-cell and phagocyte defects affect the immune response."
        },
        {
          "headers": [
            "Disorder",
            "Mechanism",
            "Clinical and laboratory clues"
          ],
          "rows": [
            [
              "Bruton X-linked agammaglobulinemia",
              "BTK defect blocks B-cell development around the pre-B stage.",
              "Very low mature B cells and immunoglobulins. Recurrent bacterial infections often emerge as maternal IgG declines."
            ],
            [
              "Common variable immunodeficiency (CVID)",
              "Heterogeneous impairment of terminal B-cell differentiation and antibody production. Can affect either sex.",
              "Low IgG with low IgA and/or IgM, weak specific responses, and recurrent sinopulmonary infections. Autoimmunity and lymphoproliferation can occur."
            ],
            [
              "Selective IgA deficiency",
              "Reduced IgA production, generally with normal IgG and IgM. A single missing IgA cytokine is not an established general explanation.",
              "Often asymptomatic. Some have mucosal infection, allergy or autoimmune associations."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Cellular and combined defects",
      "blocks": [
        {
          "headers": [
            "Disorder",
            "Mechanism",
            "Clinical or laboratory clues"
          ],
          "rows": [
            [
              "DiGeorge syndrome",
              "22q11.2 deletion is a common cause. Thymic hypoplasia impairs T-cell development.",
              "Variable T-cell deficiency, conotruncal cardiac anomalies and hypocalcemia may occur."
            ],
            [
              "PNP deficiency",
              "Purine nucleoside phosphorylase loss disrupts purine metabolism. Toxic deoxyguanosine metabolites particularly harm T cells.",
              "T-cell dysfunction, infections and possible neurologic or autoimmune manifestations. Can behave as a combined defect."
            ],
            [
              "Chronic mucocutaneous candidiasis",
              "Persistent Candida at mucosa, skin and nails. Several disorders disrupt IL-17-mediated mucosal defense.",
              "Clinical syndrome with heterogeneous genetic and acquired causes."
            ],
            [
              "SCID",
              "Severe combined immunodeficiency has multiple causes. X-linked IL2RG encodes a shared cytokine receptor γ chain. Autosomal examples include ADA deficiency, JAK3 defects and RAG1/2 defects.",
              "Severe early infections, chronic diarrhea or poor growth. T-, B- and NK-cell profiles vary by gene. Early specialist assessment is essential."
            ],
            [
              "Wiskott–Aldrich syndrome",
              "X-linked WAS variants affect WASp and hematopoietic cell actin regulation.",
              "Classical triad of infections, eczema and thrombocytopenia with small platelets."
            ],
            [
              "Ataxia–telangiectasia",
              "Biallelic ATM variants impair DNA damage responses.",
              "Progressive ataxia, telangiectasia, variable immunoglobulin deficits, recurrent infection and increased malignancy risk."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Phagocyte defects and hyper-IgE syndromes",
      "blocks": [
        {
          "label": "Chronic granulomatous disease",
          "flow": [
            [
              "Molecular defect",
              "X-linked or autosomal defects in phagocyte NADPH oxidase reduce respiratory burst."
            ],
            [
              "Cellular outcome",
              "Oxidative killing of certain ingested microbes is impaired. Phagocytosis itself can still occur."
            ],
            [
              "Clinical clue",
              "Deep or recurrent infections and granulomatous inflammation. Dihydrorhodamine flow cytometry assesses the oxidative burst."
            ]
          ]
        },
        {
          "headers": [
            "Disorder",
            "Defect",
            "Characteristic clues"
          ],
          "rows": [
            [
              "Chediak–Higashi syndrome",
              "Autosomal recessive LYST defect alters lysosome-related organelle trafficking.",
              "Giant granules in leukocytes, recurrent infections, partial albinism and risk of an accelerated inflammatory phase."
            ],
            [
              "STAT3-associated hyper-IgE syndrome, historically Job syndrome",
              "Autosomal dominant disorder with impaired Th17 differentiation and altered host defense.",
              "Eczema, recurrent staphylococcal infections, pulmonary complications, retained primary teeth or skeletal findings."
            ],
            [
              "DOCK8 deficiency",
              "Autosomal recessive combined immunodeficiency with high IgE. Its mechanism is distinct from STAT3-associated disease.",
              "Severe cutaneous viral infections, eczema and food allergy are characteristic clues."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Complement deficiency and regulation",
      "blocks": [
        {
          "headers": [
            "Component",
            "Association"
          ],
          "rows": [
            [
              "Early classical C1, C2 or C4",
              "Lupus-like immune-complex disease."
            ],
            [
              "C3",
              "Recurrent pyogenic infection and possible immune-complex renal disease."
            ],
            [
              "Terminal C5–C9",
              "Recurrent invasive Neisseria infections."
            ],
            [
              "C1 inhibitor",
              "Bradykinin-mediated hereditary angioedema."
            ],
            [
              "CD55 and CD59 loss",
              "Acquired GPI-anchor deficiency in paroxysmal nocturnal hemoglobinuria permits complement-mediated hemolysis."
            ],
            [
              "Factor H or I",
              "Dysregulation of the alternative pathway can cause complement consumption, infection susceptibility or renal disease."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Finding",
            "Recall"
          ],
          "rows": [
            [
              "Pre-B-cell block",
              "BTK deficiency."
            ],
            [
              "Thymic hypoplasia",
              "DiGeorge syndrome."
            ],
            [
              "Eczema and small-platelet thrombocytopenia",
              "Wiskott–Aldrich syndrome."
            ],
            [
              "Absent or reduced respiratory burst",
              "CGD."
            ],
            [
              "Giant granules and partial albinism",
              "Chediak–Higashi syndrome."
            ],
            [
              "Terminal complement deficiency",
              "Susceptibility to invasive Neisseria."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Merck Manual, Overview of Immunodeficiency Disorders",
      "https://www.merckmanuals.com/professional/immunology-allergic-disorders/immunodeficiency-disorders/overview-of-immunodeficiency-disorders"
    ],
    [
      "The Complement System",
      "https://www.ncbi.nlm.nih.gov/books/NBK459482/"
    ],
    [
      "IUIS, Classification of Inborn Errors of Immunity",
      "https://iuis.org/committees/iei/"
    ]
  ]
};
