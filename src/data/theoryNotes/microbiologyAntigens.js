export default {
  "title": "Antigens",
  "definition": [
    "An antigen is a target recognized by antibody or another antigen receptor. An immunogen elicits an immune response. The two properties are described as antigenicity and immunogenicity."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification of antigens",
      "types": [
        [
          "Complete antigen",
          "Antigenicity and immunogenicity"
        ],
        [
          "Hapten",
          "Antigenicity with inadequate immunogenicity alone"
        ],
        [
          "T-dependent antigen",
          "Requires cognate T-cell help for the usual antibody response"
        ],
        [
          "T-independent antigen",
          "Can induce antibody without conventional T-cell help"
        ],
        [
          "Superantigen",
          "Activates many T cells by linking MHC II and TCR"
        ],
        [
          "Heterophile antigen",
          "Shared cross-reactive determinant"
        ],
        [
          "Self antigen",
          "Host-derived determinant"
        ],
        [
          "Foreign antigen",
          "Nonself determinant"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Antigenicity",
    "Immunogenicity",
    "Hapten",
    "Carrier",
    "T-dependent",
    "T-independent",
    "Superantigen",
    "Heterophile",
    "Self antigen"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Complete antigens and haptens",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/hapten-carrier.webp",
          "alt": "A small yellow hapten is shown alone and attached to a larger purple protein carrier. A blue antibody binds one attached hapten.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              18,
              52
            ],
            [
              60,
              67
            ],
            [
              68,
              39
            ]
          ],
          "labels": [
            "1. Free hapten",
            "2. Protein carrier with attached haptens",
            "3. Antibody binding an exposed hapten"
          ],
          "caption": "The carrier enables a linked helper response to the hapten–carrier conjugate."
        },
        {
          "headers": [
            "Property",
            "Meaning"
          ],
          "rows": [
            [
              "Antigenicity",
              "Capacity to bind a specific antibody or receptor. An epitope is the recognized determinant."
            ],
            [
              "Immunogenicity",
              "Capacity to induce an immune response. Size, molecular form and host context influence it."
            ],
            [
              "Complete antigen",
              "Combines antigenicity and immunogenicity."
            ],
            [
              "Hapten",
              "Can bind preformed specific antibody. A carrier protein supplies additional immunogenic features and helper epitopes."
            ]
          ]
        },
        {
          "label": "Hapten–carrier effect",
          "flow": [
            [
              "Recognition",
              "A B cell binds the hapten on the linked conjugate."
            ],
            [
              "Carrier processing",
              "The B cell internalizes the conjugate and presents a carrier peptide via MHC II."
            ],
            [
              "Linked help",
              "Carrier-specific helper T cells provide signals that support anti-hapten antibody production."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "T-dependent, T-independent and superantigens",
      "blocks": [
        {
          "headers": [
            "Type",
            "Mechanism",
            "Typical consequence"
          ],
          "rows": [
            [
              "T-dependent",
              "APCs prime helper T cells. B cells recognize native antigen and present peptide from it to cognate T cells.",
              "Class switching, affinity maturation and memory are prominent for many protein antigens."
            ],
            [
              "T-independent",
              "Repetitive polysaccharides can cross-link BCRs. Some antigens also stimulate innate receptors on B cells.",
              "Often predominantly IgM with less extensive affinity maturation and memory. An exaggerated response is not a defining feature."
            ],
            [
              "Superantigen",
              "An intact superantigen can connect external surfaces of MHC II and selected TCR Vβ regions without normal peptide specificity.",
              "Activation of many T-cell clones and excessive cytokine release. Conventional processing of the superantigen into a peptide is not required for this effect."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Heterophile, self and foreign antigens",
      "blocks": [
        {
          "title": "Heterophile antigen",
          "points": [
            "Antigenically related determinants may occur in unrelated species. Antibodies can therefore react with a second source of antigen.",
            "During EBV-associated infectious mononucleosis, heterophile antibodies can agglutinate animal red cells in classical tests such as Paul–Bunnell. This is cross-reactivity and does not mean the red cells carry EBV antigen."
          ]
        },
        {
          "headers": [
            "Class",
            "Definition and significance"
          ],
          "rows": [
            [
              "Sequestered self antigen",
              "Some normal antigens are relatively sheltered from immune access. Examples include lens proteins and antigens behind the blood–testis barrier. Injury or inflammation can increase exposure."
            ],
            [
              "Other self antigens",
              "Tolerance usually limits harmful responses against accessible self antigens."
            ],
            [
              "Foreign antigen",
              "Comes from outside the host. Whether recognition causes immunity or tolerance depends on context."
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
              "Hapten alone vs hapten plus carrier",
              "Specific binding alone vs potential for an anti-hapten response with linked T-cell help."
            ],
            [
              "Superantigen binding partners",
              "Outside the conventional MHC II peptide groove and selected TCR Vβ regions."
            ],
            [
              "Heterophile test example",
              "Paul–Bunnell and cross-reactivity with animal erythrocytes."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Janeway, B-Cell Activation by Armed Helper T Cells",
      "https://www.ncbi.nlm.nih.gov/books/NBK27142/"
    ],
    [
      "OpenStax, B Lymphocytes and Antibodies",
      "https://openstax.org/books/microbiology/pages/18-4-b-lymphocytes-and-antibodies"
    ]
  ]
};
