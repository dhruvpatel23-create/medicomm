export default {
  "title": "Innate and acquired immunity",
  "definition": [
    "Immunology is the study of immunity. Immunity is the host’s defense against foreign antigens, microbes and other threats.",
    "Innate defenses act rapidly after entry. Acquired defenses use antigen-specific cellular and humoral responses."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Immunity",
      "types": [
        [
          "Innate",
          "Present from birth and rapidly mobilized"
        ],
        [
          "Acquired",
          "Antigen-specific cellular and humoral responses"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "PAMPs",
    "PRRs",
    "TLR",
    "IL-1",
    "IL-6",
    "TNF",
    "MHC I",
    "MHC II",
    "Th1",
    "Th2",
    "Perforin",
    "Opsonization"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Innate immunity",
      "blocks": [
        {
          "title": "First line of defense",
          "points": [
            "Epithelial barriers and soluble defenses are present from birth. Innate responses can begin within minutes to hours.",
            "Recognition is based on recurring molecular features. The response lacks the clonally specific memory characteristic of adaptive lymphocytes."
          ]
        },
        {
          "label": "From entry to complement and cytolysis",
          "flow": [
            [
              "Antigen or microbe enters",
              "Microbes display pathogen-associated molecular patterns (PAMPs)."
            ],
            [
              "Recognition",
              "Pattern-recognition receptors (PRRs), including Toll-like receptors (TLRs), recognize these patterns."
            ],
            [
              "Host-cell activation",
              "Macrophages phagocytose targets. NK cells can kill altered host cells using perforin and granzymes."
            ],
            [
              "Cytokines",
              "IL-1, IL-6 and TNF contribute to inflammation, fever and induction of acute-phase proteins."
            ],
            [
              "Complement",
              "The lectin and alternative pathways can activate independently of antibody. C3 cleavage supports opsonization, and the common terminal pathway yields the C5b–9 membrane attack complex."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Acquired immunity",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/immune-effector-arms.webp",
          "alt": "Antigen presentation, cytotoxic T-cell killing and helper-driven plasma-cell antibody production.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              50,
              18
            ],
            [
              46,
              59
            ],
            [
              70,
              84
            ]
          ],
          "labels": [
            "1. Antigen-presenting cell engaging a T cell",
            "2. Cytotoxic cell acting on a target",
            "3. Plasma-cell antibody production"
          ],
          "caption": "Comparison of antigen presentation and the cellular and humoral effector arms."
        },
        {
          "label": "Antigen presentation and T-cell activation",
          "flow": [
            [
              "Recognition and processing",
              "Professional APCs include dendritic cells, macrophages and B cells. Dendritic cells are prominent in priming naïve T cells."
            ],
            [
              "MHC restriction",
              "TCR recognizes antigenic peptide bound to MHC. CD8 recognizes MHC I and CD4 recognizes MHC II."
            ],
            [
              "Additional signals",
              "Costimulation and cytokines support activation and differentiation. IL-2 promotes T-cell proliferation."
            ]
          ]
        },
        {
          "headers": [
            "Arm",
            "Activation and effector response"
          ],
          "rows": [
            [
              "CD8, cell-mediated",
              "Activated cytotoxic T cells release perforin and granzymes, triggering death of infected target cells."
            ],
            [
              "Th1, cell-mediated",
              "IL-12 favors Th1 differentiation. IFN-γ activates macrophages, and TNF can contribute to inflammatory recruitment. NK cells support early defense and interact with the type 1 cytokine response."
            ],
            [
              "Th2 and T-cell help for B cells",
              "IL-4 favors Th2 differentiation. A B cell binds antigen through its BCR and presents peptide–MHC II to a cognate helper cell. Tfh cells supply key B-cell help, and type 2 cytokines favor IgE switching."
            ],
            [
              "Humoral",
              "Plasma cells have an eccentric nucleus and prominent perinuclear Golgi. Secreted antibodies neutralize, opsonize or activate complement. IgG-mediated opsonization enhances phagocytosis."
            ]
          ]
        },
        {
          "title": "Connecting the two pathways",
          "points": [
            "Antigen-bound IgM or suitable IgG can engage C1 and start classical complement. Lectin and alternative routes can begin without antibodies.",
            "The classical, lectin and alternative pathways converge at C3 activation and feed the terminal pathway."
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
              "Innate steps",
              "Entry → PRR recognition → phagocyte and NK activity → cytokines and acute-phase response → complement effects."
            ],
            [
              "T-cell restriction",
              "MHC I to CD8, MHC II to CD4."
            ],
            [
              "Th1 vs humoral arm",
              "IFN-γ activates macrophages. Helper signals promote B-cell differentiation and antibodies."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Janeway, Principles of Innate and Adaptive Immunity",
      "https://www.ncbi.nlm.nih.gov/books/NBK27090/"
    ],
    [
      "Janeway, B-Cell Activation by Armed Helper T Cells",
      "https://www.ncbi.nlm.nih.gov/books/NBK27142/"
    ]
  ]
};
