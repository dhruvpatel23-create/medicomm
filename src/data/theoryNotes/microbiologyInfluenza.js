export default {
  "title": "Influenza",
  "widerTableLabels": true,
  "definition": [
    "Influenza is acute respiratory illness caused mainly by influenza A and B orthomyxoviruses. Segmented negative-sense RNA and changing surface antigens account for recurrent epidemics."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "Influenza A",
          "Subtyped by HA and NA; seasonal epidemics and pandemic potential."
        ],
        [
          "Influenza B",
          "Seasonal disease; different lineage classification from A."
        ],
        [
          "Influenza C/D",
          "C usually milder in humans; D primarily affects cattle."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Orthomyxovirus",
    "hemagglutinin",
    "neuraminidase",
    "antigenic drift",
    "antigenic shift",
    "RT-PCR",
    "oseltamivir"
  ],
  "sections": [
    {
      "id": "organism",
      "title": "Etiology and morphology",
      "blocks": [
        {
          "title": "Virion structure",
          "points": [
            "Enveloped virus with segmented negative-sense RNA, helical ribonucleoprotein complexes, surface hemagglutinin (HA) and neuraminidase (NA) in influenza A/B.",
            "HA mediates receptor attachment and fusion; NA facilitates release of virions. Influenza A has eight RNA genome segments."
          ]
        },
        {
          "title": "Antigenic variation",
          "points": [
            "Drift: gradual antigenic changes through accumulated mutations, contributing to recurrent seasonal epidemics and vaccine updates. Shift: major antigenic change via reassortment in influenza A, associated with pandemic potential."
          ]
        },
        {
          "headers": [
            "Feature",
            "Antigenic drift",
            "Antigenic shift"
          ],
          "rows": [
            [
              "Genetic event",
              [
                "Accumulated mutations in antigenic regions"
              ],
              [
                "Major change associated with reassortment of influenza A segments"
              ]
            ],
            [
              "Virus types",
              [
                "Influenza A and B"
              ],
              [
                "Influenza A"
              ]
            ],
            [
              "Epidemiology",
              [
                "Seasonal epidemics and vaccine updates"
              ],
              [
                "Possible pandemic if population immunity and transmission conditions permit"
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
              50,
              75
            ]
          ],
          "labels": [
            "1. Enveloped influenza virions."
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
              "Virus reaches airway epithelium through respiratory particles."
            ],
            [
              "2. Attachment and entry",
              "HA binds sialic acid receptors and promotes cell entry."
            ],
            [
              "3. Intracellular replication",
              "Viral genome is transcribed and replicated within the infected cell; epithelial cells are injured."
            ],
            [
              "4. Release and inflammation",
              "NA facilitates release. Local epithelial injury and cytokine responses cause cough, fever and myalgia."
            ],
            [
              "5. Complications",
              "Loss of epithelial and mucociliary defenses predisposes to bacterial superinfection. Severe primary viral pneumonia can impair gas exchange."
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
          "title": "Uncomplicated illness",
          "points": [
            "Sudden fever, chills, headache, prominent myalgia, fatigue and dry cough. Sore throat and nasal symptoms may occur. Children may have vomiting or diarrhea."
          ]
        },
        {
          "title": "Primary viral pneumonia",
          "points": [
            "Progressive dyspnea, low oxygen saturation and persistent systemic symptoms, particularly in higher-risk patients."
          ]
        },
        {
          "title": "Secondary bacterial pneumonia",
          "points": [
            "New fever, productive cough or deterioration after initial improvement suggests bacterial infection, often pneumococcus or S. aureus."
          ]
        },
        {
          "title": "Other complications",
          "points": [
            "Exacerbation of asthma or chronic cardiopulmonary disease, myositis, encephalopathy and myocarditis can occur."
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
                "Assay-approved nasopharyngeal or other respiratory sample, preferably early."
              ],
              [
                "Appropriate sample and timing improve yield."
              ]
            ],
            [
              "2. Viral isolation",
              [
                "Specialized surveillance laboratories may isolate virus and assess antigenic properties; hemadsorption and hemagglutination are classical readouts."
              ],
              [
                "Not needed for most patient diagnoses."
              ]
            ],
            [
              "3. Antigen detection",
              [
                "Direct immunofluorescence or rapid antigen assay for influenza targets."
              ],
              [
                "Rapid but less sensitive than molecular testing."
              ]
            ],
            [
              "4. Molecular tests",
              [
                "RT-PCR and real-time RT-PCR detect RNA; multiplex assays may differentiate seasonal A(H1N1), A(H3N2) and influenza B."
              ],
              [
                "Preferred for hospitalized or high-risk patients; do not delay indicated therapy."
              ]
            ],
            [
              "5. Antibody detection",
              [
                "Hemagglutination inhibition, neutralization and ELISA are classical serologic approaches."
              ],
              [
                "Mainly surveillance or retrospective paired-serum use."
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
          "title": "Early treatment",
          "points": [
            "Antiviral treatment is indicated promptly for hospitalized, severe or high-risk cases; do not wait for laboratory confirmation. Oral oseltamivir is commonly used with dose adjustment according to age, weight and renal function."
          ]
        },
        {
          "title": "Prevention",
          "points": [
            "Seasonal vaccination, appropriate respiratory precautions and treatment of bacterial complications when indicated."
          ]
        },
        {
          "title": "Clinical details",
          "points": [
            "Adult usual treatment example: oseltamivir 75 mg orally twice daily for 5 days for eligible patients with normal renal function. Renal impairment requires dose adjustment; children use age/weight-based dosing. Hospitalized patients with prolonged severe illness may need an individualized longer course."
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
                "Abrupt onset fever, myalgia and respiratory symptoms."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Respiratory RT-PCR/NAAT; rapid antigen tests are less sensitive."
              ]
            ],
            [
              "Treatment and management",
              [
                "Treat indicated high-risk or severe cases promptly and use seasonal vaccination."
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
      "https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html"
    ]
  ]
};
