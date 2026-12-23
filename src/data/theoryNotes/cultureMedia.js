export default {
  "title": "Culture media",
  "definition": [
    "Culture media supply nutrients and a suitable environment for microorganisms. They can support recovery, separate organisms in a mixed specimen, display diagnostic reactions or allow standardized susceptibility testing.",
    "A result on one medium gives a presumptive clue. Species identification usually requires additional testing."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Physical state",
      "types": [
        [
          "Liquid",
          "Broth shows growth patterns such as turbidity"
        ],
        [
          "Semisolid",
          "Soft gel used for motility and transport"
        ],
        [
          "Solid",
          "Individual colonies can be examined"
        ]
      ]
    },
    {
      "group": "Chemical composition",
      "types": [
        [
          "Defined",
          "All constituents are chemically specified"
        ],
        [
          "Complex",
          "Contains digests or extracts of variable composition"
        ]
      ]
    },
    {
      "group": "Function",
      "types": [
        [
          "Basal",
          "Supports nonfastidious organisms"
        ],
        [
          "Enriched",
          "Added nutrients support fastidious organisms"
        ],
        [
          "Enrichment",
          "Favors recovery from mixed material"
        ],
        [
          "Selective",
          "Suppresses unwanted groups"
        ],
        [
          "Differential",
          "Displays visible metabolic traits"
        ],
        [
          "Reduced",
          "Limits oxygen exposure"
        ],
        [
          "Transport",
          "Preserves viability during transit"
        ],
        [
          "Susceptibility",
          "Provides a standardized test medium"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Basal",
    "Enriched",
    "Enrichment",
    "Selective",
    "Differential",
    "Transport",
    "Hemolysis",
    "Lactose fermentation",
    "Chromogenic",
    "Presumptive",
    "Reduced"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Basal, semisolid and susceptibility media",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/culture-media-basal.webp",
          "alt": "A nutrient agar plate, nutrient broth tube, semisolid motility medium and a Mueller–Hinton disk-diffusion plate.",
          "width": 1536,
          "height": 1024,
          "markers": [[17, 12], [75, 16], [25, 65], [66, 65]],
          "labels": [
            "1. Nutrient agar",
            "2. Nutrient broth",
            "3. Semisolid motility medium",
            "4. Mueller–Hinton agar"
          ],
          "caption": "Teaching illustration. On Mueller–Hinton agar, each disk is surrounded by a zone of inhibited growth."
        },
        {
          "title": "Reading growth by physical state",
          "points": [
            "Broth may show turbidity, sediment or a surface film.",
            "Solid agar reveals discrete colonies. Describe size, margin, elevation, color and any reaction around a colony.",
            "Soft gel helps show whether growth spreads away from the original line in motility testing."
          ]
        },
        {
          "headers": [
            "Medium",
            "Principle and reading",
            "Typical organisms or use"
          ],
          "rows": [
            [
              "Nutrient agar",
              "Basal solid medium separates individual colonies.",
              "Nonfastidious teaching strains such as Escherichia coli and Bacillus subtilis. Colony appearance alone cannot identify species."
            ],
            [
              "Nutrient broth",
              "Basal liquid medium. Visible turbidity or sediment indicates growth.",
              "Nonfastidious bacteria including E. coli. Cloudiness cannot establish identity or purity."
            ],
            [
              "Semisolid motility medium",
              "Motile cells produce more diffuse growth. Nonmotile cells remain along the original line.",
              "Typically motile E. coli versus typically nonmotile Klebsiella pneumoniae. Confirm with other identification tests."
            ],
            [
              "Mueller–Hinton agar",
              "Disk diffusion shows clear inhibition zones. Compare zone diameters with organism- and drug-specific breakpoints.",
              "Tests susceptibility of suitable already identified isolates, including staphylococci and enteric Gram-negative rods."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Enriched and reduced media",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/culture-media-enriched.webp",
          "alt": "Red blood agar with representative halos, brown chocolate agar, a thioglycollate tube and a cooked meat tube.",
          "width": 1536,
          "height": 1024,
          "markers": [[15, 12], [66, 13], [25, 64], [75, 65]],
          "labels": [
            "1. Blood agar",
            "2. Chocolate agar",
            "3. Fluid thioglycollate medium",
            "4. Robertson’s cooked meat medium"
          ],
          "caption": "Teaching illustration. On the blood agar plate, the top example has a green halo, the lower right has a clear halo, and the lower left has no visible halo."
        },
        {
          "headers": [
            "Medium",
            "Principle and reading",
            "Typical organisms or use"
          ],
          "rows": [
            [
              "Blood agar",
              "Enriched and differential. Intact red cells make hemolysis visible.",
              "Streptococcus pneumoniae and many viridans streptococci often show α hemolysis. S. pyogenes typically shows β hemolysis. Some enterococci show no hemolysis."
            ],
            [
              "Chocolate agar",
              "Lysed red cells release hemin (X factor) and NAD (V factor), giving a brown medium.",
              "Fastidious bacteria such as Haemophilus influenzae and Neisseria species. Conventional hemolysis is assessed on blood agar."
            ],
            [
              "Fluid thioglycollate medium",
              "A reducing formulation produces an oxygen gradient. A pink surface layer can indicate oxidation when an indicator is present.",
              "Supports bacteria with different oxygen requirements. E. coli illustrates facultative growth throughout, usually heavier near the top."
            ],
            [
              "Robertson’s cooked meat medium",
              "Meat particles help maintain a reduced environment.",
              "Classical medium for recovering anaerobic bacteria as a group. The appearance of the tube cannot establish identity."
            ]
          ]
        },
        {
          "label": "Blood agar hemolysis",
          "flow": [
            [
              "α hemolysis",
              "Green discoloration from partial red-cell changes and hemoglobin oxidation."
            ],
            [
              "β hemolysis",
              "Clear zone from complete hemolysis."
            ],
            [
              "γ reaction",
              "No visible hemolysis around colonies."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Enteric and urinary screening plates",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/culture-media-enteric.webp",
          "alt": "MacConkey, EMB, CLED and XLD plates with representative colony color reactions.",
          "width": 1536,
          "height": 1024,
          "markers": [[17, 12], [66, 13], [17, 63], [66, 63]],
          "labels": [
            "1. MacConkey agar",
            "2. Eosin methylene blue (EMB) agar",
            "3. Cystine lactose electrolyte-deficient (CLED) agar",
            "4. Xylose lysine deoxycholate (XLD) agar"
          ],
          "caption": "Teaching illustration. Compare pink and pale MacConkey colonies, metallic sheen on EMB, yellowing on CLED and black centers on XLD."
        },
        {
          "headers": [
            "Medium",
            "Principle and reading",
            "Typical organisms or use"
          ],
          "rows": [
            [
              "MacConkey agar",
              "Bile salts and crystal violet suppress many Gram-positive bacteria. Lactose fermentation acidifies neutral red, producing pink colonies.",
              "E. coli and Klebsiella commonly appear pink. Proteus commonly appears pale. Many species share these reactions."
            ],
            [
              "EMB agar",
              "Dyes suppress many Gram-positive bacteria. Acid from lactose fermentation produces dark colonies and sometimes a metallic sheen.",
              "E. coli often has a green sheen. Weak fermenters may be pink-purple and nonfermenters paler."
            ],
            [
              "CLED agar",
              "Lactose fermentation turns the indicator yellow. Low electrolyte content limits Proteus swarming.",
              "E. coli commonly forms yellow colonies. Proteus tends to appear blue-green. Interpret urine counts with specimen quality and clinical context."
            ],
            [
              "XLD agar",
              "Carbohydrate and lysine reactions affect color. Hydrogen sulfide reacts with iron to produce black centers.",
              "Some Salmonella isolates produce red colonies with black centers. Shigella commonly appears red without black centers. Confirm isolates by validated tests."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Other selective and differential plates",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/culture-media-selective.webp",
          "alt": "Mannitol salt agar with yellowing, green TCBS with yellow and green colonies, darkened bile esculin and Sabouraud agar with fungal growth.",
          "width": 1536,
          "height": 1024,
          "markers": [[17, 12], [66, 12], [17, 63], [66, 64]],
          "labels": [
            "1. Mannitol salt agar",
            "2. Thiosulfate citrate bile salts sucrose (TCBS) agar",
            "3. Bile esculin agar",
            "4. Sabouraud dextrose agar"
          ],
          "caption": "Teaching illustration. Compare yellowing in mannitol salt agar, both TCBS reactions, darkening on bile esculin and the different fungal colony textures on Sabouraud agar."
        },
        {
          "headers": [
            "Medium",
            "Principle and reading",
            "Typical organisms or use"
          ],
          "rows": [
            [
              "Mannitol salt agar",
              "Salt selects for salt-tolerant organisms. Mannitol fermentation turns phenol red yellow.",
              "Staphylococcus aureus often produces yellowing. S. epidermidis usually grows without yellowing. Other staphylococci can ferment mannitol."
            ],
            [
              "TCBS agar",
              "Selective for vibrios. Sucrose fermentation produces yellow colonies. Sucrose-negative colonies tend to appear green or blue-green.",
              "Vibrio alginolyticus typically appears yellow and V. parahaemolyticus typically appears green. Confirm because reactions can overlap."
            ],
            [
              "Bile esculin agar",
              "Esculin hydrolysis produces esculetin, which reacts with iron to darken the medium.",
              "A clue for Enterococcus species and the Streptococcus gallolyticus group. Additional tests distinguish them."
            ],
            [
              "Sabouraud dextrose agar",
              "Acidic, carbohydrate-rich medium supports fungi. Inspect colony texture and appearance.",
              "Candida yeasts and dermatophytes such as Trichophyton can be recovered. Confirm with microscopy or validated identification."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Chromogenic, enrichment and transport media",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/culture-media-special.webp",
          "alt": "A chromogenic plate, selenite enrichment broth, a swab in Amies medium and a Cary–Blair tube.",
          "width": 1536,
          "height": 1024,
          "markers": [[17, 12], [75, 15], [25, 68], [75, 68]],
          "labels": [
            "1. Chromogenic orientation agar",
            "2. Selenite enrichment broth",
            "3. Amies transport medium",
            "4. Cary–Blair transport medium"
          ],
          "caption": "Teaching illustration. Colony color is read on the chromogenic plate. The broth and the transport tubes serve other purposes."
        },
        {
          "headers": [
            "Medium",
            "Principle and reading",
            "Typical organisms or use"
          ],
          "rows": [
            [
              "Chromogenic orientation agar",
              "Specific microbial enzymes release colored products from indicator substrates.",
              "Presumptive screening of urinary isolates such as E. coli and enterococci. Colors depend on the product."
            ],
            [
              "Selenite enrichment broth",
              "Liquid enrichment favors selected enteric organisms in a mixed specimen. Broth appearance does not identify an isolate.",
              "Classical adjunct in selected stool workflows for Salmonella recovery. Identification comes from subsequent testing."
            ],
            [
              "Amies transport medium",
              "Preserves organisms on suitable swabs and limits multiplication during transit.",
              "Used for a variety of bacterial swabs when locally validated. No direct identification."
            ],
            [
              "Cary–Blair transport medium",
              "Semisolid enteric transport medium preserves viability during transit.",
              "Used for stool in bacterial enteric workups. Testing follows receipt in the laboratory."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-6",
      "title": "How a culture result is interpreted",
      "blocks": [
        {
          "label": "Specimen to report",
          "flow": [
            [
              "Choose the specimen",
              "The suspected site and syndrome guide collection and transport."
            ],
            [
              "Select according to purpose",
              "Use basal, enriched or selective media as appropriate to the specimen. Some diagnoses use direct antigen or molecular tests instead."
            ],
            [
              "Read the growth",
              "Record colony morphology and reactions such as hemolysis, fermentation, darkening or motility."
            ],
            [
              "Confirm and report",
              "Use validated identification and susceptibility methods as indicated. Interpret mixed growth and possible colonization in context."
            ]
          ]
        },
        {
          "title": "Common distinctions",
          "points": [
            "Enriched media add nutrients, as in chocolate agar. Enrichment media favor recovery from a mixture, as in selenite broth.",
            "A selective medium influences which organisms grow. A differential medium reveals a property of the organisms that grow. MacConkey performs both roles.",
            "No growth can reflect specimen quality, prior antimicrobials or an unsuitable test. A positive reaction is a clue to investigate."
          ]
        }
      ]
    },
    {
      "id": "section-7",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Exam clue",
            "Recall"
          ],
          "rows": [
            [
              "Pink enteric colonies / green metallic sheen",
              "Lactose fermentation on MacConkey / strong fermentation on EMB."
            ],
            [
              "Urine medium that limits Proteus swarming",
              "CLED."
            ],
            [
              "Green halo / clear halo / no halo",
              "α / β / γ reaction on blood agar."
            ],
            [
              "High salt and yellowing / blackening around growth",
              "Mannitol fermentation on mannitol salt agar / esculin hydrolysis on bile esculin agar."
            ],
            [
              "Enzyme-based colony colors",
              "Chromogenic agar. Use the product’s interpretation key."
            ],
            [
              "Preserving a specimen during transit",
              "Amies for suitable swabs. Cary–Blair for enteric specimens."
            ],
            [
              "Standardized disk diffusion",
              "Mueller–Hinton agar and validated breakpoints."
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
      "OpenStax Microbiology, Media Used for Bacterial Growth",
      "https://openstax.org/books/microbiology/pages/9-6-media-used-for-bacterial-growth"
    ],
    [
      "CDC, Basic Culture Media and Isolation Techniques Table",
      "https://reach.cdc.gov/sites/default/files/job-aids-resources/culture-media-table-508.pdf"
    ],
    [
      "IDSA/ASM, Microbiology Laboratory Guide",
      "https://www.idsociety.org/practice-guideline/laboratory-diagnosis-of-infectious-diseases"
    ],
    [
      "ASCP, Media Application and Use",
      "https://microbiology.mlsascp.com/application-use.html"
    ]
  ]
};
