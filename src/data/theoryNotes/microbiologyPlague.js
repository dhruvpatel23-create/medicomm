export default {
  "title": "Plague",
  "widerTableLabels": true,
  "definition": [
    "Plague is an acute zoonotic infection caused by Yersinia pestis. The main clinical forms are bubonic, septicemic and pneumonic plague."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Clinical forms",
      "types": [
        [
          "Bubonic",
          "Acute fever and painful regional lymphadenitis"
        ],
        [
          "Septicemic",
          "Bloodstream disease, sometimes without a bubo"
        ],
        [
          "Pneumonic",
          "Rapid pneumonia, either primary or following dissemination"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Yersinia pestis",
    "bubo",
    "bipolar staining",
    "septicemic",
    "pneumonic"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Pathogenesis and clinical features",
      "blocks": [
        {
          "label": "From exposure to bubo or pneumonia",
          "flow": [
            [
              "1. Exposure",
              "Risk includes flea bites and contact with infected animals in endemic settings. Pneumonic disease can spread through close respiratory contact."
            ],
            [
              "2. Local and lymphatic infection",
              "Organisms reach regional lymph nodes after skin inoculation. Evasion of phagocyte defenses and inflammation produce a tender bubo."
            ],
            [
              "3. Dissemination",
              "Bloodstream spread may produce shock, coagulopathy and distal ischemia."
            ],
            [
              "4. Lung involvement",
              "Hematogenous seeding or respiratory acquisition can produce rapidly progressive pneumonia with dyspnea, cough and sometimes bloody sputum."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-other-bacterial.webp",
          "alt": "Teaching atlas with short rods displaying a bipolar stain pattern",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              25
            ]
          ],
          "labels": [
            "1. Short rods with darker ends. Bipolar staining is suggestive and does not establish the species."
          ],
          "caption": "Inspect the upper-left panel for the classical staining clue."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Bubonic disease",
          "points": [
            "Sudden fever, chills, headache and marked weakness accompany a very painful regional bubo, often inguinal, axillary or cervical."
          ]
        },
        {
          "title": "Septicemic disease",
          "points": [
            "Fever and shock may occur without a recognizable bubo. Abdominal pain, bleeding, coagulopathy and darkening of distal tissues can occur."
          ]
        },
        {
          "title": "Pneumonic disease",
          "points": [
            "Rapid fever, cough, dyspnea and chest pain may progress to bloody sputum and respiratory failure. Consider the exposure and institute precautions promptly."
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
              "1. Notify and sample",
              [
                "Coordinate with public health and designated clinical laboratory; bubo aspirate, blood or respiratory specimen by syndrome."
              ],
              [
                "Do not delay therapy or respiratory precautions."
              ]
            ],
            [
              "2. Microscopy",
              [
                "Gram-negative short coccobacilli; classical bipolar staining may show darker ends."
              ],
              [
                "Presumptive clue, not species confirmation."
              ]
            ],
            [
              "3. Reference tests",
              [
                "Validated molecular or antigen detection tests and reference identification where appropriate."
              ],
              [
                "Confirm by designated laboratory pathway."
              ]
            ],
            [
              "4. Culture role",
              [
                "The designated laboratory coordinates culture-based identification and susceptibility if indicated."
              ],
              [
                "Do not use routine colony morphology to make diagnosis."
              ]
            ],
            [
              "5. Supportive evaluation",
              [
                "CBC, coagulation, renal function and respiratory imaging as indicated."
              ],
              [
                "Assess sepsis and organ complications."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Treatment and prevention",
      "blocks": [
        {
          "title": "Clinical priorities",
          "points": [
            "Start effective therapy immediately when suspected. CDC lists gentamicin and fluoroquinolones among first-line options, with selection by presentation and patient factors.",
            "Use droplet precautions for suspected pneumonic plague. Public health assesses close contacts for monitoring and indicated preventive antibiotics."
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
                "Regional lymphatic spread causes buboes",
                "Blood and lung involvement can rapidly cause sepsis"
              ]
            ],
            [
              "Diagnosis",
              [
                "Notify → bubo, blood or respiratory sample → reference confirmation"
              ]
            ],
            [
              "Treatment",
              [
                "Start antibiotics promptly → manage shock and respiratory failure → protect contacts"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC plague clinical care",
      "https://www.cdc.gov/plague/hcp/clinical-care/index.html"
    ],
    [
      "CDC plague diagnosis",
      "https://www.cdc.gov/plague/hcp/diagnosis-testing/index.html"
    ]
  ]
};
