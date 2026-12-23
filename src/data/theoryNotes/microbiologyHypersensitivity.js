export default {
  "title": "Hypersensitivity",
  "definition": [
    "Hypersensitivity is an inappropriate or excessive immune response that causes injury. Its four major mechanisms include immediate IgE-mediated reactions, antibody-mediated target injury, immune complex disease and delayed T-cell responses."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Four types",
      "types": [
        [
          "Type I",
          "IgE and mast-cell mediators"
        ],
        [
          "Type II",
          "IgG or IgM against a fixed target"
        ],
        [
          "Type III",
          "Inflammation after immune complex deposition"
        ],
        [
          "Type IV",
          "Delayed or cytotoxic T-cell response"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "IgE",
    "FcεRI",
    "Sensitization",
    "Effector phase",
    "RIST",
    "RAST",
    "ADCC",
    "Arthus",
    "DTH",
    "Anaphylaxis"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Type I sensitization and effector phases",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/type-i-hypersensitivity.webp",
          "alt": "Sensitization at left with B-cell IgE production and binding to mast cells. On re-exposure at right, allergen bridges adjacent IgE tips and the mast cell releases granules.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              27,
              40
            ],
            [
              22,
              61
            ],
            [
              74,
              28
            ],
            [
              82,
              85
            ]
          ],
          "labels": [
            "1. Allergen-specific IgE produced during sensitization",
            "2. IgE Fc bound to FcεRI on an intact mast cell",
            "3. Allergen cross-linking two mast-cell-bound IgE molecules",
            "4. Mediators released by mast-cell degranulation"
          ],
          "caption": "Sensitization at left and the response to re-exposure at right. T-cell help during sensitization is detailed below."
        },
        {
          "label": "Sensitization phase",
          "flow": [
            [
              "Allergen entry",
              "A dendritic cell processes and presents allergen peptide via MHC II to CD4 cells."
            ],
            [
              "IgE class switching",
              "T-cell help and cytokines including IL-4 and IL-13 induce B-cell class switching. Plasma cells make specific IgE."
            ],
            [
              "Sensitized mast cell",
              "IgE Fc binds FcεRI on mast cells. A first exposure can sensitize without acute symptoms."
            ]
          ]
        },
        {
          "label": "Effector phase on re-exposure",
          "flow": [
            [
              "Cross-linking",
              "The same allergen binds adjacent receptor-bound IgEs."
            ],
            [
              "Early mediator release",
              "Mast cells release preformed mediators and generate new lipid mediators within minutes."
            ],
            [
              "Tissue response",
              "Vasodilation and permeability cause redness and edema. Smooth muscle contraction narrows airways. A later cytokine-driven response recruits eosinophils."
            ]
          ]
        },
        {
          "headers": [
            "Mediator class",
            "Examples and effects"
          ],
          "rows": [
            [
              "Primary or preformed",
              "Histamine promotes vasodilation, vascular leak, itch and bronchoconstriction. Granules contain heparin and proteases such as tryptase. Serotonin contributes in some experimental species."
            ],
            [
              "Secondary or newly generated",
              "Prostaglandin D₂ and leukotrienes support bronchoconstriction and mucus production. Cytokines such as TNF and interleukins recruit and activate additional cells."
            ]
          ]
        },
        {
          "headers": [
            "Manifestation",
            "Examples or sequence"
          ],
          "rows": [
            [
              "Localized atopy",
              "Nasal exposure causes allergic rhinitis. Skin involvement can cause urticaria or contribute to atopic disease. Lower respiratory involvement can cause allergic asthma."
            ],
            [
              "Systemic anaphylaxis",
              "Widespread mediator release → vasodilation and vascular leak → hypotension or shock. Wheeze, upper-airway swelling and gastrointestinal symptoms may occur. Skin findings can be absent."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Type I detection, treatment and prevention",
      "blocks": [
        {
          "headers": [
            "Method",
            "Target and interpretation"
          ],
          "rows": [
            [
              "Skin-prick test",
              "Wheal and flare after allergen exposure with positive and negative controls indicates sensitization in the appropriate clinical context."
            ],
            [
              "RIST, radioimmunosorbent test",
              "Historical assay for total IgE. Anti-IgE on the solid phase captures IgE, then labelled anti-IgE detects bound IgE."
            ],
            [
              "RAST, radioallergosorbent test",
              "Historical assay for allergen-specific IgE. Allergen on the solid phase binds patient IgE, then labelled anti-IgE provides the signal."
            ],
            [
              "Modern interpretation",
              "Total IgE does not establish an allergen. Modern nonradioactive specific-IgE assays and history usually replace classic RAST. Tryptase can support mast-cell activation in anaphylaxis."
            ]
          ]
        },
        {
          "label": "Historical RIST and RAST readout",
          "flow": [
            [
              "Solid phase",
              "In the illustrated formats, agarose beads bear anti-IgE for RIST or a defined allergen for RAST."
            ],
            [
              "Sample binding",
              "RIST captures total IgE. RAST captures IgE recognizing the attached allergen."
            ],
            [
              "Detection",
              "Radiolabelled anti-IgE detects retained IgE. A gamma counter measures the signal in the illustrated historical format."
            ]
          ]
        },
        {
          "title": "Management and prevention",
          "points": [
            "For anaphylaxis, activate emergency help and assess airway, breathing and circulation. Give epinephrine 0.01 mg/kg IM in the mid-anterolateral thigh using 1 mg/mL solution, up to 0.5 mg per dose under WAO guidance. Repeat every 5–15 minutes if needed.",
            "Provide oxygen, monitoring and IV isotonic fluid as indicated. Antihistamines only address selected symptoms after stabilization. Corticosteroids are not first-line acute treatment.",
            "Avoid relevant allergens when feasible. Specialist allergen immunotherapy uses supervised schedules for selected indications. After anaphylaxis, consider an emergency plan and auto-injector as appropriate."
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Type II, III and IV mechanisms",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/hypersensitivity-comparison.webp",
          "alt": "Three panels show antibodies on a cell, immune complexes in tissue underneath a vessel, and a T cell engaging a target.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              15,
              44
            ],
            [
              50,
              64
            ],
            [
              84,
              55
            ]
          ],
          "labels": [
            "1. Type II: antibodies bind a fixed target",
            "2. Type III: soluble immune complexes deposit in tissue",
            "3. Type IV: T-cell effector response"
          ],
          "caption": "Compare where the antigen is located and which immune effector causes injury."
        },
        {
          "label": "Type II: fixed target",
          "flow": [
            [
              "Antibody binds",
              "IgG or IgM binds a surface, matrix or receptor antigen. A drug bound to a cell can create a target."
            ],
            [
              "Complement and Fc pathways",
              "Complement can lyse targets or opsonize them for phagocytosis. NK cells can bind Fc and produce antibody-dependent cellular cytotoxicity (ADCC)."
            ],
            [
              "Functional effects",
              "Some antibodies alter receptors without killing cells. Examples include stimulation in Graves disease and blockade or loss of acetylcholine receptors in myasthenia gravis."
            ]
          ]
        },
        {
          "title": "Type II examples",
          "points": [
            "Autoimmune hemolytic anemia, incompatible transfusion, Rh-associated hemolytic disease of the fetus and newborn, and some graft injury are antibody-mediated examples.",
            "Some tumor-directed antibodies recruit ADCC. Hyperacute rejection involves antibody-mediated vascular injury and is explained in Transplant immunology."
          ]
        },
        {
          "label": "Type III: deposited soluble complexes",
          "flow": [
            [
              "Complexes form",
              "Antigen and antibody normally form complexes that are cleared. Excess or persistent complexes can remain in circulation or form locally."
            ],
            [
              "Deposition and complement",
              "Complexes in vessel walls, glomeruli or tissues activate complement. C3a and C5a amplify inflammation. C5a recruits neutrophils."
            ],
            [
              "Injury",
              "Neutrophils and other cells release enzymes and oxidants, causing vasculitis, glomerulonephritis or joint inflammation."
            ]
          ]
        },
        {
          "title": "Type III examples",
          "points": [
            "A local Arthus reaction follows immune complex formation at an exposed site. Bird-related hypersensitivity pneumonitis can involve both immune complexes and T cells.",
            "Systemic examples include serum sickness and immune-complex injury in SLE. Some infection-associated glomerulonephritides are immune-complex mediated. Rheumatoid arthritis has multiple immune mechanisms."
          ]
        },
        {
          "label": "Type IV: delayed T-cell response",
          "flow": [
            [
              "Sensitization",
              "APCs present antigen to T cells. Antigen-specific effector and memory T cells develop."
            ],
            [
              "Re-exposure or persistent antigen",
              "Recall T cells release IFN-γ, TNF and other mediators. Macrophages accumulate and activate. Persistent stimuli can drive granuloma formation."
            ],
            [
              "Effector injury",
              "Activated macrophages cause delayed local inflammation, typically peaking after 48–72 hours in classic skin reactions. CD8 cells can also kill target cells by perforin and granzymes."
            ]
          ]
        },
        {
          "title": "Type IV examples",
          "points": [
            "Tuberculin skin response and allergic contact dermatitis. Lepromin illustrates cell-mediated responsiveness historically and does not establish a diagnosis of leprosy."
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
              "Type I phases",
              "IgE sensitization → FcεRI binding → re-exposure and cross-linking → early and late inflammation."
            ],
            [
              "RIST vs RAST",
              "Historical total IgE vs allergen-specific IgE."
            ],
            [
              "II, III and IV",
              "Fixed-target antibody, deposited complexes, and T cells respectively."
            ],
            [
              "Management",
              "Suspected anaphylaxis needs prompt IM epinephrine, reassessment, supportive care and follow-up."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "OpenStax, Hypersensitivities",
      "https://openstax.org/books/microbiology/pages/19-1-hypersensitivities"
    ],
    [
      "World Allergy Organization Anaphylaxis Guidance",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/"
    ]
  ]
};
