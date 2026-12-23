export default {
  "title": "Laboratory diagnosis of infections",
  "definition": [
    "Laboratory diagnosis detects organisms, their products or the host response. Interpret results with the syndrome, specimen quality and stage of illness."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Diagnostic approach",
      "types": [
        [
          "Direct detection",
          "Microscopy, antigen or nucleic acid"
        ],
        [
          "Recovery and identification",
          "Culture and isolate characterization"
        ],
        [
          "Indirect detection",
          "Specific host antibody response"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Gram stain",
    "KOH mount",
    "NAAT",
    "RT-PCR",
    "Paired sera",
    "Antigen detection",
    "Susceptibility",
    "Concentration",
    "Colonization",
    "MALDI-TOF"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Common workflow",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/diagnostic-microscopy-comparison.webp",
          "alt": "Four microscopy-style teaching panels show purple round cocci in clusters, pink short rods, a branching hypha with cross-walls, and a fertilized Ascaris egg with a bumpy outer coat.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              23,
              23
            ],
            [
              68,
              21
            ],
            [
              25,
              75
            ],
            [
              82,
              58
            ]
          ],
          "labels": [
            "1. Gram-positive cocci in clusters",
            "2. Gram-negative bacilli",
            "3. Septum (cross-wall) in a branching fungal hypha",
            "4. Mammillated outer coat of a fertilized Ascaris egg"
          ],
          "caption": "Microscopy-style illustrations of bacterial, fungal and helminth morphology. Panels use different magnifications and are schematic."
        },
        {
          "label": "Specimen-to-report sequence",
          "flow": [
            [
              "Choose the specimen",
              "Match the site, stage and likely agent. Collect before antimicrobials when feasible."
            ],
            [
              "Preserve specimen quality",
              "Use the laboratory's recommended container and transport. Record site, syndrome, relevant travel and prior therapy."
            ],
            [
              "Choose direct tests",
              "Select microscopy, antigen tests or NAAT for the suspected agent."
            ],
            [
              "Recover or confirm",
              "Request culture, identification, susceptibility or confirmatory testing where indicated."
            ],
            [
              "Interpret and report",
              "Relate the result to disease and assess timing, colonization and contamination."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Bacterial laboratory diagnosis",
      "blocks": [
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Specimen and transport",
              [
                "Blood for bacteremia; urine for urinary infection; CSF for meningitis; deep tissue or aspirate for deep infection. Cary–Blair for selected enteric stool specimens; approved anaerobic transport for deep anaerobic specimens."
              ],
              [
                "Sample the affected site and interpret by collection method."
              ]
            ],
            [
              "2. Direct smear",
              [
                "Gram stain shows staining reaction, shape and pus cells. Ziehl–Neelsen or auramine identifies acid-fast morphology where indicated."
              ],
              [
                "Rapid presumptive result; cannot identify every species."
              ]
            ],
            [
              "3. Culture media",
              [
                "Blood agar differentiates hemolysis; chocolate agar supports fastidious organisms; MacConkey differentiates lactose fermentation; CLED is a urine medium. Automated blood culture bottles detect bacteremia."
              ],
              [
                "Media are chosen by specimen and suspected organism; growth is interpreted with morphology and clinical context."
              ]
            ],
            [
              "4. Identification",
              [
                "Catalase and coagulase where indicated; oxidase, biochemical panels, MALDI-TOF, VITEK or targeted NAAT."
              ],
              [
                "Confirm organism and distinguish lookalikes."
              ]
            ],
            [
              "5. Antigen or antibody testing",
              [
                "Selected pathogen-specific immunoassays or paired sera for appropriate syndromes."
              ],
              [
                "Interpret timing and specificity; some older tests have limited clinical utility."
              ]
            ],
            [
              "6. Antimicrobial susceptibility",
              [
                "Standardized disk diffusion (often Mueller–Hinton), MIC methods or validated molecular resistance assays."
              ],
              [
                "Use current organism-specific interpretive criteria."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Viral laboratory diagnosis",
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
                "Respiratory swab, vesicle-base material, CSF or serum according to syndrome."
              ],
              [
                "Match sample and timing to illness."
              ]
            ],
            [
              "2. Direct molecular detection",
              [
                "DNA NAAT or RNA RT-PCR; examples include VZV lesion PCR and influenza or SARS-CoV-2 RNA tests."
              ],
              [
                "Often early preferred detection; persistent nucleic acid may not imply infectivity."
              ]
            ],
            [
              "3. Antigen detection",
              [
                "Rapid immunoassay, ELISA or direct immunofluorescence; e.g. viral nucleocapsid or p24 in relevant assays."
              ],
              [
                "Rapid detection varies with illness timing."
              ]
            ],
            [
              "4. Antibody detection",
              [
                "Specific IgM, seroconversion or paired IgG; ELISA, IFA or neutralization assays according to syndrome."
              ],
              [
                "Prior infection or vaccine affects interpretation."
              ]
            ],
            [
              "5. Isolation and culture role",
              [
                "Viruses do not grow on routine bacterial media. Specialized isolation can demonstrate viral cytopathic changes in reference settings."
              ],
              [
                "Modern patient testing generally relies on molecular and antigen/antibody tests."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Fungal laboratory diagnosis",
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
                "Scales, hairs or nail clippings for superficial disease; blood, sterile fluid or tissue for invasive disease."
              ],
              [
                "Sample the involved site."
              ]
            ],
            [
              "2. Direct microscopy",
              [
                "KOH for fungal elements, Gram stain for budding yeasts, Calcofluor where validated, India ink for capsulated yeast in selected CSF."
              ],
              [
                "Morphology guides initial suspicion."
              ]
            ],
            [
              "3. Histology",
              [
                "PAS or GMS shows fungi and surrounding tissue; mucicarmine can highlight cryptococcal capsule."
              ],
              [
                "Tissue invasion supports invasive infection."
              ]
            ],
            [
              "4. Culture media",
              [
                "Sabouraud dextrose agar for fungi; Candida chromogenic agar yields presumptive species colors; Niger seed agar yields brown-black Cryptococcus colonies; blood culture bottles for candidemia."
              ],
              [
                "Confirm species and distinguish colonization from infection."
              ]
            ],
            [
              "5. Identification",
              [
                "Germ tube, Dalmau morphology, biochemical tests, MALDI-TOF or reference molecular identification as appropriate."
              ],
              [
                "Classical tests are presumptive; confirm clinically relevant isolates."
              ]
            ],
            [
              "6. Adjunct and susceptibility",
              [
                "CrAg, galactomannan, β-D-glucan, validated NAAT or antifungal susceptibility depending on syndrome."
              ],
              [
                "Tests complement culture and tissue findings."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Parasitic laboratory diagnosis including helminths",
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
                "Stool, timed blood, urine or tissue according to parasite life cycle and syndrome."
              ],
              [
                "Collect appropriate specimens and repeat when intermittent shedding is likely."
              ]
            ],
            [
              "2. Stool microscopy",
              [
                "Wet mount or permanent stain detects trophozoites, cysts, larvae and ova. Concentration can improve recovery."
              ],
              [
                "Characteristic morphology supports diagnosis; lookalikes may require confirmation."
              ]
            ],
            [
              "3. Special samples and stains",
              [
                "Thick and thin Giemsa blood films for malaria; timed blood for microfilariae; modified acid-fast stain for selected coccidian oocysts; perianal tape for Enterobius."
              ],
              [
                "Identify stage and species where morphology permits."
              ]
            ],
            [
              "4. Antigen and antibody",
              [
                "Malaria RDT, Giardia antigen, filarial antigen, rK39 or other parasite-specific serology as indicated."
              ],
              [
                "Use disease-specific interpretation; prior infection can influence antibody results."
              ]
            ],
            [
              "5. Molecular or culture role",
              [
                "Reference NAAT can resolve uncertain species. Routine culture is unnecessary for most clinical parasitology diagnoses; specialized methods have selected reference roles."
              ],
              [
                "Combine with microscopy, clinical syndrome and imaging."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-6",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Group",
            "Typical exam sequence"
          ],
          "rows": [
            [
              "Bacteria",
              "Site-specific specimen → Gram stain → culture and identification → susceptibility."
            ],
            [
              "Viruses",
              "Syndrome-specific specimen → NAAT or antigen → selective serology or isolation."
            ],
            [
              "Fungi",
              "Site-specific specimen → KOH or histology → culture and identification → selected additional tests."
            ],
            [
              "Parasites and helminths",
              "Life-cycle-specific specimen → microscopy and special preparation → targeted antigen, molecular or antibody test as indicated."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Apurba Sankar Sastry and Sandhya Bhat, Essentials of Medical Microbiology",
      "https://www.jaypeedigital.com/book/9789366169446"
    ],
    [
      "IDSA/ASM, Microbiology Laboratory Guide",
      "https://www.idsociety.org/practice-guideline/laboratory-diagnosis-of-infectious-diseases"
    ],
    [
      "CDC DPDx, Laboratory Identification of Parasites",
      "https://www.cdc.gov/dpdx/"
    ],
    [
      "CDC, Parasitic Diseases Diagnosis",
      "https://www.cdc.gov/parasites/testing-diagnosis/index.html"
    ]
  ]
};
