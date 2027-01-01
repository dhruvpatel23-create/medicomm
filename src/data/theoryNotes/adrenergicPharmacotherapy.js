import { points, flow, table } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., adrenergic and antiadrenergic drugs", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const classification = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed. (2014), autonomic drugs", "https://books.google.com/books?vid=ISBN9789351521082"];
const wao = ["World Allergy Organization anaphylaxis guidance 2020", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/"];

const adrenergic = {
  title: "Adrenergic drugs",
  definition: ["Adrenergic drugs reproduce sympathetic effects by activating adrenoceptors directly or increasing noradrenaline available at the synapse. Adrenaline (epinephrine) activates α and β receptors."],
  classificationStyle: "flowchart",
  classification: [
    { group: "Pressors and cardiac stimulants", types: [["Pressors", "Noradrenaline, phenylephrine, metaraminol, mephentermine, ephedrine and dopamine (selected uses)."], ["Cardiac stimulants", "Adrenaline, dobutamine and isoprenaline."]] },
    { group: "Bronchodilators and uterine relaxants", types: [["Bronchodilators", "Salbutamol, terbutaline, salmeterol, formoterol and bambuterol. Isoprenaline is historical."], ["Uterine relaxants", "Terbutaline, ritodrine and isoxsuprine are classic examples. Use depends on obstetric guidance and safety."]] },
    { group: "Decongestants and CNS-active drugs", types: [["Nasal decongestants", "Oxymetazoline, xylometazoline, naphazoline and pseudoephedrine."], ["CNS stimulants", "Amphetamine, dexamfetamine and methylphenidate."], ["Historical anorectics", "Sibutramine and related older examples have restricted or withdrawn uses owing to safety concerns."]] },
  ],
  highlightTerms: ["adrenaline","noradrenaline","α1","α2","β1","β2","β3","COMT","MAO","bronchodilation","anaphylaxis","adrenaline reversal"],
  sections: [
    { id: "receptors", title: "Receptors and modes of action", blocks: [
      table(["Receptor", "Signalling", "Principal effects"], [
        ["α1", "Gq → PLC → IP3 and calcium increase.", "Vasoconstriction, pupil dilator contraction and bladder outlet contraction."],
        ["α2", "Gi → reduced cAMP and transmitter release.", "Presynaptic inhibition of noradrenaline release. Central α2 agonism can reduce sympathetic tone."],
        ["β1", "Gs → increased cAMP.", "Increased heart rate, conduction and contractility, plus renin release."],
        ["β2", "Gs → increased cAMP.", "Bronchial, uterine and some vascular smooth muscle relaxes. Skeletal muscle potassium uptake increases."],
        ["β3", "Gs → increased cAMP.", "Detrusor relaxation and adipose lipolysis."],
      ]),
      points("Mechanistic classification", "Direct :- Adrenaline (α and β), noradrenaline (α and β1), phenylephrine (α1), dobutamine (predominantly β1) and salbutamol (β2).", "Indirect :- Amphetamine increases transmitter release. Cocaine inhibits catecholamine reuptake.", "Mixed :- Ephedrine increases noradrenaline release and stimulates receptors directly. Repeated dosing can cause tachyphylaxis as releasable transmitter falls."),
      { image: "/theory-notes/pharmacology/gpcr-signalling.webp", width: 1920, height: 819, alt: "Labelled Gs, Gi and Gq signalling pathways.", labels: ["α1 couples to Gq.", "α2 couples to Gi.", "β receptors couple mainly to Gs."], caption: "Receptor subtype determines which intracellular signal follows agonist binding." },
    ] },
    { id: "adrenaline", title: "Adrenaline: actions and pharmacokinetics", blocks: [
      table(["System", "Action and mechanism"], [
        ["Arterioles and veins", ["α1 constricts cutaneous, mucosal and splanchnic vessels and veins.", "β2 dilates some skeletal muscle vessels, especially at lower concentrations. α-mediated effects dominate at higher concentrations."]],
        ["Heart and BP", ["β1 increases force, rate and AV conduction. Systolic pressure and pulse pressure rise.", "Diastolic pressure can fall with lower-dose β2 predominance and rise with stronger α vasoconstriction. Arrhythmias can occur."]],
        ["Airway", ["β2 produces bronchodilation and reduces mediator release. α1 reduces mucosal oedema."]],
        ["Metabolic", ["Increases glycogenolysis and glucose output. β2 shifts potassium into skeletal muscle. Lipolysis can increase."]],
        ["Eye and skeletal muscle", ["α1 dilates the pupil without direct cycloplegia. β2 can cause tremor."]],
      ]),
      points("Adrenaline reversal", "After α blockade, adrenaline can lower blood pressure because β2 vasodilation remains unopposed. This is the classic Dale vasomotor reversal.", "Noradrenaline produces much less β2 vasodilation. Its pressor effect can cause reflex slowing of the heart despite direct β1 stimulation."),
      points("Disposition", "Adrenaline is a catecholamine with poor oral usefulness and rapid metabolism by COMT and MAO.", "The IM thigh is preferred for anaphylaxis. IV/IO delivery in arrest uses a different dose and protocol. Local vasoconstriction can prolong a local anaesthetic effect."),
    ] },
    { id: "uses", title: "Adrenaline: uses, administration and adverse effects", blocks: [
      table(["Use", "Rationale and route"], [
        ["Anaphylaxis", ["First-line IM adrenaline in the anterolateral thigh. α1 restores tone and reduces oedema. β1 supports cardiac output and β2 relieves bronchospasm.", "WAO: 0.01 mg/kg IM using 1 mg/mL, up to 0.5 mg per dose. Repeat every 5–15 minutes if needed. Follow local pediatric weight bands."]],
        ["Adult cardiac arrest", ["1 mg IV/IO every 3–5 minutes during advanced life support. Follow rhythm-specific timing, CPR and defibrillation protocol."]],
        ["Local anaesthesia", ["Vasoconstriction slows systemic uptake, prolongs effect and reduces surgical field bleeding. Use suitable concentration and site-specific precautions."]],
        ["Selected refractory shock", ["A titrated IV infusion may be used by experienced clinicians with monitoring. In septic shock, noradrenaline is the usual initial vasopressor."]],
      ]),
      points("Important adverse effects", "Tremor, anxiety, headache, palpitations and hyperglycaemia can occur.", "High systemic exposure can cause hypertension, ventricular arrhythmias, myocardial ischaemia and pulmonary oedema. Extravasation can injure tissue.", "The anaphylaxis IM preparation and cardiac-arrest IV/IO regimen are distinct. There is no absolute contraindication to IM adrenaline in life-threatening anaphylaxis."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Main receptor actions", "α1 vasoconstriction, β1 cardiac stimulation, β2 bronchodilation."],
      ["Adrenaline reversal", "α blockade unmasks β2-mediated vasodilation."],
      ["Anaphylaxis treatment", "Adrenaline 0.01 mg/kg IM in the thigh, up to 0.5 mg per dose per WAO."],
      ["Adult cardiac arrest treatment", "Adrenaline 1 mg IV/IO every 3–5 minutes during ALS."],
    ])] },
  ],
  sources: [textbook, classification, wao, ["American Heart Association, Adult Advanced Life Support", "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"]],
};

