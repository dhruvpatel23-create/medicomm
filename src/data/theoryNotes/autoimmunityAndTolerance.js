export default {
  "title": "Autoimmunity and immunological tolerance",
  "definition": [
    "Immunological tolerance is antigen-specific unresponsiveness. Autoimmunity can develop when safeguards against harmful responses to self antigens fail."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Tolerance mechanisms",
      "types": [
        [
          "Central",
          "Check developing lymphocytes in thymus or marrow"
        ],
        [
          "Peripheral",
          "Control escaped self-reactive cells"
        ]
      ]
    },
    {
      "group": "Autoimmune disease pattern",
      "types": [
        [
          "Organ-specific",
          "Predominantly one tissue or cell type"
        ],
        [
          "Systemic",
          "Multiple organs or widely distributed targets"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Tolerance",
    "Receptor editing",
    "Negative selection",
    "Anergy",
    "Costimulation",
    "Fas",
    "Treg",
    "Sequestration",
    "Autoantibody"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Central and peripheral tolerance",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/autoimmune-tolerance.webp",
          "alt": "Central selection in the thymus at left and regulatory T-cell restraint of a self-reactive cell in peripheral tissues at right.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              41
            ],
            [
              75,
              54
            ]
          ],
          "labels": [
            "1. Central tolerance in the thymus",
            "2. Peripheral regulation by a Treg cell"
          ],
          "caption": "Central selection removes or redirects some self-reactive cells. Peripheral mechanisms restrain cells that escape."
        },
        {
          "label": "Central tolerance",
          "flow": [
            [
              "Site",
              "B cells develop in bone marrow and T cells develop in the thymus."
            ],
            [
              "Self-antigen recognition",
              "Strong self-recognition can cause deletion of developing B or T cells. Some self-reactive thymocytes differentiate into regulatory T cells."
            ],
            [
              "Receptor editing",
              "Developing B cells can rearrange light-chain genes again and alter receptor specificity. Receptor editing is mainly a B-cell tolerance mechanism."
            ]
          ]
        },
        {
          "headers": [
            "Peripheral mechanism",
            "How it limits a response"
          ],
          "rows": [
            [
              "Resting or immature dendritic cells",
              "Antigen presentation with limited costimulatory signaling can support tolerance."
            ],
            [
              "Anergy",
              "Peptide–MHC recognition without adequate B7–CD28 costimulation can leave T cells functionally unresponsive. Cytokines shape activation and differentiation."
            ],
            [
              "Cytokine environment",
              "Noninflammatory or suppressive signals in the local immune environment can limit expansion of self-reactive cells."
            ],
            [
              "Activation-induced cell death",
              "Repeated stimulation can induce apoptotic pathways such as Fas–FasL and remove activated lymphocytes."
            ],
            [
              "Regulatory T cells",
              "Tregs suppress activation and expansion by mechanisms involving CTLA-4 and regulatory cytokines such as IL-10 and TGF-β."
            ],
            [
              "Sequestration",
              "Lens, corneal or testicular compartments illustrate restricted immune access. Tissue injury can expose otherwise relatively sequestered antigens."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Organ-specific autoimmune diseases",
      "blocks": [
        {
          "headers": [
            "Site or cell",
            "Self target",
            "Disease"
          ],
          "rows": [
            [
              "Red blood cells",
              "Red-cell surface antigens",
              "Autoimmune hemolytic anemia."
            ],
            [
              "Platelets",
              "Platelet membrane glycoproteins",
              "Immune thrombocytopenia."
            ],
            [
              "Thyroid follicles",
              "Thyroid peroxidase and thyroglobulin reflect thyroid autoimmunity.",
              "Hashimoto thyroiditis."
            ],
            [
              "Thyroid receptor",
              "Stimulatory antibodies to TSH receptor",
              "Graves disease."
            ],
            [
              "Neuromuscular junction",
              "Acetylcholine receptor or other junctional proteins",
              "Myasthenia gravis."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Systemic autoimmune diseases",
      "blocks": [
        {
          "headers": [
            "Disease",
            "Target antigens and autoantibodies",
            "Interpretation"
          ],
          "rows": [
            [
              "SLE",
              "Nuclear antigens. Anti-dsDNA and anti-Sm are important examples.",
              "Serology is used with clinical findings and other laboratory criteria."
            ],
            [
              "Sjögren disease",
              "Ro/SSA and La/SSB ribonucleoprotein-associated antigens.",
              "Antibody patterns can support the diagnosis in clinical context."
            ],
            [
              "Systemic sclerosis",
              "Topoisomerase I and centromere antigens.",
              "Different autoantibodies associate with different disease phenotypes."
            ],
            [
              "Rheumatoid arthritis",
              "Rheumatoid factor is often IgM directed against IgG Fc. ACPA recognition of citrullinated proteins is another useful association.",
              "Markers support assessment. A positive rheumatoid factor alone is not specific."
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
              "Central mechanisms",
              "Negative selection, receptor editing in B cells and selection of some thymic Tregs."
            ],
            [
              "Peripheral mechanisms",
              "Low costimulation or anergy, suppressive environment, Fas-mediated deletion, Tregs and relative sequestration."
            ],
            [
              "Disease examples",
              "TSH receptor in Graves disease, AChR in myasthenia, nuclear targets in SLE, and IgG Fc as a rheumatoid factor target."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "T Lymphocytes in Autoimmunity",
      "https://www.ncbi.nlm.nih.gov/books/NBK459477/"
    ],
    [
      "Janeway, Production of Armed Effector T Cells",
      "https://www.ncbi.nlm.nih.gov/books/NBK27118/"
    ]
  ]
};
