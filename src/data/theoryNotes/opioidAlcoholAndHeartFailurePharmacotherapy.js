import { points, flow, table, drugClass } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 34, 35 and 37", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];
const resuscitation = ["AHA, Special Circumstances of Resuscitation","https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of%20resuscitation"];

const opioids = {
  title:"Opioid analgesics",
  definition:["Opioid analgesics act at opioid receptors to reduce pain transmission and the affective response to pain. The same receptors mediate respiratory depression, dependence and other clinically important adverse effects."],
  highlightTerms:["μ receptor","Gi/o","morphine","glucuronide","respiratory depression","buprenorphine","methadone","naloxone","tolerance","dependence"],
  sections:[
    {id:"mechanism",title:"Receptors and cellular actions",blocks:[
      flow("How an opioid inhibits transmission",["Opioid binds a Gi/o-coupled receptor","μ, κ and δ receptors occur in the CNS and peripheral tissues."],["Presynaptic Ca²⁺ entry decreases","Reduced voltage-gated calcium-channel activity lowers release of substance P, glutamate and other transmitters."],["Postsynaptic K⁺ conductance increases","Hyperpolarization reduces neuronal excitability. Adenylyl cyclase activity also falls."],["Pain signalling is dampened","Actions in dorsal horn and descending supraspinal pathways reduce nociceptive transmission. Brainstem and GI actions explain important harms."]),
      table(["Receptor","Typical effects","Representative drugs"],[
        ["μ","Analgesia, euphoria, respiratory depression, miosis, slowed gut motility and dependence.","Morphine and fentanyl are full agonists. Buprenorphine is a partial μ agonist."],
        ["κ","Spinal analgesia, sedation and dysphoria. κ signalling can promote diuresis.","Pentazocine and nalbuphine have mixed receptor actions."],
        ["δ","Modulates nociception and affect. Most conventional analgesics act predominantly through μ.","Learn as a receptor family rather than a separate routine prescribing class."],
      ]),
    ]},
    {id:"morphine",title:"Morphine: actions, uses and pharmacokinetics",blocks:[
      points("Analgesic and other actions","Reduces moderate-to-severe acute and cancer pain when appropriately indicated. Causes sedation and can reduce cough reflex, but does not produce general anaesthesia by itself.","Depresses brainstem responsiveness to CO₂. Edinger–Westphal activation produces miosis. Severe hypoxia can alter pupil findings.","Increases gut smooth-muscle tone while reducing propulsion, causing constipation. May cause nausea, urinary retention, itching and hypotension through several mechanisms."),
      points("Disposition and special risks","Morphine undergoes hepatic glucuronidation. Morphine-6-glucuronide is active and can accumulate in renal impairment, causing prolonged sedation or respiratory depression.","Oral first-pass metabolism affects dose equivalence. Conversions require a clinical protocol and allowance for incomplete cross-tolerance.","Tolerance develops to some effects, including analgesia and sedation, but constipation usually persists. Physical dependence does not by itself establish opioid use disorder."),
    ]},
    {id:"classes",title:"Major drug classes and safety",blocks:[
      drugClass("Full μ agonists for severe pain",
        "These drugs activate μ receptors to reduce nociceptive transmission.",
        "The same receptor activity in the brainstem and gut causes respiratory depression and reduced intestinal motility."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Morphine","Hydromorphone","Oxycodone"],
          ["Selected severe pain. Choose according to route, prior exposure and organ function."],
          ["Sedation, constipation, nausea, respiratory depression, pruritus and dependence."],
          ["Avoid in significant untreated respiratory depression or suspected GI obstruction. Review renal function and sedative co-use."]],
      ]),

      drugClass("Fentanyl",
        "Fentanyl is a potent, lipophilic μ agonist.",
        "It enters the CNS rapidly after IV dosing. Patch absorption is slower, and heat can increase it."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Fentanyl",
          ["Monitored IV use. Transdermal use for selected chronic pain in opioid-tolerant patients."],
          ["Apnoea, bradycardia and possible chest-wall rigidity with rapid high IV doses. Patch heat increases exposure."],
          ["Do not initiate patch in an opioid-naive person or use it for acute pain. Review potent CYP3A interactions."]],
      ]),

      drugClass("Methadone",
        "Methadone is a full μ agonist with long, variable elimination.",
        "Drug can accumulate during initiation even when the analgesic effect has already worn off."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Methadone",
          ["Selected pain and opioid use disorder treatment programmes."],
          ["Delayed accumulation, respiratory depression, QT prolongation and torsades."],
          ["Specialist induction and interactions review. Analgesic duration is shorter than elimination in early therapy."]],
      ]),

      drugClass("Codeine",
        "CYP2D6 converts some codeine to morphine.",
        "Poor metabolizers may experience less analgesia. Ultrarapid metabolizers can develop toxicity."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Codeine",
          ["Selected analgesic use under age-specific restrictions."],
          ["Constipation, sedation and respiratory depression."],
          ["Major pediatric restrictions and avoid in breastfeeding according to relevant guidance."]],
      ]),

      drugClass("Opioids with monoamine effects",
        "Tramadol combines μ agonism with inhibition of serotonin and noradrenaline reuptake.",
        "Tapentadol combines μ agonism mainly with noradrenaline reuptake inhibition."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Tramadol","Tapentadol"],
          ["Selected analgesia when an opioid is appropriate."],
          ["Sedation, respiratory depression, dependence. Tramadol adds seizure and serotonin toxicity risk."],
          ["Review MAOI and serotonergic interactions, seizure history and renal/hepatic status."]],
      ]),

      drugClass("Partial μ agonists",
        "Buprenorphine binds the μ receptor with high affinity but only partially activates it.",
        "It can displace a full agonist and precipitate withdrawal if started at an unsuitable time."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Buprenorphine",
          ["Opioid use disorder and selected analgesic formulations."],
          ["Constipation, sedation and respiratory depression, especially with other depressants. May precipitate withdrawal after recent full-agonist use."],
          ["Use an indication-specific induction protocol. Partial agonism does not make co-use with benzodiazepines or alcohol safe."]],
      ]),

      drugClass("Mixed agonist–antagonists",
        "Pentazocine and nalbuphine act differently at μ and κ receptors.",
        "Their mixed actions can cause dysphoria or precipitate withdrawal in a patient dependent on a full agonist."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Pentazocine","Nalbuphine"],
          ["Selected pain indications."],
          ["Sedation, dysphoria and withdrawal in full-agonist-dependent patients."],
          ["Avoid treating routine pain in a full-agonist-dependent patient without a planned specialist approach."]],
      ]),

      drugClass("Opioid antagonists",
        "These drugs compete with opioids at their receptors.",
        "Naloxone acts quickly. Naltrexone acts longer and can block subsequent opioid analgesia."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Naloxone",
          ["Emergency reversal of opioid-induced respiratory depression."],
          ["Precipitated withdrawal."],
          ["Support ventilation and repeat when needed. Opioid effects may outlast naloxone."]],
        ["Naltrexone",
          ["Selected maintenance therapy after an opioid-free interval."],
          ["Precipitated withdrawal if started too early. Liver-enzyme changes."],
          ["Verify opioid-free interval and assess liver function."]],
      ]),
    ]},
    {id:"overdose",title:"Acute morphine or opioid poisoning",blocks:[
      points("Recognition","Classic triad: depressed consciousness, slow or absent breathing and small pupils. Pupils can be normal or dilated in severe hypoxia or mixed poisoning.","Look for aspiration, pulmonary oedema, prolonged immobilization and co-ingestants. Pulse oximetry alone can miss hypoventilation when supplemental oxygen is given."),
      flow("Emergency treatment",["Call for help and support ventilation","Open airway and provide rescue breaths or bag-mask ventilation if needed. If pulseless, start CPR and use AED per resuscitation protocol."],["Administer naloxone","Use the available approved route. Example: one 4 mg intranasal device in one nostril, repeating every 2–3 minutes with a new device if inadequate response or relapse."],["Titrate to adequate breathing","Clinicians can titrate IV naloxone in selected opioid-dependent patients while ventilating. Apnoea or imminent arrest warrants prompt full rescue dosing by protocol."],["Observe and re-treat when needed","Naloxone may wear off before long-acting opioid effects. Repeated doses or infusion may be needed. Check for withdrawal, aspiration and recurring respiratory depression."]),
      points("After stabilization","Assess intentionality, chronic opioid exposure and risk of recurrence. Offer naloxone education and addiction treatment where appropriate."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Mechanism","Gi/o → less presynaptic Ca²⁺ entry and more postsynaptic K⁺ conductance → reduced transmission."],
      ["Morphine safety","Renal accumulation of active metabolites, respiratory depression, constipation and dependence."],
      ["Partial/full agonists","Buprenorphine is high-affinity partial μ. Morphine, fentanyl and methadone are full μ agonists."],
      ["Poisoning treatment","Ventilate, give naloxone, repeat as required and observe for recurrent depression. If pulseless, CPR/AED take priority."],
    ])]},
  ],
  sources:[textbook,charts,resuscitation,["DailyMed, Narcan intranasal label","https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=narcan+4+mg"]],
};

