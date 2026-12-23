export default {
  "title": "Immune response and immunity types",
  "definition": [
    "A primary immune response follows first exposure to an antigen. A secondary response follows re-exposure and recruits antigen-specific memory cells.",
    "Active immunity develops through the recipient’s own response. Passive immunity follows transfer of preformed antibodies."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "By antigen exposure",
      "types": [
        [
          "Primary",
          "Activation of naïve cells"
        ],
        [
          "Secondary",
          "Recall of memory cells"
        ]
      ]
    },
    {
      "group": "By source of protection",
      "types": [
        [
          "Natural active",
          "Following infection or natural exposure"
        ],
        [
          "Artificial active",
          "Following vaccination"
        ],
        [
          "Natural passive",
          "Maternal antibody transfer"
        ],
        [
          "Artificial passive",
          "Administered immunoglobulin or selected antibodies"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Primary response",
    "Secondary response",
    "Active immunity",
    "Passive immunity",
    "Affinity maturation",
    "Class switching",
    "Memory B cells"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Primary and secondary antibody response",
      "blocks": [
        {
          "label": "Primary response to a T-dependent antigen",
          "flow": [
            [
              "Recognition",
              "A naïve B cell binds native antigen, internalizes it and presents peptide–MHC II."
            ],
            [
              "T-cell help",
              "A cognate Tfh cell supplies CD40L and cytokine signals."
            ],
            [
              "Early response",
              "Clones expand. Early plasmablasts often produce IgM."
            ],
            [
              "Germinal center response",
              "Somatic hypermutation generates variable regions. Selection favors higher-affinity clones. Class switching changes the heavy-chain constant region."
            ],
            [
              "Memory and persistence",
              "Memory B cells and long-lived plasma cells support future protection."
            ]
          ]
        },
        {
          "title": "Secondary response",
          "points": [
            "Memory cells respond more rapidly to the same antigen. Memory B cells can rapidly become antibody-secreting cells or re-enter germinal centers.",
            "The response is often higher and longer-lasting, with higher-affinity antibody. IgG is common systemically, while class depends on the antigen and tissue.",
            "T-independent antigens such as many unconjugated polysaccharides predominantly drive IgM with generally limited durable memory. Conjugate vaccines recruit T-cell help through a protein carrier."
          ]
        },
        {
          "headers": [
            "Feature",
            "Primary",
            "Secondary"
          ],
          "rows": [
            [
              "Lag",
              "Longer",
              "Shorter"
            ],
            [
              "Early responding cells",
              "Naïve lymphocytes",
              "Memory lymphocytes"
            ],
            [
              "Antibody pattern",
              "IgM first in many responses, then switched antibodies may appear",
              "Often dominated by switched antibody. IgM can still occur."
            ],
            [
              "Titer and affinity",
              "Usually lower at first",
              "Often higher because of prior clonal selection and affinity maturation"
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Active and passive immunity",
      "blocks": [
        {
          "headers": [
            "Type",
            "Mechanism and examples",
            "Onset, duration and memory"
          ],
          "rows": [
            [
              "Natural active",
              "Recipient responds after natural antigen exposure.",
              "Develops after a delay and may leave durable memory."
            ],
            [
              "Artificial active",
              "Vaccination induces an immune response to target antigens.",
              "Protection develops over time and boosters may reinforce memory."
            ],
            [
              "Natural passive",
              "Placental IgG protects the infant systemically. Breast milk secretory IgA acts mainly at mucosal surfaces.",
              "Immediate protection while transferred antibody persists. No recipient-generated memory from antibody transfer itself."
            ],
            [
              "Artificial passive",
              "Administration of specific immunoglobulin or a validated monoclonal antibody gives preformed protection.",
              "Rapid and temporary. Some exposure indications use active and passive measures together under guidelines."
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
              "Why is the secondary response faster?",
              "Memory cells expand and differentiate rapidly on re-exposure."
            ],
            [
              "What changes during class switching?",
              "Heavy-chain constant region and effector function. Antigen specificity is retained."
            ],
            [
              "What changes during affinity maturation?",
              "Selection favors clones with stronger binding."
            ],
            [
              "Active vs passive",
              "Host-generated memory vs temporary protection from transferred antibody."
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
      "Janeway, Principles of Innate and Adaptive Immunity",
      "https://www.ncbi.nlm.nih.gov/books/NBK27090/"
    ],
    [
      "CDC Pink Book, Principles of Vaccination",
      "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html"
    ]
  ]
};
