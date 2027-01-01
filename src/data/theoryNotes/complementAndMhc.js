export default {
  "title": "Complement and MHC",
  "definition": [
    "Human MHC is the HLA gene complex on chromosome 6. Its class I and II molecules present peptides to T cells.",
    "Complement consists of proteins activated in a cascade through classical, alternative or lectin pathways, converging on common effector steps."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "HLA regions",
      "types": [
        [
          "Class I",
          "HLA-A, HLA-B and HLA-C"
        ],
        [
          "Class II",
          "HLA-DP, HLA-DQ and HLA-DR"
        ],
        [
          "Class III",
          "Selected complement and inflammatory proteins"
        ]
      ]
    },
    {
      "group": "Complement pathways",
      "types": [
        [
          "Classical",
          "C1 and immune complexes"
        ],
        [
          "Alternative",
          "C3 activation and surface amplification"
        ],
        [
          "Lectin",
          "Carbohydrate recognition and C4 activation"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "HLA",
    "MHC I",
    "MHC II",
    "MHC III",
    "β₂-microglobulin",
    "C1",
    "C4b2a",
    "C3bBb",
    "MAC",
    "TAP",
    "CLIP"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "MHC and the HLA regions",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/mhc-grooves.webp",
          "alt": "Class I at left has a single membrane-anchored alpha chain and separate beta-2 microglobulin. Class II at right has two membrane-anchored chains. Gold peptides sit in their grooves.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              18
            ],
            [
              32,
              57
            ],
            [
              75,
              18
            ],
            [
              81,
              59
            ]
          ],
          "labels": [
            "1. MHC I peptide-binding groove between α1 and α2",
            "2. β₂-microglobulin beside the class I α chain",
            "3. MHC II peptide-binding groove between α1 and β1",
            "4. Class II β chain anchors alongside the α chain"
          ],
          "caption": "MHC I uses one transmembrane chain. MHC II uses two."
        },
        {
          "title": "Organisation",
          "points": [
            "The HLA complex is on the short arm of chromosome 6, at 6p21.3. HLA alleles are expressed codominantly.",
            "Class III genes include C2, C4, factor B and inflammatory genes such as TNF. Class III does not form a peptide-presenting MHC molecule."
          ]
        },
        {
          "headers": [
            "Feature",
            "Class I",
            "Class II"
          ],
          "rows": [
            [
              "Main genes",
              "HLA-A, HLA-B, HLA-C",
              "HLA-DP, HLA-DQ, HLA-DR"
            ],
            [
              "Chains",
              "One α chain with α1, α2 and α3 domains plus β₂-microglobulin",
              "One α chain and one β chain, each with two domains"
            ],
            [
              "Binding groove",
              "Between α1 and α2. Ends are largely closed.",
              "Between α1 and β1. Ends are open."
            ],
            [
              "Distribution",
              "Most nucleated cells and platelets",
              "Mainly professional APCs. Expression can be induced on other cells."
            ],
            [
              "Restriction",
              "CD8 T cells",
              "CD4 T cells"
            ]
          ]
        },
        {
          "label": "Class I peptide loading",
          "flow": [
            [
              "Cytosolic processing",
              "Proteasomes generate peptides from intracellular proteins."
            ],
            [
              "ER delivery",
              "TAP transports suitable peptides into the ER for binding to class I."
            ],
            [
              "Surface recognition",
              "Peptide–MHC I is displayed to CD8 T cells."
            ]
          ]
        },
        {
          "label": "Class II peptide loading",
          "flow": [
            [
              "Antigen uptake",
              "Internalized protein is processed in acidified compartments."
            ],
            [
              "Groove protection",
              "Invariant chain directs trafficking. CLIP remains temporarily in the peptide groove."
            ],
            [
              "Exchange",
              "HLA-DM promotes CLIP exchange. Peptide–MHC II is displayed to CD4 T cells."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Complement pathways and the terminal complex",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/complement-pathways.webp",
          "alt": "Classical and lectin complement pathways form C4b2a, while the alternative pathway forms C3bBb. Both cleave C3. Additional C3b enables C5 cleavage, leading to C5a and the membrane attack complex.",
          "width": 1536,
          "height": 1024,
          "labels": [],
          "caption": "All three pathways converge at C3 cleavage. Extra C3b joins the C3 convertase to form the C5 convertase. C5b initiates assembly of C5b–9."
        },
        {
          "headers": [
            "Pathway",
            "Trigger and early components",
            "C3 convertase"
          ],
          "rows": [
            [
              "Classical",
              "C1 binds clustered Fc from antigen-bound IgM or susceptible IgG. C1s cleaves C4 and C2.",
              "C4b2a"
            ],
            [
              "Alternative",
              "Basal C3 activation supplies C3b. Factor B binds C3b and factor D cleaves B. Properdin stabilizes the convertase.",
              "C3bBb"
            ],
            [
              "Lectin",
              "Mannose-binding lectin or ficolins engage carbohydrate ligands. MASPs cleave C4 and C2.",
              "C4b2a"
            ]
          ]
        },
        {
          "label": "Common pathway",
          "flow": [
            [
              "C3 cleavage",
              "C3a contributes to inflammation. C3b deposits on targets and acts as an opsonin."
            ],
            [
              "C5 convertase",
              "Additional C3b associates with a C3 convertase, enabling C5 cleavage."
            ],
            [
              "Terminal reaction",
              "C5a recruits and activates leukocytes. C5b recruits C6, C7, C8 and C9 to form a membrane pore in susceptible targets."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Deficiency associations",
      "blocks": [
        {
          "headers": [
            "Defect",
            "Association"
          ],
          "rows": [
            [
              "Early classical C1, C2 or C4",
              "Immune-complex disease, including lupus-like disease."
            ],
            [
              "C3",
              "Recurrent pyogenic infections and immune-complex renal disease."
            ],
            [
              "Terminal C5–C9",
              "Susceptibility to invasive Neisseria infections."
            ],
            [
              "C1 inhibitor",
              "Hereditary angioedema due to excess bradykinin."
            ],
            [
              "Factor H or factor I dysregulation",
              "Can predispose to infection or complement-mediated renal disease, depending on the defect."
            ],
            [
              "Acquired loss of CD55 and CD59",
              "Complement-mediated red-cell lysis in paroxysmal nocturnal hemoglobinuria due to loss of GPI-anchored proteins."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Question",
            "Recall"
          ],
          "rows": [
            [
              "MHC grooves",
              "Class I α1/α2. Class II α1/β1."
            ],
            [
              "Pathway convergence",
              "C3 cleavage → added C3b produces C5 convertase → C5b–9."
            ],
            [
              "Effector fragments",
              "C3b opsonizes. C5a recruits leukocytes. MAC forms a membrane pore."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Janeway, Generation of T-Cell Receptor Ligands",
      "https://www.ncbi.nlm.nih.gov/books/NBK27137/"
    ],
    [
      "The Complement System",
      "https://www.ncbi.nlm.nih.gov/books/NBK459482/"
    ]
  ]
};
