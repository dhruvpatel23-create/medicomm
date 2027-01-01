import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Breast lesions and tumors",
  definition: [
    "Breast lesions include benign proliferative, inflammatory and neoplastic disorders. Fibroepithelial tumours contain both epithelial and stromal components.",
    "Mammary Paget disease is intraepidermal spread of malignant glandular cells into nipple/areolar epidermis, usually associated with underlying ductal carcinoma.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Benign / fibroepithelial",
      types: [
        ["Fibroadenoma", "Common benign biphasic tumour of young women."],
        ["Phyllodes tumour", "Fibroepithelial neoplasm graded benign, borderline or malignant based on stroma."],
      ],
    },
    {
      group: "Malignant epithelial",
      types: [
        ["In situ carcinoma", "DCIS or lobular neoplasia in a defined setting."],
        ["Invasive carcinoma", "NST and special types."],
        [
          "Paget disease of nipple",
          "Malignant cells within nipple epidermis, often with underlying DCIS/invasive carcinoma.",
        ],
      ],
    },
  ],
  highlightTerms: [
    "fibroadenoma",
    "pericanalicular",
    "intracanalicular",
    "phyllodes",
    "leaf-like",
    "stromal overgrowth",
    "MED12",
    "Paget cells",
    "HER2",
    "CK7",
    "DCIS",
    "ductal carcinoma",
    "triple assessment",
    "core biopsy",
    "margins",
  ],
  sections: [
    {
      id: "paget",
      title: "Paget disease of nipple",
      blocks: [
        points(
          "Etiology and epidemiology",
          "Uncommon presentation of breast carcinoma; often middle-aged or older women, can occur in men.",
          "Usually associated with underlying high-grade DCIS and/or invasive ductal carcinoma. Rare cases have no detectable underlying tumour.",
        ),
        flow(
          "Mechanism :- epidermal spread",
          [
            "Underlying ductal carcinoma develops",
            "Malignant glandular epithelial cells arise within lactiferous ducts, commonly HER2-positive phenotype.",
          ],
          [
            "Migration along ducts",
            "Malignant cells extend through nipple duct openings into epidermis (epidermotropic theory).",
          ],
          [
            "Intraepidermal proliferation",
            "Large atypical Paget cells spread singly or in clusters among keratinocytes, disrupting epidermal barrier.",
          ],
          [
            "Clinical lesion",
            "Unilateral persistent eczematous, crusted, eroded nipple with itching, burning or discharge; underlying mass may be present.",
          ],
        ),
        illustration(
          "breast-lesions-morphology",
          "H&E comparison showing mammary Paget cells in epidermis, fibroadenoma compressed ducts and phyllodes leaf-like stromal architecture.",
          [
            "1. Paget disease :- large pale malignant cells in nipple epidermis.",
            "2. Fibroadenoma :- compressed ductal spaces in bland stroma.",
            "3. Phyllodes tumour :- leaf-like stromal projections into epithelial-lined clefts.",
          ],
          1536,
          1024,
          [
            [16, 47],
            [50, 48],
            [83, 50],
          ],
        ),
        points(
          "Morphology and IHC",
          "Large round atypical cells with abundant pale/vacuolated mucin-containing cytoplasm, prominent nuclei, single cells or nests within epidermis.",
          "Often CK7, GATA3 and HER2 positive (variable); epithelial markers distinguish from melanoma (SOX10/S100/Melan-A) and squamous lesions in context.",
          "Histology of associated DCIS/invasive carcinoma determines further staging and receptor status.",
        ),
        points(
          "Clinical and diagnosis",
          "Unilateral persistent nipple/areolar change, erosion, blood-stained discharge or retraction; evaluate suspicious eczema.",
          "Full-thickness nipple/areolar biopsy; breast imaging (mammography/ultrasound, MRI when indicated) and assess palpable lesion with core biopsy.",
          "Determine underlying disease extent, nodal status and ER/PR/HER2 as applicable.",
        ),
        flow(
          "Definitive treatment :- Paget disease",
          ["Stage underlying malignancy", "Biopsy and imaging identify DCIS/invasion and extent."],
          [
            "Breast-conserving operation when appropriate",
            "Central excision including nipple-areolar complex and involved underlying tissue with adequate margins; preserve breast shape where feasible, followed by appropriate radiotherapy.",
          ],
          [
            "Mastectomy when extensive disease or unsuitable conservation",
            "Remove breast tissue including nipple-areolar complex; sentinel node staging according to invasive disease/mastectomy indications.",
          ],
          [
            "Aftercare",
            "Review margins, pathological stage and receptor status; adjuvant systemic therapy/radiation as indicated.",
          ],
        ),
      ],
    },
    {
      id: "fibroadenoma",
      title: "Fibroadenoma",
      blocks: [
        points(
          "Etiology and typical presentation",
          "Most common benign fibroepithelial breast tumour in young women (often 15–35 years).",
          "Hormone-responsive stromal proliferation, MED12 mutations in a subset; may enlarge during pregnancy and regress after menopause.",
          "Painless, firm, smooth, highly mobile, well-circumscribed lump (breast mouse).",
        ),
        points(
          "Gross and microscopic morphology",
          "Gross :- round/ovoid well-demarcated rubbery gray-white mass, homogeneous whorled or slit-like cut surface.",
          "Biphasic lesion :- bland fibrous stroma and benign epithelial/myoepithelial-lined ducts.",
          "Pericanalicular pattern :- stroma encircles open round ducts. Intracanalicular pattern :- stroma compresses ducts into slit-like spaces.",
          "Complex fibroadenoma may show cysts, sclerosing adenosis, epithelial calcification or papillary apocrine change.",
        ),
        points(
          "Triple assessment and management",
          "Clinical exam, age-appropriate imaging (ultrasound frequently first in young patients) and tissue sampling/core biopsy when indicated by findings.",
          "Concordant benign small lesions often observation; excision for enlarging, symptomatic, atypical or discordant lesion or uncertainty with phyllodes.",
        ),
        flow(
          "Procedure :- fibroadenoma excision when indicated",
          ["Indication", "Symptomatic, enlarging or uncertain lesion after assessment."],
          [
            "Localised excision",
            "Identify lesion, use cosmetically appropriate incision, remove complete mass while preserving adjacent breast tissue and ducts.",
          ],
          [
            "Endpoint and aftercare",
            "Histological confirmation, wound care and follow-up for residual or recurrent mass.",
          ],
        ),
      ],
    },
    {
      id: "phyllodes",
      title: "Phyllodes tumour",
      blocks: [
        points(
          "Epidemiology and etiology",
          "Rare fibroepithelial tumour, typically 40–50 years, older than usual fibroadenoma.",
          "Stromal neoplastic component drives growth; MED12 mutations in many fibroepithelial lesions; TERT promoter and other alterations may accompany progression.",
          "Rapidly enlarging painless mass, occasionally very large with stretched skin.",
        ),
        points(
          "Morphology",
          "Gross :- lobulated fleshy mass with clefts and leaf-like projections; may show haemorrhage/necrosis in large lesions.",
          "Microscopy :- exaggerated intracanalicular pattern, epithelial-lined leaf-like stromal fronds; stromal cellularity, atypia and mitoses increase with grade.",
          "Malignant component is stroma; haematogenous spread to lung/bone can occur in malignant tumours, nodal metastasis uncommon.",
        ),
        table(
          ["Histological feature", "Benign", "Borderline", "Malignant"],
          [
            ["Stromal cellularity / atypia", "Mild", "Moderate", "Marked"],
            ["Mitoses (classic threshold / 10 HPF)", "<5", "5–9", "≥10"],
            ["Tumour margins", "Pushing/well-defined", "Pushing or focally infiltrative", "Infiltrative often"],
            ["Stromal overgrowth", "Absent", "Absent or focal", "Often present"],
            [
              "Behaviour",
              "Local recurrence possible",
              "Local recurrence; rare distant spread",
              "Higher local recurrence and metastatic potential",
            ],
          ],
        ),
        points(
          "Grading",
          "Grade integrates stromal cellularity, atypia, mitoses, tumour border and stromal overgrowth. Malignant heterologous stromal differentiation can establish malignancy in the appropriate setting.",
        ),
        flow(
          "Operation :- phyllodes tumour",
          [
            "Indication and assessment",
            "Core biopsy and imaging; discordance or fibroepithelial uncertainty may require diagnostic excision.",
          ],
          [
            "Wide local excision",
            "Remove intact tumour with adequate negative margins by grade and guideline; maintain cosmesis when possible. Mastectomy if negative margins cannot be achieved with conservation.",
          ],
          [
            "Nodal approach",
            "Routine axillary dissection usually unnecessary because spread is predominantly haematogenous; investigate suspicious nodes.",
          ],
          [
            "Aftercare",
            "Review margin and grade. UK ABS example: complete intact excision for benign, aim 5 mm for borderline and 10 mm for malignant; tailor re-excision and follow-up to pathology and local guidance.",
          ],
        ),
      ],
    },
    {
      id: "comparison",
      title: "Fibroadenoma versus phyllodes tumour",
      blocks: [
        table(
          ["Feature", "Fibroadenoma", "Phyllodes tumour"],
          [
            ["Age", "Younger, 15–35 commonly", "Usually 40–50"],
            ["Size / growth", "Usually small, slow growing", "Often larger, rapid growth"],
            ["Stroma", "Bland, relatively uniform", "Leaf-like architecture, increased cellularity; assess grade"],
            ["Behaviour", "Benign", "Benign/borderline/malignant; recurrence risk"],
            [
              "Treatment",
              "Observation if concordant and asymptomatic; selective excision",
              "Complete excision with margin strategy; follow grade",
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
            ["Paget", "CK7+ malignant glandular cells in nipple epidermis; often underlying DCIS/invasion."],
            ["Fibroadenoma", "Young mobile mass; bland biphasic, pericanalicular/intracanalicular."],
            ["Phyllodes", "Older rapid mass; leaf-like clefts, stromal grading; haematogenous malignant spread."],
            [
              "Treatment / surgery",
              "Paget stage-directed oncologic excision/mastectomy; fibroadenoma observe/selective excise; phyllodes adequate excision and grade-based follow-up.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Breast", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCI :- Paget Disease of the Breast", "https://www.cancer.gov/types/breast/paget-breast-fact-sheet"],
    ["NCI :- Breast Cancer Treatment PDQ", "https://www.cancer.gov/types/breast/hp/breast-treatment-pdq"],
    [
      "UK Association of Breast Surgery phyllodes recommendations",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12374188/",
    ],
  ],
};
