import { points, flow, table, drugClass } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed.", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

const uterotonics = {
  title: "Uterine stimulants and tocolytics",
  definition: ["Uterotonics stimulate uterine contraction or facilitate cervical ripening. Choice depends on whether the aim is labour induction, prevention or treatment of postpartum haemorrhage (PPH), or another obstetric indication.", "Tocolytics reduce myometrial contractions for a short period in selected preterm labour to permit antenatal corticosteroids or maternal transfer."],
  highlightTerms: ["oxytocin","Gq","calmodulin","MLCK","carbetocin","ergometrine","carboprost","misoprostol","nifedipine","atosiban","tachysystole","atony"],
  sections: [
    {id:"oxytocin", title:"Oxytocin and carbetocin", blocks:[
      flow("Calcium-dependent uterine contraction", ["Oxytocin binds myometrial OTR","Near term, receptor expression and gap junction coupling increase under hormonal influences."],["Gq activates phospholipase C","PIP₂ is split into IP₃ and DAG. IP₃ releases calcium from intracellular stores, and membrane calcium entry helps sustain contraction."],["Calcium binds calmodulin","Myosin light-chain kinase (MLCK) activates actin–myosin interaction. Coordinate contractions and calcium responses depend on dose and timing."],["Clinical result","During labour, contractions advance cervical dilatation. After delivery, sustained uterine tone compresses placental bed vessels."]),
      {image:"/theory-notes/pharmacology/oxytocin-contraction.webp",width:1672,height:941,alt:"Labelled oxytocin Gq, PLC, IP3, calcium and myometrial contraction pathway.",labels:["OTR activates Gq and PLC.","Intracellular calcium activates calmodulin and MLCK."],caption:"Oxytocin receptor signalling links rising intracellular calcium to myometrial contraction."},
      points("Induction and augmentation", "Oxytocin has a short plasma half-life. Use a controlled IV infusion titrated against contractions and fetal heart rate. A US Pitocin label example starts at 0.5–1 milliunit/minute, increasing by 1–2 milliunits/minute every 30–60 minutes as needed. The local protocol determines dose limits.", "It acts most predictably after cervical assessment and when vaginal delivery is appropriate. Stop or reduce infusion for tachysystole or concerning fetal heart-rate changes.", "Rapid IV bolus can cause hypotension. High-dose or prolonged administration with excess hypotonic fluid can cause water intoxication and hyponatraemia."),
      points("Third stage and atony", "Oxytocin is a preferred preventive uterotonic. WHO endorses 10 IU IM or IV for prevention, with route and IV administration rate guided by clinical setting and protocol.", "For established PPH, IV oxytocin is the recommended first-line uterotonic under monitored care. Prevention and treatment protocols differ.", "Carbetocin is a longer-acting OTR agonist used as a single dose for prophylaxis where appropriate. Its prolonged action is unsuitable for titrating contractions during labour."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Oxytocin", ["Induction or augmentation of labour by titrated IV infusion.", "Prevention or treatment of postpartum haemorrhage under the appropriate protocol."],
          ["Tachysystole and fetal heart-rate changes during labour.", "Hypotension with rapid IV administration. Hyponatraemia with prolonged exposure and excess hypotonic fluid."],
          ["Confirm suitability for vaginal delivery before induction. Monitor contractions and fetal heart rate."]],
        ["Carbetocin", ["Single-dose postpartum haemorrhage prevention where appropriate."],
          ["Nausea, headache, flushing or hypotension."],
          ["Use for prophylaxis according to the obstetric protocol. Its prolonged action prevents titration during labour."]],
      ]),
    ]},
    {id:"other-stimulants",title:"Ergot alkaloids, prostaglandins and other drugs",blocks:[
      drugClass("Ergot alkaloids",
        "Ergometrine acts on serotonergic and adrenergic receptors in smooth muscle.",
        "The uterus contracts strongly and stays contracted. Blood vessels also constrict, which explains the risk in hypertension."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Ergometrine","Methylergometrine"],
          ["Selected postpartum uterine atony after delivery."],
          ["Hypertension, headache, nausea and vomiting.","Coronary or peripheral vasospasm can be severe."],
          ["Avoid in hypertension, pre-eclampsia and significant vascular disease.","Avoid for induction of labour because sustained contraction can compromise fetal perfusion."]],
      ]),

      drugClass("PGE₂ for cervical ripening",
        "Dinoprostone remodels cervical connective tissue, making the cervix softer and easier to dilate.",
        "It can also stimulate uterine contractions."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Dinoprostone (PGE₂)",
          ["Cervical ripening before selected inductions."],
          ["Tachysystole, fetal heart-rate changes and GI effects."],
          ["Follow formulation-specific restrictions in scarred uterus or when vaginal delivery is contraindicated.","A removable insert can be withdrawn for excessive stimulation."]],
      ]),

      drugClass("PGE₁ analogues",
        "The active metabolite of misoprostol stimulates prostaglandin receptors in the cervix and uterus.",
        "The cervix ripens and uterine contractions increase."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Misoprostol (PGE₁ analogue)",
          ["Protocol-based cervical ripening, pregnancy evacuation or postpartum haemorrhage."],
          ["Fever, shivering, diarrhoea, tachysystole and rare uterine rupture."],
          ["Different indications require different doses and routes. Avoid term cervical ripening in patients with prior caesarean or major uterine surgery where contraindicated."]],
      ]),

      drugClass("PGF₂α analogues",
        "Carboprost activates FP receptors and raises calcium in uterine smooth muscle.",
        "The uterus contracts and compresses the vessels at the placental bed."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Carboprost (PGF₂α analogue)",
          ["Selected refractory uterine atony after initial treatment."],
          ["Diarrhoea, vomiting, fever, bronchospasm and pulmonary effects."],
          ["Avoid in asthma when alternatives exist. Review cardiac, pulmonary, renal and hepatic disease."]],
      ]),

      drugClass("Progesterone receptor antagonists",
        "Mifepristone blocks progesterone receptors.",
        "The cervix softens and the uterus becomes more responsive to prostaglandins."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Mifepristone",
          ["Used with a prostaglandin in indication-specific pregnancy management."],
          ["Bleeding, cramping and GI symptoms with combined regimens."],
          ["Check indication, ectopic pregnancy risk, adrenal insufficiency and prolonged systemic steroid use before treatment."]],
      ]),
    ]},
    {id:"pph",title:"Treatment of postpartum haemorrhage",blocks:[
      flow("Recognize and treat immediately",["Activate the haemorrhage team","Measure loss, check vital signs, establish IV access and resuscitate with appropriate fluids and blood products."],["Treat atony and look for other causes","Massage uterus, give oxytocin, and assess tone, trauma, tissue and thrombin (coagulopathy). TXA is an early adjunct."],["Escalate if bleeding persists","Choose additional uterotonics by contraindications. Treat trauma or retained tissue directly. Consider tamponade and urgent procedural or surgical control."]),
      points("Tranexamic acid and procedural endpoint", "WHO treatment regimen: TXA 1 g IV over 10 minutes within 3 hours of birth. Repeat 1 g if bleeding continues after 30 minutes or restarts within 24 hours, unless contraindicated.", "In refractory atony, a balloon can compress the bleeding uterine surface after appropriate assessment and with immediate access to further intervention.", "For uncontrolled uterine bleeding, surgery may include compression sutures or hysterectomy. A uterine compression suture apposes the anterior and posterior uterine walls to stop bleeding while protecting adjacent bladder and avoiding unnecessary tissue injury. Confirm haemostasis and monitor for recurrent bleeding or infection. If bleeding continues or rupture/accreta warrants it, proceed to definitive surgery under specialist care."),
    ]},
    {id:"tocolytics",title:"Tocolytics: mechanisms, limits and safety",blocks:[
      drugClass("Calcium-channel blockers",
        "Nifedipine blocks L-type calcium channels.",
        "Less calcium enters uterine smooth muscle, so contractions weaken."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Nifedipine",
          ["Short-term tocolysis for eligible patients. NICE offers it at 26+0 to 33+6 weeks with intact membranes.","Earlier use is considered in selected patients."],
          ["Headache, flushing, dizziness and hypotension."],
          ["Use caution in low BP and cardiac disease. Monitor maternal BP and heart rate."]],
      ]),

      drugClass("Oxytocin receptor antagonists",
        "Atosiban blocks the oxytocin receptor.",
        "IP₃ signalling and the calcium rise that drives contractions both decrease."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Atosiban",
          ["Alternative where available if nifedipine is unsuitable."],
          ["Nausea, headache and injection reactions. Rare pulmonary oedema especially with multiple agents."],
          ["Avoid where delivery is indicated. Use product-specific gestational limits."]],
      ]),

      drugClass("Prostaglandin synthesis inhibitors",
        "Indomethacin inhibits COX.",
        "Lower prostaglandin production reduces uterine stimulation."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Indomethacin",
          ["Short course in selected early-gestation cases."],
          ["Maternal GI or renal effects. Fetal ductal constriction and oligohydramnios."],
          ["Restrict gestational age and duration. Consider fetal fluid/ductal monitoring when indicated."]],
      ]),

      drugClass("β₂ agonists",
        "β₂ receptor activation raises cAMP in uterine smooth muscle.",
        "The muscle relaxes. Systemic receptor stimulation also explains the maternal cardiac and metabolic effects."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Terbutaline","Ritodrine (older example)"],
          ["Limited short-term specialist use. NICE advises against routine use for tocolysis."],
          ["Tachycardia, tremor, hyperglycaemia, hypokalaemia, arrhythmia and pulmonary oedema."],
          ["Avoid prolonged treatment and use caution with cardiac disease."]],
      ]),

      drugClass("Magnesium sulfate",
        "Magnesium reduces neuronal excitability.",
        "In preterm labour its main role is fetal neuroprotection at eligible gestations."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Magnesium sulfate",
          ["Fetal neuroprotection and treatment or prevention of eclamptic seizures as indicated."],
          ["Flushing, weakness and loss of reflexes. Severe toxicity causes respiratory depression."],
          ["Monitor reflexes, respirations and renal function. Adjust for impaired clearance."]],
      ]),
      points("Who should not receive tocolysis", "Avoid delaying delivery with suspected chorioamnionitis, significant abruption or bleeding, severe maternal disease requiring delivery, or nonreassuring fetal status.", "The objective is usually a short delay for corticosteroids or transfer. Progesterone has selected preventive indications and does not abort established labour."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Mechanism","Oxytocin → Gq → IP₃ → Ca²⁺–calmodulin → MLCK → contraction."],
      ["PPH treatment","Resuscitate and identify cause. Give oxytocin and early TXA when indicated, then escalate for persistent bleeding."],
      ["Contraindications","Avoid ergometrine in hypertension and carboprost in asthma when alternatives exist."],
      ["Preterm labour management","Select short-course tocolysis only when delay is safe. Nifedipine is commonly first line. Arrange steroids or transfer as indicated."],
    ])]},
  ],
  sources:[textbook, charts, ["DailyMed, Pitocin prescribing information","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d4b2c25-2e5d-49b5-93bc-2ae8a20916d1"], ["WHO consolidated PPH guidelines", "https://www.ncbi.nlm.nih.gov/sites/books/NBK619236/"], ["WHO, early tranexamic acid in PPH","https://www.ncbi.nlm.nih.gov/sites/books/NBK619233/table/ch3.tab31/"], ["NICE NG25, Preterm labour and birth","https://www.nice.org.uk/guidance/ng25/chapter/recommendations"]],
};

