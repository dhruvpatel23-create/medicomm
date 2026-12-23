import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Bone tumors",
  definition: [
    "Bone tumours are classified by tissue differentiation and biological behaviour. Osteosarcoma is a malignant mesenchymal tumour in which malignant cells directly produce osteoid.",
    "Giant cell tumour of bone (GCTB; osteoclastoma) is a locally aggressive intermediate bone neoplasm with neoplastic stromal cells recruiting reactive osteoclast-like giant cells.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Bone-forming",
      types: [
        ["Benign", "Osteoma, osteoid osteoma, osteoblastoma."],
        ["Malignant", "Osteosarcoma (conventional and other forms)."],
      ],
    },
    {
      group: "Cartilage-forming",
      types: [
        ["Benign", "Osteochondroma, enchondroma, chondroblastoma."],
        ["Malignant", "Chondrosarcoma."],
      ],
    },
    {
      group: "Other / giant-cell rich",
      types: [
        ["Giant cell tumour", "Intermediate locally aggressive, rarely metastasising."],
        ["Ewing sarcoma", "Malignant small round cell tumour."],
        ["Secondary", "Metastatic carcinoma, myeloma and other lesions."],
      ],
    },
  ],
  highlightTerms: [
    "osteosarcoma",
    "malignant osteoid",
    "RB1",
    "TP53",
    "Li–Fraumeni",
    "Paget disease",
    "metaphysis",
    "Codman triangle",
    "sunburst",
    "SATB2",
    "GCTB",
    "H3F3A",
    "H3.3 G34W",
    "RANKL",
    "epiphysis",
    "soap bubble",
    "osteoclast-like giant cells",
    "curettage",
    "denosumab",
  ],
  sections: [
    {
      id: "osteo",
      title: "Osteosarcoma :- epidemiology, genetics and classification",
      blocks: [
        points(
          "Epidemiology and site",
          "Most common primary malignant bone-forming tumour; adolescents/young adults around rapid growth spurt, male predominance. Secondary peak in older adults with Paget disease, prior irradiation or other bone abnormalities.",
          "Usually metaphysis of long bones, around knee (distal femur, proximal tibia), proximal humerus also common.",
        ),
        table(
          ["Subtype", "Definition and typical features"],
          [
            [
              "Conventional central high-grade (commonest)",
              "Intramedullary tumour, malignant osteoid; osteoblastic, chondroblastic or fibroblastic predominance.",
            ],
            [
              "Telangiectatic",
              "Blood-filled spaces with malignant septal cells and focal osteoid; mimics aneurysmal bone cyst.",
            ],
            ["Small-cell", "Small round malignant cells producing osteoid; differential Ewing sarcoma."],
            [
              "Low-grade central / parosteal",
              "Well-differentiated osteoid-producing tumour; MDM2/CDK4 amplification often in low-grade central/parosteal.",
            ],
            [
              "Periosteal / high-grade surface",
              "Surface-based osteosarcoma; periosteal often chondroblastic intermediate-grade; high-grade surface aggressive.",
            ],
            ["Secondary osteosarcoma", "Prior radiation, Paget disease or other pre-existing bone disorder."],
          ],
        ),
        flow(
          "Mechanism :- malignant osteoid formation",
          [
            "Genomic alterations",
            "Complex chromosomal changes, TP53 and RB1 dysfunction; predisposition in hereditary retinoblastoma and Li–Fraumeni syndrome.",
          ],
          [
            "Abnormal osteoblastic differentiation",
            "Malignant mesenchymal cells proliferate and produce unmineralised osteoid directly.",
          ],
          [
            "Destructive local expansion",
            "Invades medulla, cortex and adjacent soft tissue; periosteum reacts to tumour.",
          ],
          ["Metastatic spread", "Predominantly haematogenous, especially lung; other bone metastases possible."],
        ),
      ],
    },
    {
      id: "morphology",
      title: "Osteosarcoma morphology, imaging and management",
      blocks: [
        illustration(
          "bone-tumors-morphology",
          "Radiographic and histological teaching comparison of osteosarcoma and giant cell tumour of bone.",
          [
            "1. Osteosarcoma :- aggressive metaphyseal lesion with periosteal reaction.",
            "2. Osteosarcoma :- atypical malignant cells directly producing lace-like osteoid.",
            "3. GCTB :- eccentric epiphyseal/subarticular expansile lytic lesion.",
            "4. GCTB :- numerous osteoclast-like giant cells among mononuclear stromal cells.",
          ],
          1536,
          1024,
          [
            [25, 25],
            [75, 25],
            [25, 75],
            [75, 75],
          ],
        ),
        points(
          "Gross morphology",
          "Large bulky gray-white gritty tumour, variable haemorrhage/necrosis; destroys cortex, extends into soft tissue; growth plate may limit early spread.",
          "Cut surface varies with bone/cartilage matrix.",
        ),
        points(
          "Microscopy",
          "Diagnostic feature :- malignant spindle/pleomorphic cells directly producing lace-like eosinophilic osteoid or woven bone.",
          "Atypical mitoses, nuclear pleomorphism; osteoblastic/chondroblastic/fibroblastic patterns depending on predominant matrix.",
          "SATB2 can support osteoblastic differentiation but is not specific; integrate radiology and histology.",
        ),
        table(
          ["Radiographic clue", "Meaning"],
          [
            ["Mixed lytic/sclerotic metaphyseal lesion", "Destruction mixed with tumour mineralisation."],
            ["Sunburst appearance", "Spiculated periosteal reactive bone; aggressive pattern."],
            [
              "Codman triangle",
              "Periosteum lifted from cortex with triangular reactive bone; not exclusive to osteosarcoma.",
            ],
            [
              "MRI / chest CT",
              "Local extent, relation to neurovascular structures, skip lesions and lung metastasis staging.",
            ],
          ],
        ),
        points(
          "Clinical features and diagnosis",
          "Progressive pain, swelling, tenderness, impaired function; pathological fracture may occur.",
          "Radiographs, MRI local staging and chest CT; planned core biopsy by sarcoma team along tract that can be resected.",
          "Serum ALP and LDH may be elevated; not diagnostic.",
        ),
        flow(
          "Definitive treatment :- high-grade osteosarcoma",
          [
            "Stage and multidisciplinary planning",
            "Local MRI, pulmonary staging, biopsy; define relation to joint, vessels and nerves.",
          ],
          [
            "Neoadjuvant chemotherapy",
            "Standard multi-agent therapy for suitable high-grade conventional disease; assess response by tumour necrosis after resection.",
          ],
          [
            "Wide oncological resection",
            "Limb-sparing en bloc resection including biopsy tract with negative margins when feasible; protect uninvolved neurovascular structures. Amputation when safe margins/function cannot be achieved.",
          ],
          [
            "Reconstruction and postoperative therapy",
            "Endoprosthesis or other reconstruction; adjuvant chemotherapy, rehabilitation and lung/local surveillance. ≥90% tumour necrosis is favourable response marker.",
          ],
        ),
      ],
    },
    {
      id: "gct",
      title: "Giant cell tumour of bone (osteoclastoma)",
      blocks: [
        points(
          "Epidemiology and site",
          "Usually skeletally mature young adults 20–40 years; slight female predominance in many series.",
          "Epiphysis extending into metaphysis and subchondral bone, usually around knee (distal femur/proximal tibia), distal radius and other sites.",
          "Intermediate locally aggressive tumour; recurrent disease and rare pulmonary metastases can occur.",
        ),
        flow(
          "Mechanism :- RANKL-driven bone resorption",
          [
            "Neoplastic mononuclear stromal cells",
            "H3F3A histone H3.3 G34 alterations (commonly G34W) characteristic in conventional GCTB.",
          ],
          ["High RANKL expression", "Stromal cells produce receptor activator of NF-κB ligand (RANKL)."],
          [
            "Osteoclast precursor recruitment",
            "RANKL binds RANK on monocyte-lineage cells → fusion and osteoclast differentiation.",
          ],
          [
            "Excess bone resorption",
            "Numerous reactive multinucleated giant cells drive expansile osteolytic lesion and cortical thinning/destruction.",
          ],
        ),
        points(
          "Gross and microscopic morphology",
          "Gross :- eccentric red-brown soft friable mass, haemorrhage/cystic areas, cortical thinning; may extend into soft tissue.",
          "Microscopy :- evenly distributed osteoclast-like multinucleated giant cells among mononuclear stromal cells with similar nuclear appearance; stromal cells are the neoplastic component.",
          "No malignant osteoid in conventional GCTB. H3.3 G34W IHC supports diagnosis. Secondary aneurysmal bone cyst change may occur.",
        ),
        table(
          ["Feature", "GCTB clue"],
          [
            [
              "X-ray",
              "Eccentric expansile lytic lesion reaching subarticular bone, usually nonsclerotic margin; soap-bubble appearance possible.",
            ],
            ["Clinical", "Local pain, swelling, reduced movement or pathological fracture."],
            [
              "Differential",
              "Aneurysmal bone cyst, chondroblastoma, brown tumour of hyperparathyroidism, giant-cell-rich osteosarcoma; correlate location and histology.",
            ],
          ],
        ),
        flow(
          "Operation :- giant cell tumour",
          [
            "Assess tumour extent",
            "Imaging and biopsy; determine articular surface, cortical integrity and neurovascular relationship.",
          ],
          [
            "Extended intralesional curettage when feasible",
            "Open cortical window, remove tumour thoroughly with curette/high-speed burr; local adjuvant as appropriate; protect subchondral bone and joint.",
          ],
          [
            "Reconstruct defect",
            "Cement or bone graft with fixation as needed. Wide resection selected for extensive/aggressive lesions where joint preservation unsuitable.",
          ],
          [
            "Endpoint and follow-up",
            "Local control, joint preservation and stability; monitor local recurrence and chest imaging when appropriate.",
          ],
        ),
        points(
          "Targeted treatment",
          "Denosumab (anti-RANKL) may be used for unresectable disease or where surgery would cause severe morbidity; monitor calcium and jaw/dental complications with specialist planning.",
          "Licensed example for adults and skeletally mature adolescents with unresectable GCTB or severe expected surgical morbidity :- denosumab 120 mg subcutaneously every 4 weeks, with extra doses on days 8 and 15 in month 1. Duration and cessation are individualised; correct hypocalcaemia and monitor after stopping.",
        ),
      ],
    },
    {
      id: "comparison",
      title: "Osteosarcoma versus giant cell tumour",
      blocks: [
        table(
          ["Feature", "Osteosarcoma", "GCTB"],
          [
            ["Age", "Adolescents; older secondary peak", "Skeletally mature 20–40"],
            ["Site", "Metaphysis, around knee", "Epiphysis extending to joint, around knee"],
            [
              "X-ray",
              "Mixed lytic/sclerotic, sunburst, Codman triangle",
              "Eccentric expansile subarticular lytic soap-bubble lesion",
            ],
            [
              "Histology",
              "Malignant cells producing osteoid",
              "Uniform giant cells with neoplastic mononuclear stroma",
            ],
            ["Genetics", "RB1/TP53, complex genome", "H3F3A G34W, RANKL"],
            [
              "Treatment",
              "Wide resection and chemotherapy for high-grade",
              "Extended curettage or wide resection; selected denosumab",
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
            ["Osteosarcoma", "Metaphysis around knee; malignant osteoid is diagnostic."],
            ["Imaging", "Sunburst, Codman triangle; chest staging for lung metastases."],
            [
              "GCTB",
              "Epiphysis after skeletal maturity; H3F3A stromal cells produce RANKL, reactive giant cells.",
            ],
            [
              "Treatment / surgery",
              "Osteosarcoma chemotherapy + wide resection; GCTB complete extended curettage/reconstruction or selected resection/denosumab.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    [
      "Robbins Basic Pathology :- Bones, Joints and Soft Tissue Tumors",
      "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty",
    ],
    ["NCI :- Osteosarcoma Treatment PDQ", "https://www.cancer.gov/types/bone/hp/osteosarcoma-treatment-pdq"],
    ["Orthobullets :- Giant Cell Tumor", "https://www.orthobullets.com/pathology/8020/giant-cell-tumor"],
    [
      "DailyMed :- Denosumab prescribing information",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=628f0998-1206-4001-aeee-18133aa9f3bf",
    ],
  ],
};
