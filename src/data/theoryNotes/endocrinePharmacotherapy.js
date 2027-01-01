import { flow, points, table } from "./noteBlocks.js";

const kdt = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 20, 21 and 23", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed., Hormones", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

const insulin = {
  title: "Insulin and oral antidiabetics",
  definition: ["Insulin lowers blood glucose by promoting nutrient storage and limiting hepatic glucose output. Exogenous insulin replaces deficient secretion in type 1 diabetes and supplements it when needed in type 2 diabetes.", "Oral glucose-lowering medicines act at different sites, including pancreatic β cells, liver, intestine, adipose tissue and kidney."],
  highlightTerms: ["insulin receptor","GLUT4","NPH","basal","prandial","SUR1","KATP","hypoglycaemia","metformin","sulfonylureas","SGLT2","GLP-1"],
  sections: [
    { id: "insulin-action", title: "Insulin mechanism and preparations", blocks: [
      flow("Metabolic effects of insulin", ["Insulin binds its receptor tyrosine kinase", "Receptor autophosphorylation recruits insulin receptor substrates."], ["PI3K–Akt pathway activates", "GLUT4 moves to the surface of skeletal muscle and fat cells, increasing glucose uptake."], ["Storage increases and hepatic output falls", "Insulin promotes glycogen, fat and protein synthesis while suppressing gluconeogenesis, lipolysis and ketogenesis."], ["Potassium moves into cells", "Insulin increases cellular potassium uptake. This explains hypokalaemia risk during intensive IV treatment."]),
      table(["Preparation", "Profile and use", "Practical distinction"], [
        ["Rapid analogues", "Lispro, aspart and glulisine cover meals and correction. Rapid onset and duration generally about 3–5 hours.", "Timing relative to meals is product-specific. Faster formulations can have different instructions."],
        ["Regular soluble", "Slower onset after SC use, with duration commonly around 5–8 hours. Used for meals and selected supervised IV indications.", "Usually administered about 30 minutes before meals when used SC. Regular insulin is commonly used in IV DKA protocols."],
        ["NPH (isophane)", "Intermediate suspension with a recognizable peak. Often given once or twice daily depending on regimen.", "Resuspend according to product directions. Peak raises time-dependent hypoglycaemia risk."],
        ["Long and ultra-long analogues", "Glargine, detemir and degludec provide basal coverage. Degludec has a prolonged effect beyond 24 hours.", "Flatter profiles reduce some peak-related risk. Follow product instructions on timing and compatibility. Avoid mixing glargine or degludec with other insulin in the same syringe."],
        ["Premixed preparations", "Fixed prandial and intermediate/basal components in one injection.", "Convenient when daily routines are regular. Fixed ratio limits adjustment meal by meal."],
      ]),
      points("Selection and administration", "Type 1 diabetes needs basal plus prandial insulin or pump therapy. Avoid omission of basal insulin even when fasting unless a clinician provides alternative coverage.", "In type 2 diabetes consider insulin for marked symptomatic hyperglycaemia, catabolism or acute metabolic decompensation. When appropriate, outpatient basal insulin may start around 10 units SC daily or 0.1–0.2 units/kg/day and be titrated using fasting glucose.", "Verify insulin name and concentration, rotate injection sites and avoid lipohypertrophy. Use device-specific instructions and never improvise concentration conversions."),
      points("Adverse effects and management", "Hypoglycaemia is the main acute adverse effect. Other problems include weight gain, lipohypertrophy, injection reactions and hypokalaemia with intensive insulin therapy.", "For a conscious adult able to swallow, give about 15 g rapid carbohydrate and recheck after 15 minutes. Repeat if still below target. Severe hypoglycaemia or inability to swallow requires glucagon or IV glucose and urgent support.", "Use a validated emergency protocol for DKA or hyperkalaemia, with potassium and glucose monitoring."),
    ] },
    { id: "oral", title: "Oral antidiabetics by site of action", blocks: [
      flow("Metformin: suppress hepatic glucose output", ["Metformin enters hepatocytes through transporters", "Its effects on cellular energetics and signalling reduce inappropriate gluconeogenesis. AMPK-dependent and independent pathways can contribute."], ["Fasting hepatic glucose output falls", "Peripheral insulin sensitivity may improve as well. Metformin does not directly stimulate insulin secretion."], ["Hypoglycaemia risk is low when used alone", "It is a common initial option when tolerated, but cardio-renal indications can favour another class or a combination."]),
      flow("Pioglitazone: improve insulin sensitivity", ["Drug activates nuclear PPARγ", "Transcription changes in adipose tissue increase adiponectin and alter lipid handling."], ["Insulin resistance falls", "Muscle and liver respond better to endogenous insulin. Benefit develops gradually over weeks."], ["Fluid and fat effects remain", "Renal sodium retention and weight gain explain why oedema and heart failure risk matter."]),
      flow("DPP-4 inhibitors and GLP-1 agonists: enhance incretin action", ["Food triggers gut incretin release", "GLP-1 and GIP augment insulin secretion when glucose is elevated. GLP-1 also suppresses inappropriate glucagon release."], ["DPP-4 inhibitors slow incretin breakdown", "Sitagliptin prolongs endogenous GLP-1 and GIP action. It is generally weight neutral."], ["GLP-1 agonists directly activate the receptor", "Semaglutide increases satiety and can slow gastric emptying in addition to glucose-dependent effects. These agents are not usually combined with DPP-4 inhibitors."]),
      flow("SGLT2 inhibitors: lower renal glucose reabsorption", ["SGLT2 is blocked in proximal tubule", "Less filtered glucose and sodium are reabsorbed."], ["Glucosuria lowers glucose independently of insulin", "Osmotic diuresis can reduce volume. Restored tubuloglomerular feedback can reduce intraglomerular pressure."], ["Benefit and risk depend on the clinical setting", "Selected drugs protect kidney and heart outcomes. Fasting, illness or inadequate insulin can increase ketoacidosis risk even with near-normal glucose."]),
      points("Meal-targeted oral drugs", "Repaglinide and nateglinide close β-cell KATP channels like sulfonylureas but act for a shorter period. Match dosing to meals and omit the meal dose when skipping that meal, according to the product instructions.", "Acarbose and voglibose inhibit brush-border α-glucosidases and delay conversion of complex carbohydrate to absorbable sugars. This blunts postprandial rises. Undigested carbohydrates reaching the colon explain flatulence."),
      table(["Class", "Mechanism and examples", "Choosing and monitoring"], [
        ["Biguanide", "Metformin mainly lowers hepatic glucose production and improves insulin sensitivity. Minimal hypoglycaemia alone.", "GI upset and B₁₂ deficiency. Review eGFR before and during treatment. Contraindicated at eGFR <30 mL/min/1.73 m²."],
        ["Sulfonylureas / meglitinides", "Close β-cell KATP channels and increase insulin release. Repaglinide and nateglinide have shorter meal-related action.", "Hypoglycaemia and weight gain. Require functioning β cells. Adjust for age, kidney function, food intake and interactions."],
        ["Thiazolidinedione", "Pioglitazone activates PPARγ and improves insulin sensitivity in fat and other tissues.", "Slow onset. Oedema, weight gain, heart-failure exacerbation and fracture risk."],
        ["α-glucosidase inhibitors", "Acarbose, miglitol and voglibose delay intestinal carbohydrate digestion, reducing postprandial excursions.", "Flatulence and diarrhoea. Treat hypoglycaemia from concomitant insulin or secretagogues with glucose, because sucrose breakdown is delayed."],
        ["DPP-4 inhibitors", "Sitagliptin and related drugs preserve incretin activity, enhancing glucose-dependent insulin secretion and reducing glucagon.", "Weight neutral and low hypoglycaemia risk alone. Renal adjustment for most except linagliptin. Review heart failure risk with saxagliptin."],
        ["SGLT2 inhibitors", "Empagliflozin and dapagliflozin reduce proximal tubular glucose reabsorption and increase urinary glucose loss.", "Selected agents benefit heart failure and CKD. Discuss genital infections, volume depletion and euglycaemic ketoacidosis. Follow fasting and perioperative withholding guidance."],
        ["GLP-1 receptor agonist", "Oral semaglutide augments glucose-dependent insulin secretion, suppresses glucagon, slows gastric emptying and promotes satiety.", "GI intolerance, product-specific administration and patient selection. Several incretin agents are injectable and are not oral drugs."],
      ]),
      points("Treatment selection", "Individualize to HbA1c, symptoms, cardiovascular or kidney disease, weight, hypoglycaemia risk, availability and cost.", "When heart failure, CKD or atherosclerotic disease is present, prioritize agents with proven benefit when eligible. Escalate early if goals are unmet and use insulin promptly for catabolic or severe symptomatic presentations."),
    ] },
    { id: "diabetes-adverse", title: "Adverse effects, contraindications and monitoring", blocks: [
      table(["Treatment", "Adverse effects and why they occur", "Practical precautions"], [
        ["Insulin", ["Hypoglycaemia when insulin exceeds carbohydrate availability or requirements.", "Weight gain and injection-site lipohypertrophy. IV insulin can lower serum potassium."], ["Check glucose patterns, meal timing, renal function and injection sites.", "Provide hypoglycaemia education and rescue therapy. Monitor potassium during acute IV use."]],
        ["Metformin", ["Early diarrhoea, nausea and abdominal discomfort. Long-term use can reduce B₁₂.", "Lactic acidosis is rare but risk rises with marked drug accumulation or major hypoxia."], ["Take with food or titrate slowly when appropriate. Check eGFR and avoid below 30 mL/min/1.73 m².", "Review temporary withholding during severe acute illness or selected contrast procedures. Check B₁₂ if anaemia, neuropathy or risk factors."]],
        ["Sulfonylureas and meglitinides", ["Hypoglycaemia and weight gain through increased insulin output.", "Longer-acting drugs can cause prolonged episodes. Repaglinide has a major interaction with gemfibrozil."], ["Review irregular meals, age, kidney function, interacting drugs and concomitant insulin.", "Avoid glibenclamide in many older or CKD patients because risk can be prolonged."]],
        ["Pioglitazone", ["Oedema, weight gain, heart failure exacerbation and fractures.", "Possible bladder cancer concerns require individualized caution."], ["Avoid initiation in advanced heart failure according to the label. Watch for rapid weight gain or dyspnoea.", "Review liver disease and active bladder cancer."]],
        ["α-glucosidase inhibitors", ["Flatulence, diarrhoea and abdominal discomfort from colonic fermentation.", "Rare liver enzyme elevation with some agents."], ["Avoid with significant inflammatory or obstructive intestinal conditions.", "If a co-administered drug causes hypoglycaemia, give oral glucose rather than sucrose."]],
        ["DPP-4 inhibitors", ["Headache or mild upper respiratory symptoms. Rare severe joint pain, bullous pemphigoid or pancreatitis.", "Heart failure concern with saxagliptin and alogliptin."], ["Review renal dose adjustment, except for agents such as linagliptin.", "Evaluate persistent severe abdominal pain or blistering lesions."]],
        ["GLP-1 receptor agonists", ["Nausea, vomiting, diarrhoea or constipation. Gallbladder disease and possible pancreatitis.", "Delayed gastric emptying contributes to GI symptoms."], ["Titrate per product. Review severe gastroparesis, concomitant insulin and labelled thyroid tumour contraindications.", "Evaluate persistent severe abdominal pain. Follow local peri-procedure guidance."]],
        ["SGLT2 inhibitors", ["Genital fungal infections, polyuria and volume depletion. Rare ketoacidosis, sometimes with modest glucose elevation.", "Rare serious perineal infection."], ["Review kidney thresholds by indication and assess diuretic use.", "Pause for major acute illness, surgery or prolonged fasting according to the product and local protocol."]],
      ]),
    ] },
    { id: "sulfonylureas", title: "Sulfonylureas in detail", blocks: [
      flow("Sulfonylurea-stimulated insulin release", ["Drug binds SUR1", "SUR1 is the regulatory subunit of the β-cell ATP-sensitive K⁺ channel."], ["KATP channel closes", "Reduced K⁺ efflux depolarizes the β-cell membrane."], ["Calcium enters", "Voltage-gated calcium channels open and cytosolic Ca²⁺ rises."], ["Insulin granules fuse", "Exocytosis increases circulating insulin. Secretion can continue when glucose is low, explaining hypoglycaemia."]),
      { image: "/theory-notes/pharmacology/sulfonylurea-beta-cell.webp", width: 1536, height: 1024, alt: "Labelled pancreatic beta cell with KATP channel, calcium entry and insulin granule exocytosis.", labels: ["SUR1-mediated KATP closure reduces K⁺ efflux.", "Ca²⁺ entry triggers insulin granule release."], caption: "Sulfonylureas need functional β cells and can drive insulin release even at low glucose." },
      table(["Generation", "Examples and distinctions"], [
        ["First generation", "Tolbutamide and chlorpropamide. Older examples with less favourable safety. Chlorpropamide can produce prolonged hypoglycaemia and hyponatraemia."],
        ["Second generation", "Glibenclamide (glyburide), glipizide and gliclazide. Glibenclamide carries greater prolonged hypoglycaemia risk, especially in older people or CKD."],
        ["Later agent", "Glimepiride is sometimes taught as third generation, though many references class it with second-generation drugs. Hypoglycaemia remains possible."],
      ]),
      points("Prescribing and toxicity", "Use in selected type 2 diabetes when affordability or rapid oral glucose lowering matters. Avoid for type 1 diabetes and DKA.", "Missed meals, kidney dysfunction and concurrent insulin amplify hypoglycaemia risk. Counsel about symptoms and glucose monitoring.", "Prolonged or recurrent hypoglycaemia after overdose needs emergency observation, glucose and specialist-directed octreotide to suppress continued insulin release."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Basal and mealtime insulin", "NPH or long-acting analogues cover basal needs. Rapid analogues or regular insulin cover meals."],
      ["Type 1 treatment", "Provide basal and prandial insulin continuously, with monitoring and hypoglycaemia education."],
      ["Sulfonylurea mechanism", "SUR1 → KATP closure → depolarization → Ca²⁺ entry → insulin exocytosis."],
      ["Oral treatment", "Choose by comorbidity and patient goals. Metformin lowers hepatic output. SGLT2 drugs increase glucosuria. DPP-4/GLP-1 drugs enhance incretin effects."],
      ["Hypoglycaemia management", "Rapid oral glucose if awake and able to swallow. Severe hypoglycaemia needs rescue treatment and assessment."],
    ])] },
  ],
  sources: [kdt, charts, ["ADA/EASD 2026 consensus on type 2 diabetes", "https://diabetesjournals.org/care/article/49/12/2166/172591/Management-of-Type-2-Diabetes-2026-A-Consensus"], ["ADA, Standards of Care", "https://professional.diabetes.org/standards-of-care"]],
};

