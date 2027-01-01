import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 39–40", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

export const antianginal = {
  title: "Antianginal drugs",
  definition: ["Angina results when myocardial oxygen supply is insufficient for demand. Antianginal drugs reduce cardiac workload, prevent coronary spasm or improve tolerance of ischaemia."],
  highlightTerms: ["nitroglycerin", "preload", "cGMP", "nitrate tolerance", "ranolazine", "vasospastic angina"],
  sections: [
    { id: "physiology", title: "Oxygen supply and demand", blocks: [
      points("Predict which drug will help", "A fixed coronary stenosis limits the rise in flow during exertion. Heart rate, contractility and wall stress determine the workload that provokes symptoms.", "Coronary spasm can cause pain at rest. Calcium-channel blockers directly relax coronary smooth muscle.", "Acute or changing chest pain suggests possible acute coronary syndrome. It requires prompt assessment and a separate treatment pathway."),
    ] },
    { id: "classes", title: "Antianginal drug classes", blocks: [
      ...drugProfile("Organic nitrates", [
        "Nitroglycerin is bioactivated to a nitric oxide signal. Nitric oxide stimulates soluble guanylyl cyclase and raises cyclic GMP in vascular smooth muscle.",
        "Venous dilation reduces ventricular filling and wall tension, lowering oxygen demand. Nitrates also relax large coronary arteries and can relieve spasm.",
        "Sublingual delivery avoids first-pass metabolism and acts rapidly. Long-acting preparations prevent episodes. Continuous exposure reduces response, so preventive regimens allow a daily low-nitrate interval.",
      ], [
        ["Nitroglycerin (GTN)", ["Sublingual rescue for an established angina plan.", "US sublingual tablet label allows 0.3, 0.4 or 0.6 mg at onset, repeated every 5 minutes as needed, up to 3 doses in 15 minutes."], ["Throbbing headache, flushing, orthostasis and reflex tachycardia."], ["Avoid with PDE5 inhibitors or riociguat and in marked hypotension.", "New, severe or persistent chest pain requires emergency help."]],
        [["Isosorbide mononitrate", "Isosorbide dinitrate", "Transdermal nitroglycerin"], "Prevention of recurrent symptoms. Follow the preparation-specific schedule.", ["Headache, hypotension and reduced response with continuous exposure.", "Rare methaemoglobinaemia with substantial exposure."], "Plan a low-nitrate interval. These regimens do not replace sublingual rescue."],
      ]),
      { image: "/theory-notes/pharmacology/nitrate-no-cgmp.webp", width: 2172, height: 724, alt: "Organic nitrate signalling through nitric oxide and cyclic GMP to venodilation and lower preload.", labels: ["Nitric oxide stimulates soluble guanylyl cyclase.", "Higher cGMP relaxes venous smooth muscle and reduces preload."], caption: "Reduced ventricular filling lowers wall tension and myocardial oxygen demand." },
      ...drugProfile("Beta blockers", ["β₁ blockade reduces heart rate and contractility, lowering demand during exercise.", "Slower rate lengthens diastole, when most left coronary perfusion occurs."], [
        [["Metoprolol", "Atenolol", "Bisoprolol"], "Chronic effort angina. Choose by cardiac indication and comorbidities.", "Bradycardia, AV block, fatigue and hypotension. Bronchospasm risk varies with selectivity and dose.", "Avoid in marked bradycardia, unpaced high-grade block or unstable decompensation. Avoid relying on beta blockade for vasospastic angina."],
      ]),
      ...drugProfile("Calcium-channel blockers", ["L-type channel blockade relaxes coronary and systemic arteries.", "Verapamil and diltiazem also slow the sinus and AV nodes. Amlodipine mainly lowers vascular resistance."], [
        ["Amlodipine", "Effort and vasospastic angina. Useful when further heart-rate slowing is undesirable.", "Ankle oedema, headache and flushing.", "Monitor BP. Titrate as appropriate."],
        [["Diltiazem", "Verapamil"], "Effort or vasospastic angina with suitable ventricular function and conduction.", "Bradycardia, AV block and hypotension. Constipation is prominent with verapamil.", "Avoid in HFrEF or significant AV block. Combining with beta blockade can cause severe bradycardia."],
      ]),
      ...drugProfile("Late sodium-current inhibition", ["Ranolazine reduces late sodium entry into ischaemic cardiomyocytes.", "Less intracellular sodium limits calcium overload through sodium–calcium exchange. Diastolic relaxation improves with little change in resting heart rate or BP."], [
        ["Ranolazine", "Persistent chronic angina, particularly if BP or pulse limits other drugs.", "Dizziness, constipation, nausea and QT prolongation.", "Review CYP3A interactions, QT risk and hepatic or renal restrictions."],
      ]),
      ...drugProfile("Potassium-channel opening", ["Nicorandil opens ATP-sensitive potassium channels, hyperpolarizing arterial muscle. Its nitrate-like action adds venodilation."], [
        ["Nicorandil", "Selected stable angina where licensed.", "Headache, hypotension and potentially serious mucosal, skin or GI ulceration.", "Review concurrent vasodilators and PDE5 inhibitors. Investigate new ulcers."],
      ]),
      ...drugProfile("Sinus-node funny-current inhibition", ["Ivabradine inhibits the sinus-node funny current, slowing spontaneous diastolic depolarization and lowering heart rate in sinus rhythm."], [
        ["Ivabradine", "Selected sinus-rhythm indications according to local guidance.", "Bradycardia, atrial fibrillation and transient luminous visual effects.", "Confirm eligibility. Avoid with verapamil or diltiazem and review conduction."],
      ]),
      ...drugProfile("Myocardial metabolic modulation", ["Trimetazidine shifts energy metabolism toward glucose oxidation. Glucose oxidation yields more ATP per unit of oxygen than fatty-acid oxidation."], [
        ["Trimetazidine", "Selected add-on for stable angina where licensed.", "GI symptoms and possible parkinsonism or other movement disorders.", "Avoid in Parkinson disease or severe renal impairment."],
      ]),
    ] },
    { id: "management", title: "Treatment and follow-up", blocks: [
      points("Chronic coronary disease", "Choose a beta blocker or calcium-channel blocker according to heart rate, BP, ventricular function and symptom pattern. Add or switch an agent for persistent symptoms.", "For vasospastic angina, prioritize a calcium-channel blocker and add a nitrate when indicated.", "Assess preventive therapy and cardiovascular risk separately. Refer persistent lifestyle-limiting symptoms despite appropriate therapy for evaluation of coronary anatomy and suitability for revascularization."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Nitrate mechanism","Nitric oxide → guanylyl cyclase → cGMP → venodilation → lower preload."],
      ["Effort angina treatment","Use a suitable beta blocker or calcium-channel blocker. Individualize add-on treatment."],
      ["Spasm and safety","Calcium-channel blockers relieve spasm. Avoid nitrates with PDE5 inhibitors or riociguat."],
    ])] },
  ],
  sources: [tripathi, charts, ["AHA/ACC chronic coronary disease guideline", "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001168"], ["DailyMed, Nitrostat prescribing information", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=NITROSTAT"]],
};

export const calciumBlockers = {
  title: "Calcium channel blockers",
  definition: ["Calcium channel blockers inhibit L-type calcium entry in arterial smooth muscle, cardiac myocytes and nodal tissue. The balance between vascular and cardiac action differs by subclass."],
  highlightTerms: ["L-type", "dihydropyridines", "AV node", "verapamil", "diltiazem", "nimodipine"],
  sections: [
    { id: "target", title: "The same channel has different roles by tissue", blocks: [
      flow("From calcium-channel block to clinical effect",
        ["Arterial smooth muscle", "Less calcium enters, reducing calmodulin-dependent myosin phosphorylation. Arterioles dilate and afterload falls."],
        ["SA and AV nodes", "Calcium carries the upstroke in nodal cells. Verapamil and diltiazem slow pacemaker firing and AV conduction."],
        ["Ventricular muscle", "Less trigger calcium can reduce contractility, especially with non-dihydropyridines. Assess ventricular function before prescribing."]),
    ] },
    { id: "classes", title: "Calcium-channel blocker subclasses", blocks: [
      ...drugProfile("Dihydropyridines", ["Dihydropyridines preferentially act on arterial smooth muscle at usual doses.", "Precapillary dilation raises capillary pressure and can cause ankle oedema without generalized volume overload.", "Fast arterial dilation can trigger reflex tachycardia. Long-acting formulations provide smoother control."], [
        [["Amlodipine", "Long-acting nifedipine", "Felodipine"], "Hypertension and selected chronic or vasospastic angina.", "Ankle oedema, flushing, headache, palpitations and gingival overgrowth.", "Choose the correct formulation. Avoid short-acting nifedipine for rapid, unmonitored BP reduction."],
        [["Nicardipine", "Clevidipine"], "Titrated IV arterial BP control in selected monitored emergencies.", "Hypotension, reflex tachycardia and headache.", "Continuous BP monitoring. Clevidipine has lipid-emulsion-specific restrictions."],
        ["Nimodipine", "Enteral treatment after aneurysmal subarachnoid haemorrhage to improve neurological outcome.", "Hypotension and interacting-drug effects.", "Use by the prescribed enteral route. IV administration of enteral nimodipine can be fatal."],
      ]),
      ...drugProfile("Phenylalkylamine", ["Verapamil strongly slows AV nodal conduction and suppresses calcium-dependent re-entry.", "It also decreases myocardial contractility and relaxes arteries."], [
        ["Verapamil", "Selected supraventricular tachycardias, ventricular rate control and angina with suitable cardiac function.", "Constipation, hypotension, bradycardia, AV block and worsening systolic heart failure.", "Avoid in HFrEF, relevant AV block and pre-excited atrial fibrillation. Review beta blockers and digoxin interactions."],
      ]),
      ...drugProfile("Benzothiazepine", ["Diltiazem combines arterial dilation with AV nodal slowing.", "Its effect profile lies between predominantly vascular dihydropyridines and predominantly cardiac verapamil."], [
        ["Diltiazem", "Angina and selected ventricular rate control with preserved systolic function.", "Bradycardia, AV block, oedema and hypotension.", "Avoid in important systolic dysfunction, relevant conduction block and pre-excited AF. Review interacting nodal blockers."],
      ]),
    ] },
    { id: "management", title: "Clinical selection and toxicity", blocks: [
      points("Match the drug to the need", "Use a long-acting dihydropyridine for BP lowering when additional nodal slowing is unwanted.", "For selected patients who need rate control, check ventricular function and conduction before choosing diltiazem or verapamil.", "Severe overdose can cause hypotension, shock, bradycardia and hyperglycaemia. Seek emergency toxicology support. Treatment can involve IV calcium, high-dose insulin with glucose and electrolyte monitoring, and vasopressors."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Subclass distinction","Dihydropyridines chiefly dilate arteries. Verapamil and diltiazem slow the AV node."],
      ["Key adverse effects","Ankle oedema with vascular agents. Constipation with verapamil. Bradycardia or block with nodal agents."],
      ["Selection and treatment","Match BP or rate-control goal to subclass. Review HFrEF, AV block, interactions and BP."],
    ])] },
  ],
  sources: [tripathi, charts, ["AHA resuscitation guidance for calcium-channel blocker poisoning", "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of%20resuscitation"], ["DailyMed, nimodipine", "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=nimodipine"]],
};

