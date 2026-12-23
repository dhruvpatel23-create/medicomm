export default {
  "title": "Antigen-antibody reactions",
  "definition": [
    "Soluble antigen and antibody can form a precipitate. Antibody can clump particles bearing antigen. Neutralizing antibodies block a biological effect without requiring a visible lattice."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Major reaction and assay types",
      "types": [
        [
          "Precipitation",
          "Soluble antigen → precipitate or floccules"
        ],
        [
          "Agglutination",
          "Particulate antigen → clumps"
        ],
        [
          "Neutralization",
          "Biological activity is blocked"
        ],
        [
          "Immunoassays",
          "ELISA, IFA, CLIA and RIA"
        ],
        [
          "Rapid tests",
          "Lateral and vertical flow"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Precipitation",
    "Flocculation",
    "Agglutination",
    "Oudin",
    "Oakley–Fulthorpe",
    "Ouchterlony",
    "Heterophile",
    "Neutralization",
    "Prozone"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Precipitation and flocculation",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/precipitation-agglutination.webp",
          "alt": "A soluble antigen–antibody lattice at left and particulate antigen cells joined by antibodies at right.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              22,
              44
            ],
            [
              76,
              48
            ]
          ],
          "labels": [
            "1. Soluble antigen–antibody lattice",
            "2. Cross-linked antigen-bearing particles"
          ],
          "caption": "Precipitation depends on a lattice of soluble antigen. Agglutination links pre-existing particles."
        },
        {
          "label": "Visible precipitation",
          "flow": [
            [
              "Soluble antigen binds specific antibody",
              "Multivalent binding permits successive cross-links."
            ],
            [
              "Lattice forms",
              "Visible reaction is strongest near equivalence. Antibody excess (prozone) or antigen excess (postzone) can weaken it."
            ],
            [
              "Read the form",
              "A precipitate may form at a liquid interface or in gel. Flocculation gives visible fine aggregates or floccules in suspension."
            ]
          ]
        },
        {
          "headers": [
            "Method",
            "Named examples and target",
            "Use or limitation"
          ],
          "rows": [
            [
              "Tube flocculation",
              "Kahn test, a historical nontreponemal assay.",
              "Historical example in syphilis serology."
            ],
            [
              "Slide flocculation",
              "VDRL and RPR detect antibodies reacting with lipoidal antigen.",
              "Nontreponemal test result requires interpretation with a treponemal test and clinical context."
            ],
            [
              "Tube or ring precipitation",
              "Lancefield grouping detects group-specific streptococcal carbohydrate. The Ascoli thermoprecipitin test is a historical veterinary or laboratory example for anthrax-associated antigen.",
              "Lancefield distinguishes groups of streptococci. The Ascoli test is a historical exam example."
            ],
            [
              "Gel precipitation",
              "Elek immunoprecipitation detects expression of diphtheria toxin in a reference-laboratory assay.",
              "Demonstrates toxigenicity, which differs from simple species identification."
            ]
          ]
        },
        {
          "headers": [
            "Immunodiffusion",
            "Reactants that diffuse",
            "Dimensions and readout"
          ],
          "rows": [
            [
              "Oudin",
              "One reactant",
              "One dimension. A band forms along a column."
            ],
            [
              "Oakley–Fulthorpe",
              "Both reactants",
              "One dimension. A band forms where they meet."
            ],
            [
              "Radial immunodiffusion",
              "One reactant",
              "Two dimensions. End-point ring diameter squared is related to concentration against standards."
            ],
            [
              "Ouchterlony",
              "Both reactants",
              "Two dimensions. Fused lines suggest identity, crossed lines nonidentity and a spur partial identity."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Agglutination",
      "blocks": [
        {
          "headers": [
            "Format",
            "Illustrative tests and target",
            "Interpretation"
          ],
          "rows": [
            [
              "Direct slide",
              "ABO red-cell antigens with specific antisera.",
              "Visible clumps indicate reaction with the tested antiserum in a valid test."
            ],
            [
              "Direct tube or microscopic",
              "Widal detects agglutinins to Salmonella antigens. Standard agglutination is a serologic method for brucellosis. Microscopic agglutination detects leptospiral antibodies.",
              "Interpret by test, titer, timing and availability of confirmatory testing. Widal is a limited historical example and cannot establish enteric fever alone."
            ],
            [
              "Antiglobulin (Coombs)",
              "Direct test detects immunoglobulin or complement on patient red cells. Indirect test detects serum antibodies that bind reagent cells.",
              "Red-cell sensitization and transfusion investigation."
            ],
            [
              "Passive hemagglutination or latex",
              "Carriers display antigen or antibody. A classic Rose–Waaler test uses sensitized red cells for rheumatoid factor. Some latex tests detect capsular antigen or markers such as RF, ASO or CRP.",
              "Detection depends on whether the particle is coated with antigen or antibody."
            ],
            [
              "Heterophile reactions",
              "Paul–Bunnell tests heterophile antibodies with animal erythrocytes. Weil–Felix uses cross-reacting Proteus antigens. Cold agglutinin and streptococcal MG tests are older associations with Mycoplasma pneumoniae.",
              "Paul–Bunnell historically supported EBV infectious mononucleosis. Weil–Felix and the Mycoplasma-associated tests lack sufficient specificity to confirm those infections."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Neutralization",
      "blocks": [
        {
          "headers": [
            "Test",
            "Biological endpoint",
            "Illustrative example"
          ],
          "rows": [
            [
              "Toxin neutralization",
              "Specific antitoxin blocks a toxin-dependent effect.",
              "Nagler reaction, a traditional example involving C. perfringens alpha-toxin-associated lecithinase activity."
            ],
            [
              "Virus neutralization",
              "Neutralizing antibody inhibits infectivity measured by a validated reference assay.",
              "Plaque reduction neutralization test (PRNT). The endpoint is reduction in plaques relative to controls."
            ]
          ]
        }
      ]
    },
    {
      "id": "serological-readouts",
      "title": "Other serological formats",
      "blocks": [
        {
          "headers": [
            "Format",
            "Principle and readout"
          ],
          "rows": [
            [
              "Complement fixation",
              "Antigen–antibody complexes can fix complement. In the classical indicator system, no hemolysis means complement was fixed and the test is reactive. Hemolysis means residual complement reached the indicator cells."
            ],
            [
              "Co-agglutination",
              "Protein A on a carrier binds the Fc region of reagent IgG, leaving Fab available to detect soluble antigen by clumping."
            ],
            [
              "Reverse passive hemagglutination",
              "Antibody-coated reagent red cells clump in the presence of the corresponding soluble antigen."
            ],
            [
              "Hemagglutination and its inhibition",
              "Hemagglutinating particles bind and cross-link red cells. Specific antibody can inhibit this reaction. The inhibition endpoint therefore has the opposite sign from the direct agglutination endpoint."
            ]
          ]
        },
        {
          "title": "Analytical interpretation",
          "points": [
            "Affinity and avidity influence binding. Reaction conditions, reagent proportions and antigen form affect the visible endpoint.",
            "Review controls and consider cross-reactivity, nonspecific clumping and zone effects. When an assay uses serial dilution, report the highest dilution meeting its endpoint.",
            "Sensitivity is the ability to detect true positives. Specificity is the ability to exclude true negatives. A result can need confirmation when either property is limited."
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
            "Exam clue",
            "Recall"
          ],
          "rows": [
            [
              "Soluble antigen, particulate antigen, loss of activity",
              "Precipitation, agglutination and neutralization respectively."
            ],
            [
              "Oudin, Oakley–Fulthorpe, radial, Ouchterlony",
              "Single/one dimension, double/one dimension, single/two dimensions, double/two dimensions."
            ],
            [
              "Flocculation examples",
              "Kahn (historical), VDRL and RPR."
            ],
            [
              "Elek test",
              "Gel precipitation readout for toxigenicity."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "OpenStax, Detecting Antigen–Antibody Complexes",
      "https://openstax.org/books/microbiology/pages/20-2-detecting-antigen-antibody-complexes"
    ],
    [
      "CDC, Laboratory Recommendations for Syphilis Testing",
      "https://www.cdc.gov/mmwr/volumes/73/rr/rr7301a1.htm"
    ]
  ]
};
