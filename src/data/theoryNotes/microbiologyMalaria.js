export default {
  "title": "Malaria",
  "widerTableLabels": true,
  "definition": [
    "Malaria is a mosquito-borne protozoal illness caused by Plasmodium species. Erythrocytic infection produces fever and anemia; falciparum sequestration contributes to severe organ disease."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Classification",
      "types": [
        [
          "P. falciparum",
          "Can infect red cells of all ages; severe disease and high parasite burden."
        ],
        [
          "P. vivax / P. ovale",
          "Hypnozoite relapse; preferential red cell tropism."
        ],
        [
          "P. malariae",
          "Quartian fever pattern; may persist at low density."
        ],
        [
          "P. knowlesi",
          "Zoonotic species with potentially rapid severe disease."
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Plasmodium",
    "sporozoites",
    "hypnozoites",
    "merozoites",
    "sequestration",
    "parasitemia",
    "HRP2",
    "artesunate"
  ],
  "sections": [
    {
      "id": "organism",
      "title": "Etiology and morphology",
      "blocks": [
        {
          "title": "Host and parasite stages",
          "points": [
            "Female Anopheles mosquito is the definitive host, where sexual reproduction occurs. Human is the intermediate host with liver and erythrocytic asexual stages.",
            "Infective human stage is sporozoite. Diagnostic blood forms include rings, trophozoites, schizonts and gametocytes, depending on species."
          ]
        },
        {
          "title": "Fever patterns",
          "points": [
            "Vivax and ovale classically show approximately 48-hour cycles, malariae 72 hours, falciparum often irregular or 48-hour cycles, and knowlesi 24 hours. Clinical fever may be irregular and cannot reliably identify the species."
          ]
        },
        {
          "headers": [
            "Feature",
            "P. falciparum",
            "P. vivax / ovale",
            "P. malariae"
          ],
          "rows": [
            [
              "Red cell preference",
              [
                "All ages; normal size often"
              ],
              [
                "Reticulocytes; enlarged or fimbriated"
              ],
              [
                "Older RBCs, often normal or smaller"
              ]
            ],
            [
              "Trophozoite",
              [
                "Delicate rings, multiple rings or appliqué forms"
              ],
              [
                "Vivax amoeboid; ovale more compact"
              ],
              [
                "Band form"
              ]
            ],
            [
              "Gametocyte",
              [
                "Crescent or banana shaped"
              ],
              [
                "Round or oval"
              ],
              [
                "Round"
              ]
            ],
            [
              "Relapse mechanism",
              [
                "No hepatic hypnozoites"
              ],
              [
                "Dormant hepatic hypnozoites"
              ],
              [
                "No hypnozoites; blood-stage persistence possible"
              ]
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/malaria-species-comparison.webp",
          "alt": "Four Giemsa-style morphology panels comparing falciparum crescent and rings, vivax trophozoite, malariae band and ovale irregular red cell.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              17,
              23
            ],
            [
              34,
              22
            ],
            [
              75,
              24
            ],
            [
              25,
              72
            ],
            [
              73,
              74
            ]
          ],
          "labels": [
            "1. P. falciparum crescent gametocyte.",
            "2. Multiple delicate falciparum rings in one red cell.",
            "3. P. vivax amoeboid trophozoite in enlarged stippled red cell.",
            "4. P. malariae band trophozoite.",
            "5. P. ovale ring in enlarged fimbriated oval red cell."
          ],
          "caption": "Illustrated species comparison for thin-film revision. Confirm uncertain or mixed morphology with reference testing."
        }
      ]
    },
    {
      "id": "pathogenesis",
      "title": "Pathogenesis and life cycle",
      "blocks": [
        {
          "label": "Mechanism step by step",
          "flow": [
            [
              "1. Liver phase",
              "Inoculated sporozoites enter hepatocytes and develop into hepatic schizonts. Rupture releases merozoites."
            ],
            [
              "2. Relapse",
              "Vivax and ovale can leave dormant hepatic hypnozoites that later reactivate. Recrudescence refers to persistence of blood-stage parasites."
            ],
            [
              "3. Erythrocytic phase",
              "Merozoites invade red cells and progress through rings, trophozoites and schizonts. Red cell rupture releases parasites and inflammatory material."
            ],
            [
              "4. Febrile illness and anemia",
              "Cytokine responses and repeated red-cell destruction produce fever, chills and anemia. Splenic clearance contributes to anemia and splenomegaly."
            ],
            [
              "5. Severe falciparum mechanism",
              "Infected red cells express adhesive proteins, including PfEMP1. Cytoadherence, sequestration and impaired microcirculation contribute to cerebral disease and organ damage."
            ],
            [
              "6. Sexual phase",
              "Some parasites differentiate into gametocytes taken up by mosquitoes. Sexual development in the vector completes the natural cycle."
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
          "title": "Typical malarial paroxysm",
          "points": [
            "Cold stage with chills and rigors, hot stage with fever and headache, sweating stage followed by relief. The stereotyped sequence may be absent early.",
            "Other findings include malaise, myalgia, nausea, anemia, splenomegaly and thrombocytopenia."
          ]
        },
        {
          "title": "Severe malaria",
          "points": [
            "Altered consciousness, seizures, respiratory distress, shock, severe anemia, acidosis, acute kidney injury or hypoglycemia. Jaundice with organ dysfunction can signal severe disease.",
            "Cerebral malaria involves impaired consciousness in compatible parasitemia after evaluation of other causes."
          ]
        },
        {
          "title": "Special populations",
          "points": [
            "Children, pregnant patients, nonimmune travelers and people with delayed diagnosis can deteriorate rapidly. Pregnancy may be complicated by maternal anemia and fetal growth restriction."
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
              "1. Thick film",
              [
                "Peripheral blood Giemsa-stained thick smear for parasite detection."
              ],
              [
                "More sensitive than thin film; test urgently and repeat if suspicion remains."
              ]
            ],
            [
              "2. Thin film",
              [
                "Giemsa smear identifies species and estimates parasitemia.",
                "Vivax amoeboid forms; falciparum multiple rings, appliqué and double chromatin dots, crescent gametocytes; malariae band forms; ovale enlarged fimbriated oval RBCs."
              ],
              [
                "Use species and density for treatment decisions."
              ]
            ],
            [
              "3. Fluorescence microscopy",
              [
                "Kawamoto technique and QBC; fluorescent parasite structures may appear as bright green dots."
              ],
              [
                "Adjunct for detection; thin film or molecular testing helps resolve species."
              ]
            ],
            [
              "4. Antigen tests",
              [
                "RDT or ICT detects pan-malaria pLDH or aldolase and falciparum HRP2 depending on kit."
              ],
              [
                "HRP2 persistence and deletions may affect results; use microscopy for species and burden."
              ]
            ],
            [
              "5. Molecular diagnosis",
              [
                "Reference PCR may target 18S rDNA."
              ],
              [
                "Useful for mixed or uncertain species."
              ]
            ],
            [
              "6. Culture role",
              [
                "Routine clinical diagnosis uses blood films, antigen or molecular tests; reference research culture is not required.",
                "RPMI 1640 is a classical named research culture medium, rather than a routine clinical test."
              ],
              [
                "Never delay treatment of severe malaria for culture."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Species",
            "High-yield thin film findings"
          ],
          "rows": [
            [
              "P. falciparum",
              [
                "Multiple delicate rings or edge forms in a red cell",
                "Crescent gametocytes"
              ]
            ],
            [
              "P. vivax",
              [
                "Enlarged red cells with Schüffner dots",
                "Amoeboid trophozoites"
              ]
            ],
            [
              "P. malariae",
              [
                "Often normal-sized or smaller red cells",
                "Band trophozoites and rosette schizonts"
              ]
            ],
            [
              "P. ovale",
              [
                "Enlarged oval cells with fimbriated edges and stippling"
              ]
            ],
            [
              "P. knowlesi",
              [
                "Early rings can resemble falciparum, later stages malariae",
                "Confirm doubtful species by reference testing"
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
          "title": "Programme-specific treatment",
          "points": [
            "Treat uncomplicated disease by species, resistance geography, pregnancy and severity. Falciparum generally requires an artemisinin-based combination in endemic programmes. Vivax or ovale needs an assessment for hypnozoite treatment with quantitative G6PD testing first.",
            "Severe malaria requires emergency IV artesunate, followed by a full oral regimen when eligible. CDC uses 2.4 mg/kg IV at 0, 12 and 24 hours initially. WHO uses a higher per-kg dose in children under 20 kg. Follow the applicable guideline and monitor parasitemia and delayed hemolysis."
          ]
        },
        {
          "title": "Uncomplicated infection",
          "points": [
            "Choose a full regimen by species, region and resistance. Falciparum or unidentified species requires effective falciparum treatment. Vivax/ovale radical cure requires appropriate G6PD testing and eligibility assessment."
          ]
        },
        {
          "title": "Severe infection",
          "points": [
            "Emergency parenteral artesunate followed by a complete oral regimen. Monitor parasitemia, glucose, fluid balance and organ complications; assess for delayed hemolysis after IV artesunate."
          ]
        },
        {
          "title": "Clinical details",
          "points": [
            "Assess G6PD activity quantitatively before radical cure of vivax or ovale infection, and check pregnancy, breastfeeding and age eligibility. Use the applicable national treatment schedule.",
            "Severe disease: monitor blood glucose, parasitemia, consciousness, renal function and respiration. Avoid fluid overload and reassess after the initial parenteral course."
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
              "Clinical clue",
              [
                "Fever with rigors, anemia or altered consciousness with exposure."
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Thick film for detection, thin film for species and density, RDT and reference PCR where indicated."
              ]
            ],
            [
              "Treatment and management",
              [
                "Treat urgently according to severity, species and resistance; prevent mosquito exposure."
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
      "https://www.cdc.gov/malaria/hcp/clinical-guidance/evaluation-and-diagnosis.html"
    ],
    [
      "CDC severe malaria treatment",
      "https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html"
    ]
  ]
};