const alcohols = {
  title:"Alcohol and toxic alcohol poisoning",
  definition:["Acute ethanol intoxication produces dose-dependent CNS depression. Methanol poisoning is more dangerous because metabolism produces formate, which causes acidosis and optic injury. Treatment must distinguish parent-alcohol sedation from metabolite-mediated toxicity."],
  highlightTerms:["alcohol dehydrogenase","formate","anion gap","osmolal gap","fomepizole","haemodialysis","thiamine","withdrawal","disulfiram"],
  sections:[
    {id:"ethanol",title:"Ethanol: actions, metabolism and acute poisoning",blocks:[
      flow("From ethanol exposure to CNS and metabolic effects",["Ethanol enters the CNS rapidly","It affects multiple targets, including enhancement of some inhibitory GABA-A signalling and inhibition of excitatory NMDA signalling."],["Hepatic ADH oxidizes ethanol to acetaldehyde","Aldehyde dehydrogenase produces acetate. NADH rises, shifting lactate and redox balance and inhibiting gluconeogenesis."],["Clinical effects increase with exposure","Disinhibition can progress to ataxia, vomiting, coma and hypoventilation. Hypoglycaemia is especially important in children or malnutrition."]),
      table(["Feature","Findings or clinical implications"],[
        ["Typical acute findings","Slurred speech, nystagmus, ataxia and altered consciousness. Warm sensation from vasodilation can coexist with hypothermia."],
        ["Severe toxicity","Loss of airway reflexes, aspiration, respiratory depression, hypoglycaemia, trauma or mixed ingestion."],
        ["Kinetics","ADH saturates over much of the intoxicating range. Elimination can approximate zero-order but clearance varies widely."],
        ["Chronic harm","Tolerance and dependence, hepatic steatosis progressing to advanced liver disease, pancreatitis, cardiomyopathy and nutritional neuropathy or Wernicke encephalopathy."],
      ]),
      points("Treatment of severe intoxication","Assess ABC, bedside glucose, temperature, trauma and co-ingestants. Provide respiratory support and treat hypoglycaemia immediately.","Give parenteral thiamine promptly when malnutrition or Wernicke risk is present, without delaying urgent glucose. Follow therapeutic high-dose protocol when Wernicke encephalopathy is suspected.","IV fluids treat dehydration or haemodynamic needs. They do not accelerate ethanol elimination. A coma out of proportion to the presumed exposure requires further investigation."),
    ]},
    {id:"withdrawal",title:"Withdrawal and drug treatment of alcohol use disorder",blocks:[
      points("Why withdrawal occurs","Chronic exposure adapts inhibitory and excitatory systems. Abrupt reduction leaves excess excitation, producing tremor, sweating, tachycardia, seizures and sometimes delirium tremens.","Withdrawal differs from intoxication and can coexist with measurable ethanol. Prior withdrawal seizures, severe autonomic symptoms or serious illness favour monitored treatment."),
      drugClass("Benzodiazepines for alcohol withdrawal",
        "Benzodiazepines strengthen GABA-A inhibition.",
        "They counter the hyperexcitable state during withdrawal and reduce seizure risk."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Benzodiazepines",
          ["Monitored withdrawal treatment. Lorazepam or oxazepam can be preferred with significant liver impairment."],
          ["Sedation, respiratory depression, falls and delirium."],
          ["Monitor symptoms and ventilation. Use symptom-triggered or fixed dosing as appropriate to setting and severity."]],
      ]),

      drugClass("Thiamine replacement",
        "Thiamine supplies an essential cofactor for glucose metabolism.",
        "Deficiency impairs cerebral energy metabolism and can produce Wernicke encephalopathy."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Thiamine",
          ["Prevention in at-risk patients and urgent treatment when Wernicke encephalopathy is suspected."],
          ["Rare parenteral hypersensitivity."],
          ["Use appropriate route and dose for prevention versus suspected encephalopathy, and replete magnesium if deficient."]],
      ]),

      drugClass("Opioid receptor antagonists",
        "Naltrexone blocks opioid receptors and reduces alcohol-associated reinforcement."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Naltrexone",
          ["Reduction of heavy drinking in selected patients."],
          ["Nausea, headache and liver-enzyme changes. Can precipitate opioid withdrawal."],
          ["Check recent opioid use, anticipated opioid analgesia and hepatic status."]],
      ]),

      drugClass("Acamprosate",
        "Acamprosate helps modulate excitatory and inhibitory signalling during abstinence."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Acamprosate",
          ["Support maintenance of abstinence."],
          ["Diarrhoea and adherence burden from multiple daily doses."],
          ["Renal dosing required. Avoid in severe renal impairment."]],
      ]),

      drugClass("Aldehyde dehydrogenase inhibitors",
        "Disulfiram inhibits aldehyde dehydrogenase.",
        "Acetaldehyde accumulates if ethanol is consumed and causes an unpleasant reaction."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Disulfiram",
          ["Deterrent treatment for selected supervised patients."],
          ["Flushing, vomiting and hypotension with alcohol. Hepatotoxicity and neuropathy can occur."],
          ["Avoid relevant severe cardiac/liver disease or psychosis. Counsel about hidden alcohol exposure and interactions."]],
      ]),
    ]},
    {id:"methanol",title:"Methanol: why toxicity can be delayed",blocks:[
      flow("Parent alcohol becomes toxic metabolites",["Methanol is oxidized by ADH","Formaldehyde is rapidly converted to formic acid/formate."],["Formate inhibits mitochondrial respiration","High-anion-gap metabolic acidosis develops. Retina and optic nerve are particularly vulnerable."],["Typical latency precedes organ injury","Blurred or snowfield vision, abdominal symptoms, tachypnoea, confusion or coma may appear later. Ethanol co-ingestion can delay manifestation."],["Gaps change with time","Parent alcohol raises osmolal gap early. As it is converted, the anion gap rises and osmolal gap can fall. A normal gap cannot exclude late poisoning."]),
      table(["Presentation","Diagnostic clue"],[
        ["Methanol","Visual disturbance, metabolic acidosis and elevated osmolar or anion gap depending on timing."],
        ["Ethylene glycol (comparison)","Acidosis, hypocalcaemia and renal injury can occur. Calcium oxalate crystals support but do not exclude the diagnosis if absent."],
        ["Isopropanol (comparison)","Acetone and ketosis usually without intrinsic high-anion-gap acidosis. Can cause GI irritation and CNS depression."],
        ["Ethanol","CNS depression and raised osmolal gap. Consider lactic or alcoholic ketoacidosis, hypoglycaemia and mixed exposure when metabolic disturbance is greater than expected."],
      ]),
    ]},
    {id:"treatment",title:"Emergency treatment of suspected methanol poisoning",blocks:[
      flow("Block metabolism and remove toxic species",["Resuscitate and consult toxicology early","Obtain blood gas, electrolytes, measured osmolality and specific alcohol concentrations when available. Do not wait for confirmatory level if suspicion is high."],["Block alcohol dehydrogenase","Give IV fomepizole when indicated. Monitored ethanol is an alternative if fomepizole is unavailable."],["Treat acidosis and promote formate metabolism","Use IV bicarbonate for significant acidaemia and folinic acid per specialist protocol."],["Dialyse severe poisoning","Intermittent haemodialysis clears methanol and formate and corrects acidaemia. Continue antidote with dialysis-adjusted dosing."]),
      table(["Specific intervention","Practical details","Adverse effects or monitoring"],[
        ["Fomepizole","Labelled IV regimen: 15 mg/kg load, then 10 mg/kg every 12 hours for four doses, then 15 mg/kg every 12 hours. Infuse each dose over 30 minutes. During haemodialysis shorten the interval per label, typically to every 4 hours.","Headache, nausea, dizziness or infusion reactions. Continue until the level is undetectable or below 20 mg/dL, the patient is asymptomatic and pH is normal, with toxicology guidance."],
        ["Ethanol as antidote","Competitive ADH substrate only when used in a monitored medical protocol.","Hypoglycaemia, intoxication, respiratory depression and variable levels. Requires careful concentration and glucose monitoring."],
        ["Bicarbonate and folinic acid","Bicarbonate treats clinically important acidaemia. Folinic acid supports folate-dependent formate metabolism.","Follow blood gas, sodium, potassium and volume status."],
        ["Haemodialysis","EXTRIP indications include coma, seizures, new visual deficits, severe or persistent acidosis and sufficiently high methanol concentration depending on antidote.","Use specialist thresholds and reassess clinical status, gaps and levels. Adjust antidote for dialysis clearance."],
      ]),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Ethanol poisoning treatment","ABC and glucose, give thiamine when at risk and assess trauma or co-ingestion."],
      ["Withdrawal treatment","Benzodiazepines and thiamine under protocol. Later consider maintenance medicines and psychosocial treatment."],
      ["Methanol mechanism","ADH → formaldehyde → formate → mitochondrial inhibition, acidosis and optic toxicity."],
      ["Methanol treatment","Early fomepizole, correct acidaemia, folinic acid and dialysis when severe. A normal osmolal gap does not rule it out."],
    ])]},
  ],
  sources:[textbook,charts,["EXTRIP, Methanol","https://www.extrip-workgroup.org/methanol"],["DailyMed, fomepizole prescribing information","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1dea37fd-ec17-416e-b28e-980a87d49e1a"],["ASAM, Alcohol Withdrawal Management","https://www.asam.org/quality-care/clinical-guidelines/alcohol-withdrawal-management-guideline"]],
};