const anaphylaxis = {
  title: "Anaphylactic shock treatment",
  definition: ["Anaphylaxis is a rapidly developing systemic hypersensitivity reaction with potentially life-threatening airway, breathing or circulatory compromise. Anaphylactic shock is the circulatory form with inadequate tissue perfusion."],
  classificationStyle: "flowchart",
  classification: [
    { group: "First-line treatment", types: [["Adrenaline", "IM anterolateral thigh immediately. Repeat according to response."], ["Resuscitation", "Airway support, oxygen and IV crystalloid for circulatory compromise."]] },
    { group: "Adjunctive and refractory treatment", types: [["Persistent bronchospasm", "Inhaled β2 agonist after adrenaline."], ["Persistent airway or circulatory compromise", "Monitored IV adrenaline infusion by an experienced team."], ["Skin symptoms after stabilization", "Non-sedating H1 antihistamine."]] },
  ],
  highlightTerms: ["anaphylaxis","IgE","mast cell","histamine","tryptase","adrenaline","anterolateral thigh","refractory","biphasic"],
  sections: [
    { id: "mechanism", title: "Pathogenesis and recognition", blocks: [
      flow("From allergen exposure to shock", ["Mast cells and basophils activate", "Timing is often minutes to hours after food, medication or venom exposure. IgE cross-linking is common, and other pathways can also trigger reactions."], ["Mediators are released", "Histamine, leukotrienes and other mediators increase vascular permeability and trigger bronchial smooth muscle contraction."], ["Circulatory filling falls", "Vasodilation and plasma leakage reduce venous return and blood pressure."], ["Airway and breathing deteriorate", "Laryngeal oedema or bronchospasm can coexist with shock. Hypoxia worsens end-organ perfusion."]),
      table(["System", "Findings"], [
        ["Skin and mucosa", "Itching, flushing, wheals and lip or tongue swelling. Skin signs may be absent."],
        ["Airway and breathing", "Throat tightness, hoarseness, stridor, wheeze or hypoxaemia."],
        ["Circulation", "Dizziness, hypotension, collapse or confusion. Infants may appear suddenly floppy."],
        ["GI", "Cramping, repetitive vomiting or diarrhoea, depending on the trigger and clinical context."],
      ]),
      points("When to act", "Acute skin or mucosal involvement plus respiratory compromise, reduced BP or severe GI symptoms can indicate anaphylaxis.", "After a known or highly probable allergen, acute hypotension, bronchospasm or laryngeal involvement can establish the diagnosis even without rash.", "A timed serum tryptase can support later assessment. An acute sample around 1–2 hours and a baseline after recovery may help. Sampling must never delay treatment."),
    ] },
    { id: "management", title: "Emergency treatment in sequence", blocks: [
      flow("Initial treatment", ["Call for emergency help and stop exposure when feasible", "Assess airway, breathing and circulation immediately."], ["Give IM adrenaline", "Use the mid-anterolateral thigh. Record time and reassess promptly."], ["Position and support", "Lay flat with legs elevated if tolerated. Allow a breathing-position modification for severe respiratory distress. Use left lateral positioning in pregnancy. Avoid standing or walking."], ["Oxygen, IV access and fluids", "Give high-flow oxygen for respiratory compromise or shock. Rapid isotonic crystalloid bolus for hypotension and reassess."], ["Repeat and escalate", "Repeat IM adrenaline for ongoing compromise. Get an experienced team for refractory symptoms, IV infusion and airway management."]),
      table(["Measure", "Practical details"], [
        ["Adrenaline", ["WAO adult and pediatric weight-based dose: 0.01 mg/kg IM of 1 mg/mL, maximum 0.5 mg per dose. Many pediatric protocols use weight/age-specific lower maximum doses.", "Adults commonly receive 0.5 mg IM. Repeat in 5–15 minutes if needed; severe persistent features are commonly reassessed at 5 minutes.", "Avoid routine IV bolus in a patient with a pulse. Use a titrated monitored IV infusion for refractory reactions under an advanced-care protocol."]],
        ["Crystalloid", ["Use rapid isotonic crystalloid (e.g. 20 mL/kg per WAO) for cardiovascular instability, reassessing perfusion and fluid response after each bolus. Adjust for age and comorbidity."]],
        ["Bronchospasm and airway", ["Inhaled salbutamol can supplement adrenaline for wheeze. Obtain early airway expertise for progressive upper airway oedema."]],
        ["Other adjuncts", ["H1 blockers help residual skin symptoms after stabilization; they do not treat shock or airway oedema.", "Corticosteroids are not routinely recommended for immediate treatment or reliable biphasic prevention. Consider selected indications under protocol.", "Specialists may consider glucagon if shock is refractory in a patient taking a beta blocker."]],
      ]),
      points("Why adrenaline works", "α1 reduces vascular leakage consequences and restores vascular tone. β1 supports cardiac output. β2 relaxes airways and can reduce mediator release.", "The thigh IM route provides rapid absorption without the hazards of an unmonitored IV bolus."),
    ] },
    { id: "aftercare", title: "Observation and prevention", blocks: [
      points("After recovery", "Observe according to risk, particularly after severe reactions, multiple adrenaline doses, delayed treatment or poor access to emergency care. Symptoms can recur without further exposure (biphasic reaction).", "Arrange trigger evaluation and allergy follow-up. Provide a written action plan, avoidance advice and autoinjector training where indicated.", "Confirm the patient understands when to administer adrenaline and activate emergency services."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Why shock occurs", "Vasodilation plus capillary leak reduce venous return and perfusion."],
      ["First-line treatment", "Immediate adrenaline 0.01 mg/kg IM into thigh, up to 0.5 mg per dose per WAO."],
      ["Management sequence", "Adrenaline and emergency help → positioning, airway and oxygen → fluids for shock → repeat adrenaline and escalate if refractory."],
      ["Follow-up", "Risk-based observation, allergy referral and emergency action plan."],
    ])] },
  ],
  sources: [textbook, wao, ["Resuscitation Council UK, Emergency treatment of anaphylaxis", "https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment-anaphylactic-reactions"]],
};