const sedatives = {
  title:"Sedatives and hypnotics",
  definition:["Sedatives reduce alertness or anxiety. Hypnotics help initiate or maintain sleep. Some agents produce a continuum from sedation to anaesthesia and respiratory depression as exposure increases."],
  highlightTerms:["GABA-A","benzodiazepines","barbiturates","flumazenil","frequency","duration","dependence","withdrawal","orexin","redistribution"],
  sections:[
    {id:"benzodiazepines",title:"Benzodiazepines",blocks:[
      flow("Positive allosteric modulation of GABA-A",["Benzodiazepine binds the α–γ interface","It binds a separate site from GABA on sensitive GABA-A receptors."],["Endogenous GABA acts more effectively","Classically, the frequency of chloride-channel opening increases in the presence of GABA."],["Neuronal excitability falls","In mature CNS networks, increased chloride conductance produces inhibition. Sedation, anxiolysis, anticonvulsant action, amnesia and muscle relaxation follow."]),
      {image:"/theory-notes/pharmacology/gabaa-sedative-comparison.webp",width:1536,height:1024,alt:"Benzodiazepines increase GABA-A channel opening frequency, while barbiturates prolong opening duration.",labels:["Left: benzodiazepines increase the frequency of GABA-mediated chloride channel opening.","Right: barbiturates prolong GABA-mediated opening. At high concentrations some can directly gate the channel."],caption:"Classic pharmacology comparison of two forms of GABA-A positive allosteric modulation."},
      table(["Drug group","Disposition and representative uses","Adverse effects","Contraindications or cautions"],[
        [["Midazolam","Triazolam"],["Rapid onset and short single-dose effect. Midazolam: monitored procedural sedation or seizure rescue. Triazolam: selected short-term sleep-onset insomnia."],["Amnesia, respiratory depression, paradoxical agitation and next-day effects."],["CYP3A interactions can prolong sedation. Procedural use needs airway monitoring."]],
        [["Lorazepam","Oxazepam","Temazepam"],["Mainly glucuronidation and no clinically important active oxidative metabolites.","Lorazepam for seizures or short-term anxiety. Oxazepam in selected withdrawal. Temazepam for selected insomnia."],["Drowsiness, ataxia, dependence and falls."],["Often preferred over long-acting oxidative agents in hepatic impairment, but still require caution and lower exposure in frail patients."]],
        [["Diazepam","Chlordiazepoxide"],["Long effects partly due to active metabolites. Useful in selected alcohol withdrawal and seizures.","Diazepam’s rapid brain entry and redistribution can end early CNS action before plasma clearance."],["Accumulation, daytime sedation and falls. Abrupt withdrawal can cause seizures."],["Avoid or reduce use with significant hepatic impairment or frailty. Avoid alcohol and review opioid co-use."]],
      ]),
      points("Dependence and withdrawal","Tolerance to sedative effects can develop. Dependence may occur with regular use even at therapeutic doses.","Abrupt withdrawal can cause rebound insomnia, anxiety, tremor, delirium and seizures. Use an individualized taper after sustained exposure.","Avoid or use only under appropriate supervision in severe respiratory insufficiency, untreated sleep apnoea or myasthenia gravis. Risk increases with opioids, alcohol and other CNS depressants."),
    ]},
    {id:"barbiturates",title:"Barbiturates",blocks:[
      flow("Why overdose is more dangerous",["Drug acts at a distinct GABA-A allosteric site","At therapeutic concentrations, it prolongs GABA-mediated channel opening."],["High concentrations depress CNS more broadly","Some directly gate GABA-A channels and inhibit excitatory neurotransmission."],["No reliable ceiling protects ventilation","Dose escalation can progress to coma, respiratory failure, hypotension and loss of protective reflexes."]),
      table(["Drug","Use and kinetics","Adverse effects","Contraindications and precautions"],[
        ["Phenobarbital",["Long-acting anticonvulsant. Used in selected seizure settings.","Induces hepatic enzymes and therefore interacts with contraceptives and other medicines."],["Sedation, ataxia, cognitive slowing, respiratory depression and dependence."],["Avoid in acute porphyria. Monitor respiratory and haemodynamic status with IV use."]],
        ["Pentobarbital",["Selected refractory status epilepticus in ICU. Shorter than phenobarbital after some doses."],["Profound respiratory and cardiovascular suppression and ileus with prolonged infusion."],["Requires airway control, continuous EEG and ICU support."]],
        [["Thiopental","Methohexital"],["Very rapid induction. Short initial effect comes largely from redistribution. Methohexital is used in some electroconvulsive therapy protocols."],["Apnoea, hypotension and tissue injury with extravasation of alkaline solutions."],["Avoid in acute porphyria and use under anaesthesia monitoring."]],
      ]),
    ]},
    {id:"alternatives",title:"Nonbenzodiazepine hypnotics and treatment choice",blocks:[
      drugClass("Z-drugs",
        "Z-drugs enhance GABA-A signalling through the benzodiazepine site.",
        "Preferential effects at receptors containing the α1 subunit help explain their hypnotic action."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Zaleplon",
          ["Sleep-onset insomnia."],
          ["Amnesia, falls, residual impairment and complex sleep behaviours."],
          ["Do not use following a prior complex sleep behaviour with these drugs. Do not combine with alcohol or duplicate sedatives."]],
        ["Zolpidem",
          ["Sleep onset or maintenance, depending on formulation."],
          ["Amnesia, falls, residual impairment and complex sleep behaviours."],
          ["Do not use following a prior complex sleep behaviour with these drugs. Do not combine with alcohol or duplicate sedatives."]],
        [["Zopiclone","Eszopiclone"],
          ["Selected insomnia, including sleep maintenance depending on formulation."],
          ["Amnesia, falls, residual impairment and complex sleep behaviours."],
          ["Do not use following a prior complex sleep behaviour with these drugs. Do not combine with alcohol or duplicate sedatives."]],
      ]),

      drugClass("Melatonin receptor agonists",
        "MT1 and MT2 receptor signalling helps regulate sleep onset and the timing of the sleep–wake cycle."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Melatonin","Ramelteon"],
          ["Selected sleep-onset or circadian disorders."],
          ["Dizziness, somnolence or headache."],
          ["Check formulation and interactions. Ramelteon should not be combined with fluvoxamine."]],
      ]),

      drugClass("Orexin receptor antagonists",
        "Orexin normally helps the brain stay awake.",
        "Blocking its receptors reduces wake-promoting signalling and helps maintain sleep."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Suvorexant","Lemborexant","Daridorexant"],
          ["Selected sleep-onset or sleep-maintenance insomnia."],
          ["Next-day somnolence, abnormal dreams, sleep paralysis and occasional complex behaviour."],
          ["Avoid in narcolepsy. Review CYP3A interactions and sedative co-use."]],
      ]),

      drugClass("Histamine H1 blockade",
        "Central H1 signalling contributes to alertness.",
        "Blocking it promotes sedation."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Low-dose doxepin","Sedating H1 antihistamines"],
          ["Low-dose doxepin can help sleep maintenance. Older antihistamines have limited roles."],
          ["Sedation. Antimuscarinic burden is greater with older H1 drugs and higher TCA doses."],
          ["Review fall risk, glaucoma and urinary retention. Older antihistamines are unsuitable as routine chronic hypnotics."]],
      ]),
      points("Insomnia management","Assess insomnia type and causes such as sleep apnoea, substance use, depression or pain. Cognitive behavioural therapy for insomnia is first-line for chronic insomnia.","If medication is appropriate, match duration to symptoms, review next-day alertness and set a planned review. Avoid escalating doses without reassessing the cause."),
    ]},
    {id:"toxicity",title:"Sedative overdose and flumazenil",blocks:[
      table(["Setting","Typical findings","Treatment and limitations"],[
        ["Isolated benzodiazepine overdose","Somnolence, dysarthria and ataxia. Severe respiratory suppression is more likely with co-ingestion.",["Support airway and ventilation. Assess glucose, ECG and co-ingestants.","Flumazenil may be used in selected iatrogenic or known isolated exposures under expert guidance."]],
        ["Barbiturate overdose","Coma, hypothermia, respiratory failure and hypotension.",["Airway, ventilation and circulatory support. Toxicology can advise on enhanced elimination in severe phenobarbital poisoning.","There is no direct antagonist."]],
        ["Flumazenil safety","Competitive antagonist at benzodiazepine binding site. Shorter effect than many agonists.",["Avoid routine use in undifferentiated overdose, benzodiazepine dependence, seizure risk or proconvulsant co-ingestion such as TCAs.","Monitor for seizures and resedation."]],
      ]),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["GABA-A action","Benzodiazepines increase opening frequency. Barbiturates prolong duration and can directly gate at high concentrations."],
      ["Kinetics","LOT drugs undergo glucuronidation. Rapid redistribution explains thiopental’s brief induction effect."],
      ["Insomnia treatment","Assess causes, prioritize CBT-I for chronic insomnia, then individualize short-term drug treatment if indicated."],
      ["Poisoning management","Support ventilation first. Flumazenil is reserved for suitable cases after seizure-risk screening."],
    ])]},
  ],
  sources:[textbook, charts, ["AASM pharmacologic treatment of chronic insomnia","https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/"], ["FDA boxed warning, complex sleep behaviours","https://www.fda.gov/drugs/drug-safety-and-availability/fda-adds-boxed-warning-risk-serious-injuries-caused-sleepwalking-certain-prescription-insomnia"], ["DailyMed, flumazenil prescribing information","https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=flumazenil"]],
};

export { uterotonics, sedatives };
