import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 41, 43 and 44", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

export const diuretics = {
  title: "Diuretics",
  definition: ["Diuretics increase urine formation by changing solute or water handling. Most improve fluid overload by increasing sodium excretion. Their site of action predicts potency and electrolyte effects."],
  highlightTerms: ["NKCC2", "NCC", "ENaC", "acetazolamide", "mannitol", "hypokalaemia", "hyperkalaemia"],
  sections: [
    { id: "nephron", title: "Sites of diuretic action", blocks: [
      { image: "/theory-notes/pharmacology/diuretic-nephron.webp", width: 1752, height: 897, alt: "Nephron with sites for acetazolamide, loop diuretics, thiazides and potassium-sparing drugs.", labels: ["Proximal tubule: carbonic anhydrase.", "Thick ascending limb: NKCC2.", "Distal convoluted tubule: NCC.", "Late distal nephron and collecting duct: aldosterone or ENaC."], caption: "Follow the direction of filtrate to locate each target." },
      points("Why site matters", "The thick ascending limb normally reabsorbs a large fraction of filtered sodium. Loop blockade gives a high ceiling for natriuresis.", "Blocking earlier segments increases distal sodium delivery. If distal sodium enters through ENaC, potassium and hydrogen secretion can rise."),
    ] },
    { id: "classes", title: "Individual classes by target", blocks: [
      ...drugProfile("Carbonic anhydrase inhibitors", ["Acetazolamide inhibits carbonic anhydrase in the proximal tubule.", "Less bicarbonate and sodium are reclaimed, so urine becomes alkaline and plasma bicarbonate falls.", "Distal sodium recovery and falling bicarbonate limit sustained diuresis."], [
        ["Acetazolamide", ["Selected glaucoma, altitude illness, intracranial hypertension or metabolic alkalosis.", "Reduces aqueous humour and CSF production through carbonic anhydrase blockade."], ["Hyperchloraemic metabolic acidosis, hypokalaemia, paraesthesias and calcium phosphate stones."], "Avoid significant liver disease because of encephalopathy risk. Review renal function and baseline acidosis."],
      ]),
      ...drugProfile("Osmotic diuretics", ["IV mannitol is filtered and remains largely in tubular fluid.", "Osmotically retained water reduces water reabsorption in water-permeable segments.", "It initially expands extracellular volume before diuresis. This can worsen pulmonary congestion."], [
        ["Mannitol", "Selected acute raised intracranial or intraocular pressure under monitored care.", "Pulmonary oedema, dehydration, sodium disturbances and kidney injury.", "Avoid established anuria or severe pulmonary congestion. Follow osmolar and renal monitoring."],
      ]),
      ...drugProfile("Loop diuretics", ["Loop drugs inhibit NKCC2 in the thick ascending limb.", "The medullary concentration gradient and lumen-positive voltage fall. Urinary losses of water, sodium, calcium and magnesium rise.", "Distal sodium delivery increases potassium and hydrogen loss, which can cause hypokalaemic alkalosis."], [
        [["Furosemide", "Bumetanide", "Torsemide"], "Congestion in heart failure and selected renal or hepatic oedema. IV loop therapy is used for acute pulmonary congestion.", "Hypovolaemia, hypokalaemia, hypomagnesaemia, metabolic alkalosis and hyperuricaemia. Ototoxicity is more likely with rapid high IV exposure.", "Monitor weight, kidney function and electrolytes. Review concurrent ototoxic medicines."],
        ["Ethacrynic acid", "Selected high-ceiling diuretic when a non-sulfonamide loop option is needed.", "Prominent ototoxicity risk, electrolyte loss and GI effects.", "Use with close hearing and electrolyte monitoring when indicated."],
      ]),
      ...drugProfile("Thiazides and thiazide-like drugs", ["These agents block the Na⁺–Cl⁻ cotransporter NCC in the distal convoluted tubule.", "They increase salt excretion and enhance calcium reabsorption. Long-term BP lowering also reflects reduced vascular resistance."], [
        [["Hydrochlorothiazide", "Chlorthalidone", "Indapamide"], "Hypertension, selected recurrent calcium stone cases and selected nephrogenic diabetes insipidus.", "Hyponatraemia, hypokalaemia, alkalosis, hyperuricaemia and glucose changes. Hypercalcaemia may occur.", "Check electrolytes and kidney function. Consider gout and fall risk."],
        ["Metolazone", "Selected add-on to a loop diuretic for resistant congestion.", "Substantial sodium and potassium loss, hypovolaemia and kidney dysfunction.", "Use with close laboratory and volume monitoring."],
      ]),
      ...drugProfile("Mineralocorticoid receptor antagonists", ["Block aldosterone-dependent expression of ENaC and sodium pumps in principal cells.", "Sodium reabsorption and potassium secretion fall. The effect develops through changes in gene expression."], [
        [["Spironolactone", "Eplerenone"], "Selected HFrEF or resistant hypertension. Spironolactone is also useful in aldosterone-mediated cirrhotic ascites.", "Hyperkalaemia and kidney-function changes. Spironolactone may cause gynaecomastia and menstrual effects.", "Check kidney function, potassium and interacting RAAS drugs."],
      ]),
      ...drugProfile("Epithelial sodium-channel blockers", ["Amiloride and triamterene directly block ENaC in the late distal nephron.", "Less sodium enters principal cells, reducing the electrical drive for potassium secretion."], [
        ["Amiloride", "Limit potassium loss with other diuretics. Selected lithium-induced nephrogenic diabetes insipidus and Liddle syndrome.", "Hyperkalaemia and GI upset.", "Avoid significant hyperkalaemia or unsuitable renal function."],
        ["Triamterene", "Selected thiazide combinations to limit potassium loss.", "Hyperkalaemia and possible stones.", "Monitor renal function and avoid unnecessary potassium supplements."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Calcium handling","Loops increase urinary calcium. Thiazides decrease urinary calcium."],
      ["Acid–base effects","Acetazolamide can cause metabolic acidosis. Loops and thiazides can cause metabolic alkalosis."],
      ["Management","Use loops for congestion and thiazide-type drugs commonly for BP. Monitor volume, renal function, sodium and potassium. Review hyperkalaemia with potassium-sparing drugs."],
    ])] },
  ],
  sources: [tripathi, charts, ["NCBI Bookshelf, Loop Diuretics", "https://www.ncbi.nlm.nih.gov/books/NBK546656/"], ["AHA/ACC/HFSA heart failure guideline", "https://www.jacc.org/doi/10.1016/j.jacc.2021.12.012"]],
};

export const haematinics = {
  title: "Drugs for anemia and hematopoiesis",
  definition: ["Haematinics replace substrates required to produce normal red cells. Hematopoietic growth factors stimulate specific marrow lineages. Identify the cause of anaemia before choosing treatment."],
  highlightTerms: ["elemental iron", "hepcidin", "ferroportin", "folate", "vitamin B₁₂", "epoetin", "G-CSF"],
  sections: [
    { id: "assessment", title: "Identify the deficiency or marrow problem", blocks: [
      points("Interpret the pattern", "Iron deficiency is often microcytic. Low ferritin supports deficiency, but inflammation may raise ferritin. Interpret transferrin saturation and the clinical context.", "Folate or B₁₂ deficiency can cause macrocytosis and megaloblastic changes. Check for neuropathy or impaired proprioception suggesting B₁₂ deficiency.", "Investigate blood loss, diet, malabsorption or chronic inflammation. Replacing a nutrient does not address the cause of recurrent deficiency."),
    ] },
    { id: "replacement", title: "Iron and maturation factors", blocks: [
      ...drugProfile("Oral iron", ["Ferrous iron is absorbed mainly in the duodenum, then exported by ferroportin and transported on transferrin.", "Hepcidin blocks ferroportin. Inflammation and recent iron exposure can limit absorption.", "Prescribe by elemental iron content. Once-daily dosing is usually sufficient, and alternate-day dosing can improve tolerance in selected adults."], [
        [["Ferrous sulfate", "Ferrous fumarate", "Ferrous gluconate"], "Iron deficiency anaemia when absorption and tolerability are adequate.", "Nausea, constipation, abdominal pain and dark stools. Accidental overdose is dangerous, especially in children.", "Review calcium, antacids, levothyroxine and chelatable antibiotics. Check early response and replenish stores after haemoglobin improves."],
      ]),
      ...drugProfile("Intravenous iron", ["IV iron bypasses intestinal absorption. Macrophages process the iron–carbohydrate complex and iron becomes available to transferrin.", "Different products allow different infusion schedules and total replacement doses."], [
        ["Iron sucrose", "Iron deficiency where oral therapy fails or in selected CKD protocols.", "Infusion reactions, hypotension and possible site staining after extravasation.", "Often requires several doses. Follow preparation-specific limits."],
        [["Ferric carboxymaltose", "Ferric derisomaltose"], "Larger replacement doses in selected patients.", "Infusion reactions. Ferric carboxymaltose can cause clinically important hypophosphataemia.", "Check phosphate in at-risk or repeatedly treated patients and follow product protocols."],
        ["Iron dextran", "Selected IV replacement using a product-specific protocol.", "Hypersensitivity, including anaphylaxis.", "Observe for reactions and follow labelled test-dose requirements where applicable."],
      ]),
      ...drugProfile("Folic acid and folinic acid", ["Reduced folates carry one-carbon units for thymidylate and purine synthesis.", "Deficiency slows DNA replication in erythroid precursors and produces megaloblastosis.", "Folinic acid is already reduced and bypasses dihydrofolate reductase blockade."], [
        ["Folic acid", "Folate deficiency and neural tube defect prevention under risk-specific dosing guidance.", "Usually well tolerated. Folate alone can correct blood indices while untreated vitamin B₁₂-related neurological damage progresses.", "Exclude or treat B₁₂ deficiency when possible before giving folate alone for macrocytic anaemia."],
        ["Folinic acid (leucovorin)", "Protocol-specific methotrexate rescue and selected oncology regimens.", "Rare hypersensitivity. Can increase fluoropyrimidine toxicity when combined intentionally.", "Follow timing and dose linked to methotrexate levels and kidney function."],
      ]),
      ...drugProfile("Vitamin B₁₂", ["Cobalamin is needed for methionine synthase and methylmalonyl-CoA mutase.", "Deficiency causes impaired DNA synthesis plus neurological injury. These may occur together or independently."], [
        [["Hydroxocobalamin", "Cyanocobalamin"], "Confirmed or strongly suspected B₁₂ deficiency, with route chosen according to cause and severity.", "Injection-site reactions and rare hypersensitivity.", "Use prompt replacement when neurological involvement is suspected. Long-term therapy may be required in irreversible malabsorption."],
      ]),
    ] },
    { id: "growth", title: "Hematopoietic growth factors", blocks: [
      ...drugProfile("Erythropoiesis-stimulating agents", ["Epoetin and darbepoetin activate receptors on erythroid progenitors and support their survival and differentiation.", "Response requires usable iron. The goal is to reduce transfusion exposure in eligible patients rather than normalize haemoglobin."], [
        [["Epoetin alfa", "Darbepoetin alfa"], "Selected CKD anaemia and limited chemotherapy-associated indications under specialist guidance.", "Hypertension, thrombosis, stroke risk and rare pure red-cell aplasia.", "Address iron status first and monitor BP and haemoglobin. Avoid uncontrolled hypertension and inappropriate cancer use."],
      ]),
      ...drugProfile("Granulocyte and granulocyte–macrophage factors", ["G-CSF stimulates neutrophil progenitors. Pegylation prolongs filgrastim action.", "GM-CSF acts on a wider set of myeloid progenitors."], [
        [["Filgrastim", "Pegfilgrastim"], "Selected prevention of febrile neutropenia after chemotherapy. Filgrastim also supports stem-cell mobilization.", "Bone pain, leukocytosis and rare splenic rupture or respiratory complications.", "Use regimen-specific timing around chemotherapy and monitor counts."],
        ["Sargramostim", "Selected myeloid recovery contexts, including transplantation protocols.", "Fever, fluid retention and capillary leak.", "Monitor cardiorespiratory status and count response."],
      ]),
      ...drugProfile("Thrombopoietin receptor agonists", ["These drugs activate c-Mpl signalling, increasing megakaryocyte maturation and platelet production."], [
        [["Romiplostim", "Eltrombopag", "Avatrombopag"], "Selected thrombocytopenic conditions, including eligible immune thrombocytopenia. Indications vary by product.", "Thrombosis risk. Eltrombopag can raise liver enzymes.", "Titrate to a safe platelet count. Review liver monitoring and eltrombopag interactions with polyvalent cations."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Iron treatment","Confirm deficiency and investigate the cause. Oral iron is often first-line. IV iron is useful if oral therapy is unsuitable or ineffective."],
      ["Folate safety","Assess B₁₂ before treating macrocytic anaemia with folate alone."],
      ["Growth factors","EPO supports erythropoiesis. G-CSF supports neutrophils. TPO agonists support platelet production."],
      ["Monitoring","Follow haemoglobin and iron status. Use lineage-specific monitoring and adverse-effect precautions with growth factors."],
    ])] },
  ],
  sources: [tripathi, charts, ["AGA clinical practice update on iron deficiency anaemia", "https://pubmed.ncbi.nlm.nih.gov/38864796/"], ["NICE NG239, Vitamin B12 deficiency", "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations"]],
};
