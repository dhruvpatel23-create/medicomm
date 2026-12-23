export default {
  "title": "Aspergillosis",
  "widerTableLabels": true,
  "definition": [
    "Aspergillosis includes allergic disease, colonization of pre-existing lung cavities, chronic pulmonary disease and invasive infection. Aspergillus fumigatus is the usual teaching species."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Syndromes",
      "types": [
        [
          "Allergic bronchopulmonary aspergillosis",
          "Hypersensitivity in asthma or cystic fibrosis"
        ],
        [
          "Aspergilloma and chronic pulmonary disease",
          "Cavity colonization or progressive cavitary disease"
        ],
        [
          "Invasive aspergillosis",
          "Tissue invasion, usually in severely immunocompromised hosts"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "ABPA",
    "aspergilloma",
    "angioinvasion",
    "galactomannan",
    "septate hyphae"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Pathogenesis and pattern",
      "blocks": [
        {
          "label": "One exposure, different host responses",
          "flow": [
            [
              "1. Inhalation",
              "Conidia are inhaled. Normal airway defenses and phagocytes usually clear them."
            ],
            [
              "2. Allergic disease",
              "Sensitization can drive eosinophilic inflammation, mucus plugging and central bronchiectasis in ABPA."
            ],
            [
              "3. Cavity disease",
              "In a pre-existing cavity, hyphae and debris can form a mobile fungus ball. Chronic pulmonary aspergillosis can also enlarge or create cavities over months."
            ],
            [
              "4. Invasive disease",
              "Poor neutrophil function or profound immunosuppression allows hyphal invasion. Angioinvasion causes thrombosis, hemorrhagic infarction or dissemination."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-mycoses-tb.webp",
          "alt": "Teaching atlas including septate fungal hyphae with acute-angle branching",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              75,
              75
            ]
          ],
          "labels": [
            "1. Septate branches at acute angles support Aspergillus-like morphology. Other molds may look similar."
          ],
          "caption": "Inspect the lower-right panel for the hyphal pattern."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Allergic bronchopulmonary aspergillosis",
          "points": [
            "Suspect ABPA in asthma or cystic fibrosis with recurrent wheeze, worsening control, transient infiltrates or thick brown mucus plugs. Eosinophilia and central bronchiectasis are supportive."
          ]
        },
        {
          "title": "Aspergilloma and chronic disease",
          "points": [
            "A fungus ball may cause no symptoms or recurrent hemoptysis in a pre-existing cavity. Major bleeding is an emergency.",
            "Chronic pulmonary aspergillosis can cause persistent cough, weight loss, fatigue or hemoptysis over months, with progressive cavitation or pleural thickening."
          ]
        },
        {
          "title": "Invasive disease",
          "points": [
            "Persistent fever in a neutropenic patient, cough, pleuritic pain, dyspnea or hemoptysis can be early clues. Signs may be subtle during immunosuppression.",
            "Vascular invasion can cause infarction or dissemination. Focal neurologic signs raise concern for CNS spread."
          ]
        }
      ]
    },
    {
      "id": "section-2",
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
              "1. Clinical syndrome and specimens",
              [
                "Risk-based imaging; sputum or BAL when indicated; tissue where feasible."
              ],
              [
                "Distinguish ABPA, cavity colonization, chronic disease and invasive infection."
              ]
            ],
            [
              "2. Microscopy",
              [
                "KOH, PAS or GMS shows septate branching hyphae, often acute-angle branches."
              ],
              [
                "Tissue invasion supports invasive disease; morphology not uniquely specific."
              ]
            ],
            [
              "3. Culture media",
              [
                "Sabouraud dextrose agar; A. fumigatus classically smoky blue-green, A. flavus yellow-green, A. niger dark sporulation."
              ],
              [
                "Colony phenotype requires validated species identification; airway growth may reflect colonization."
              ]
            ],
            [
              "4. Antigen and molecular tests",
              [
                "Galactomannan in serum/BAL in relevant host groups; β-D-glucan and validated PCR in selected cases."
              ],
              [
                "Galactomannan is supportive with compatible host/imaging; β-D-glucan is nonspecific."
              ]
            ],
            [
              "5. Serology",
              [
                "Aspergillus-specific IgE and total IgE support ABPA; Aspergillus IgG supports chronic pulmonary disease."
              ],
              [
                "Choose by syndrome and interpret with imaging."
              ]
            ],
            [
              "6. Confirmation and susceptibility",
              [
                "Species identification, selected resistance or susceptibility evaluation and histology when available."
              ],
              [
                "Guide antifungal treatment and distinguish mimics."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Management",
      "blocks": [
        {
          "title": "Treat by syndrome",
          "points": [
            "ABPA management uses anti-inflammatory therapy with antifungal treatment in selected cases. Stable simple aspergilloma can be observed. Significant hemoptysis needs specialist assessment for embolization or resection.",
            "Treat compatible invasive disease promptly with a mold-active agent such as voriconazole when appropriate. Adjust for interactions, contraindications and susceptibility. Consider therapeutic drug monitoring."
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
              "Mechanism",
              [
                "Allergy causes mucus and bronchiectasis",
                "Invasion of vessels causes infarction"
              ]
            ],
            [
              "Diagnosis",
              [
                "Match CT and host risk to microscopy, culture, galactomannan or syndrome-specific antibodies"
              ]
            ],
            [
              "Treatment",
              [
                "Classify syndrome → choose indicated therapy → manage major bleeding or invasive complications urgently"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "IDSA aspergillosis guideline",
      "https://www.idsociety.org/practice-guideline/aspergillosis/"
    ]
  ]
};
