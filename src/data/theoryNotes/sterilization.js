export default {
  "title": "Sterilization",
  "widerTableLabels": true,
  "definition": [
    "Sterilization is a validated process that destroys or removes all forms of viable microbial life, including bacterial spores.",
    "Cleaning removes soil and reduces bioburden. Disinfection inactivates many or all pathogenic organisms on objects depending on its level. Antisepsis is the use of appropriate agents on living tissue."
  ],
  "classificationStyle": "flowchart",
  "classification": [
    {
      "group": "By risk: Spaulding classification",
      "types": [
        [
          "Critical",
          "Enters sterile tissue or vessels, requiring sterilization"
        ],
        [
          "Semicritical",
          "Touches mucous membranes or nonintact skin, requiring at least high-level disinfection"
        ],
        [
          "Noncritical",
          "Touches intact skin, requiring cleaning and appropriate low-level disinfection"
        ]
      ]
    },
    {
      "group": "By mechanism",
      "types": [
        [
          "Heat",
          "Steam and dry heat"
        ],
        [
          "Filtration",
          "Physical removal"
        ],
        [
          "Radiation",
          "Ionizing or nonionizing methods"
        ],
        [
          "Chemical",
          "Low-temperature sterilants and disinfectants"
        ]
      ]
    }
  ],
  "highlightTerms": [
    "Sterilization",
    "Spaulding",
    "Autoclave",
    "Saturated steam",
    "Bowie–Dick",
    "Biological indicator",
    "Hydrogen peroxide",
    "Plasma",
    "CSSD"
  ],
  "sections": [
    {
      "id": "section-1",
      "title": "Select the required endpoint",
      "blocks": [
        {
          "headers": [
            "Process",
            "What it does",
            "Common use"
          ],
          "rows": [
            [
              "Cleaning",
              [
                "Removes dirt and organic material.",
                "Lowers the number of microbes on an item."
              ],
              [
                "Clean before disinfection or sterilization."
              ]
            ],
            [
              "High-level disinfection",
              [
                "Inactivates vegetative bacteria, mycobacteria, fungi and viruses.",
                "Some bacterial spores can survive."
              ],
              [
                "Compatible semicritical items when sterilization is infeasible."
              ]
            ],
            [
              "Intermediate-level",
              [
                "Inactivates mycobacteria and many other organisms.",
                "Bacterial spores can survive."
              ],
              [
                "Surfaces requiring a product with the relevant claim."
              ]
            ],
            [
              "Low-level disinfection",
              [
                "Inactivates many vegetative bacteria and some fungi and viruses."
              ],
              [
                "Noncritical contact surfaces."
              ]
            ],
            [
              "Sterilization",
              [
                "Inactivates or removes all viable microorganisms, including spores, under validated conditions."
              ],
              [
                "Critical instruments.",
                "Prefer steam when the device can tolerate it."
              ]
            ]
          ]
        },
        {
          "headers": [
            "Device group",
            "Contact and processing"
          ],
          "rows": [
            [
              "Critical",
              [
                "Enters sterile tissue or vessels, for example surgical instruments.",
                "Sterilize with a compatible method."
              ]
            ],
            [
              "Semicritical",
              [
                "Touches mucosa or damaged skin, for example a flexible endoscope.",
                "Clean thoroughly and use at least high-level disinfection."
              ]
            ],
            [
              "Noncritical",
              [
                "Touches intact skin, for example a blood pressure cuff.",
                "Clean and use a suitable surface disinfectant."
              ]
            ]
          ]
        },
        {
          "title": "What changes effectiveness",
          "points": [
            "Initial bioburden, organic soil, biofilm, microorganism resistance, chemical concentration, contact time, temperature, steam quality and access to every surface.",
            "A material's heat tolerance, moisture tolerance, lumen dimensions, packaging and manufacturer instructions govern the process choice.",
            "Prions require specialized protocols, beyond routine sterilization classifications."
          ]
        }
      ]
    },
    {
      "id": "section-2",
      "title": "Physical methods",
      "blocks": [
        {
          "headers": [
            "Method",
            "How it works and where it is used",
            "Main limit"
          ],
          "rows": [
            [
              "Dry heat",
              [
                "Hot air causes oxidative damage.",
                "Use for compatible glass, metal, powders or oils.",
                "Examples: 160°C for 120 min or 170°C for 60 min of exposure."
              ],
              [
                "Heat penetrates more slowly than steam."
              ]
            ],
            [
              "Flame or incineration",
              [
                "Direct heat kills organisms or destroys material.",
                "Flaming is a classical laboratory example.",
                "Incineration destroys specified waste in authorized facilities."
              ],
              [
                "Incineration destroys the article."
              ]
            ],
            [
              "Moist heat below boiling",
              [
                "Pasteurization lowers the number of pathogens in suitable liquids.",
                "Fractional heating and inspissation are classical specialized methods."
              ],
              [
                "Pasteurization and boiling do not reliably kill spores."
              ]
            ],
            [
              "Steam under pressure",
              [
                "Saturated steam condenses and rapidly transfers heat.",
                "Use for compatible surgical instruments."
              ],
              [
                "Steam must reach all surfaces."
              ]
            ],
            [
              "Filtration",
              [
                "A validated membrane removes organisms from heat-sensitive liquids.",
                "HEPA filtration removes particles from air."
              ],
              [
                "Filter retention varies. Ordinary bacterial filters can let some viruses or soluble material pass."
              ]
            ],
            [
              "Ionizing radiation",
              [
                "Gamma rays or electron beams damage nucleic acids.",
                "Used for industrial processing of compatible packaged devices."
              ],
              [
                "Dose and penetration must be validated."
              ]
            ],
            [
              "UV-C and drying",
              [
                "UV-C can damage nucleic acids at exposed sites.",
                "Drying limits growth by reducing available water."
              ],
              [
                "UV-C has line-of-sight and penetration limits.",
                "Neither is a dependable device sterilization method."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-3",
      "title": "Steam sterilizer or autoclave",
      "blocks": [
        {
          "image": "/theory-notes/microbiology/autoclave-and-plasma.webp",
          "alt": "A steam sterilizer with wrapped instrument trays and a low-temperature hydrogen peroxide plasma unit.",
          "width": 1536,
          "height": 1024,
          "markers": [
            [
              24,
              50
            ],
            [
              75,
              48
            ]
          ],
          "labels": [
            "1. Steam chamber and wrapped load",
            "2. Low-temperature chamber and compatible device"
          ],
          "caption": "Cutaway views of sealed chambers compare steam processing with hydrogen peroxide gas plasma. The violet glow illustrates the plasma phase."
        },
        {
          "title": "Principle and components",
          "points": [
            "In a sealed chamber, higher pressure raises the saturation temperature of steam. Pressure is a means to achieve the temperature. Condensing saturated steam delivers latent heat to the load.",
            "Principal components include an insulated chamber, door and interlock, steam supply, air removal and drain, temperature/pressure sensors and cycle controls.",
            "Trapped air prevents direct steam contact. Gravity displacement expels air through the drain. Prevacuum removes air before steam admission and improves access to suitable wrapped or porous loads."
          ]
        },
        {
          "label": "Autoclave cycle and release",
          "flow": [
            [
              "Clean, inspect and prepare",
              "Disassemble or position instruments according to instructions. Use compatible packaging, working channels and load arrangement so sterilant can reach all surfaces."
            ],
            [
              "Remove air and heat",
              "Air removal and steam admission bring the load to its validated exposure condition."
            ],
            [
              "Expose",
              "Hold the selected saturated-steam condition for the validated time. Exposure time differs from total cycle duration."
            ],
            [
              "Exhaust and dry",
              "Safely release pressure and dry the load. Check pack integrity and allow approved cooling and handling."
            ],
            [
              "Release with evidence",
              "Review mechanical record, chemical indicators and biological results as required. Hold or recall affected loads according to protocol if monitoring fails."
            ]
          ]
        },
        {
          "title": "Example steam cycles for wrapped instruments",
          "points": [
            "The gravity cycle uses gravity displacement to remove air. The prevacuum cycle uses a vacuum.",
            "Exposure time is how long the load stays at the listed temperature. Drying comes afterward."
          ]
        },
        {
          "headers": [
            "Cycle",
            "Temperature",
            "Exposure time"
          ],
          "rows": [
            [
              "Gravity cycle",
              "121°C",
              "30 min"
            ],
            [
              "Prevacuum",
              "132°C",
              "4 min"
            ]
          ]
        },
        {
          "title": "How to use these figures",
          "points": [
            "At 121°C, saturated steam is at about 15 psi above atmospheric pressure. That pressure is an operating condition rather than a separate cycle.",
            "The commonly taught 15–20 minutes at 121°C applies only to specified suitable loads. For wrapped instruments, use the validated cycle for the equipment, load and packaging.",
            "Steam can damage items that are sensitive to heat or moisture. Use a suitable alternative for oils and powders, and a dedicated validated cycle for liquid loads."
          ]
        }
      ]
    },
    {
      "id": "section-4",
      "title": "Sterilization monitoring",
      "blocks": [
        {
          "title": "How validation differs from a load check",
          "points": [
            "A D-value is the time at specified conditions to reduce a defined microbial population by 90%, or one log. The z-value is the temperature change required to shift a thermal D-value by a factor of ten.",
            "A sterility assurance level of 10⁻⁶ denotes an estimated probability of no more than one viable microorganism occurring on an item per million processed items under the validated conditions.",
            "Validation establishes repeatable performance for defined devices and loads. Routine indicators check aspects of an individual cycle against the validated process."
          ]
        },
        {
          "headers": [
            "Monitor",
            "What it checks",
            "What to do"
          ],
          "rows": [
            [
              "Physical record",
              [
                "Time, temperature and pressure for the cycle."
              ],
              [
                "Review every load.",
                "Investigate departures from the validated cycle."
              ]
            ],
            [
              "Chemical indicator",
              [
                "Exposure to specified conditions inside or outside a pack."
              ],
              [
                "Use external indicators to distinguish processed packs.",
                "Check an internal indicator for conditions inside the pack.",
                "Color change alone does not prove sterility."
              ]
            ],
            [
              "Bowie–Dick",
              [
                "Air removal and steam penetration in an empty dynamic-air-removal sterilizer."
              ],
              [
                "Usually run daily before the first load, according to protocol.",
                "Investigate failure before using the unit."
              ]
            ],
            [
              "Biological indicator",
              [
                "Whether resistant test spores survive.",
                "Geobacillus stearothermophilus is used for steam and compatible peroxide systems.",
                "Bacillus atrophaeus is used for dry heat and ethylene oxide."
              ],
              [
                "Use the correct indicator for the process.",
                "Investigate a positive result and trace affected loads."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-5",
      "title": "Chemical methods and hydrogen peroxide gas plasma",
      "blocks": [
        {
          "label": "Gas-plasma process",
          "flow": [
            [
              "Prepare a compatible dry load",
              "Clean, rinse and dry the device. Select compatible synthetic packaging and verify restrictions for lumens, materials and load size."
            ],
            [
              "Evacuate and admit sterilant",
              "A vacuum is generated and hydrogen peroxide vapor is introduced. Vapor contacts accessible surfaces and causes oxidative microbial damage."
            ],
            [
              "Plasma and removal",
              "In gas-plasma systems, an energy field produces reactive species and helps break down residual peroxide. Final removal and ventilation are part of the validated cycle."
            ],
            [
              "Verify and release",
              "Review process and packaging integrity with compatible indicators. Systems operate at low temperature and typically do not require prolonged aeration."
            ]
          ]
        },
        {
          "headers": [
            "Method",
            "When it helps and what to check"
          ],
          "rows": [
            [
              "Peroxide gas plasma",
              [
                "Low-temperature method for compatible heat-sensitive devices.",
                "Excludes liquids, paper and other cellulose materials.",
                "Check the manufacturer’s limits for narrow or long channels."
              ]
            ],
            [
              "Vaporized peroxide",
              [
                "Low-temperature method. Some models operate without a plasma phase.",
                "Check packaging and device restrictions for the model."
              ]
            ],
            [
              "Ethylene oxide",
              [
                "Penetrates compatible packs and some complex devices.",
                "Requires aeration and occupational exposure controls."
              ]
            ],
            [
              "Liquid chemical processing",
              [
                "Used for compatible immersed devices in validated systems.",
                "Liquid-processed items usually lack the storage protection of a sealed sterile pack."
              ]
            ],
            [
              "Disinfectants and antiseptics",
              [
                "Select the product for the device, surface or living tissue.",
                "Follow the approved concentration and contact time."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "section-6",
      "title": "Central Sterile Supply Department",
      "blocks": [
        {
          "label": "Unidirectional CSSD workflow",
          "flow": [
            [
              "Receive and decontaminate",
              "Transport soiled items in contained carts. Clean them in the designated dirty zone."
            ],
            [
              "Inspect and assemble",
              "Check cleanliness, function, damage and completeness in a clean zone."
            ],
            [
              "Package and label",
              "Use the correct barrier system, identifiers and internal indicators."
            ],
            [
              "Sterilize and monitor",
              "Select the compatible process, document the load and assess release criteria."
            ],
            [
              "Store and issue",
              "Use clean, dry protected storage and traceable distribution. If a sterile barrier becomes wet, torn or contaminated, reprocess according to policy."
            ]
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
            "Revision point",
            "What to remember"
          ],
          "rows": [
            [
              "Three endpoints",
              [
                "Cleaning removes soil.",
                "Disinfection inactivates microbes to the required level.",
                "Sterilization includes bacterial spores."
              ]
            ],
            [
              "Autoclave",
              [
                "Remove air so saturated steam reaches the load.",
                "Hold the validated conditions, then dry and check the load before release."
              ]
            ],
            [
              "Test spores",
              [
                "G. stearothermophilus: steam and compatible peroxide systems.",
                "B. atrophaeus: dry heat and ethylene oxide."
              ]
            ],
            [
              "Bowie–Dick",
              [
                "Checks air removal and steam penetration."
              ]
            ],
            [
              "Peroxide plasma",
              [
                "Use a dry, compatible load and suitable synthetic packaging.",
                "Check the device’s channel size against the validated limits."
              ]
            ],
            [
              "CSSD",
              [
                "Receive and clean dirty items.",
                "Inspect, pack and sterilize.",
                "Release, store and issue the packs safely."
              ]
            ]
          ]
        }
      ]
    }
  ],
  "sources": [
    [
      "CDC, Disinfection and Sterilization Guideline",
      "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/index.html"
    ],
    [
      "CDC, Steam Sterilization",
      "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/steam-sterilization.html"
    ],
    [
      "CDC, Steam Cycle Times for Wrapped Instruments",
      "https://www.cdc.gov/infection-control/hcp/disinfection-and-sterilization/steam-sterilization-cycle-times.html"
    ],
    [
      "CDC, Sterilizing Practices and Monitoring",
      "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/sterilizing-practices.html"
    ],
    [
      "CDC, Comparison of Sterilization Technologies",
      "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/sterilization-advantages-disadvantages.html"
    ]
  ]
};
