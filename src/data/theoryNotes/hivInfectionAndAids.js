export default {
  "title": "HIV infection and AIDS",
  "widerTableLabels": true,
  "definition": [
    "Human immunodeficiency virus (HIV) is an enveloped retrovirus that progressively damages CD4 T-cell immunity. AIDS is the advanced clinical stage, recognized by AIDS-defining conditions or severe CD4 depletion under the applicable definition.",
    "An HIV diagnosis establishes infection. CD4 count and clinical findings stage immune damage, while viral load measures viral replication and response to treatment."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "Virus and clinical course",
      "types": [
        [
          "HIV-1",
          "Predominant worldwide"
        ],
        [
          "HIV-2",
          "Less transmissible on average and concentrated in West Africa, but can cause AIDS"
        ],
        [
          "Acute infection",
          "High viral load, sometimes a febrile mononucleosis-like illness"
        ],
        [
          "Chronic infection",
          "Ongoing replication with gradual immune loss"
        ],
        [
          "Advanced HIV/AIDS",
          "Opportunistic infections, malignancies and other severe manifestations"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "CD4",
    "gp120",
    "gp41",
    "p17",
    "reverse transcriptase",
    "p24",
    "window period",
    "Western blot",
    "NACO",
    "early infant diagnosis"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Structure, transmission and pathogenesis",
      "blocks": [
        {
          "title": "Structure of a mature HIV-1 virion",
          "points": [
            "Envelope. A host-derived lipid bilayer encloses the virion. The viral env gene encodes gp160, which is cleaved into gp120 and gp41.",
            "Attachment and fusion. Surface gp120 binds CD4 and then a coreceptor, commonly CCR5 or sometimes CXCR4. Membrane-anchored gp41 mediates fusion.",
            "Matrix and capsid. A p17 matrix lines the envelope. The conical p24 capsid surrounds the viral genome and associated proteins.",
            "Genome. The capsid contains two copies of positive-sense single-stranded RNA associated with nucleocapsid protein p7.",
            "Enzymes. Reverse transcriptase makes DNA from RNA. Integrase inserts viral DNA into host DNA. Protease cleaves viral polyproteins during maturation.",
            "Gene products. gag supplies structural proteins, pol supplies the principal enzymes, and env supplies the envelope glycoproteins."
          ]
        },
        {
          "image": "/theory-notes/microbiology/hiv-1-virion-structure.webp",
          "alt": "Cutaway HIV-1 virion with surface glycoprotein spikes, a lipid envelope and matrix, and a conical capsid containing two RNA strands and viral enzymes.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              36,
              4
            ],
            [
              29,
              22
            ],
            [
              78,
              55
            ],
            [
              72,
              69
            ],
            [
              61,
              28
            ],
            [
              44,
              41
            ],
            [
              53,
              39
            ]
          ],
          "labels": [
            "1. gp120 surface head, binds CD4 and a coreceptor",
            "2. gp41 transmembrane stalk, mediates fusion",
            "3. Host-derived lipid envelope",
            "4. p17 matrix, beneath the envelope",
            "5. Conical p24 capsid",
            "6. Two copies of positive-sense single-stranded RNA",
            "7. Viral enzymes, represented together"
          ],
          "caption": "Read from the envelope to the core. The labels distinguish the p17 matrix from the p24 capsid and show where the two RNA copies are packaged."
        },
        {
          "label": "How HIV produces immune deficiency",
          "flow": [
            [
              "1. Entry",
              "Virus enters through mucosa, infected blood or vertical exposure. CD4 T cells, macrophages and other susceptible cells become infected."
            ],
            [
              "2. DNA and integration",
              "Reverse transcription produces viral DNA. Integrase inserts it into host DNA, establishing a persistent provirus."
            ],
            [
              "3. Production and maturation",
              "Proviral expression produces new particles. Protease cleavage makes released particles mature and infectious."
            ],
            [
              "4. Progressive CD4 depletion",
              "Direct and immune-mediated cell loss, chronic immune activation and tissue damage weaken cellular immunity."
            ],
            [
              "5. Advanced disease",
              "As CD4 counts fall, risks rise for opportunistic infections, malignancies and neurologic disease."
            ]
          ]
        },
        {
          "title": "Transmission",
          "points": [
            "Sexual exposure, infected blood or shared injection equipment, and transmission during pregnancy, birth or breastfeeding.",
            "Routine social contact, sharing utensils and mosquito bites do not transmit HIV."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Clinical features and staging",
      "blocks": [
        {
          "headers": [
            "Phase",
            "Common findings",
            "What to remember"
          ],
          "rows": [
            [
              "Acute HIV",
              [
                "Fever, rash, sore throat and generalized lymphadenopathy",
                "May be asymptomatic"
              ],
              [
                "RNA or p24 may be detectable before antibody maturation"
              ]
            ],
            [
              "Chronic HIV",
              [
                "May remain well for years",
                "Persistent generalized lymphadenopathy can occur"
              ],
              [
                "Viral replication persists during the symptom-free phase"
              ]
            ],
            [
              "Advanced HIV",
              [
                "Weight loss, chronic diarrhea, fever or oral candidiasis may precede major opportunistic infections"
              ],
              [
                "WHO clinical staging is based on clinical findings. CDC adult surveillance includes CD4 below 200 cells/µL or an AIDS-defining condition."
              ]
            ]
          ]
        },
        {
          "title": "Opportunistic disease patterns",
          "points": [
            "TB can occur at any CD4 count. As immunity falls, consider Pneumocystis pneumonia (often below 200 cells/µL), toxoplasma encephalitis and cryptococcosis (often below 100), and CMV retinitis or disseminated MAC (often below 50).",
            "Esophageal candidiasis, Kaposi sarcoma and certain lymphomas are examples of AIDS-defining conditions. Individual thresholds are risk markers."
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Laboratory diagnosis in exam order",
      "blocks": [
        {
          "heading": "Choose a test by the person and timing"
        },
        {
          "headers": [
            "Step",
            "Method / finding",
            "Interpretation"
          ],
          "rows": [
            [
              "1. Screening specimen",
              [
                "Serum, plasma or whole blood according to kit. ELISA or rapid simple test; see generations below."
              ],
              [
                "Window period and age determine interpretation."
              ]
            ],
            [
              "2. Supplemental tests",
              [
                "Historical Western blot and line immunoassay (LIA) detect antibody patterns."
              ],
              [
                "Use current NACO serial assay reporting; reference supplemental testing may resolve discordance."
              ]
            ],
            [
              "3. Direct antigen",
              [
                "p24 may become detectable around 12–26 days after infection, variable by person and test."
              ],
              [
                "Useful in fourth-generation screening; antigen alone is insufficient for routine diagnosis."
              ]
            ],
            [
              "4. HIV RNA",
              [
                "NAAT (RT-PCR, real-time RT-PCR); classical branched DNA and NASBA assays. RNA may become detectable around 10–14 days."
              ],
              [
                "Consider in suspected acute infection with inconclusive serology; quantitative viral load monitors response."
              ]
            ],
            [
              "5. HIV DNA or total nucleic acid",
              [
                "Virologic early infant testing when younger than 18 months."
              ],
              [
                "Maternal antibody may persist; follow national infant testing pathway."
              ]
            ],
            [
              "6. Culture",
              [
                "Virus isolation is outside routine HIV diagnostic testing."
              ],
              [
                "Use approved serologic or nucleic acid pathways."
              ]
            ],
            [
              "7. Nonspecific markers",
              [
                "CD4 T-cell count, CD4:CD8 ratio, hypergammaglobulinemia; historical neopterin and β2-microglobulin markers."
              ],
              [
                "Immune staging or nonspecific activation, not confirmation of infection."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Screening method",
            "Target or format",
            "Use"
          ],
          "rows": [
            [
              "First-generation ELISA",
              [
                "Whole viral lysate detects mainly IgG"
              ],
              [
                "Historical, with a longer antibody window"
              ]
            ],
            [
              "Second-generation ELISA",
              [
                "Recombinant antigens or synthetic peptides detect mainly IgG"
              ],
              [
                "Improved antigen specificity"
              ]
            ],
            [
              "Third-generation ELISA",
              [
                "Antigen sandwich detects IgM and IgG"
              ],
              [
                "Earlier antibody detection"
              ]
            ],
            [
              "Fourth-generation assay",
              [
                "HIV-1 p24 antigen plus HIV-1/2 antibodies"
              ],
              [
                "Shortens the window and flags some acute infections"
              ]
            ],
            [
              "Rapid tests",
              [
                "Immunochromatographic lateral flow, dot immunoassay/flow-through or other approved kit formats"
              ],
              [
                "Quick initial or serial testing. Interpret control and test lines according to the kit."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Supplemental method",
            "Target or finding",
            "Interpretation"
          ],
          "rows": [
            [
              "Line immunoassay",
              [
                "Antibodies bind defined viral antigens printed as separate lines"
              ],
              [
                "May distinguish patterns for referral or specialized testing."
              ]
            ],
            [
              "Western blot, historical",
              [
                "gag p17, p24 and p55",
                "pol p31, p51 and p66",
                "env gp41, gp120 and gp160"
              ],
              [
                "Bands represent antibody binding to separated viral proteins. The applicable historical criteria determine positivity."
              ]
            ],
            [
              "Historical band criteria",
              [
                "Older CDC/ASTPHLD criteria used two of p24, gp41 and gp120/gp160",
                "Historical WHO criteria required at least two envelope bands"
              ],
              [
                "No bands was negative and bands falling short of the positive criteria were indeterminate. NACO uses serial assays for routine reporting and lists reference-laboratory Western blot in its indeterminate pathway."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Direct detection",
            "Expected finding",
            "Use and limit"
          ],
          "rows": [
            [
              "HIV RNA NAAT",
              [
                "Viral RNA appears before p24 and antibodies in early infection"
              ],
              [
                "Useful for suspected acute HIV. Quantitative RNA measures viral load during ART."
              ]
            ],
            [
              "p24 antigen assay",
              [
                "Capsid antigen can appear during the first weeks, after RNA and before mature antibody responses"
              ],
              [
                "Fourth-generation tests combine antigen and antibody detection. A single negative p24 result cannot exclude HIV."
              ]
            ],
            [
              "Virologic testing in exposed infants",
              [
                "HIV DNA or total nucleic acid in infant blood or dried blood spot, per the national algorithm"
              ],
              [
                "Maternal IgG can persist in children under 18 months. Initiate routine virologic testing at about 6 weeks, confirm a positive result on a separate specimen and repeat according to exposure and EID guidance."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "NACO HIV testing strategies",
      "blocks": [
        {
          "title": "How to read A1, A2 and A3",
          "points": [
            "These serological strategies apply to adults and children above 18 months. A1 is the highly sensitive first assay. A2 and A3 emphasize specificity and use different test principles or antigen compositions to reduce shared false reactivity.",
            "The plus and minus signs mean reactive and nonreactive. The result of the chosen strategy determines the final report.",
            "ICTC means Integrated Counselling and Testing Centre. Refer a reactive screening result there for confirmation under the applicable diagnostic strategy."
          ]
        },
        {
          "title": "Strategy I — transfusion and transplant safety",
          "points": [
            "Apply one highly sensitive screen to the donation. A1− is nonreactive on this screen. A1+ means the blood unit is discarded under the blood centre protocol.",
            "Offer post-test counselling and refer the donor for diagnostic testing. The donation-screen result alone does not establish the donor's HIV status."
          ]
        },
        {
          "heading": "Strategy II(A) — sentinel surveillance"
        },
        {
          "headers": [
            "Step",
            "Result and action"
          ],
          "rows": [
            [
              "1. Run A1",
              [
                "A1−: count as negative for surveillance.",
                "A1+: run a distinct A2 on the same specimen."
              ]
            ],
            [
              "2. Read A2",
              [
                "A1+ and A2+: count as positive for surveillance.",
                "A1+ and A2−: count as negative for surveillance."
              ]
            ],
            [
              "3. Use the result",
              [
                "Designated labs report for sentinel surveillance, such as antenatal and key-population surveillance.",
                "Individual diagnosis follows Strategy II(B) or III."
              ]
            ]
          ]
        },
        {
          "heading": "Strategy II(B) — symptomatic person with a suspected AIDS indicator condition"
        },
        {
          "headers": [
            "Step",
            "Result and action"
          ],
          "rows": [
            [
              "1. Run A1",
              [
                "A1−: report negative and discuss the window period when relevant.",
                "A1+: proceed to A2."
              ]
            ],
            [
              "2. Run A2",
              [
                "A1+ and A2+: report HIV positive.",
                "A1+ and A2−: run A3."
              ]
            ],
            [
              "3. Read A3 if needed",
              [
                "A1+ / A2− / A3−: report negative.",
                "A1+ / A2− / A3+: report indeterminate and arrange repeat testing in 14–28 days."
              ]
            ]
          ]
        },
        {
          "heading": "Strategy III — general population, including asymptomatic people"
        },
        {
          "headers": [
            "Step",
            "Result and action"
          ],
          "rows": [
            [
              "1. Run A1",
              [
                "A1−: report negative and discuss the window period when relevant.",
                "A1+: proceed to A2."
              ]
            ],
            [
              "2. Run A2 and A3",
              [
                "After reactive A1, run both distinct assays.",
                "A positive report requires three reactive results."
              ]
            ],
            [
              "3. Read the pattern",
              [
                "Use the result table below.",
                "If A1 is the sole reactive assay, assess risk and recent exposure."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Strategy III result",
            "Report and next step"
          ],
          "rows": [
            [
              "A1+ / A2+ / A3+",
              [
                "HIV positive. Provide post-test counselling and link to HIV care."
              ]
            ],
            [
              "A1+ / A2+ / A3−",
              [
                "Indeterminate. Arrange repeat testing or referral."
              ]
            ],
            [
              "A1+ / A2− / A3+",
              [
                "Indeterminate. Arrange repeat testing or referral."
              ]
            ],
            [
              "A1+ / A2− / A3−",
              [
                "Low risk: consider negative.",
                "High risk or relevant recent exposure: consider indeterminate and arrange follow-up."
              ]
            ]
          ]
        },
        {
          "title": "Follow-up after an indeterminate or recent-exposure result",
          "points": [
            "Explain the result and the possibility of early infection or nonspecific reactivity. Arrange repeat testing on a fresh specimen in 14–28 days or referral as indicated.",
            "If indeterminate results persist, refer to the State Reference Laboratory. If unresolved there, the national guideline provides a National Reference Laboratory pathway, with additional tests selected by the reference laboratory.",
            "For suspected acute HIV during the window period, seek virologic evaluation when indicated. In HIV-exposed children younger than 18 months, follow early infant diagnosis with virologic testing because maternal antibodies can persist."
          ]
        }
      ]
    },
    {
      "id": "treatment-and-prevention",
      "title": "Treatment and prevention",
      "blocks": [
        {
          "title": "Care and prevention",
          "points": [
            "Start lifelong combination ART promptly after diagnosis with the ART programme. A typical national adult first-line option, when eligible, uses tenofovir disoproxil fumarate, lamivudine and dolutegravir. The programme selects for renal function, interactions, pregnancy, age and weight.",
            "Assess baseline CD4 and comorbidities, screen for TB and other opportunistic infections, provide indicated prophylaxis, and monitor viral load and adherence. Timing of ART can change with selected CNS opportunistic infections.",
            "Use condoms, safe injection and blood services, ART in pregnancy and breastfeeding care, and testing and prevention for partners. PrEP and timely PEP are used when indicated."
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Revision table",
      "blocks": [
        {
          "headers": [
            "Key point",
            "What to write"
          ],
          "rows": [
            [
              "Mechanism",
              [
                "gp120 attachment and gp41 fusion",
                "Reverse transcription and integration",
                "Progressive CD4 loss"
              ]
            ],
            [
              "Laboratory diagnosis",
              [
                "Sensitive screen → distinct serial assays",
                "Western blot band groups for historical questions",
                "RNA for acute infection and virologic testing for infants"
              ]
            ],
            [
              "NACO strategies",
              [
                "I screens donations. II(A) is for surveillance.",
                "II(B) confirms suspected symptomatic infection with two reactive assays. A third assay resolves a discordant pair.",
                "III requires three reactive assays for an HIV-positive report in the general population."
              ]
            ],
            [
              "Treatment and prevention",
              [
                "Confirm and link to care → assess for opportunistic disease → start combination ART → monitor viral load and support prevention"
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "NACO National HIV Counselling and Testing Guidelines, 2024",
      "https://naco.mohfw.gov.in/wp-content/uploads/2026/11/NACO_HCTS-Guideline-2024_02.11.2026.pdf#page=125"
    ],
    [
      "CDC historical Western blot interpretation",
      "https://www.cdc.gov/mmwr/preview/mmwrhtml/00001431.htm"
    ],
    [
      "NACO care and treatment",
      "https://naco.mohfw.gov.in/division/care-support-and-treatment/"
    ],
    [
      "IARC, HIV-1 virion structure",
      "https://www.ncbi.nlm.nih.gov/books/NBK304351/"
    ]
  ]
};
