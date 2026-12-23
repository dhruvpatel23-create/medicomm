export default {
  "title": "Pneumococcal pneumonia",
  "widerTableLabels": true,
  "definition": [
    "Pneumococcal pneumonia is acute lower respiratory infection caused by Streptococcus pneumoniae, an encapsulated Gram-positive diplococcus. Capsular immune evasion and alveolar inflammation account for many clinical findings."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Noninvasive",
          "Pneumonia without bacteremia; also otitis and sinusitis."
        ],
        [
          "Invasive",
          "Organism in sterile site such as blood, CSF or pleural fluid."
        ],
        [
          "Complicated pneumonia",
          "Effusion, empyema, respiratory failure or sepsis."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Streptococcus pneumoniae",
    "capsule",
    "pneumolysin",
    "alpha hemolysis",
    "optochin",
    "bile soluble",
    "Quellung"
  ],
  "sections": [
    {
      "id": "organism",
      "title": "Etiology and morphology",
      "blocks": [
        {
          "title": "Organism and virulence",
          "points": [
            "Gram-positive lancet-shaped diplococci, often surrounded by polysaccharide capsule. Capsule is a major antiphagocytic factor and basis of serotyping and vaccines.",
            "Pneumolysin contributes to cell injury and inflammation; adhesins and IgA1 protease support mucosal colonization."
          ]
        },
        {
          "title": "Risk factors",
          "points": [
            "Young children, older adults, chronic lung disease, asplenia or immunocompromise have increased invasive disease risk. Viral respiratory infection can predispose to secondary pneumococcal disease."
          ]
        },
        {
          "headers": [
            "Classical lobar pneumonia stage",
            "Pathological finding"
          ],
          "rows": [
            [
              "Congestion",
              [
                "Heavy, congested lung with edema and organisms"
              ]
            ],
            [
              "Red hepatization",
              [
                "Alveolar neutrophils, fibrin and red cells produce a firm red lobe"
              ]
            ],
            [
              "Gray hepatization",
              [
                "Red cells break down; fibrinopurulent exudate persists"
              ]
            ],
            [
              "Resolution",
              [
                "Macrophage clearance and organization or recovery of alveolar spaces"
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
              75
            ]
          ],
          "labels": [
            "1. Lanceolate pneumococcal diplococci."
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
              "1. Colonization",
              "Nasopharyngeal carriage can occur without symptoms; organisms spread through respiratory particles."
            ],
            [
              "2. Alveolar seeding",
              "Aspiration or other extension to lower airways, especially after disruption of host defenses, permits infection."
            ],
            [
              "3. Defense evasion",
              "Capsule limits opsonophagocytic clearance; pneumolysin and other factors trigger host inflammation."
            ],
            [
              "4. Consolidation",
              "Neutrophils, fibrin and edema fill alveoli. Gas exchange falls, producing breathlessness and hypoxemia."
            ],
            [
              "5. Complications",
              "Pleural extension can cause parapneumonic effusion or empyema; hematogenous spread can cause bacteremia or meningitis."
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
          "title": "Typical lobar presentation",
          "points": [
            "Abrupt fever, rigors, pleuritic chest pain, productive cough and breathlessness. Rust-colored sputum is classical but nonspecific."
          ]
        },
        {
          "title": "Examination",
          "points": [
            "Tachypnea, crackles, bronchial breathing, increased vocal resonance or dull percussion over consolidated lung may occur."
          ]
        },
        {
          "title": "Complicated or atypical disease",
          "points": [
            "Older adults may show confusion or reduced function. Severe disease may cause hypoxemia, sepsis, pleural effusion or empyema; new neurologic signs raise concern for meningitis."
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
                "Quality sputum, blood culture or pleural fluid in selected severe or complicated cases."
              ],
              [
                "Nonsterile respiratory recovery can reflect colonization."
              ]
            ],
            [
              "2. Direct microscopy",
              [
                "Lanceolate Gram-positive diplococci with capsule halo and pus cells."
              ],
              [
                "Suggests pneumococcus."
              ]
            ],
            [
              "3. Antigen",
              [
                "Capsular antigen by latex agglutination in selected CSF or other specimens; C-polysaccharide antigen ICT in urine in selected adults."
              ],
              [
                "Supports diagnosis in the proper context."
              ]
            ],
            [
              "4. Culture media",
              [
                "Blood agar: green alpha-hemolytic colonies, often draughtsman/carrom coin depression or mucoid.",
                "Chocolate agar: classical greenish discoloration."
              ],
              [
                "Presumptive phenotype requires identification."
              ]
            ],
            [
              "5. Identification",
              [
                "Bile soluble, optochin susceptible, classical inulin fermentation positive; MALDI-TOF or validated automated systems."
              ],
              [
                "Differentiates from many viridans streptococci."
              ]
            ],
            [
              "6. Typing and molecular testing",
              [
                "Quellung capsular swelling or latex agglutination for selected serotyping; validated real-time or multiplex PCR."
              ],
              [
                "Useful for epidemiology or selected specimens."
              ]
            ],
            [
              "7. Supportive and AST",
              [
                "CRP or procalcitonin as appropriate; susceptibility testing of relevant isolates."
              ],
              [
                "Clinical severity and resistance guide care."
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
          "title": "Antibiotic treatment",
          "points": [
            "Use guideline-concordant empiric community-acquired pneumonia antibiotics according to severity, comorbidities and local resistance. Narrow when organism and susceptibility results permit."
          ]
        },
        {
          "title": "Complications and prevention",
          "points": [
            "Provide oxygen and supportive care as indicated. Complicated effusion or empyema needs clinical assessment for drainage. Pneumococcal vaccination is used according to eligibility."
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
                "Lanceolate encapsulated diplococci with compatible acute pneumonia."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Blood agar alpha hemolysis, optochin susceptibility, bile solubility, selected antigen/PCR."
              ]
            ],
            [
              "Treatment and management",
              [
                "Treat by severity and resistance, assess pleural complications and vaccinate when eligible."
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
      "https://www.idsociety.org/practice-guideline/community-acquired-pneumonia-cap-in-adults/"
    ]
  ]
};
