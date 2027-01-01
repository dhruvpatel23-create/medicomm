import { points, flow, table } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., autonomic pharmacology", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const classification = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed. (2014), autonomic drugs", "https://books.google.com/books?vid=ISBN9789351521082"];
const mgConsensus = ["International Consensus Guidance for Myasthenia Gravis", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7884987/"];
const physostigmineGuide = ["Ontario Poison Centre, Physostigmine", "https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/physostigminesalicylate_20260506.pdf"];

const inhibitors = {
  title: "Cholinesterase inhibitors",
  definition: ["Cholinesterase inhibitors increase endogenous acetylcholine (ACh) by slowing its hydrolysis. The accumulated transmitter acts at muscarinic and nicotinic receptors.", "Acetylcholinesterase (AChE) terminates synaptic signalling. Plasma butyrylcholinesterase also hydrolyses certain ester drugs, including succinylcholine."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Reversible inhibitors", types: [["Short-acting noncovalent", "Edrophonium, a historical diagnostic drug."], ["Carbamates", "Physostigmine, neostigmine, pyridostigmine and rivastigmine."], ["Other centrally acting drugs", "Donepezil, galantamine and historical tacrine."]] },
    { group: "Long-lasting inhibitors", types: [["Organophosphates", "Echothiophate (limited historical ocular use), malathion and diazinon."], ["Pesticide carbamates", "Carbaryl and propoxur carbamylate AChE. Inhibition is generally reversible, although the source chart groups these separately from therapeutic carbamates."]] },
  ],
  highlightTerms: ["acetylcholinesterase","carbamylation","phosphorylation","aging","physostigmine","neostigmine","pyridostigmine","glycopyrrolate","blood–brain barrier","nicotinic"],
  sections: [
    { id: "mechanism", title: "How the three inhibitor types differ", blocks: [
      table(["Drug class", "Enzyme interaction", "What restores activity"], [
        ["Edrophonium", ["Noncovalent binding at the active-site region.", "Rapid onset and brief action."], "Dissociation."],
        ["Carbamates", ["Transiently carbamylate the catalytic serine.", "Carbamylated AChE hydrolyses much more slowly than acetylated AChE."], "Spontaneous decarbamylation."],
        ["Organophosphates", ["Phosphorylate catalytic serine.", "Dealkylation of the adduct (aging) makes the complex resistant to oximes."], "Oxime reactivation may be possible before aging. Recovery after aging requires functional enzyme replacement."],
      ]),
      flow("Acetylcholine accumulation", ["AChE activity decreases", "Released ACh persists in synaptic clefts."], ["Muscarinic sites", "Secretions, gut motility and detrusor activity increase. Heart rate and AV conduction may fall."], ["Nicotinic sites", "More ACh initially improves transmission if receptor reserve is low. Excess can cause fasciculations and then weakness."], ["Central effects", "CNS-penetrating agents alter cognition and may cause agitation or seizures in toxicity."]),
      { image: "/theory-notes/pharmacology/cholinergic-synapse.webp", width: 1536, height: 1024,
        alt: "Labelled cholinergic synapse with acetylcholinesterase beside released acetylcholine.",
        labels: ["AChE in the cleft breaks down ACh into choline and acetate.", "Enzyme inhibition prolongs exposure at the postsynaptic receptor."],
        caption: "Acetylcholinesterase is the target of the drugs in this note." },
    ] },
    { id: "comparison", title: "Physostigmine vs neostigmine", blocks: [
      table(["Feature", "Physostigmine", "Neostigmine"], [
        ["Chemical class", "Tertiary alkaloid (eserine), reversible carbamate.", "Synthetic quaternary ammonium carbamate."],
        ["Brain penetration", "Crosses the blood–brain barrier.", "Poor CNS penetration."],
        ["Neuromuscular junction", "Indirect effect through AChE inhibition.", "Increases ACh and also has direct facilitatory action at the endplate."],
        ["Main roles", ["Selected severe central antimuscarinic delirium under toxicology supervision.", "Historical miotic."], ["Reversal of nondepolarizing neuromuscular block.", "Selected peripheral indications, including MG when alternatives are unsuitable."]],
        ["Key safety point", "Monitor ECG and keep atropine available. Avoid with suspected sodium-channel blocker toxicity or significant conduction abnormalities.", "Give an antimuscarinic with reversal to limit bradycardia and secretions. Verify recovery by quantitative neuromuscular monitoring."],
      ]),
      points("Neostigmine for reversal",
        "Use when measurable spontaneous recovery is present after a nondepolarizing blocker. This increases ACh at the motor endplate, where it competes with the blocker.",
        "Adult IV labelled dose is 0.03–0.07 mg/kg, up to 5 mg or 0.07 mg/kg, whichever is less. Select dose by block depth and clinical context. Give atropine or glycopyrrolate per anaesthesia protocol.",
        "Verify train-of-four ratio at least 0.9 before extubation. Neostigmine can prolong a phase I succinylcholine block."),
    ] },
    { id: "uses", title: "Uses and adverse effects", blocks: [
      table(["Setting", "Drug and rationale"], [
        ["Myasthenia gravis", "Pyridostigmine prolongs ACh action at surviving endplate receptors and improves fatigable weakness."],
        ["Alzheimer dementia", "Donepezil, rivastigmine and galantamine provide symptomatic benefit in selected patients. Rivastigmine also has a role in Parkinson disease dementia."],
        ["Severe pure antimuscarinic delirium", "Physostigmine reaches the CNS. First exclude sodium-channel blockade and obtain toxicology advice."],
        ["Postoperative block", "Neostigmine can reverse sufficiently recovered nondepolarizing block. Sugammadex acts by a different mechanism for selected aminosteroid blockers."],
      ]),
      points("Adverse effects and precautions", "Muscarinic effects include diarrhoea, cramps, sweating, bronchospasm, secretions and bradycardia.", "Weakness with fasciculation after excess dosing suggests nicotinic toxicity. Severe cases need airway and ventilatory assessment.", "Assess for mechanical intestinal or urinary obstruction before treating peripheral atony. Review asthma, bradyarrhythmia and drug interactions."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Mechanism", "AChE inhibition increases acetylcholine at muscarinic and nicotinic sites."],
      ["Reversible vs long-lasting", "Edrophonium dissociates. Carbamates decarbamylate. Aged organophosphate adducts resist oximes."],
      ["Physostigmine vs neostigmine", "Tertiary and CNS-active versus quaternary and predominantly peripheral."],
      ["Management", "Match drug to indication. During reversal monitor neuromuscular recovery and provide muscarinic protection. In suspected toxicity assess ventilation urgently."],
    ])] },
  ],
  sources: [textbook, classification, physostigmineGuide, ["DailyMed, neostigmine injection prescribing information", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2f55643-2b0d-4ef9-a9d8-b7138b314372"]],
};

const myasthenia = {
  title: "Myasthenia gravis pharmacotherapy",
  definition: ["Autoimmune myasthenia gravis (MG) impairs transmission at the postsynaptic neuromuscular junction. It causes fluctuating, fatigable weakness that improves with rest.", "Treatment restores transmission, reduces the autoimmune attack and promptly supports breathing in crisis."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Clinical forms", types: [["Ocular", "Ptosis and diplopia without weakness elsewhere."], ["Generalized", "Bulbar, neck, limb or respiratory weakness with or without ocular signs."]] },
    { group: "Drug classes", types: [["Symptomatic AChE inhibition", "Pyridostigmine. Neostigmine is an alternative in selected settings."], ["Disease-modifying treatment", "Corticosteroids, steroid-sparing immunosuppression and selected targeted therapies."], ["Rapid immunomodulation", "Plasma exchange or intravenous immunoglobulin for crisis or severe deterioration."]] },
  ],
  highlightTerms: ["AChR","MuSK","LRP4","pyridostigmine","thymoma","thymectomy","myasthenic crisis","cholinergic crisis","plasma exchange","immunoglobulin"],
  sections: [
    { id: "pathogenesis", title: "Mechanism and clinical features", blocks: [
      flow("From autoantibodies to fatigable weakness", ["Postsynaptic autoimmunity", "AChR antibodies promote complement injury and receptor loss. MuSK antibodies impair receptor clustering. LRP4 antibodies occur in some patients."], ["Safety margin falls", "Less efficient endplate depolarization fails to trigger a muscle action potential during repeated use."], ["Fatigability", "Ocular, bulbar, limb or respiratory muscles weaken with activity. Sensation and pupils are usually preserved."]),
      { image: "/theory-notes/pharmacology/myasthenia-junction.webp", width: 1536, height: 1024,
        alt: "Comparison of normal and myasthenic neuromuscular junctions with labelled acetylcholine, receptors, antibodies and flattened postsynaptic folds.",
        labels: ["Left: normal postsynaptic folds and abundant receptors.", "Right: receptor loss and flattening of folds in AChR-antibody-positive myasthenia gravis."],
        caption: "The yellow symbols mark sites of antibody involvement. Fewer functional receptors reduce the size of the endplate response despite continued acetylcholine release." },
      points("Recognize the pattern", "Ocular :- Fatigable ptosis and variable binocular diplopia.", "Bulbar :- Nasal or fading speech, chewing fatigue, choking and dysphagia. Neck weakness and proximal limb weakness suggest generalization.", "Respiratory :- Weak cough, difficulty clearing secretions, dyspnoea or rapidly worsening bulbar function warrant urgent assessment."),
      points("Diagnostic confirmation", "Test serum AChR antibodies first in an appropriate clinical setting. Consider MuSK and selected further testing if negative.", "Repetitive stimulation may show decrement. Single-fibre EMG shows increased jitter and is sensitive but less specific.", "Use chest CT or MRI to evaluate for thymoma. Ice-pack testing can support ptosis evaluation. Edrophonium is mainly of historical exam relevance."),
    ] },
    { id: "treatment", title: "Long-term treatment and monitoring", blocks: [
      table(["Treatment", "Use and limits"], [
        ["Pyridostigmine", ["Quaternary reversible AChE inhibitor. Increases ACh availability at remaining motor endplates.", "Adult teaching example: start 30–60 mg orally every 4–6 waking hours, then individualize to benefit and tolerability. Severe renal impairment can require lower doses.", "Schedule around predictable weakness such as meals in bulbar disease. Cramps, diarrhoea, sweating and secretions limit dosing."]],
        ["Prednisone / prednisolone", ["Suppresses autoimmunity when symptoms persist despite symptomatic therapy.", "Can transiently worsen weakness early. Use specialist-led initiation, especially with bulbar or respiratory disease."]],
        ["Steroid-sparing therapy", ["Azathioprine, mycophenolate or other selected agents. Onset may take months.", "Use protocol-based blood counts, liver tests, infection and reproductive safety screening."]],
        ["Targeted therapy", ["Rituximab has a specialist role in MuSK-positive disease. Complement inhibitors and FcRn blockers can be used in eligible generalized MG populations.", "Choice depends on antibody status, previous response, safety, vaccine needs and local approval."]],
        ["IVIG or plasma exchange", ["Rapid, temporary benefit in crisis, severe exacerbation or selected preparation for surgery.", "Specialist choice depends on access, comorbidity and response."]],
      ]),
      points("Drug triggers and follow-up", "Review medicines that can worsen neuromuscular transmission, particularly aminoglycosides, fluoroquinolones, magnesium and neuromuscular blockers. Beta blockers can worsen symptoms in some patients.", "Track fatigability, swallowing, breathing, treatment adverse effects and functional status. Adjust therapy with neurology rather than increasing AChE inhibitors indefinitely."),
    ] },
    { id: "crisis", title: "Myasthenic versus cholinergic crisis", blocks: [
      table(["Feature", "Myasthenic crisis", "Cholinergic crisis"], [
        ["Cause", "Severe MG worsening, often with infection, surgery or a medication trigger.", "Excess cholinesterase inhibitor. Uncommon at usual doses."],
        ["Weakness", "Marked bulbar or respiratory weakness.", "Weakness may coexist with fasciculations."],
        ["Autonomic clues", "No characteristic muscarinic excess.", "Sweating, salivation, diarrhoea, miosis, bradycardia or bronchial secretions."],
        ["Response", "Ventilatory support, treat precipitant and use IVIG or plasma exchange.", "Withhold the excess agent, support ventilation and treat clinically important muscarinic effects with atropine under supervision."],
      ]),
      flow("Management of impending or established crisis", ["Admit and monitor", "Check swallowing, cough, oxygenation and serial ventilatory measures. Clinical decline can precede desaturation."], ["Protect ventilation", "Involve ICU and intubate when bulbar or respiratory failure requires it."], ["Treat cause and autoimmunity", "Manage infection or drug trigger. Start plasma exchange or IVIG as indicated."], ["Reassess symptomatic medication", "In an intubated patient, AChE inhibitors may be held to reduce secretions and restarted under specialist guidance."]),
    ] },
    { id: "surgery", title: "Thymectomy", blocks: [
      points("Indications and timing", "Resect operable thymoma for tumour control. Discuss early thymectomy in appropriate nonthymomatous AChR-positive generalized MG, especially adults aged 18–50 years.", "Elective surgery follows stabilization. Pure MuSK-positive MG without thymoma does not routinely warrant thymectomy."),
      flow("Operation and aftercare", ["Identify anterior mediastinal anatomy", "Locate thymus and surrounding fat. Protect both phrenic nerves and the innominate vein and its tributaries."], ["Remove thymus and indicated mediastinal tissue", "Open or minimally invasive approach depends on disease and expertise. Achieve complete resection where feasible, with oncologic margins for thymoma."], ["Observe respiratory and bulbar function", "Monitor for postoperative ventilatory failure. Continue neurological follow-up because benefit may be delayed."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["What causes fatigability?", "Loss or disorganization of postsynaptic AChRs reduces the safety margin."],
      ["Symptomatic treatment", "Pyridostigmine increases ACh at remaining receptors."],
      ["Disease modification", "Corticosteroid and/or steroid-sparing therapy, with targeted agents for eligible patients."],
      ["Crisis management", "Airway and ventilation, treat trigger, IVIG or plasma exchange."],
      ["Surgery", "Resect thymoma and consider elective thymectomy in selected AChR-positive generalized MG."],
    ])] },
  ],
  sources: [textbook, classification, mgConsensus, ["Nordic treatment guidance for generalized AChR-positive myasthenia gravis", "https://onlinelibrary.wiley.com/doi/full/10.1111/ene.16229"], ["DailyMed, Mestinon prescribing information", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=mestinon"]],
};

const organophosphorus = {
  title: "Organophosphorus poisoning",
  definition: ["Organophosphorus pesticide poisoning causes an acute cholinergic syndrome by inhibiting acetylcholinesterase. Respiratory failure can result from secretions, bronchospasm, central depression and neuromuscular weakness."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Cholinergic manifestations", types: [["Muscarinic", "Wet airways, miosis, secretions and gut hyperactivity."], ["Nicotinic", "Fasciculations, weakness and sometimes early sympathetic signs."], ["Central", "Confusion, seizures, coma or respiratory depression."]] },
    { group: "Drugs in treatment", types: [["Muscarinic antagonist", "Atropine."], ["AChE reactivator", "Pralidoxime in selected clinically significant poisonings."], ["Seizure treatment", "A benzodiazepine per emergency protocol."]] },
  ],
  highlightTerms: ["phosphorylation","aging","bronchorrhoea","intermediate syndrome","atropine","pralidoxime","cholinesterase","respiratory failure"],
  sections: [
    { id: "mechanism", title: "Pathogenesis and respiratory failure", blocks: [
      flow("How AChE inhibition causes clinical toxicity", ["Pesticide exposure", "Absorption may follow ingestion, inhalation or skin contact."], ["AChE is phosphorylated", "ACh clearance slows and both receptor families are overstimulated."], ["Airways and muscles are affected", "Bronchorrhoea and bronchospasm obstruct gas exchange. Nicotinic weakness and central depression reduce ventilation."], ["Aging may follow", "After the adduct undergoes dealkylation, oximes cannot reactivate the affected enzyme."]),
      table(["Clinical group", "Findings"], [
        ["Muscarinic", ["Salivation, lacrimation, sweating, miosis and blurred vision.", "Bronchorrhoea, wheeze, diarrhoea, vomiting, cramps and urinary incontinence.", "Bradycardia and hypotension may occur."]],
        ["Nicotinic", ["Fasciculations, proximal weakness and respiratory paralysis.", "Ganglionic stimulation can cause tachycardia or hypertension."]],
        ["Central", ["Agitation, confusion, seizures, coma or depressed respiratory drive."]],
      ]),
      table(["Timing", "Complication"], [
        ["First hours", "Acute cholinergic crisis, aspiration, dysrhythmia and hypoxic damage."],
        ["Usually 24–96 hours", "Intermediate syndrome: neck flexor, proximal, cranial and respiratory muscle weakness after the acute secretory phase improves."],
        ["About 1–3 weeks or later", "Delayed neuropathy after some compounds, often distal weakness and sensory symptoms. It is distinct from the acute cholinergic syndrome."],
      ]),
    ] },
    { id: "diagnosis", title: "Recognition and investigations", blocks: [
      points("Clinical recognition", "Diagnose from exposure history and toxidrome. Start resuscitation and atropine based on the clinical picture.", "Red-cell AChE better reflects neuronal enzyme inhibition. Plasma butyrylcholinesterase is often readily available and supports exposure, but may be low for other reasons.", "Check oxygenation, blood gas, glucose and ECG as appropriate. Assess serial respiratory and bulbar function for delayed deterioration."),
    ] },
    { id: "management", title: "Emergency management", blocks: [
      flow("Treatment sequence", ["Resuscitate and protect staff", "Use appropriate protective equipment. Remove contaminated clothing and wash exposed skin. Suction secretions, give oxygen and support ventilation."], ["Give IV atropine for muscarinic toxicity", "Titrate rapidly to improved air entry and drying of bronchial secretions plus adequate perfusion."], ["Consider early oxime", "Treat moderate or severe confirmed or strongly suspected organophosphate poisoning with poison-centre guidance when appropriate."], ["Treat complications", "Use protocol-based benzodiazepine for seizures. Monitor for aspiration, recurrent toxicity and intermediate syndrome."]),
      table(["Intervention", "Details"], [
        ["Atropine", ["Adult example: 1–2 mg IV initially, reassess at 3–5 minutes and double subsequent doses until airway secretions and perfusion improve.", "There is no fixed maximum in severe poisoning. Maintenance infusion is commonly started at 10–20% of the cumulative loading dose per hour and titrated.", "Pupil size alone is an unreliable endpoint. Atropine does not directly reverse nicotinic weakness."]],
        ["Pralidoxime chloride", ["One adult protocol gives 30 mg/kg IV, up to 2 g, over about 30 minutes, then an infusion around 8 mg/kg/hour under toxicology guidance.", "Reassess duration by clinical recovery and protocol. Benefit varies by compound, delay and regimen. Oxime does not replace atropine or airway support."]],
        ["Ventilation and observation", ["Intubate when needed for hypoventilation, inability to protect airway or refractory secretions. Avoid succinylcholine when possible because cholinesterase inhibition may prolong paralysis.", "Continue observation for delayed respiratory weakness and recurrence. Avoid induced emesis."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Key molecular event", "Phosphorylation of AChE increases synaptic ACh. Aging prevents oxime reactivation."],
      ["Four reasons for respiratory failure", "Bronchorrhoea, bronchospasm, respiratory muscle weakness and central depression."],
      ["Treatment", "Protect and ventilate → titrate atropine to lungs and perfusion → consider early oxime → observe and support."],
      ["Intermediate syndrome", "Delayed neck, proximal and respiratory weakness after the acute cholinergic phase."],
    ])] },
  ],
  sources: [textbook, classification, ["US EPA, Recognition and Management of Pesticide Poisonings: Organophosphates", "https://www.epa.gov/sites/default/files/documents/rmpp_6thed_ch5_organophosphates.pdf"], ["Eddleston et al., Medical management of acute organophosphorus pesticide self-poisoning", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2493390/"]],
};

const antimuscarinics = {
  title: "Antimuscarinic drugs",
  definition: ["Antimuscarinic drugs competitively block muscarinic acetylcholine receptors. The clinical effect depends on receptor subtype, tissue, dose and CNS penetration."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Natural alkaloids", types: [["Belladonna alkaloids", "Atropine and hyoscine (scopolamine)."]] },
    { group: "Semisynthetic derivatives", types: [["Ophthalmic", "Homatropine."], ["Inhaled bronchodilators", "Ipratropium and tiotropium."], ["Peripheral antispasmodics", "Hyoscine butylbromide and atropine methonitrate."]] },
    { group: "Synthetic compounds", types: [["Antisecretory / antispasmodic", "Glycopyrrolate, propantheline, clidinium, dicyclomine and historical pirenzepine."], ["Mydriatics", "Tropicamide and cyclopentolate."], ["Bladder selective use", "Oxybutynin, tolterodine and solifenacin. Flavoxate is a urinary antispasmodic with a different mixed profile."], ["Antiparkinsonian", "Trihexyphenidyl, procyclidine and biperiden."]] },
  ],
  highlightTerms: ["atropine","scopolamine","M2","M3","mydriasis","cycloplegia","antimuscarinic toxidrome","physostigmine","hyperthermia","ipratropium"],
  sections: [
    { id: "actions", title: "Atropine and organ-wise actions", blocks: [
      table(["Organ", "Effect of muscarinic blockade", "Clinical consequence"], [
        ["Heart", "Blocks vagal M2 action in SA and AV nodes.", "Faster heart rate and AV conduction. Useful in selected symptomatic bradycardia."],
        ["Eye", "Blocks iris sphincter and ciliary muscle M3 action.", "Mydriasis and cycloplegia. May precipitate angle closure in susceptible eyes."],
        ["Glands", "Decreases salivary, bronchial and sweat secretion.", "Dry mouth and reduced respiratory secretions. Reduced sweating can cause overheating."],
        ["Airway", "Reduces vagal M3-mediated bronchoconstriction.", "Ipratropium and tiotropium provide local bronchodilation."],
        ["GI and bladder", "Reduces motility and detrusor contraction.", "Constipation, delayed gastric emptying and urinary retention. Bladder agents reduce urgency."],
        ["CNS", "Tertiary agents cross the blood–brain barrier more readily.", "Scopolamine suppresses motion sickness. Excess causes delirium. Quaternary glycopyrrolate has limited central action."],
      ]),
      points("Atropine uses", "Treats significant muscarinic manifestations of cholinesterase inhibitor poisoning. Dose is titrated to clearing airway secretions and restoring perfusion.", "Also used for selected symptomatic bradycardia, perioperative vagal effects and as a long-acting cycloplegic in specific ophthalmic settings."),
    ] },
    { id: "comparisons", title: "Choice of drug by indication", blocks: [
      table(["Indication", "Preferred features and examples"], [
        ["Motion sickness", "Scopolamine enters the CNS and reduces vestibular cholinergic signalling. Antimuscarinic adverse effects limit use."],
        ["COPD and severe acute asthma adjunct", "Long-acting inhaled drugs such as tiotropium are maintenance options. Short-acting ipratropium can supplement a β2 agonist in severe exacerbation."],
        ["Ophthalmic exam", "Tropicamide provides short mydriasis. Cyclopentolate provides stronger cycloplegia. Atropine lasts longer."],
        ["Overactive bladder", "Oxybutynin, tolterodine or other bladder drugs reduce detrusor activity. Check for retention and cumulative cognitive burden."],
        ["Parkinsonism", "Trihexyphenidyl can help selected tremor or drug-induced parkinsonism. Cognitive and peripheral adverse effects constrain use."],
        ["Anaesthesia", "Glycopyrrolate reduces secretions and protects against neostigmine-associated muscarinic effects with little CNS penetration."],
      ]),
      points("Prescribing precautions", "Review narrow-angle glaucoma risk, urinary or intestinal obstruction, tachyarrhythmias and susceptibility to delirium.", "Older adults are more susceptible to cognitive impairment, falls, constipation and retention when several anticholinergic medicines are combined."),
    ] },
    { id: "poisoning", title: "Atropine poisoning and treatment", blocks: [
      flow("Mechanism of the toxidrome", ["Peripheral M blockade", "Sweat and salivary secretion fall, heart rate rises, pupils dilate and bladder and bowel emptying slow."], ["Heat dissipation falls", "Flushed dry skin and hyperthermia may develop."], ["Central M blockade", "Agitation, hallucinations and delirium can progress to seizures or coma."]),
      table(["Finding", "Clinical interpretation"], [
        ["Hot, dry and flushed", "Impaired sweating. Dry axillae help distinguish from many sympathomimetic presentations."],
        ["Dilated pupils, blurred near vision", "Mydriasis and cycloplegia."],
        ["Tachycardia, retention and reduced bowel sounds", "Cardiac vagal blockade and smooth-muscle effects."],
        ["Agitation, picking, hallucinations", "Central antimuscarinic delirium. Look for dangerous coingestion or mixed toxidrome."],
      ]),
      points("Management in order", "Provide airway and circulation support, temperature control, ECG and monitoring. Use external cooling, appropriate IV fluid, bladder assessment and benzodiazepines when indicated.", "Consider physostigmine for severe pure antimuscarinic delirium under toxicology guidance if supportive measures are insufficient. A cautious adult regimen is 0.5–1 mg IV slowly, reassessing before repeat dosing. The Ontario protocol limits the first hour to 2 mg.", "Avoid physostigmine with suspected tricyclic or other sodium-channel blocker poisoning, QRS widening, significant bradyarrhythmia or seizure risk. Use cardiac monitoring and have atropine available."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Natural drugs", "Atropine and scopolamine."],
      ["M2 and M3 blockade", "M2: faster heart rate. M3: mydriasis, cycloplegia, dry secretions, bronchodilation and retention."],
      ["Atropine poisoning", "Dry flushed skin, hyperthermia, mydriasis, tachycardia, ileus, retention and delirium."],
      ["Treatment", "Stabilize, cool and monitor ECG. Consider slow IV physostigmine only for selected pure severe delirium after contraindication screening."],
    ])] },
  ],
  sources: [textbook, classification, physostigmineGuide],
};

export { inhibitors, myasthenia, organophosphorus, antimuscarinics };