const blockers = {
  title: "Alpha and beta blockers",
  definition: ["Adrenergic blockers reduce sympathetic effects by antagonizing α or β receptors. Their clinical actions depend on selectivity, reversibility and additional vasodilator properties."],
  classificationStyle: "flowchart",
  classification: [
    { group: "α blockers: non-equilibrium", types: [["Irreversible nonselective", "Phenoxybenzamine."]] },
    { group: "α blockers: competitive", types: [["Nonselective", "Phentolamine. Ergot derivatives and chlorpromazine have α blockade among other actions."], ["α1 selective", "Prazosin, terazosin, doxazosin, alfuzosin and tamsulosin."], ["α2 selective", "Yohimbine, mainly historical or experimental clinical relevance."]] },
    { group: "β blockers: nonselective", types: [["Without ISA", "Propranolol, timolol, nadolol and sotalol."], ["With ISA", "Pindolol. ISA means intrinsic sympathomimetic activity."], ["With α1 blockade", "Labetalol and carvedilol."]] },
    { group: "β blockers: β1 preferential", types: [["Cardioselective", "Metoprolol, atenolol, bisoprolol, esmolol and betaxolol."], ["Additional properties", "Acebutolol has ISA. Nebivolol augments nitric oxide vasodilation."]] },
  ],
  highlightTerms: ["phenoxybenzamine","phentolamine","prazosin","tamsulosin","β1 selective","ISA","labetalol","carvedilol","pheochromocytoma","first-dose syncope","unopposed α"],
  sections: [
    { id: "alpha", title: "Alpha blockers: actions and uses", blocks: [
      table(["Class", "Mechanism and effects", "Clinical role"], [
        ["Phenoxybenzamine", ["Irreversible α1 and α2 blockade. Long effect persists after plasma levels fall.", "Arteriolar and venous dilation. α2 blockade can increase noradrenaline release and tachycardia."], "Selected preoperative preparation for pheochromocytoma."],
        ["Phentolamine", ["Competitive α1 and α2 blockade. Short acting."], "Selected acute catecholamine excess and vasopressor extravasation under protocol."],
        ["Prazosin / doxazosin / terazosin", ["Competitive α1 blockade reduces vascular tone and relaxes smooth muscle at bladder neck and prostate."], "Selected hypertension add-on or relief of LUTS from benign prostatic enlargement."],
        ["Tamsulosin / alfuzosin", ["Reduce dynamic urinary outlet resistance. Tamsulosin prefers α1A/α1D. Alfuzosin is functionally uroselective."], "LUTS due to benign prostatic enlargement. They relieve symptoms but do not shrink the gland."],
      ]),
      points("Adverse effects and precautions", "Orthostatic hypotension, dizziness, oedema and first-dose syncope. Nonselective α blockers cause more reflex tachycardia.", "Abnormal ejaculation can occur with uroselective drugs. Ask about cataract surgery because of intraoperative floppy iris syndrome.", "Pheochromocytoma: establish adequate α blockade and volume preparation before adding a β blocker for tachycardia. Giving β blockade first risks severe unopposed α vasoconstriction."),
    ] },
    { id: "beta", title: "Beta blockers: pharmacological actions and selection", blocks: [
      flow("Cardiac and renal β1 blockade", ["Cardiac cAMP signalling falls", "SA rate, AV conduction and contractility decrease."], ["Myocardial workload falls", "Oxygen demand decreases and diastolic filling time may increase."], ["Renal renin release falls", "Lower renin contributes to the antihypertensive response."]),
      table(["Drug or property", "Why it matters"], [
        ["Propranolol", "Nonselective and lipophilic. Used in selected tremor, migraine prevention, hyperthyroid symptoms and portal hypertension."],
        ["Metoprolol / bisoprolol", "β1 preference at conventional doses. Selectivity decreases at higher exposure. Use evidence-based agents for the indication."],
        ["Esmolol", "Rapid ester hydrolysis gives very short action. Useful for closely monitored IV titration."],
        ["Carvedilol / labetalol", "β blockade plus α1 blockade produces vasodilation. Carvedilol is used in stable HFrEF. Labetalol has selected hypertensive indications including pregnancy."],
        ["Pindolol / acebutolol", "Partial agonist activity may reduce resting bradycardia. Generally unsuitable where strong blockade or proven post-MI/HFrEF benefit is needed."],
        ["Timolol", "Nonselective. Topical ocular use reduces aqueous production. Systemic absorption can still cause bradycardia or bronchospasm."],
        ["Sotalol", "Nonselective β blocker with class III potassium-channel effects. QT prolongation and torsades risk require specific monitoring."],
      ]),
      points("Generations in Tripathi", "First generation :- Older nonselective drugs such as propranolol, timolol and pindolol.", "Second generation :- β1-preferring drugs such as metoprolol, atenolol, bisoprolol and esmolol.", "Third generation :- Additional vasodilator properties, e.g. carvedilol or labetalol through α1 blockade and nebivolol through nitric oxide."),
    ] },
    { id: "management", title: "Therapeutic uses, contraindications and monitoring", blocks: [
      table(["Clinical use", "Reason and limitations"], [
        ["Angina, post-MI and rate control", "Reduce oxygen demand and slow AV nodal conduction. Avoid or reassess in significant bradycardia, shock or high-grade block."],
        ["Stable HFrEF", "Carvedilol, metoprolol succinate and bisoprolol have outcome evidence. Initiate low and titrate after stabilization. Assess congestion, heart rate and BP."],
        ["Hypertension", "Useful when a compelling indication is present, such as angina, certain arrhythmias or heart failure. Choice varies by comorbidity."],
        ["Hyperthyroidism, tremor and migraine", "Propranolol can reduce adrenergic symptoms and prevent selected recurrent migraines. It does not abort acute migraine."],
        ["Glaucoma", "Topical timolol or betaxolol reduces aqueous formation. Review pulmonary and cardiac history."],
      ]),
      points("Important harms", "Bradycardia, AV block, fatigue, hypotension and worsening of acute decompensated heart failure are possible.", "β2 blockade can cause bronchospasm and blunt some warning signs of hypoglycaemia. Consider β1 preference only when a compelling indication and clinical supervision justify use in a patient with airway disease.", "Abrupt cessation may cause rebound tachycardia, angina or hypertension. Taper when clinically appropriate."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Recall"], [
      ["Irreversible vs competitive α blockers", "Phenoxybenzamine is irreversible. Phentolamine is competitive and nonselective. Prazosin is α1 selective."],
      ["α1 blockade", "Vasodilation and relaxation of prostate and bladder neck smooth muscle."],
      ["β1 blockade", "Decreases rate, force, conduction and renin."],
      ["Management", "Select by indication and comorbidity. In pheochromocytoma establish α blockade first. With chronic β blockade monitor pulse and BP and avoid abrupt cessation."],
    ])] },
  ],
  sources: [textbook, classification, ["Endocrine Society, Pheochromocytoma and Paraganglioma guideline", "https://academic.oup.com/jcem/article/99/6/1915/2537399"], ["AHA/ACC/HFSA heart failure guideline", "https://professional.heart.org/en/science-news/2022-guideline-for-the-management-of-heart-failure"]],
};

export { adrenergic, anaphylaxis, blockers };
