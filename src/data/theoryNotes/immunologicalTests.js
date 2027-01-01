export default {
  "title": "Immunological tests",
  "definition": [
    "Enzyme-linked, fluorescent, chemiluminescent and radioisotope immunoassays use different detection labels. Lateral and vertical flow are rapid card formats."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Immunoassays by label",
      "types": [
        [
          "ELISA",
          "Enzyme-generated color"
        ],
        [
          "IFA",
          "Fluorescent antibody"
        ],
        [
          "CLIA",
          "Light from a chemical reaction"
        ],
        [
          "RIA",
          "Radioisotope label"
        ]
      ]
    },
    {
      "group": "Rapid card formats",
      "types": [
        [
          "Lateral flow",
          "Sample migrates along a membrane"
        ],
        [
          "Vertical flow",
          "Sample passes through a membrane"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "ELISA",
    "IFA",
    "CLIA",
    "RIA",
    "Horseradish peroxidase",
    "TMB",
    "Alkaline phosphatase",
    "Lateral flow",
    "Vertical flow",
    "Control line"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "ELISA",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/immunoassay-elisa.webp",
          "alt": "Three wells show direct antigen detection, indirect antibody detection and capture of antigen between two antibodies.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              16,
              42
            ],
            [
              50,
              40
            ],
            [
              84,
              40
            ]
          ],
          "labels": [
            "1. Direct: immobilized antigen with labelled primary antibody",
            "2. Indirect: sample antibody detected by labelled anti-immunoglobulin",
            "3. Sandwich: antigen held between capture and detection antibodies"
          ],
          "caption": "Read each well from the solid phase upward. The reporter is linked to the detecting reagent."
        },
        {
          "title": "What the assay requires",
          "points": [
            "A microtitre plate, commonly 96 wells, receives the sample and the format-specific solid-phase reagent.",
            "The sample supplies antigen or antibody. A detector bears an enzyme label directly or through another reagent. A validated assay specifies the wash solution, controls, detector and chromogenic substrate."
          ]
        },
        {
          "label": "General ELISA sequence",
          "flow": [
            [
              "Immobilize the capture reagent",
              "Depending on the format, the well binds antigen or is pre-coated with antibody."
            ],
            [
              "Add the binding reagent or sample",
              "Specific binding retains target on the solid phase."
            ],
            [
              "Detection and washing",
              "The enzyme-linked detector is retained only when the corresponding binding interactions occur. Washing removes unbound material."
            ],
            [
              "Develop and read",
              "Add enzyme substrate and read generated color photometrically against controls."
            ]
          ]
        },
        {
          "headers": [
            "Format",
            "Sequence from surface to detector",
            "What it detects"
          ],
          "rows": [
            [
              "Direct ELISA",
              "Adsorbed sample antigen → enzyme-linked primary antibody.",
              "Antigen."
            ],
            [
              "Indirect ELISA",
              "Known immobilized antigen → patient antibody → enzyme-linked anti-human immunoglobulin.",
              "Sample antibodies."
            ],
            [
              "Sandwich ELISA",
              "Immobilized capture antibody → sample antigen → enzyme-linked detection antibody or equivalent detector.",
              "Antigen captured at two accessible epitopes."
            ],
            [
              "Competitive ELISA",
              "Target competes for limited binding capacity.",
              "Signal frequently falls as analyte rises."
            ]
          ]
        },
        {
          "headers": [
            "Enzyme",
            "Substrate and readout"
          ],
          "rows": [
            [
              "Horseradish peroxidase (HRP)",
              "Hydrogen peroxide with TMB (tetramethylbenzidine). Oxidized chromogen provides the color readout."
            ],
            [
              "Alkaline phosphatase (ALP)",
              "p-Nitrophenyl phosphate (pNPP) yields a colored product."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Direct and indirect immunofluorescence",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/direct-indirect-ifa.webp",
          "alt": "Direct immunofluorescence at left labels the antigen-binding antibody. Indirect immunofluorescence at right labels the secondary antibody bound to the primary antibody.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              38
            ],
            [
              75,
              13
            ],
            [
              75,
              56
            ]
          ],
          "labels": [
            "1. Fluorophore attached to the primary antibody in direct IFA",
            "2. Fluorophore attached to the secondary antibody in indirect IFA",
            "3. Unlabelled sample antibody binds the known antigen"
          ],
          "caption": "The difference is the antibody that carries the fluorophore."
        },
        {
          "headers": [
            "Format",
            "Specimen and binding",
            "Readout"
          ],
          "rows": [
            [
              "Direct IFA",
              "A prepared patient specimen on a slide receives fluorophore-labelled specific primary antibody.",
              "Visible fluorescence shows the target antigen distribution after washing."
            ],
            [
              "Indirect IFA",
              "A slide bearing known antigen receives patient serum. Fluorophore-linked anti-human immunoglobulin binds any retained patient antibody.",
              "Fluorescence detects a patient antibody and may give a pattern or endpoint titer."
            ]
          ]
        },
        {
          "title": "Fluorescence detection",
          "points": [
            "The excitation light is chosen for the fluorophore. The microscope separates emitted light of a longer wavelength from excitation light. Some fluorophores require visible rather than ultraviolet excitation.",
            "Interpret specific staining against controls and background. A negative test depends on timing, specimen and assay limitations."
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Chemiluminescence, radioimmunoassay and rapid cards",
      "blocks": [
        {
          "headers": [
            "Method",
            "Label and signal",
            "Interpretation"
          ],
          "rows": [
            [
              "CLIA",
              "A chemical reaction generates light, measured by a luminometer. Exact substrate and label vary by platform.",
              "Detects antigen or antibody according to the assay design."
            ],
            [
              "RIA",
              "A radiolabel gives a measurable signal. A gamma counter is used for a suitable gamma-emitting label.",
              "Classically often competitive. Signal direction depends on which fraction is measured. Historical or specialist in many settings."
            ],
            [
              "Lateral flow assay (ICT)",
              "Sample migrates along a membrane by capillary action. Colloidal gold is one possible visible label. The test window has test and control positions.",
              "In common sandwich formats, a visible T line with a valid C line is reactive. A missing control is invalid. Follow kit instructions for competitive formats."
            ],
            [
              "Vertical flow assay",
              "Sample passes through a membrane. Some formats show separate test and control dots in one window.",
              "A valid control dot is required. Protein A is a detector used in some antibody tests, not a universal component of vertical-flow cards."
            ]
          ]
        },
        {
          "label": "Interpreting a rapid card",
          "flow": [
            [
              "Check the control",
              "The C line or control dot is a procedural control."
            ],
            [
              "Read within the test’s validated window",
              "Record the specified T line or test dot pattern. The result may be qualitative."
            ],
            [
              "Decide on next testing",
              "Interpret in context and confirm when the clinical algorithm requires it."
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
              "Direct, indirect, sandwich ELISA",
              "Antigen with labelled primary, antibody with labelled secondary, antigen between antibodies."
            ],
            [
              "IFA vs CLIA vs RIA",
              "Fluorescent emission, chemical light, measured radioactivity."
            ],
            [
              "Why check the control line or dot?",
              "It helps establish correct assay flow or detection. An absent required control makes the result invalid."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "OpenStax, EIAs and ELISAs",
      "https://openstax.org/books/microbiology/pages/20-4-eias-and-elisas"
    ],
    [
      "OpenStax, Fluorescent Antibody Techniques",
      "https://openstax.org/books/microbiology/pages/20-5-fluorescent-antibody-techniques"
    ]
  ]
};
