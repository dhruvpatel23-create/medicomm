import { points, flow, table, drugClass } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 30–31", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];
const epilepsyGuideline = ["NICE NG217, Treating epileptic seizures","https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults"];

const antiepileptics = {
  title:"Antiepileptic drugs",
  definition:["Antiseizure medicines decrease seizure occurrence or propagation by altering excitatory and inhibitory signalling. Choice depends on seizure type, epilepsy syndrome, adverse effects and patient circumstances."],
  highlightTerms:["sodium channels","phenytoin","ethosuximide","SV2A","valproate","lamotrigine","HLA-B*15:02","Michaelis–Menten","fosphenytoin","teratogenicity"],
  sections:[
    {id:"targets",title:"Main mechanisms and how they suppress seizures",blocks:[
      flow("Use-dependent sodium-channel inhibition",["High-frequency neuronal firing increases channel inactivation","Phenytoin, carbamazepine and lamotrigine preferentially stabilize inactivated channel states."],["Recovery of channel availability slows","Repetitive pathological action potentials are suppressed more than isolated normal firing."],["Seizure propagation decreases","Choose by syndrome. Some narrow-spectrum sodium blockers can worsen absence or myoclonic seizures."]),
      table(["Target","Drug classes and mechanism","Clinical distinction"],[
        ["Slow Na⁺ channel inactivation","Lacosamide enhances slow inactivation of sodium channels.","Focal seizures. PR prolongation differs from the usual cautions of many other sodium blockers."],
        ["Thalamic T-type Ca²⁺ channels","Ethosuximide suppresses low-threshold currents in thalamic circuits and reduces oscillations underlying typical absence seizures.","Useful for absence-only epilepsy. It does not cover generalized tonic-clonic seizures."],
        ["GABA-mediated inhibition","Benzodiazepines and phenobarbital potentiate GABA-A. Vigabatrin inhibits GABA transaminase. Tiagabine blocks GABA reuptake.","Benzodiazepines act quickly in emergencies. Vigabatrin has selected roles including infantile spasms due to tuberous sclerosis."],
        ["Synaptic vesicle protein SV2A","Levetiracetam and brivaracetam bind SV2A and modify vesicle release during abnormal firing.","Broad usefulness and few enzyme interactions with levetiracetam. Review mood and behavioural effects."],
        ["α₂δ subunit of Ca²⁺ channels","Gabapentin/pregabalin reduce excitatory release. Despite the names, they do not directly stimulate GABA receptors.","Selected focal adjunct treatment and neuropathic pain. Renal elimination determines dosing."],
        ["Glutamate and multiple mechanisms","Perampanel antagonizes AMPA receptors. Topiramate affects Na⁺ channels, GABA-A, AMPA/kainate and carbonic anhydrase. Valproate alters Na⁺ currents and enhances GABA signalling.","Broad-spectrum drugs can cover several seizure types, but different organ and pregnancy risks determine selection."],
      ]),
    ]},
    {id:"phenytoin",title:"Phenytoin and fosphenytoin in detail",blocks:[
      points("Actions and uses","Stabilizes inactivated voltage-gated sodium channels and suppresses repetitive discharge. Used for focal and tonic-clonic seizures in selected patients and can serve as second-line IV treatment in convulsive status.","Fosphenytoin is a water-soluble prodrug. Dose in mg phenytoin equivalents (mg PE), not in mass of fosphenytoin salt."),
      flow("Saturable metabolism and dose adjustment",["Hepatic CYP metabolism approaches capacity","CYP2C9 and CYP2C19 pathways can saturate within clinically relevant concentrations."],["A small dose increase can cause a disproportionate rise","Do not assume constant half-life or linear exposure across the range."],["Interpret the level with symptoms and albumin","Typical total concentration is 10–20 µg/mL and free concentration 1–2 µg/mL. Measure free drug when protein binding is significantly altered, as with hypoalbuminaemia or uraemia."]),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Phenytoin", ["Selected focal and tonic-clonic seizures.", "IV option for convulsive status in selected protocols."],
          ["Ataxia and nystagmus at higher concentrations.", "Gingival overgrowth with chronic use. IV use can cause hypotension and arrhythmia."],
          ["Check interactions and appropriate drug levels. Monitor ECG and BP for IV treatment."]],
        ["Fosphenytoin", ["Water-soluble phenytoin prodrug for IV loading in selected convulsive status."],
          ["Paraesthesias, hypotension and arrhythmia during loading. Shares phenytoin's adverse effects after conversion."],
          ["Prescribe in mg phenytoin equivalents. Follow the infusion rate limit and monitor ECG and BP."]],
      ]),
      table(["Adverse effect pattern","Findings","Clinical action"],[
        ["Concentration-dependent","Nystagmus, ataxia, slurred speech, diplopia, confusion or coma.","Review drug level, timing, renal function and interactions. Use small dose adjustments when indicated."],
        ["Long-term","Gingival overgrowth, hirsutism, coarse facies, neuropathy, reduced bone density and folate-related anaemia.","Dental care and patient-specific bone/haematologic assessment."],
        ["Severe reactions","SJS/TEN, DRESS, blood dyscrasia and liver injury.","New rash or systemic hypersensitivity warrants urgent review. Use ancestry/genotype guidance where indicated."],
        ["Rapid IV load","Hypotension, bradyarrhythmia and tissue injury, including purple glove syndrome with phenytoin.","Monitor ECG and BP. Follow protocol infusion-rate limits and avoid in relevant conduction block."],
        ["Reproductive and interaction risks","Teratogenicity and enzyme induction, which can reduce hormonal contraceptive exposure.","Counsel before conception. Never abruptly stop antiseizure medicine in pregnancy without specialist guidance."],
      ]),
    ]},
    {id:"safety",title:"Choosing a class and checking adverse effects",blocks:[
      drugClass("Barbiturates and benzodiazepines",
        "Phenobarbital prolongs GABA-A chloride-channel opening. This strengthens inhibition and makes repetitive firing less likely.",
        "Benzodiazepines enhance the effect of GABA at a different binding site. Rapid action makes several of them useful for stopping a prolonged seizure."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Phenobarbital", ["Selected focal and tonic-clonic seizures. Alternative loading drug in some acute protocols."],
          ["Drowsiness, cognitive slowing, ataxia and respiratory depression."],
          ["Review enzyme-inducing interactions. Monitor breathing during IV use."]],
        [["Lorazepam","Midazolam"], ["Rapid rescue for prolonged seizures using the appropriate emergency route."],
          ["Sedation, respiratory depression and hypotension."],
          ["Support ventilation and account for doses already given."]],
      ]),
      drugClass("Carbamazepine and oxcarbazepine",
        "They stabilize inactivated voltage-gated sodium channels.",
        "This limits rapid repetitive firing and seizure spread."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Carbamazepine","Oxcarbazepine"],
          ["Focal epilepsy. Carbamazepine also treats trigeminal neuralgia."],
          ["Diplopia, ataxia, hyponatraemia, rash. Rare marrow toxicity or liver injury with carbamazepine."],
          ["CBC, sodium and liver assessment as appropriate. Review enzyme induction and HLA-associated rash risk. Can aggravate absence/myoclonus."]],
      ]),

      drugClass("Valproate",
        "Valproate suppresses repetitive firing through sodium-channel effects.",
        "It also increases GABA-mediated inhibition, contributing to broad-spectrum action."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Valproate",
          ["Broad-spectrum option including generalized tonic-clonic and myoclonic seizures in appropriately selected patients."],
          ["Weight gain, tremor, thrombocytopenia, hyperammonaemia, hepatotoxicity and pancreatitis. Important fetal malformation and developmental risks."],
          ["Avoid in significant hepatic disease, known POLG-related disorders and other labelled contraindications. Follow strict local reproductive restrictions."]],
      ]),

      drugClass("Lamotrigine",
        "Lamotrigine stabilizes inactivated sodium channels.",
        "Less repetitive firing and excitatory transmitter release reduce seizure propagation."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Lamotrigine",
          ["Focal and selected generalized epilepsies. Generally less sedating."],
          ["Dizziness, diplopia and rash, including SJS/TEN."],
          ["Start low and titrate slowly, especially with valproate which slows clearance. Estrogen-containing contraception may lower lamotrigine levels."]],
      ]),

      drugClass("Ethosuximide",
        "Ethosuximide suppresses low-threshold T-type calcium currents.",
        "This reduces rhythmic thalamic activity involved in typical absence seizures."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Ethosuximide",
          ["Typical absence seizures only."],
          ["GI upset, fatigue, headache and rare rash or blood dyscrasia."],
          ["Choose a broader agent if other generalized seizure types coexist."]],
      ]),

      drugClass("SV2A ligands",
        "Levetiracetam and brivaracetam bind the synaptic vesicle protein SV2A.",
        "This modifies neurotransmitter release during abnormal firing."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Levetiracetam","Brivaracetam"],
          ["Focal and selected generalized roles, with IV levetiracetam a practical acute option."],
          ["Somnolence, irritability, aggression or mood changes."],
          ["Review mental health and adjust levetiracetam for renal clearance."]],
      ]),

      drugClass("Drugs with several targets",
        "Topiramate acts on sodium channels, GABA-A and AMPA/kainate receptors. It also inhibits carbonic anhydrase.",
        "Zonisamide acts in part on sodium and T-type calcium channels. Carbonic anhydrase inhibition helps explain acidosis and stone risk."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Topiramate","Zonisamide"],
          ["Broad-spectrum or add-on options depending on seizure type."],
          ["Cognitive slowing, weight loss, metabolic acidosis and kidney stones. Topiramate can cause acute angle closure."],
          ["Review pregnancy restrictions, kidney stones and bicarbonate. Urgent assessment for acute visual pain or blurring."]],
      ]),

      drugClass("Lacosamide",
        "Lacosamide enhances slow inactivation of sodium channels.",
        "Fewer channels remain available during sustained abnormal firing."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Lacosamide",
          ["Focal epilepsy. Can be used IV in selected circumstances."],
          ["Dizziness, diplopia and PR prolongation."],
          ["Review conduction disease and interacting cardiac drugs. ECG in at-risk patients."]],
      ]),

      drugClass("Gabapentinoids",
        "Gabapentin and pregabalin bind the α₂δ subunit of voltage-gated calcium channels.",
        "This reduces release of excitatory transmitters. Both undergo renal elimination."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Gabapentin","Pregabalin"],
          ["Focal adjunct in selected patients, also used in neuropathic pain."],
          ["Sedation, dizziness, oedema and respiratory depression with other CNS depressants."],
          ["Adjust for renal function and review misuse or dependence risk."]],
      ]),

      drugClass("Drugs that increase synaptic GABA",
        "Vigabatrin inhibits GABA transaminase and slows GABA breakdown.",
        "Tiagabine blocks GABA reuptake and prolongs its action."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Vigabatrin",
          ["Selected refractory focal epilepsy and infantile spasms, including in tuberous sclerosis."],
          ["Permanent visual-field loss."],
          ["Follow indication-specific vision monitoring."]],
        ["Tiagabine",
          ["Selected focal epilepsy adjunct."],
          ["Dizziness and possible nonconvulsive status."],
          ["Use under specialist guidance."]],
      ]),

      drugClass("AMPA receptor antagonists",
        "Perampanel blocks AMPA receptors and reduces fast excitatory glutamate signalling."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Perampanel",
          ["Selected focal seizures and other licensed syndrome-specific uses."],
          ["Aggression and other psychiatric reactions."],
          ["Review behaviour and psychiatric risk."]],
      ]),
      points("Seizure-type selection","Focal: lamotrigine or levetiracetam are common initial options in NICE guidance. Other sodium-channel agents have selected roles.","Typical absence only: ethosuximide. Mixed generalized epilepsy requires a drug covering accompanying seizure types.","Myoclonic: levetiracetam or valproate where eligible. Avoid medicines that aggravate the syndrome. Review pregnancy, interactions and adherence before changing treatment."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Phenytoin","Use-dependent sodium block, saturable metabolism, level-dependent ataxia, gingival change and IV cardiac risk."],
      ["Absence selective agent","Ethosuximide suppresses thalamic T-type calcium currents."],
      ["Newer drug anchors","Levetiracetam: SV2A. Lacosamide: slow Na⁺ inactivation. Gabapentinoids: α₂δ. Perampanel: AMPA antagonist."],
      ["Treatment","Match epilepsy syndrome, then consider reproductive risks, interactions, comorbidities and follow-up before switching or tapering."],
    ])]},
  ],
  sources:[textbook,charts,epilepsyGuideline,["DailyMed, Dilantin prescribing information","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5554a280-0490-4235-9c8c-bea141db6884"]],
};