export const antihypertensive = {
  title: "Antihypertensive drugs",
  definition: ["Antihypertensive drugs lower arterial pressure by reducing vascular resistance, cardiac output or sodium and water retention. Drug choice depends on cardiovascular risk, comorbidities, tolerability and treatment setting."],
  highlightTerms: ["ACE", "bradykinin", "AT₁", "hyperkalaemia", "orthostasis", "resistant hypertension"],
  sections: [
    { id: "raas", title: "Renin–angiotensin system inhibitors", blocks: [
      ...drugProfile("ACE inhibitors", ["ACE normally generates angiotensin II and breaks down bradykinin.", "Blocking ACE reduces vasoconstriction and aldosterone. Bradykinin accumulation contributes to vasodilation, cough and angioedema.", "Efferent arteriolar dilation lowers intraglomerular pressure. It can protect the albuminuric kidney over time but may acutely reduce filtration in susceptible patients."], [
        [["Enalapril", "Lisinopril", "Ramipril", "Captopril"], ["Hypertension, especially with albuminuric CKD when indicated.", "Selected HFrEF and post-MI indications."], ["Dry cough, hyperkalaemia, hypotension, creatinine rise and uncommon angioedema."], ["Avoid in pregnancy, prior ACE inhibitor angioedema and significant bilateral renal artery stenosis.", "Check creatinine and potassium at baseline and after starting or increasing."]],
      ]),
      ...drugProfile("Angiotensin receptor blockers", ["ARBs block AT₁ receptors and reduce the vascular and adrenal effects of angiotensin II.", "They do not block bradykinin breakdown, so cough is less common."], [
        [["Losartan", "Valsartan", "Candesartan", "Telmisartan"], "Hypertension and selected albuminuric CKD or heart-failure indications. Consider when ACE inhibitor cough limits treatment.", "Hyperkalaemia, hypotension and creatinine rise. Angioedema is uncommon.", "Avoid in pregnancy and significant bilateral renal artery stenosis. Monitor potassium and kidney function. Avoid routine combination with ACE inhibitors."],
      ]),
      ...drugProfile("Direct renin inhibition", ["Aliskiren inhibits renin-mediated formation of angiotensin I, reducing downstream angiotensin signalling."], [
        ["Aliskiren", "Selected hypertension when appropriate alternatives are unsuitable.", "Diarrhoea, hypotension, hyperkalaemia and renal impairment.", "Avoid in pregnancy. Do not combine with ACE inhibitors or ARBs in diabetes."],
      ]),
    ] },
    { id: "sympathetic", title: "Drugs that reduce sympathetic effects", blocks: [
      ...drugProfile("Alpha₁ blockers", ["Alpha₁ blockade prevents noradrenaline-mediated vasoconstriction in veins and arterioles.", "Prostatic and bladder neck smooth muscle also relaxes."], [
        [["Prazosin", "Doxazosin", "Terazosin"], "Selected add-on BP treatment, particularly when lower urinary tract symptoms coexist.", "First-dose syncope, postural dizziness, headache and oedema.", "Start cautiously and check standing BP. They are not routine first-line monotherapy."],
      ]),
      ...drugProfile("Beta blockers and combined alpha/beta blockers", ["β₁ blockade reduces heart rate, contractility and renal renin release.", "Labetalol and carvedilol add α₁ blockade and lower peripheral resistance."], [
        [["Metoprolol", "Bisoprolol"], "Selected hypertension with angina, arrhythmia or another indication.", "Bradycardia, fatigue and conduction block.", "Review asthma, conduction disease and acute decompensated HF. Avoid abrupt withdrawal."],
        [["Labetalol", "Carvedilol"], "Labetalol has selected pregnancy and monitored acute BP roles. Carvedilol has an HFrEF role.", "Postural hypotension, bradycardia and bronchospasm.", "Match the agent to the indication and monitor pulse and perfusion."],
      ]),
      ...drugProfile("Central sympatholytics", ["Central α₂ signalling reduces sympathetic outflow.", "Methyldopa forms a false transmitter with central α₂ activity. Clonidine suppresses sympathetic activity directly."], [
        ["Clonidine", "Selected add-on therapy.", "Sedation, dry mouth, constipation and rebound hypertension with sudden withdrawal.", "Plan taper and review bradycardia or sedative combinations."],
        ["Methyldopa", "Selected treatment of hypertension in pregnancy.", "Sedation, hepatitis and rare Coombs-positive haemolysis.", "Review liver history and relevant blood or liver monitoring."],
      ]),
    ] },
    { id: "vascular", title: "Vascular and renal drug classes", blocks: [
      ...drugProfile("Calcium-channel blockers", ["Long-acting dihydropyridines relax resistance arterioles by blocking L-type calcium entry."], [
        [["Amlodipine", "Long-acting nifedipine"], "Core long-term BP options, with formulation-specific pregnancy indications.", "Ankle oedema, headache, flushing and dizziness.", "Monitor BP and oedema. Avoid immediate-release nifedipine for routine urgent BP lowering."],
      ]),
      ...drugProfile("Thiazide and thiazide-like diuretics", ["Distal NaCl reabsorption falls initially, lowering volume. Reduced peripheral resistance helps sustain long-term BP lowering."], [
        [["Chlorthalidone", "Indapamide", "Hydrochlorothiazide"], "Common initial or combination BP therapy.", "Hyponatraemia, hypokalaemia, hyperuricaemia and glucose effects.", "Check electrolytes, kidney function and gout history."],
      ]),
      ...drugProfile("Mineralocorticoid receptor antagonists", ["Blocking aldosterone reduces collecting-duct sodium retention. Potassium secretion also falls."], [
        [["Spironolactone", "Eplerenone"], "Selected resistant hypertension or aldosterone excess.", "Hyperkalaemia and renal changes. Spironolactone can cause gynaecomastia.", "Check kidney function and potassium before and after use."],
      ]),
      ...drugProfile("Direct arteriolar vasodilators", ["Hydralazine lowers arteriolar tone. Minoxidil opens ATP-sensitive potassium channels in arterial smooth muscle.", "Arteriolar dilation can trigger reflex tachycardia and fluid retention."], [
        ["Hydralazine", "Selected resistant hypertension and monitored acute severe hypertension in pregnancy.", "Headache, tachycardia, fluid retention and drug-induced lupus.", "Monitor BP and pulse. Review coronary disease and connective-tissue symptoms."],
        ["Minoxidil", "Severe resistant hypertension under specialist supervision.", "Hypertrichosis, marked fluid retention and possible pericardial effusion.", "Usually used with appropriate diuretic and rate control."],
      ]),
      ...drugProfile("Direct arteriolar and venous vasodilators", ["Sodium nitroprusside releases nitric oxide, rapidly reducing preload and afterload."], [
        ["Sodium nitroprusside", "Selected emergencies requiring titratable IV BP control.", "Abrupt hypotension and cyanide or thiocyanate accumulation.", "Use continuous monitoring and protocol limits. Accumulation risk rises with prolonged use or organ dysfunction."],
      ]),
    ] },
    { id: "management", title: "Starting treatment and assessing poor control", blocks: [
      points("Chronic hypertension", "Confirm sustained elevation with validated measurements. Discuss lifestyle measures and assess overall cardiovascular risk.", "Common first-line classes are an ACE inhibitor or ARB, a long-acting dihydropyridine, and a thiazide or thiazide-like diuretic. Use combinations and targets appropriate to the patient and applicable guidance.", "Before calling hypertension resistant, review measurements, adherence, interfering medicines and secondary causes. Consider spironolactone when appropriate.", "Acute target-organ injury defines a hypertensive emergency. Use monitored, condition-specific IV management. Severe BP elevation without such injury generally calls for reassessment and oral treatment adjustment."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["ACE inhibitor vs ARB","Both reduce AT₁ signalling. ACE inhibition also raises bradykinin and can cause cough."],
      ["Alpha blockers","Relax resistance vessels and prostate/bladder neck. Watch first-dose orthostasis."],
      ["Vasodilators","Hydralazine and minoxidil mainly dilate arterioles. Nitroprusside dilates arteries and veins."],
      ["Treatment","Select initial drugs by risks and comorbidities. Monitor BP, renal function and electrolytes according to class."],
    ])] },
  ],
  sources: [tripathi, charts, ["AHA/ACC 2025 high blood pressure guideline", "https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline"]],
};
