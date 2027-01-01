export default {
  "title": "Cryptococcal meningitis",
  "widerTableLabels": true,
  "definition": [
    "Cryptococcal meningitis results from CNS infection by encapsulated Cryptococcus, most often C. neoformans or C. gattii. It is particularly important in advanced HIV and other forms of impaired cellular immunity."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Main organisms",
      "types": [
        [
          "C. neoformans",
          "Classically opportunistic in people with impaired cellular immunity"
        ],
        [
          "C. gattii",
          "Can also affect immunocompetent people and cause mass lesions"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Cryptococcus",
    "capsular antigen",
    "CrAg",
    "India ink",
    "opening pressure"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "How CNS disease develops",
      "blocks": [
        {
          "label": "From inhalation to meningitis",
          "flow": [
            [
              "1. Inhalation",
              "Environmental forms reach the lungs. Infection may remain latent or present with localized lung disease."
            ],
            [
              "2. Immune evasion",
              "Polysaccharide capsule and other virulence factors support persistence. Advanced immune impairment increases risk of spread."
            ],
            [
              "3. Dissemination",
              "Bloodstream spread seeds the CNS, causing subacute meningitis. Headache, fever or altered mentation may occur with little meningism."
            ],
            [
              "4. Raised pressure",
              "Impaired CSF outflow can cause severe headache, visual symptoms and neurologic deterioration."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-mycoses-tb.webp",
          "alt": "Teaching atlas including budding capsulated yeasts on a dark India ink-type background",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              25
            ]
          ],
          "labels": [
            "1. Clear halo around a narrow-budding yeast."
          ],
          "caption": "Inspect the upper-left panel for the capsule halo."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Subacute meningoencephalitis",
          "points": [
            "Progressive headache and fever over days to weeks are common. Nausea, vomiting, photophobia, confusion or lethargy may follow.",
            "Neck stiffness can be mild or absent in advanced HIV. Seizures, cranial nerve palsies or focal signs raise concern for complications or cryptococcoma."
          ]
        },
        {
          "title": "Raised intracranial pressure and dissemination",
          "points": [
            "Persistent headache, blurred or double vision, papilledema and falling consciousness suggest raised pressure. Record opening pressure when lumbar puncture is safe.",
            "Cough or pulmonary nodules and skin lesions may accompany disseminated disease, particularly in immunocompromised people."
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
              "1. Specimen and pressure",
              [
                "CSF by safe lumbar puncture, with opening pressure; serum/plasma for CrAg; blood cultures when dissemination suspected."
              ],
              [
                "Raised pressure is clinically important and may occur without marked meningism."
              ]
            ],
            [
              "2. Microscopy",
              [
                "India ink: clear capsule halo around narrow-budding yeast; Gram stain may show budding yeast; tissue mucicarmine highlights capsule and GMS/PAS highlights fungal elements."
              ],
              [
                "India ink can miss low burden."
              ]
            ],
            [
              "3. Antigen detection",
              [
                "CrAg lateral-flow assay, latex agglutination or validated immunoassay on serum or CSF detects capsular polysaccharide."
              ],
              [
                "CSF CrAg is highly useful; resolve discordance with clinical laboratory."
              ]
            ],
            [
              "4. Culture media",
              [
                "Sabouraud dextrose agar: creamy mucoid colonies. Niger seed (birdseed) agar: brown-black melanin colonies. CGB agar classically turns blue with C. gattii complex."
              ],
              [
                "Confirm species with validated identification, and assess microbiologic relapse when cultures persist."
              ]
            ],
            [
              "5. Identification",
              [
                "Urease positivity; phenotypic tests or MALDI-TOF/reference methods as appropriate."
              ],
              [
                "Differentiate cryptococcal species and other yeasts."
              ]
            ],
            [
              "6. Supportive tests",
              [
                "CSF glucose may be low or normal, protein raised; lymphocytes or few cells with severe immunosuppression. Imaging when indicated."
              ],
              [
                "Assess severity and complications."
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
          "title": "Induction, consolidation and maintenance",
          "points": [
            "Treat CNS disease with a guideline-defined antifungal induction regimen, then fluconazole consolidation and maintenance as indicated. Regimens differ by HIV and transplant status and local drug availability.",
            "For HIV-associated disease, WHO includes single high-dose liposomal amphotericin B with flucytosine and fluconazole in appropriate settings. Follow the applicable induction schedule and monitor renal function, electrolytes and blood counts.",
            "Manage raised pressure with therapeutic lumbar punctures when indicated. Plan HIV ART timing with the treating team because overly early initiation in cryptococcal meningitis can worsen outcomes."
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
                "Inhalation → persistence or dissemination → meningitis with pressure complications"
              ]
            ],
            [
              "Diagnosis",
              [
                "Check opening pressure → CSF CrAg and culture",
                "India ink shows a halo"
              ]
            ],
            [
              "Treatment",
              [
                "Induction → consolidation → maintenance plus active pressure management"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "WHO cryptococcal disease guidance",
      "https://www.who.int/publications/i/item/9789240052178"
    ],
    [
      "Global cryptococcosis guideline",
      "https://pubmed.ncbi.nlm.nih.gov/38346436/"
    ]
  ]
};
