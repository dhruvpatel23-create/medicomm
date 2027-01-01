import { flow, points, table } from "./noteBlocks.js";

const kdt = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 17 and 19", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed., Respiratory and Thyroid Drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

const cough = {
  title: "Drugs for cough",
  definition: ["Cough is a protective reflex that clears secretions, irritants and foreign material from the airway. Drug choice depends on its cause and whether clearing mucus or relieving an irritating dry cough is the goal."],
  highlightTerms: ["antitussive","demulcent","expectorant","mucolytic","dextromethorphan","codeine","acetylcysteine","guaifenesin","productive cough"],
  sections: [
    { id: "reflex", title: "Cough reflex and clinical assessment", blocks: [
      flow("Cough reflex", ["Airway receptors are stimulated", "Mucus, irritants or inflammation activate sensory endings in larynx and tracheobronchial tree."], ["Afferent signal reaches brainstem", "Vagal sensory fibres transmit information to central cough networks."], ["Motor response clears airway", "Deep inspiration, glottic closure and expiratory muscle contraction raise pressure. Glottic opening releases rapid airflow."]),
      points("Determine the cause", "Dry cough may follow viral irritation, asthma, upper airway symptoms or ACE inhibitor use. Productive cough may accompany infection, COPD or bronchiectasis.", "Haemoptysis, hypoxaemia, significant breathlessness, foreign-body suspicion, high fever or weight loss warrant evaluation. Consider TB with persistent cough and relevant symptoms or exposure.", "Acute viral cough can last 3–4 weeks. Antibiotics and bronchodilators are not routinely indicated for uncomplicated viral cough."),
    ] },
    { id: "groups", title: "Drug groups and mechanisms", blocks: [
      table(["Group", "Examples and mechanism", "Practical limits"], [
        ["Demulcents", ["Lozenges and soothing liquids coat irritated pharyngeal mucosa. Honey can help provide symptom relief in some patients."], "Symptomatic effect is temporary. Do not give honey under age one."],
        ["Expectorants", ["Guaifenesin may improve clearance by increasing hydration or reducing tenacity of secretions. Potassium salts are older examples."], "Evidence for acute cough is limited. Check combination products and age-specific restrictions."],
        ["Mucolytics", ["N-acetylcysteine breaks disulfide bonds in mucus. Carbocisteine modifies mucus composition. Bromhexine and ambroxol have secretolytic actions."], "May help selected patients with chronic sputum disease. Do not routinely prescribe for uncomplicated acute viral cough. Inhaled acetylcysteine may cause bronchospasm."],
        ["Opioid antitussive", ["Codeine reduces central cough reflex. CYP2D6 conversion contributes to variable effects and toxicity."], "Sedation, constipation, dependence and respiratory depression. Avoid routine acute cough use, especially in children and breastfeeding. Follow national restrictions."],
        ["Non-opioid central suppressant", ["Dextromethorphan acts centrally. Noscapine is an older example used in some markets."], "Check serotonin toxicity risk with MAO inhibitors and other serotonergic drugs, sedation and misuse potential. Benefit may be modest."],
        ["Other symptomatic agents", ["Selected peripheral suppressants such as levodropropizine are available in some countries. Sedating H1 antihistamines may reduce associated upper airway symptoms in selected settings."], "Sedation and anticholinergic effects limit older antihistamines. Avoid duplicating ingredients."],
        ["Bronchodilator adjunct", "Salbutamol can relieve cough due to bronchospasm by relaxing bronchial muscle.", "Treat asthma or obstructive disease according to its protocol rather than routinely using bronchodilators for isolated viral cough."],
      ]),
    ] },
    { id: "selection", title: "Treatment by presentation", blocks: [
      points("Uncomplicated acute cough", "Explain expected duration and maintain hydration. Consider simple symptom relief when appropriate. Review if worsening or prolonged.", "For a troublesome, nonproductive cough a short trial of an age-appropriate suppressant may be considered if drug interactions and red flags have been reviewed."),
      points("Productive or persistent cough", "Optimize airway clearance where appropriate and treat the underlying diagnosis. Suppression can retain secretions when cough is needed for clearance.", "Persistent cough requires assessment for asthma, upper airway disease, medication effects, reflux, infection or structural lung disease according to clinical findings.", "Children need age-specific advice. OTC cough-and-cold combinations can cause dosing errors or serious toxicity and generally should not be used in young children."),
    ] },
    { id: "cough-adverse", title: "Antitussive and mucolytic adverse effects", blocks: [
      flow("Dextromethorphan and codeine act centrally", ["Central cough networks are suppressed", "Dextromethorphan raises the cough threshold. Its active metabolite dextrorphan has NMDA receptor antagonist activity."], ["Opioid action differs", "Codeine is partly converted by CYP2D6 to morphine. Opioid receptor activity contributes to cough suppression, sedation and respiratory depression."], ["Clinical effect is symptom relief", "Cough suppression can be useful when the cough is dry and disruptive, but is undesirable when secretions need to be cleared."]),
      points("Expectorant versus mucolytic", "Guaifenesin may hydrate airway secretions and make them easier to cough up. Evidence varies by presentation.", "N-acetylcysteine breaks disulfide bonds in mucus glycoproteins and lowers viscosity. Carbocisteine alters mucus composition. Bromhexine and ambroxol have secretolytic and mucociliary effects."),
      table(["Drug or class", "Adverse effects", "Contraindications or cautions"], [
        ["Dextromethorphan", ["Drowsiness, dizziness, nausea and incoordination.", "Overdose can cause agitation or dissociation. Serotonin toxicity is possible with interacting drugs."], ["Avoid with MAO inhibitors or within the labelled washout interval.", "Review other serotonergic drugs, alcohol and sedatives."]],
        ["Codeine", ["Drowsiness, constipation, nausea, dependence and respiratory depression.", "Ultrarapid CYP2D6 metabolism can raise morphine exposure."], ["Avoid routine acute cough use. Do not use in children when prohibited by local labels.", "Avoid in breastfeeding and significant respiratory depression. Review opioid and sedative combinations."]],
        ["Guaifenesin", "Nausea, stomach upset, dizziness or headache.", "Read all ingredients in a combined preparation to prevent accidental duplication."],
        ["Acetylcysteine / carbocisteine", ["Oral forms may cause nausea or diarrhoea.", "Inhaled acetylcysteine can trigger bronchospasm, particularly in reactive airways."], ["Assess whether secretions can be cleared.", "Check product-specific GI ulcer precautions, especially with carbocisteine."]],
        ["Bromhexine / ambroxol", "GI upset and rash. Rare severe allergy or serious skin reactions have been reported.", "Stop and assess progressive rash or mucosal lesions."],
        ["Sedating H1 blockers", "Drowsiness, dry mouth, urinary retention, blurred vision and confusion.", "Use cautiously in older adults and avoid additive sedation. They do not treat a serious cause of cough."],
        ["Salbutamol", "Tremor, palpitations and hypokalaemia with higher exposure.", "Reserve for bronchospasm or airflow obstruction. Frequent use should prompt reassessment."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Demulcent vs mucolytic", "Demulcent soothes pharynx. Mucolytic changes mucus properties."],
      ["Central antitussives", "Dextromethorphan and codeine suppress the reflex centrally. Codeine has major safety restrictions."],
      ["Treatment decision", "Check cause and red flags, preserve useful sputum clearance, and use cause-specific treatment."],
    ])] },
  ],
  sources: [kdt, charts, ["NICE NG120, Acute cough antimicrobial prescribing", "https://www.nice.org.uk/guidance/ng120/chapter/Recommendations"], ["FDA, OTC cough and cold products in children", "https://www.fda.gov/drugs/special-features/use-caution-when-giving-cough-and-cold-products-kids"]],
};

const asthma = {
  title: "Antiasthmatic drugs",
  definition: ["Asthma is a chronic inflammatory airway disorder with variable symptoms and variable expiratory airflow limitation. Bronchodilators relieve airway narrowing. An inhaled corticosteroid (ICS)-containing regimen reduces severe exacerbations by treating inflammation."],
  highlightTerms: ["ICS","formoterol","MART","salbutamol","theophylline","montelukast","ipratropium","spacer","bronchospasm","FEV₁"],
  sections: [
    { id: "pathogenesis", title: "How asthma narrows the airway", blocks: [
      flow("Inflammation and reversible obstruction", ["Trigger reaches a susceptible airway", "Allergen, viral infection or irritant activates epithelial and immune pathways."], ["Mediator release and inflammatory recruitment", "Mast cells, eosinophils or other inflammatory pathways promote bronchoconstriction, oedema and mucus."], ["Airway resistance rises", "Wheeze, chest tightness, cough and dyspnoea vary over time. Expiratory flow falls."], ["Treatment targets two processes", "β₂ agonists relax smooth muscle. ICS reduces inflammation and future attack risk."]),
      points("Clinical assessment", "Symptoms vary with time, exercise, night and triggers. Demonstrate variable airflow limitation with spirometry or appropriate alternatives.", "Assess daytime symptoms, waking, reliever use, limitation, previous attacks, inhaler technique and adherence. A silent chest or altered mental state in an attack indicates severe danger."),
    ] },
    { id: "classes", title: "Bronchodilators and anti-inflammatory drugs", blocks: [
      table(["Class", "How it works and when used", "Important limitations"], [
        ["β₂ agonists", ["Increase cAMP through Gs and relax bronchial smooth muscle.", "Salbutamol provides rapid relief. Formoterol has rapid onset and long action and can be the reliever component of an approved ICS-formoterol regimen."], "Tremor, tachycardia and hypokalaemia. Never use LABA alone in asthma. Salmeterol is maintenance-only, paired with an ICS."],
        ["Antimuscarinics", ["Ipratropium blocks vagal bronchoconstriction and supplements SABA in a severe attack. Tiotropium can be a maintenance add-on."], "Dry mouth. Avoid ocular exposure to aerosol in susceptible glaucoma patients."],
        ["Inhaled corticosteroids", ["Reduce inflammatory gene expression, eosinophilic inflammation and airway hyperresponsiveness. Examples include budesonide and fluticasone."], "Dysphonia and oral candidiasis. Rinse and spit after ICS and use a spacer with an appropriate pMDI."],
        ["Systemic corticosteroids", "Short course for significant exacerbations. Chronic use is reserved for selected severe cases when alternatives fail.", "Cumulative metabolic, bone, infection and adrenal risks."],
        ["Leukotriene antagonists", "Montelukast blocks CysLT₁ signalling. Oral alternative or add-on in selected cases, including aspirin-exacerbated disease.", "Generally less effective than ICS for preventing exacerbations. Counsel about neuropsychiatric effects."],
        ["Mast-cell stabilizers", "Cromoglicate and ketotifen reduce mediator release in older treatment schemes.", "Preventive only. Limited use and availability in modern asthma care."],
        ["Biologics", "Omalizumab (anti-IgE), anti-IL-5/5R, dupilumab (anti-IL-4Rα) and tezepelumab (anti-TSLP) target severe asthma phenotypes.", "Specialist add-on after confirming diagnosis, optimizing inhaled therapy and assessing phenotype and eligibility."],
      ]),
    ] },
    { id: "methylxanthines", title: "Methylxanthines", blocks: [
      flow("Theophylline: mechanism and toxicity", ["Phosphodiesterase inhibition contributes to cyclic nucleotide accumulation", "Airway smooth muscle can relax. Theophylline also antagonizes adenosine receptors."], ["Nonspecific systemic activity persists", "Cardiac and CNS stimulation help explain palpitations, insomnia, arrhythmias and seizures."], ["Exposure changes with clearance", "The narrow therapeutic window makes interactions and serum monitoring clinically important when used."]),
      points("Preparations and disposition", "Theophylline is used orally in some settings. Aminophylline is a water-soluble theophylline complex, so the masses are not interchangeable.", "Hepatic metabolism is affected by age, smoking, interacting drugs, sustained fever and liver or heart disease. A previously tolerated dose can become toxic after an interaction or reduced clearance."),
      table(["Problem", "Why it matters"], [
        ["Adverse effects", "Nausea, vomiting, insomnia and tremor at lower toxicity. Marked toxicity can cause persistent vomiting, arrhythmias and seizures."],
        ["Interactions", "Some macrolides and ciprofloxacin can increase concentrations. Tobacco smoke induces metabolism. Stopping smoking may raise levels."],
        ["Present role", "Routine theophylline or IV aminophylline is generally discouraged in modern asthma care because safer options are available. If used, monitor levels and interactions."],
      ]),
    ] },
    { id: "asthma-drug-safety", title: "How each controller works and what to monitor", blocks: [
      flow("β₂ agonists and antimuscarinics relax muscle through different targets", ["Salbutamol activates β₂ receptors", "Gs stimulates adenylyl cyclase. cAMP-dependent signalling relaxes airway smooth muscle. Formoterol starts rapidly and lasts longer."], ["Ipratropium prevents cholinergic contraction", "Muscarinic blockade limits vagal ACh action on bronchial smooth muscle. Tiotropium provides longer maintenance action."], ["Use according to setting", "A rapid reliever treats symptoms. Ipratropium is an acute adjunct in severe attacks. Maintenance LABA in asthma requires an ICS."]),
      flow("ICS reduce future attacks", ["Glucocorticoid receptor activation", "Budesonide or fluticasone enters airway cells and changes transcription."], ["Inflammation and hyperresponsiveness fall", "Cytokine expression, eosinophilic activity and airway oedema decrease over regular use."], ["Combine with the right bronchodilator", "ICS-formoterol supplies anti-inflammatory treatment with rapid relief in eligible regimens. ICS alone is not a rapid bronchodilator."]),
      points("Leukotrienes and biologic targets", "Montelukast blocks CysLT₁ receptors. This can reduce leukotriene-mediated contraction, permeability and mucus production.", "Omalizumab binds free IgE and reduces signalling through high-affinity IgE receptors over time. It is a specialist add-on for eligible allergic asthma.", "Anti-IL-5 or anti-IL-5R therapy targets eosinophilic inflammation. Dupilumab blocks IL-4/IL-13 signalling through IL-4Rα. Tezepelumab blocks the upstream epithelial cytokine TSLP."),
      table(["Drug or class", "Common and serious adverse effects", "Prevention or monitoring"], [
        ["SABA / LABA", ["Tremor, tachycardia, palpitations and headache.", "High acute exposure can cause hypokalaemia and lactate elevation."], ["Review excessive reliever use as a marker of poor control.", "Avoid LABA monotherapy in asthma. Monitor ECG and electrolytes when clinically indicated in a severe attack."]],
        ["Ipratropium / tiotropium", ["Dry mouth and bitter taste. Urinary retention in susceptible patients.", "Eye exposure can aggravate angle closure.", "Rare paradoxical bronchospasm."], ["Use the device correctly and keep aerosol out of eyes. Review glaucoma and urinary retention."]],
        ["Inhaled corticosteroid", ["Thrush, dysphonia and throat irritation.", "High cumulative exposure can suppress growth velocity or the HPA axis and increase bone or ocular risks."], ["Rinse and spit, use a spacer when appropriate and reassess the lowest effective dose.", "Review CYP3A4 inhibitors and growth in children."]],
        ["Systemic corticosteroid", ["Insomnia, mood change and hyperglycaemia can occur with a short course.", "Repeated exposure increases infection, bone, metabolic and adrenal risks."], ["Track cumulative courses, optimize ICS-based prevention and assess prolonged exposure before withdrawal."]],
        ["Montelukast", ["Headache or GI symptoms.", "Sleep disturbance, mood or behaviour changes, and other serious neuropsychiatric reactions have been reported."], ["Counsel patients and carers about warning signs. Stop and promptly seek clinical review if new neuropsychiatric symptoms occur."]],
        ["Theophylline", ["Nausea, vomiting, insomnia and tremor.", "Severe toxicity can cause tachyarrhythmia or seizures."], ["Check serum levels when indicated and review smoking changes, fever and interacting drugs."]],
        ["Biologics", ["Injection reactions and possible hypersensitivity. Anaphylaxis is a recognized risk of omalizumab.", "Some agents have specific risks, such as transient eosinophilia with dupilumab."], ["Choose by phenotype and local eligibility, and follow product-specific observation and response assessment."]],
      ]),
    ] },
    { id: "devices", title: "Inhalation devices and technique", blocks: [
      { image: "/theory-notes/pharmacology/asthma-spacer.webp", width: 1752, height: 897, alt: "Labelled metered-dose inhaler, holding chamber and mouthpiece.", labels: ["pMDI connects to the rear of the chamber.", "The patient seals lips around the mouthpiece and inhales through the chamber."], caption: "A holding chamber reduces the need to coordinate actuation and inhalation." },
      table(["Device", "Technique", "Selection"], [
        ["pMDI with spacer", "Shake or prime per instructions, seal lips, release one puff and inhale slowly with a breath hold if able. Tidal breathing through chamber is suitable in some patients.", "Useful for poor hand–breath coordination and for acute SABA delivery. Give one actuation at a time."],
        ["Dry-powder inhaler", "Load dose, exhale away from device and inhale forcefully and deeply. Do not attach a spacer.", "Requires sufficient inspiratory effort and ability to operate the device."],
        ["Soft-mist inhaler", "Coordinate release with slow deep inspiration per device instructions.", "Device-specific priming and handling matter."],
        ["Nebulizer", "Delivers aerosol over several minutes via mask or mouthpiece.", "Useful in selected severe attacks and when inhaler use is not possible. Needs equipment and an appropriate infection-control approach."],
      ]),
    ] },
    { id: "management", title: "Long-term and acute treatment protocols", blocks: [
      points("Long-term care", "For adults and adolescents, GINA Track 1 uses as-needed low-dose ICS-formoterol at Steps 1–2, then maintenance-and-reliever therapy (MART) at Steps 3–4 if indicated.", "Step 5 includes specialist assessment for phenotype, add-on LAMA or biologics. Use available approved ICS-formoterol preparations and product-specific maximum inhalations.", "If Track 1 is unsuitable, use an ICS-containing alternative with the appropriate reliever. Do not treat asthma with SABA alone. Children aged 6–11 follow a separate age-specific step plan.", "Before stepping up, check diagnosis, technique, adherence, exposures and comorbidities. Give a written action plan and review response."),
      flow("Acute exacerbation management", ["Assess severity and arrange transfer if severe", "Check speech, respiratory effort, oxygen saturation, mental status and peak flow when feasible. Silent chest, drowsiness or exhaustion requires emergency care."], ["Inhaled rapid bronchodilator and oxygen as required", "Give repeated salbutamol using a spacer or nebulizer per acute protocol. Add ipratropium in severe attacks. Titrate oxygen to age-appropriate targets."], ["Give systemic steroid early when indicated", "Common adult regimen: prednisolone 40–50 mg orally daily for 5–7 days. In children 6–11, typical prednisolone is 1–2 mg/kg/day up to 40 mg for 3–5 days."], ["Reassess and escalate", "Consider IV magnesium sulfate in selected severe poor responders. Review for admission or ICU support. Check inhaler technique, start or optimize ICS-containing treatment and arrange early follow-up on discharge."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Reliever vs controller", "Bronchodilation relieves symptoms. ICS reduces inflammation and attack risk."],
      ["MART", "Use appropriate ICS-formoterol as both maintenance and reliever in eligible patients."],
      ["Theophylline", "Narrow therapeutic window, interactions, arrhythmias and seizures. Limited modern role."],
      ["Acute treatment", "Assess severity → inhaled reliever, oxygen if needed and early steroid → reassess and escalate → discharge with ICS and action plan."],
    ])] },
  ],
  sources: [kdt, charts, ["GINA 2026 Summary Guide", "https://ginasthma.org/2026-gina-summary-guide/"], ["FDA, montelukast boxed warning", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-requires-boxed-warning-about-serious-mental-health-side-effects-asthma-and-allergy-drug"]],
};

const thyroid = {
  title: "Radioactive iodine and thyroid storm",
  definition: ["Radioactive iodine I-131 is taken up by thyroid follicular cells and delivers local beta radiation that reduces functioning thyroid tissue.", "Thyroid storm is life-threatening decompensation of thyrotoxicosis with systemic organ dysfunction. Diagnosis is clinical and emergency treatment cannot wait for a hormone threshold."],
  highlightTerms: ["I-131","sodium–iodide symporter","Graves disease","thyroid storm","propylthiouracil","methimazole","iodide","hydrocortisone","thyroidectomy"],
  sections: [
    { id: "radioiodine", title: "Radioactive iodine: mechanism, indications and follow-up", blocks: [
      flow("Selective action of I-131", ["Oral radioiodide is absorbed", "Circulating iodide is trapped by the sodium–iodide symporter in thyroid cells."], ["The gland retains a fraction", "Iodide enters hormone synthesis pathways and exposes functioning tissue to beta radiation."], ["Thyroid tissue gradually loses function", "Local radiation causes cellular damage. Hormone levels fall over weeks to months."], ["Monitor and replace when needed", "Hypothyroidism commonly follows Graves ablation and requires levothyroxine with follow-up."]),
      table(["Situation", "Clinical role"], [
        ["Graves disease", "Definitive therapy for suitable patients after considering antithyroid drugs, surgery, patient preference and eye disease."],
        ["Toxic adenoma or multinodular goitre", "Ablates autonomous tissue when appropriate. Surgery may be preferred for compression, suspicious nodules or very large goitre."],
        ["Differentiated thyroid carcinoma", "Selected patients receive I-131 after surgery based on risk and uptake. Not all thyroid cancers are iodine avid or require it."],
        ["Diagnostic radionuclides", "I-123 or technetium can aid diagnostic imaging and uptake evaluation. They serve a different purpose from I-131 ablation."],
      ]),
      points("Contraindications and counselling", "Exclude pregnancy. Do not use I-131 during breastfeeding. Follow nuclear medicine advice on stopping breastfeeding in advance and delaying conception after treatment.", "Assess thyroid eye disease. Active moderate-to-severe orbitopathy can favour another therapy. Selected patients need glucocorticoid prophylaxis.", "Transient thyroiditis or worsening thyrotoxicosis can occur. High-risk patients may require antithyroid pretreatment and a clinician-directed interruption/restart schedule.", "Give radiation-safety instructions tailored by the treating service. Follow thyroid function early after therapy and monitor for persistent hyperthyroidism or hypothyroidism."),
    ] },
    { id: "storm", title: "Thyroid storm: triggers and recognition", blocks: [
      points("Typical clinical pattern", "Precipitants include infection, surgery, abrupt antithyroid drug withdrawal, trauma or iodine exposure in susceptible patients.", "Fever, marked tachycardia or atrial fibrillation, heart failure, agitation or delirium, vomiting and hepatic dysfunction suggest storm.", "Free T₄/T₃ and TSH support thyrotoxicosis. The hormone values alone do not distinguish storm from uncomplicated disease.", "Use a clinical scoring framework such as Burch–Wartofsky or Japanese Thyroid Association criteria to support judgment, without delaying treatment."),
    ] },
    { id: "antithyroid-pharmacology", title: "Thionamides, iodide and radioactive iodine compared", blocks: [
      flow("Thionamides block production of new hormone", ["PTU or methimazole inhibits thyroid peroxidase", "Iodide oxidation, organification and coupling of iodotyrosines decrease."], ["Less new T₄ and T₃ are synthesized", "Stored hormone remains available initially, so control takes time. Carbimazole is converted to methimazole."], ["PTU has an additional peripheral action", "It inhibits type 1 deiodination of T₄ to T₃. The benefit in selected storm protocols must be weighed against liver toxicity."]),
      points("Iodide and radioactive iodine act on different timescales", "High-dose nonradioactive iodide acutely reduces thyroid hormone release and transiently inhibits organification. Escape from this effect limits sustained use.", "Radioiodine is taken up through the sodium–iodide symporter and retained in functioning tissue. Beta particles cause gradual tissue injury. It does not promptly block release of stored hormone.", "In routine Graves disease, methimazole is often preferred over PTU, apart from selected circumstances such as early pregnancy and some thyroid storm protocols. In destructive thyroiditis the excess hormone is released from damaged tissue, so blocking synthesis offers little benefit."),
      table(["Treatment", "Adverse effects", "Monitoring and actions"], [
        ["Methimazole / carbimazole", ["Rash, itching and arthralgia.", "Rare agranulocytosis. Cholestatic liver injury and characteristic first-trimester malformation risks."], ["Fever or sore throat: stop and seek urgent clinical assessment and blood count.", "Jaundice or dark urine: urgent liver assessment. Use pregnancy-specific specialist guidance."]],
        ["Propylthiouracil", ["Rash and agranulocytosis.", "Hepatocellular injury, rarely severe liver failure. Rare ANCA-associated vasculitis."], ["Counsel about infection and hepatitis symptoms. Use when the indication justifies the higher liver risk."]],
        ["Iodide", ["Metallic taste, sore mouth, salivary gland swelling, rash or GI symptoms.", "Excess or prolonged exposure can cause thyroid dysfunction."], ["Verify formulation and timing. In the classic storm sequence, give after thionamide in hormone overproduction."]],
        ["I-131", ["Transient thyroiditis or thyrotoxicosis worsening, subsequent hypothyroidism and possible progression of Graves orbitopathy.", "Salivary symptoms are more relevant with larger oncology activities."], ["Exclude pregnancy and breastfeeding. Review orbitopathy and provide patient-specific radiation precautions.", "Monitor thyroid function and replace hormone when indicated."]],
        ["Beta blockers and hydrocortisone", ["Beta blockade can cause bradycardia, bronchospasm or collapse with severe low-output failure.", "Steroids can increase glucose and infection risk."], ["Use under monitoring. Assess haemodynamics, organ function and glucose."]],
      ]),
    ] },
    { id: "treatment", title: "Emergency treatment in sequence", blocks: [
      flow("Block hormone production, release and peripheral effects", ["ICU care and treat trigger", "Monitor ECG, oxygenation and perfusion. Give cooling, fluids adjusted for cardiac status, and appropriate treatment for the precipitant."], ["Control adrenergic effects if haemodynamics permit", "Use a beta blocker with caution. Severe low-output failure may deteriorate with blockade, requiring expert titration."], ["Block new hormone synthesis", "Give a thionamide for hyperthyroidism driven by increased synthesis."], ["Block release", "In the classic ATA-style sequence, give iodide at least one hour after thionamide to avoid supplying substrate first."], ["Reduce conversion and support adrenal reserve", "Give IV glucocorticoid early. Treat organ failure and reassess frequently."]),
      table(["Treatment", "Example and important limit"], [
        ["Thionamide", ["Adult PTU example: 500–1000 mg orally or by gastric tube loading, then 250 mg every 4 hours. PTU also slows T₄-to-T₃ conversion but has severe liver toxicity risk.", "Methimazole is an alternative in specialist protocols. Monitor for agranulocytosis and hepatic injury. Thionamides are ineffective for destructive thyroiditis."]],
        ["Iodide", ["Use formulation-specific SSKI or Lugol solution after the thionamide per local storm regimen. Drops are not interchangeable across strengths.", "Short-term high iodide suppresses hormone release."]],
        ["Beta blockade", ["Propranolol controls tachycardia and high doses reduce conversion. ICU esmolol can be rapidly titrated in selected patients.", "Consider cardiac output, asthma and shock. Avoid blanket beta blockade in an unstable low-output patient."]],
        ["Hydrocortisone", "One Endotext adult regimen is 300 mg IV loading then 100 mg IV every 8 hours, adjusted as the patient stabilizes."],
        ["Support and rescue", "Use paracetamol if appropriate for fever rather than aspirin, which can increase free thyroid hormone. Selected refractory cases require specialist cholestyramine, plasma exchange or urgent surgery."],
      ]),
      points("Definitive treatment after stabilization", "I-131 has delayed action and is unsuitable for acute control. Choose longer-term therapy after recovery according to the underlying cause.", "If thyroidectomy is needed, a specialist operates after appropriate preparation when feasible. Identify and preserve recurrent laryngeal nerves and viable parathyroids, secure haemostasis and monitor afterward for airway compromise and hypocalcaemia. Plan thyroid hormone replacement after total thyroidectomy."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["I-131 action", "Thyroid uptake followed by local beta irradiation and gradual ablation."],
      ["I-131 avoid", "Pregnancy and breastfeeding. Consider eye disease, radiation precautions and follow-up."],
      ["Thyroid storm treatment", "ICU and treat trigger, cautious adrenergic control, thionamide then iodide, early steroid and supportive care."],
      ["Definitive treatment", "Choose antithyroid drugs, I-131 or thyroidectomy according to cause and suitability after stabilization."],
    ])] },
  ],
  sources: [kdt, charts, ["American Thyroid Association, Radioactive Iodine", "https://www.thyroid.org/radioactive-iodine/"], ["Endotext, Thyroid Storm", "https://www.ncbi.nlm.nih.gov/books/NBK278927/"]],
};

export { cough, asthma, thyroid };
