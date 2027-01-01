export default {
  "title": "Pulmonary tuberculosis",
  "widerTableLabels": true,
  "definition": [
    "Pulmonary tuberculosis is disease of the lungs due to Mycobacterium tuberculosis complex. It arises after primary infection, later progression or reinfection. The diagnostic work-up must establish both disease and relevant drug resistance."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Forms",
      "types": [
        [
          "Primary infection",
          "Parenchymal focus and draining hilar nodes can form a Ghon complex"
        ],
        [
          "Post-primary disease",
          "Often apical or upper-lobe disease with caseation and cavitation"
        ],
        [
          "Disseminated disease",
          "Blood-borne spread can produce miliary nodules and extrapulmonary involvement"
        ],
        [
          "TB infection without disease",
          "Immune sensitization without clinical or microbiological evidence of active disease"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "acid-fast bacilli",
    "granuloma",
    "caseation",
    "Xpert MTB/RIF Ultra",
    "Truenat",
    "line probe assay"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Pathogenesis and clinical features",
      "blocks": [
        {
          "label": "From inhalation to a cavity",
          "flow": [
            [
              "1. Alveolar entry",
              "Inhaled particles reach the alveoli, where macrophages take up bacilli."
            ],
            [
              "2. Cellular immunity",
              "T-cell responses activate macrophages and organize granulomas, which may contain caseous necrosis."
            ],
            [
              "3. Containment or progression",
              "Containment can leave persistent organisms. Failure of containment or later progression allows expanding inflammation and tissue destruction."
            ],
            [
              "4. Cavitation and dissemination",
              "A lesion that drains into an airway can cavitate and release bacilli into sputum. Lymphatic and hematogenous spread account for other patterns."
            ]
          ]
        },
        {
          "title": "Clinical clues",
          "points": [
            "Persistent cough, fever, night sweats, weight loss and hemoptysis support suspicion. Imaging may show upper-lobe infiltrates or cavities, hilar adenopathy, or a miliary pattern according to presentation.",
            "People with HIV and other immunosuppression can have atypical imaging or negative microscopy."
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-mycoses-tb.webp",
          "alt": "Teaching atlas including red acid-fast bacilli against a blue background",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              75
            ]
          ],
          "labels": [
            "1. Slender red acid-fast bacilli. AFB morphology alone does not establish M. tuberculosis."
          ],
          "caption": "Inspect the lower-left panel for Ziehl–Neelsen morphology."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Pulmonary presentation",
          "points": [
            "Persistent cough may be dry or productive and later include hemoptysis. Fever, night sweats, fatigue, poor appetite and weight loss are common.",
            "Pleuritic chest pain or dyspnea can accompany pleural or extensive parenchymal disease. Hemoptysis or breathlessness needs prompt severity assessment."
          ]
        },
        {
          "title": "Primary, post-primary and miliary patterns",
          "points": [
            "Primary disease can be mild or asymptomatic. Hilar lymphadenopathy is a classic finding, particularly in children.",
            "Post-primary disease often has chronic constitutional symptoms with upper-lobe involvement or cavities. Miliary disease can cause persistent fever, wasting and multisystem findings.",
            "In advanced HIV or other immunocompromise, presentations can be atypical, with less cavitation or a negative sputum smear."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Laboratory diagnosis and molecular resistance",
      "blocks": [
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Specimens",
              [
                "Quality sputum under programme guidance; induced sample or gastric aspirate in selected children; extrapulmonary tissue or fluid by site."
              ],
              [
                "Specimen quality and site affect sensitivity."
              ]
            ],
            [
              "2. Microscopy",
              [
                "Ziehl–Neelsen: slender red beaded acid-fast bacilli. Kinyoun is a cold acid-fast stain. Auramine fluorescent microscopy shows bright bacilli."
              ],
              [
                "Smear estimates burden, but cannot identify species or resistance. Negative smear does not exclude disease."
              ]
            ],
            [
              "3. Culture platforms",
              [
                "Löwenstein–Jensen classical rough, tough, buff colonies; BACTEC MGIT automated liquid growth signal."
              ],
              [
                "Specialized clinical laboratories confirm M. tuberculosis complex and perform indicated susceptibility testing."
              ]
            ],
            [
              "4. Culture identification",
              [
                "Validated MPT64 antigen ICT or other reference identification such as MALDI-TOF where applicable."
              ],
              [
                "Differentiates complex from many nontuberculous mycobacteria."
              ]
            ],
            [
              "5. Molecular diagnosis",
              [
                "CBNAAT (Xpert MTB/RIF Ultra) detects MTB complex and rifampicin resistance; Truenat MTB Plus with MTB-RIF Dx; validated PCR may detect IS6110."
              ],
              [
                "Rapid initial tests support confirmation and resistance pathway. Trace or indeterminate results require programme interpretation."
              ]
            ],
            [
              "6. Resistance characterization",
              [
                "Line probe assay (e.g. GenoType MTBDR) detects selected first- or second-line resistance mutations; reference susceptibility testing as indicated."
              ],
              [
                "Guide further drug-resistance assessment and treatment."
              ]
            ],
            [
              "7. Latent infection",
              [
                "Mantoux/TST or IGRA detects immune sensitization."
              ],
              [
                "Does not establish active TB. Serology is not recommended for active TB diagnosis."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Rapid result",
            "What it means",
            "Next decision"
          ],
          "rows": [
            [
              "MTB detected, rifampicin resistance not detected",
              [
                "Bacteriological evidence of TB. This result does not exclude resistance to other drugs."
              ],
              [
                "Start the relevant programme pathway and obtain further susceptibility tests if indicated."
              ]
            ],
            [
              "MTB detected, rifampicin resistance detected",
              [
                "Presumptive rifampicin-resistant TB."
              ],
              [
                "Refer promptly for programme-directed confirmation, expanded resistance testing and treatment."
              ]
            ],
            [
              "Trace or indeterminate",
              [
                "Low detected DNA or an unresolved assay component. An Ultra trace does not give a reliable rifampicin result."
              ],
              [
                "Interpret by patient group, prior TB and programme guidance. Obtain another specimen when needed."
              ]
            ],
            [
              "MTB not detected",
              [
                "A negative test lowers probability. Paucibacillary disease remains possible."
              ],
              [
                "If suspicion remains high, reassess specimen quality, imaging and the need for repeat or alternative testing."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Management and public health",
      "blocks": [
        {
          "title": "Programme decisions",
          "points": [
            "Use airborne infection control and notify under the applicable programme. Review contacts and test eligible people for TB infection after active disease is excluded.",
            "Choose multidrug therapy using resistance results, patient factors and national guidance. Eligible drug-susceptible patients may receive shorter regimens in some programmes. Resistant disease requires specialist and programme-directed therapy.",
            "Monitor response, adherence and toxicity. Molecular positivity may persist after treatment and is not a standalone treatment-response measure."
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
                "Macrophage infection → cellular immunity and caseation → possible cavitation and airway spread"
              ]
            ],
            [
              "Diagnosis",
              [
                "Respiratory specimen → rapid molecular test → smear and culture or resistance characterization as indicated"
              ]
            ],
            [
              "Treatment",
              [
                "Infection control and notification → resistance-guided multidrug therapy → follow response and contacts"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "WHO initial tests for TB and drug resistance",
      "https://tbksp.who.int/en/node/3099"
    ],
    [
      "WHO global tuberculosis programme",
      "https://www.who.int/teams/global-tuberculosis-programme"
    ]
  ]
};