const statusEpilepticus = {
  title:"Status epilepticus",
  definition:["Convulsive status epilepticus is ongoing convulsive seizure activity for at least 5 minutes or recurrent convulsions without return to baseline between attacks. Start treatment at 5 minutes because spontaneous termination becomes less likely.","Refractory status persists despite an adequate benzodiazepine and an appropriate second-line antiseizure medication."],
  highlightTerms:["5 minutes","benzodiazepine","lorazepam","midazolam","fosphenytoin","levetiracetam","valproate","continuous EEG","refractory","eclampsia"],
  sections:[
    {id:"recognize",title:"Recognition and immediate assessment",blocks:[
      flow("Early treatment prevents complications",["Prolonged seizure drives systemic stress","Hypoxia, acidosis, hyperthermia and trauma can develop."],["Persistent activity makes termination harder","Altered inhibitory receptor trafficking and increasing excitation may contribute to drug resistance over time."],["Treat promptly and find the cause","Common triggers include missed medicines, stroke, CNS infection and metabolic disturbances. A persistent altered state after movements stop can be nonconvulsive status."]),
      points("First minutes","Time the seizure, call emergency help and assess airway, breathing and circulation. Provide oxygen or assisted ventilation when indicated and obtain IV or IO access.","Check bedside glucose and correct hypoglycaemia promptly. Give thiamine promptly when deficiency risk is high without delaying glucose.","Send electrolytes, glucose, renal/liver tests and other studies guided by presentation. Investigate infection, stroke, toxins and pregnancy where appropriate."),
    ]},
    {id:"first",title:"Initial benzodiazepine at 5 minutes",blocks:[
      points("How the first-line drugs stop the seizure",
        "Benzodiazepines strengthen GABA-A inhibition. This reduces repetitive firing and can stop ongoing convulsions.",
        "Choose the route that can be used promptly. The same CNS action can depress breathing, so prepare ventilation support while treating."),
      table(["Route and drug","Example dose in an emergency protocol","Adverse effects and precautions"],[
        ["IV lorazepam","0.1 mg/kg IV, maximum 4 mg per dose. May repeat once after about 5 minutes if ongoing, following protocol.","Respiratory depression, hypotension and sedation. Count any prehospital dose and prepare ventilatory support."],
        ["IM midazolam when no IV access","AES trial-based regimen: 10 mg IM if over 40 kg or 5 mg IM if 13–40 kg. Use pediatric protocol for smaller patients and product-specific rescue routes.","Airway and pulse oximetry monitoring. Buccal or intranasal options depend on age, location and formulation."],
        ["IV diazepam","0.15–0.2 mg/kg IV, maximum 10 mg per dose. Repeat once per protocol if required.","Rapid CNS entry but short initial effect due to redistribution. Provide a longer-acting load if status persists."],
      ]),
      points("Practical priority","Give an adequate first dose rather than repeated small aliquots. Prepare second-line therapy while giving the benzodiazepine.","Avoid repeated unsupervised doses. Respiratory depression can result from the seizure, drug and co-ingestion, so support ventilation while treating."),
    ]},
    {id:"second",title:"Benzodiazepine-refractory convulsive status",blocks:[
      drugClass("Levetiracetam",
        "Levetiracetam binds SV2A on synaptic vesicles and modifies neurotransmitter release.",
        "It has few interactions and relatively little cardiovascular suppression."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Levetiracetam",
          ["Second-line load after benzodiazepines.","60 mg/kg, maximum 4,500 mg, infused over 10 minutes in ESETT."],
          ["Somnolence or behavioural effects. Adjust ongoing doses for renal function."],
          ["Adjust ongoing doses for renal clearance."]],
      ]),

      drugClass("Fosphenytoin and phenytoin",
        "Fosphenytoin is converted to phenytoin.",
        "Phenytoin keeps sodium channels inactivated for longer and suppresses repetitive firing."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Fosphenytoin",
          ["Second-line load after benzodiazepines.","20 mg PE/kg, maximum 1,500 mg PE, over about 10 minutes in ESETT. Observe protocol rate limit."],
          ["Hypotension, arrhythmia and paraesthesias."],
          ["Monitor ECG and blood pressure. Prescribe in mg PE and avoid in relevant conduction block."]],
      ]),

      drugClass("Valproate",
        "Valproate strengthens GABA-mediated inhibition and alters ion-channel signalling.",
        "These multiple actions explain its broad-spectrum activity."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Valproate",
          ["Second-line load after benzodiazepines.","40 mg/kg, maximum 3,000 mg, over 10 minutes in ESETT."],
          ["Hepatic injury, hyperammonaemia, thrombocytopenia and pancreatitis."],
          ["Avoid in severe liver disease, POLG disorders or known urea-cycle disorders. Review reproductive risks."]],
      ]),

      drugClass("Other second-line alternatives",
        "Phenobarbital prolongs GABA-A channel opening.",
        "IV phenytoin inhibits repetitive firing through sodium-channel blockade."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Phenobarbital",
          ["Selected alternative load using the local protocol."],
          ["Respiratory depression and hypotension, especially after benzodiazepines."],
          ["Prepare ventilatory support and monitor haemodynamics."]],
        ["Phenytoin",
          ["Selected alternative if the protocol supports it."],
          ["Arrhythmia, hypotension and tissue injury."],
          ["Follow infusion limits and monitor ECG and blood pressure."]],
      ]),
      points("An established second-line choice","ESETT found broadly similar seizure control with levetiracetam, fosphenytoin and valproate in the studied population. Select according to organ function, interactions and availability.","These examples are for hospital protocols and do not cover neonatal status. ESETT enrolled patients aged 2 years and older."),
    ]},
    {id:"refractory",title:"Refractory status and cause-specific management",blocks:[
      flow("Escalation if a second-line load fails",["Call neurology and intensive care","Intubate and ventilate when indicated. Begin continuous EEG to detect nonconvulsive seizures."],["Use EEG-guided anaesthetic therapy","Options include midazolam, propofol or barbiturate infusions according to protocol. Consider ketamine in selected cases."],["Treat the cause and establish maintenance cover","Correct metabolic triggers, treat infection as indicated and individualize long-term antiseizure treatment before anaesthetic withdrawal."]),
      table(["Critical consideration","Risk or action"],[
        ["Midazolam and barbiturates","Hypotension, respiratory depression, prolonged sedation and accumulation. Monitor haemodynamics and EEG."],
        ["Propofol","Hypotension, apnoea and risk of propofol infusion syndrome at high/prolonged exposure. Use ICU protocol and monitor metabolic and cardiac findings."],
        ["Pregnancy with suspected eclampsia","Use magnesium sulfate and urgent obstetric management. Standard epilepsy escalation is not a substitute for treating eclampsia."],
        ["Persistent coma after apparent control","Consider nonconvulsive status, sedative effects, structural pathology and metabolic disturbance. Obtain EEG urgently."],
      ]),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Treatment threshold","Ongoing convulsion ≥5 minutes or recurrent seizures without recovery."],
      ["Immediate management","ABC, glucose, treat hypoglycaemia, then adequate benzodiazepine without delay."],
      ["Second-line treatment","Choose IV levetiracetam, fosphenytoin or valproate accounting for organ and cardiac risks."],
      ["Refractory treatment","ICU, airway control, continuous EEG, anaesthetic infusion and targeted treatment of the cause."],
    ])]},
  ],
  sources:[textbook,charts,["AES guideline, convulsive status epilepticus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4749120/"],["ESETT randomized trial","https://pmc.ncbi.nlm.nih.gov/articles/PMC7098487/"],["NICE NG217, Status epilepticus","https://www.nice.org.uk/guidance/ng217/chapter/7-Treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"]],
};

