import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 46–47", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];
const acgHp = ["ACG, H. pylori treatment guideline highlights", "https://webfiles.gi.org/links/journals/ACG-Hpylori-Guidelines-Highlights-2024-FINAL.pdf"];

export const pepticUlcer = {
  title: "Peptic ulcer drugs",
  definition: ["Peptic ulcers are defects in the gastric or duodenal mucosa that extend into deeper tissue. H. pylori and NSAIDs are common causes. Treatment controls acid, addresses the cause and manages complications."],
  highlightTerms: ["parietal cell", "proton pump", "PPIs", "H₂ receptors", "cimetidine", "ranitidine", "sucralfate", "misoprostol"],
  sections: [
    { id: "acid", title: "How the parietal cell secretes acid", blocks: [
      flow("Three inputs converge on the proton pump",
        ["Histamine activates H₂ receptors", "Gs increases cAMP in the parietal cell."],
        ["ACh and gastrin increase calcium signalling", "M₃ and CCK₂ receptor signalling supports secretion. Gastrin also stimulates histamine release from enterochromaffin-like cells."],
        ["H⁺/K⁺ ATPase secretes hydrogen ions", "The apical pump is the final common step, so pump blockade suppresses acid stimulated by several pathways."]),
    ] },
    { id: "suppression", title: "Acid-suppressing drug classes", blocks: [
      ...drugProfile("Proton pump inhibitors", [
        "PPIs are acid-labile prodrugs, usually protected by enteric formulations. After absorption they concentrate in acidic parietal-cell canaliculi.",
        "Acid converts them to reactive intermediates that covalently inhibit active H⁺/K⁺ ATPase. Secretion recovers as functioning pumps are replaced.",
        "Most standard oral PPIs work best before meals so peak drug exposure overlaps with meal-activated pumps. Check the formulation.",
      ], [
        [["Omeprazole", "Esomeprazole", "Pantoprazole", "Lansoprazole", "Rabeprazole"], ["Heal many gastric and duodenal ulcers. Suppress acid in H. pylori regimens, and protect selected high-risk NSAID users.", "High-dose PPI follows endoscopic haemostasis in selected bleeding ulcers."], ["Headache, diarrhoea or abdominal discomfort. Rare interstitial nephritis and hypomagnesaemia. Longer use merits review of infection and nutrient risks."], ["Review the long-term indication. Avoid omeprazole or esomeprazole with clopidogrel when possible under relevant guidance."]],
      ]),
      { image: "/theory-notes/pharmacology/ppi-parietal-cell.webp", width: 1536, height: 1024, alt: "Parietal-cell proton pump and inhibition by an activated PPI.", labels: ["H⁺/K⁺ ATPase is on the apical membrane.", "Activated PPI blocks acid secretion at the final common step."], caption: "Proton pump inhibition reduces acid release regardless of the initiating secretory signal." },
      ...drugProfile("Histamine H₂ receptor antagonists", ["Competitive H₂ blockade lowers parietal-cell cAMP and reduces acid output, particularly basal and nocturnal secretion.", "Repeated exposure can produce tachyphylaxis. Renal clearance matters for several agents."], [
        ["Famotidine", "Selected acid-related conditions when an H₂ blocker is suitable.", "Headache and GI symptoms. Confusion or QT effects can occur with accumulation in susceptible patients.", "Adjust for renal impairment according to label."],
        ["Cimetidine", "Older H₂ blocker with ulcer and acid-suppression indications.", "CYP inhibition, gynaecomastia, sexual effects and confusion in susceptible patients.", "Review interactions such as warfarin or phenytoin. It can increase creatinine by reducing tubular secretion."],
        ["Ranitidine", "Textbook H₂ blocker with availability and formulations dependent on local regulation.", "Headache and GI effects. Less clinically important CYP and antiandrogen effects than cimetidine.", "Previous products were withdrawn over NDMA concerns. A reformulated US product was approved in 2025. Verify local availability."],
      ]),
      table(["Comparison","Cimetidine","Ranitidine"],[
        ["Clinical interactions","Inhibits several hepatic CYP enzymes.","Has much less CYP inhibition."],
        ["Endocrine effects","Antiandrogen effects may cause gynaecomastia or sexual dysfunction.","These effects are less prominent."],
        ["Practical use","Review interactions before selecting.","Verify local regulatory status and product."],
      ]),
      ...drugProfile("Potassium-competitive acid blockers", ["Vonoprazan competitively blocks the potassium-dependent step of the gastric proton pump.", "Acid suppression starts rapidly and it does not require the same acid-dependent activation as a PPI."], [
        ["Vonoprazan", "Selected acid-related and H. pylori indications where approved.", "GI symptoms and potential adverse effects related to strong acid suppression.", "Review indication-specific restrictions and interactions with drugs that require gastric acidity."],
      ]),
    ] },
    { id: "adjuncts", title: "Antacids and mucosal protection", blocks: [
      ...drugProfile("Antacids", ["Antacids neutralize acid already in the lumen and give short-term symptom relief."], [
        [["Magnesium hydroxide", "Aluminium hydroxide"], "Short-term symptom relief.", "Magnesium causes diarrhoea. Aluminium causes constipation and can lower phosphate.", "Avoid accumulation in significant renal impairment. Separate from interacting oral drugs."],
        [["Calcium carbonate", "Sodium bicarbonate"], "Selected occasional symptom relief.", "Calcium carbonate can cause hypercalcaemia and alkalosis with excessive use. Bicarbonate adds sodium and may cause alkalosis.", "Review kidney function, fluid status and total calcium or sodium intake."],
      ]),
      ...drugProfile("Ulcer surface protectants", ["In an acidic environment, sucralfate forms a coating over ulcer proteins.", "Bismuth protects the mucosal surface and has activity useful in combination H. pylori therapy."], [
        ["Sucralfate", "Selected ulcer or mucosal protection settings.", "Constipation and aluminium accumulation in severe kidney disease.", "Separate from other medicines whose absorption it reduces."],
        ["Bismuth compounds", "Part of bismuth quadruple therapy. Some formulations have symptomatic uses.", "Dark tongue and stool. Subsalicylate adds salicylate-related risks.", "Check formulation, salicylate contraindications and prolonged-use risk."],
      ]),
      ...drugProfile("Prostaglandin analogues", ["Misoprostol reduces acid secretion and supports mucus and bicarbonate defence lost with NSAID use."], [
        ["Misoprostol", "Prevention of NSAID ulcers in selected high-risk patients.", "Diarrhoea, cramping and uterine contractions.", "Avoid in pregnancy for the NSAID ulcer-prevention indication."],
      ]),
      ...drugProfile("Historical muscarinic antagonists", ["Pirenzepine reduces cholinergic stimulation of gastric secretion. Modern acid suppression has largely replaced this approach."], [
        ["Pirenzepine", "Historical antiulcer therapy in Tripathi’s classification.", "Dry mouth, blurred vision and urinary retention.", "Consider antimuscarinic risks, including glaucoma and retention."],
      ]),
    ] },
    { id: "treatment", title: "Treatment, endoscopy and follow-up", blocks: [
      points("Treat the cause", "Test for and eradicate H. pylori when present. Stop or reduce the NSAID where feasible and give acid suppression for healing. If NSAID exposure must continue, assess protective therapy.", "Gastric ulcers may need biopsy and follow-up endoscopy according to appearance, risk and local practice."),
      points("Complicated ulcer", "For bleeding, resuscitate and obtain urgent endoscopy. Active bleeding or a visible vessel can be treated with clips or thermal coaptation to close the vessel. Confirm haemostasis, avoid excess injury to the ulcer base and use high-dose PPI afterward when indicated.", "Recurrent bleeding may require repeat endoscopic treatment and escalation to embolization or surgery. Sudden severe pain with signs of perforation requires emergency surgical assessment."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["PPIs","Acid-activated prodrugs that irreversibly inhibit active H⁺/K⁺ ATPase."],
      ["H₂ blockers","Reduce histamine-stimulated cAMP. Cimetidine has more CYP interactions and endocrine effects."],
      ["Ulcer treatment","Suppress acid, eradicate H. pylori or address NSAIDs, and manage bleeding or perforation promptly."],
    ])] },
  ],
  sources: [tripathi, charts, acgHp, ["ACG Upper Gastrointestinal and Ulcer Bleeding guideline", "https://pubmed.ncbi.nlm.nih.gov/33929377/"], ["FDA, reformulated ranitidine approval", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-approves-reformulated-ranitidine-following-comprehensive-safety-review"]],
};

export const helicobacter = {
  title: "Anti-H. pylori therapy",
  definition: ["H. pylori eradication uses several medicines together. Acid suppression helps create conditions for antibiotic activity and ulcer healing. Regimen choice depends on resistance, prior antibiotic exposure and allergy."],
  highlightTerms: ["bismuth quadruple therapy", "tetracycline", "metronidazole", "amoxicillin", "clarithromycin", "test of cure"],
  sections: [
    { id: "principle", title: "Why treatment combines different agents", blocks: [
      flow("From diagnosis to confirmed eradication",
        ["Document active infection", "Use urea breath test, stool antigen or a biopsy-based test in the appropriate setting."],
        ["Suppress acid and use complementary antimicrobial mechanisms", "Combination therapy addresses persistence and reduces the chance that resistance to one component causes failure."],
        ["Confirm cure", "Symptoms can improve without eradication. Use an appropriate active-infection test after the treatment and medicine-free intervals."]),
    ] },
    { id: "components", title: "Actions and adverse effects of regimen components", blocks: [
      ...drugProfile("Acid suppressants", ["PPIs inhibit the gastric proton pump and vonoprazan blocks its potassium-dependent step. Higher intragastric pH supports treatment and ulcer healing."], [
        [["Omeprazole", "Esomeprazole", "Pantoprazole"], "Acid suppression in appropriate PPI-based regimens.", "Headache and GI upset. Omeprazole and esomeprazole can affect clopidogrel activation.", "Follow regimen frequency and hold acid suppression before a test of cure as directed."],
        ["Vonoprazan", "Selected approved combination regimens.", "GI symptoms and drug interactions related to acid suppression.", "Verify availability and the approved combination."],
      ]),
      ...drugProfile("Bismuth compounds", ["Bismuth protects the mucosa and has multiple local antimicrobial effects. It forms part of optimized quadruple therapy."], [
        [["Bismuth subcitrate", "Bismuth subsalicylate"], "Bismuth quadruple therapy with acid suppression, tetracycline and metronidazole.", "Dark stools or tongue. Subsalicylate adds salicylate toxicity and bleeding concerns.", "Select the exact salt and dose. Review aspirin allergy or salicylate restrictions when using subsalicylate."],
      ]),
      ...drugProfile("Beta-lactam antibiotic", ["Amoxicillin inhibits bacterial cell-wall cross-linking. It is included in several eradication combinations."], [
        ["Amoxicillin", "Selected dual, triple or rescue regimens.", "Diarrhoea, rash and severe immediate hypersensitivity in susceptible patients.", "Verify penicillin allergy and kidney function."],
      ]),
      ...drugProfile("Tetracycline antibiotic", ["Tetracycline blocks aminoacyl-tRNA access to the bacterial 30S ribosomal subunit."], [
        ["Tetracycline", "Preferred tetracycline component of optimized bismuth quadruple therapy.", "GI upset, oesophagitis and photosensitivity.", "Review age, pregnancy and renal suitability. Separate from iron, calcium and antacids. ACG does not recommend routine doxycycline substitution for this regimen."],
      ]),
      ...drugProfile("Nitroimidazoles", ["Reduction of the nitro group forms reactive products that damage bacterial DNA."], [
        [["Metronidazole", "Tinidazole"], "Metronidazole is standard in optimized bismuth quadruple therapy. Tinidazole appears in selected other regimens.", "Metallic taste, nausea and possible neuropathy with prolonged exposure.", "Review the product's alcohol warning and interactions such as warfarin."],
      ]),
      ...drugProfile("Susceptibility-guided macrolides", ["Clarithromycin binds the 50S ribosomal subunit and blocks bacterial protein synthesis. Resistance can develop through mutations affecting its binding site."], [
        ["Clarithromycin", "Susceptibility-confirmed regimen component.", "GI upset, dysgeusia, QT prolongation and CYP3A interactions.", "Review QT risk and interacting drugs, including some statins."],
      ]),
      ...drugProfile("Susceptibility-guided fluoroquinolones", ["Levofloxacin inhibits bacterial DNA gyrase and topoisomerase IV. Resistance limits empirical use."], [
        ["Levofloxacin", "Selected susceptibility-guided salvage therapy.", "Tendon injury, neuropathy, CNS effects, dysglycaemia and QT prolongation.", "Review renal dose, adverse-effect risks and prior fluoroquinolone exposure."],
      ]),
      ...drugProfile("Rifamycin rescue or alternative therapy", ["Rifabutin inhibits bacterial RNA polymerase. It can be paired with amoxicillin and acid suppression."], [
        ["Rifabutin", "Selected triple therapy according to previous treatment and availability.", "Cytopenias, uveitis, GI symptoms and orange body fluids.", "Review interactions, blood-count risk and relevant infection history."],
      ]),
    ] },
    { id: "regimens", title: "Regimen selection and test of cure", blocks: [
      table(["Clinical setting","Treatment approach"],[
        ["Susceptibility unknown in a treatment-naïve adult", ["ACG prefers optimized bismuth quadruple therapy for 14 days when appropriate.", "Example oral regimen: standard-dose PPI twice daily, bismuth subcitrate 120–300 mg or subsalicylate 300–524 mg four times daily, tetracycline 500 mg four times daily, and metronidazole 500 mg three or four times daily.", "Use the correct preparation and counsel on the schedule and interactions."]],
        ["Alternative in selected patients without penicillin allergy", ["Rifabutin triple therapy or vonoprazan–amoxicillin dual therapy may be appropriate according to local guidance and access. Use the approved regimen."]],
        ["Persistent infection", ["Review adherence, prior drugs and allergy first. Avoid repeating a failed combination without clinical reason.", "Consider optimized bismuth quadruple therapy if not previously used, or a suitable alternative such as rifabutin triple therapy after prior optimized bismuth treatment. Use susceptibility data when available."]],
        ["Confirm eradication", ["Use stool antigen, urea breath test or a suitable biopsy test at least 4 weeks after treatment.", "Hold PPIs or potassium-competitive acid blockers for 2 weeks and antibiotics and bismuth for 4 weeks before testing. Serology does not establish cure."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Optimized quadruple therapy","Acid suppression, bismuth, tetracycline and metronidazole for 14 days in suitable adults."],
      ["Resistance","Use clarithromycin or levofloxacin regimens only when susceptibility supports them under current ACG guidance."],
      ["Treatment response","Confirm cure with an active-infection test after the appropriate medicine-free intervals."],
    ])] },
  ],
  sources: [tripathi, charts, acgHp, ["ACG commentary on 2024 H. pylori recommendations", "https://gi.org/journals-publications/ebgi/schoenfeld_sep2024/"]],
};

export const antiemetics = {
  title: "Antiemetics",
  definition: ["Antiemetics reduce nausea and vomiting by interrupting sensory input to the brainstem or modifying emetic signalling. Drug choice depends on the cause, timing and dominant receptor pathway."],
  highlightTerms: ["5-HT₃", "NK₁", "area postrema", "vagal afferent", "ondansetron", "metoclopramide", "QT"],
  sections: [
    { id: "pathways", title: "Pathways that trigger vomiting", blocks: [
      flow("Match the receptor to the trigger",
        ["Gut irritation or cytotoxic therapy", "Enterochromaffin cells release serotonin onto vagal afferents. 5-HT₃ signalling reaches the brainstem."],
        ["Blood-borne agents and vestibular input", "The area postrema detects circulating substances. Vestibular pathways depend strongly on histamine and muscarinic signalling."],
        ["Central integration and substance P", "Brainstem networks organize vomiting. NK₁ signalling contributes to chemotherapy-associated emesis, including the delayed phase."]),
    ] },
    { id: "classes", title: "Major antiemetic classes", blocks: [
      ...drugProfile("5-HT₃ receptor antagonists", ["These drugs block ligand-gated 5-HT₃ channels on vagal afferents and at central sites.", "Blocking the serotonin signal is especially useful in acute chemotherapy-related and postoperative nausea and vomiting.", "Palonosetron has a longer half-life and is used in selected chemotherapy regimens."], [
        ["Ondansetron", "Selected prophylaxis or treatment of chemotherapy- or postoperative-associated nausea and vomiting.", "Headache, constipation and dose-dependent QT prolongation.", "Review congenital long QT, electrolytes and interacting drugs. Avoid with apomorphine."],
        [["Granisetron", "Palonosetron"], "Selected oncology antiemetic regimens. Choice depends on timing, combination and formulation.", "Headache and constipation. The extent of QT risk differs by drug.", "Follow route-specific dosing and do not assume formulations are interchangeable."],
      ]),
      { image: "/theory-notes/pharmacology/antiemetic-vagal-pathway.webp", width: 1752, height: 897, alt: "Intestinal enterochromaffin cell and serotonin signalling through a vagal 5-HT3 receptor to the brainstem.", labels: ["Enterochromaffin cells release serotonin.", "5-HT₃ receptors on vagal afferents relay the signal to the brainstem."], caption: "A 5-HT₃ antagonist interrupts the serotonin signal on the vagal pathway." },
      ...drugProfile("D₂ antagonists and prokinetics", ["D₂ inhibition at the area postrema reduces emetic signalling.", "Metoclopramide also stimulates 5-HT₄ receptors and improves upper GI propulsion. Domperidone has less CNS penetration."], [
        ["Metoclopramide", "Selected gastroparesis, migraine-related nausea or other short-term indications.", "Akathisia, acute dystonia, drowsiness, prolactin elevation and tardive dyskinesia with cumulative exposure.", "Avoid mechanical obstruction, Parkinson disease and previous tardive dyskinesia. Follow renal and duration restrictions."],
        ["Domperidone", "Selected nausea or motility indications where approved.", "QT prolongation, ventricular arrhythmia risk and prolactin elevation.", "Avoid significant QT risk and potent interacting drugs. Use local label limits."],
        [["Prochlorperazine", "Droperidol"], "Selected acute or postoperative nausea settings according to the agent.", "Dystonia, akathisia, sedation, hypotension and possible QT prolongation.", "Review QT, Parkinson disease and additive CNS depression. Follow monitoring protocol."],
      ]),
      ...drugProfile("H₁ antihistamines", ["Central H₁ blockade reduces vestibular input to the brainstem. Many older H₁ drugs also have antimuscarinic activity."], [
        [["Dimenhydrinate", "Meclizine", "Promethazine"], "Motion sickness and other selected vestibular indications. Pregnancy options depend on the specific agent and protocol.", "Sedation, dry mouth, blurred vision and urinary retention.", "Avoid additive sedation and use age-specific restrictions. Promethazine has serious respiratory risk in very young children."],
      ]),
      ...drugProfile("Muscarinic antagonists", ["Hyoscine (scopolamine) reduces cholinergic vestibular signalling before it reaches brainstem emetic circuits."], [
        ["Hyoscine", "Prevention of motion sickness. Selected postoperative prophylaxis using appropriate formulations.", "Dry mouth, blurred vision, urinary retention and confusion.", "Review narrow-angle glaucoma, retention and cognitive risk."],
      ]),
      ...drugProfile("NK₁ receptor antagonists", ["These agents block substance P signalling in central emetic pathways.", "Use them with antiemetics acting at other receptors to cover both acute and delayed chemotherapy-related emesis."], [
        [["Aprepitant", "Fosaprepitant", "Netupitant"], "Prophylaxis in selected moderately or highly emetogenic regimens.", "Fatigue, hiccups, GI effects and infusion reactions with some IV formulations.", "Review CYP interactions, dexamethasone dose adjustments and product-specific contraceptive advice."],
      ]),
      ...drugProfile("Glucocorticoid adjunct", ["Dexamethasone improves combination prophylaxis. Its antiemetic mechanism is incompletely defined."], [
        ["Dexamethasone", "Part of selected chemotherapy and postoperative prophylaxis.", "Hyperglycaemia, insomnia and mood effects.", "Adjust for regimen and NK₁ interactions."],
      ]),
      ...drugProfile("Multireceptor antagonist adjunct", ["Olanzapine blocks several receptors, including dopamine and serotonin receptors involved in emetic signalling."], [
        ["Olanzapine", "Selected prophylaxis for highly emetogenic chemotherapy and breakthrough symptoms.", "Somnolence, dizziness and metabolic adverse effects.", "Review sedation, falls and diabetes risk."],
      ]),
      ...drugProfile("Benzodiazepine adjunct", ["Lorazepam enhances GABA-A signalling and reduces the anxiety component of conditioned, anticipatory symptoms."], [
        ["Lorazepam", "Selected anticipatory chemotherapy-related symptoms.", "Sedation, falls and dependence with repeated exposure.", "Review opioid or alcohol use. Use as an adjunct."],
      ]),
      ...drugProfile("Cannabinoid adjuncts", ["Dronabinol and nabilone act at cannabinoid receptors. Central CB₁ activity contributes to the antiemetic effect."], [
        [["Dronabinol", "Nabilone"], "Selected refractory chemotherapy nausea where available.", "Dizziness, dysphoria, sedation and orthostasis.", "Review psychiatric history and CNS depressants."],
      ]),
    ] },
    { id: "selection", title: "Treatment by clinical setting", blocks: [
      table(["Setting","Approach"],[
        ["Highly emetogenic chemotherapy","A 5-HT₃ antagonist, NK₁ antagonist, dexamethasone and olanzapine are used in many high-risk regimens. Timing and doses depend on the chemotherapy protocol."],
        ["Postoperative nausea","Use risk-based prevention with drugs from different classes. Rescue with a different class where appropriate."],
        ["Motion sickness","Use an appropriate H₁ blocker or hyoscine before exposure. Discuss sedation and antimuscarinic effects."],
        ["Pregnancy-related nausea","Assess severity and hydration. Doxylamine–pyridoxine is a common first-line option where available. Follow obstetric guidance for further treatment."],
        ["Persistent vomiting or red flags","Assess dehydration, obstruction, neurological causes and drug toxicity. Correct electrolytes and treat the cause."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["5-HT₃ antagonists","Block serotonin signalling from gut vagal afferents and central sites. Review QT risks with ondansetron."],
      ["Other targets","D₂ for area postrema and some prokinetic effects. H₁ and muscarinic for vestibular input. NK₁ for substance P."],
      ["Treatment","Choose by cause and timing. Use multimodal prophylaxis for selected high-risk chemotherapy or surgery."],
    ])] },
  ],
  sources: [tripathi, charts, ["MASCC/ESMO antiemetic guideline update", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10937211/"], ["FDA, ondansetron QT risk", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-new-information-regarding-qt-prolongation-ondansetron-zofran"]],
};
