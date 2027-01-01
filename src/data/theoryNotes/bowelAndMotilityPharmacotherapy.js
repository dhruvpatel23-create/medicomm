import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology and Pharmacological Classification of Drugs with Doses and Preparations, gastrointestinal drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

export const prokinetics = {
  title: "Prokinetic drugs",
  definition: ["Prokinetics improve coordinated propulsive gastrointestinal motility. Upper gut agents improve gastric emptying, while selective 5-HT₄ agents can also promote colonic transit."],
  highlightTerms: ["D₂", "5-HT₄", "acetylcholine", "metoclopramide", "domperidone", "gastroparesis", "motilin"],
  sections: [
    { id: "mechanism", title: "How prokinetics improve emptying", blocks: [
      flow("Enteric cholinergic signalling",
        ["Release the brake", "D₂ blockade relieves dopamine-mediated inhibition of acetylcholine release. 5-HT₄ stimulation promotes acetylcholine release."],
        ["Improve coordination", "More cholinergic drive supports antral contractions and coordinated entry of contents into the duodenum."],
        ["Improve transit", "Gastric emptying can improve. Antiemetic action also depends on access to the area postrema."]),
    ] },
    { id: "classes", title: "Drug classes and clinical roles", blocks: [
      ...drugProfile("D₂ antagonists", [
        "Metoclopramide also stimulates 5-HT₄ receptors. At higher concentrations it antagonizes 5-HT₃ receptors.",
        "Domperidone acts predominantly outside the blood–brain barrier. The area postrema is accessible, so it can still suppress vomiting.",
        "Itopride combines peripheral D₂ blockade with acetylcholinesterase inhibition.",
      ], [
        ["Metoclopramide", "Selected symptomatic gastroparesis and short-term antiemetic use.", ["Acute dystonia, akathisia and parkinsonism.", "Tardive dyskinesia risk rises with cumulative exposure. Prolactin can rise."], "Avoid with obstruction, bleeding or perforation, prior tardive dyskinesia or epilepsy. Review renal function and dopamine-blocking drugs."],
        ["Domperidone", "Selected indications where authorized. Approval and gastroparesis access vary by jurisdiction.", ["QT prolongation and ventricular arrhythmias.", "Hyperprolactinaemia. Extrapyramidal effects are less common."], "Review QT, electrolytes, cardiac disease, other QT drugs and potent CYP3A4 inhibitors."],
        ["Itopride", "Selected functional dyspepsia where licensed.", "Diarrhoea, cramps and possible prolactin elevation.", "Avoid where increased motility would be dangerous."],
      ]),
      ...drugProfile("5-HT₄ receptor agonists", ["Increase acetylcholine release from enteric neurons. Therapeutic use depends on whether the main target is the upper gut or colon."], [
        ["Mosapride", "Selected upper GI motility symptoms where authorized.", "Diarrhoea, abdominal pain and headache.", "Check local indications and drug interactions."],
        ["Prucalopride", "Chronic idiopathic constipation after inadequate response to over-the-counter options.", "Headache, nausea, abdominal pain and diarrhoea.", "Review severe renal impairment, obstruction and new mood symptoms."],
        ["Cisapride", "Historical upper gut prokinetic.", "QT prolongation and torsades de pointes.", "Withdrawn or tightly restricted in many settings. CYP3A4 inhibition increases exposure."],
      ]),
      ...drugProfile("Motilin receptor agonists", ["Erythromycin stimulates motilin receptors on enteric smooth muscle and promotes strong antral contractions.", "Tachyphylaxis limits sustained benefit."], [
        ["Erythromycin", "Selected short-term use in gastroparesis.", "Cramps, diarrhoea, QT prolongation and antimicrobial selection pressure.", "Review interacting drugs and use time-limited therapy."],
      ]),
      table(["Feature", "Metoclopramide", "Domperidone"], [
        ["Receptors", ["D₂ blockade and 5-HT₄ agonism. Additional 5-HT₃ blockade at higher concentrations."], ["Predominantly peripheral D₂ blockade."]],
        ["Access and routes", ["Crosses the blood–brain barrier. Oral and injectable products are available."], ["Limited brain penetration. Typically given orally where licensed."]],
        ["Main adverse effects", ["Acute dystonia, akathisia and tardive dyskinesia. Prolactin may rise."], ["QT prolongation and arrhythmia risk. Prolactin may rise."]],
        ["Clinical distinction", ["Often chosen for short courses in symptomatic gastroparesis when appropriate."], ["Use depends on local approval. Check cardiac and interaction risks before prescribing."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Metoclopramide vs domperidone", ["Both block D₂. Metoclopramide adds 5-HT₄ agonism and has more CNS motor adverse effects.", "Domperidone has limited brain penetration. Screen for cardiac and QT risk."]],
      ["Treatment", ["Exclude obstruction, review drugs that delay emptying and confirm gastroparesis where indicated.", "Use dietary measures, address glucose control where relevant, then select suitable drug therapy.", "For metoclopramide, reassess early and generally avoid use beyond 12 weeks according to U.S. labelling."]],
    ])] },
  ],
  sources: [tripathi, ["AGA gastroparesis guideline", "https://els-jbs-prod-cdn.jbs.elsevierhealth.com/article/S0016-5085%2825%2905857-3/abstract"], ["DailyMed metoclopramide prescribing information", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c143e210-4ce7-44e5-b1e2-bf0e6bfde485"]],
};

export const antidiarrheals = {
  title: "Antidiarrheal drugs and ORS",
  definition: ["Antidiarrhoeal drugs reduce stool frequency, volume or urgency. Oral rehydration solution (ORS) replaces water and electrolytes and is the main treatment for dehydration from acute diarrhoea."],
  highlightTerms: ["ORS", "SGLT1", "loperamide", "racecadotril", "dehydration", "245 mOsm/L"],
  sections: [
    { id: "rehydration", title: "Oral rehydration solution", blocks: [
      flow("Why glucose and sodium are given together",
        ["SGLT1 remains functional", "Intestinal secretion in many diarrhoeal illnesses leaves apical sodium–glucose transport available."],
        ["Sodium and glucose enter together", "Basolateral Na⁺/K⁺-ATPase maintains the sodium gradient. Glucose leaves through GLUT2."],
        ["Water follows absorbed solute", "Net water absorption replaces ongoing losses even while diarrhoea continues."]),
      { image: "/theory-notes/pharmacology/ors-sglt1.webp", width: 1752, height: 897, alt: "Intestinal sodium and glucose absorption through SGLT1 and water movement during oral rehydration.", labels: ["Apical SGLT1 brings sodium and glucose into the enterocyte.", "Basolateral Na⁺/K⁺-ATPase and GLUT2 support net solute absorption.", "Water follows the absorbed solute towards the circulation."], caption: "The sodium–glucose transport pathway allows ORS to work during secretory diarrhoea." },
      table(["WHO low-osmolarity ORS component", "Amount per litre"], [
        ["Glucose, anhydrous", "13.5 g"], ["Sodium chloride", "2.6 g"], ["Potassium chloride", "1.5 g"], ["Trisodium citrate dihydrate", "2.9 g"],
        ["Final concentrations", ["Na⁺ 75, K⁺ 20, Cl⁻ 65, citrate 10 and glucose 75 mmol/L.", "Total osmolarity 245 mOsm/L."]],
      ]),
      points("Practical administration", "Dissolve the entire sachet in the exact safe-water volume on its label. Use within 24 hours.", "Give frequent small sips and replace ongoing losses. Continue breastfeeding and age-appropriate feeding.", "Severe dehydration, shock or inability to rehydrate orally requires urgent assessment and appropriate IV fluids. Children with severe acute malnutrition need a dedicated protocol."),
    ] },
    { id: "classes", title: "Symptomatic drugs and selective adjuncts", blocks: [
      ...drugProfile("Opioid antimotility agents", ["Activate intestinal opioid receptors, slow propulsive transit and allow more time for fluid absorption."], [
        ["Loperamide", "Short-term symptom relief in suitable adults with uncomplicated watery diarrhoea.", "Constipation, ileus and serious ventricular arrhythmias with misuse or overdose.", "Avoid with bloody stools, high fever, suspected invasive infection, C. difficile or acute severe colitis."],
        [["Diphenoxylate with atropine", "Codeine (historical or specialist use)"], "Selected symptomatic use. Atropine discourages excessive diphenoxylate intake.", "Sedation, respiratory depression, dependence and anticholinergic effects.", "Review age restrictions and avoid in invasive diarrhoea."],
      ]),
      ...drugProfile("Antisecretory agents", ["Racecadotril inhibits enkephalinase and reduces intestinal secretion. Bismuth has antisecretory and local antimicrobial actions. Somatostatin analogues inhibit several secretory signals."], [
        ["Racecadotril", "Adjunct to ORS where licensed.", "Headache, rash and uncommon angioedema.", "Review concurrent ACE inhibitors and local paediatric guidance."],
        ["Bismuth subsalicylate", "Selected mild acute or travellers’ diarrhoea.", "Dark tongue or stools, constipation and salicylate toxicity with excessive exposure.", "Avoid with salicylate allergy. Review bleeding risk and paediatric restrictions."],
        ["Octreotide", "Specialist treatment of selected severe secretory diarrhoeas, such as VIPoma.", "Gallstones, glucose disturbance and GI effects.", "Monitor with prolonged therapy."],
      ]),
      ...drugProfile("Adsorbents and bulking agents", ["Bind water or increase stool consistency. Effect on clinically important acute diarrhoea outcomes is limited."], [
        [["Ispaghula", "Kaolin", "Pectin"], "Ispaghula may help stool consistency in selected settings. Kaolin and pectin are historical examples.", "Bloating, constipation and interference with oral drug absorption.", "Prioritize ORS. Check obstruction risk with fibre."],
      ]),
      ...drugProfile("Probiotics and zinc adjuncts", ["Probiotic effects depend on strain and setting. Zinc supports epithelial recovery in paediatric diarrhoea programmes."], [
        [["Lactobacillus strains", "Saccharomyces boulardii"], "Selected formulations where local guidance supports use.", "Bloating. Rare invasive infection in high-risk patients.", "Avoid routine use in severely immunocompromised or critically ill patients."],
        ["Oral zinc", "Adjunct for eligible children under local paediatric or public-health protocols.", "Nausea and vomiting.", "Use the current local age, dose and duration guidance."],
      ]),
      ...drugProfile("Pathogen-directed antimicrobials", ["Most acute watery episodes resolve with supportive care. Antibiotic selection depends on severity, organism and resistance."], [
        ["Azithromycin", "Selected severe bacterial travellers’ diarrhoea or other susceptible infections under local guidance.", "GI upset and QT prolongation.", "Review recent travel, fever, dysentery and susceptibility."],
        ["Rifaximin", "Selected non-invasive travellers’ diarrhoea indications.", "Nausea, abdominal discomfort and uncommon hypersensitivity.", "Avoid when fever, blood in stools or invasive pathogens are suspected."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["ORS principle", "SGLT1 absorbs sodium and glucose. Water follows absorbed solute."],
      ["Treatment", ["Assess dehydration and red flags. Start ORS in appropriate patients and continue feeding.", "Escalate severe dehydration or failed oral therapy. Use symptomatic agents only when appropriate.", "Base antimicrobial use on clinical indication and likely or confirmed pathogen."]],
    ])] },
  ],
  sources: [tripathi, ["WHO treatment of diarrhoea and low-osmolarity ORS", "https://pmnch.who.int/resources/publications/i/item/the-treatment-of-diarrhoea"], ["WHO paediatric pneumonia and diarrhoea guideline", "https://iris.who.int/bitstream/handle/10665/380059/9789240103412-eng.pdf"], ["IDSA infectious diarrhoea guideline", "https://www.idsociety.org/practice-guideline/infectious-diarrhea/"]],
};

export const ibdAndConstipation = {
  title: "Drugs for IBD and constipation",
  definition: ["Inflammatory bowel disease treatment aims to induce and maintain remission. Constipation medicines improve stool hydration, consistency or movement, according to the underlying problem."],
  highlightTerms: ["5-ASA", "budesonide", "anti-TNF", "vedolizumab", "polyethylene glycol", "prucalopride", "linaclotide"],
  sections: [
    { id: "ibd", title: "Inflammatory bowel disease", blocks: [
      ...drugProfile("Aminosalicylates (5-ASA)", ["Mesalazine acts locally on colonic mucosa and reduces inflammatory mediator signalling.", "Bacterial cleavage of sulfasalazine releases 5-ASA and sulfapyridine. Olsalazine and balsalazide also deliver 5-ASA to the colon."], [
        [["Mesalazine", "Olsalazine", "Balsalazide"], "Mild to moderate ulcerative colitis. Use rectal delivery for distal disease and oral therapy for more extensive disease as appropriate.", "Headache, GI symptoms and rare interstitial nephritis. Olsalazine may cause diarrhoea.", "Check renal function. Choice depends on site and formulation. Routine efficacy in Crohn disease is limited."],
        ["Sulfasalazine", "Selected ulcerative colitis and patients with associated peripheral arthritis.", "Rash, GI upset, reversible oligospermia, folate depletion and cytopenias.", "Review sulfonamide reactions and monitor CBC, liver and renal function."],
      ]),
      ...drugProfile("Glucocorticoids", ["Suppress transcription of inflammatory mediators for rapid induction.", "Budesonide undergoes extensive first-pass metabolism. Formulation determines the intestinal site reached."], [
        [["Prednisolone", "Hydrocortisone IV"], "Systemic induction. IV glucocorticoids are used in hospitalized acute severe ulcerative colitis.", "Hyperglycaemia, infection, mood changes and cumulative osteoporosis.", "Assess infection and plan tapering. Use a separate maintenance strategy."],
        ["Budesonide", "Selected induction in mild ileocaecal Crohn disease or ulcerative colitis according to formulation.", "Adrenal suppression and steroid effects can still occur.", "Select the formulation for the involved segment."],
      ]),
      ...drugProfile("Thiopurines", ["Azathioprine is converted to mercaptopurine. Thioguanine metabolites inhibit nucleotide metabolism and lymphocyte activity. Onset is slow."], [
        [["Azathioprine", "Mercaptopurine"], "Selected maintenance or combination therapy.", "Myelosuppression, pancreatitis, hepatotoxicity, infection and increased risk of some malignancies.", "Check TPMT and NUDT15 as appropriate. Continue CBC and liver monitoring. Review allopurinol interaction."],
      ]),
      ...drugProfile("Methotrexate", ["At anti-inflammatory doses it modulates folate-dependent pathways and increases extracellular adenosine."], [
        ["Methotrexate", "Selected Crohn disease treatment or steroid-sparing strategy. Use according to specialist protocol.", "Mucositis, marrow suppression, hepatotoxicity and rare pneumonitis.", "Weekly schedules for this indication. Avoid in pregnancy. Review renal function and folate supplementation."],
      ]),
      ...drugProfile("Calcineurin inhibitors", ["Cyclosporine inhibits calcineurin-dependent T-cell activation and reduces IL-2 signalling."], [
        ["Cyclosporine", "Specialist rescue option for steroid-refractory acute severe ulcerative colitis.", "Nephrotoxicity, hypertension, tremor and infection.", "Monitor drug levels, kidneys and interactions. Plan a bridge to maintenance therapy."],
      ]),
      ...drugProfile("Anti-TNF biologics", ["Neutralize TNF-driven inflammatory signalling and reduce leucocyte activation."], [
        [["Infliximab", "Adalimumab"], "Moderate to severe disease. Infliximab also has a role in selected fistulizing Crohn disease and acute severe ulcerative colitis rescue.", "Infection, infusion or injection reactions and immunogenic loss of response.", "Screen for TB and hepatitis B, review heart failure and immunization status."],
      ]),
      ...drugProfile("Anti-integrin biologics", ["Vedolizumab blocks α₄β₇-mediated lymphocyte trafficking into gut mucosa."], [
        ["Vedolizumab", "Moderate to severe ulcerative colitis or Crohn disease.", "Infusion reactions, headache and infections.", "Review active infection and response over time."],
      ]),
      ...drugProfile("Interleukin-targeted biologics", ["Ustekinumab blocks the shared IL-12/23 p40 subunit. Selective anti-IL-23 drugs block p19."], [
        ["Ustekinumab", "Selected moderate to severe ulcerative colitis and Crohn disease.", "Infections, headache and injection reactions.", "Evaluate infections and immunization before starting."],
        [["Risankizumab", "Mirikizumab"], "Selected disease according to the approved indication.", "Infections, hypersensitivity and possible liver enzyme changes.", "Review drug-specific baseline monitoring."],
      ]),
      ...drugProfile("JAK inhibitors", ["Block intracellular cytokine signalling. They can act more quickly than traditional immunomodulators."], [
        [["Tofacitinib", "Upadacitinib"], "Selected moderate to severe IBD depending on drug and local authorization.", "Zoster and other serious infections, blood count changes and warnings for thrombosis, cardiovascular events and malignancy.", "Assess infection, cardiovascular and thrombosis risks. Review vaccines and monitoring."],
      ]),
      ...drugProfile("S1P receptor modulators", ["Reduce lymphocyte egress from lymphoid tissue and lower intestinal inflammatory trafficking."], [
        [["Ozanimod", "Etrasimod"], "Selected moderate to severe ulcerative colitis.", "Bradycardia, liver enzyme elevation, infection and macular oedema.", "Review cardiac history, interactions, eye risk and immunization."],
      ]),
      points("Acute severe ulcerative colitis", "Admit, check for infection and assess complications. Give IV corticosteroids if appropriate.", "Assess response early and involve colorectal surgery alongside medical rescue planning."),
      flow("Urgent abdominal colectomy with end ileostomy",
        ["Identify the indication", "Perforation, uncontrolled haemorrhage, toxic megacolon or medically refractory severe disease may require urgent surgery."],
        ["Remove the diseased colon", "Mobilize and remove the colon, protecting the ureters, duodenum and blood supply to the terminal ileum. Retain a defunctioned rectal stump in the usual staged approach."],
        ["Construct a viable end ileostomy", "Confirm the stoma is perfused and tension-free. Monitor for stump leak, sepsis and high-output fluid losses. Plan later rectal surveillance or definitive surgery."]),
    ] },
    { id: "constipation", title: "Laxatives and constipation drugs", blocks: [
      ...drugProfile("Bulk-forming agents", ["Hydrophilic fibre retains water, increases stool volume and supports propulsive reflexes."], [
        [["Psyllium or ispaghula", "Methylcellulose", "Bran"], "Mild chronic constipation with adequate hydration.", "Gas, bloating and impaction if taken with inadequate fluid.", "Avoid in bowel obstruction or significant swallowing problems."],
      ]),
      ...drugProfile("Stool softeners and lubricants", ["Docusate lowers surface tension. Liquid paraffin lubricates and reduces stool water loss."], [
        ["Docusate", "Selected situations where a soft stool is desired. Evidence for chronic constipation is limited.", "Cramps and loose stools.", "Avoid combining with mineral oil."],
        ["Liquid paraffin", "Limited role as a lubricant.", "Anal leakage and aspiration-related lipoid pneumonia.", "Avoid in high aspiration risk and avoid prolonged use."],
      ]),
      ...drugProfile("Osmotic laxatives", ["Poorly absorbed solute draws water into the lumen. Lactulose also undergoes bacterial fermentation."], [
        ["Polyethylene glycol (PEG)", "Common first-line osmotic choice for chronic constipation.", "Bloating, loose stools or nausea.", "Bowel-preparation and regular constipation products have distinct instructions."],
        ["Lactulose", "Constipation and selected hepatic encephalopathy treatment.", "Gas, cramps and diarrhoea.", "Review hydration and excessive stool losses."],
        [["Magnesium salts", "Sodium phosphate"], "Selected products for evacuation or other labelled indications.", "Electrolyte disturbance, dehydration and kidney injury. Magnesium accumulates in renal impairment.", "Avoid inappropriate use in renal dysfunction and frail or dehydrated patients."],
      ]),
      ...drugProfile("Stimulant laxatives", ["Stimulate colonic propulsion and increase luminal fluid. Bacterial activation is important for sodium picosulfate and senna."], [
        [["Bisacodyl", "Sodium picosulfate", "Senna"], "Short-term or rescue treatment. Ongoing use can be individualized.", "Cramping, diarrhoea and electrolyte depletion with excessive use.", "Exclude obstruction and review persistent symptoms."],
        [["Phenolphthalein", "Cascara", "Castor oil"], "Historical or limited-use textbook examples.", "Cramping, diarrhoea and agent-specific safety concerns.", "Choose current agents with suitable efficacy and safety data."],
      ]),
      ...drugProfile("Intestinal secretagogues", ["Lubiprostone promotes chloride-rich secretion. Linaclotide and plecanatide activate GC-C, increasing cGMP and CFTR-mediated secretion."], [
        [["Lubiprostone", "Linaclotide", "Plecanatide"], "Selected chronic idiopathic constipation after inadequate response to simpler agents. Some also have IBS-C indications.", "Diarrhoea. Lubiprostone often causes nausea.", "Avoid in mechanical obstruction. Check product-specific age restrictions."],
      ]),
      ...drugProfile("Selective 5-HT₄ agonists", ["Increase enteric cholinergic signalling and promote colonic propulsive contractions."], [
        ["Prucalopride", "Chronic idiopathic constipation after inadequate response to over-the-counter options.", "Headache, nausea and diarrhoea.", "Review renal function and new mood symptoms."],
      ]),
      ...drugProfile("Peripheral opioid antagonists", ["Block peripheral gut μ receptors and address opioid-induced slowing of transit."], [
        [["Naloxegol", "Naldemedine", "Methylnaltrexone"], "Laxative-refractory opioid-induced constipation in selected patients.", "Abdominal pain, diarrhoea and occasional withdrawal symptoms.", "Avoid in known or suspected obstruction. Review perforation risk and interactions."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["IBD treatment", ["Match induction to severity and site. Use 5-ASA mainly in mild to moderate ulcerative colitis.", "Use steroids for induction with a separate maintenance plan. Escalate to advanced therapies where indicated.", "Severe hospitalized colitis needs early rescue and surgical assessment."]],
      ["Constipation treatment", ["Check secondary causes, red flags and defecatory dysfunction. Trial fibre or PEG in appropriate patients.", "Use rescue stimulants or prescription agents as indicated. For pelvic floor dyssynergia consider biofeedback."]],
    ])] },
  ],
  sources: [tripathi, ["AGA living guideline for moderate to severe ulcerative colitis", "https://www.cghjournal.org/article/S0016-5085%2824%2905563-X/fulltext"], ["ASCRS surgical guideline for ulcerative colitis", "https://www.ascrsu.com/ascrs/view/ASCRS-Evidence-Based-Guidelines-and-Expert-Consensus/3982033/all/Surgical_Management_of_Ulcerative_Colitis__2026_"], ["AGA–ACG guideline for chronic idiopathic constipation", "https://els-jbs-prod-cdn.jbs.elsevierhealth.com/article/S0016-5085%2823%2900513-9/fulltext"]],
};
