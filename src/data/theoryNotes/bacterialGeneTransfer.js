export default {
  "title": "Bacterial gene transfer",
  "definition": [
    "Horizontal gene transfer is acquisition of DNA from another source. It can introduce new traits into an existing bacterial lineage.",
    "Vertical inheritance passes DNA from a parent cell to its daughters during division."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Horizontal gene transfer",
      "types": [
        [
          "Transformation",
          "Uptake of extracellular DNA"
        ],
        [
          "Transduction",
          "Bacteriophage-mediated DNA transfer"
        ],
        [
          "Conjugation",
          "DNA transfer through direct cell contact"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Transformation",
    "Transduction",
    "Conjugation",
    "F plasmid",
    "Hfr",
    "F′",
    "Competence",
    "Transposon",
    "Integron"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Transformation and transduction",
      "blocks": [
        {
          "label": "Transformation",
          "flow": [
            [
              "DNA becomes extracellular",
              "Released DNA is available in the environment."
            ],
            [
              "Competent recipient binds DNA",
              "Competence is the ability to take up extracellular DNA."
            ],
            [
              "DNA is established",
              "Compatible DNA can recombine with the chromosome or persist as a replicating plasmid."
            ]
          ]
        },
        {
          "image": "/theory-notes/microbiology/bacterial-transformation.webp",
          "halfWidth": true,
          "alt": "Transformation in three stages. A competent bacterium encounters free DNA, takes up a DNA strand, and incorporates the new segment into its chromosome.",
          "width": 1254,
          "height": 1254,
          "labels": [],
          "caption": "Transformation: a competent bacterium takes up free DNA. The illustration shows chromosomal recombination as one possible outcome."
        },
        {
          "title": "Transformation examples",
          "points": [
            "Natural competence occurs in organisms such as Streptococcus pneumoniae, Neisseria and Haemophilus.",
            "Griffith observed heritable conversion of pneumococci. Avery, MacLeod and McCarty identified DNA as the transforming material."
          ]
        },
        {
          "image": "/theory-notes/microbiology/bacterial-transduction.webp",
          "halfWidth": true,
          "alt": "Generalized transduction in three stages. A bacteriophage carries donor bacterial DNA, delivers it into a recipient bacterium, and the transferred segment can recombine with the recipient chromosome.",
          "width": 1254,
          "height": 1254,
          "labels": [],
          "caption": "Generalized transduction: a phage carries a fragment of donor bacterial DNA to a recipient."
        },
        {
          "headers": [
            "Transduction",
            "Mechanism",
            "DNA transferred"
          ],
          "rows": [
            [
              "Generalized",
              "A phage particle occasionally packages bacterial DNA and delivers it to a new cell.",
              "Potentially any donor region"
            ],
            [
              "Specialized",
              "Imprecise excision of an integrated temperate phage carries adjoining bacterial genes.",
              "Only genes near the prophage insertion site"
            ]
          ]
        },
        {
          "title": "Lysogenic conversion",
          "points": [
            "A prophage can itself encode a new bacterial trait. This differs from transduction, in which a phage carries bacterial DNA between cells."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Conjugation",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/bacterial-conjugation.webp",
          "halfWidth": true,
          "alt": "Four stages of conjugation. An F-positive donor and F-negative recipient come into contact through a pilus, a single plasmid DNA strand transfers to the recipient, then both separated cells carry an F plasmid.",
          "width": 1254,
          "height": 1254,
          "labels": [],
          "caption": "F-plasmid conjugation: after contact and single-strand transfer, the donor retains its F plasmid and the recipient becomes F⁺."
        },
        {
          "label": "F⁺ × F⁻ mating",
          "flow": [
            [
              "Donor contacts recipient",
              "The F plasmid supplies machinery for donor–recipient contact and transfer."
            ],
            [
              "Transfer starts at oriT",
              "A single DNA strand from the F plasmid enters the recipient."
            ],
            [
              "Complementary strands are synthesized",
              "The donor retains F and the recipient usually becomes F⁺."
            ]
          ]
        },
        {
          "headers": [
            "Donor type",
            "State of F factor",
            "Typical outcome"
          ],
          "rows": [
            [
              "F⁺",
              "Free plasmid",
              "F⁻ recipient usually becomes F⁺."
            ],
            [
              "Hfr",
              "Integrated into donor chromosome",
              "Nearby chromosomal genes transfer in sequence and may recombine. Recipient usually remains F⁻ because transfer of the entire integrated factor is uncommon."
            ],
            [
              "F′",
              "Free plasmid with adjacent donor chromosomal genes from imprecise excision",
              "Recipient acquires F′ and may carry two copies of the transferred chromosomal region (merodiploid)."
            ]
          ]
        },
        {
          "title": "Mobile genetic elements and clinical importance",
          "points": [
            "Plasmids can carry antimicrobial resistance determinants. Conjugative plasmids encode their own transfer machinery.",
            "Transposons move DNA between genetic locations. Integrons capture and express gene cassettes and can be carried on plasmids or transposons.",
            "Resistance can spread by movement of mobile elements between bacteria and by expansion of successful resistant clones."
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
              "What carries the DNA?",
              "Free DNA in transformation, a phage in transduction and direct cell contact in conjugation."
            ],
            [
              "Hfr vs F′",
              "Hfr has integrated F. F′ carries a segment of donor chromosome on a free plasmid."
            ],
            [
              "Generalized vs specialized",
              "Generalized can carry many donor regions. Specialized carries DNA next to the prophage integration site."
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
      "Medical Microbiology, Genetics",
      "https://www.ncbi.nlm.nih.gov/books/NBK7908/"
    ],
    [
      "OpenStax Microbiology, How Asexual Prokaryotes Achieve Genetic Diversity",
      "https://openstax.org/books/microbiology/pages/11-6-how-asexual-prokaryotes-achieve-genetic-diversity"
    ]
  ]
};
