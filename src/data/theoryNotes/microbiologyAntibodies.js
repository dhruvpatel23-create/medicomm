export default {
  "title": "Antibodies",
  "definition": [
    "An antibody is an immunoglobulin that binds a specific antigenic determinant. Antibodies are secreted by plasma cells and also occur in membrane-bound form on B cells."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Antibody classes by heavy chain",
      "types": [
        [
          "IgG",
          "γ"
        ],
        [
          "IgA",
          "α"
        ],
        [
          "IgM",
          "μ"
        ],
        [
          "IgD",
          "δ"
        ],
        [
          "IgE",
          "ε"
        ]
      ]
    },
    {
      "group": "Light-chain classes",
      "types": [
        [
          "Kappa",
          "κ"
        ],
        [
          "Lambda",
          "λ"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Heavy chain",
    "Light chain",
    "Hinge",
    "Fab",
    "Fc",
    "Paratope",
    "Papain",
    "Pepsin",
    "Isotype",
    "Idiotype",
    "IgG",
    "IgM",
    "IgA",
    "IgD",
    "IgE",
    "FcRn",
    "J chain",
    "Secretory component",
    "FcεRI",
    "Avidity"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Structure and binding sites",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/antibody-structure.webp",
          "alt": "An IgG molecule with two long blue heavy chains, two short purple light chains, lighter variable domains at the Fab tips, gold disulfide bonds at the hinge and a paired Fc stem.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              23,
              11
            ],
            [
              26,
              37
            ],
            [
              64,
              27
            ],
            [
              50,
              46
            ],
            [
              56,
              75
            ]
          ],
          "labels": [
            "1. Variable-domain pair at one antigen-binding tip",
            "2. Short light chain (purple)",
            "3. Heavy chain (blue), continuing from the arm into the stem",
            "4. Flexible hinge with inter-heavy-chain disulfide bonds",
            "5. Fc stem, made from the paired heavy-chain constant domains"
          ],
          "caption": "The two Fab arms bind antigen. The Fc stem recruits isotype-specific effector mechanisms."
        },
        {
          "title": "Chains and regions",
          "points": [
            "Two identical heavy chains and two identical light chains are linked by disulfide bonds. Each immunoglobulin has κ or λ light chains.",
            "The hinge gives the Fab arms flexibility. The N-terminal variable domains of heavy and light chains form the paratope. The C-terminal Fc portion consists of heavy-chain constant domains.",
            "Fab includes variable and constant domains. Fc binds class-specific cellular Fc receptors and can bind complement when the appropriate isotype and geometry are present."
          ]
        },
        {
          "headers": [
            "Protease",
            "Cleavage",
            "Products"
          ],
          "rows": [
            [
              "Papain",
              "Above the inter-heavy-chain hinge bonds",
              "Two separate Fab fragments and one Fc fragment."
            ],
            [
              "Pepsin",
              "Below the hinge bonds",
              "One linked F(ab′)₂ fragment and degraded Fc material."
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Antigenic determinants",
      "blocks": [
        {
          "title": "Isotypic and idiotypic determinants",
          "points": [
            "Isotypic determinants reflect shared constant-region characteristics, including heavy-chain classes and light-chain types.",
            "Idiotypic determinants are characteristic of variable regions. Both heavy chains of an antibody belong to the same class."
          ]
        }
      ]
    },
    {
      "title": "IgG — immunoglobulin G",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/igg-placental-transfer.webp",
          "alt": "An IgG monomer beside a placental cell. Maternal IgG enters at the top, binds FcRn in a vesicle, and is released toward fetal circulation below.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              22,
              55
            ],
            [
              71,
              18
            ],
            [
              71,
              59
            ],
            [
              71,
              90
            ]
          ],
          "labels": [
            "1. Serum IgG monomer",
            "2. Maternal IgG",
            "3. FcRn binds the IgG Fc region inside a vesicle",
            "4. IgG released toward fetal circulation"
          ],
          "caption": "The placental pathway is shown from the maternal side at the top to the fetal side below."
        },
        {
          "title": "Structure and location",
          "points": [
            "IgG has γ heavy chains and circulates as a monomer with two antigen-binding sites.",
            "It is the predominant immunoglobulin in serum and is also abundant in extracellular fluid.",
            "Its four human subclasses are IgG1, IgG2, IgG3 and IgG4. Their hinges and Fc interactions differ. IgG1 and IgG3 are efficient classical complement activators. IgG2 has weaker activity for many antigens, while IgG4 does not ordinarily activate that pathway."
          ]
        },
        {
          "title": "Functions",
          "points": [
            "Neutralization. Fab can block microbial attachment or toxin binding.",
            "Opsonization. Fcγ receptors on phagocytes bind target-bound IgG and promote uptake.",
            "Antibody-dependent cellular cytotoxicity. NK-cell CD16 binds clustered IgG Fc and supports killing of the coated target.",
            "Complement. Clusters of suitable subclasses recruit C1q. IgG can also cross-link soluble antigens into precipitating lattices."
          ]
        },
        {
          "label": "FcRn and placental transfer",
          "flow": [
            [
              "Recognition",
              "Placental cells take up maternal IgG. The neonatal Fc receptor (FcRn) binds the Fc region in acidic compartments."
            ],
            [
              "Transcytosis",
              "IgG is routed across the placental barrier, then released toward fetal circulation."
            ],
            [
              "Outcome",
              "Maternal IgG supplies temporary passive protection. FcRn also salvages circulating IgG and helps prolong its half-life."
            ]
          ]
        },
        {
          "title": "Exam distinction",
          "points": [
            "IgG is the main placentally transferred immunoglobulin. Transfer differs among subclasses, and IgG2 generally transfers less efficiently."
          ]
        }
      ],
      "id": "igg"
    },
    {
      "title": "IgA — immunoglobulin A",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/iga-secretory-dimer.webp",
          "alt": "Two teal IgA monomers joined at their Fc ends by a small gold J chain, with a purple secretory component along the central Fc region.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              18,
              48
            ],
            [
              50,
              50
            ],
            [
              45,
              38
            ],
            [
              91,
              26
            ]
          ],
          "labels": [
            "1. One IgA monomer",
            "2. J chain at the Fc tailpieces",
            "3. Secretory component derived from pIgR",
            "4. Example of an exposed Fab tip"
          ],
          "caption": "A secretory IgA dimer retains the J chain and the epithelial receptor’s secretory component."
        },
        {
          "title": "Structure and location",
          "points": [
            "IgA has α heavy chains. Serum IgA is mostly monomeric. Secretory IgA is usually a dimer with a J chain and a secretory component.",
            "Two human subclasses are IgA1 and IgA2. IgA1 predominates in serum. IgA2 is relatively enriched at some mucosal sites, including the distal intestine.",
            "Secretory IgA occurs in saliva, tears, respiratory and intestinal secretions, and breast milk. A typical dimer has four potential antigen-binding sites."
          ]
        },
        {
          "label": "How secretory IgA reaches the mucosal surface",
          "flow": [
            [
              "Production",
              "Plasma cells beneath the epithelium release J-chain-containing dimeric IgA."
            ],
            [
              "Epithelial transport",
              "The polymeric immunoglobulin receptor (pIgR) binds dimeric IgA at the basolateral epithelial surface and carries it to the lumen."
            ],
            [
              "Release",
              "A cleaved part of pIgR remains attached as the secretory component, helping protect IgA from degradation."
            ]
          ]
        },
        {
          "title": "Functions and exam distinction",
          "points": [
            "Neutralization and immune exclusion. Secretory IgA binds microbial surfaces or toxins, limits attachment and helps trap antigens in mucus.",
            "IgA in breast milk provides local passive protection at the infant’s mucosal surfaces. Placental transfer is the role of IgG.",
            "IgA is a poor activator of the classical complement pathway. Mucosal protection can therefore occur with little complement-mediated inflammation."
          ]
        }
      ],
      "id": "iga"
    },
    {
      "title": "IgM — immunoglobulin M",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/igm-pentamer.webp",
          "alt": "Five blue IgM units with outward-facing Fab arms and an inward-facing Fc arrangement, with a gold J chain between two Fc tailpieces.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              49,
              19
            ],
            [
              55,
              42
            ],
            [
              80,
              52
            ],
            [
              50,
              52
            ]
          ],
          "labels": [
            "1. One of the five IgM monomers",
            "2. J chain linking two Fc tailpieces",
            "3. Example of an outward-facing antigen-binding arm",
            "4. Central Fc region of the assembled pentamer"
          ],
          "caption": "The five units provide ten potential binding sites. Repeated epitopes allow multiple sites to bind together."
        },
        {
          "title": "Structure and location",
          "points": [
            "IgM has μ heavy chains. Its membrane-bound form is a monomer on naïve B cells, where it acts as an antigen receptor.",
            "Secreted IgM is usually a J-chain-containing pentamer. It has ten potential antigen-binding sites and remains largely within the circulation because of its size.",
            "J-chain-free hexameric IgM can occur. The J-chain-containing pentamer is the standard comparison form."
          ]
        },
        {
          "label": "Early antibody response and complement activation",
          "flow": [
            [
              "Early secretion",
              "Newly activated B cells can produce IgM before a switched antibody response develops."
            ],
            [
              "Multivalent binding",
              "Multiple Fab sites bind repeated epitopes with high overall avidity and can agglutinate antigen-bearing particles."
            ],
            [
              "Complement recruitment",
              "Binding to a target exposes Fc sites in a geometry that recruits C1q and initiates classical complement."
            ]
          ]
        },
        {
          "title": "Exam distinction",
          "points": [
            "IgM is usually the first secreted isotype in a primary response and a strong agglutinating antibody.",
            "Interpret pathogen-specific IgM in context. Persistence, cross-reactivity and sampling time affect what a positive result means."
          ]
        }
      ],
      "id": "igm"
    },
    {
      "title": "IgD — immunoglobulin D",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/igd-b-cell-receptor.webp",
          "alt": "Violet IgD and blue IgM span a naïve B-cell membrane. Short orange Igα and Igβ signaling chains sit beside the membrane immunoglobulins.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              25,
              33
            ],
            [
              72,
              37
            ],
            [
              34,
              76
            ]
          ],
          "labels": [
            "1. Surface IgD with its long hinge",
            "2. Surface IgM on the same B cell",
            "3. Igα and Igβ signaling chains"
          ],
          "caption": "IgD and IgM can recognize the same antigen on one naïve B cell."
        },
        {
          "title": "Structure and location",
          "points": [
            "IgD has δ heavy chains, a monomeric structure and a relatively long hinge.",
            "It is coexpressed with membrane IgM on many mature naïve B cells. Only small amounts circulate in serum."
          ]
        },
        {
          "label": "How surface IgD acts as an antigen receptor",
          "flow": [
            [
              "RNA processing",
              "Alternative processing of the same heavy-chain RNA joins the rearranged variable sequence to either the μ or δ constant region."
            ],
            [
              "Surface expression",
              "A naïve B cell can therefore display IgM and IgD with the same antigen specificity."
            ],
            [
              "Signaling",
              "Their membrane immunoglobulin chains bind antigen. Associated Igα and Igβ transmit the signal inside the cell."
            ]
          ]
        },
        {
          "title": "Exam distinction",
          "points": [
            "Remember IgD primarily as a B-cell antigen receptor. Shared specificity with surface IgM comes from the shared variable region."
          ]
        }
      ],
      "id": "igd"
    },
    {
      "title": "IgE — immunoglobulin E",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/ige-mast-cell.webp",
          "alt": "One gold allergen bridges two mast-cell-bound IgE antibodies. Each IgE Fc stem sits in a separate blue FcεRI receptor. Pink granules are inside the mast cell.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              50,
              12
            ],
            [
              30,
              41
            ],
            [
              22,
              64
            ],
            [
              82,
              85
            ]
          ],
          "labels": [
            "1. Allergen bridging two IgE Fab tips",
            "2. One receptor-bound IgE molecule",
            "3. High-affinity FcεRI receptor",
            "4. Mast-cell granules ready for mediator release"
          ],
          "caption": "Cross-linking adjacent IgE molecules triggers mast-cell activation."
        },
        {
          "title": "Structure and location",
          "points": [
            "IgE has ε heavy chains and is monomeric. It has an extra heavy-chain constant domain in place of the classical hinge.",
            "Free serum levels are usually very low. Much of its functional activity follows high-affinity Fc binding to FcεRI on mast cells and basophils."
          ]
        },
        {
          "label": "Immediate hypersensitivity",
          "flow": [
            [
              "Sensitization",
              "Type 2 signals, especially IL-4 and IL-13 with CD40 signaling, support B-cell class switching to IgE."
            ],
            [
              "Cell binding",
              "IgE Fc binds FcεRI and leaves the antigen-binding arms exposed."
            ],
            [
              "Re-exposure",
              "A multivalent allergen bridges neighboring receptor-bound IgE molecules, triggering cell activation and release of mediators such as histamine."
            ]
          ]
        },
        {
          "title": "Functions and exam distinction",
          "points": [
            "IgE is the characteristic antibody of immediate hypersensitivity. The historical name is reagin.",
            "IgE participates in type 2 immune responses against helminths. Mast cells, basophils and eosinophils contribute through distinct effector mechanisms.",
            "An allergen-specific IgE result shows sensitization. Clinical allergy requires correlation with symptoms and exposure."
          ]
        }
      ],
      "id": "ige"
    },
    {
      "id": "section-3",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Isotype",
            "Typical form and location",
            "Key distinction"
          ],
          "rows": [
            [
              "IgG",
              "Monomer. Serum and extracellular fluid.",
              "Crosses the placenta and neutralizes or recruits Fc-dependent effectors."
            ],
            [
              "IgA",
              "Serum monomer. Secretory dimer with J chain and secretory component.",
              "Protects mucosal surfaces."
            ],
            [
              "IgM",
              "Surface monomer. Predominantly secreted as a pentamer with J chain.",
              "Early response, high avidity, agglutination and efficient complement activation."
            ],
            [
              "IgD",
              "Membrane monomer on mature naïve B cells.",
              "B-cell antigen receptor, coexpressed with IgM."
            ],
            [
              "IgE",
              "Monomer bound to FcεRI on mast cells and basophils.",
              "Immediate hypersensitivity and type 2 responses."
            ]
          ]
        },
        {
          "headers": [
            "Question",
            "Recall"
          ],
          "rows": [
            [
              "Antigen binding, cell binding and complement binding",
              "Paratope at Fab tip. Class-dependent Fc receptor and complement interactions involve Fc."
            ],
            [
              "Papain vs pepsin",
              "Two Fab plus Fc vs linked F(ab′)₂."
            ],
            [
              "Serum, secretion, early response, naïve B cell and allergy",
              "IgG, secretory IgA, IgM, IgD with IgM, and IgE."
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "Janeway, Structure of a Typical Antibody Molecule",
      "https://www.ncbi.nlm.nih.gov/books/NBK27144/"
    ],
    [
      "OpenStax, B Lymphocytes and Antibodies",
      "https://openstax.org/books/microbiology/pages/18-4-b-lymphocytes-and-antibodies"
    ],
    [
      "Alberts et al., B Cells and Antibodies",
      "https://www.ncbi.nlm.nih.gov/books/NBK26884/"
    ],
    [
      "3D Structures of IgA, IgM, and Components",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8657937/"
    ]
  ]
};
