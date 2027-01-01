export default {
  "title": "Antimicrobial stewardship",
  "widerTableLabels": true,
  "definition": [
    "Antimicrobial stewardship is coordinated work to improve antimicrobial prescribing and outcomes. It aims for the right indication, drug, dose, route, timing and duration, with a planned review."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "By prescribing intent",
      "types": [
        [
          "Empiric therapy",
          "Start on likely pathogens and patient risk while microbiology is pending"
        ],
        [
          "Definitive therapy",
          "Target an identified pathogen and relevant susceptibilities"
        ],
        [
          "Prophylaxis",
          "Prevent a defined infection in a limited indication and time window"
        ]
      ]
    },
    {
      "group": "By intervention",
      "types": [
        [
          "Prescriber support",
          "Guidelines, order sets and dose support"
        ],
        [
          "Expert review",
          "Prospective audit and feedback or preauthorization"
        ],
        [
          "Monitoring",
          "Measure use, outcomes and resistance, then feed back findings"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Stewardship",
    "Empiric therapy",
    "Definitive therapy",
    "De-escalation",
    "Antibiogram",
    "Audit and feedback",
    "Preauthorization",
    "Antibiotic timeout",
    "AWaRe",
    "Days of therapy"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Why an antimicrobial stewardship program is needed",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/stewardship-review.webp",
          "alt": "A patient assessment, team review of microbiology, and monitoring of prescribing trends.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              22,
              25
            ],
            [
              45,
              50
            ],
            [
              60,
              83
            ]
          ],
          "labels": [
            "1. Assess and document the initial decision",
            "2. Review results with the care team",
            "3. Monitor treatment and prescribing patterns"
          ],
          "caption": "Read from top to bottom: assess the prescription, review microbiology, then track performance."
        },
        {
          "label": "How unnecessary use causes harm",
          "flow": [
            [
              "Unnecessary or overly broad exposure",
              "Treatment can disrupt protective microbiota and increase adverse effects."
            ],
            [
              "Selection",
              "Susceptible organisms are suppressed. Resistant organisms can survive and expand."
            ],
            [
              "Clinical effects",
              "Risk of drug toxicity, C. difficile infection, longer therapy and missed alternative diagnoses increases."
            ],
            [
              "Program response",
              "Give necessary treatment promptly, then use microbiology and progress to improve the regimen and duration."
            ]
          ]
        },
        {
          "title": "Program objectives",
          "points": [
            "Improve recovery and reduce avoidable adverse events. Preserve effective antimicrobials, reduce unnecessary costs and limit selection for resistance.",
            "Coordinate with infection prevention, which reduces transmission and need for treatment. Stewardship optimizes treatment decisions once antibiotics are considered."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Hospital stewardship program and team",
      "blocks": [
        {
          "headers": [
            "Core element",
            "What the hospital does"
          ],
          "rows": [
            [
              "Leadership",
              [
                "Provide protected staff time, training, technical support and laboratory capacity."
              ]
            ],
            [
              "Accountability",
              [
                "Appoint clinician and pharmacist leaders responsible for the program and its results."
              ]
            ],
            [
              "Pharmacy expertise",
              [
                "Support formulary choices, dose adjustment, drug monitoring and oral switching."
              ]
            ],
            [
              "Action",
              [
                "Use local prescribing guidance.",
                "Run expert review or preauthorization for selected prescriptions."
              ]
            ],
            [
              "Tracking",
              [
                "Measure antimicrobial use, resistance and clinical outcomes."
              ]
            ],
            [
              "Reporting",
              [
                "Share results with prescribing teams, pharmacy and hospital leadership."
              ]
            ],
            [
              "Education",
              [
                "Teach staff to diagnose and prescribe appropriately.",
                "Involve patients and families when helpful."
              ]
            ]
          ]
        },
        {
          "title": "Multidisciplinary roles",
          "points": [
            "Infectious diseases clinicians and clinical pharmacists lead clinical review. Microbiologists identify and report relevant isolates and prepare cumulative susceptibility data.",
            "The infection-control team monitors transmission and outcomes. Nursing staff support timely specimens and treatment delivery. Administrators, information systems staff and department leads sustain the program."
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "From empiric prescription to definitive action",
      "blocks": [
        {
          "label": "Prescribing sequence",
          "flow": [
            [
              "Decide whether infection is likely",
              "Consider viral illness, colonization and noninfectious alternatives. Determine focus, severity, allergy, prior antimicrobials and recent resistant isolates."
            ],
            [
              "Investigate and control the source",
              "Collect appropriate cultures promptly when indicated. Do not delay urgently indicated treatment in severe illness. Drain an abscess or remove an infected device when clinically appropriate."
            ],
            [
              "Start suitable empiric therapy",
              "Use syndrome, severity, local antibiogram and patient factors. Document indication, drug, dose, route and expected review or stop date."
            ],
            [
              "Review at about 48–72 hours",
              "Reconcile clinical course, microbiology and source control. Stop unsupported therapy, narrow to an active agent, or adjust coverage if new evidence justifies it."
            ],
            [
              "Optimize route and duration",
              "Use the narrowest effective regimen and appropriate course. Switch to oral when stable and absorption, organism and infection site allow. Reassess if recovery is delayed."
            ]
          ]
        },
        {
          "headers": [
            "Decision",
            "What to do"
          ],
          "rows": [
            [
              "Empiric treatment",
              [
                "Start using likely organisms, site, illness severity and local resistance.",
                "Give timely effective therapy when serious infection is suspected."
              ]
            ],
            [
              "Definitive treatment",
              [
                "Use the identified organism, susceptibility, infection site and patient condition.",
                "Treat infection only when the clinical findings support it."
              ]
            ],
            [
              "De-escalation",
              [
                "Narrow spectrum or stop unnecessary agents.",
                "Stop treatment if bacterial infection becomes unlikely."
              ]
            ],
            [
              "Escalation",
              [
                "Broaden for a clear reason, such as deterioration or confirmed resistance.",
                "Review culture results and address the source of infection."
              ]
            ],
            [
              "Dose optimization",
              [
                "Check kidney and liver function, weight, age and target exposure.",
                "For many β-lactams, time above the MIC matters.",
                "Monitor drug levels when indicated."
              ]
            ],
            [
              "IV-to-oral switch",
              [
                "Check clinical stability and reliable oral absorption.",
                "Choose an active oral drug that reaches the infection site.",
                "Count both routes in the total course."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Interventions, diagnostics and the antibiogram",
      "blocks": [
        {
          "headers": [
            "Intervention",
            "How it works"
          ],
          "rows": [
            [
              "Audit and feedback",
              [
                "The stewardship team reviews treatment that has already started.",
                "It advises on stopping, narrowing, route, dose or duration."
              ]
            ],
            [
              "Preauthorization",
              [
                "Obtain approval before starting a selected restricted agent.",
                "Use the emergency route for urgent treatment."
              ]
            ],
            [
              "Antibiotic timeout",
              [
                "At a planned review, reconsider the diagnosis, cultures, drug, dose, route and stop date."
              ]
            ],
            [
              "Local guidance",
              [
                "Use local recommendations for common syndromes and prophylaxis.",
                "Document indication and planned review in the order."
              ]
            ],
            [
              "Diagnostic stewardship",
              [
                "Collect a suitable specimen at the right time.",
                "Check for contamination or colonization before acting.",
                "Use rapid tests when results can change care."
              ]
            ]
          ]
        },
        {
          "title": "How to read an antibiogram",
          "points": [
            "An antibiogram summarizes the proportion of tested isolates susceptible to particular agents over a defined population and period. It helps guide empiric therapy when individual results are pending.",
            "Use the relevant ward, specimen group or patient population when enough data support stratification. An aggregate percentage can mask resistant subgroups and does not substitute for the individual isolate's susceptibility.",
            "Use representative eligible isolates and a consistent reporting method. Keep the period, site, isolate count and any sampling limitations visible."
          ]
        },
        {
          "headers": [
            "AWaRe group",
            "Role"
          ],
          "rows": [
            [
              "Access",
              [
                "Preferred options for many common infections when clinically appropriate.",
                "Keep these essential agents available."
              ]
            ],
            [
              "Watch",
              [
                "Give closer review to drugs with greater resistance concerns.",
                "Use for suitable indications and reassess promptly."
              ]
            ],
            [
              "Reserve",
              [
                "Keep selected options available for serious resistant infections when alternatives are unsuitable.",
                "Involve expert review."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Measure improvement and close the loop",
      "blocks": [
        {
          "headers": [
            "Measure",
            "How to read it"
          ],
          "rows": [
            [
              "Days of therapy (DOT)",
              [
                "One agent on one calendar day counts as one DOT, regardless of the number of doses.",
                "Two agents on that day count as two DOT."
              ]
            ],
            [
              "DOT rate",
              [
                "Divide DOT by the program’s patient-day or days-present denominator and multiply by 1,000.",
                "Use the same denominator when comparing periods."
              ]
            ],
            [
              "Defined daily dose (DDD)",
              [
                "Divide total amount used by the WHO standard adult maintenance dose for the main indication.",
                "Age, kidney function and patient mix can affect the measure."
              ]
            ],
            [
              "Process measures",
              [
                "Check documented indication, review timing, guideline concordance, oral switch and acceptance of recommendations."
              ]
            ],
            [
              "Outcomes",
              [
                "Track C. difficile, resistance, adverse effects and treatment outcomes.",
                "Check for treatment failure, delays or readmissions while use changes."
              ]
            ]
          ]
        },
        {
          "label": "Example of a stewardship audit",
          "flow": [
            [
              "Choose a problem",
              "A baseline review finds broad empiric therapy often continues after cultures are final."
            ],
            [
              "Change practice",
              "Attach a 48–72-hour review to the prescription and provide team feedback using ward antibiogram and individual cultures."
            ],
            [
              "Measure and respond",
              "Track targeted DOT, review completion, delays in appropriate treatment and outcomes. Report to teams and refine the intervention."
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
            "Revision point",
            "What to remember"
          ],
          "rows": [
            [
              "Prescribing choices",
              [
                "Confirm the indication. Then choose the drug, dose, route, timing and duration."
              ]
            ],
            [
              "Core elements",
              [
                "Leadership, accountability and pharmacy expertise.",
                "Action, tracking, reporting and education."
              ]
            ],
            [
              "Treatment review",
              [
                "Collect appropriate specimens and address the infection source.",
                "Start treatment promptly when indicated. Recheck at about 48–72 hours.",
                "Stop, narrow or adjust the treatment. Review route and duration."
              ]
            ],
            [
              "Two interventions",
              [
                "Audit and feedback reviews treatment after it starts.",
                "Preauthorization governs the start of selected drugs."
              ]
            ],
            [
              "Antibiogram and AWaRe",
              [
                "Use local susceptibility data to guide initial treatment.",
                "Access, Watch and Reserve guide stewardship priorities."
              ]
            ],
            [
              "DOT and DDD",
              [
                "DOT counts days of treatment with each agent.",
                "DDD measures amount used in standard adult-dose units."
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC, Core Elements of Hospital Antibiotic Stewardship Programs",
      "https://www.cdc.gov/antibiotic-use/hcp/core-elements/hospital.html"
    ],
    [
      "ICMR, Antimicrobial Stewardship Program Guideline",
      "https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/AMSP_0.pdf"
    ],
    [
      "WHO, AWaRe Classification of Antibiotics",
      "https://www.who.int/publications/i/item/B09489"
    ],
    [
      "IDSA and SHEA, Implementing an Antibiotic Stewardship Program",
      "https://www.idsociety.org/practice-guideline/implementing-an-ASP/"
    ]
  ]
};
