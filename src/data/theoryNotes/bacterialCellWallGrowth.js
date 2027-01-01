export default {
  "title": "Bacterial cell wall and growth",
  "definition": [
    "The bacterial cell wall is a rigid envelope outside the cytoplasmic membrane. In most bacteria, peptidoglycan maintains shape and resists osmotic lysis.",
    "Bacterial growth is an increase in cell number, usually by binary fission. Nutrition supplies the materials and energy for this process."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Envelope types",
      "types": [
        [
          "Gram-positive",
          "Thick peptidoglycan with teichoic acids"
        ],
        [
          "Gram-negative",
          "Thin peptidoglycan with an outer membrane"
        ],
        [
          "Acid-fast",
          "Lipid-rich mycolic acid layer"
        ],
        [
          "Wall-less",
          "Mycoplasma"
        ]
      ]
    },
    {
      "group": "Oxygen use",
      "types": [
        [
          "Obligate aerobes",
          "Require oxygen"
        ],
        [
          "Facultative anaerobes",
          "Grow with or without oxygen"
        ],
        [
          "Obligate anaerobes",
          "Growth inhibited by oxygen"
        ],
        [
          "Aerotolerant anaerobes",
          "Tolerate oxygen without using it"
        ],
        [
          "Microaerophiles",
          "Require oxygen below atmospheric levels"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Peptidoglycan",
    "Gram-positive",
    "Gram-negative",
    "Lipid A",
    "Teichoic acid",
    "Binary fission",
    "Log phase",
    "Stationary phase",
    "Mycolic acid"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Cell-wall structure and staining",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/bacterial-envelope-comparison.webp",
          "alt": "Gram-positive envelope at left with thick peptidoglycan and wall teichoic acids. Gram-negative envelope at right with surface LPS, an outer membrane and thin periplasmic peptidoglycan.",
          "width": 1536,
          "height": 1024,
          "markers": [[24, 25], [24, 54], [24, 83], [80, 33], [80, 51], [80, 66], [80, 83]],
          "labels": [
            "1. Wall teichoic acid (Gram-positive)",
            "2. Thick peptidoglycan (Gram-positive)",
            "3. Cytoplasmic membrane (Gram-positive)",
            "4. Surface LPS chain (Gram-negative)",
            "5. Outer membrane (Gram-negative)",
            "6. Thin peptidoglycan in the periplasm (Gram-negative)",
            "7. Cytoplasmic membrane (Gram-negative)"
          ],
          "caption": "Gram-positive envelope on the left and Gram-negative envelope on the right. The layers are schematic."
        },
        {
          "title": "Peptidoglycan",
          "points": [
            "Alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) form glycan chains with β-1,4 bonds.",
            "Short peptides attached to NAM cross-link adjacent chains and give the wall tensile strength.",
            "Lysozyme cleaves the NAG–NAM linkage. β-lactams inhibit the transpeptidase activity of penicillin-binding proteins and weaken newly formed wall."
          ]
        },
        {
          "headers": [
            "Feature",
            "Gram-positive",
            "Gram-negative"
          ],
          "rows": [
            [
              "Peptidoglycan",
              "Thick and multilayered",
              "Thin and located in the periplasm"
            ],
            [
              "Teichoic acids",
              "Wall teichoic acid is linked to peptidoglycan. Lipoteichoic acid is anchored in the cytoplasmic membrane.",
              "Absent"
            ],
            [
              "Outer membrane",
              "Absent",
              "Contains porins and lipopolysaccharide (LPS)"
            ],
            [
              "LPS",
              "Absent",
              "Lipid A anchors LPS and drives endotoxin activity. The core connects it to the variable O antigen."
            ],
            [
              "Gram stain",
              "Retains crystal violet–iodine and appears purple",
              "Decolorizes and takes up the counterstain, appearing pink"
            ]
          ]
        },
        {
          "label": "Basis of Gram differentiation",
          "flow": [
            [
              "Primary stain",
              "Crystal violet enters both envelope types."
            ],
            [
              "Mordant",
              "Iodine forms the crystal violet–iodine complex."
            ],
            [
              "Decolorization",
              "Alcohol disrupts the Gram-negative outer membrane while thick Gram-positive peptidoglycan retains the dye complex."
            ],
            [
              "Counterstain",
              "Safranin colors the decolorized Gram-negative cells pink."
            ]
          ]
        },
        {
          "title": "Envelope variants",
          "points": [
            "Acid-fast bacteria have peptidoglycan linked to arabinogalactan and an outer mycolic acid-rich layer. They retain carbol fuchsin after acid-alcohol treatment.",
            "Mycoplasma lacks peptidoglycan, has a sterol-containing membrane and is intrinsically resistant to β-lactams."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Growth, nutrition and environmental factors",
      "blocks": [
        {
          "label": "Binary fission",
          "flow": [
            [
              "Cell enlargement and DNA replication",
              "The chromosome is copied while the cell elongates."
            ],
            [
              "Chromosome segregation",
              "The chromosome copies move apart."
            ],
            [
              "Septum formation",
              "A division ring directs septal wall synthesis."
            ],
            [
              "Separation",
              "The septum divides the cell into two daughter cells."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/bacterial-growth-curve.webp",
          "halfWidth": true,
          "alt": "Graph of log viable bacterial cell count against time. The curve is nearly flat in lag, rises in log, plateaus in stationary and falls in decline.",
          "width": 1536,
          "height": 1024,
          "labels": [],
          "caption": "Growth in a closed culture follows four phases: lag → log (exponential) → stationary → decline."
        },
        {
          "headers": [
            "Phase in a closed culture",
            "What happens",
            "Exam point"
          ],
          "rows": [
            [
              "Lag",
              "Cells adapt and synthesize enzymes before counts rise substantially.",
              "Duration depends on the starting cells and environment."
            ],
            [
              "Log (exponential)",
              "Cells divide at a steady maximal rate for those conditions.",
              "Generation time is the time needed for the population to double."
            ],
            [
              "Stationary",
              "Nutrients fall and inhibitory products accumulate. Division and death approximately balance.",
              "Viable counts plateau. Some organisms sporulate."
            ],
            [
              "Decline",
              "Death exceeds division and viable counts fall.",
              "Persistent subpopulations may survive."
            ]
          ]
        },
        {
          "title": "Nutrient and environmental requirements",
          "points": [
            "Carbon builds cell material. Nitrogen supplies amino acids and nucleotides. Phosphorus supports nucleic acids, phospholipids and ATP. Sulfur is required for selected amino acids.",
            "Water, mineral ions and trace elements support metabolism. Fastidious organisms may need preformed growth factors such as vitamins or amino acids.",
            "Most medical bacteria are chemoheterotrophs. Organic compounds provide both carbon and chemical energy.",
            "Temperature, pH, osmotic pressure and oxygen affect enzyme activity and growth. Capnophiles grow better with elevated carbon dioxide."
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Question",
            "Recall"
          ],
          "rows": [
            [
              "Wall architecture",
              "Gram-positive has thick peptidoglycan and teichoic acids. Gram-negative adds an LPS-bearing outer membrane around thin peptidoglycan."
            ],
            [
              "Growth curve",
              "Lag → log → stationary → decline."
            ],
            [
              "Generation time",
              "Population doubling time during exponential growth."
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
      "Medical Microbiology, Bacterial Structure",
      "https://www.ncbi.nlm.nih.gov/books/NBK8477/"
    ],
    [
      "OpenStax Microbiology, How Microbes Grow",
      "https://openstax.org/books/microbiology/pages/9-1-how-microbes-grow"
    ]
  ]
};
