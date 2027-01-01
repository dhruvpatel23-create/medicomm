export default {
  "title": "Neurocysticercosis",
  "widerTableLabels": true,
  "definition": [
    "Neurocysticercosis is infection of the CNS by larval Taenia solium after ingestion of eggs. Presentation depends on the number, site and developmental stage of cysticerci."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "By site",
      "types": [
        [
          "Parenchymal",
          "Seizures and focal inflammation"
        ],
        [
          "Ventricular or subarachnoid",
          "Hydrocephalus, pressure effects or meningitis"
        ],
        [
          "Spinal or ocular",
          "Site-specific compression or visual disease"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Taenia solium",
    "cysticercus",
    "scolex",
    "EITB",
    "hydrocephalus"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Life cycle and lesion stages",
      "blocks": [
        {
          "label": "How eggs produce a CNS cyst",
          "flow": [
            [
              "1. Fecal–oral acquisition",
              "A person ingests eggs passed by a human tapeworm carrier. Eating pork containing larvae produces intestinal taeniasis, a distinct route and manifestation."
            ],
            [
              "2. Tissue invasion",
              "Oncospheres hatch, cross the intestine and disseminate through blood. In the CNS they develop into cysticerci."
            ],
            [
              "3. Degeneration and inflammation",
              "A viable vesicular cyst may cause little inflammation. Degenerating colloidal and granular lesions cause edema and enhancement, often provoking seizures."
            ],
            [
              "4. Residual disease",
              "A calcified nodule may remain epileptogenic. Ventricular or subarachnoid cysts can obstruct CSF circulation or produce arachnoiditis."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/atlas-neurologic.webp",
          "alt": "Teaching atlas including a cysticercus with an eccentric scolex",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              34,
              74
            ]
          ],
          "labels": [
            "1. Eccentric scolex within a larval cyst."
          ],
          "caption": "Inspect the lower-left panel for the cyst and scolex."
        }
      ]
    },
    {
      "id": "clinical-features",
      "title": "Clinical features",
      "blocks": [
        {
          "title": "Parenchymal features",
          "points": [
            "Seizures are the commonest presentation. Focal seizures, focal deficits and headache may reflect the location and the edema around a degenerating cyst.",
            "Calcified lesions can still cause recurrent seizures, sometimes with transient perilesional edema."
          ]
        },
        {
          "title": "Ventricular and subarachnoid features",
          "points": [
            "Obstructive hydrocephalus can cause progressive headache, vomiting, papilledema and reduced consciousness. Symptoms can fluctuate if a mobile ventricular cyst intermittently blocks CSF flow.",
            "Subarachnoid disease can cause chronic meningitis or strokes from vascular inflammation. Spinal disease may cause radicular pain or weakness. Ocular involvement can impair vision."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Diagnostic work-up",
      "blocks": [
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Imaging",
              [
                "CT and MRI detect cyst number, site, size and stage; scolex within a cyst is highly characteristic."
              ],
              [
                "CT shows calcifications well; MRI is better for ventricular and subarachnoid disease."
              ]
            ],
            [
              "2. Antibody detection",
              [
                "Serum EITB/Western blot using purified lentil lectin glycoproteins (LLGP); ELISA has variable performance."
              ],
              [
                "Supports diagnosis; sensitivity reduced with single or calcified lesions."
              ]
            ],
            [
              "3. Antigen detection",
              [
                "Selected serum or CSF antigen ELISA may support viable infection."
              ],
              [
                "Availability and interpretation vary; combine with imaging."
              ]
            ],
            [
              "4. Histology or cytology",
              [
                "Selected surgically sampled cyst or tissue can show larval structure and scolex; Giemsa cytology may demonstrate parasitic fragments."
              ],
              [
                "Reserve for unresolved cases or clinically indicated sampling."
              ]
            ],
            [
              "5. Fundoscopy",
              [
                "Examine for ocular cysts before antiparasitic therapy."
              ],
              [
                "Ocular involvement changes management."
              ]
            ],
            [
              "6. Diagnostic criteria and culture",
              [
                "Modified Del Brutto criteria integrate imaging, clinical and epidemiologic evidence; culture has no routine role."
              ],
              [
                "Exclude mimics and evaluate raised intracranial pressure before treatment."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Treatment and surgery",
      "blocks": [
        {
          "title": "Treatment by stage and site",
          "points": [
            "Control seizures and manage raised pressure first. Viable parenchymal disease may receive albendazole with or without praziquantel depending on burden, usually with corticosteroid cover. Calcified lesions generally receive symptom-directed care.",
            "Selected ventricular cysts may require endoscopic removal or CSF diversion. Map the cyst, ventricular anatomy and obstruction, protect adjacent structures during removal, and reassess CSF flow afterward.",
            "Subarachnoid and ocular disease need specialist-directed plans. Prevent transmission through hand hygiene, sanitation and identifying intestinal tapeworm carriers."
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
                "Ingest eggs → larvae disseminate → viable cyst → inflammation as it degenerates"
              ]
            ],
            [
              "Diagnosis",
              [
                "CT for calcium, MRI for location and scolex, EITB as support"
              ]
            ],
            [
              "Treatment and surgery",
              [
                "Control seizures and pressure → assess cyst stage and site → use indicated therapy or surgery"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "IDSA/ASTMH neurocysticercosis guideline",
      "https://www.idsociety.org/practice-guideline/neurocysticercosis/"
    ]
  ]
};
