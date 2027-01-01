import { points, flow, table } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 11–13", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const classification = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed. (2014), glaucoma and autacoids", "https://books.google.com/books?vid=ISBN9789351521082"];

const glaucoma = {
  title: "Drugs used in glaucoma",
  definition: ["Glaucoma is a progressive optic neuropathy with optic nerve damage and characteristic visual field loss. Elevated intraocular pressure (IOP) is an important modifiable risk factor.", "Treatment lowers IOP by reducing aqueous humour production, increasing outflow or creating an alternative drainage route."],
  classificationStyle: "flowchart",
  classification: [
    { group: "β blockers and α agonists", types: [["β blockers", "Timolol, betaxolol, levobunolol and carteolol."], ["Adrenergic agonists", "Brimonidine and apraclonidine (α2). Dipivefrine is a historical adrenergic entry."]] },
    { group: "Prostaglandins and carbonic anhydrase inhibitors", types: [["Prostaglandin analogues", "Latanoprost, travoprost and bimatoprost."], ["Topical carbonic anhydrase inhibitors", "Dorzolamide and brinzolamide."]] },
    { group: "Miotics", types: [["Direct agonist", "Pilocarpine."], ["Historical anticholinesterases", "Physostigmine and echothiophate."]] },
    { group: "Additional agents", types: [["Rho kinase inhibitor", "Netarsudil increases conventional drainage. A newer addition to the older Tripathi chart."], ["Systemic pressure-lowering drugs", "Acetazolamide and, in selected emergencies, IV mannitol."]] },
  ],
  highlightTerms: ["IOP","trabecular meshwork","canal of Schlemm","uveoscleral","latanoprost","timolol","brimonidine","acetazolamide","pilocarpine","iridotomy","trabeculectomy"],
  sections: [
    { id: "mechanism", title: "Aqueous humour and mechanisms of raised pressure", blocks: [
      flow("Normal aqueous pathway", ["Ciliary epithelium secretes aqueous", "Active ion transport and carbonic anhydrase support fluid formation into the posterior chamber."], ["Fluid passes through the pupil", "Aqueous enters the anterior chamber."], ["Aqueous leaves the eye", "Conventional outflow traverses trabecular meshwork and Schlemm canal. Uveoscleral flow passes through ciliary tissues."]),
      { image: "/theory-notes/pharmacology/pilocarpine-eye.webp", width: 1536, height: 1024, alt: "Anterior eye with labelled iris, pupil, ciliary muscle, trabecular meshwork and canal of Schlemm.", labels: ["Ciliary body region: aqueous production.", "Trabecular meshwork → canal of Schlemm: conventional outflow."], caption: "The blue arrow shows conventional aqueous drainage at the iridocorneal angle." },
      table(["Type", "Mechanism and clinical clues"], [
        ["Primary open-angle", "Angle is open on gonioscopy, but trabecular resistance is increased. Early disease is usually asymptomatic. Peripheral field loss is typically gradual."],
        ["Acute angle closure", "Iris blocks trabecular access. Pupillary block can bow the peripheral iris forward. Painful red eye, blurred vision, halos, nausea and a mid-dilated poorly reactive pupil are emergency clues."],
        ["Normal-tension / secondary glaucoma", "Damage may occur with IOP in the usual range. Secondary causes include steroids, inflammation, neovascularization and pigment or exfoliative material."],
      ]),
    ] },
    { id: "drugs", title: "Drug groups, mechanisms and adverse effects", blocks: [
      table(["Drug group", "Main action and use", "Adverse effects / limits"], [
        ["Prostaglandin analogues", ["Increase mainly uveoscleral outflow.", "Latanoprost 0.005% ophthalmic: one drop in affected eye(s) once daily in the evening for adult open-angle glaucoma or ocular hypertension."], ["Hyperemia, eyelash growth, iris darkening and periocular changes. Use caution with relevant inflammatory or macular oedema risk."]],
        ["Topical β blockers", ["Reduce aqueous production by ciliary epithelium. Timolol is nonselective. Betaxolol has β1 preference."], ["Bradycardia, AV block and bronchospasm may follow systemic uptake. Review airway and conduction disease."]],
        ["α2 agonists", ["Decrease formation and can increase uveoscleral outflow. Brimonidine is used chronically in selected patients. Apraclonidine is mainly used short term."], ["Allergic conjunctivitis, dry mouth, fatigue and hypotension. Brimonidine is contraindicated under age two and requires caution in children."]],
        ["Carbonic anhydrase inhibitors", ["Dorzolamide/brinzolamide reduce local bicarbonate-dependent secretion. Systemic acetazolamide is used short term in selected urgent settings."], ["Topical stinging and bitter taste. Systemic drugs can cause paraesthesia, diuresis, electrolyte changes, acidosis and renal stones."]],
        ["Miotics", ["Pilocarpine contracts ciliary muscle and opens trabecular spaces. At the iris sphincter it causes miosis."], ["Brow pain, induced myopia, poor night vision and rare retinal detachment. Role in angle closure depends on mechanism."]],
        ["Rho kinase inhibitor", ["Netarsudil increases trabecular outflow and may lower episcleral venous pressure."], ["Hyperemia, corneal verticillata and conjunctival haemorrhage."]],
        ["Osmotic agents", ["IV mannitol can lower IOP rapidly in selected severe acute attacks by reducing vitreous volume."], ["Monitor renal and cardiac function and fluid status. Avoid inappropriate use in volume overload or severe renal dysfunction."]],
      ]),
    ] },
    { id: "management", title: "Treatment and definitive procedures", blocks: [
      points("Chronic open-angle glaucoma", "Set an individualized target IOP and monitor optic nerve, OCT, fields and progression. Teach correct drop technique and adherence.", "Selective laser trabeculoplasty (SLT) is an initial option for eligible patients. A prostaglandin analogue is a common first medication. Add or switch drug classes if target is unmet.", "SLT targets pigmented trabecular cells to improve conventional outflow. Monitor pressure and inflammation afterward. If progression continues despite tolerated therapy, consider filtering surgery or drainage device."),
      flow("Acute primary angle-closure management", ["Urgent ophthalmology", "Confirm mechanism and lower IOP quickly with suitable topical aqueous suppressants and systemic treatment if indicated."], ["Use pilocarpine selectively", "In pupillary block, add after initial reduction if needed. An ischaemic iris may respond poorly at very high pressure, and miotics can worsen some secondary mechanisms."], ["Relieve the block definitively", "Perform laser peripheral iridotomy when the iris can be visualized. Consider lens extraction in appropriate cases."], ["Check pressure, patency and fellow eye", "Treat inflammation, assess remaining closure and evaluate prophylactic treatment of the other eye."]),
      points("Laser peripheral iridotomy", "Create a full-thickness passage in peripheral iris to bypass pupillary block and equalize chamber pressures. Protect the cornea, lens and nearby tissues.", "Confirm a patent opening, then recheck IOP and the angle. Persistent pressure elevation or angle closure may require additional therapy."),
      points("Trabeculectomy overview", "For selected progressive glaucoma, create a controlled sclerostomy under a partial-thickness scleral flap. Aqueous drains beneath conjunctiva to form a bleb.", "Protect conjunctiva and avoid excessive drainage, lens injury or a shallow chamber. Follow IOP, bleb healing, leakage, hypotony and infection."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Reduce aqueous production", "β blockers, α2 agonists and carbonic anhydrase inhibitors."],
      ["Increase outflow", "Prostaglandins mainly uveoscleral. Pilocarpine and netarsudil mainly conventional."],
      ["Chronic open-angle treatment", "Target IOP, SLT or topical therapy, then escalate according to progression."],
      ["Acute angle-closure treatment", "Emergency IOP reduction, mechanism-specific pilocarpine, then definitive relief of pupillary block."],
      ["Surgery", "LPI bypasses pupillary block. Trabeculectomy creates a controlled subconjunctival drainage route."],
    ])] },
  ],
  sources: [textbook, classification, ["NICE NG81, glaucoma treatment", "https://www.nice.org.uk/guidance/ng81/chapter/Recommendations"], ["AAO, acute angle closure", "https://www.aao.org/young-ophthalmologists/yo-info/article/yo-need-to-know-acute-angle-closure"], ["DailyMed, latanoprost prescribing information", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f4e73059-5ba0-4d73-9ea1-09d8d654e844"]],
};

const antihistamines = {
  title: "H1 antihistamines",
  definition: ["H1 antihistamines act mainly as inverse agonists at histamine H1 receptors. They reduce histamine-induced itching, wheal, flare and some nasal symptoms."],
  classificationStyle: "flowchart",
  classification: [
    { group: "First generation: heavily sedating", types: [["Examples", "Diphenhydramine, dimenhydrinate, promethazine and hydroxyzine."]] },
    { group: "First generation: moderately sedating", types: [["Examples", "Pheniramine, cyproheptadine, meclizine and cinnarizine."]] },
    { group: "First generation: mildly sedating", types: [["Examples", "Chlorpheniramine, dexchlorpheniramine, triprolidine and clemastine."]] },
    { group: "Second generation: less sedating", types: [["Oral agents", "Fexofenadine, loratadine, desloratadine, cetirizine, levocetirizine, ebastine and mizolastine."], ["Local agents", "Azelastine intranasal or ophthalmic and olopatadine ophthalmic/nasal where available."]] },
  ],
  highlightTerms: ["histamine","H1","inverse agonist","wheal","flare","first generation","second generation","cetirizine","promethazine","urticaria","anaphylaxis"],
  sections: [
    { id: "mechanism", title: "Histamine and H1 receptor blockade", blocks: [
      table(["Receptor", "Signalling and typical effects"], [
        ["H1", "Gq. Endothelial permeability and NO-mediated vasodilation, sensory itch, bronchial contraction and CNS wakefulness."],
        ["H2", "Gs. Gastric acid secretion and some cardiac effects. H2 antagonists form a different drug class."],
        ["H3", "Gi/o. Presynaptic modulation of histamine and other CNS transmitter release."],
        ["H4", "Gi/o. Modulates immune-cell migration and inflammatory responses."],
      ]),
      flow("Suppression of allergic symptoms", ["Allergen-related mast-cell activation", "Histamine is released locally."], ["Histamine normally activates H1", "Vasodilation and leakage cause flare and wheal. Sensory nerve stimulation produces itch."], ["H1 inverse agonist stabilizes inactive receptor", "Histamine signalling decreases. Itching, swelling and sneezing improve."], ["Other inflammatory pathways persist", "Leukotrienes and other mediators still contribute. Severe bronchospasm or shock requires appropriate emergency treatment."]),
    ] },
    { id: "comparison", title: "First generation versus second generation", blocks: [
      table(["Feature", "First generation", "Second generation"], [
        ["Brain entry", "Lipophilic and crosses blood–brain barrier readily.", "Lower CNS penetration. Some drowsiness remains possible, especially with cetirizine or levocetirizine."],
        ["Other receptors", "Variable muscarinic and α blockade. Some also block serotonin receptors.", "More selective peripheral H1 activity."],
        ["Duration", "Often shorter, though drug-specific.", "Many support once-daily use."],
        ["Best-known applications", "Motion sickness, vestibular nausea and occasional selected short-term use.", "Preferred for allergic rhinitis and urticaria when an oral antihistamine is appropriate."],
        ["Safety", "Drowsiness, impaired driving, delirium, dry mouth, blurred vision, constipation and urinary retention.", "Fewer central and antimuscarinic effects. Check renal/hepatic dosing and interaction profile."],
      ]),
      points("Drug-specific distinctions", "Diphenhydramine and promethazine have strong sedative and antimuscarinic actions. Dimenhydrinate and meclizine can reduce vestibular-motion symptoms.", "Cyproheptadine also antagonizes serotonin receptors. It has specific specialist uses apart from allergy.", "Astemizole and terfenadine are historical examples withdrawn in many markets following QT and torsades risk. Evaluate each current agent separately."),
    ] },
    { id: "uses", title: "Treatment uses and safety", blocks: [
      table(["Indication", "Practical choice"], [
        ["Allergic rhinitis", ["Second-generation oral agents help sneeze, itch and rhinorrhoea. Intranasal antihistamines offer local delivery.", "Intranasal corticosteroids often control persistent nasal congestion better."]],
        ["Urticaria", ["Use a second-generation oral drug. Typical adult cetirizine dose is 10 mg orally once daily, maximum 10 mg/day on standard labelled dosing. Adjust for organ impairment as indicated.", "Persistent chronic urticaria may need specialist-guided escalation according to guidelines."]],
        ["Allergic conjunctivitis", "Topical antihistamine or dual-action drops relieve ocular itching."],
        ["Motion sickness", "A suitable first-generation agent taken before exposure can help. Warn about sedation and anticholinergic effects."],
        ["Anaphylaxis", "An oral non-sedating H1 agent can relieve residual skin symptoms after stabilization. IM adrenaline remains the first-line life-saving treatment."],
      ]),
      points("Toxicity", "First-generation overdose can cause central depression or agitation, antimuscarinic signs, seizures or conduction abnormalities. Obtain urgent clinical assessment and ECG for significant overdose.", "Avoid additive sedation with alcohol and CNS depressants. Review fall, delirium and urinary retention risk in older adults.", "Avoid promethazine in children under two years due to risk of potentially fatal respiratory depression."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Mechanism", "H1 inverse agonism decreases itch, wheal and flare."],
      ["Why first generation sedates", "Enters brain and suppresses H1-mediated arousal."],
      ["Preferred allergic symptom treatment", "Second generation for urticaria and many cases of allergic rhinitis."],
      ["Anaphylaxis management", "Adrenaline first. H1 antihistamines are adjuncts for skin symptoms after stabilization."],
    ])] },
  ],
  sources: [textbook, classification, ["EAACI/GA²LEN/EuroGuiDerm/APAAACI urticaria guideline", "https://pubmed.ncbi.nlm.nih.gov/34536239/"], ["DailyMed, cetirizine", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=cetirizine"]],
};

const migraine = {
  title: "Migraine drugs",
  definition: ["Migraine is a recurrent primary headache disorder, typically involving moderate or severe headache with nausea and/or sensitivity to light and sound. Some attacks are preceded or accompanied by reversible aura.", "Drug therapy has two aims: stop an acute attack and reduce future attack frequency or disability."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Acute: analgesics and antiemetics", types: [["Simple analgesics and NSAIDs", "Paracetamol, aspirin, ibuprofen, naproxen and diclofenac. The older chart includes codeine, which is generally avoided for routine migraine."], ["Antiemetics", "Metoclopramide, prochlorperazine, domperidone and promethazine, selected by patient and local guidance."]] },
    { group: "Acute: migraine-specific", types: [["Triptans (5-HT1B/1D agonists)", "Sumatriptan, rizatriptan, naratriptan, zolmitriptan and frovatriptan."], ["Ergots", "Ergotamine and dihydroergotamine. Historical or selected specialist use."], ["Newer agents", "Gepants such as ubrogepant and rimegepant, and lasmiditan (5-HT1F agonist) where available."]] },
    { group: "Preventive: traditional", types: [["β blockers and antidepressants", "Propranolol and amitriptyline."], ["Antiseizure drugs", "Topiramate and valproate. The older chart also lists gabapentin, which NICE advises against for prophylaxis."], ["Other options", "Flunarizine where available. Cyproheptadine has limited selected use."]] },
    { group: "Preventive: more recent", types: [["CGRP pathway blockers", "Erenumab, fremanezumab and other antibodies, and preventive gepants such as atogepant or rimegepant."], ["Chronic migraine", "OnabotulinumtoxinA for eligible patients."]] },
  ],
  highlightTerms: ["trigeminovascular","CGRP","aura","triptans","sumatriptan","gepants","lasmiditan","topiramate","propranolol","medication-overuse"],
  sections: [
    { id: "mechanism", title: "Pathogenesis and clinical features", blocks: [
      flow("Trigeminovascular activation", ["Susceptible brain initiates an attack", "Brain networks and sensory processing change. Cortical spreading depolarization is associated with aura."], ["Trigeminal afferents become active", "Meningeal nociceptors signal to the trigeminal brainstem complex."], ["CGRP and other mediators are released", "CGRP contributes to vasodilation and enhances nociceptive signalling."], ["Sensitization develops", "Light, sound and normal movement can intensify symptoms. Scalp sensitivity may emerge."]),
      { image: "/theory-notes/pharmacology/migraine-trigeminovascular.webp", width: 1536, height: 1024, alt: "Labelled trigeminovascular migraine pathway showing trigeminal nerve, meningeal vessel and CGRP.", labels: ["Trigeminal afferents innervate the meninges.", "CGRP from sensory terminals contributes to the pain pathway targeted by gepants and monoclonal antibodies."], caption: "Simplified trigeminovascular pathway in migraine." },
      points("Recognize a typical attack", "In adults headache often lasts 4–72 hours without effective treatment. It may be unilateral and pulsating and can worsen with normal activity.", "Aura usually evolves gradually, commonly visual, sensory or language symptoms. New sudden deficits, thunderclap onset, fever or a progressive new pattern need assessment for secondary causes."),
    ] },
    { id: "acute", title: "Treatment of the acute attack", blocks: [
      table(["Drug class", "Mechanism and use", "Key precautions"], [
        ["Analgesics / NSAIDs", ["Use early in the headache phase when appropriate. NSAIDs reduce prostaglandin synthesis.", "A triptan plus an NSAID or paracetamol is a guideline-supported option for selected patients."], ["Consider GI bleeding, renal function, cardiovascular risk and pregnancy. Avoid routine opioid use."]],
        ["Triptans", ["5-HT1B/1D stimulation constricts susceptible cranial vessels and inhibits trigeminal neurotransmission and neuropeptide release.", "Adult sumatriptan oral example: 25–100 mg at onset, repeat after at least 2 hours according to product instructions, maximum 200 mg in 24 hours. In mild to moderate hepatic impairment the maximum single oral dose is 50 mg."], ["Avoid in established ischaemic coronary disease, prior stroke/TIA or uncontrolled hypertension. Do not combine within 24 hours of another triptan or ergot."]],
        ["Antiemetics", ["Metoclopramide or prochlorperazine may relieve nausea. Nonoral treatment can help when vomiting limits absorption."], ["Check extrapyramidal, sedation and QT-related risks."]],
        ["Gepants / lasmiditan", ["Gepants antagonize CGRP receptors. Lasmiditan is a 5-HT1F agonist without the usual triptan vasoconstrictor mechanism."], ["Check drug interactions and product restrictions. Lasmiditan can cause sedation and has an 8-hour driving restriction after dosing."]],
        ["Ergots", ["Older drugs with serotonergic and other receptor effects. Dihydroergotamine has selected specialist use."], ["Avoid in pregnancy and vascular disease. Limit because of vasospasm, adverse effects and interactions."]],
      ]),
      points("Medication overuse", "Suspect medication-overuse headache with headache on at least 15 days/month and regular overuse for more than 3 months.", "Common thresholds are at least 10 days/month for triptans, opioids, ergots or combination analgesics, and at least 15 days/month for simple analgesics or NSAIDs."),
    ] },
    { id: "preventive", title: "Prevention and drug selection", blocks: [
      table(["Drug or class", "Selection considerations"], [
        ["Propranolol", "Useful with some adrenergic comorbidities. Avoid or use alternatives in significant asthma or bradycardia."],
        ["Topiramate", "Useful for prevention and may reduce weight. Check cognitive effects, paraesthesia and renal stone risk. Contraindicated for migraine prevention in pregnancy. Follow pregnancy prevention requirements."],
        ["Amitriptyline", "May suit selected patients with insomnia. Sedation, anticholinergic effects and overdose risk affect choice."],
        ["Flunarizine", "Option where available. Weight gain, depression and parkinsonism limit use."],
        ["Valproate", "Effective in selected patients but carries substantial fetal and developmental risks. Avoid in pregnancy for migraine prevention and follow jurisdiction-specific restrictions."],
        ["CGRP-targeted prevention", "Antibodies bind CGRP or its receptor. Gepants block the receptor. Select according to clinical eligibility, availability and jurisdiction."],
        ["OnabotulinumtoxinA", "Specialist preventive treatment for eligible chronic migraine. Address medication overuse and review response over treatment cycles."],
      ]),
      flow("Practical selection", ["Confirm diagnosis and track attacks", "Use a diary for frequency, disability, acute drug use and response."], ["Optimize acute treatment", "Treat early, select a suitable route and check contraindications."], ["Consider prevention", "Discuss frequent, disabling or inadequately controlled attacks. Choose by comorbidity and reproductive safety."], ["Review response", "Allow an adequate trial, monitor adverse effects and reduce medication overuse."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Main pain pathway", "Trigeminovascular sensitization with CGRP signalling."],
      ["Acute treatment", "Early analgesic or NSAID ± triptan where appropriate. Add antiemetic or use nonoral route if needed. Gepants/ditan are alternatives in selected settings."],
      ["Triptan mechanism", "5-HT1B/1D agonism reduces trigeminal transmission and constricts susceptible vessels."],
      ["Preventive treatment", "Consider propranolol, topiramate, amitriptyline, CGRP-targeted options or onabotulinumtoxinA as appropriate."],
      ["Medication-overuse management", "Identify overused drugs with a headache diary, address withdrawal and optimize preventive therapy."],
    ])] },
  ],
  sources: [textbook, classification, ["International Headache Society acute treatment recommendations", "https://journals.sagepub.com/doi/full/10.1177/03331024241252666"], ["NICE CG150, migraine treatment", "https://www.nice.org.uk/guidance/cg150/chapter/Recommendations"], ["DailyMed, sumatriptan prescribing information", "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7a5f3bb3-147c-49b4-bd62-fdb4af775f8a"]],
};

export { glaucoma, antihistamines, migraine };