const glucocorticoids = {
  title: "Glucocorticoids",
  definition: ["Glucocorticoids are adrenal steroids and synthetic analogues with metabolic, anti-inflammatory and immunosuppressive actions. They replace deficient cortisol or suppress a pathological inflammatory response."],
  highlightTerms: ["glucocorticoid receptor","annexin A1","NF-κB","ACTH","HPA axis","hydrocortisone","prednisolone","dexamethasone","adrenal crisis","taper"],
  sections: [
    { id: "mechanism", title: "Mechanism, equivalence and metabolic effects", blocks: [
      flow("Glucocorticoid receptor signalling", ["Drug diffuses through membrane", "It binds a cytosolic glucocorticoid receptor associated with chaperone proteins."], ["Receptor complex enters nucleus", "It regulates transcription through response elements and interactions with other transcription factors."], ["Inflammatory mediators fall", "Reduced NF-κB/AP-1 activity decreases cytokines and COX-2. Annexin A1 and other pathways limit arachidonic-acid mediator production."], ["Immune trafficking changes", "Reduced inflammatory cell recruitment and immune activation lower tissue injury. Neutrophil demargination can increase circulating neutrophil counts."]),
      { image: "/theory-notes/pharmacology/glucocorticoid-receptor.webp", width: 1536, height: 1024, alt: "Labelled glucocorticoid entering the cell, binding its receptor, and moving to the nucleus to regulate DNA transcription.", labels: ["Cytoplasm: glucocorticoid binds its intracellular receptor.", "Nucleus: activated receptor regulates transcription at DNA response elements or through other regulatory proteins."], caption: "Simplified view of glucocorticoid binding, nuclear entry and transcriptional regulation." },
      table(["Systemic drug", "Approximate equivalent anti-inflammatory dose", "Profile"], [
        ["Hydrocortisone", "20 mg", "Short acting with meaningful mineralocorticoid activity."],
        ["Prednisone / prednisolone", "5 mg", "Intermediate duration. Prednisone is converted to prednisolone."],
        ["Methylprednisolone", "4 mg", "Intermediate duration, relatively low mineralocorticoid activity."],
        ["Dexamethasone", "0.75 mg", "Long acting. Minimal mineralocorticoid activity."],
      ]),
      points("Metabolic actions", "Increases hepatic gluconeogenesis and reduces peripheral glucose utilization. Hyperglycaemia may reveal diabetes.", "Promotes protein catabolism, muscle weakness, skin thinning and negative calcium balance.", "Redistributes body fat in sustained excess. Suppresses CRH and ACTH by feedback, causing adrenal suppression with prolonged exposure."),
      table(["Action", "Mechanism", "Clinical expression"], [
        ["Carbohydrate", "Increased gluconeogenesis and reduced insulin sensitivity.", "Postprandial hyperglycaemia and possible steroid-induced diabetes."],
        ["Protein and fat", "Protein breakdown in muscle and skin. Altered regional lipid storage with prolonged excess.", "Proximal myopathy, thin skin, bruising and central adiposity."],
        ["Bone and calcium", "Osteoblast inhibition, impaired calcium handling and changes in bone resorption.", "Osteoporosis and fragility fractures. Osteonecrosis can occur."],
        ["Immune and blood cells", "Reduced inflammatory cytokines and lymphocyte activity. Neutrophil demargination and reduced tissue migration.", "Infection risk despite a raised neutrophil count, with fewer inflammatory signs in some infections."],
        ["Salt and water", "Mineralocorticoid activity varies by drug. Hydrocortisone retains more than dexamethasone at equivalent anti-inflammatory activity.", "Fluid retention, high BP and possible hypokalaemia."],
      ]),
    ] },
    { id: "uses", title: "Therapeutic uses by indication", blocks: [
      table(["Indication", "Drug choice and rationale"], [
        ["Adrenal replacement", ["Typical adult primary adrenal insufficiency replacement is hydrocortisone 15–25 mg orally daily in 2–3 divided doses, largest on waking.", "Add mineralocorticoid replacement when aldosterone deficient. Provide illness and emergency injection education."]],
        ["Adrenal crisis", ["Adult emergency regimen: hydrocortisone 100 mg IV or IM immediately, then 200 mg over 24 hours IV or 50 mg every 6 hours.", "Restore volume with isotonic saline, give glucose if needed and treat the trigger. Do not delay steroids for tests when crisis is suspected."]],
        ["Allergic and respiratory disease", "Inhaled ICS for asthma control, intranasal steroid for allergic rhinitis, and brief systemic treatment in selected asthma exacerbations. Adrenaline remains first-line in anaphylaxis."],
        ["Autoimmune and inflammatory disease", "Control active inflammatory disease such as RA, SLE, inflammatory bowel disease and vasculitis. Use disease-specific steroid-sparing therapy when indicated."],
        ["Local inflammation", "Intra-articular, topical, ocular or inhaled therapy limits systemic exposure but can still cause local and systemic adverse effects."],
        ["Transplantation and oncology", "Part of immunosuppressive and lymphoid malignancy regimens. Dexamethasone can reduce vasogenic oedema around selected brain tumours."],
        ["Fetal maturation and monitoring tests", "Betamethasone or dexamethasone under an antenatal preterm delivery protocol. Dexamethasone suppression testing evaluates selected patients for hypercortisolism."],
      ]),
    ] },
    { id: "safety", title: "Adverse effects, precautions and withdrawal", blocks: [
      table(["System or route", "Adverse effects", "Precautions and monitoring"], [
        ["Infection", ["Bacterial, viral, fungal and opportunistic infection. Latent infection may reactivate.", "Fever and inflammatory symptoms can be masked."], ["Screen based on risk, review vaccination and prophylaxis where indicated."]],
        ["Metabolic and cardiovascular", ["Hyperglycaemia, Cushingoid features, oedema, hypertension and hypokalaemia.", "Children can have reduced growth velocity with sustained exposure."], ["Monitor glucose, BP, weight and fluid status. Track growth when appropriate."]],
        ["Bone, muscle, skin and eye", ["Osteoporosis and fracture, osteonecrosis, proximal myopathy, thin skin and impaired wound healing.", "Cataract and glaucoma with sustained exposure."], ["Assess fracture risk and need for bone protection. Review eye symptoms and arrange monitoring with sustained exposure."]],
        ["GI and psychiatric", ["GI bleeding risk increases with NSAID co-use.", "Insomnia, mood change, mania or psychosis can occur even early."], ["Review concurrent NSAIDs and ulcer history. Counsel on important changes in sleep or mood."]],
        ["Local treatment", ["Inhaled: oral thrush and dysphonia.", "Topical: skin atrophy, striae and telangiectasia. Ocular: raised IOP and infection risk."], ["Use correct route, site, potency and duration. Rinse after ICS and review large-area or occlusive topical use."]],
        ["HPA axis suppression", ["Adrenal insufficiency after sudden withdrawal or major stress in susceptible patients.", "Risk rises with supra-physiologic courses beyond about 3–4 weeks. Repeated courses, potent local exposure and interacting drugs also matter."], ["Distinguish adrenal insufficiency and steroid withdrawal from recurrence of the underlying disease. Plan taper and stress coverage when indicated."]],
      ]),
      flow("After a prolonged course", ["Confirm the underlying disease is controlled", "Taper only once anti-inflammatory treatment can be reduced."], ["Approach a physiological dose", "Reduce more gradually near replacement levels and assess for withdrawal or recurrent disease."], ["Assess recovery when needed", "Morning cortisol is a common first test under guidance, or continue a clinically monitored taper."], ["Provide stress coverage if indicated", "Patients with suspected ongoing suppression need a sick-day plan and urgent treatment if adrenal crisis is suspected."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Anti-inflammatory mechanism", "Nuclear glucocorticoid receptor alters transcription and reduces cytokine and eicosanoid pathways."],
      ["Replacement treatment", "Hydrocortisone with fludrocortisone when primary mineralocorticoid deficiency is present."],
      ["Adrenal crisis treatment", "Immediate IV/IM hydrocortisone, saline, glucose as needed and treatment of the cause."],
      ["Long-term management", "Use the lowest effective exposure, monitor harms and taper prolonged courses appropriately."],
    ])] },
  ],
  sources: [kdt, charts, ["Endocrine Society, Primary Adrenal Insufficiency", "https://www.endocrine.org/clinical-practice-guidelines/primary-adrenal-insufficiency"], ["Endocrine Society, Glucocorticoid-Induced Adrenal Insufficiency", "https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency"]],
};