const heartFailure = {
  title:"Drugs for heart failure",
  definition:["Heart failure is a clinical syndrome caused by structural or functional cardiac abnormality, with symptoms such as breathlessness, fatigue or congestion. Drugs can improve outcomes, relieve congestion or support circulation in selected acute low-output states."],
  highlightTerms:["HFrEF","HFpEF","ARNI","SGLT2","MRA","digoxin","Na⁺/K⁺ ATPase","positive inotropy","vagotonic","digoxin immune Fab"],
  sections:[
    {id:"mechanism",title:"Heart failure physiology and treatment targets",blocks:[
      flow("Maladaptive feedback in HFrEF",["Contractile performance falls","Reduced forward output and neurohormonal activation stimulate sympathetic tone, RAAS and vasopressin."],["Initially compensatory changes become harmful","Vasoconstriction raises afterload, sodium retention raises filling pressures, and chronic signalling promotes remodelling."],["Separate symptom relief from disease modification","Diuretics relieve congestion. ARNI/RAAS blockade, evidence-based β blockade, MRA and SGLT2 inhibitors improve outcomes in eligible chronic HFrEF."]),
      points("Recognize phenotype and severity","HFrEF generally has LVEF ≤40%. HFpEF has LVEF ≥50% with evidence of raised filling pressures. Intermediate EF has its own evidence base.","Assess congestion, perfusion, BP, kidney function and precipitating causes. Acute pulmonary oedema or shock requires urgent monitored treatment."),
    ]},
    {id:"pillars",title:"Four foundational drug classes in chronic HFrEF",blocks:[
      drugClass("Angiotensin receptor–neprilysin inhibitors (ARNIs)",
        "Sacubitril slows breakdown of natriuretic peptides. Their effects help the kidney excrete sodium and relax blood vessels.",
        "Valsartan blocks the AT₁ receptor. This reduces angiotensin II-driven vasoconstriction, aldosterone release and cardiac remodelling."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Sacubitril/valsartan",
          ["Foundational disease-modifying treatment for eligible patients with chronic HFrEF."],
          ["Low blood pressure, high potassium and changes in kidney function.","Angioedema can occur."],
          ["Leave at least 36 hours between this drug and an ACE inhibitor.","Review pregnancy and angioedema history. Monitor BP, creatinine and potassium."]],
      ]),

      drugClass("ACE inhibitors",
        "ACE inhibitors reduce formation of angiotensin II.",
        "Less angiotensin II means less vasoconstriction and aldosterone release. ACE inhibition also raises bradykinin, which helps explain the dry cough."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Enalapril","Ramipril"],
          ["Disease-modifying alternatives when an ARNI cannot be used and an ACE inhibitor is suitable."],
          ["Dry cough, low BP, high potassium, kidney-function changes and angioedema."],
          ["Avoid in pregnancy and with relevant angioedema history.","Monitor blood pressure, kidney function and potassium."]],
      ]),

      drugClass("Angiotensin receptor blockers (ARBs)",
        "ARBs block the AT₁ receptor directly and reduce the effects of angiotensin II on vessels and aldosterone release.",
        "Bradykinin breakdown continues, so dry cough is less common than with ACE inhibitors."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Candesartan","Valsartan"],
          ["Disease-modifying alternatives when an ARNI and ACE inhibitor are unsuitable."],
          ["Low BP, high potassium, kidney-function changes and uncommon angioedema."],
          ["Avoid in pregnancy. Review prior angioedema and monitor BP, creatinine and potassium."]],
      ]),

      drugClass("Evidence-based beta blockers",
        "Beta blockers reduce the long-term effects of sympathetic stimulation on the failing heart.",
        "They slow the heart and limit harmful remodelling over time. Start at a low dose when the patient is stable."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Bisoprolol","Metoprolol succinate"],
          ["Long-term outcome improvement in stable HFrEF."],
          ["Bradycardia, fatigue, hypotension and transient worsening with inappropriate initiation. Bronchospasm risk varies."],
          ["Do not newly start during shock or severe unstable decompensation. Review high-grade block and asthma."]],
        ["Carvedilol",
          ["Long-term outcome improvement in stable HFrEF."],
          ["Bradycardia, fatigue, hypotension and possible bronchospasm. Additional α1 blockade can contribute to postural hypotension."],
          ["Do not newly start during shock or severe unstable decompensation. Review high-grade block and asthma."]],
      ]),

      drugClass("Mineralocorticoid receptor antagonists (MRAs)",
        "Spironolactone and eplerenone block aldosterone at the mineralocorticoid receptor.",
        "This reduces sodium retention and limits fibrosis. Potassium retention explains the need for close monitoring."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Spironolactone",
          ["Add-on foundational treatment in eligible symptomatic HFrEF."],
          ["Hyperkalaemia, kidney-function changes, gynaecomastia and sexual adverse effects."],
          ["Common guideline eligibility: eGFR >30 mL/min/1.73 m² and K⁺ <5.0 mmol/L at initiation. Recheck potassium and renal function closely."]],
        ["Eplerenone",
          ["Add-on foundational treatment in eligible HFrEF. More selective for the mineralocorticoid receptor."],
          ["Hyperkalaemia and kidney-function changes. Fewer endocrine effects than spironolactone."],
          ["Common guideline eligibility: eGFR >30 mL/min/1.73 m² and K⁺ <5.0 mmol/L at initiation. Recheck potassium and renal function closely."]],
      ]),

      drugClass("SGLT2 inhibitors",
        "SGLT2 inhibitors reduce sodium and glucose reabsorption in the proximal tubule.",
        "They reduce heart-failure events in eligible patients with and without diabetes."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Dapagliflozin","Empagliflozin"],
          ["Foundational therapy for eligible HFrEF.","Also used in selected HFmrEF and HFpEF."],
          ["Genital mycosis, volume depletion and rare euglycaemic ketoacidosis."],
          ["Review kidney thresholds and volume status. Follow perioperative, fasting and sick-day guidance."]],
      ]),
      points("Putting the four classes together","Use the four classes early as tolerated and adjust by BP, potassium, kidney function, congestion and clinical stability. Escalate with close follow-up.","Treat underlying ischaemia, hypertension, valve disease or arrhythmias as indicated. HFpEF management includes diuresis for congestion, SGLT2 therapy when eligible, and control of comorbidities."),
    ]},
    {id:"adjuncts",title:"Diuretics, vasodilators and other selected drugs",blocks:[
      drugClass("Loop diuretics",
        "Loop diuretics block NKCC2 in the thick ascending limb of the loop of Henle.",
        "Sodium and water excretion increase. Lower filling pressures relieve breathlessness and oedema."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Furosemide","Bumetanide"],
          ["Treat pulmonary or peripheral congestion.","IV delivery is used in selected acute decompensation."],
          ["Hypokalaemia, hypomagnesaemia, volume depletion, AKI and alkalosis. Ototoxicity with high or rapid IV exposure."],
          ["Monitor weight, volume, electrolytes, kidney function and response. Add thiazide-type agent only for selected resistance."]],
      ]),

      drugClass("Hydralazine and nitrates",
        "Hydralazine dilates arterioles and reduces afterload, the pressure the heart must pump against.",
        "Isosorbide dinitrate dilates veins and reduces preload, the filling load before contraction."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Hydralazine + isosorbide dinitrate",
          ["Selected add-on treatment or alternative when RAAS drugs are unsuitable."],
          ["Headache, hypotension, reflex tachycardia and drug-induced lupus with hydralazine."],
          ["Avoid nitrates with PDE5 inhibitors. Review hypotension and adherence."]],
      ]),

      drugClass("Sinus-node funny-current inhibitors",
        "Ivabradine blocks the funny current in the sinus node and slows its firing.",
        "The heart rate falls without a direct reduction in contractility."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Ivabradine",
          ["Selected stable HFrEF with sinus rhythm and persistently high heart rate despite maximally tolerated beta blockade."],
          ["Bradycardia, atrial fibrillation and luminous visual phenomena."],
          ["Check rhythm, conduction and CYP3A interactions. Not a rate-control drug for atrial fibrillation."]],
      ]),

      drugClass("Beta-adrenergic inotropes",
        "Dobutamine stimulates mainly β₁ receptors.",
        "cAMP rises and the heart contracts more strongly."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Dobutamine",
          ["Short-term monitored support in selected low-output states or shock."],
          ["Arrhythmias, BP changes and increased myocardial oxygen demand."],
          ["Avoid routine chronic use. Monitor rhythm, pressure and perfusion."]],
      ]),

      drugClass("PDE3 inhibitors",
        "Milrinone blocks breakdown of cAMP by PDE3.",
        "Higher cAMP increases cardiac contractility and dilates blood vessels."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Milrinone",
          ["Short-term monitored support in selected low-output states."],
          ["Arrhythmias and hypotension."],
          ["Adjust for renal clearance and monitor haemodynamics."]],
      ]),
      points("Acute decompensation","Assess whether fluid overload, pulmonary oedema or poor perfusion predominates. Use IV loop diuretic for significant congestion and consider vasodilator when BP allows.","Correct triggers such as acute coronary syndrome, uncontrolled arrhythmia, infection or nonadherence. In shock, use specialist haemodynamic support and assess for mechanical support rather than routine inotropes in all patients."),
    ]},
    {id:"digoxin",title:"Digoxin in detail",blocks:[
      flow("Positive inotropy and AV nodal slowing",["Na⁺/K⁺ ATPase is inhibited","Intracellular sodium rises."],["Forward Na⁺/Ca²⁺ exchange decreases","Less Ca²⁺ is extruded. More calcium is stored in the sarcoplasmic reticulum for release during systole."],["Contractility increases","More available systolic calcium improves force of contraction in appropriate patients."],["Separate vagotonic effect","AV nodal conduction slows and refractory period rises. This can assist selected atrial-fibrillation rate control."]),
      {image:"/theory-notes/pharmacology/digoxin-cardiomyocyte.webp",width:1536,height:1024,alt:"Labelled cardiomyocyte showing digoxin blockade of sodium-potassium ATPase, sodium rise, reduced calcium extrusion and increased SR calcium.",labels:["Digoxin inhibits sarcolemmal Na⁺/K⁺ ATPase.","Reduced forward NCX-mediated Ca²⁺ export increases calcium available for SR storage."],caption:"Increased calcium availability explains positive inotropy and, at toxic exposure, contributes to arrhythmias."},
      points("Uses and monitoring","In selected symptomatic HFrEF despite optimal therapy, digoxin can reduce admissions. It has not shown a survival benefit in this setting.","May be used for rate control in selected atrial fibrillation, especially with heart failure. It is less effective for exertional rate control and is unsuitable for pre-excited AF.","Mainly renally cleared. Adult oral maintenance is often 0.125–0.25 mg daily with lower doses or longer intervals when age, lean mass or renal function warrants. For HFrEF, individualize to serum concentrations of 0.5 to <0.9 ng/mL.","Take the sample at least 6 hours after the last dose, preferably later or at trough. Monitor renal function, potassium and magnesium. Amiodarone, quinidine and verapamil can raise exposure through interactions."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Digoxin", ["May reduce admissions in selected patients with persistent HFrEF symptoms despite optimal treatment.", "Rate control in selected patients with atrial fibrillation."],
          ["Nausea, loss of appetite, confusion or colour-vision disturbance.", "Bradycardia, AV block and other arrhythmias in toxicity."],
          ["Check kidney function, electrolytes and interactions. Avoid in ventricular fibrillation or pre-excited atrial fibrillation."]],
      ]),
      table(["Adverse effects or toxicity","Cause or clues","Management and contraindications"],[
        ["GI and neurological","Anorexia, nausea, vomiting, confusion, fatigue and visual colour disturbance.","Review level, dose timing, interactions, electrolytes and renal function. Toxicity can occur in the nominal range."],
        ["Cardiac","AV block, bradycardia, atrial tachycardia with block, ectopy or ventricular arrhythmias.","Avoid in ventricular fibrillation, pre-excited AF or significant unpaced AV block. Urgent telemetry and ECG for suspected toxicity."],
        ["Electrolyte relationship","Hypokalaemia and hypomagnesaemia predispose during chronic therapy. Acute severe overdose can cause hyperkalaemia from pump inhibition.","Stop drug, assess potassium/renal function and correct abnormalities under monitored specialist care."],
        ["Life-threatening poisoning","Unstable arrhythmia, cardiac arrest, shock or significant hyperkalaemia in compatible exposure.","Give digoxin immune Fab per toxicology protocol. Monitor potassium and rhythm after treatment. Routine total digoxin levels after Fab can mislead. Dialysis is not effective for digoxin removal."],
      ]),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Stable HFrEF treatment","ARNI/ACEI/ARB, evidence-based β blocker, MRA and SGLT2 inhibitor, with loop diuretic for congestion."],
      ["Acute treatment","Assess BP, perfusion and congestion. IV diuresis for overload. Vasodilator or inotrope/vasopressor only in the appropriate haemodynamic setting."],
      ["Digoxin mechanism","Na⁺/K⁺ ATPase inhibition → less NCX calcium extrusion → higher SR calcium. Vagotonia slows AV conduction."],
      ["Digoxin toxicity management","Stop drug, ECG and electrolyte review. Give immune Fab in life-threatening toxicity."],
    ])]},
  ],
  sources:[textbook,charts,["AHA/ACC/HFSA Heart Failure Guideline","https://professional.heart.org/en/science-news/2022-guideline-for-the-management-of-heart-failure"],["NHS Specialist Pharmacy Service, Digoxin monitoring","https://sps.nhs.uk/monitorings/digoxin-monitoring/"],resuscitation],
};

export { opioids, alcohols, heartFailure };
