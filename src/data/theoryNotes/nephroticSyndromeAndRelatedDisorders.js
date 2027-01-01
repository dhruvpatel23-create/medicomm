import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Nephrotic syndrome and related disorders",
  definition: [
    "Nephrotic syndrome is a glomerular disorder characterised by heavy proteinuria (classically ≥3.5 g/24 h in adults), hypoalbuminaemia, generalised oedema, hyperlipidaemia and lipiduria.",
    "Membranous nephropathy and minimal change disease (MCD) are important primary causes; systemic diseases may also produce nephrotic syndrome.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Primary glomerular disorders",
      types: [
        [
          "Minimal change disease",
          "Most common nephrotic syndrome in children; podocyte foot process effacement.",
        ],
        ["Focal segmental glomerulosclerosis (FSGS)", "Segmental sclerosis in some glomeruli; podocyte injury."],
        ["Membranous nephropathy", "Subepithelial immune deposits; important adult cause."],
        [
          "Membranoproliferative pattern",
          "Mesangial/endocapillary proliferation and GBM remodelling; may be nephritic-nephrotic.",
        ],
      ],
    },
    {
      group: "Secondary causes",
      types: [
        ["Metabolic / deposition", "Diabetes mellitus, amyloidosis."],
        ["Immune / infectious", "SLE, HBV/HCV, HIV, other infections."],
        ["Drug / neoplastic", "NSAIDs, selected drugs and malignancy-associated glomerulopathies."],
      ],
    },
  ],
  highlightTerms: [
    "proteinuria",
    "hypoalbuminaemia",
    "lipiduria",
    "oval fat bodies",
    "Maltese cross",
    "podocyte",
    "foot process effacement",
    "PLA2R",
    "THSD7A",
    "subepithelial deposits",
    "spike and dome",
    "granular IgG",
    "FSGS",
    "antithrombin",
    "nephrotic syndrome",
  ],
  sections: [
    {
      id: "mechanism",
      title: "Pathophysiology of nephrotic syndrome",
      blocks: [
        flow(
          "Mechanism :- podocyte and filtration barrier injury",
          [
            "Injury to podocyte / GBM",
            "Altered slit diaphragm, cytoskeleton or capillary-wall structure increases permeability to plasma proteins.",
          ],
          [
            "Massive protein loss in urine",
            "Albumin and other plasma proteins are filtered; serum albumin decreases.",
          ],
          [
            "Oedema",
            "Reduced plasma oncotic pressure permits interstitial fluid accumulation; reduced effective arterial filling can activate RAAS/ADH. Primary renal sodium retention also contributes.",
          ],
          [
            "Hyperlipidaemia and lipiduria",
            "Hepatic lipid synthesis rises and clearance changes; filtered lipoproteins yield fatty casts and oval fat bodies.",
          ],
          [
            "Systemic complications",
            "Urinary loss of anticoagulants and immunoglobulins increases thrombosis and infection risk; medication binding and nutrition may be affected.",
          ],
        ),
        table(
          ["Nephrotic finding", "Explanation"],
          [
            [
              "Heavy proteinuria",
              "Adult classic ≥3.5 g per 24 h; quantify by urine protein/creatinine or timed collection as indicated.",
            ],
            ["Hypoalbuminaemia", "Urinary albumin loss exceeds synthesis; often <3 g/dL, varies."],
            ["Oedema", "Periorbital, dependent or generalized; ascites and effusions possible."],
            [
              "Hyperlipidaemia",
              "Increased LDL/VLDL and cholesterol; lipiduria with Maltese cross birefringence of oval fat bodies.",
            ],
            [
              "Thrombosis",
              "Urinary antithrombin loss, altered coagulation and inflammation; renal vein thrombosis, DVT, PE; especially membranous disease.",
            ],
            [
              "Infection / AKI",
              "Impaired humoral defence, oedema and immunosuppressive therapy; AKI from haemodynamic or other renal injury.",
            ],
          ],
        ),
        table(
          ["Feature", "Nephrotic syndrome", "Nephritic syndrome"],
          [
            ["Main lesion", "Podocyte/capillary barrier leak", "Inflammatory glomerular capillary injury"],
            ["Urine", "Heavy proteinuria, lipiduria", "Haematuria, RBC casts, variable proteinuria"],
            ["Oedema / BP", "Widespread oedema; BP variable", "Salt retention, hypertension, oliguria"],
            ["Examples", "MCD, membranous, FSGS, diabetes", "PSGN, IgA nephropathy, RPGN"],
          ],
        ),
      ],
    },
    {
      id: "membranous",
      title: "Membranous nephropathy",
      blocks: [
        points(
          "Etiology and epidemiology",
          "Important cause of adult nephrotic syndrome, particularly middle-aged/older adults.",
          "Primary autoimmune membranous disease frequently associated with anti-PLA2R antibodies; THSD7A and other antigens in subsets.",
          "Secondary associations :- SLE (class V), HBV, malignancy, drugs such as NSAIDs and other causes.",
        ),
        flow(
          "Mechanism :- subepithelial immune injury",
          [
            "Antibody binding to podocyte antigen",
            "In primary disease anti-PLA2R (often IgG4) binds podocyte antigen; secondary disease may involve deposited antigens or other immune complexes.",
          ],
          [
            "Subepithelial immune deposits",
            "Deposits form between podocyte and GBM; complement activation (including C5b-9) injures podocytes.",
          ],
          [
            "Podocyte cytoskeletal disruption",
            "Foot process effacement and slit barrier dysfunction cause heavy proteinuria; little endocapillary inflammation.",
          ],
          [
            "GBM remodelling",
            "New GBM matrix forms between deposits (spikes), later incorporates deposits; thickened capillary walls.",
          ],
          [
            "Clinical course",
            "Nephrotic syndrome, variable spontaneous remission or progressive renal impairment; thrombosis risk.",
          ],
        ),
        illustration(
          "nephrotic-morphology",
          "Membranous nephropathy spikes and subepithelial deposits compared with normal-appearing minimal change glomerulus and podocyte effacement on EM.",
          [
            "1. Membranous :- silver stain spikes of GBM matrix.",
            "2. Membranous :- electron-dense subepithelial deposits.",
            "3. Minimal change :- nearly normal glomerulus on light microscopy.",
            "4. Minimal change :- diffuse foot process effacement without dense deposits.",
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
        table(
          ["Method", "Characteristic morphology"],
          [
            [
              "LM",
              "Diffuse uniform capillary wall thickening; little cellular proliferation. Silver stain spikes/spike and dome pattern.",
            ],
            ["IF", "Fine granular IgG and C3 along capillary walls; PLA2R staining in appropriate primary cases."],
            [
              "EM",
              "Subepithelial electron-dense deposits, intervening GBM projections, widespread foot process effacement.",
            ],
          ],
        ),
        points(
          "Clinical and investigations",
          "Insidious proteinuria, oedema, lipid abnormalities; microscopic haematuria or hypertension possible.",
          "Serum anti-PLA2R supports diagnosis and activity monitoring; assess secondary causes, renal function and proteinuria; kidney biopsy when indicated.",
          "Treatment :- supportive antiproteinuric care and thrombosis risk assessment; immunosuppression (e.g. rituximab or alternative regimen) based on progression risk and specialist evaluation.",
        ),
      ],
    },
    {
      id: "mcd",
      title: "Minimal change disease (lipoid nephrosis)",
      blocks: [
        points(
          "Epidemiology and associations",
          "Most frequent cause of idiopathic nephrotic syndrome in children; also occurs in adults.",
          "Often idiopathic; may follow immune triggers, NSAIDs, Hodgkin lymphoma or selected drugs.",
        ),
        flow(
          "Mechanism :- reversible podocyte injury",
          [
            "Immune-mediated susceptibility",
            "T-cell-related mediators and other factors including podocyte-directed immune mechanisms may alter podocyte function.",
          ],
          [
            "Slit diaphragm dysfunction",
            "Actin cytoskeleton rearranges; foot processes flatten and fuse along GBM.",
          ],
          [
            "Selective protein leak",
            "Marked albuminuria, particularly in children, without immune complex deposits or major structural change on LM.",
          ],
          ["Reversible injury", "Proteinuria often responds to glucocorticoids; relapses can occur."],
        ),
        table(
          ["Method", "MCD morphology"],
          [
            ["Gross", "Kidneys may appear normal or pale; nonspecific."],
            [
              "LM",
              "Glomeruli essentially normal; proximal tubules may contain reabsorbed lipid/protein droplets (lipoid nephrosis).",
            ],
            ["IF", "Negative or nonspecific staining."],
            ["EM", "Diffuse podocyte foot process effacement; no electron-dense immune deposits."],
          ],
        ),
        points(
          "Clinical features and management",
          "Abrupt oedema, heavy often selective albuminuria, renal function frequently preserved; AKI more common in adults.",
          "Typical childhood steroid-sensitive nephrotic syndrome may be treated without initial biopsy; atypical/poor response requires evaluation. Adults usually biopsy before treatment.",
          "Glucocorticoids first-line in typical disease; relapse or steroid resistance/dependence needs specialist regimen and reassessment for alternative diagnoses.",
        ),
      ],
    },
    {
      id: "comparison",
      title: "Comparison with FSGS and other nephrotic conditions",
      blocks: [
        table(
          ["Feature", "MCD", "Membranous", "FSGS"],
          [
            ["Typical age", "Children; adult cases", "Adults", "Children or adults"],
            ["Pathology", "Podocyte injury", "Subepithelial immune deposits", "Podocyte injury, segmental scar"],
            ["LM", "Normal glomeruli", "Thick capillary wall", "Focal segmental sclerosis/hyalinosis"],
            ["IF", "Negative", "Granular IgG/C3", "Nonspecific IgM/C3 trapping in sclerosis"],
            ["EM", "Diffuse effacement", "Deposits and effacement", "Effacement, variable between causes"],
            [
              "Course",
              "Often steroid sensitive, relapses possible",
              "Variable, thrombotic risk",
              "Often less steroid responsive; progressive CKD risk",
            ],
          ],
        ),
        points(
          "Secondary nephrotic causes",
          "Diabetic nephropathy :- GBM thickening, mesangial expansion and nodular sclerosis.",
          "Amyloidosis :- extracellular Congo-red positive amyloid.",
          "Lupus class V :- membranous immune complex pattern, often full-house staining.",
          "FSGS may be primary, genetic or secondary/adaptive (reduced nephron mass, obesity, HIV and other factors).",
        ),
      ],
    },
    {
      id: "assessment",
      title: "Clinical assessment and treatment principles",
      blocks: [
        flow(
          "Clinical sequence",
          [
            "Confirm syndrome",
            "Urinalysis, quantified protein excretion, serum albumin, creatinine/eGFR, lipids and BP.",
          ],
          [
            "Identify cause",
            "History, diabetes/autoimmune/infection studies, anti-PLA2R where indicated; renal biopsy by age and presentation.",
          ],
          [
            "Support renal function",
            "Sodium moderation, oedema management and ACEi/ARB where appropriate; monitor creatinine/potassium. SGLT2 inhibitor in eligible CKD.",
          ],
          [
            "Treat cause and complications",
            "Disease-specific immunosuppression only when indicated; evaluate thrombosis, vaccination/infection prevention and renal replacement if necessary.",
          ],
        ),
        points(
          "Adult MCD regimen example (KDIGO)",
          "Prednisone/prednisolone orally 1 mg/kg/day (maximum 80 mg) for induction when indicated; alternative schedules exist. High-dose period should not exceed 16 weeks; taper after remission under nephrology supervision.",
          "Children follow weight/body-surface-area based protocols; do not apply adult dosing.",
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
            ["Nephrotic syndrome", "Proteinuria, low albumin, oedema, hyperlipidaemia, lipiduria."],
            ["Membranous", "Anti-PLA2R, subepithelial deposits, silver spikes, granular IgG/C3."],
            ["MCD", "Normal LM, negative IF, diffuse effacement on EM; steroid-sensitive commonly."],
            ["FSGS", "Focal segmental scar, podocyte injury."],
            [
              "Treatment",
              "Quantify proteinuria and assess cause; manage oedema/BP, thrombosis risk and disease-specific therapy.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Kidney", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["KDIGO Glomerular Diseases guideline", "https://kdigo.org/guidelines/gd/"],
    [
      "KDIGO Nephrotic Syndrome in Children guideline",
      "https://kdigo.org/guidelines/nephrotic-syndrome-in-children/",
    ],
  ],
};