const estrogens = {
  title: "Estrogens and SERMs",
  definition: ["Estrogens are steroid hormones that regulate reproductive tissues and affect bone, liver and other organs. Selective estrogen receptor modulators (SERMs) can act as estrogen agonists in some tissues and antagonists in others."],
  highlightTerms: ["estradiol","ethinylestradiol","ERα","ERβ","SERM","tamoxifen","raloxifene","clomiphene","bazedoxifene","venous thromboembolism"],
  sections: [
    { id: "mechanism", title: "Estrogen receptor signalling and actions", blocks: [
      flow("Tissue-specific estrogen response", ["Estradiol or drug binds ERα/ERβ", "The receptor changes conformation and binds regulatory DNA directly or interacts with other transcription factors."], ["Coregulators are recruited", "Coactivators and corepressors vary by tissue. SERMs produce a receptor conformation different from estradiol and from other SERMs."], ["Gene expression changes", "The same SERM can oppose breast cell proliferation while retaining agonist activity in bone or endometrium."]),
      table(["System", "Physiological or pharmacological action"], [
        ["Reproductive tract", "Endometrial proliferation, vaginal epithelial maturation and effects on cervical mucus and uterine function."],
        ["Hypothalamus and pituitary", "Feedback regulates LH and FSH. Combined contraceptives suppress follicular recruitment and the ovulatory LH surge."],
        ["Bone", "Reduces osteoclast-mediated resorption and helps maintain bone mass."],
        ["Liver", "Oral estrogen increases hepatic synthesis of binding proteins and influences coagulation and lipids. Transdermal administration reduces hepatic first-pass effects."],
      ]),
      points("Preparations", "Estradiol is the main endogenous estrogen in reproductive years. Estrone and estriol differ in potency and physiological setting.", "Ethinylestradiol has oral activity and is used in many combined contraceptives. Diethylstilbestrol is historical because of serious long-term harms."),
    ] },
    { id: "uses", title: "Clinical uses of estrogens", blocks: [
      table(["Use", "Treatment principles and limitations"], [
        ["Menopausal vasomotor symptoms", "Systemic estrogen is effective for hot flushes in suitable patients. Provide endometrial protection with a progestogen if the uterus is present, or use an approved alternative combination."],
        ["Genitourinary syndrome of menopause", "Low-dose vaginal estrogen can treat dryness, burning and dyspareunia when appropriate. Evaluate unexplained bleeding and individualize care with relevant cancer history."],
        ["Primary ovarian insufficiency or hypogonadism", "Replace physiological exposure where appropriate for symptoms, bone and reproductive tract health. If the uterus is present, plan endometrial protection."],
        ["Contraception", "Ethinylestradiol or another suitable estrogen with a progestin suppresses ovulation and supports cycle control. Screen for estrogen contraindications."],
        ["Bone effects", "Systemic menopausal hormone therapy prevents bone loss in suitable patients. Select therapy by symptom burden, fracture risk, age, time since menopause and vascular risk."],
      ]),
      points("Adverse effects and precautions", "Breast tenderness, nausea, headache and breakthrough bleeding can occur.", "Unopposed systemic estrogen raises endometrial hyperplasia and cancer risk in an intact uterus. Unexplained bleeding requires evaluation.", "Review VTE, stroke, liver disease and estrogen-sensitive malignancy. Transdermal estradiol may be preferable in some risk profiles but does not remove contraindications.", "Do not start menopausal hormone therapy solely to prevent cardiovascular disease."),
    ] },
    { id: "serms", title: "SERMs and related drugs compared", blocks: [
      flow("Tamoxifen: oppose estrogen-driven breast cell proliferation", ["Tamoxifen and active metabolites bind estrogen receptors", "Hepatic conversion, including CYP2D6, forms endoxifen."], ["Breast cells recruit a different balance of coregulators", "Tamoxifen generally inhibits estrogen-responsive proliferation in breast cells."], ["Other tissues retain partial agonist effects", "Bone may retain some estrogen-like activity. Endometrial stimulation and increased clot risk explain key adverse effects."]),
      points("Raloxifene and clomiphene", "Raloxifene acts as an estrogen agonist in bone, reducing resorption, and as an antagonist in breast tissue. It has little uterine stimulation. It reduces vertebral fractures in selected postmenopausal patients.", "Clomiphene blocks estrogen feedback at the hypothalamic–pituitary level. GnRH, FSH and LH rise → follicle recruitment and ovulation can follow. More than one follicle may mature.", "Bazedoxifene can protect the endometrium in its approved combination with conjugated estrogens. It is not interchangeable with other SERMs in a hormone therapy combination."),
      table(["Drug", "Tissue action and use", "Adverse effects / limits"], [
        ["Tamoxifen", ["Antagonist in breast tissue. Used for ER-positive breast cancer and risk reduction in selected high-risk patients.", "Partial agonist in bone and endometrium."], ["Hot flushes and VTE. Endometrial pathology and cancer risk motivate evaluation of abnormal bleeding.", "CYP2D6 inhibition can reduce active metabolite formation. Review strong inhibitors."]],
        ["Raloxifene", ["Agonist in bone and antagonist in breast, with minimal uterine stimulation.", "Used for postmenopausal osteoporosis and breast cancer risk reduction in selected patients."], ["Improves vertebral fracture risk. It is not used to treat established breast cancer or vasomotor symptoms.", "VTE, leg cramps and hot flushes."]],
        ["Clomiphene", "Antagonizes hypothalamic estrogen feedback, increasing GnRH and gonadotropin release to induce ovulation.", "Monitor for multiple pregnancy, ovarian enlargement and visual symptoms. Letrozole is preferred first-line for anovulatory infertility due to PCOS in many current guidelines."],
        ["Bazedoxifene", "SERM used with conjugated estrogens in selected patients, providing endometrial protection in that approved combination.", "Review VTE and product-specific eligibility."],
        ["Related but separate mechanisms", "Fulvestrant promotes receptor degradation. Aromatase inhibitors lower estrogen synthesis and include letrozole, anastrozole and exemestane.", "Choice for breast cancer depends on menopausal status, disease setting and specialist guidance."],
      ]),
    ] },
    { id: "estrogen-adverse", title: "Estrogen and SERM adverse effects by drug", blocks: [
      table(["Drug or route", "Adverse effects", "Contraindications and monitoring"], [
        ["Oral systemic estrogen", ["Breast tenderness, nausea, headache or bleeding.", "VTE and stroke risks depend on patient and regimen. Hepatic first-pass effects can raise triglycerides and affect clotting factors.", "Unopposed therapy raises endometrial hyperplasia and cancer risk if a uterus is present."], ["Check unexplained bleeding, prior VTE or vascular events, severe liver disease and estrogen-sensitive malignancy.", "Provide endometrial protection when needed."]],
        ["Transdermal estradiol", ["Skin irritation, breast tenderness or bleeding. Systemic effects still occur.", "Lower hepatic first-pass exposure can be preferable in selected patients."], ["Review systemic contraindications. Provide appropriate endometrial protection with an intact uterus."]],
        ["Low-dose vaginal estrogen", ["Local irritation, discharge or spotting.", "Systemic exposure is usually low with low-dose formulations."], ["Investigate unexplained bleeding. Individualize in patients with a history of estrogen-dependent cancer."]],
        ["Tamoxifen", ["Hot flushes, VTE and increased risk of endometrial pathology. Rare ocular effects.", "Strong CYP2D6 inhibitors can reduce endoxifen exposure."], ["Promptly assess abnormal uterine bleeding or symptoms of thrombosis. Review interactions with the oncology team."]],
        ["Raloxifene", ["Hot flushes, leg cramps and VTE. Fatal stroke risk may be higher in selected high-risk patients."], ["Avoid with active or past VTE. Review immobilization and stroke risk."]],
        ["Clomiphene", ["Hot flushes, ovarian enlargement, multiple pregnancy and visual disturbances.", "Ovarian hyperstimulation can occur."], ["Use after infertility assessment with appropriate cycle monitoring. Stop and seek assessment for visual symptoms."]],
        ["Aromatase inhibitors", ["Arthralgia, hot flushes and bone loss with long-term oncology use."], ["Assess bone risk in oncology. The short ovulation-induction indication has a different dosing and monitoring approach."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Estrogen mechanism", "Nuclear estrogen receptor regulates tissue-specific gene expression."],
      ["Estrogen therapy", "Treat selected menopausal symptoms or estrogen deficiency. Protect the endometrium with systemic therapy when uterus is present."],
      ["Tamoxifen vs raloxifene", "Both oppose estrogen in breast. Tamoxifen has partial endometrial agonism. Raloxifene is used for postmenopausal bone and risk reduction in selected patients."],
      ["Fertility treatment", "Clomiphene releases hypothalamic feedback. Letrozole is often first-line for anovulatory infertility in PCOS."],
    ])] },
  ],
  sources: [kdt, charts, ["NAMS 2022 Hormone Therapy Position Statement", "https://pubmed.ncbi.nlm.nih.gov/35797481/"], ["International evidence-based PCOS guideline", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10505534/"]],
};

const contraception = {
  title: "Hormonal contraception",
  definition: ["Hormonal contraceptives use a progestin alone or with an estrogen to prevent pregnancy. Mechanisms include suppressing ovulation and thickening cervical mucus. Emergency contraceptive pills are used after intercourse chiefly to delay or prevent ovulation."],
  highlightTerms: ["combined hormonal contraception","progestin-only","DMPA","levonorgestrel","ulipristal","cervical mucus","LH surge","venous thromboembolism","backup"],
  sections: [
    { id: "mechanism", title: "Mechanisms and formulations", blocks: [
      flow("How hormonal contraception prevents pregnancy", ["Suppress hypothalamic–pituitary–ovarian signalling", "Estrogen limits FSH-driven follicle development. Progestin inhibits the mid-cycle LH surge in ovulation-suppressing methods."], ["Thicken cervical mucus", "Progestin reduces sperm penetration, a central effect of traditional progestin-only pills and LNG intrauterine systems."], ["Alter the endometrium", "Progestin reduces proliferation and contributes to method-specific bleeding effects."]),
      table(["Method", "Use and duration", "Important counselling"], [
        ["Combined pills", ["Estrogen plus progestin. Monophasic gives constant active dose, multiphasic varies it.", "Common packs use 21 active and 7 hormone-free days or 24 active and 4 inactive days. Extended/continuous options exist."], "Take one pill daily per product instructions. Estrogen-related vascular contraindications apply."],
        ["Progestin-only pills", "Traditional norethindrone or norgestrel pills rely heavily on mucus effect. Desogestrel and drospirenone regimens more consistently suppress ovulation.", "Missed-dose rules differ materially by formulation. Check the pill rather than assuming a universal time window."],
        ["DMPA injection", "Medroxyprogesterone acetate 150 mg IM or 104 mg SC at about 13-week intervals, depending on formulation.", "Irregular bleeding, weight gain and reversible bone density loss may occur. Return to fertility can be delayed after the last injection."],
        ["Implant", "Etonogestrel subdermal implant offers long-acting reversible contraception. Duration depends on product label and jurisdiction.", "Irregular bleeding is common. Enzyme inducers can reduce efficacy."],
        ["LNG intrauterine system", "Local levonorgestrel thickens mucus and thins endometrium. Duration varies by product and indication.", "Use trained insertion and assess eligibility. May markedly reduce heavy menstrual bleeding."],
        ["Combined patch or ring", "Systemic estrogen and progestin with a product-specific change schedule.", "Same major estrogen contraindications. Check patch limitations and ring replacement intervals for the specific product."],
      ]),
    ] },
    { id: "selection", title: "Choosing a method and managing missed pills", blocks: [
      points("Contraindications and interactions", "Use a medical eligibility framework. Major combined estrogen restrictions include migraine with aura, current or high-risk prior VTE, severe hypertension, smoking at age ≥35 years depending on intensity, and early postpartum periods.", "Progestin-only methods suit many patients who cannot take estrogen, but current breast cancer is a major contraindication to hormonal methods. Consider method-specific liver, cardiovascular and postpartum criteria.", "Rifampicin or rifabutin and several enzyme-inducing antiseizure drugs can reduce effectiveness of pills and implants. Discuss methods unaffected by that interaction. Combined pills can reduce lamotrigine exposure.", "These methods do not prevent sexually transmitted infections. Discuss condoms when protection is needed."),
      table(["Missed combined active pills", "CDC approach"], [
        ["One pill late or missed for <48 hours", "Take it as soon as possible and continue scheduled pills, even if two are taken on the same day. Backup is generally unnecessary."],
        ["At least two pills missed (≥48 hours)", "Take the most recent missed pill promptly, discard earlier missed tablets, continue the pack and use condoms or abstain until 7 consecutive active pills have been taken."],
        ["Missed in last active week", "Avoid extending the hormone-free interval. Finish active pills and start a new pack without the usual break."],
        ["Missed in first active week with recent unprotected sex", "Consider emergency contraception if sex occurred in the previous 5 days. CDC missed-pill guidance generally excludes ulipristal in this situation because of interaction with restarting the combined pill."],
      ]),
    ] },
    { id: "method-mechanisms", title: "How the hormonal methods differ", blocks: [
      flow("Combined pill, patch and ring", ["Continuous hormone exposure feeds back on the pituitary", "Estrogen reduces FSH-dependent recruitment. Progestin prevents the LH surge."], ["Ovulation is suppressed", "Progestin also thickens cervical mucus. Estrogen improves cycle control for many patients."], ["Prolonging the hormone-free interval can allow follicular growth", "Missed doses adjacent to the break are especially important, which explains the backup and skip-the-break rules."]),
      flow("Traditional progestin-only pill versus longer-acting methods", ["Traditional pills rely heavily on cervical mucus", "Norethindrone or norgestrel may not suppress ovulation every cycle. The mucus effect can weaken when doses are late."], ["Some formulations suppress ovulation more consistently", "Desogestrel, drospirenone, DMPA and etonogestrel provide more sustained ovarian suppression in their respective regimens."], ["LNG intrauterine systems mainly act locally", "Levonorgestrel thickens mucus and thins endometrium. Many users continue to ovulate."]),
      points("Missed progestin-only pills are formulation-specific", "For traditional norethindrone or norgestrel, CDC considers a pill missed when more than 3 hours late. Take it promptly and use backup until 2 days of correct use.", "For drospirenone, a single late or missed active tablet by less than 48 hours generally needs no backup. With at least 48 hours of missed active tablets, use backup for 7 days per CDC guidance.", "Check exact instructions for desogestrel and other products. Consider emergency contraception according to timing and the regular method."),
    ] },
    { id: "contraceptive-adverse", title: "Adverse effects and precautions by method", blocks: [
      table(["Method", "Expected and serious adverse effects", "Eligibility and counselling"], [
        ["Combined pills, patch or ring", ["Spotting, nausea, breast tenderness and headache can occur early.", "Estrogen increases VTE risk. Some patients have increased BP or arterial thrombotic risk.", "Patch may irritate skin and ring can cause vaginal discomfort."], ["Check BP and medical eligibility. Avoid in migraine with aura and other major estrogen contraindications.", "New unilateral leg swelling, chest pain, breathlessness or focal neurology requires urgent assessment."]],
        ["Progestin-only pills", ["Unscheduled bleeding, amenorrhoea, breast tenderness, acne or headache.", "Drospirenone can raise potassium in susceptible patients."], ["Review current breast cancer and product-specific renal, hepatic or adrenal contraindications.", "Check drugs that increase potassium when relevant to drospirenone."]],
        ["DMPA", ["Irregular bleeding followed by amenorrhoea in some users, weight gain, reversible loss of bone mineral density and delayed return of fertility."], ["Discuss timing of pregnancy plans and evaluate relevant bone and vascular risks.", "Once given, the dose cannot be removed."]],
        ["Etonogestrel implant", ["Unpredictable bleeding, headache or acne.", "Local bruising, insertion injury or difficult removal are uncommon procedural risks."], ["Review enzyme inducers. Confirm placement and arrange trained insertion or removal."]],
        ["LNG intrauterine system", ["Early spotting and cramping, then lighter bleeding or amenorrhoea.", "Expulsion or perforation can occur. If pregnancy occurs with the device in place, assess for ectopic pregnancy."], ["Screen for contraindications and active cervical infection before insertion when indicated.", "Assess new severe pain, heavy bleeding or pregnancy symptoms."]],
        ["Emergency pills", ["Nausea, headache, cramps or a shifted next bleed.", "Ulipristal and progestins can interfere with each other's action when used too close together."], ["Follow the formulation-specific restart interval and backup advice.", "Check for pregnancy if no expected bleed within 3 weeks."]],
      ]),
    ] },
    { id: "emergency", title: "Emergency contraception", blocks: [
      points("Mechanism and timing", "Levonorgestrel can delay or inhibit ovulation when taken before the LH surge is established. Its effectiveness declines as ovulation approaches.", "Ulipristal is a selective progesterone receptor modulator. It can delay follicular rupture later in the preovulatory window than levonorgestrel, but neither pill works reliably after ovulation.", "A copper IUD interferes with sperm function and fertilization and can provide ongoing contraception after insertion."),
      table(["Option", "Dose and timing", "Follow-up"], [
        ["Levonorgestrel", "1.5 mg orally once as soon as possible within 5 days. Effectiveness declines with delay, especially after 72 hours.", "Start or resume hormonal contraception immediately. Use appropriate backup, generally 7 days under the CDC emergency guidance."],
        ["Ulipristal acetate", "30 mg orally once within 5 days. More effective than levonorgestrel at days 3–5.", "Wait at least 5 days before starting or resuming most hormonal methods because a progestin may reduce ulipristal effectiveness. Use condoms or abstain for 7 days after restarting or until the next menses, whichever comes first, per CDC guidance."],
        ["Copper IUD", "Nonhormonal emergency option, generally inserted within 5 days of the first unprotected intercourse or within 5 days of estimated ovulation if timing can be established.", "Highly effective and provides ongoing contraception. Assess eligibility and arrange trained placement."],
        ["Combined Yuzpe regimen", "Older estrogen–progestin regimen. Less effective and more nausea than preferred pills.", "Use only where appropriate and obtain the correct product-specific regimen."],
      ]),
      points("Counselling after emergency pills", "Emergency pills do not terminate an established pregnancy. Future unprotected intercourse still carries pregnancy risk.", "Recommend a pregnancy test if there is no expected bleed within 3 weeks. Review vomiting soon after a dose according to product guidance and discuss STI testing when indicated."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Mechanism", "Suppress ovulation and/or thicken cervical mucus according to method."],
      ["Estrogen eligibility", "Review VTE, migraine with aura, hypertension, smoking at age ≥35 and postpartum timing."],
      ["Missed-pill management", "At ≥48 hours take latest missed active pill, continue pack and use backup for 7 active-pill days."],
      ["Emergency treatment", "Copper IUD, oral levonorgestrel 1.5 mg or ulipristal 30 mg within 5 days as appropriate. Delay regular hormonal restart after ulipristal."],
    ])] },
  ],
  sources: [kdt, charts, ["CDC U.S. Selected Practice Recommendations, Combined Hormonal Contraceptives", "https://www.cdc.gov/contraception/hcp/usspr/combined-hormonal-contraceptives.html"], ["CDC, Progestin-Only Pills", "https://www.cdc.gov/contraception/hcp/usspr/progestin-only-pills.html"], ["CDC, Emergency Contraception", "https://www.cdc.gov/contraception/hcp/usspr/emergency-contraception.html"], ["CDC, U.S. Medical Eligibility Criteria", "https://www.cdc.gov/contraception/hcp/usmec/"]],
};

export { insulin, glucocorticoids, estrogens, contraception };
