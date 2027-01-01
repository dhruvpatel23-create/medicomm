export default {
  "title": "COVID-19",
  "widerTableLabels": true,
  "definition": [
    "COVID-19 is respiratory and systemic disease due to SARS-CoV-2, an enveloped positive-sense single-stranded RNA coronavirus. Disease ranges from asymptomatic infection to severe pneumonia and multi-organ complications."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Asymptomatic or mild",
          "No symptoms or upper respiratory/systemic symptoms without hypoxemia."
        ],
        [
          "Moderate or severe",
          "Lower respiratory involvement; severe disease can include hypoxemia."
        ],
        [
          "Critical",
          "Respiratory failure, shock or multi-organ dysfunction."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "SARS-CoV-2",
    "spike",
    "ACE2",
    "nucleocapsid",
    "RT-PCR",
    "ARDS",
    "long COVID"
  ],
  "sections": [
    {
      "id": "organism",
      "title": "Etiology and morphology",
      "blocks": [
        {
          "title": "Structure",
          "points": [
            "Enveloped positive-sense RNA virus in the betacoronavirus group; surface spike (S), membrane (M), envelope (E) and nucleocapsid (N) proteins.",
            "Spike participates in receptor binding and membrane fusion. N protein binds viral RNA and is a common diagnostic antigen target."
          ]
        },
        {
          "title": "Epidemiology",
          "points": [
            "Spread is chiefly by infectious respiratory particles. Risk of severe disease is influenced by age, immune status, comorbidity and prior immunity."
          ]
        },
        {
          "headers": [
            "Component",
            "Function"
          ],
          "rows": [
            [
              "S (spike)",
              [
                "Attachment to ACE2 and fusion; major antigenic target"
              ]
            ],
            [
              "N (nucleocapsid)",
              [
                "Packages viral RNA; common antigen diagnostic target"
              ]
            ],
            [
              "M and E",
              [
                "Virion structure and assembly"
              ]
            ],
            [
              "Genome",
              [
                "Positive-sense single-stranded RNA"
              ]
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-respiratory.webp",
          "alt": "Respiratory atlas comparing SARS-CoV-2, diphtheria rods, pertussis coccobacilli, pneumococci and influenza virions",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              17,
              25
            ]
          ],
          "labels": [
            "1. Enveloped coronavirus."
          ],
          "caption": "Focus on the labelled form in the respiratory organism comparison."
        }
      ]
    },
    {
      "id": "pathogenesis",
      "title": "Pathogenesis",
      "blocks": [
        {
          "label": "Mechanism step by step",
          "flow": [
            [
              "1. Respiratory entry",
              "Virus reaches susceptible airway epithelium after respiratory exposure."
            ],
            [
              "2. Cell entry",
              "Spike binds ACE2; host proteases facilitate membrane fusion. Viral RNA is used in intracellular replication."
            ],
            [
              "3. Local injury",
              "Infected cells and innate immune responses cause upper-airway symptoms."
            ],
            [
              "4. Lower respiratory disease",
              "Alveolar epithelial injury and inflammation can impair oxygen exchange."
            ],
            [
              "5. Severe complications",
              "Dysregulated inflammation, vascular injury and coagulation abnormalities can accompany severe pneumonia, ARDS and organ dysfunction."
            ],
            [
              "6. Recovery or persistence",
              "Most acute illness resolves; some people experience prolonged or recurrent symptoms after the acute infection."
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
          "title": "Typical illness",
          "points": [
            "Fever, cough, sore throat, rhinitis, fatigue, headache and myalgia. Altered smell or taste, nausea or diarrhea can occur."
          ]
        },
        {
          "title": "Severe or critical illness",
          "points": [
            "Dyspnea, hypoxemia, worsening pneumonia, confusion or hemodynamic instability. Complications can include ARDS, thromboembolism, cardiac or renal injury."
          ]
        },
        {
          "title": "Post-acute disease",
          "points": [
            "Persistent fatigue, exertional intolerance, dyspnea or cognitive symptoms may occur after acute disease. Evaluate alternative causes and individual clinical needs."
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
              "1. Specimen",
              [
                "Assay-approved nasal, nasopharyngeal or throat sample; selected lower respiratory specimens in severe cases."
              ],
              [
                "Match specimen to validated method and timing."
              ]
            ],
            [
              "2. NAAT",
              [
                "Real-time RT-PCR or validated automated platform; common targets include E, N, M and RdRp depending on assay."
              ],
              [
                "Detects viral RNA; a result must be interpreted with clinical context."
              ]
            ],
            [
              "3. Antigen testing",
              [
                "Rapid point-of-care nucleocapsid antigen test."
              ],
              [
                "Lower sensitivity than NAAT; repeat or confirm negative if indicated."
              ]
            ],
            [
              "4. Antibody testing",
              [
                "Serology may support surveillance or selected retrospective assessment."
              ],
              [
                "Not routine confirmation of acute infection; vaccination can influence patterns."
              ]
            ],
            [
              "5. Sequencing and culture",
              [
                "Reference sequencing characterizes variants.",
                "Virus isolation is a specialist research activity."
              ],
              [
                "Not required for clinical diagnosis."
              ]
            ],
            [
              "6. Supportive tests",
              [
                "Pulse oximetry; CT when indicated may show ground-glass changes; selected inflammatory or coagulation markers."
              ],
              [
                "Assess severity, not etiology."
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
          "title": "Early clinical decisions",
          "points": [
            "Assess severity, time since onset and risks. Eligible higher-risk patients with mild to moderate illness may benefit from timely antivirals. Check renal and hepatic function and drug interactions."
          ]
        },
        {
          "title": "Severe disease and prevention",
          "points": [
            "Hospital-level oxygen and guideline-directed therapy for hypoxemia. Vaccination, ventilation, staying home while acutely unwell and appropriate infection-control measures reduce transmission."
          ]
        },
        {
          "title": "Clinical details",
          "points": [
            "Adult example for mild-to-moderate disease at high risk: nirmatrelvir 300 mg plus ritonavir 100 mg orally twice daily for 5 days, started within 5 days of onset in eligible adults with appropriate renal function. Review drug interactions and renal/hepatic dosing requirements before prescribing."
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
                "Compatible respiratory symptoms and SARS-CoV-2 antigen or RNA."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "NAAT is sensitive; repeat or confirm negative antigen tests when indicated."
              ]
            ],
            [
              "Treatment and management",
              [
                "Risk-based early treatment; oxygen and hospital care for severe disease."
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
      "https://www.cdc.gov/covid/hcp/clinical-care/outpatient-treatment.html"
    ]
  ]
};
