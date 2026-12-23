export default {
  "title": "Cholera",
  "widerTableLabels": true,
  "definition": [
    "Cholera is acute secretory diarrhea caused by toxigenic Vibrio cholerae, principally O1 and O139. Rapid fluid and electrolyte loss is the major immediate danger."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "O1",
          "Classical and El Tor biotypes; Ogawa, Inaba and rare Hikojima serotypes."
        ],
        [
          "O139",
          "Another epidemic-associated toxigenic serogroup."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Cholera toxin",
    "TCBS agar",
    "rice-water stool",
    "Cary–Blair",
    "O1",
    "O139",
    "darting motility"
  ],
  "sections": [
    {
      "id": "pathogenesis",
      "title": "Pathogenesis and organism",
      "blocks": [
        {
          "label": "How secretory diarrhea develops",
          "flow": [
            [
              "1. Exposure",
              "Toxigenic V. cholerae O1 or O139 is typically acquired through contaminated water or food."
            ],
            [
              "2. Small intestinal colonization",
              "Organisms reach and adhere to the intestinal surface."
            ],
            [
              "3. Toxin effect",
              "Cholera toxin increases epithelial cAMP by persistent activation of Gs signaling. Chloride secretion through CFTR drives water and electrolyte loss."
            ],
            [
              "4. Clinical result",
              "Profuse watery stool can cause severe dehydration, acidosis, electrolyte abnormalities and shock."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-enteric-parasites.webp",
          "alt": "Six panels of intestinal parasite forms, a hydatid cyst and curved Vibrio-type rods",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              83,
              75
            ]
          ],
          "labels": [
            "1. Curved Vibrio-type rods."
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
            "Abrupt, profuse painless watery diarrhea and vomiting can rapidly deplete fluid. Rice-water stool describes pale watery fluid with mucus flecks.",
            "Thirst, sunken eyes, reduced skin turgor, weak pulse, oliguria and leg cramps signal losses. Severe cases can become hypotensive or develop shock quickly."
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
              "1. Specimen",
              [
                "Fresh watery stool; rectal swab may be used in designated investigations."
              ],
              [
                "Obtain before antibiotics if feasible.",
                "Begin rehydration immediately."
              ]
            ],
            [
              "2. Transport",
              [
                "Cary–Blair is standard; VR (Venkatraman–Ramakrishnan) medium is a classical alternative."
              ],
              [
                "Use the laboratory’s validated transport system."
              ]
            ],
            [
              "3. Direct microscopy",
              [
                "Curved comma-shaped Gram-negative rods, sometimes a fish-in-stream arrangement; classical dark-field or hanging-drop pattern is darting motility."
              ],
              [
                "Suggestive only; morphology and motility cannot confirm cholera."
              ]
            ],
            [
              "4. Culture and media",
              [
                "Classical enrichment media: alkaline peptone water and Monsur’s taurocholate tellurite peptone water.",
                "TCBS (thiosulfate citrate bile salts sucrose) agar: yellow colonies from sucrose fermentation.",
                "MacConkey: translucent non-lactose-fermenting colonies.",
                "Bile salt agar and Monsur’s GTTT are classical named selective media."
              ],
              [
                "Colony appearance is presumptive; designated clinical laboratories confirm identity."
              ]
            ],
            [
              "5. Identification",
              [
                "Typical oxidase and catalase positivity; indole positive, urease negative; citrate variable.",
                "Classical string test may be positive; MALDI-TOF or validated automated identification may be used."
              ],
              [
                "Distinguish Vibrio from other enteric organisms.",
                "Confirm cholera serogroup and toxigenic status."
              ]
            ],
            [
              "6. Typing",
              [
                "O1 and O139 serogrouping; O1 classical or El Tor biotyping and Ogawa/Inaba/Hikojima serotyping."
              ],
              [
                "Public-health characterization supports outbreak surveillance."
              ]
            ],
            [
              "7. Antigen and molecular tests",
              [
                "Cholera dipstick antigen test; validated PCR or multiplex diarrheal panel."
              ],
              [
                "Rapid tests support outbreak assessment; confirmation through the designated laboratory."
              ]
            ],
            [
              "8. Susceptibility",
              [
                "Clinical susceptibility testing on confirmed relevant isolates."
              ],
              [
                "Guides indicated antibiotic treatment and resistance surveillance."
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
          "title": "Treatment",
          "points": [
            "Give oral rehydration promptly. Severe dehydration requires rapid IV fluid replacement and continued replacement of losses. Use recommended antibiotics for indicated severe cases and support public-health water and sanitation measures."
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
                "Rice-water diarrhea and rapid dehydration."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Fresh watery stool; rectal swab may be used in designated investigations.",
                "Guides indicated antibiotic treatment and resistance surveillance."
              ]
            ],
            [
              "Treatment and management",
              [
                "Rehydrate first with ORS or IV fluid according to severity; replace ongoing losses. Use antibiotics only when indicated."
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
      "https://www.cdc.gov/cholera/php/laboratories/cholera-clinical-detection.html"
    ]
  ]
};
