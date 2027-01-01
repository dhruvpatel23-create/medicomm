export default {
  "title": "Transplant immunology",
  "definition": [
    "A graft is tissue or an organ transferred to a recipient. Graft rejection is the recipient’s immune response against donor antigens. In graft-versus-host disease (GVHD), donor immune cells attack the recipient."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Graft relationship",
      "types": [
        [
          "Autograft",
          "Same individual"
        ],
        [
          "Isograft",
          "Genetically identical donor and recipient"
        ],
        [
          "Allograft",
          "Genetically different members of the same species"
        ],
        [
          "Xenograft",
          "Different species"
        ]
      ]
    },
    {
      "group": "Allograft rejection",
      "types": [
        [
          "Hyperacute",
          "Preformed antibody"
        ],
        [
          "Acute",
          "T cells, antibodies or both"
        ],
        [
          "Chronic",
          "Progressive immune and tissue injury"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Autograft",
    "Isograft",
    "Allograft",
    "Xenograft",
    "Sensitization phase",
    "Effector phase",
    "Direct pathway",
    "Indirect pathway",
    "ADCC",
    "GVHD"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Graft types and risk of rejection",
      "blocks": [
        {
          "headers": [
            "Type",
            "Example and meaning"
          ],
          "rows": [
            [
              "Autograft",
              "A skin graft moved from one body site to another in the same patient. There is no donor alloantigen mismatch."
            ],
            [
              "Isograft",
              "A graft between genetically identical individuals, classically monozygotic twins."
            ],
            [
              "Allograft",
              "A donor of the same species differs genetically. HLA and minor antigens can be recognized by the recipient."
            ],
            [
              "Xenograft",
              "A graft across species, such as animal-to-human tissue transfer."
            ]
          ]
        },
        {
          "title": "Factors that increase allograft rejection",
          "points": [
            "Donor–recipient HLA differences and minor histocompatibility antigens increase alloimmune recognition.",
            "Preformed antibodies can follow transfusion, pregnancy or prior transplantation. ABO incompatibility and donor-specific HLA antibodies increase the risk of antibody-mediated injury.",
            "Graft inflammation, ischemia–reperfusion injury and inadequate immunosuppression can increase the risk."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Types of graft rejection",
      "blocks": [
        {
          "headers": [
            "Type",
            "Timing and dominant process",
            "Findings"
          ],
          "rows": [
            [
              "Hyperacute",
              "Minutes to hours. Pre-existing recipient antibodies bind donor endothelium and activate complement and coagulation.",
              "Rapid vascular thrombosis, ischemia and abrupt failure."
            ],
            [
              "Acute",
              "Often days to months, although later episodes occur. Recipient T cells injure graft cells and antibodies can injure microvessels.",
              "T-cell inflammation and injury or antibody-associated microvascular lesions. Donor-specific antibodies and C4d can support diagnosis in selected settings."
            ],
            [
              "Chronic",
              "Months to years. Persistent cellular and humoral responses interact with nonimmune injury.",
              "Progressive graft vasculopathy, fibrosis and declining function."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Mechanism: sensitization and effector phases",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/allograft-recognition.webp",
          "alt": "The direct pathway shows a donor antigen-presenting cell interacting with a recipient T cell. The indirect pathway shows a recipient APC presenting donor-derived peptide.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              26,
              49
            ],
            [
              76,
              63
            ]
          ],
          "labels": [
            "1. Direct recognition of intact donor peptide–HLA",
            "2. Recipient presentation of processed donor peptide"
          ],
          "caption": "The cell bearing the presenting MHC differs between the direct and indirect pathways."
        },
        {
          "headers": [
            "Sensitization pathway",
            "Sequence"
          ],
          "rows": [
            [
              "Direct",
              "Recipient T cells recognize intact peptide–HLA on donor APCs carried with the graft. This can contribute strongly to early rejection."
            ],
            [
              "Indirect",
              "Recipient APCs take up donor antigens and present derived peptides on recipient HLA. This can sustain T-cell responses and help B cells make donor-specific antibodies."
            ],
            [
              "Semidirect",
              "Recipient APCs can also display intact donor peptide–HLA acquired from donor cells. Timing alone does not establish the operative pathway."
            ]
          ]
        },
        {
          "label": "Effector phase",
          "flow": [
            [
              "CD8 response",
              "Cytotoxic T cells injure graft cells by perforin and granzymes."
            ],
            [
              "CD4 cellular response",
              "Type 1 helper cytokines, including IFN-γ and TNF, recruit and activate macrophages and promote inflammation."
            ],
            [
              "Humoral response",
              "Donor-specific B cells differentiate into plasma cells. Antibody binds graft targets, recruits complement or supports Fc-mediated injury including ADCC."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Prevention and graft-versus-host disease",
      "blocks": [
        {
          "title": "Post-transplant immunosuppression",
          "points": [
            "Calcineurin inhibitors such as ciclosporin (cyclosporine) and tacrolimus reduce T-cell activation.",
            "Antimetabolites such as azathioprine and mycophenolate mofetil limit lymphocyte proliferation.",
            "Corticosteroids such as prednisolone suppress inflammatory signaling. mTOR inhibitors such as sirolimus and everolimus inhibit growth signaling.",
            "The anti-IL-2 receptor antibody basiliximab is an induction example. Anti-CD3 antibody is a historical example in this context. Regimens depend on the organ, indication, and drug-level monitoring."
          ]
        },
        {
          "title": "Before and after transplantation",
          "points": [
            "Before transplant, assess ABO compatibility, HLA typing and donor-specific antibodies. Use physical or virtual crossmatch as indicated. Molecular methods such as PCR-based typing assess HLA.",
            "After transplant, induction and maintenance immunosuppression suppress alloreactivity. Corticosteroids and selected monoclonal antibodies are examples in organ-specific regimens.",
            "Investigate graft dysfunction for immune, infectious, vascular and drug-related causes. Biopsy and donor-specific antibody studies may distinguish rejection mechanisms."
          ]
        },
        {
          "title": "Conditions for GVHD",
          "points": [
            "The graft contains viable immunocompetent donor T cells. The host expresses antigens that the donor immune cells can recognize. The host cannot adequately eliminate the transferred cells.",
            "The classic setting is allogeneic hematopoietic stem-cell transplantation. Acute GVHD commonly affects skin, intestinal tract and liver. Chronic GVHD can affect skin, mucosa, glands and other organs.",
            "The day-100 division is historical. Current classification is based on clinical features, and acute GVHD can occur after day 100. Systemic corticosteroids are used for clinically significant GVHD under a transplant team's protocol."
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
            "Question",
            "Recall"
          ],
          "rows": [
            [
              "Recognition phase",
              "Direct uses donor APC. Indirect uses recipient APC. Semidirect uses donor HLA acquired by recipient APC."
            ],
            [
              "Effector phase",
              "CD8 killing, inflammatory CD4 responses and antibody-mediated injury."
            ],
            [
              "Prevention and management",
              "ABO/HLA and crossmatch → planned immunosuppression → mechanism-specific assessment of graft dysfunction or GVHD."
            ],
            [
              "Who attacks whom?",
              "Recipient attacks the graft in rejection. Donor immune cells attack the recipient in GVHD."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Janeway, Alloantigens and Transplant Rejection",
      "https://www.ncbi.nlm.nih.gov/books/NBK27163/"
    ],
    [
      "EBMT–NIH–CIBMTR, GVHD Terminology",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6786777/"
    ],
    [
      "MSD Manual Professional Edition, Overview of Transplantation",
      "https://www.msdmanuals.com/professional/immunology-allergic-disorders/transplantation/overview-of-transplantation"
    ]
  ]
};
