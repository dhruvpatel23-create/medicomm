import { points, flow, table, drugClass } from "./noteBlocks.js";

const textbook = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 32–33", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

const antipsychotics = {
  title:"Antipsychotics",
  definition:["Antipsychotic medicines reduce hallucinations, delusions and disorganization in psychotic illness and have selected roles in mania and other disorders. Receptor profiles differ and guide adverse-effect monitoring."],
  highlightTerms:["D₂","5-HT₂A","mesolimbic","nigrostriatal","tuberoinfundibular","extrapyramidal","clozapine","ANC","neuroleptic malignant syndrome","tardive dyskinesia"],
  sections:[
    {id:"mechanism",title:"Receptor mechanisms and dopamine pathways",blocks:[
      flow("From receptor binding to antipsychotic effect",["First generation: D₂ antagonism","Reduces mesolimbic dopamine signalling associated with positive symptoms."],["Many second-generation agents block D₂ and 5-HT₂A","Serotonergic effects modify dopamine release and may reduce motor effects at usual doses, depending on the agent."],["Partial agonists modulate rather than fully block D₂-family signalling","Aripiprazole and related drugs interact with receptor signalling according to local dopamine tone. They can still produce akathisia."]),
      table(["Pathway or receptor","Consequence","Clinical manifestation"],[
        ["Mesolimbic D₂","Reduced dopamine signalling.","Improvement in positive symptoms."],
        ["Mesocortical dopamine","Deficient cortical signalling contributes to negative and cognitive symptoms.","These symptoms are less reliably improved. Sedation or EPS can mimic negative symptoms."],
        ["Nigrostriatal D₂","Reduced striatal dopamine relative to cholinergic activity.","Dystonia, akathisia and parkinsonism. Long-term exposure can cause tardive dyskinesia."],
        ["Tuberoinfundibular D₂","Disinhibits prolactin release.","Galactorrhoea, amenorrhoea, sexual dysfunction and bone risk with prolonged elevation."],
        ["H1 / M1 / α1 blockade","Sedation and appetite increase / antimuscarinic symptoms / orthostatic hypotension.","Most prominent with selected low-potency phenothiazines and multi-receptor second-generation drugs."],
      ]),
    ]},
    {id:"classes",title:"Drug classes, adverse effects and contraindications",blocks:[
      drugClass("Low-potency first-generation antipsychotics",
        "Chlorpromazine blocks D₂ receptors.",
        "Its additional H1, M1 and α1 blockade explains sedation, antimuscarinic effects and postural hypotension."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Chlorpromazine",
          ["Psychosis and selected antiemetic indications."],
          ["Sedation, orthostasis, constipation, retention and photosensitivity. Rare cholestatic jaundice."],
          ["Avoid significant CNS depression. Review hypotension, antimuscarinic burden and ECG risk."]],
      ]),

      drugClass("High-potency first-generation antipsychotics",
        "Haloperidol and related drugs have stronger D₂ effects relative to H1 and M1 blockade.",
        "Nigrostriatal and tuberoinfundibular D₂ blockade explain extrapyramidal effects and raised prolactin."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Haloperidol","Fluphenazine","Trifluoperazine"],
          ["Psychosis, selected acute agitation or maintenance with a suitable long-acting formulation."],
          ["EPS and hyperprolactinaemia. Haloperidol can prolong QT, especially with higher exposure or IV use."],
          ["Review Parkinson disease, Lewy body dementia, prolonged QT and electrolyte disturbances."]],
      ]),

      drugClass("Risperidone and paliperidone",
        "Both block D₂ and 5-HT₂A receptors.",
        "Prolactin elevation and movement effects can still occur because D₂ blockade persists."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Risperidone","Paliperidone"],
          ["Oral or long-acting options for selected psychotic disorders."],
          ["Dose-related EPS and prolactin elevation, with metabolic effects and orthostasis."],
          ["Check renal function particularly for paliperidone. Monitor prolactin symptoms and dose-related motor effects."]],
      ]),

      drugClass("Olanzapine and quetiapine",
        "These drugs act on several receptor types, including dopamine, serotonin and histamine receptors.",
        "Histamine and other receptor effects contribute to sedation and appetite or weight changes."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Olanzapine",
          ["Schizophrenia and selected bipolar indications."],
          ["Weight gain, dyslipidaemia and hyperglycaemia."],
          ["Monitor weight, glucose and lipids. Review sedation risk and interacting drugs."]],
        ["Quetiapine",
          ["Schizophrenia and selected bipolar indications. Generally lower extrapyramidal risk."],
          ["Sedation, orthostatic hypotension and metabolic effects."],
          ["Monitor weight, glucose and lipids. Review sedation risk and interacting drugs."]],
      ]),

      drugClass("Clozapine",
        "Clozapine acts on multiple dopamine, serotonin and other receptors.",
        "It has a distinct role in treatment-resistant schizophrenia and requires specialist safety monitoring."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Clozapine",
          ["Treatment-resistant schizophrenia after two adequate antipsychotic trials. Selected reduction of recurrent suicidal behaviour."],
          ["Neutropenia, myocarditis, seizures, sialorrhoea, severe constipation/ileus and metabolic toxicity. First-dose hypotension."],
          ["Use specialist titration and ANC monitoring according to label and local rules. Assess fever, chest symptoms and bowel changes urgently. Smoking cessation can raise clozapine exposure."]],
      ]),

      drugClass("D₂ partial agonists",
        "Aripiprazole and related drugs partly activate D₂-family receptors.",
        "They reduce signalling where dopamine tone is high while retaining some receptor activity."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Aripiprazole","Brexpiprazole","Cariprazine"],
          ["Psychosis and agent-specific additional psychiatric indications."],
          ["Akathisia, insomnia, nausea and possible impulse-control problems."],
          ["Review CYP interactions and response after switching. Monitor motor restlessness and behaviours."]],
      ]),

      drugClass("Ziprasidone and amisulpride",
        "Ziprasidone blocks D₂ and 5-HT₂A receptors.",
        "Amisulpride primarily blocks D₂ and D₃ receptors."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Ziprasidone",
          ["Selected psychotic disorders."],
          ["QT prolongation."],
          ["Review ECG risk and take oral doses with food as labelled."]],
        ["Amisulpride",
          ["Selected psychotic disorders where available."],
          ["QT prolongation and prolactin elevation."],
          ["Review kidney function and interacting medicines."]],
      ]),
    ]},
    {id:"eps",title:"Identify adverse motor syndromes and manage promptly",blocks:[
      table(["Syndrome","Typical onset and presentation","Management"],[
        ["Acute dystonia","Hours to days. Neck spasm, oculogyric crisis or laryngeal dystonia.","Hold offending drug when appropriate. Treat urgently with a parenteral anticholinergic/antihistamine per protocol, with airway support for laryngeal signs."],
        ["Akathisia","Days to weeks or after dose increase. Inner restlessness and inability to sit still.","Recognize before escalating for presumed agitation. Reduce or switch medication. Consider propranolol if suitable."],
        ["Drug-induced parkinsonism","Weeks to months. Bradykinesia, rigidity and usually symmetric features.","Lower dose or switch to lower-EPS drug. Consider time-limited symptom treatment in selected patients."],
        ["Tardive dyskinesia","Typically months to years. Orobuccolingual or limb movements.","Use structured movement assessment. Review the antipsychotic plan and consider a VMAT2 inhibitor when indicated. Antimuscarinics may worsen it."],
        ["Neuroleptic malignant syndrome","Fever, severe rigidity, altered consciousness, autonomic instability and raised CK.","Emergency. Stop dopamine blocker, support cooling, hydration, renal and respiratory function, and obtain specialist care."],
      ]),
      points("NMS versus serotonin toxicity","NMS often evolves over days with lead-pipe rigidity and marked CK rise. Serotonin toxicity usually develops rapidly with clonus, hyperreflexia and autonomic symptoms.","Do not wait for a laboratory result to stop the suspected drug and manage a seriously unwell patient."),
    ]},
    {id:"management",title:"Treatment selection and follow-up",blocks:[
      points("Before and during treatment","Establish diagnosis, severity, prior benefit and adverse effects. Review weight, BP, glucose or HbA1c, lipids, movement findings and relevant ECG risk.","Select collaboratively by efficacy and risks. Use an adequate monitored trial and consider long-acting injectable treatment if preferred or useful for adherence.","For persistent illness after two adequate trials, assess adherence and substance or medical causes before specialist clozapine treatment.","Antipsychotics carry increased mortality risk in older adults with dementia-related psychosis. Restrict use to appropriate indications after assessing safety and alternatives."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Typical versus atypical","Typical: stronger pure D₂ effect and more EPS/prolactin overall. Atypical profiles vary, with serotonergic or partial agonist actions."],
      ["Clozapine","Treatment resistance. Monitor ANC, myocarditis, seizure risk, constipation and metabolic effects."],
      ["Adverse effect management","Distinguish dystonia, akathisia, parkinsonism and tardive dyskinesia. Stop the causative drug and give urgent supportive care for NMS."],
      ["Treatment selection","Choose by prior response and patient-specific EPS, metabolic, QT and prolactin risk. Monitor longitudinally."],
    ])]},
  ],
  sources:[textbook,charts,["NICE CG178, Psychosis and schizophrenia in adults","https://www.nice.org.uk/guidance/cg178/chapter/recommendations"],["FDA, clozapine REMS removal and continuing ANC recommendations","https://www.fda.gov/drugs/drug-safety-and-availability/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine"]],
};

