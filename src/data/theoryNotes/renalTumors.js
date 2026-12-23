import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Renal tumors",
  definition: [
    "Renal tumours arise from renal parenchyma or other renal tissues; renal cell carcinoma (RCC) is the principal malignant epithelial renal tumour in adults.",
    "Wilms tumour (nephroblastoma) is embryonal renal malignancy, predominantly affecting young children.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Adult renal epithelial tumours",
      types: [
        ["Clear cell RCC", "Most common RCC subtype; VHL pathway."],
        ["Papillary RCC", "Papillary/tubulopapillary architecture; heterogeneous molecular subtypes."],
        ["Chromophobe RCC", "Intercalated-cell lineage, pale cells and perinuclear halos."],
        [
          "Other RCC",
          "Collecting duct, translocation-associated, FH-deficient and other molecularly defined types.",
        ],
        ["Benign", "Renal oncocytoma, papillary adenoma; angiomyolipoma is mesenchymal."],
      ],
    },
    {
      group: "Pediatric renal tumours",
      types: [
        ["Wilms tumour", "Embryonal nephroblastoma with variable blastemal, epithelial and stromal components."],
        ["Other", "Congenital mesoblastic nephroma, clear cell sarcoma and malignant rhabdoid tumour."],
      ],
    },
  ],
  highlightTerms: [
    "clear cell RCC",
    "VHL",
    "HIF",
    "VEGF",
    "MET",
    "chromophobe",
    "renal vein",
    "PAX8",
    "CAIX",
    "erythropoietin",
    "Wilms tumour",
    "WT1",
    "WT2",
    "11p13",
    "11p15",
    "WAGR",
    "Denys–Drash",
    "Beckwith–Wiedemann",
    "nephrogenic rests",
    "triphasic",
    "anaplasia",
  ],
  sections: [
    {
      id: "rcc",
      title: "Renal cell carcinoma :- epidemiology, classification and genetics",
      blocks: [
        points(
          "Epidemiology and risk factors",
          "RCC accounts for most adult renal malignancies; typically older adults, male predominance.",
          "Smoking, obesity, hypertension, acquired cystic kidney disease/dialysis and hereditary syndromes increase risk.",
        ),
        table(
          ["Subtype", "Frequency / molecular association", "Gross and histology"],
          [
            [
              "Clear cell RCC (most common)",
              "~70–80%; 3p loss and VHL inactivation; VHL hereditary syndrome",
              "Golden yellow cortical mass with haemorrhage/necrosis; nests/alveoli of clear lipid/glycogen-rich cells, delicate branching capillaries. CAIX often diffuse; PAX8 positive.",
            ],
            [
              "Papillary RCC",
              "~10–15%; MET activation in hereditary papillary RCC; heterogeneous modern classification",
              "Tan-brown often haemorrhagic, sometimes multifocal/bilateral; papillae with fibrovascular cores, foamy macrophages, psammoma bodies; AMACR often positive.",
            ],
            [
              "Chromophobe RCC",
              "~5%; multiple whole-chromosome losses, intercalated-cell origin; Birt–Hogg–Dubé association",
              "Tan/brown solid mass; large pale/eosinophilic cells with prominent membranes, perinuclear halos and wrinkled nuclei; CK7 usually diffuse.",
            ],
            [
              "Collecting duct carcinoma",
              "Rare, aggressive; medullary collecting duct origin",
              "Medullary infiltrative firm mass, irregular malignant glands in desmoplastic stroma.",
            ],
            [
              "Other molecularly defined RCC",
              "Rare; e.g. TFE3/TFEB alterations, FH deficiency",
              "Variable architecture; molecular/IHC confirmation important.",
            ],
          ],
        ),
        flow(
          "Mechanism :- clear cell RCC",
          [
            "VHL tumour suppressor inactivation",
            "Sporadic 3p loss plus second allele alteration, or germline VHL syndrome with somatic second hit.",
          ],
          [
            "HIF stabilisation",
            "Defective VHL-mediated ubiquitination prevents normal HIF-α degradation in oxygenated cells.",
          ],
          [
            "Pseudo-hypoxia response",
            "HIF activates VEGF, PDGF and other growth/angiogenesis genes; metabolic reprogramming.",
          ],
          [
            "Tumour growth and vascularity",
            "Additional alterations promote progression; rich delicate vascular network, invasion into renal vein possible.",
          ],
        ),
      ],
    },
    {
      id: "morphology",
      title: "RCC morphology, clinical features and complications",
      blocks: [
        illustration(
          "renal-tumor-morphology",
          "Gross and microscopic comparison of clear cell RCC and Wilms tumour.",
          [
            "1. RCC :- golden-yellow renal cortical mass.",
            "2. Clear cell RCC :- clear cells and delicate vascular network.",
            "3. Wilms tumour :- bulky pale tan renal mass.",
            "4. Wilms tumour :- blastema, epithelial tubules and stromal component.",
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
          "Gross and spread",
          "Usually solitary cortical mass, may distort kidney and extend into collecting system.",
          "Clear cell tumour is yellow from lipid with haemorrhage/necrosis; renal vein and inferior vena cava tumour thrombus characteristic possible route.",
          "Metastases commonly lung, bone, liver, brain and lymph nodes.",
        ),
        table(
          ["Finding", "Mechanism"],
          [
            ["Haematuria", "Invasion/bleeding into collecting system."],
            ["Flank pain / mass", "Large expanding lesion; classic triad uncommon and late."],
            ["Polycythaemia", "Ectopic erythropoietin; anemia more common overall."],
            ["Hypercalcaemia", "PTHrP or bone metastases."],
            ["Hypertension", "Renin and renal ischaemia."],
            ["Stauffer syndrome", "Paraneoplastic hepatic dysfunction without liver metastasis."],
            ["Constitutional symptoms", "Weight loss, fever, fatigue."],
          ],
        ),
        points(
          "Investigations",
          "Renal ultrasound or contrast-enhanced CT/MRI if suitable; stage by size, local invasion, vein involvement, nodes and distant disease.",
          "Histology/IHC (PAX8, CAIX, CK7, AMACR as relevant) and molecular tests guide classification. Renal mass biopsy in selected management settings.",
          "Grade by WHO/ISUP when applicable; stage and histotype guide prognosis.",
        ),
        flow(
          "Operation :- resectable RCC",
          [
            "Indication and planning",
            "Stage tumour, assess contralateral kidney, renal function, hilar anatomy and venous extension.",
          ],
          [
            "Partial nephrectomy where feasible",
            "Expose renal mass and assess hilar vessels/collecting system; selective vascular control, excise tumour with negative margin and reconstruct kidney/collecting system.",
          ],
          [
            "Radical nephrectomy when indicated",
            "Control renal artery/vein, remove kidney with surrounding indicated tissue; tumour thrombus may require complex thrombectomy. Protect ureter, adjacent vessels and organs.",
          ],
          [
            "Endpoint and aftercare",
            "Complete oncological resection with maximal appropriate renal preservation; monitor bleeding, urine leak, renal function, recurrence. Advanced disease may need immunotherapy/targeted therapy.",
          ],
        ),
      ],
    },
    {
      id: "wilms",
      title: "Wilms tumour :- etiology, genetics and pathogenesis",
      blocks: [
        points(
          "Epidemiology",
          "Most common pediatric renal malignancy; typically ages 2–5 years, uncommon in adults. Usually unilateral; bilateral/multifocal disease suggests predisposition.",
          "Nephrogenic rests are persistent embryonal renal tissue and recognised precursor lesions.",
        ),
        table(
          ["Association", "Genetic defect and clue"],
          [
            [
              "WAGR syndrome",
              "11p13 deletion involving WT1 and PAX6; Wilms, aniridia, genitourinary anomalies and developmental impairment.",
            ],
            [
              "Denys–Drash syndrome",
              "WT1 pathogenic variants; diffuse mesangial sclerosis, nephropathy, differences of sex development, Wilms risk.",
            ],
            [
              "Beckwith–Wiedemann syndrome",
              "11p15 imprinting defects (IGF2/H19 region, historically WT2); overgrowth, macroglossia, abdominal wall defects, embryonal tumour risk.",
            ],
            [
              "Sporadic / other",
              "WT1, CTNNB1, AMER1/WTX, microRNA-processing alterations in subsets; TP53 associated with diffuse anaplasia.",
            ],
          ],
        ),
        flow(
          "Mechanism :- abnormal nephrogenesis",
          [
            "Developmental genetic/epigenetic alterations",
            "Disrupted WT1-dependent differentiation or 11p15 growth regulation, with additional cooperating alterations.",
          ],
          [
            "Persistent immature renal precursor cells",
            "Nephrogenic rests may persist beyond normal nephrogenesis.",
          ],
          [
            "Clonal proliferation",
            "Embryonal blastemal cells undergo variable epithelial and stromal differentiation → Wilms tumour.",
          ],
          [
            "Progression",
            "Expansion within kidney, possible capsular/renal vein invasion and haematogenous lung metastases.",
          ],
        ),
        points(
          "Morphology",
          "Gross :- large well-demarcated lobulated soft gray-white/tan tumour replacing kidney; haemorrhage/necrosis possible.",
          "Classical triphasic pattern :- blastemal small blue cells, epithelial primitive tubules/glomeruloid structures, stromal spindle/myxoid or heterologous tissues.",
          "Focal or diffuse anaplasia :- marked nuclear enlargement, hyperchromasia, atypical multipolar mitoses; diffuse anaplasia adverse prognosis.",
        ),
        table(
          ["Feature", "Favourable histology", "Anaplastic histology"],
          [
            [
              "Cells",
              "Variable triphasic elements without anaplasia",
              "Extreme nuclear atypia and abnormal mitoses",
            ],
            [
              "Clinical meaning",
              "Generally high cure rates with stage-appropriate multimodal treatment",
              "Resistance/risk higher, especially diffuse anaplasia",
            ],
          ],
        ),
        points(
          "Clinical and diagnosis",
          "Painless abdominal mass most common; haematuria, abdominal pain, hypertension, fever sometimes.",
          "Ultrasound and CT/MRI evaluate renal origin, contralateral kidney and vessel extension; chest imaging for lung metastases.",
          "Avoid unnecessary manipulation/biopsy; treatment protocol determines timing of sampling and surgery.",
        ),
        flow(
          "Surgery :- Wilms tumour",
          [
            "Plan by pediatric oncology protocol",
            "COG typically upfront nephrectomy for selected unilateral resectable tumours; SIOP uses preoperative chemotherapy in many cases. Assess contralateral kidney and thrombus.",
          ],
          [
            "Resect without spill",
            "Radical nephrectomy with regional lymph-node sampling; preserve tumour capsule, avoid rupture and assess renal hilum. Nephron-sparing surgery selected bilateral/predisposed cases.",
          ],
          [
            "Endpoint and staging",
            "Complete resection, margins, nodal sampling and pathological histology/stage; document spill if present.",
          ],
          [
            "Aftercare",
            "Risk-adapted chemotherapy ± radiotherapy; monitor recurrence, renal function and late effects.",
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
            ["Most common RCC", "Clear cell; VHL loss → HIF/VEGF, golden yellow mass and clear cells."],
            ["RCC spread", "Renal vein/IVC, lung and bone; paraneoplastic syndromes."],
            ["Wilms", "Young child, painless mass, WT1/11p15, triphasic histology."],
            ["Anaplasia", "Marked enlarged hyperchromatic nuclei and atypical mitoses; adverse Wilms feature."],
            [
              "Treatment / surgery",
              "RCC partial/radical nephrectomy according to stage; Wilms protocol-based nephrectomy/chemo ± RT and staging.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Kidney", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCI :- Renal Cell Cancer Treatment PDQ", "https://www.cancer.gov/types/kidney/hp/kidney-treatment-pdq"],
    [
      "NCI :- Wilms Tumor and Other Childhood Kidney Tumors Treatment PDQ",
      "https://www.cancer.gov/types/kidney/hp/wilms-treatment-pdq",
    ],
    ["WHO 2022 renal tumour classification review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9682217/"],
  ],
};
