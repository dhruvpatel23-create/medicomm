export default {
  "title": "Tetanus",
  "widerTableLabels": true,
  "definition": [
    "Tetanus is a toxin-mediated neurologic disease due to Clostridium tetani. Persistent rigidity and stimulus-triggered spasms result from loss of inhibitory signaling in the CNS."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Forms",
      "types": [
        [
          "Generalized",
          "Most common, with trismus and widespread rigidity and spasms"
        ],
        [
          "Localized",
          "Rigidity near the wound"
        ],
        [
          "Cephalic",
          "Cranial nerve involvement after head injury or infection"
        ],
        [
          "Neonatal",
          "Poor feeding, rigidity and spasms in the newborn"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "tetanospasmin",
    "trismus",
    "opisthotonus",
    "GABA",
    "glycine",
    "TIG"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Mechanism and clinical features",
      "blocks": [
        {
          "label": "From wound to spasticity",
          "flow": [
            [
              "1. Wound entry",
              "Environmental spores contaminate a break in the skin, sometimes a small or unrecognized wound."
            ],
            [
              "2. Local toxin production",
              "Devitalized tissue favors infection. The main neurologic toxin is tetanospasmin."
            ],
            [
              "3. Nerve transport",
              "Toxin reaches peripheral nerve endings and travels retrogradely toward the spinal cord or brainstem."
            ],
            [
              "4. Loss of inhibition",
              "In inhibitory neurons it disrupts regulated transmitter release by cleaving synaptobrevin. Reduced GABA and glycine release disinhibits motor and autonomic circuits."
            ],
            [
              "5. Clinical effects",
              "Trismus, risus sardonicus and stimulus-induced spasms reflect motor disinhibition. Respiratory compromise and autonomic instability can be fatal."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-mycoses-tb.webp",
          "alt": "Teaching atlas including a Gram-positive rod with a round terminal spore",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              74,
              22
            ]
          ],
          "labels": [
            "1. Terminal round spore at the end of a rod."
          ],
          "caption": "Inspect the upper-right panel for the classical drumstick silhouette."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Generalized tetanus",
          "points": [
            "Trismus often appears first, with neck stiffness, dysphagia, risus sardonicus or abdominal rigidity. Painful spasms may be triggered by touch, sound or light.",
            "Severe arching of the back is opisthotonus. Awareness may remain clear during spasms. Laryngospasm, aspiration and respiratory failure are emergencies.",
            "Autonomic dysfunction can cause sweating, labile blood pressure, tachycardia or arrhythmias."
          ]
        },
        {
          "title": "Localized, cephalic and neonatal disease",
          "points": [
            "Localized rigidity starts near a wound. Cephalic disease can follow head injury or otitis and involve cranial nerves.",
            "In neonatal disease, an infant who initially feeds normally develops difficulty sucking, stiffness and spasms."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Diagnosis",
      "blocks": [
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Clinical diagnosis",
              [
                "Trismus, rigidity, painful stimulus-induced spasms and autonomic findings; wound history may be absent."
              ],
              [
                "Treat immediately based on syndrome."
              ]
            ],
            [
              "2. Specimen",
              [
                "Deep wound material if a concurrent wound infection needs evaluation."
              ],
              [
                "Culture recovery does not prove tetanus; negative culture cannot exclude it."
              ]
            ],
            [
              "3. Microscopy",
              [
                "Classical slender Gram-positive bacillus with round terminal spore (drumstick)."
              ],
              [
                "Presumptive organism morphology."
              ]
            ],
            [
              "4. Culture role",
              [
                "Anaerobic clinical bacteriology may be used for separate wound investigation. Culture is not required to diagnose tetanus."
              ],
              [
                "Clinical diagnosis determines urgent management."
              ]
            ],
            [
              "5. Severity tests",
              [
                "Assess ventilation, swallowing, oxygenation, autonomic status, CK and renal function when indicated."
              ],
              [
                "Identify complications and need for ICU support."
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
          "title": "Manage toxin, wound and spasms",
          "points": [
            "Provide ICU and airway support when indicated. Human tetanus immune globulin neutralizes unbound toxin. CDC recommends 500 IU IM for treatment in eligible patients under its guidance.",
            "Clean and debride the wound, remove devitalized tissue or foreign material, and give indicated antimicrobial treatment. Control spasms and autonomic instability.",
            "Vaccinate during recovery as appropriate because tetanus disease does not reliably confer immunity. For wound prophylaxis, vaccine and TIG decisions depend on wound type and immunization history."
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
                "Retrograde toxin transport → impaired GABA and glycine release → spasticity"
              ]
            ],
            [
              "Diagnosis",
              [
                "Clinical pattern and wound review",
                "A negative culture cannot rule it out"
              ]
            ],
            [
              "Treatment and surgery",
              [
                "Protect airway and control spasms → neutralize unbound toxin → clean or debride the wound and immunize"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC clinical care of tetanus",
      "https://www.cdc.gov/tetanus/hcp/clinical-care/index.html"
    ],
    [
      "CDC wound management for tetanus prevention",
      "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html"
    ]
  ]
};