const antidepressants = {
  title:"Antidepressants",
  definition:["Antidepressants treat depressive disorders and selected anxiety, pain or other conditions. Most modify serotonin and/or noradrenaline signalling. Clinical recovery generally takes longer than the initial transporter or receptor effect."],
  highlightTerms:["SERT","NET","SSRIs","SNRIs","tricyclics","MAO","mirtazapine","bupropion","serotonin syndrome","discontinuation"],
  sections:[
    {id:"mechanism",title:"Major mechanisms and why benefit takes time",blocks:[
      flow("SSRIs and SNRIs", ["Transporter blockade raises synaptic monoamine","SSRIs inhibit SERT. SNRIs inhibit SERT and NET to differing degrees."],["Adaptation develops over repeated dosing","Changes in feedback receptors, intracellular signalling and plasticity are thought to contribute to improvement over weeks."],["Early adverse effects can precede benefit","Discuss expectations, assess adherence and suicidality, and review effect after an adequate trial."]),
      flow("Tricyclics and MAO inhibitors", ["Tricyclic antidepressants inhibit reuptake","SERT and NET inhibition increases transmitter availability. Off-target M1, H1 and α1 blockade contributes to adverse effects."],["MAO inhibitors decrease breakdown instead","Irreversible agents inhibit monoamine metabolism and interact with dietary tyramine and several drugs. Moclobemide is a reversible MAO-A inhibitor."],["Toxicity differs by class","TCAs block myocardial sodium channels in overdose. MAOIs can cause hypertensive crisis with tyramine or serotonin toxicity with serotonergic combinations."]),
      points("Distinct actions of newer or atypical agents","Mirtazapine blocks central α2 receptors to facilitate noradrenergic and serotonergic output, with 5-HT₂, 5-HT₃ and H1 blockade.","Bupropion inhibits noradrenaline and dopamine reuptake. Lower sexual adverse-effect burden can be useful, but seizure risk is dose-dependent.","Trazodone antagonizes 5-HT₂ receptors and weakly inhibits SERT. H1 and α1 effects contribute to sedation and orthostasis. Vortioxetine modulates serotonin receptors and SERT."),
    ]},
    {id:"drug-choice",title:"Uses, adverse effects and contraindications by class",blocks:[
      drugClass("Selective serotonin reuptake inhibitors",
        "SSRIs block the serotonin transporter, so more serotonin remains in the synapse.",
        "Transporter blockade starts early. Clinical benefit often takes weeks as neural signalling adapts."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Sertraline","Escitalopram","Fluoxetine","Paroxetine"],
          ["Depression and several anxiety disorders. Selected agents for OCD and PTSD.","Fluoxetine has a long half-life. Paroxetine has more discontinuation and antimuscarinic effects."],
          ["Nausea, diarrhoea, activation or sleep changes and sexual dysfunction.","Hyponatraemia and GI bleeding risk, especially with NSAIDs. Citalopram has dose-related QT effects."],
          ["Avoid with MAOIs and review serotonergic combinations. Check bleeding and hyponatraemia risks. Consider ECG when QT risk is relevant."]],
      ]),

      drugClass("Serotonin and noradrenaline reuptake inhibitors",
        "SNRIs block serotonin and noradrenaline reuptake.",
        "Venlafaxine has a greater noradrenergic effect at higher exposure."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Venlafaxine","Duloxetine"],
          ["Depression/anxiety. Duloxetine also treats selected neuropathic or chronic pain.","Venlafaxine becomes more noradrenergic at higher exposure."],
          ["Nausea, sweating, sexual effects, BP elevation and discontinuation symptoms."],
          ["Check BP with venlafaxine. Review hepatic and renal restrictions for duloxetine."]],
      ]),

      drugClass("Tricyclic antidepressants",
        "TCAs block serotonin and noradrenaline reuptake.",
        "M1, H1 and α1 blockade cause many adverse effects. In overdose, blockade of cardiac sodium channels can widen the QRS."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Amitriptyline","Imipramine","Clomipramine","Nortriptyline"],
          ["Depression in selected patients. Amitriptyline for selected neuropathic pain and migraine prevention. Clomipramine for selected OCD."],
          ["Dry mouth, constipation, urinary retention, sedation, orthostasis, weight gain and conduction effects.","Overdose: seizures, wide QRS, ventricular arrhythmias and shock."],
          ["Avoid in high overdose risk when safer alternatives exist. Review conduction disease, glaucoma and retention. Do not combine with MAOIs."]],
      ]),

      drugClass("Monoamine oxidase inhibitors",
        "MAO inhibitors slow breakdown of monoamines.",
        "Phenelzine and tranylcypromine act irreversibly. Moclobemide is a reversible MAO-A inhibitor."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        [["Phenelzine","Tranylcypromine","Moclobemide"],
          ["Selected resistant or atypical depression under specialist care.","Moclobemide is reversible and predominantly MAO-A selective."],
          ["Orthostasis, insomnia and sexual dysfunction.","Hypertensive reaction with tyramine or sympathomimetics. Serotonin toxicity with interacting drugs."],
          ["Follow drug-specific food restrictions and switching washouts. For fluoxetine to an MAOI, the US label generally requires at least 5 weeks."]],
      ]),

      drugClass("Mirtazapine",
        "α₂ receptor blockade increases noradrenergic and serotonergic output.",
        "Additional H1 blockade contributes to sedation and increased appetite."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Mirtazapine",
          ["Depression with problematic insomnia or low appetite in selected patients."],
          ["Sedation, increased appetite, weight gain and dry mouth."],
          ["Assess weight, falls and daytime sedation. Review additive CNS depressants."]],
      ]),

      drugClass("Bupropion",
        "Bupropion inhibits noradrenaline and dopamine reuptake.",
        "Its limited direct serotonergic action helps explain the lower burden of sexual adverse effects."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Bupropion",
          ["Depression and smoking cessation with appropriate formulations."],
          ["Insomnia, anxiety, hypertension and dose-related seizures."],
          ["Avoid in seizure disorder, eating disorders such as bulimia/anorexia, and abrupt alcohol or sedative withdrawal."]],
      ]),

      drugClass("Other serotonergic antidepressants",
        "Trazodone blocks 5-HT₂ receptors and weakly inhibits serotonin reuptake.",
        "Vortioxetine inhibits serotonin reuptake and modulates several serotonin receptors."),
      table(["Drug", "Uses", "Adverse effects", "Precautions"], [
        ["Trazodone",
          ["Depression in selected patients."],
          ["Sedation, orthostatic hypotension and rare priapism."],
          ["Assess falls and interactions. Priapism requires emergency assessment."]],
        ["Vortioxetine",
          ["Depression in selected adults."],
          ["Nausea and serotonergic adverse effects."],
          ["Review serotonergic interactions."]],
      ]),
    ]},
    {id:"safety",title:"Recognition and management of important adverse reactions",blocks:[
      table(["Presentation","Key clues","Action"],[
        ["Serotonin toxicity","Rapid onset after an interacting drug, dose increase or overdose. Clonus, hyperreflexia, agitation, sweating and hyperthermia.","Stop serotonergic agents, support airway/circulation and control agitation and temperature. Severe cases need ICU/toxicology. Treat complications and consider protocol-directed cyproheptadine."],
        ["TCA overdose","Antimuscarinic signs plus hypotension, seizures or wide QRS from sodium-channel blockade.","Immediate supportive care, ECG and toxicology. IV sodium bicarbonate is used for cardiotoxicity under emergency protocol."],
        ["Discontinuation syndrome","Dizziness, nausea, flu-like symptoms, insomnia, imbalance or electric-shock sensations after missed doses or rapid taper.","Taper gradually. Higher risk with short-half-life drugs such as paroxetine and venlafaxine. Distinguish from depressive relapse."],
        ["Activation or switch to mania","New reduced need for sleep, expansive mood or impulsivity, or worsening suicidality.","Screen for bipolar disorder before treatment. Urgent reassessment for mania or suicidal deterioration."],
      ]),
    ]},
    {id:"management",title:"Treatment and follow-up",blocks:[
      points("Antidepressant selection","Assess severity, prior response, bipolarity, suicide risk, interactions, pregnancy, sleep, pain and other comorbidities.","Consider psychological therapy and patient preference. SSRIs are common first options when medication is appropriate.","Arrange early follow-up, especially for younger adults or increased suicide risk. Review adverse effects and adequate dose/duration before switching.","Continue after remission for relapse prevention according to individualized risk. Use supervised taper and switching plans rather than abrupt cessation."),
    ]},
    {id:"revision",title:"Revision table",blocks:[table(["Exam point","Recall"],[
      ["Main transporter targets","SSRIs: SERT. SNRIs: SERT + NET. TCAs also block M1, H1 and α1."],
      ["Other drug mechanisms","Mirtazapine: α₂ blockade. Bupropion: noradrenaline/dopamine reuptake. MAOIs: less monoamine breakdown."],
      ["Treatment choice","Match symptoms and comorbidities, screen for bipolar illness, monitor early and taper gradually."],
      ["Emergencies","Serotonin toxicity: clonus and hyperreflexia. TCA cardiotoxicity: sodium-channel blockade and wide QRS, treat with bicarbonate per protocol."],
    ])]},
  ],
  sources:[textbook,charts,["NICE NG222, Depression in adults","https://www.nice.org.uk/guidance/ng222/chapter/Recommendations"],["NHS SPS, switching antidepressants","https://www.sps.nhs.uk/home/guidance/switching-antidepressants/"]],
};

export { antipsychotics, antidepressants };