const parkinson = {
  title:"Antiparkinson drugs",
  definition:["Parkinson disease features loss of nigrostriatal dopamine, producing bradykinesia with rigidity and/or resting tremor. Medicines improve symptoms by restoring dopaminergic signalling or modifying other transmitter systems."],
  highlightTerms:["nigrostriatal","levodopa","carbidopa","wearing-off","dyskinesia","MAO-B","COMT","amantadine","impulse control"],
  sections:[
    {id:"pathogenesis",title:"Pathophysiology and treatment targets",blocks:[
      flow("Dopamine depletion impairs movement",["Substantia nigra dopaminergic neurons degenerate","Striatal dopamine falls. Normal dopamine facilitates the D1 direct pathway and inhibits the D2 indirect pathway."],["Inhibitory basal ganglia output increases","Thalamocortical motor drive is reduced and movement initiation slows."],["Treatment raises effective dopamine signalling","Levodopa replaces precursor, agonists stimulate receptors, and MAO-B/COMT inhibitors extend signalling or levodopa availability."]),
      points("Motor and nonmotor features","Bradykinesia, rigidity, resting tremor and later postural instability are characteristic. Assess falls, sleep, autonomic symptoms, depression and cognition.","Drug treatment target is function and quality of life. Dopamine-blocking medicines may induce or worsen parkinsonism."),
    ]},
    {id:"levodopa",title:"Levodopa plus carbidopa or benserazide",blocks:[
      flow("Peripheral enzyme blockade leaves more levodopa for the brain",["Levodopa is absorbed and transported across the blood–brain barrier","Dopamine itself penetrates poorly. Levodopa competes with large neutral amino acids for transport."],["Carbidopa inhibits peripheral DOPA decarboxylase","Less levodopa becomes dopamine before entering the brain. Peripheral nausea and hypotension can decrease."],["Brain decarboxylase converts levodopa to dopamine","Motor symptoms improve. Intermittent exposure and declining neuronal storage can contribute to motor fluctuations."]),
      {image:"/theory-notes/pharmacology/levodopa-carbidopa.webp",width:1752,height:897,alt:"Labelled peripheral levodopa, carbidopa, blood–brain barrier and dopamine in brain.",labels:["Carbidopa inhibits peripheral decarboxylation.","Levodopa crosses into the brain and is converted to dopamine."],caption:"Peripheral decarboxylase inhibition improves delivery of levodopa to the CNS."},
      table(["Problem","Mechanism or clue","Management principle"],[
        ["Nausea and orthostatic hypotension","Peripheral dopaminergic effects, more marked during initiation or escalation.","Start and titrate carefully. Review hypotensive drugs and use suitable antiemetics with specialist advice."],
        ["Wearing-off","Benefit predictably wanes before the next dose.","Optimize schedule or formulation. Consider adjunct COMT/MAO-B inhibitor or dopamine agonist."],
        ["Peak-dose dyskinesia","Excess movements near peak levodopa effect.","Review individual dose pattern and consider amantadine or specialist adjustment."],
        ["On–off fluctuation","Abrupt mobility changes may be less predictable than end-of-dose wearing-off.","Review dose timing, absorption, constipation, meals and advanced delivery options."],
        ["Hallucinations or confusion","Central dopamine effects, particularly in older people or cognitive impairment.","Review infection, delirium and medicines. Adjust under specialist supervision and avoid sudden withdrawal."],
      ]),
      points("Practical prescribing","Benefit is strongest for bradykinesia and rigidity, and tremor often improves.","Give on schedule. Heavy protein meals can interfere in some patients, but maintain overall nutrition.","Sudden interruption of dopaminergic treatment can precipitate a severe hyperpyrexia and rigidity syndrome."),
    ]},
    {id:"other-drugs",title:"Other classes: mechanisms, uses and contraindications",blocks:[
      drugClass("Dopamine agonists",
        "Dopamine agonists stimulate striatal D₂-family receptors directly.",
        "This compensates in part for reduced dopamine. Apomorphine has a rapid rescue role."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Pramipexole","Ropinirole","Rotigotine"],
          ["Selected initial therapy or add-on to reduce OFF time."],
          ["Nausea, postural hypotension, sleep attacks, hallucinations, oedema and impulse-control disorders."],
          ["Discuss driving, gambling and other compulsive behaviours with patient and carers. Review psychosis risk. Ergot agonists add fibrosis and valvular risk."]],
        ["Apomorphine",
          ["Specialist rescue for OFF episodes."],
          ["Nausea, postural hypotension, sleep attacks, hallucinations, oedema and impulse-control disorders."],
          ["Use specialist monitoring and review product-specific interactions."]],
      ]),

      drugClass("MAO-B inhibitors",
        "Selegiline and rasagiline slow dopamine breakdown.",
        "Safinamide also modifies glutamate release."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Selegiline","Rasagiline","Safinamide"],
          ["Modest benefit alone or add-on treatment for OFF time."],
          ["Nausea, dizziness, dyskinesia when added to levodopa, or insomnia with selegiline."],
          ["Check serotonergic and opioid interactions, especially pethidine. Observe label-specific washouts."]],
      ]),

      drugClass("COMT inhibitors",
        "Entacapone and opicapone reduce peripheral levodopa methylation, so its effect lasts longer.",
        "Tolcapone also acts centrally."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Entacapone","Opicapone","Tolcapone"],
          ["Add to levodopa to reduce wearing-off."],
          ["Worsened levodopa dyskinesia, diarrhoea and urine discoloration with entacapone. Tolcapone can cause severe hepatic injury."],
          ["Adjust levodopa if dyskinesia increases. Tolcapone requires strict liver eligibility and monitoring."]],
      ]),

      drugClass("Amantadine",
        "Amantadine modifies dopaminergic signalling and blocks NMDA receptors.",
        "Reducing excess glutamatergic signalling helps explain its use for dyskinesia."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Amantadine",
          ["Selected levodopa-induced dyskinesia."],
          ["Livedo reticularis, ankle oedema, hallucinations and insomnia."],
          ["Adjust for renal function. Review cognition and avoid abrupt withdrawal after prolonged use."]],
      ]),

      drugClass("Central antimuscarinics",
        "Central muscarinic blockade reduces striatal cholinergic tone.",
        "Benefit is most useful for selected patients with troublesome tremor."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Trihexyphenidyl","Procyclidine","Biperiden"],
          ["Limited role in tremor-predominant disease."],
          ["Dry mouth, blurred vision, constipation, retention, confusion and memory impairment."],
          ["Avoid in narrow-angle glaucoma, urinary retention and generally in older adults or cognitive impairment."]],
      ]),
      points("Treatment sequence and advanced care","Offer levodopa when motor symptoms affect quality of life. Consider other initial or add-on options according to symptoms and adverse-effect risk.","Add physiotherapy, occupational therapy, speech/swallow care and assessment of nonmotor symptoms.","Advanced therapy may include device-assisted drug delivery or deep brain stimulation. In selected levodopa-responsive patients, stereotactic electrodes target the subthalamic nucleus or globus pallidus internus. Avoid critical structures and vessels, confirm lead placement and benefit, then program and monitor gait, speech, cognition and device complications."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Levodopa combination","Levodopa crosses the barrier. Carbidopa limits peripheral decarboxylation."],
      ["Wearing-off vs dyskinesia","End-dose loss of benefit vs excessive movements, often at peak effect."],
      ["Adjuncts","Agonists stimulate receptors, MAO-B inhibitors reduce dopamine breakdown, COMT inhibitors prolong levodopa, amantadine helps dyskinesia."],
      ["Management","Match treatment to function, monitor hallucinations and impulse-control effects, preserve dose timing and avoid abrupt withdrawal."],
    ])]},
  ],
  sources:[textbook,charts,["NICE NG71, Parkinson’s disease in adults","https://www.nice.org.uk/guidance/ng71/chapter/Recommendations"]],
};

export { antiepileptics, statusEpilepticus, parkinson };
