export default {
  "title": "Escherichia coli infections",
  "widerTableLabels": true,
  "definition": [
    "Escherichia coli is a Gram-negative bacillus that includes normal gut flora and pathogenic lineages causing diarrhea and extraintestinal infections."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Diarrheagenic",
          "ETEC, EPEC, EAEC, STEC/EHEC and EIEC."
        ],
        [
          "Extraintestinal",
          "Urinary infection, bacteremia, neonatal meningitis and other focal infection."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Escherichia coli",
    "ETEC",
    "STEC",
    "EHEC",
    "Shiga toxin",
    "MacConkey",
    "IMViC",
    "TSI"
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
              "1. Acquisition",
              "Pathogenic strains reach the intestine by fecal–oral exposure."
            ],
            [
              "2. ETEC",
              "Heat-labile toxin raises cAMP; heat-stable toxin raises cGMP. Both promote watery diarrhea."
            ],
            [
              "3. Adherence and invasion",
              "EPEC causes attaching and effacing lesions, EAEC aggregates on mucosa and EIEC invades the colon."
            ],
            [
              "4. STEC",
              "Shiga toxin injures endothelial cells, causing hemorrhagic colitis and possibly HUS."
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
              "ETEC",
              [
                "Heat-labile toxin activates cAMP. Heat-stable toxin activates cGMP. Watery traveler-type diarrhea."
              ],
              [
                "Identify toxin targets by validated stool assays where indicated. Rehydrate."
              ]
            ],
            [
              "EPEC and EAEC",
              [
                "EPEC causes attaching and effacing lesions. EAEC adheres in aggregates and can cause persistent diarrhea."
              ],
              [
                "Molecular detection needs interpretation with age and symptoms."
              ]
            ],
            [
              "STEC or EHEC",
              [
                "Shiga toxin injures endothelium, causing bloody diarrhea and possible hemolytic uremic syndrome."
              ],
              [
                "Test stool for Shiga toxin or its genes. Avoid routine antibiotics and antimotility drugs for suspected STEC."
              ]
            ],
            [
              "EIEC",
              [
                "Invasion of colonic mucosa can produce dysentery."
              ],
              [
                "Stool evaluation distinguishes invasive illness. Some multiplex targets can overlap with Shigella."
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
              75,
              25
            ]
          ],
          "labels": [
            "1. Gram-negative E. coli-type rods."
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
            "ETEC: watery diarrhea. EPEC: watery diarrhea in young children. EAEC: persistent diarrhea. EIEC: fever, cramps and dysentery.",
            "STEC: severe cramps and bloody diarrhea, often with little fever. Oliguria, pallor or bleeding can indicate HUS.",
            "Extraintestinal disease: dysuria or flank pain, bacteremia or neonatal meningitis according to site."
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
              "1. Specimens",
              [
                "Stool for diarrhea; urine, pus, wound material, blood or CSF for site-specific infection."
              ],
              [
                "Select specimen by clinical syndrome."
              ]
            ],
            [
              "2. Direct smear",
              [
                "Gram-negative rods and pus cells may appear in relevant inflammatory specimens."
              ],
              [
                "Stool microscopy cannot identify a diarrheagenic pathotype."
              ]
            ],
            [
              "3. Culture media",
              [
                "Blood agar: gray moist colonies.",
                "MacConkey agar: flat pink lactose-fermenting colonies.",
                "Sorbitol MacConkey may screen typical O157:H7."
              ],
              [
                "Presumptive species pattern; typical O157:H7 is sorbitol nonfermenting.",
                "Assess Shiga toxin to detect non-O157 STEC."
              ]
            ],
            [
              "4. Morphology and identification",
              [
                "Usually motile Gram-negative bacilli; catalase positive and oxidase negative.",
                "Classical ICUT profile: indole positive, citrate and urease negative; TSI A/A, gas often present, H₂S negative."
              ],
              [
                "MALDI-TOF or VITEK can identify species; variants exist and species identification does not establish pathotype."
              ]
            ],
            [
              "5. Pathotype testing",
              [
                "Shiga toxin assay or validated gene test for STEC; targeted molecular panel for other diarrheagenic pathotypes as indicated."
              ],
              [
                "Match detected target to clinical illness; colonization can occur."
              ]
            ],
            [
              "6. Susceptibility and complications",
              [
                "Test clinical isolates when relevant; CBC, platelets and creatinine if HUS suspected."
              ],
              [
                "Guide therapy for invasive disease.",
                "Avoid routine antibiotics and antimotility agents in suspected STEC."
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
            "Rehydrate. Monitor for hemolytic uremic syndrome if STEC is suspected and avoid routine antibiotics and antimotility agents in that setting. Treat extraintestinal disease according to site and susceptibility."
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
                "Water loss or bloody diarrhea; HUS risk with STEC."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Stool for diarrhea; urine, pus, wound material, blood or CSF for site-specific infection.",
                "Guide therapy for invasive disease. Avoid routine antibiotics and antimotility agents in suspected STEC."
              ]
            ],
            [
              "Treatment and management",
              [
                "Rehydrate and assess complications; use susceptibility-guided therapy for extraintestinal infection."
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
      "https://www.cdc.gov/ecoli/hcp/guidance/"
    ]
  ]
};
