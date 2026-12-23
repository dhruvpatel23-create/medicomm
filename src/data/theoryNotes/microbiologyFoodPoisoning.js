export default {
  "title": "Food poisoning",
  "widerTableLabels": true,
  "definition": [
    "Food poisoning comprises acute syndromes after ingestion of contaminated food, including preformed toxin syndromes and infections that cause intestinal toxin production or invasion."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Preformed toxin",
          "Rapid vomiting, e.g. staphylococcal enterotoxin and emetic B. cereus."
        ],
        [
          "Toxin produced in host",
          "Watery diarrhea and cramps, e.g. C. perfringens."
        ],
        [
          "Invasive or neurologic disease",
          "Bloody diarrhea or descending paralysis requires different evaluation."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "enterotoxin",
    "Bacillus cereus",
    "Clostridium perfringens",
    "botulism",
    "dehydration"
  ],
  "sections": [
    {
      "id": "pathogenesis",
      "title": "Pathogenesis and organism",
      "blocks": [
        {
          "label": "Pathogenesis step by step",
          "flow": [
            [
              "1. Ingestion",
              "Contaminated food can contain preformed toxins or organisms."
            ],
            [
              "2. Local effects",
              "Preformed enterotoxin may cause brief abrupt vomiting. Other illnesses produce watery diarrhea after intestinal toxin action."
            ],
            [
              "3. Systemic or invasive illness",
              "Some foodborne infections cause bloody diarrhea and fever. Botulism can cause descending weakness."
            ],
            [
              "4. Fluid loss",
              "Vomiting and diarrhea can rapidly cause dehydration."
            ]
          ]
        },
        {
          "headers": [
            "Cause",
            "Mechanism and clinical clue",
            "Diagnostic or treatment distinction"
          ],
          "rows": [
            [
              "Staphylococcal enterotoxin and emetic B. cereus",
              [
                "Preformed toxin, abrupt vomiting within hours"
              ],
              [
                "Usually supportive care. Investigate suspect food in outbreaks through public health."
              ]
            ],
            [
              "C. perfringens or diarrheal B. cereus",
              [
                "Intestinal toxin effect, cramps and watery diarrhea after a longer interval"
              ],
              [
                "Use outbreak history and clinical context. Hydration is usually the priority."
              ]
            ],
            [
              "Foodborne botulism",
              [
                "Toxin-mediated failure of acetylcholine release, descending weakness and cranial nerve symptoms"
              ],
              [
                "Emergency referral for antitoxin and respiratory assessment. Do not wait for confirmation."
              ]
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-enteric-bacteria-virions.webp",
          "alt": "Teaching atlas of hepatitis B particles, E. coli and two bacterial food poisoning agents",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              75
            ],
            [
              75,
              75
            ]
          ],
          "labels": [
            "1. Staphylococcal cocci in clusters.",
            "2. Broad clostridial Gram-positive rods."
          ],
          "caption": "Focus on the labelled diagnostic form in the illustration."
        }
      ]
    },
    {
      "id": "clinical",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Clinical features",
          "points": [
            "Abrupt vomiting and cramps suggest a preformed toxin. Later watery diarrhea and cramps suggest intestinal toxin-mediated illness.",
            "Fever or bloody stools suggest inflammatory illness. Diplopia, dysphagia or descending weakness after food exposure require emergency assessment."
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
            "Specimen / method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Clinical and epidemiological assessment",
              [
                "Document common food exposure, symptom onset and clusters; assess dehydration, fever, blood in stool and neurologic symptoms."
              ],
              [
                "Incubation and symptom pattern guide selection of tests."
              ]
            ],
            [
              "2. Specimens",
              [
                "Stool for clinically indicated enteric testing; suspect food or vomitus only through an outbreak investigation pathway."
              ],
              [
                "Most uncomplicated short-lived syndromes need supportive care without pathogen testing."
              ]
            ],
            [
              "3. Laboratory testing",
              [
                "Validated stool culture or molecular tests for suspected infectious diarrhea.",
                "Outbreak laboratories choose organism-specific or toxin assays."
              ],
              [
                "Identify the cause in severe or clustered disease; a positive pathogen test must fit the syndrome."
              ]
            ],
            [
              "4. Culture media and tests",
              [
                "Routine enteric bacteriology may use blood agar and MacConkey agar for relevant bacterial isolates.",
                "Specialized food or toxin investigation is coordinated by public health."
              ],
              [
                "Routine bacterial culture alone cannot establish a preformed toxin syndrome."
              ]
            ],
            [
              "5. Complications",
              [
                "CBC, electrolytes, renal function and targeted tests when severe; suspected botulism requires urgent public-health consultation."
              ],
              [
                "Do not wait for laboratory results to manage dehydration or suspected botulism."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "management",
      "title": "Treatment and management",
      "blocks": [
        {
          "title": "Treatment and management",
          "points": [
            "Replace fluids and electrolytes. Assess severe illness, dehydration, bloody stool or neurologic signs promptly. Suspected botulism needs immediate specialist and public-health coordination."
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
                "Rehydration and outbreak assessment."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Document common food exposure, symptom onset and clusters; assess dehydration, fever, blood in stool and neurologic symptoms.",
                "Do not wait for laboratory results to manage dehydration or suspected botulism."
              ]
            ],
            [
              "Treatment and management",
              [
                "Treat severe disease and urgent neurologic symptoms promptly; use organism-directed antibiotics only when indicated."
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
      "https://www.cdc.gov/food-safety/signs-symptoms/"
    ]
  ]
};
