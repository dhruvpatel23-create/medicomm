import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Pyelonephritis",
  definition: [
    "Pyelonephritis is microbial infection involving renal pelvis, calyces and renal parenchyma, particularly tubules and interstitium.",
    "Chronic pyelonephritis is chronic tubulointerstitial scarring with associated calyceal deformity, usually related to recurrent infection in reflux or obstruction.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Acute",
      types: [
        ["Ascending", "Most common route via urethra/bladder and ureter."],
        ["Haematogenous", "Less frequent, seeding during bacteraemia."],
      ],
    },
    {
      group: "Chronic",
      types: [
        ["Reflux-associated (reflux nephropathy)", "Vesicoureteral and intrarenal reflux; irregular polar scars."],
        ["Obstructive", "Recurrent infection with urinary obstruction; scarring and calyceal dilation."],
      ],
    },
  ],
  highlightTerms: [
    "E. coli",
    "ascending infection",
    "vesicoureteral reflux",
    "intrarenal reflux",
    "obstruction",
    "neutrophilic casts",
    "papillary necrosis",
    "thyroidization",
    "calyceal blunting",
    "polar scars",
    "interstitial fibrosis",
    "hydronephrosis",
    "urosepsis",
  ],
  sections: [
    {
      id: "acute",
      title: "Acute pyelonephritis :- etiology, pathogenesis and morphology",
      blocks: [
        points(
          "Microbiology and risk factors",
          "Enteric Gram-negative bacilli, most often E. coli; Klebsiella, Proteus and other organisms; Enterococcus may occur.",
          "Female sex, pregnancy, urinary stasis/obstruction, stones, vesicoureteral reflux, instrumentation, diabetes and neurogenic bladder.",
          "S. aureus or fungi may seed kidney via blood in susceptible patients.",
        ),
        flow(
          "Mechanism :- ascending infection",
          [
            "Periurethral colonisation and bladder infection",
            "Uropathogenic bacteria use adhesins to bind urothelium.",
          ],
          ["Ascent to renal pelvis", "Reflux, urinary stasis or instrumentation facilitate ureteral ascent."],
          [
            "Intrarenal spread",
            "Bacteria enter collecting ducts and interstitium via intrarenal reflux; polar compound papillae predisposed.",
          ],
          [
            "Acute suppurative injury",
            "Neutrophils infiltrate tubules and interstitium, forming intratubular casts and focal abscesses.",
          ],
          [
            "Resolution or sequelae",
            "Treatment resolves acute infection; recurrent infection with reflux/obstruction can heal by scarring.",
          ],
        ),
        table(
          ["Morphology", "Finding"],
          [
            [
              "Gross",
              "Enlarged kidney with yellow-white focal abscesses, often wedge-shaped, from medulla toward cortex; pelvic mucosal inflammation.",
            ],
            [
              "Microscopy",
              "Patchy neutrophilic tubulointerstitial inflammation, tubular destruction and intratubular neutrophils; glomeruli often spared early.",
            ],
            [
              "Complications",
              "Papillary necrosis (diabetes, obstruction), pyonephrosis, perinephric abscess, emphysematous infection, urosepsis.",
            ],
          ],
        ),
        points(
          "Clinical features and diagnosis",
          "Fever, chills, flank pain, costovertebral angle tenderness, dysuria/frequency, nausea.",
          "Urinalysis :- pyuria, bacteriuria, leukocyte esterase, nitrite depending on pathogen, WBC casts suggest renal involvement; urine culture before treatment when feasible.",
          "CBC, renal function and cultures in severe disease; image if obstruction, complicated course or poor response suspected.",
        ),
      ],
    },
    {
      id: "chronic",
      title: "Chronic pyelonephritis :- pathogenesis",
      blocks: [
        flow(
          "Mechanism :- reflux nephropathy",
          [
            "Vesicoureteral reflux (VUR)",
            "Incompetent ureterovesical junction allows urine backflow; congenital or acquired.",
          ],
          [
            "Intrarenal reflux",
            "Urine reaches collecting ducts, particularly compound papillae at upper/lower poles.",
          ],
          [
            "Recurrent injury",
            "Infected reflux, pressure and developmental dysplasia contribute to tubulointerstitial inflammation and injury.",
          ],
          [
            "Healing by fibrosis",
            "Repeated episodes cause irregular polar corticomedullary scars over deformed calyces.",
          ],
          [
            "Nephron loss and hypertension",
            "Reduced renal mass/secondary hyperfiltration may cause proteinuria, CKD and hypertension.",
          ],
        ),
        flow(
          "Mechanism :- obstructive chronic pyelonephritis",
          [
            "Urinary outflow obstruction",
            "Stones, strictures, prostatic enlargement or congenital anomalies cause stasis and pressure.",
          ],
          [
            "Recurrent infection and pressure injury",
            "Bacterial persistence plus hydronephrotic parenchymal injury.",
          ],
          [
            "Chronic interstitial inflammation",
            "Tubular atrophy and fibrosis accumulate; renal concentrating ability falls.",
          ],
          [
            "Progressive scarring",
            "Bilateral disease or a solitary functioning kidney can progress to renal failure.",
          ],
        ),
        illustration(
          "chronic-pyelonephritis-morphology",
          "Chronic pyelonephritis showing irregular cortical scars over deformed calyces and microscopic thyroidization.",
          [
            "1. Gross :- depressed cortical scar over blunted/dilated calyx.",
            "2. Thyroidization :- atrophic dilated tubules filled with eosinophilic casts, with interstitial inflammation/fibrosis.",
          ],
          1536,
          1024,
          [
            [23, 43],
            [75, 49],
          ],
        ),
        table(
          ["Morphology", "Findings"],
          [
            [
              "Gross",
              "Irregular asymmetric cortical scars with underlying distorted, blunted or dilated calyces; polar scars especially with reflux; often unequal kidney size.",
            ],
            [
              "Microscopy",
              "Tubular atrophy and dilation with eosinophilic protein casts resembling thyroid follicles (thyroidization), interstitial fibrosis and chronic lymphoplasmacytic inflammation.",
            ],
            [
              "Other changes",
              "Periglomerular fibrosis/global sclerosis in affected areas, vascular sclerosis from hypertension; neutrophils during active infection.",
            ],
          ],
        ),
        table(
          ["Feature", "Reflux-associated", "Obstructive"],
          [
            [
              "Setting",
              "Often childhood reflux and congenital anomalies",
              "Recurrent infection with mechanical outflow obstruction",
            ],
            [
              "Gross",
              "Coarse upper/lower pole scars over distorted calyces",
              "Calyceal dilation/hydronephrosis, variable widespread scarring",
            ],
            [
              "Outcome",
              "Hypertension, proteinuria, asymmetric CKD",
              "Recurrent sepsis, progressive renal dysfunction if bilateral",
            ],
          ],
        ),
      ],
    },
    {
      id: "assessment",
      title: "Clinical features, diagnosis and treatment",
      blocks: [
        points(
          "Chronic features",
          "History of recurrent febrile UTIs or VUR; may be silent until hypertension, proteinuria, polyuria/nocturia or CKD develops.",
          "Impaired tubular concentrating function precedes advanced GFR loss in some patients.",
        ),
        table(
          ["Investigation", "Purpose"],
          [
            [
              "Urinalysis / culture",
              "Pyuria/bacteriuria during active infection; proteinuria and casts variable.",
            ],
            ["Renal function / BP", "Evaluate CKD, hypertension and electrolyte disturbances."],
            [
              "Ultrasound/CT",
              "Asymmetric kidneys, cortical thinning/scars, calyceal dilation or stones; evaluate obstruction.",
            ],
            ["DMSA scintigraphy", "Selected pediatric evaluation of renal cortical scarring."],
            ["Voiding cystourethrogram", "Selected patients to demonstrate VUR; not routine for every UTI."],
          ],
        ),
        points(
          "Treatment",
          "Acute bacterial pyelonephritis requires culture-directed antibiotic treatment, hydration and severity assessment; admit if sepsis, pregnancy or inability to tolerate oral therapy according to setting.",
          "EAU outpatient example for selected stable, nonpregnant adults :- ciprofloxacin 500–750 mg orally twice daily for 7 days when local resistance is <10% and fluoroquinolones are appropriate. Adjust for renal function, contraindications and cultures.",
          "Infected obstructed kidney is an emergency :- antibiotics plus urgent decompression via ureteric stent or percutaneous nephrostomy; address definitive cause after stabilisation.",
          "Chronic disease :- prevent recurrent infection, treat reflux/obstruction where indicated, control BP/proteinuria and monitor renal function.",
        ),
        flow(
          "Procedure :- decompression of infected obstructed kidney",
          ["Indication", "Obstruction with infection/urosepsis: urgent source control."],
          [
            "Drain collecting system",
            "Image-guided percutaneous nephrostomy or retrograde ureteric stent according to anatomy and availability; avoid bleeding or adjacent organ injury.",
          ],
          [
            "Endpoint and aftercare",
            "Establish urine drainage and obtain cultures; stabilise sepsis, then definitive stone/obstruction treatment when appropriate.",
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
            ["Commonest agent/route", "E. coli; ascending infection."],
            ["Acute morphology", "Neutrophilic tubulointerstitial inflammation, WBC casts, focal abscesses."],
            ["Chronic causes", "VUR and obstruction with repeated damage."],
            [
              "Chronic morphology",
              "Coarse irregular polar scars, blunted calyces, thyroidization and interstitial fibrosis.",
            ],
            [
              "Treatment / procedure",
              "Antibiotics for active infection, urgent decompression if infected obstruction, address reflux/stasis and CKD.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["Robbins Basic Pathology :- Kidney", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    [
      "Merck Manual :- Chronic pyelonephritis",
      "https://www.merckmanuals.com/professional/infectious-diseases/urinary-tract-infections/reflux-nephropathy-chronic-pyelonephritis",
    ],
    ["EAU Guidelines on Urological Infections", "https://uroweb.org/guidelines/urological-infections"],
  ],
};
