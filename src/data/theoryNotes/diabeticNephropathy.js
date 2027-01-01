import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Diabetic nephropathy",
  definition: [
    "Diabetic nephropathy is characteristic diabetic glomerular and renal vascular/tubulointerstitial injury caused by chronic hyperglycaemia and haemodynamic stress.",
    "Diabetic kidney disease (DKD) is a broader clinical term for kidney disease attributed to diabetes, often identified by persistent albuminuria and/or reduced eGFR.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Renal lesions in diabetes",
      types: [
        ["Glomerular", "GBM thickening, diffuse and nodular mesangial sclerosis (Kimmelstiel–Wilson)."],
        ["Vascular", "Hyaline arteriolosclerosis of afferent and efferent arterioles."],
        [
          "Tubulointerstitial",
          "Tubular atrophy, interstitial fibrosis; increased susceptibility to pyelonephritis and papillary necrosis.",
        ],
      ],
    },
    {
      group: "Histological classification (RPS)",
      types: [
        ["Class I", "Isolated GBM thickening on EM."],
        ["Class II", "Mesangial expansion, mild (IIa) or severe (IIb)."],
        ["Class III", "Nodular sclerosis (at least one Kimmelstiel–Wilson lesion)."],
        [
          "Class IV",
          "Advanced diabetic glomerulosclerosis (>50% globally sclerosed glomeruli attributable to diabetes).",
        ],
      ],
    },
  ],
  highlightTerms: [
    "hyperglycaemia",
    "AGEs",
    "RAGE",
    "PKC",
    "TGF-β",
    "RAAS",
    "hyperfiltration",
    "GBM thickening",
    "mesangial expansion",
    "Kimmelstiel–Wilson",
    "hyaline arteriolosclerosis",
    "fibrin cap",
    "capsular drop",
    "albuminuria",
    "eGFR",
    "UACR",
    "SGLT2",
  ],
  sections: [
    {
      id: "pathogenesis",
      title: "Etiology and pathogenesis",
      blocks: [
        points(
          "Risk factors",
          "Long duration of diabetes, poor glycaemic control, hypertension, obesity, smoking, genetic susceptibility and prior kidney disease.",
          "Occurs in type 1 and type 2 diabetes; clinical phenotype may be albuminuric or nonalbuminuric.",
        ),
        flow(
          "Mechanism :- hyperglycaemia and glomerular haemodynamics",
          [
            "Chronic hyperglycaemia",
            "Nonenzymatic glycation forms advanced glycation end products (AGEs); PKC activation and oxidative stress alter endothelial/mesangial function.",
          ],
          [
            "AGE–RAGE and profibrotic signalling",
            "Inflammation and TGF-β stimulate collagen IV, laminin and matrix synthesis; cross-linking reduces matrix degradation.",
          ],
          [
            "Glomerular hyperfiltration",
            "Increased proximal sodium-glucose reabsorption reduces distal NaCl delivery, attenuates tubuloglomerular feedback, dilates afferent arteriole; RAAS contributes efferent tone.",
          ],
          [
            "Intraglomerular pressure and podocyte injury",
            "Hyperfiltration/stretch plus metabolic injury damage podocytes and capillary barrier → albumin leak.",
          ],
          [
            "Matrix accumulation and vascular injury",
            "GBM thickening, mesangial expansion, hyaline arteriolar narrowing and ischaemia progress.",
          ],
          [
            "Glomerulosclerosis and CKD",
            "Nodular or diffuse sclerosis, global glomerular loss, tubular atrophy/interstitial fibrosis → declining GFR.",
          ],
        ),
        points(
          "Functional progression",
          "Early hyperfiltration may precede albuminuria. Persistent moderately increased albuminuria can progress to severely increased albuminuria and reduced GFR; trajectories vary.",
        ),
      ],
    },
    {
      id: "morphology",
      title: "Morphology :- characteristic renal lesions",
      blocks: [
        illustration(
          "diabetic-nephropathy-morphology",
          "PAS/H&E teaching comparison of diffuse mesangial sclerosis, Kimmelstiel–Wilson nodules and hyaline arteriolosclerosis.",
          [
            "1. Diffuse mesangial expansion and capillary wall thickening.",
            "2. Kimmelstiel–Wilson nodule :- rounded PAS-positive mesangial matrix.",
            "3. Hyaline arteriolosclerosis :- glassy wall thickening with narrow lumen.",
          ],
          2172,
          724,
          [
            [16, 49],
            [49, 31],
            [84, 37],
          ],
        ),
        table(
          ["Lesion", "Morphology and significance"],
          [
            [
              "GBM thickening",
              "Earliest recognised ultrastructural change; diffuse thickening on EM, reflects increased matrix.",
            ],
            [
              "Diffuse glomerulosclerosis",
              "Diffuse PAS-positive mesangial matrix expansion and capillary wall thickening; most common pattern.",
            ],
            [
              "Nodular glomerulosclerosis (Kimmelstiel–Wilson)",
              "Rounded eosinophilic/PAS-positive largely acellular mesangial nodules often surrounded by compressed capillary loops; characteristic but not exclusive to diabetes.",
            ],
            [
              "Exudative lesions",
              "Fibrin caps (subendothelial hyaline insudative lesions) and capsular drops along Bowman capsule.",
            ],
            [
              "Hyaline arteriolosclerosis",
              "Hyaline deposition and thickening affects both afferent and efferent arterioles (efferent involvement is characteristic).",
            ],
            [
              "Tubules/interstitium",
              "Tubular basement membrane thickening, tubular atrophy and interstitial fibrosis; susceptibility to papillary necrosis and infection.",
            ],
          ],
        ),
        points(
          "Gross appearance",
          "Early diabetic kidneys may be enlarged; late advanced disease may show small granular scarred kidneys.",
          "IF commonly shows nonspecific linear IgG/albumin along GBM and tubular basement membranes; distinct from active anti-GBM disease in appropriate context.",
          "EM :- GBM thickening, mesangial matrix expansion and variable foot process effacement; no characteristic immune deposits.",
        ),
      ],
    },
    {
      id: "clinical",
      title: "Clinical features and investigations",
      blocks: [
        table(
          ["Albuminuria category (KDIGO)", "Urine albumin/creatinine ratio"],
          [
            ["A1", "<30 mg/g (normal to mildly increased)"],
            ["A2", "30–300 mg/g (moderately increased; historical microalbuminuria)"],
            ["A3", ">300 mg/g (severely increased; historical macroalbuminuria)"],
          ],
        ),
        points(
          "Clinical course",
          "Initially asymptomatic; albuminuria, hypertension, later oedema and nephrotic syndrome or declining eGFR.",
          "Screen urine UACR and serum creatinine/eGFR at recommended intervals; repeat abnormal results and exclude temporary causes.",
          "Other diabetic microvascular complications (retinopathy) often coexist. Abrupt nephrotic syndrome, active sediment or rapid GFR decline merits evaluation for other renal disease.",
        ),
        points(
          "Management",
          "Glycaemic and BP control, smoking cessation and cardiovascular risk reduction.",
          "ACE inhibitor or ARB for appropriate albuminuric patients with hypertension; monitor creatinine and potassium.",
          "SGLT2 inhibitor in eligible type 2 diabetic CKD; nonsteroidal mineralocorticoid receptor antagonist in selected patients with persistent albuminuria and acceptable potassium.",
          "Manage CKD complications and plan renal replacement therapy/transplant if advanced.",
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
            ["Early lesion", "GBM thickening and hyperfiltration."],
            [
              "Common morphology",
              "Diffuse mesangial sclerosis; nodular Kimmelstiel–Wilson lesion is characteristic.",
            ],
            ["Vascular clue", "Hyaline arteriolosclerosis of both afferent and efferent vessels."],
            [
              "Pathogenesis",
              "AGE/ROS/TGF-β plus haemodynamic stress → matrix accumulation, podocyte injury and fibrosis.",
            ],
            [
              "Treatment",
              "Screen UACR/eGFR, glycaemic/BP control, kidney-protective therapy and monitor progression.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Kidney", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Renal Pathology Society diabetic nephropathy classification", "https://pubmed.ncbi.nlm.nih.gov/20167701/"],
    ["KDIGO Diabetes Management in CKD guideline", "https://kdigo.org/guidelines/diabetes-ckd/"],
    ["KDIGO CKD 2024 guideline", "https://kdigo.org/guidelines/ckd-evaluation-and-management/"],
  ],
};
