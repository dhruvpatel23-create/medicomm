export default {
  "title": "Bacterial toxins",
  "definition": [
    "Exotoxins are bacterial proteins that injure cells or alter host functions. Endotoxin is the lipid A component of Gram-negative lipopolysaccharide (LPS), or lipooligosaccharide (LOS)."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Bacterial toxins",
      "types": [
        [
          "Endotoxin",
          "Lipid A of LPS or LOS"
        ],
        [
          "Exotoxin",
          "Protein with a specific cellular action"
        ]
      ]
    },
    {
      "group": "Exotoxins by cellular mechanism",
      "types": [
        [
          "A–B toxins",
          "Binding and active components"
        ],
        [
          "Membrane-damaging toxins",
          "Pores or phospholipid damage"
        ],
        [
          "Superantigens",
          "Broad T-cell activation"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Exotoxin",
    "Endotoxin",
    "Lipid A",
    "TLR4",
    "Superantigen",
    "Toxoid",
    "EF-2",
    "cAMP"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Endotoxin versus exotoxin",
      "blocks": [
        {
          "headers": [
            "Feature",
            "Endotoxin",
            "Exotoxin"
          ],
          "rows": [
            [
              "Composition",
              "Lipid A of LPS or LOS",
              "Protein"
            ],
            [
              "Source",
              "Outer membrane of Gram-negative bacteria",
              "Selected Gram-positive and Gram-negative organisms"
            ],
            [
              "Release",
              "Can be shed during growth or released with membrane disruption and cell lysis",
              "Often secreted, although some are released on cell damage"
            ],
            [
              "Heat response",
              "Relatively heat stable",
              "Often heat labile, with exceptions such as staphylococcal enterotoxins"
            ],
            [
              "Host response",
              "Innate inflammatory activation; fever, hypotension and sometimes DIC",
              "Depends on the affected molecular target and tissue"
            ],
            [
              "Immunization",
              "No conventional endotoxin toxoid",
              "Selected toxins yield protective toxoids, such as diphtheria and tetanus toxoids"
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "How the toxins cause disease",
      "blocks": [
        {
          "label": "Lipid A-induced inflammation",
          "flow": [
            [
              "Recognition",
              "LPS-binding protein and CD14 present LPS to the TLR4–MD-2 complex."
            ],
            [
              "Innate activation",
              "Signaling induces inflammatory mediators including TNF and IL-1."
            ],
            [
              "Physiologic effects",
              "Prostaglandins contribute to fever. Vasodilation and vascular leakage contribute to hypotension."
            ],
            [
              "Severe systemic response",
              "Endothelial and coagulation activation may produce shock, disseminated intravascular coagulation and organ dysfunction."
            ]
          ]
        },
        {
          "headers": [
            "Exotoxin or class",
            "Cellular target or action",
            "Characteristic effect"
          ],
          "rows": [
            [
              "Diphtheria toxin",
              "Inactivates elongation factor 2 (EF-2) by ADP-ribosylation.",
              "Inhibits protein synthesis, causing cell injury."
            ],
            [
              "Cholera toxin",
              "Maintains Gs signaling, increasing cAMP and chloride secretion.",
              "Watery secretory diarrhea."
            ],
            [
              "Tetanus toxin",
              "Blocks release of inhibitory neurotransmitters in the central nervous system.",
              "Spastic paralysis."
            ],
            [
              "Botulinum toxin",
              "Blocks acetylcholine release at peripheral cholinergic nerve endings.",
              "Flaccid paralysis."
            ],
            [
              "Streptolysin O",
              "Forms pores in susceptible cell membranes.",
              "Cell injury and hemolysis."
            ],
            [
              "TSST-1",
              "Cross-links MHC II and T-cell receptor Vβ outside normal antigen recognition.",
              "Widespread cytokine release, fever, rash and hypotension."
            ]
          ]
        },
        {
          "title": "A–B principle",
          "points": [
            "The B component mediates binding and entry. The A component acts on an intracellular target."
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
              "Endotoxin component",
              "Lipid A → TLR4–MD-2 → inflammatory mediators."
            ],
            [
              "Major exotoxin mechanisms",
              "Intracellular targeting, membrane damage and superantigen activity."
            ],
            [
              "Toxoid rationale",
              "Inactivated toxin retains antigenicity, enabling protective antitoxin antibody formation."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Apurba Sankar Sastry and Sandhya Bhat, Essentials of Medical Microbiology",
      "https://www.jaypeedigital.com/book/9789366169446"
    ],
    [
      "Medical Microbiology, Bacterial Pathogenesis",
      "https://www.ncbi.nlm.nih.gov/books/NBK8526/"
    ]
  ]
};
