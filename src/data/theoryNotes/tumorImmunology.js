export default {
  "title": "Tumor immunology",
  "definition": [
    "Tumor antigens are molecules or peptides expressed by tumor cells that may be recognized by the immune system. Some are tumor-specific and others are shared with normal cells.",
    "A tumor marker is a measurable feature used in selected clinical settings. A measurable marker and an immune target can overlap, but are different concepts."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Tumor antigens",
      "types": [
        [
          "Tumor-specific",
          "Mutation-derived or virus-derived antigens with tumor-restricted expression in context"
        ],
        [
          "Tumor-associated",
          "Normal self proteins that are overexpressed, aberrantly expressed or lineage-associated"
        ],
        [
          "Cancer-testis",
          "Normally restricted expression, re-expressed in some tumors"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Tumor-specific antigen",
    "Tumor-associated antigen",
    "Neoantigen",
    "Cancer-testis antigen",
    "Oncofetal antigen",
    "Cross-presentation",
    "Immunoediting",
    "PD-L1"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Classes and examples",
      "blocks": [
        {
          "headers": [
            "Class",
            "Source or mechanism",
            "Examples and significance"
          ],
          "rows": [
            [
              "Mutation-derived neoantigen",
              "A somatic substitution, indel or fusion creates a new peptide. Recognition depends on processing, HLA binding and a responding T-cell repertoire.",
              "Mutant KRAS peptides or some fusion-junction peptides can be targets. Many mutations generate no presented immunogenic peptide."
            ],
            [
              "Virus-associated antigen",
              "An oncogenic virus supplies proteins expressed in transformed cells.",
              "HPV E6 and E7 in HPV-driven cancers. EBV latent antigens in selected EBV-associated tumors, depending on latency pattern."
            ],
            [
              "Cancer-testis antigen",
              "A normally restricted gene is re-expressed by the tumor, sometimes due to altered epigenetic regulation.",
              "NY-ESO-1 and MAGE family proteins are examples. Expression varies across tumors."
            ],
            [
              "Differentiation or lineage antigen",
              "A normal protein shared by tumor cells and their lineage of origin.",
              "MART-1 and gp100 in melanocytic cells. CD19 on B-lineage cells is a surface target, with normal B cells also affected by targeting."
            ],
            [
              "Overexpressed antigen",
              "An existing self protein is abundant in a subset of tumors.",
              "HER2 in selected breast and gastric cancers. Expression must be established with appropriate testing for treatment selection."
            ],
            [
              "Oncofetal antigen",
              "A developmentally expressed protein is re-expressed or elevated in some cancers.",
              "AFP and CEA are markers in selected settings. Benign conditions can also elevate them, so levels alone do not diagnose cancer."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Immune recognition and tumor escape",
      "blocks": [
        {
          "label": "Recognition and killing",
          "flow": [
            [
              "Antigen acquisition",
              "Dendritic cells take up tumor material and may cross-present tumor peptides on MHC I."
            ],
            [
              "Priming",
              "Peptide–MHC recognition, costimulation and cytokines activate tumor-reactive T cells."
            ],
            [
              "Effector phase",
              "CD8 T cells kill recognized cells. NK cells can respond to altered activating or inhibitory signals. Antibodies may recruit Fc-dependent effector cells when the target is accessible."
            ],
            [
              "Escape",
              "Tumor variants may lose target antigen or MHC expression, increase checkpoint ligands, or create a suppressive local environment."
            ]
          ]
        },
        {
          "headers": [
            "Immunoediting phase",
            "What happens"
          ],
          "rows": [
            [
              "Elimination",
              "Immune cells recognize and remove susceptible transformed cells."
            ],
            [
              "Equilibrium",
              "Immune pressure controls surviving variants and selects for less visible or more resistant clones."
            ],
            [
              "Escape",
              "Selected variants grow despite immune responses. Mechanisms include antigen loss, reduced presentation, PD-L1 expression and suppressive cells or mediators."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Clinical relevance",
      "blocks": [
        {
          "title": "Different ways to exploit antigen recognition",
          "points": [
            "Checkpoint inhibitors can restore activity of some antitumor T cells by disrupting inhibitory signalling such as PD-1–PD-L1.",
            "Therapeutic antibodies and CAR T cells typically recognize surface targets. TCR-based therapies recognize processed peptide–HLA complexes and therefore depend on HLA context.",
            "A useful target must be expressed on enough tumor cells and accessible to the chosen therapy. Heterogeneity, antigen loss and expression by healthy tissue affect efficacy and toxicity."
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
              "Tumor-specific vs associated",
              "New or foreign antigen vs self antigen with altered abundance or distribution."
            ],
            [
              "Cancer-testis vs oncofetal",
              "Restricted germline-associated expression vs re-expression of developmental proteins."
            ],
            [
              "Immunoediting",
              "Elimination → equilibrium → escape."
            ],
            [
              "Clinical use",
              "Select markers and targets according to tumor type and validated indication."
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
      "The Role of Neoantigens in Immune Responses to Cancer",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6087548/"
    ],
    [
      "Hitting the Target: How T Cells Detect and Eliminate Tumors",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6116355/"
    ]
  ]
};
