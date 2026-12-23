export default {
  "title": "Visceral leishmaniasis (kala-azar)",
  "widerTableLabels": true,
  "definition": [
    "Visceral leishmaniasis is a systemic infection by Leishmania donovani complex. Intracellular amastigotes infect macrophages throughout the reticuloendothelial system."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Visceral",
          "Kala-azar with fever, splenomegaly and cytopenias."
        ],
        [
          "Post-kala-azar dermal",
          "Macular, papular or nodular cutaneous disease following visceral infection."
        ],
        [
          "HIV-associated",
          "Atypical tissue involvement, reduced serologic sensitivity and greater relapse risk."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Leishmania donovani",
    "amastigote",
    "promastigote",
    "kinetoplast",
    "LD bodies",
    "rK39",
    "pancytopenia",
    "PKDL"
  ],
  "sections": [
    {
      "id": "organism",
      "title": "Etiology and morphology",
      "blocks": [
        {
          "title": "Causative agent",
          "points": [
            "In the Indian subcontinent the classic agent is L. donovani; L. infantum is important in other regions. Female phlebotomine sandflies transmit the parasite.",
            "Promastigote is an elongated flagellated form in the vector. Amastigote is a small intracellular form containing a nucleus and kinetoplast, classically called an LD body."
          ]
        },
        {
          "title": "Infective and diagnostic forms",
          "points": [
            "Metacyclic promastigote is infective to humans. Amastigote in macrophages is the classical diagnostic form."
          ]
        },
        {
          "headers": [
            "Feature",
            "Amastigote (LD body)",
            "Promastigote"
          ],
          "rows": [
            [
              "Location",
              [
                "Macrophage cytoplasm in human tissues"
              ],
              [
                "Sandfly and specialized reference contexts"
              ]
            ],
            [
              "Shape",
              [
                "Round/oval, small"
              ],
              [
                "Elongated, spindle shaped"
              ]
            ],
            [
              "Flagellum",
              [
                "No free external flagellum"
              ],
              [
                "Single free anterior flagellum"
              ]
            ],
            [
              "Nucleus and kinetoplast",
              [
                "Two distinct staining structures"
              ],
              [
                "Nucleus and anterior kinetoplast"
              ]
            ],
            [
              "Clinical role",
              [
                "Diagnostic tissue form"
              ],
              [
                "Form transmitted by vector; reference species investigation"
              ]
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/leishmania-forms-comparison.webp",
          "alt": "Macrophage containing amastigotes with nuclei and kinetoplasts beside an elongated flagellated promastigote.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              35,
              38
            ],
            [
              37,
              40
            ],
            [
              72,
              59
            ],
            [
              90,
              17
            ]
          ],
          "labels": [
            "1. Nucleus of an amastigote.",
            "2. Rod-shaped kinetoplast of the same amastigote.",
            "3. Nucleus of a promastigote.",
            "4. Free flagellum."
          ],
          "caption": "Compare the diagnostic intracellular amastigote with the flagellated vector form."
        }
      ]
    },
    {
      "id": "pathogenesis",
      "title": "Pathogenesis and life cycle",
      "blocks": [
        {
          "label": "Mechanism step by step",
          "flow": [
            [
              "1. Vector bite",
              "Sandfly introduces promastigotes into the skin."
            ],
            [
              "2. Macrophage infection",
              "Phagocytes take up organisms, which become intracellular amastigotes."
            ],
            [
              "3. Dissemination",
              "Infected macrophages spread to marrow, spleen, liver and lymph nodes."
            ],
            [
              "4. Hematologic effects",
              "Reticuloendothelial involvement and hypersplenism contribute to anemia, leukopenia and thrombocytopenia."
            ],
            [
              "5. Progression",
              "Fever, wasting and splenomegaly reflect chronic infection. Cytopenias can contribute to secondary infection and bleeding."
            ],
            [
              "6. Dermal sequela",
              "After treatment, some patients develop PKDL, which requires diagnostic and programme evaluation."
            ]
          ]
        }
      ]
    },
    {
      "id": "clinical",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Typical presentation",
          "points": [
            "Prolonged irregular fever, profound weight loss, weakness and marked splenomegaly. Hepatomegaly may be present; skin darkening is classically described but variable."
          ]
        },
        {
          "title": "Laboratory and systemic clues",
          "points": [
            "Anemia, leukopenia, thrombocytopenia and hypergammaglobulinemia are common. Severe disease predisposes to infection, bleeding and malnutrition."
          ]
        },
        {
          "title": "Atypical and post-treatment disease",
          "points": [
            "HIV coinfection can cause atypical organ involvement and relapses. PKDL causes hypopigmented macules, papules or nodules and may follow apparent cure."
          ]
        }
      ]
    },
    {
      "id": "lab",
      "title": "Laboratory diagnosis",
      "blocks": [
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Specimen and microscopy",
              [
                "Giemsa shows amastigotes (LD bodies) with nucleus and kinetoplast in macrophages.",
                "Bone marrow is commonly sampled; splenic aspirate has high sensitivity but bleeding risk; selected lymph node or tissue samples and blood in immunocompromised patients."
              ],
              [
                "Direct parasite demonstration confirms infection.",
                "Splenic sampling requires specialist assessment."
              ]
            ],
            [
              "2. Culture",
              [
                "Reference parasitology culture may demonstrate promastigotes; NNN and Schneider’s are classical medium names."
              ],
              [
                "Specialist characterization; routine diagnosis favors validated microscopy, antigen or serology."
              ]
            ],
            [
              "3. Antibody detection",
              [
                "Serum ELISA, IFA, DAT and rapid ICT using rK39 or rKE16 antigens."
              ],
              [
                "Supports endemic diagnostic algorithms.",
                "Antibody can persist after cure and tests vary with region and immune status."
              ]
            ],
            [
              "4. Antigen detection",
              [
                "Urine carbohydrate antigen detection by validated latex assay where available."
              ],
              [
                "Adjunct; performance varies."
              ]
            ],
            [
              "5. Molecular tests",
              [
                "Reference PCR may detect kinetoplast DNA."
              ],
              [
                "Supports confirmation in selected discordant cases."
              ]
            ],
            [
              "6. Leishmanin test",
              [
                "Montenegro delayed hypersensitivity skin response reflects cellular immunity."
              ],
              [
                "Often negative in active visceral leishmaniasis and diffuse cutaneous disease; historical classification support."
              ]
            ],
            [
              "7. Nonspecific findings",
              [
                "CBC shows pancytopenia; hypergammaglobulinemia.",
                "Historical Napier aldehyde and Chopra antimony tests reflected elevated globulins."
              ],
              [
                "Nonspecific clinical support."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "management",
      "title": "Treatment and prevention",
      "blocks": [
        {
          "title": "Programme-specific treatment",
          "points": [
            "Treat confirmed active VL. In Indian subcontinent programmes, single-dose liposomal amphotericin B 10 mg/kg IV is an option for eligible immunocompetent patients. HIV coinfection, pregnancy, relapse and different regions require the appropriate specialist regimen and follow-up.",
            "Treat coinfection and support nutrition and cytopenias. Arrange evaluation of post-kala-azar dermal disease when lesions occur."
          ]
        },
        {
          "title": "Treatment principles",
          "points": [
            "Select the regimen by geographical region, immune status and national programme. Single-dose liposomal amphotericin B in eligible immunocompetent patients in the Indian subcontinent is a programme option; HIV coinfection and relapse require different specialist pathways."
          ]
        },
        {
          "title": "Follow-up and prevention",
          "points": [
            "Assess nutrition and cytopenias, monitor clinical recovery and recurrence, evaluate suspected PKDL and use sandfly-bite prevention."
          ]
        }
      ]
    },
    {
      "id": "revision",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Key point",
            "What to remember"
          ],
          "rows": [
            [
              "Diagnostic clue",
              [
                "Massive spleen and prolonged fever; LD body with nucleus and kinetoplast."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Tissue microscopy, rK39/rKE16 or other validated serology, reference PCR."
              ]
            ],
            [
              "Treatment and management",
              [
                "Treat promptly under the programme and monitor relapse/PKDL."
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Clinical reference",
      "https://www.who.int/health-topics/leishmaniasis"
    ],
    [
      "National kala-azar operational guideline",
      "https://www.nvbdcp.gov.in/Doc/opertional-guideline-KA-2015.pdf"
    ]
  ]
};
