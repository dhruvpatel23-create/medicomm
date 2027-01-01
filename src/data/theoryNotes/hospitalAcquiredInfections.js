export default {
  "title": "Hospital-acquired infections",
  "widerTableLabels": true,
  "definition": [
    "A healthcare-associated infection (HAI) is acquired during healthcare and was neither present nor incubating when care began. It may first become apparent after discharge.",
    "Onset 48 hours after admission is a useful clinical clue. Surveillance uses specified calendar-day, procedure and device criteria."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "By source",
      "types": [
        [
          "Endogenous",
          "The patient's own flora enters a susceptible site"
        ],
        [
          "Exogenous",
          "The organism comes from another person, equipment or the environment"
        ]
      ]
    },
    {
      "group": "Major sites",
      "types": [
        [
          "CAUTI",
          "Urinary infection linked to an indwelling catheter"
        ],
        [
          "SSI",
          "Incision or operated organ/space"
        ],
        [
          "VAP",
          "Pneumonia after invasive ventilation"
        ],
        [
          "Bloodstream infection",
          "May be linked to a central line"
        ],
        [
          "Gastrointestinal infection",
          "Includes healthcare-associated C. difficile infection"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "HAI",
    "CAUTI",
    "SSI",
    "VAP",
    "CLABSI",
    "CRBSI",
    "Biofilm",
    "Colonization",
    "Source control",
    "Catheter-days"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Sources, transmission and risk",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/hai-device-sites.webp",
          "alt": "Foley catheter with closed drainage, abdominal wound and ventilated patient.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              16,
              49
            ],
            [
              49,
              50
            ],
            [
              82,
              43
            ]
          ],
          "labels": [
            "1. Indwelling urinary catheter and closed drainage",
            "2. Surgical incision and underlying tissues",
            "3. Invasive ventilation and aspiration risk"
          ],
          "caption": "Three important targets for hospital infection prevention."
        },
        {
          "label": "Chain of infection",
          "flow": [
            [
              "Agent and reservoir",
              "Organisms persist in patients, staff, shared devices, water or surfaces."
            ],
            [
              "Portal of exit",
              "Respiratory secretions, stool, blood or wound drainage carry organisms out."
            ],
            [
              "Transmission",
              "Direct and indirect contact, droplets, airborne particles and common vehicles can transmit infection. Vector spread is uncommon in routine hospital care."
            ],
            [
              "Portal of entry",
              "A wound, invasive device or exposed mucosal surface permits access."
            ],
            [
              "Susceptible host",
              "Extremes of age, severe illness, malnutrition, diabetes and immunosuppression increase risk."
            ]
          ]
        },
        {
          "title": "Why devices and antibiotics matter",
          "points": [
            "Devices bypass barriers. Microbes adhere and form a matrix-rich biofilm, which protects them from host clearance and can persist despite therapy.",
            "Broad-spectrum exposure disrupts colonization resistance and selects resistant flora or permits C. difficile overgrowth.",
            "Contaminated hands, shared equipment, inadequately reprocessed instruments, medications, water or food can introduce organisms. Clusters need IPC review."
          ]
        },
        {
          "headers": [
            "Organism group",
            "Examples"
          ],
          "rows": [
            [
              "Gram-positive",
              [
                "Staphylococcus aureus, including MRSA",
                "Coagulase-negative staphylococci",
                "Enterococci, including VRE",
                "Clostridioides difficile"
              ]
            ],
            [
              "Gram-negative",
              [
                "E. coli, Klebsiella, Enterobacter and Proteus",
                "Pseudomonas and Acinetobacter",
                "Actual organisms and resistance vary by unit and infection site."
              ]
            ],
            [
              "Fungi and viruses",
              [
                "Candida can cause device-related bloodstream infection.",
                "Norovirus, influenza and RSV can spread in healthcare facilities."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Catheter-associated urinary tract infection",
      "blocks": [
        {
          "label": "How CAUTI develops",
          "flow": [
            [
              "Barrier bypass",
              "The catheter bypasses urethral defenses and may impair bladder emptying."
            ],
            [
              "Entry",
              "Organisms ascend outside the catheter along the periurethral surface or inside the lumen through a contaminated connection or collection system."
            ],
            [
              "Persistence",
              "Biofilm accumulates with time. Proteus urease can promote encrustation and blockage."
            ],
            [
              "Disease",
              "Colonization can progress to symptomatic lower UTI, pyelonephritis or bacteremia."
            ]
          ]
        },
        {
          "title": "Risk factors and microbiology",
          "points": [
            "Duration is the main modifiable risk. Other risks include unnecessary insertion, breaks in aseptic technique, disconnection and obstruction.",
            "Older age, severe illness, female sex and diabetes increase risk. Long-term catheterization may give polymicrobial cultures.",
            "Common causes include E. coli, Klebsiella, Proteus, Pseudomonas and enterococci. Yeast often represents colonization."
          ]
        },
        {
          "label": "CAUTI: from symptoms to treatment",
          "flow": [
            [
              "Assess symptoms",
              "Look for new fever without another cause, flank or pelvic pain, or urinary symptoms after removal. Cloudy urine, odor, pyuria and growth alone are insufficient."
            ],
            [
              "Collect urine",
              "Use a disinfected sampling port or a newly placed catheter when replacement is needed. Collect before treatment when feasible. Use blood cultures if systemic infection is suspected."
            ],
            [
              "Check urinalysis and culture",
              "Look for white cells, the organism and its count. Interpret together with symptoms and the collection method. A drainage-bag specimen is unsuitable for culture."
            ],
            [
              "Check susceptibility",
              "Use the isolate and susceptibility report to narrow treatment. Reassess if results do not fit the clinical picture."
            ]
          ]
        },
        {
          "title": "Clinical diagnosis and surveillance",
          "points": [
            "For adult NHSN surveillance, an eligible indwelling catheter is present for more than two consecutive inpatient days and is in place on the event day or the preceding day.",
            "A surveillance culture identifies no more than two species, with at least one bacterium at 10⁵ CFU/mL or more, plus qualifying clinical criteria. Clinical diagnosis can use lower counts in a genuinely symptomatic patient."
          ]
        },
        {
          "title": "Prevention and management",
          "points": [
            "Use a valid indication, trained staff, aseptic insertion and the smallest suitable diameter. Secure the catheter and maintain a closed, unobstructed system with the bag below the bladder and off the floor.",
            "Perform routine hygiene and review removal daily. Do not give routine prophylactic antibiotics or treat asymptomatic bacteriuria solely because a catheter is present. Separate indications apply in pregnancy and before selected invasive urologic procedures.",
            "Remove an unnecessary catheter. If an adult catheter has been in place over two weeks at infection onset and remains indicated, replace it and culture urine from the new catheter when feasible. Choose and narrow antibiotics using severity, local resistance and susceptibility results."
          ]
        },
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
                "Urine from appropriate sampling port or clean-catch specimen as clinically appropriate; blood cultures with systemic illness."
              ],
              [
                "Symptoms and context matter; pyuria alone cannot establish infection."
              ]
            ],
            [
              "2. Microscopy",
              [
                "Urine microscopy may show bacteria and leukocytes."
              ],
              [
                "Supportive, not organism-specific."
              ]
            ],
            [
              "3. Culture media",
              [
                "Clinical quantitative urine culture uses CLED, chromogenic urine agar, blood agar or MacConkey according to laboratory practice. E. coli typically pink on MacConkey, and lactose fermenters yellow on CLED."
              ],
              [
                "Count and clinical significance depend on collection and symptoms."
              ]
            ],
            [
              "4. Identification and susceptibility",
              [
                "Validated biochemical or automated ID and AST for significant isolates."
              ],
              [
                "Guide targeted treatment; avoid treating asymptomatic bacteriuria outside indications."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Surgical site infection",
      "blocks": [
        {
          "headers": [
            "SSI depth",
            "Tissue involved",
            "What to look for"
          ],
          "rows": [
            [
              "Superficial",
              [
                "Skin and subcutaneous tissue"
              ],
              [
                "Local pain, redness or swelling",
                "Pus from the incision"
              ]
            ],
            [
              "Deep",
              [
                "Fascia or muscle"
              ],
              [
                "Deep pain or pus",
                "Wound separation or abscess"
              ]
            ],
            [
              "Organ/space",
              [
                "Operated organ or space below the incision"
              ],
              [
                "Infected fluid",
                "Collection on imaging or infection seen at operation"
              ]
            ]
          ]
        },
        {
          "title": "Risk factors, microbiology and timing",
          "points": [
            "Patient factors include diabetes, smoking, obesity, malnutrition and immunosuppression. Operative factors include contamination, prolonged surgery, hypothermia, devitalized tissue, implants and poorly timed prophylaxis.",
            "Clean operations often involve skin flora such as S. aureus. Bowel operations can involve enteric Gram-negative bacteria and anaerobes. Coagulase-negative staphylococci can be important with implants.",
            "NHSN monitors superficial SSI for 30 days and deep or organ/space SSI for 30 or 90 days according to procedure. Include post-discharge surveillance."
          ]
        },
        {
          "label": "SSI: assess depth, sample and confirm",
          "flow": [
            [
              "Assess depth",
              "Inspect the incision. Use imaging for a suspected deep collection. Get urgent surgical review for fascial disruption, instability or rapidly progressive infection."
            ],
            [
              "Collect a deep sample",
              "Use an aspirate, fresh pus or tissue when possible. A deep sample is more informative than a surface swab. Request anaerobic testing where indicated."
            ],
            [
              "Identify and target",
              "Gram stain may show inflammatory cells or organisms. Culture and susceptibility guide treatment. Take blood cultures for suspected systemic infection."
            ]
          ]
        },
        {
          "title": "Prevention bundle",
          "points": [
            "Before surgery, optimize relevant risks and use appropriate antisepsis. Clip hair only when removal is necessary. Time indicated antimicrobial prophylaxis so effective levels are present at incision.",
            "In theatre, maintain asepsis, handle tissue carefully, correct temperature and glucose as appropriate, and redose based on procedure and blood loss. Prophylaxis is generally discontinued at closure.",
            "Afterward, provide aseptic wound care and assess pain, drainage, dehiscence and fever."
          ]
        },
        {
          "label": "Surgical source control",
          "flow": [
            [
              "Choose approach and urgency",
              "Open an affected superficial incision for purulence when appropriate. Evaluate deep infection or organ-space collection for image-guided drainage or operation."
            ],
            [
              "Drain and debride",
              "Release purulence, obtain a deep sample and remove devitalized tissue as indicated. Assess fascia, foreign material and nearby structures before extending the intervention."
            ],
            [
              "Check the endpoint and provide aftercare",
              "Confirm adequate drainage and viable tissue. Manage the wound and drain, reassess for residual infection and give targeted antimicrobials when warranted."
            ]
          ]
        },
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
                "Deep aspirate, viable-edge tissue or operative material; blood cultures for systemic disease."
              ],
              [
                "Superficial swabs can reflect colonization."
              ]
            ],
            [
              "2. Microscopy",
              [
                "Gram stain assesses organisms and inflammatory cells."
              ],
              [
                "Guide early clinical interpretation."
              ]
            ],
            [
              "3. Culture media",
              [
                "Blood agar, MacConkey agar and appropriate clinical anaerobic culture system according to site."
              ],
              [
                "Identify clinically significant organisms and assess polymicrobial infection."
              ]
            ],
            [
              "4. Identification and susceptibility",
              [
                "Validated ID and AST; correlate with surgical findings."
              ],
              [
                "Guide targeted therapy and source control."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Ventilator-associated pneumonia",
      "blocks": [
        {
          "label": "How VAP develops",
          "flow": [
            [
              "Barrier loss",
              "An endotracheal tube bypasses upper airway defenses and impairs clearance."
            ],
            [
              "Microaspiration",
              "Secretions can pass around the cuff. Biofilm on the tube can contribute organisms."
            ],
            [
              "Recognize the syndrome",
              "VAP usually develops more than 48 hours after intubation. New infiltrate with fever, purulent secretions, abnormal leukocyte count or deteriorating oxygenation supports suspicion."
            ],
            [
              "Consider mimics",
              "Atelectasis, pulmonary edema, ARDS and aspiration pneumonitis can resemble infection."
            ]
          ]
        },
        {
          "label": "VAP: respiratory sample and interpretation",
          "flow": [
            [
              "Collect a lower respiratory sample",
              "An endotracheal aspirate is usually the first sample in a ventilated adult. Use invasive sampling selectively. Collect before antibiotics when feasible without delaying urgent treatment."
            ],
            [
              "Read the Gram stain",
              "Look for inflammatory cells and bacterial forms. Organisms in an airway sample can represent colonization."
            ],
            [
              "Review culture and susceptibility",
              "Potential causes include Pseudomonas, Klebsiella, Acinetobacter, other enteric Gram-negative bacteria and S. aureus including MRSA. Local resistance guides initial therapy and the individual result guides narrowing."
            ],
            [
              "Check blood cultures if indicated",
              "A bloodstream isolate can support the airway finding or point to another infection source. Interpret it with imaging and the clinical course."
            ]
          ]
        },
        {
          "title": "VAP prevention and management",
          "points": [
            "Reduce unnecessary invasive ventilation and reintubation. Minimize sedation and assess readiness to wean. Elevate the head of bed 30–45° when appropriate and mobilize as feasible.",
            "Provide oral care with toothbrushing. Routine chlorhexidine oral care is generally avoided for adult VAP prevention. Consider subglottic secretion drainage for selected prolonged ventilation.",
            "Avoid routine circuit changes when equipment is working and clean. Drain condensate away from the patient. Assess aspiration risk and maintain clear airway-care responsibilities.",
            "Treat suspected serious infection according to severity and local resistance, then narrow with cultures and reassess. Many improving adults receive about seven days, individualized to response and complications. VAE surveillance uses separate criteria."
          ]
        },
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
                "Endotracheal aspirate or BAL when indicated; blood cultures in severe infection."
              ],
              [
                "Assess specimen quality and distinguish colonization."
              ]
            ],
            [
              "2. Direct microscopy",
              [
                "Gram stain with inflammatory cells and organism morphology."
              ],
              [
                "Presumptive support; correlate with imaging and clinical features."
              ]
            ],
            [
              "3. Culture media",
              [
                "Blood, chocolate or MacConkey agar according to lab protocol."
              ],
              [
                "Recover relevant organisms and interpret quantity by sample and local criteria."
              ]
            ],
            [
              "4. Identification and AST",
              [
                "Validated species ID and resistance testing."
              ],
              [
                "Guide narrowing therapy."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Central-line infection and surveillance",
      "blocks": [
        {
          "headers": [
            "Concept",
            "What it means or what to do"
          ],
          "rows": [
            [
              "CLABSI",
              [
                "Surveillance definition linking a qualifying bloodstream infection to a central line.",
                "The definition excludes an eligible secondary source."
              ]
            ],
            [
              "CRBSI",
              [
                "Clinical diagnosis that the catheter is the source.",
                "Paired line and peripheral cultures can support it, for example when the line sample becomes positive earlier."
              ]
            ],
            [
              "How infection starts",
              [
                "Skin organisms can track along the catheter.",
                "The hub can become contaminated.",
                "Distant infection or contaminated infusate is less common."
              ]
            ],
            [
              "How to prevent it",
              [
                "Use sterile barriers and appropriate skin antisepsis at insertion.",
                "Disinfect the hub and maintain the dressing.",
                "Review daily whether the line is needed."
              ]
            ],
            [
              "How to monitor it",
              [
                "Report device infections per 1,000 relevant device-days.",
                "A simple SSI rate uses 100 operations as the denominator.",
                "Review clusters, organisms and ward practices."
              ]
            ]
          ]
        },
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
                "Paired peripheral and line blood cultures with appropriate lab technique; catheter tip culture if removed and indicated."
              ],
              [
                "Assess bloodstream infection and possible catheter source."
              ]
            ],
            [
              "2. Culture",
              [
                "Automated blood culture bottles with subsequent clinical identification and AST."
              ],
              [
                "Differential time to positivity can support catheter-related infection."
              ]
            ],
            [
              "3. Interpretation",
              [
                "Compare organisms, clinical course and catheter findings."
              ],
              [
                "Distinguish contamination, colonization and true bloodstream infection."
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
            "Revision point",
            "What to remember"
          ],
          "rows": [
            [
              "HAI",
              [
                "Identify the source, route of spread and entry point.",
                "Interrupt transmission and track outcomes."
              ]
            ],
            [
              "CAUTI management",
              [
                "Confirm symptoms and collect urine from the sampling port or a new catheter.",
                "Remove or replace the catheter if indicated. Target treatment to the cause."
              ]
            ],
            [
              "SSI surgery and management",
              [
                "Identify the depth and obtain a deep specimen.",
                "Drain pus or remove dead tissue when needed. Provide wound care and targeted treatment."
              ]
            ],
            [
              "VAP management",
              [
                "Check for a new infiltrate and worsening breathing.",
                "Collect a lower respiratory sample. Review and narrow treatment when results come back."
              ]
            ],
            [
              "Central-line infections",
              [
                "CLABSI is a surveillance classification.",
                "CRBSI requires evidence that the catheter is the source."
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC, NHSN Patient Safety Component Manual",
      "https://www.cdc.gov/nhsn/PDFs/pscManual/pscManual_current.pdf"
    ],
    [
      "SHEA, Prevention of VAP and VAE",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10903147/"
    ],
    [
      "SHEA, Prevention of Surgical Site Infection",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10867741/"
    ],
    [
      "ATS/IDSA, HAP and VAP",
      "https://www.idsociety.org/practice-guideline/hap_vap/"
    ],
    [
      "IDSA, Adult CAUTI",
      "https://www.auanet.org/documents/Guidelines/PDF/clinical-guidance/UTI-in-Adults.pdf"
    ]
  ]
};
