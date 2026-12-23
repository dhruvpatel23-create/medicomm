import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Body fluid and organ function tests",
  definition: [
    "Laboratory examination of body fluids and organ function tests identifies physiological abnormalities, infection, tissue injury and impaired organ reserve.",
    "Results require correct specimen collection, age/method-specific reference intervals and clinical correlation.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Body fluid tests",
      types: [
        ["CSF examination", "Pressure, physical, cellular, biochemical and microbiological analysis."],
        ["Semen analysis", "Macroscopic and microscopic assessment of male reproductive function."],
      ],
    },
    {
      group: "Organ function tests",
      types: [
        ["LFT", "Hepatic injury, cholestasis and synthetic function."],
        ["RFT", "Glomerular filtration, tubular function, renal injury and electrolytes."],
        ["TFT", "Hypothalamic–pituitary–thyroid axis and circulating thyroid hormones."],
      ],
    },
  ],
  highlightTerms: [
    "opening pressure",
    "CSF",
    "xanthochromia",
    "neutrophils",
    "lymphocytes",
    "CSF glucose",
    "oligoclonal bands",
    "WHO 2021",
    "sperm concentration",
    "progressive motility",
    "vitality",
    "azoospermia",
    "ALT",
    "AST",
    "ALP",
    "GGT",
    "bilirubin",
    "albumin",
    "INR",
    "eGFR",
    "UACR",
    "creatinine",
    "TSH",
    "free T4",
    "free T3",
    "anti-TPO",
  ],
  sections: [
    {
      id: "csf",
      title: "Cerebrospinal fluid (CSF) examination",
      blocks: [
        points(
          "Indications",
          "Suspected meningitis/encephalitis, subarachnoid haemorrhage in selected pathways, demyelination, CNS malignancy or inflammatory disease.",
          "Lumbar puncture requires assessment for contraindications (e.g. mass-effect/raised ICP risk, coagulopathy, local infection); imaging first when clinically indicated. Do not delay urgent empirical infection treatment for delayed LP.",
        ),
        flow(
          "Collection and laboratory sequence",
          [
            "Lumbar puncture",
            "Aseptic technique at appropriate lower lumbar space (e.g. L3–4/L4–5 in adults), local anaesthesia; measure opening pressure in relaxed lateral decubitus when safe.",
          ],
          [
            "Collect sequential sterile labelled tubes",
            "Assign tubes according to local protocol: chemistry, microbiology, cell count/differential and additional tests. Obtain paired blood glucose for CSF glucose interpretation.",
          ],
          [
            "Prompt transport",
            "Process cell counts and microbiology rapidly; do not refrigerate routine suspected bacterial meningitis specimen unless laboratory directs. Handle other tests by protocol.",
          ],
          [
            "Physical and cellular examination",
            "Colour, clarity, RBC/WBC count and differential; cytospin/stain when indicated.",
          ],
          [
            "Biochemistry and microbiology",
            "Protein, glucose with paired serum, Gram stain/culture, targeted PCR/antigen tests and additional tests as indicated.",
          ],
        ),
        illustration(
          "csf-and-semen",
          "Laboratory teaching comparison of inflammatory CSF cells and representative spermatozoa morphology.",
          [
            "1. CSF cytospin :- segmented neutrophils and mononuclear inflammatory cells.",
            "2. Semen microscopy :- oval sperm heads, midpieces and long tails.",
          ],
          1536,
          1024,
          [
            [25, 48],
            [75, 48],
          ],
        ),
        table(
          ["Normal adult CSF (typical approximations)", "Finding"],
          [
            ["Appearance", "Clear, colourless; no clot."],
            [
              "Opening pressure",
              "Approximately 6–25 cm H₂O in lateral decubitus; position/body habitus affect interpretation.",
            ],
            ["WBC", "0–5 cells/µL, mainly lymphocytes/monocytes."],
            ["RBC", "None expected in atraumatic specimen."],
            ["Protein", "Approximately 15–45 mg/dL (age and assay vary)."],
            [
              "Glucose",
              "Approximately 45–80 mg/dL, roughly 60% of contemporaneous serum glucose; interpret ratio and timing.",
            ],
          ],
        ),
        table(
          ["Pattern", "Cells / glucose / protein", "Characteristic tests or clues"],
          [
            [
              "Acute bacterial meningitis",
              ["Pressure often ↑; neutrophilic pleocytosis", "Glucose ↓ (CSF:serum <0.4 often), protein ↑"],
              "Gram stain, bacterial culture, susceptibility and PCR as indicated; early/treated cases may vary.",
            ],
            [
              "Viral meningitis",
              ["Often lymphocytic; neutrophils early possible", "Glucose usually normal, protein normal/mildly ↑"],
              "Targeted viral PCR (e.g. enterovirus, HSV when appropriate).",
            ],
            [
              "Tuberculous meningitis",
              ["Usually lymphocytes, early mixed cells", "Glucose ↓, protein ↑ markedly; pressure may ↑"],
              "Mycobacterial molecular test, culture and AFB stain; negative tests do not exclude.",
            ],
            [
              "Fungal meningitis",
              [
                "Lymphocytic or variable; low cell count possible in severe immunosuppression",
                "Glucose ↓, protein ↑, pressure may ↑",
              ],
              "Cryptococcal antigen, fungal culture, other tests by context.",
            ],
            [
              "Subarachnoid haemorrhage",
              "RBCs and xanthochromia after appropriate interval",
              "Distinguish traumatic tap by clinical/imaging and laboratory protocol; falling tube RBCs alone not reliable.",
            ],
            [
              "Guillain–Barré syndrome",
              "Raised protein with little/no pleocytosis (albuminocytologic dissociation)",
              "May be normal early; clinical/electrophysiological correlation.",
            ],
            [
              "Multiple sclerosis",
              "CSF-specific oligoclonal IgG bands, IgG index may rise",
              "Paired serum/CSF interpretation; supports diagnosis in context.",
            ],
          ],
        ),
        points(
          "Cytology / other tests",
          "Malignancy :- cytospin, cell morphology and flow cytometry in selected patients; adequate fresh sample important.",
          "Abnormal CSF can overlap; urgent clinical treatment for suspected meningitis should not await final cultures.",
        ),
      ],
    },
    {
      id: "semen",
      title: "Semen analysis :- WHO method and interpretation",
      blocks: [
        points(
          "Indications",
          "Male infertility, follow-up after treatment or vasectomy (different criteria for post-vasectomy specimens).",
          "WHO sixth edition (2021) provides standardised examination and lower reference distributions from fertile men; individual values alone do not prove fertility or infertility.",
        ),
        flow(
          "Collection and analysis",
          [
            "Pre-collection instructions",
            "Abstinence 2–7 days; collect complete ejaculate by masturbation into clean nontoxic wide-mouth sterile/appropriate container; avoid ordinary lubricants or condoms.",
          ],
          [
            "Document collection",
            "Record patient identification, time, abstinence, completeness, recent illness and medications. Keep appropriate temperature and transport promptly for analysis, ideally within 1 h.",
          ],
          [
            "Macroscopic assessment",
            "Measure volume, appearance, liquefaction, viscosity and pH; complete sample important.",
          ],
          [
            "Microscopic assessment",
            "After mixing and liquefaction, measure concentration with validated counting chamber, total sperm number, motility, vitality when indicated and strict morphology.",
          ],
          [
            "Interpret and repeat when abnormal",
            "Use WHO methods, quality control and clinical context; sperm production varies, repeat appropriate samples and evaluate causes.",
          ],
        ),
        table(
          ["WHO 2021 lower reference limit (5th centile)", "Approximate value"],
          [
            ["Volume", "1.4 mL"],
            ["Sperm concentration", "16 million/mL"],
            ["Total sperm number", "39 million/ejaculate"],
            ["Total motility", "42% (progressive + nonprogressive)"],
            ["Progressive motility", "30%"],
            ["Vitality", "54% live sperm"],
            ["Normal morphology (strict criteria)", "4% normal forms"],
          ],
        ),
        points(
          "Macroscopic and microscopic details",
          "Liquefaction generally within 15–30 min; assess delayed/incomplete liquefaction by laboratory protocol (usually by 60 min).",
          "pH typically ≥7.2; low pH and low volume may suggest ejaculatory duct/seminal vesicle dysfunction in context.",
          "Concentration × volume = total sperm number. Assess rapid/slow progressive, nonprogressive and immotile sperm by WHO method.",
          "Vitality (eosin-nigrosin or validated method) distinguishes dead from live immotile sperm. Peroxidase test helps distinguish leukocytes from germ cells when round cells increased.",
        ),
        table(
          ["Term", "Meaning"],
          [
            [
              "Azoospermia",
              "No sperm in ejaculate including appropriate examination of centrifuged pellet; confirm on repeat and assess obstructive vs nonobstructive cause.",
            ],
            ["Oligozoospermia", "Reduced sperm concentration/number."],
            ["Asthenozoospermia", "Reduced motility."],
            ["Teratozoospermia", "Reduced proportion of normal forms."],
            ["Necrozoospermia", "Reduced vitality / increased dead sperm."],
            ["Aspermia", "Absent ejaculate (distinct from azoospermia)."],
            [
              "Leukocytospermia",
              "≥1 million peroxidase-positive leukocytes/mL conventional threshold; assess inflammation/infection as indicated.",
            ],
          ],
        ),
        points(
          "Limitations",
          "Incomplete collection, abstinence duration, febrile illness, delay or temperature extremes affect result. Interpret multiple parameters and repeat when needed.",
          "Evaluate infertility in both partners, with clinical examination, endocrine/genetic or imaging tests as indicated.",
        ),
      ],
    },
    {
      id: "lft",
      title: "Liver function tests (LFT)",
      blocks: [
        points(
          "Classification",
          "Hepatocellular injury markers :- ALT, AST. Cholestasis markers :- ALP, GGT (±5′-nucleotidase).",
          "Excretory function :- bilirubin. Synthetic function :- albumin, PT/INR; injury enzymes alone do not measure hepatic reserve.",
        ),
        table(
          ["Test", "Interpretation"],
          [
            [
              "ALT (alanine aminotransferase)",
              "Predominantly hepatic cytosolic enzyme; rises with hepatocyte injury.",
            ],
            [
              "AST (aspartate aminotransferase)",
              "Cytosolic and mitochondrial; also skeletal muscle, heart and RBCs; less liver-specific.",
            ],
            ["ALP", "Canalicular/duct injury and obstruction; also bone, placenta, intestine."],
            ["GGT", "Supports hepatic source of elevated ALP; also induced by alcohol/drugs, nonspecific."],
            [
              "Total/direct bilirubin",
              "Unconjugated vs conjugated pattern in haemolysis, hepatocellular injury and cholestasis.",
            ],
            [
              "Albumin",
              "Hepatic synthesis; low in chronic liver failure but also inflammation, nutrition and protein loss.",
            ],
            [
              "PT/INR",
              "Short-half-life clotting factors reflect synthesis; vitamin K deficiency and anticoagulants confound. In cirrhosis INR does not alone predict bleeding.",
            ],
            [
              "Other selective tests",
              "Autoantibodies, viral markers, iron/copper tests and imaging identify cause.",
            ],
          ],
        ),
        table(
          ["Pattern", "Typical findings"],
          [
            ["Hepatocellular", "ALT/AST elevation predominates; e.g. viral, toxic or ischaemic hepatitis."],
            [
              "Cholestatic",
              "ALP elevation predominates with GGT and/or conjugated bilirubin; e.g. obstruction or intrahepatic cholestasis.",
            ],
            [
              "Mixed",
              "Both enzyme groups raised. R ratio = (ALT/ULN)/(ALP/ULN); ≥5 hepatocellular, ≤2 cholestatic, between 2 and 5 mixed in drug-induced liver injury context.",
            ],
            ["Alcohol-associated", "AST/ALT ratio often >1.5–2, GGT may rise; contextual and nonspecific."],
            ["Advanced cirrhosis", "Albumin ↓, INR ↑, bilirubin may ↑; aminotransferases can be modest/normal."],
          ],
        ),
        points(
          "Interpretation",
          "Common adult examples (vary by assay): bilirubin ~0.2–1.2 mg/dL, albumin ~3.5–5.0 g/dL, INR ~0.8–1.2 without anticoagulation. ALT/AST/ALP/GGT use local ULN, age and sex.",
          "Urgent assessment for encephalopathy with coagulopathy, severe jaundice/cholangitis or acute deterioration.",
        ),
      ],
    },
    {
      id: "rft",
      title: "Renal function tests (RFT)",
      blocks: [
        table(
          ["Test", "Principle / interpretation"],
          [
            [
              "Serum creatinine",
              "Endogenous filtration marker; affected by muscle mass, diet and drugs. Rises with reduced GFR, may lag acute injury.",
            ],
            [
              "Blood urea/BUN",
              "Protein catabolism product cleared largely by kidney; rises in renal failure, volume depletion, GI bleeding/catabolism; also liver/nutrition dependent.",
            ],
            [
              "eGFR",
              "Estimate GFR from creatinine (race-free CKD-EPI adult equation where appropriate); cystatin C combined estimate in selected cases. Less reliable in rapidly changing creatinine.",
            ],
            [
              "Creatinine clearance",
              "Urinary creatinine × urine flow / plasma creatinine (mL/min); timed urine collection prone to error and tubular secretion overestimates GFR.",
            ],
            [
              "Urinalysis and sediment",
              "Protein, RBC/WBC, casts, crystals, specific gravity; helps localise renal disease.",
            ],
            [
              "UACR",
              "Spot urine albumin:creatinine ratio preferred for albuminuria detection; repeat persistent elevation.",
            ],
            [
              "Electrolytes/bicarbonate",
              "Na⁺, K⁺, bicarbonate, calcium/phosphate assess tubular and CKD complications.",
            ],
            [
              "Concentrating/diluting tests",
              "Urine osmolality, specific gravity and paired serum values as indicated; evaluate ADH response and tubular function under specialist protocols.",
            ],
          ],
        ),
        table(
          ["KDIGO G category", "eGFR (mL/min/1.73 m²)"],
          [
            ["G1", "≥90"],
            ["G2", "60–89"],
            ["G3a", "45–59"],
            ["G3b", "30–44"],
            ["G4", "15–29"],
            ["G5", "<15"],
          ],
        ),
        table(
          ["Albuminuria category", "UACR mg/g"],
          [
            ["A1", "<30"],
            ["A2", "30–300"],
            ["A3", ">300"],
          ],
        ),
        points(
          "Clinical interpretation",
          "CKD :- abnormal kidney structure/function for ≥3 months; eGFR <60 or markers of kidney damage. G1/G2 alone do not establish CKD without other evidence.",
          "AKI :- creatinine rise ≥0.3 mg/dL in 48 h or ≥1.5 times baseline within 7 days, or urine output <0.5 mL/kg/h for 6 h (KDIGO). Use trend and clinical context.",
          "Common adult examples: creatinine ~0.6–1.3 mg/dL, BUN ~7–20 mg/dL (lab/sex/body composition dependent); urea and BUN are different units.",
          "Urgent assessment for severe hyperkalaemia, fluid overload, acidosis, uraemic symptoms or rapidly declining function.",
        ),
      ],
    },
    {
      id: "tft",
      title: "Thyroid function tests (TFT)",
      blocks: [
        flow(
          "Physiological feedback and test sequence",
          ["Hypothalamus releases TRH", "Stimulates anterior pituitary."],
          [
            "Pituitary TSH stimulates thyroid",
            "Iodine handling and thyroid hormone synthesis: mainly T4, converted to active T3 in tissues.",
          ],
          ["Free T4/T3 feedback", "Circulating hormone suppresses TRH/TSH."],
          [
            "Assess TSH then free hormone",
            "TSH often first-line for suspected primary dysfunction; measure FT4 and FT3 as indicated. Suspected pituitary disease requires FT4 even when TSH normal.",
          ],
        ),
        table(
          ["Test", "Interpretation"],
          [
            ["TSH", "Sensitive for primary dysfunction and monitoring; may be inappropriate for central disease."],
            ["Free T4", "Unbound circulating thyroxine, differentiates overt and subclinical dysfunction."],
            [
              "Free/total T3",
              "Useful in suspected hyperthyroidism/T3 toxicosis; affected by nonthyroidal illness.",
            ],
            [
              "Anti-TPO / anti-thyroglobulin",
              "Autoimmune thyroiditis markers; antibodies indicate cause, not hormone function alone.",
            ],
            ["TSH receptor antibody (TRAb/TSI)", "Supports Graves disease, selected pregnancy monitoring."],
            [
              "Total T4/T3",
              "Affected by binding proteins (pregnancy, oestrogens, illness); free assays interpreted by method.",
            ],
          ],
        ),
        table(
          ["Pattern", "TSH", "FT4 / FT3"],
          [
            ["Overt primary hypothyroidism", "High", "FT4 low"],
            ["Subclinical hypothyroidism", "High", "FT4 normal"],
            ["Overt primary hyperthyroidism", "Low/suppressed", "FT4 and/or T3 high"],
            ["Subclinical hyperthyroidism", "Low", "FT4/T3 normal"],
            ["Central hypothyroidism", "Low/normal/inappropriately mildly high", "FT4 low"],
            ["T3 toxicosis", "Suppressed", "FT4 normal, T3 high"],
            [
              "Nonthyroidal illness",
              "Variable; often low-normal",
              "Low T3, variable FT4; interpret after recovery as appropriate",
            ],
          ],
        ),
        points(
          "Reference examples and pitfalls",
          "Adult TSH often ~0.4–4.0 mIU/L, FT4 ~0.8–1.8 ng/dL; ranges depend on assay, pregnancy and age.",
          "Biotin interference can falsely lower TSH and raise free hormones in some assays; follow lab guidance. Drugs (amiodarone, steroids) and acute illness alter results.",
          "Evaluate discordant results before treatment; correlate symptoms, examination, antibodies and imaging when indicated.",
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
            [
              "CSF bacterial vs viral",
              "Bacterial neutrophils, low glucose, high protein; viral usually lymphocytes and normal glucose.",
            ],
            [
              "WHO semen values",
              "1.4 mL, 16 million/mL, total 39 million, total motility 42%, progressive 30%, vitality 54%, morphology 4%.",
            ],
            ["LFT", "ALT/AST injury; ALP/GGT cholestasis; bilirubin excretion; albumin/INR synthesis."],
            ["RFT", "Creatinine/eGFR filtration; UACR damage; urine sediment and electrolytes."],
            [
              "TFT",
              "Primary hypo TSH ↑ FT4 ↓; primary hyper TSH ↓ FT4/T3 ↑; central hypo low FT4 with inappropriately low/normal or mildly raised TSH.",
            ],
          ],
        ),
      ],
    },
  ],
  sources: [
    [
      "WHO laboratory manual for human semen examination, 6th edition",
      "https://www.who.int/publications/i/item/9789240030787",
    ],
    ["AAFP :- Cerebrospinal Fluid Analysis", "https://www.aafp.org/pubs/afp/issues/2021/0401/p422.html"],
    ["KDIGO CKD 2024 guideline", "https://kdigo.org/guidelines/ckd-evaluation-and-management/"],
    ["KDIGO AKI guideline", "https://kdigo.org/guidelines/acute-kidney-injury/"],
    ["American Thyroid Association :- Thyroid Function Tests", "https://www.thyroid.org/thyroid-function-tests/"],
    ["ACG :- Evaluation of Abnormal Liver Chemistries", "https://pubmed.ncbi.nlm.nih.gov/27995906/"],
  ],
};
