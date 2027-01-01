export default {
  "title": "Rabies",
  "widerTableLabels": true,
  "definition": [
    "Rabies is a lyssavirus encephalitis transmitted mainly through infected animal saliva. Prevention after a credible exposure is time critical because clinical disease is usually fatal."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Clinical forms",
      "types": [
        [
          "Furious rabies",
          "Hydrophobia, aerophobia, agitation and autonomic instability"
        ],
        [
          "Paralytic rabies",
          "Progressive flaccid weakness which can resemble Guillain–Barré syndrome"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "lyssavirus",
    "retrograde axonal transport",
    "Negri bodies",
    "hydrophobia",
    "PEP"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Structure and pathogenesis",
      "blocks": [
        {
          "title": "Organism",
          "points": [
            "Rabies virus is enveloped, bullet-shaped and contains a negative-sense single-stranded RNA genome.",
            "Its envelope glycoprotein participates in cell entry and is a major target of neutralizing antibodies."
          ]
        },
        {
          "label": "From bite to encephalitis",
          "flow": [
            [
              "1. Inoculation",
              "Saliva reaches broken skin or mucosa, most often during a bite."
            ],
            [
              "2. Peripheral nerve entry",
              "The virus enters peripheral nerve endings and travels toward the CNS by retrograde axonal transport."
            ],
            [
              "3. CNS involvement",
              "Brainstem, limbic and other neuronal circuits become dysfunctional. Stimulus-triggered pharyngeal spasms explain hydrophobia and aerophobia in furious disease."
            ],
            [
              "4. Spread to peripheral organs",
              "Spread along nerves to salivary glands permits virus shedding in saliva. Autonomic dysfunction, paralysis and respiratory failure may follow."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-neurologic.webp",
          "alt": "Teaching atlas including a neuron with an eosinophilic intracytoplasmic inclusion",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              77,
              31
            ]
          ],
          "labels": [
            "1. Eosinophilic cytoplasmic neuronal inclusion. Its absence does not exclude rabies."
          ],
          "caption": "Inspect the upper-right panel for a classical Negri body."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Prodrome",
          "points": [
            "Fever, headache and malaise may precede neurologic illness. Pain, itching or tingling at the healed bite site is a useful clue."
          ]
        },
        {
          "title": "Furious form",
          "points": [
            "Episodes of agitation, confusion and autonomic instability alternate with more lucid periods. Attempts to drink can trigger painful pharyngeal spasms, and a draft may trigger spasms in aerophobia.",
            "Hypersalivation, dysphagia and falling consciousness can follow."
          ]
        },
        {
          "title": "Paralytic form",
          "points": [
            "Flaccid weakness may begin near the bite and spread. It can resemble Guillain–Barré syndrome and may lack striking hydrophobia.",
            "Both forms can progress to coma and respiratory or cardiovascular failure."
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
              "1. Specimens",
              [
                "Coordinate multiple saliva samples, nuchal skin biopsy with hair follicles, serum and CSF through public-health laboratory."
              ],
              [
                "Multiple specimen types required; a single negative test is insufficient."
              ]
            ],
            [
              "2. Antigen detection",
              [
                "Direct fluorescent antibody testing on a suitable nuchal skin biopsy or postmortem brain specimen through reference laboratory."
              ],
              [
                "Antigen supports confirmation; corneal impression smear is historical and not routine."
              ]
            ],
            [
              "3. Antibody detection",
              [
                "Reference neutralizing antibody assays such as RFFIT or FAVN; selected immunofluorescence or other validated assays on serum and CSF.",
                "Historical neutralization methods include mouse neutralization testing (MNT); current reference labs choose validated assays."
              ],
              [
                "Interpret serum in light of vaccine or immunoglobulin; CSF antibody may indicate infection."
              ]
            ],
            [
              "4. RNA detection",
              [
                "Validated RT-PCR on saliva, skin or suitable brain material."
              ],
              [
                "Virus shedding may be intermittent; reference algorithm interprets results."
              ]
            ],
            [
              "5. Postmortem microscopy",
              [
                "Negri bodies are eosinophilic cytoplasmic neuronal inclusions in hippocampus or Purkinje cells on histology."
              ],
              [
                "Classical but insensitive; confirm with antigen or molecular test."
              ]
            ],
            [
              "6. Culture role",
              [
                "Isolation is confined to specialized reference settings; bacterial media have no clinical role."
              ],
              [
                "Modern diagnosis relies on reference testing."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Exposure management",
      "blocks": [
        {
          "title": "Post-exposure prophylaxis",
          "points": [
            "Wash and flush the exposure site with soap and water for at least 15 minutes. Assess the animal, exposure category and prior vaccination with public health.",
            "Give rabies vaccine according to the approved local schedule. Previously unvaccinated people with qualifying exposures also need immunoglobulin or a nationally approved alternative infiltrated at the wound as appropriate.",
            "Previously vaccinated people follow an abbreviated vaccine schedule. The local programme determines schedules and special provisions for immunocompromise."
          ]
        },
        {
          "headers": [
            "WHO category",
            "What the contact involved",
            "Usual immediate decision"
          ],
          "rows": [
            [
              "I",
              [
                "Touching or feeding an animal, or a lick on intact skin."
              ],
              [
                "Wash exposed skin. PEP is not indicated for this contact alone."
              ]
            ],
            [
              "II",
              [
                "Nibbling of uncovered skin or minor scratches without bleeding."
              ],
              [
                "Wash the wound and start vaccine promptly when the exposure is assessed as credible."
              ]
            ],
            [
              "III",
              [
                "Transdermal bites or scratches, saliva on broken skin or mucosa, or direct bat contact."
              ],
              [
                "Wash and start vaccine promptly. Give passive protection if indicated for a previously unvaccinated person."
              ]
            ]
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
              "Pathogenesis",
              [
                "Nerve entry → retrograde transport → encephalitis → salivary spread"
              ]
            ],
            [
              "Diagnosis",
              [
                "Coordinate saliva, nuchal skin, serum and CSF with a reference lab"
              ]
            ],
            [
              "Management",
              [
                "Clean wound immediately → assess exposure → give indicated vaccine and passive protection promptly"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC rabies laboratory testing",
      "https://www.cdc.gov/rabies/hcp/diagnosis/index.html"
    ],
    [
      "CDC post-exposure prophylaxis",
      "https://www.cdc.gov/rabies/hcp/prevention-recommendations/post-exposure-prophylaxis.html"
    ],
    [
      "WHO rabies exposure categories",
      "https://www.who.int/news-room/fact-sheets/detail/rabies"
    ]
  ]
};
