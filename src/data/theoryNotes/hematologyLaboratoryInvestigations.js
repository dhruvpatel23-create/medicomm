import { flow, illustration, points, table } from "./noteBlocks.js";
export default {
  title: "Hematology laboratory investigations",
  definition: [
    "Hematology laboratory investigations evaluate blood cells, haemostasis, inflammatory sedimentation and bone marrow; specimen selection, collection, processing and interpretation are essential to valid results.",
  ],
  classificationStyle: "flowchart",
  classification: [
    {
      group: "Specimen anticoagulation",
      types: [
        ["EDTA", "Chelates calcium; preferred CBC and blood film anticoagulant."],
        ["Citrate", "Reversibly binds calcium; coagulation tests and ESR method-dependent."],
        ["Heparin / fluoride combinations", "Specialised chemistry/blood gas or glucose specimens."],
        ["CPDA / ACD", "Blood collection and preservation or specialised cellular tests."],
      ],
    },
    {
      group: "Laboratory procedures",
      types: [
        ["ESR", "Measures erythrocyte sedimentation in vertical column."],
        ["Bone marrow aspirate", "Cellular morphology and differential, ancillary tests."],
        ["Trephine biopsy", "Marrow architecture, cellularity, fibrosis and infiltration."],
      ],
    },
  ],
  highlightTerms: [
    "EDTA",
    "sodium citrate",
    "heparin",
    "fluoride",
    "oxalate",
    "CPDA-1",
    "9:1",
    "Westergren",
    "Wintrobe",
    "rouleaux",
    "ESR",
    "fibrinogen",
    "bone marrow aspiration",
    "trephine biopsy",
    "posterior iliac crest",
    "M:E ratio",
    "megakaryocytes",
    "Prussian blue",
    "dry tap",
    "flow cytometry",
  ],
  sections: [
    {
      id: "anticoagulants",
      title: "Anticoagulants in hematology and specimen handling",
      blocks: [
        points(
          "Principle",
          "Anticoagulants preserve whole blood/plasma by preventing the coagulation cascade. Select chemical, concentration and blood:additive ratio according to test.",
          "Serum is obtained after clotting; plasma retains coagulation factors. Tube cap colours vary by manufacturer, verify additive.",
        ),
        table(
          ["Anticoagulant / additive", "Mechanism and concentration", "Use / limitations"],
          [
            [
              "K₂EDTA (lavender/purple)",
              "Chelates calcium; commonly 1.5–2.2 mg/mL whole blood (manufacturer specified)",
              [
                "CBC, platelet count, peripheral smear, Hb studies as indicated",
                "Preserves morphology when timely; excess EDTA may shrink RBCs, affect counts; platelet clumping can cause pseudothrombocytopenia",
                "Unsuitable for routine coagulation and calcium assays",
              ],
            ],
            [
              "Sodium citrate 3.2% (light blue)",
              "Reversible Ca²⁺ binding; 0.109 mol/L, 9 parts blood : 1 part citrate for coagulation",
              [
                "PT, APTT, fibrinogen and other coagulation tests",
                "Fill to mark; adjust citrate in hematocrit >55% per lab formula; clots/underfill distort results",
              ],
            ],
            [
              "Citrate ESR (black or method-specific)",
              "Classical diluted Westergren: 4 parts blood : 1 part citrate (validated method; 3.8% citrate traditional)",
              "ESR; modern validated EDTA-based Westergren systems differ. Use specified tube/method.",
            ],
            [
              "Heparin (green)",
              "Potentiates antithrombin, inhibits thrombin/factor Xa",
              "Plasma chemistry, blood gases (balanced heparin); poor differential morphology/clumping for routine CBC.",
            ],
            [
              "Fluoride/oxalate (gray)",
              "Oxalate binds calcium; fluoride inhibits glycolysis (not immediate)",
              "Glucose/lactate depending on method; not routine CBC or coagulation.",
            ],
            [
              "Double oxalate (historical)",
              "Ammonium/potassium oxalate precipitate calcium; opposite osmotic effects",
              "Older hematology/ESR techniques; EDTA preferred currently.",
            ],
            [
              "ACD / CPDA-1",
              "Citrate chelation, dextrose supports RBC metabolism; phosphate/adenine improve storage",
              "Blood bank collection/storage; ACD for selected immunohematology/cellular studies. Use validated collection system.",
            ],
          ],
        ),
        flow(
          "Preanalytical checks",
          [
            "Identify patient and test",
            "Correct patient identifiers, test request, collection time and tube/additive.",
          ],
          [
            "Collect appropriate volume",
            "Minimise prolonged tourniquet/haemolysis; fill citrate precisely, gently invert additive tubes according to manufacturer.",
          ],
          [
            "Inspect specimen",
            "Check clots, underfill, haemolysis, contamination, lipaemia or delayed processing; reject/qualify unsuitable specimen per lab policy.",
          ],
          [
            "Transport and process",
            "Use required time/temperature/centrifugation; make timely smear, validate analyzer/quality controls; report units and reference range.",
          ],
        ),
        points(
          "Important errors",
          "EDTA contamination of chemistry sample may falsely raise potassium and lower calcium.",
          "Clot in EDTA sample reduces platelet/cell counts; do not simply remove clot and report.",
          "Underfilled citrate increases relative citrate and may prolong clotting times; extreme hematocrit needs adjustment.",
        ),
      ],
    },
    {
      id: "esr",
      title: "Erythrocyte sedimentation rate (ESR)",
      blocks: [
        points(
          "Definition",
          "Distance erythrocytes settle in a vertical anticoagulated blood column in one hour, reported mm/h.",
          "Nonspecific marker influenced by plasma proteins, RBC size/shape, hematocrit and technical variables.",
        ),
        flow(
          "Principle :- sedimentation",
          [
            "Aggregation / rouleaux formation (~first 10 min)",
            "Fibrinogen and immunoglobulins reduce repulsive zeta potential, allowing RBC stacks.",
          ],
          [
            "Rapid settling (~next 40 min)",
            "Rouleaux/aggregates settle under gravity faster than individual RBCs.",
          ],
          [
            "Packing phase (~last 10 min)",
            "Packed erythrocytes at bottom slow further descent; read clear plasma column at 60 min.",
          ],
        ),
        table(
          ["Feature", "Westergren (reference basis)", "Wintrobe (historical)"],
          [
            ["Tube", "200-mm graduated column", "100-mm graduated tube, closed bottom"],
            [
              "Sample",
              "Classical citrate dilution 4:1 or validated EDTA-based method",
              "Undiluted anticoagulated blood",
            ],
            [
              "Procedure",
              "Fill to zero, stand truly vertical and undisturbed, read mm of clear plasma after 1 h",
              "Fill to zero, upright 1 h; read plasma column",
            ],
            [
              "Sensitivity",
              "More sensitive at high ESR",
              "Shorter tube, less sensitive at high values; tube also used for PCV",
            ],
          ],
        ),
        points(
          "Reference intervals (examples, Westergren)",
          "Adults often quoted men 0–15 mm/h, women 0–20 mm/h under age 50; upper limits increase with age and vary by method/lab.",
          "Use local age/sex/pregnancy reference intervals; ESR is not a disease-specific diagnosis.",
        ),
        table(
          ["Increased ESR", "Decreased ESR / limitations"],
          [
            [
              "Acute/chronic inflammation, infection including TB, autoimmune disease, malignancy, high fibrinogen/immunoglobulins",
              "Polycythaemia/high hematocrit, marked microcytosis or abnormal RBC shape (sickle cells, spherocytes) reduce settling",
            ],
            [
              "Anemia, pregnancy, older age; increased rouleaux in paraproteinaemia",
              "Low fibrinogen and certain technical factors",
            ],
            [
              "Tilted tube, vibration, high temperature can spuriously raise results",
              "Clots, delay, wrong ratio, low temperature and tube variation can invalidate results",
            ],
          ],
        ),
        points(
          "Clinical utility",
          "Monitor inflammatory disease activity (e.g. temporal arteritis, rheumatic disease) with clinical context and other markers such as CRP. ESR may lag clinical change.",
        ),
      ],
    },
    {
      id: "marrow",
      title: "Bone marrow examination :- indications and sampling",
      blocks: [
        points(
          "Indications",
          "Unexplained cytopenia/pancytopenia, persistent abnormal blood counts, suspected leukemia/MDS/lymphoma/myeloma or marrow infiltration.",
          "Assess iron stores in selected cases, unexplained fever with specific suspicion, staging/response to hematologic malignancy; consider peripheral tests first.",
        ),
        table(
          ["Feature", "Aspiration", "Trephine biopsy"],
          [
            ["Material", "Liquid marrow particles and cells", "Solid core of marrow with trabecular bone"],
            [
              "Preferred site",
              "Posterior superior iliac crest; anterior iliac crest selected. Sternal aspiration only in selected experienced adults; no sternal trephine.",
              "Posterior iliac crest most common",
            ],
            [
              "Information",
              "Cell morphology, differential, M:E ratio, iron, cytochemistry, flow/genetics",
              "Architecture, cellularity, fibrosis, focal infiltrate, tumour distribution and granulomas",
            ],
            [
              "Stains",
              "Wright-Giemsa/MGG, Prussian blue; special stains as indicated",
              "H&E after appropriate fixation/decalcification; reticulin/trichrome, IHC as indicated",
            ],
            [
              "Limitation",
              "Haemodilution or dry tap; focal lesions missed",
              "Less cytological detail; fixation/decalcification may affect ancillary tests",
            ],
          ],
        ),
        flow(
          "Bone marrow aspiration / biopsy sequence",
          [
            "Prepare and verify indication",
            "Consent, patient identification, review bleeding risk, explain pain control; asepsis and local anaesthesia including periosteum.",
          ],
          [
            "Access posterior iliac crest",
            "Position safely; sterile marrow needle through cortex into medullary space; protect nearby structures and avoid inappropriate sites.",
          ],
          [
            "Aspirate small first pull",
            "Withdraw small marrow aliquot promptly for morphology to limit haemodilution; make particle/crush smears. Subsequent samples for flow/cytogenetics/molecular/culture in correct media.",
          ],
          [
            "Trephine core if indicated",
            "Separate biopsy needle obtains intact representative core; avoid crush. Fix/decalcify per laboratory protocol, touch imprints useful.",
          ],
          [
            "Aftercare and report",
            "Pressure dressing/haemostasis, monitor bleeding or pain; label site and specimen. Integrate peripheral count, morphology, biopsy and ancillary data.",
          ],
        ),
        illustration(
          "bone-marrow-smear-biopsy",
          "Normal representative marrow aspirate and trephine biopsy illustrating complementary cellular and architectural assessment.",
          [
            "1. Aspirate :- mixed haematopoietic precursors and prominent megakaryocyte.",
            "2. Trephine :- trabecular bone and intertrabecular cells with fat spaces.",
          ],
          1536,
          1024,
          [
            [25, 48],
            [75, 50],
          ],
        ),
        points(
          "Complications and dry tap",
          "Pain, minor bleeding, infection rare; severe bleeding risk requires individual procedural planning.",
          "Dry tap :- inability to aspirate due to fibrosis, packed marrow or technical issues; obtain core/touch imprints and correlate, e.g. myelofibrosis or hairy cell leukemia.",
        ),
      ],
    },
    {
      id: "interpretation",
      title: "Marrow examination :- systematic reporting",
      blocks: [
        table(
          ["Parameter", "Assess / normal teaching range"],
          [
            [
              "Adequacy",
              "Particles, cellular trails, absence of excessive peripheral-blood dilution; adequate core length as lab standard.",
            ],
            [
              "Cellularity",
              "Assess on trephine as proportion of haematopoietic cells vs fat; varies by age (rough teaching heuristic ~100 minus age ±20%, not a fixed diagnostic cutoff).",
            ],
            [
              "Myeloid : erythroid ratio (M:E)",
              "Approx. 2:1–4:1 adults; increased with myeloid expansion or erythroid hypoplasia; reduced with erythroid hyperplasia or myeloid hypoplasia.",
            ],
            [
              "Erythropoiesis",
              "Normoblastic maturation or megaloblastic/dysplastic change; proportion and maturation pattern.",
            ],
            [
              "Granulopoiesis",
              "Maturation, dysplasia, proportion of blasts and lineages; normal blasts <5% of marrow nucleated cells.",
            ],
            ["Megakaryocytes", "Number, size, nuclear lobulation and distribution; abnormal clustering/atypia."],
            ["Lymphoid/plasma cells", "Quantity, morphology and clonality when indicated."],
            [
              "Iron stores",
              "Prussian blue stain in particles; iron deficiency reduces storage iron. Ring sideroblasts identified by stain and defined criteria.",
            ],
            [
              "Fibrosis / infiltrates",
              "Reticulin grading, collagen, granulomas, metastatic tumour or hematolymphoid infiltrate on trephine.",
            ],
            [
              "Ancillary tests",
              "Flow cytometry, cytogenetics/FISH, molecular studies, IHC, cytochemistry or microbiology depending on suspicion.",
            ],
          ],
        ),
        table(
          ["Disease", "Typical marrow finding"],
          [
            ["Aplastic anemia", "Marked hypocellularity with fat replacement."],
            ["Megaloblastic anemia", "Hypercellular; nuclear-cytoplasmic asynchrony, giant metamyelocytes."],
            ["Iron deficiency anemia", "Reduced/absent stainable marrow iron, erythroid changes."],
            ["Acute leukemia", "Blast proliferation; modern subtype-specific criteria plus genetics/flow."],
            ["Myeloma", "Clonal plasma cell infiltration, light-chain restriction."],
            ["Myelofibrosis", "Atypical megakaryocytes with reticulin/collagen fibrosis; dry tap common."],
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
            ["EDTA", "CBC and blood film; chelates calcium."],
            ["Citrate", "Coagulation 9:1 blood:additive; classical Westergren 4:1."],
            ["ESR", "Rouleaux → settling → packing; mm/h, influenced by proteins/RBCs/technique."],
            ["Aspirate vs trephine", "Cell detail/differential vs architecture/cellularity/fibrosis."],
            ["M:E ratio", "Approximately 2–4:1, interpret with lineage counts and clinical data."],
          ],
        ),
      ],
    },
  ],
  sources: [
    ["ICSH :- Westergren reference method", "https://pubmed.ncbi.nlm.nih.gov/21352508/"],
    ["StatPearls :- Erythrocyte Sedimentation Rate", "https://www.ncbi.nlm.nih.gov/books/NBK557485/"],
    [
      "ICSH guidelines for standardization of bone marrow specimens and reports",
      "https://pubmed.ncbi.nlm.nih.gov/18834436/",
    ],
    ["WHO :- Drawing blood best practices", "https://www.ncbi.nlm.nih.gov/books/NBK138650/"],
  ],
};
