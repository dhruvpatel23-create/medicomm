import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Cytology",
  definition: [
    "Cytology is microscopic examination of individual cells or cell groups to assess inflammation, infection, reactive change, premalignant lesions and malignancy.",
    "Fine-needle aspiration cytology (FNAC) obtains cells through a needle; exfoliative cytology examines spontaneously shed or mechanically collected cells.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Collection method",
      types: [
        ["Aspiration cytology", "FNAC from palpable or image-guided lesions."],
        [
          "Exfoliative cytology",
          "Spontaneous shedding into fluids/sputum/urine; induced scraping, brushing or washing.",
        ],
        ["Imprint / touch cytology", "Cells transferred from fresh tissue surface."],
        ["Liquid-based cytology", "Cells collected into preservative and processed as thin-layer preparation."],
      ],
    },
    {
      group: "Use",
      types: [
        ["Screening", "Cervical cytology detects precancerous epithelial changes."],
        ["Diagnostic", "Mass or fluid assessment including cancer, infection and inflammation."],
        [
          "Ancillary studies",
          "Cell block, immunocytochemistry, flow cytometry, microbiology or molecular testing when indicated.",
        ],
      ],
    },
  ],
  highlightTerms: [
    "FNAC",
    "fine needle",
    "exfoliative cytology",
    "Papanicolaou",
    "May–Grünwald–Giemsa",
    "cell block",
    "adequacy",
    "nuclear pleomorphism",
    "hyperchromasia",
    "nuclear-cytoplasmic ratio",
    "Bethesda",
    "ASC-US",
    "ASC-H",
    "LSIL",
    "HSIL",
    "AGC",
    "AIS",
  ],
  sections: [
    {
      id: "fnac",
      title: "FNAC :- principle, indications and procedure",
      blocks: [
        points(
          "Principle",
          "A narrow needle dislodges and aspirates cells into hub/needle, with suction or capillary technique; smears show individual cells and clusters.",
          "Common sites :- thyroid, breast, lymph nodes, salivary glands, superficial soft tissue; image-guided deep masses.",
          "Useful for triage of cystic/solid masses, inflammatory lesions, recurrence or metastasis and selecting further tests.",
        ),
        flow(
          "FNAC sequence",
          [
            "Clinical and imaging assessment",
            "Confirm lesion and indication, identity, consent and relevant anticoagulant/bleeding history; choose palpation or ultrasound/CT guidance.",
          ],
          [
            "Aseptic sampling",
            "Fine needle (commonly 22–25 gauge, site dependent); local anaesthesia when appropriate. Enter lesion while avoiding vessels and adjacent vital structures.",
          ],
          [
            "Obtain representative cells",
            "Several gentle passes with suction or capillary technique; release suction before removal; sample viable solid areas.",
          ],
          [
            "Prepare material immediately",
            "Express onto labelled slides; gently spread without crushing. Prepare both air-dried and wet-fixed smears as needed; rinse for cell block or ancillary tests.",
          ],
          [
            "Stain and assess adequacy",
            "Air-dried Romanowsky (MGG/Diff-Quik); wet-fixed Papanicolaou/H&E. Rapid on-site evaluation where available; repeat sampling if insufficient.",
          ],
          [
            "Interpret and report",
            "Assess background, cellularity, morphology, architecture and clinical/radiological findings; category and recommendation for correlation/core biopsy when needed.",
          ],
        ),
        illustration(
          "cytology-techniques",
          "Cytological teaching comparison of thyroid aspirate and cervical exfoliative smear.",
          [
            "1. FNAC :- benign follicular cell group with colloid.",
            "2. Cervical cytology :- epithelial cells with atypical nuclear features requiring diagnostic interpretation.",
          ],
          1536,
          1024,
          [
            [25, 48],
            [75, 49],
          ],
        ),
        table(
          ["Preparation", "Use"],
          [
            [
              "Wet fixation (95% ethanol)",
              "Immediate immersion/spray fixation for Pap or H&E; preserves nuclear detail.",
            ],
            [
              "Air-dried smears",
              "Romanowsky stains (MGG, Diff-Quik); cytoplasm, background, lymphoid and haematologic features.",
            ],
            ["Cell block", "Sediment/clot processed into paraffin sections; architecture and immunostains."],
            [
              "Fresh material in appropriate medium",
              "Flow cytometry for suspected lymphoma; sterile sampling for microbiology; molecular studies per laboratory protocol.",
            ],
          ],
        ),
        points(
          "Advantages",
          "Rapid, minimally invasive, relatively inexpensive; outpatient procedure for many superficial lesions, repeated sampling possible.",
          "Useful for benign/malignant triage, metastatic disease and image-guided inaccessible lesions.",
        ),
        points(
          "Limitations and complications",
          "Sampling error, inadequate/nonrepresentative sample, haemorrhage or crush artefact; interpretation needs expertise.",
          "Cannot reliably assess invasion or whole-lesion architecture (e.g. follicular thyroid adenoma vs carcinoma; some fibroepithelial breast lesions); core/excision often needed.",
          "Pain, bruising, bleeding, infection uncommon; site-specific complications e.g. pneumothorax in deep lung sampling.",
          "Avoid needle aspiration of suspected vascular lesion until assessed; correct significant bleeding risk according to procedure.",
        ),
      ],
    },
    {
      id: "exfoliative",
      title: "Exfoliative cytology :- types, sampling and stains",
      blocks: [
        table(
          ["Specimen", "Collection / application"],
          [
            [
              "Cervical",
              "Transformation-zone sampling with brush/spatula; conventional smear or liquid-based cytology, high-risk HPV testing according to screening programme.",
            ],
            [
              "Urine",
              "Fresh voided or instrumented urine; high-grade urothelial carcinoma assessment; low-grade tumours less sensitively detected.",
            ],
            [
              "Sputum / bronchial wash / brush",
              "Respiratory epithelial cells and inflammatory background; bronchoscopy sampling where indicated.",
            ],
            [
              "Pleural, ascitic, pericardial fluid",
              "Fresh fluid; centrifuge/cytocentrifuge, smears and cell block, assess malignant cells and reactive mesothelial cells.",
            ],
            [
              "CSF",
              "Prompt processing due to rapid cell degeneration; cytospin and ancillary tests for infection/malignancy.",
            ],
            [
              "Brushings/scrapings",
              "Biliary/cervical/oral or other mucosal sampling; targeted lesion and clinical correlation.",
            ],
          ],
        ),
        flow(
          "Method :- cervical exfoliative cytology",
          [
            "Collect transformation-zone cells",
            "Visualise cervix; sample squamocolumnar junction and endocervical component using appropriate device.",
          ],
          [
            "Fix / process",
            "Conventional smear immediately wet-fixed in ethanol or transfer brush material to liquid-based preservative.",
          ],
          [
            "Papanicolaou stain",
            "Haematoxylin nuclear stain plus orange G and EA cytoplasmic stains; facilitates nuclear and maturation detail.",
          ],
          [
            "Screen and report",
            "Assess adequacy, inflammation and epithelial abnormalities using Bethesda system; triage with HPV testing/colposcopy per guideline.",
          ],
        ),
        table(
          ["Cytological feature", "Possible implication"],
          [
            ["Nuclear enlargement / increased N:C ratio", "Atypia; evaluate context and maturation."],
            ["Pleomorphism and irregular nuclear membrane", "Dysplastic or malignant features when concordant."],
            [
              "Hyperchromasia / coarse chromatin",
              "Abnormal nuclear chromatin; distinguish degeneration/reactive changes.",
            ],
            [
              "Prominent nucleoli / abnormal mitoses",
              "May support malignancy but reactive cells may have nucleoli.",
            ],
            [
              "Loss of cohesion, disordered clusters, necrotic background",
              "Supports malignant process depending on specimen and tumour type.",
            ],
          ],
        ),
        points(
          "Limitations",
          "Cannot establish tissue invasion from cell morphology alone; negative cytology does not exclude disease when suspicion persists.",
          "Degeneration, poor fixation, scant cells, inflammation and reactive atypia affect accuracy. Repeat/core biopsy or tissue histology when indicated.",
        ),
      ],
    },
    {
      id: "bethesda",
      title: "Cervical cytology :- Bethesda reporting categories",
      blocks: [
        table(
          ["Category", "Meaning"],
          [
            ["NILM", "Negative for intraepithelial lesion or malignancy; may report organisms/reactive changes."],
            ["ASC-US", "Atypical squamous cells of undetermined significance."],
            ["ASC-H", "Atypical squamous cells, cannot exclude HSIL."],
            ["LSIL", "Low-grade squamous intraepithelial lesion; HPV-associated changes/CIN1 correlate."],
            ["HSIL", "High-grade squamous intraepithelial lesion; CIN2/3 correlate; higher progression risk."],
            [
              "Squamous cell carcinoma",
              "Cytology suspicious/diagnostic of malignant squamous cells; tissue assessment for invasion.",
            ],
            [
              "AGC / AIS / adenocarcinoma",
              "Atypical glandular cells, adenocarcinoma in situ or malignant glandular cells.",
            ],
            [
              "Unsatisfactory",
              "Inadequate cellularity or obscuring factors; repeat according to clinical guidance.",
            ],
          ],
        ),
        points(
          "Interpretation",
          "Screening result guides further evaluation; biopsy confirms histologic grade/invasion. Primary HPV testing is preferred in many current programmes; screening ages and intervals follow local guidance.",
          "Thyroid FNAC uses its own Bethesda reporting categories (nondiagnostic, benign, atypia, follicular neoplasm, suspicious for malignancy, malignant). Do not apply cervical categories to thyroid aspirates.",
        ),
      ],
    },
    {
      id: "comparison",
      title: "FNAC versus exfoliative cytology",
      blocks: [
        table(
          ["Feature", "FNAC", "Exfoliative cytology"],
          [
            [
              "Source",
              "Cells aspirated from a lesion by needle",
              "Shed or mechanically collected surface/fluid cells",
            ],
            ["Examples", "Thyroid, breast, nodes, salivary", "Cervical Pap, urine, sputum, serous fluid"],
            ["Use", "Targeted diagnosis/triage", "Screening or diagnosis"],
            [
              "Sampling",
              "Representative needle passes, imaging if needed",
              "Correct collection timing/site, preservation and concentration",
            ],
            [
              "Limitation",
              "Sampling and limited architectural assessment",
              "Variable shedding, degeneration and reactive changes; invasion cannot be assessed",
            ],
          ],
        ),
      ],
    },
    {
      id: "revision",
      title: "Revision table",
      blocks: [
        table(
          ["Question", "Remember"],
          [
            ["FNAC", "Needle sampling → smear/fix → stain → adequacy → report; use ancillary studies as needed."],
            ["Exfoliative", "Naturally shed or scraped/brushed cells; cervical Pap classical example."],
            ["Stains", "Wet-fixed Pap for nuclear detail; air-dried MGG for cytoplasm/background."],
            [
              "Malignant clues",
              "High N:C ratio, pleomorphism, hyperchromasia, irregular chromatin; correlate clinical and architecture.",
            ],
            [
              "Investigations / next step",
              "Inadequate/discordant or invasion-dependent diagnosis → repeat, core or tissue biopsy; cervical abnormalities risk-based triage.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["WHO/IARC :- Reporting Systems for Cytopathology", "https://whobluebooks.iarc.who.int/"],
    ["NCI :- Pap and HPV Testing", "https://www.cancer.gov/types/cervical/screening"],
    [
      "NCI :- Bethesda System",
      "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/bethesda-system",
    ],
    [
      "Pathology Outlines :- Thyroid cytology Bethesda",
      "https://www.pathologyoutlines.com/topic/thyroidbethesdasystem.html",
    ],
  ],
};
