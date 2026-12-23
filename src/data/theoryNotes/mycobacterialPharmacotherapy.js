import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology and Pharmacological Classification of Drugs with Doses and Preparations, antitubercular and antileprosy drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];
const nlep = ["India DGHS National Leprosy Eradication Programme", "https://www.dghs.mohfw.gov.in/nlep.php"];

export const tuberculosisDrugs = {
  title: "Antitubercular drugs",
  definition: ["Antitubercular drugs treat active tuberculosis in combinations chosen by susceptibility, exposure and disease site. Combination therapy targets bacilli in different metabolic states and suppresses selection of resistance."],
  highlightTerms: ["isoniazid", "rifampicin", "pyrazinamide", "ethambutol", "BPaLM", "pyridoxine", "optic neuritis"],
  sections: [
    { id: "first-line", title: "First-line oral drugs", blocks: [
      { image: "/theory-notes/pharmacology/tb-first-line-targets.webp", width: 1536, height: 1024, alt: "Four first-line TB drugs and their distinct actions on mycolic acid, RNA polymerase, bacilli in acidic environments and arabinogalactan.", labels: ["H — isoniazid reduces mycolic acid synthesis.", "R — rifampicin inhibits RNA polymerase.", "Z — pyrazinamide contributes activity under acidic conditions.", "E — ethambutol blocks arabinogalactan assembly."], caption: "The four letters identify the core drugs in a standard intensive phase for susceptible TB." },
      ...drugProfile("Isoniazid (H)", ["A prodrug activated by mycobacterial KatG. The active adduct inhibits InhA and reduces mycolic acid synthesis.", "It kills rapidly growing bacilli and provides early bactericidal activity.", "NAT2 acetylator status affects metabolism. Pyridoxine depletion contributes to neuropathy."], [
        ["Isoniazid", "Core drug in susceptible active TB regimens and selected preventive therapy.", ["Hepatitis, peripheral neuropathy and rare seizures.", "Drug-induced lupus is uncommon."], "Assess liver risk and interacting drugs. Give pyridoxine where indicated, including patients at increased neuropathy risk."],
      ]),
      ...drugProfile("Rifamycins (R and alternatives)", ["Bind mycobacterial DNA-dependent RNA polymerase and inhibit transcription. Rifampicin has important sterilizing activity.", "Rifampicin induces several drug-metabolizing pathways. Rifabutin generally induces less."], [
        ["Rifampicin", "Key drug in susceptible TB and selected preventive regimens.", "Orange body fluids, hepatitis and occasional thrombocytopenia. Intermittent exposure may provoke flu-like reactions.", "Check antiretrovirals, anticoagulants and hormonal contraceptives."],
        ["Rifabutin", "Selected alternative when drug interactions make rifampicin unsuitable.", "Uveitis, cytopenias and liver effects.", "Adjust and monitor with interacting therapies."],
        ["Rifapentine", "Selected shorter active TB or preventive regimens, depending on eligibility and local programme.", "Hepatitis, hypersensitivity and important interactions.", "Use only the protocol appropriate to active disease or prevention."],
      ]),
      ...drugProfile("Pyrazinamide (Z)", ["Mycobacterial PncA converts the prodrug to pyrazinoic acid.", "Activity against bacillary populations in acidic conditions contributes to sterilization and shorter treatment."], [
        ["Pyrazinamide", "Intensive phase of standard susceptible TB treatment.", "Hepatotoxicity, arthralgia and hyperuricaemia.", "Review liver disease, gout and suspected resistance. M. bovis is intrinsically resistant."],
      ]),
      ...drugProfile("Ethambutol (E)", ["Inhibits mycobacterial arabinosyltransferases, impairing arabinogalactan assembly in the wall."], [
        ["Ethambutol", "Companion drug in combination therapy. Its role and duration follow the programme and susceptibility results.", "Optic neuropathy with reduced acuity and altered colour discrimination.", "Check visual function, counsel on changes and adjust dose or interval for kidney impairment."],
      ]),
    ] },
    { id: "resistant", title: "Drugs for resistant TB and historical groups", blocks: [
      ...drugProfile("Fluoroquinolones", ["Inhibit mycobacterial DNA gyrase. Susceptibility and the national regimen determine which drug is used."], [
        [["Levofloxacin", "Moxifloxacin"], "Selected resistant-TB combinations. Moxifloxacin also appears in a specific shorter susceptible-TB regimen.", "QT prolongation, tendinopathy, dysglycaemia and CNS effects.", "Review interactions, electrolytes and regimen eligibility."],
      ]),
      ...drugProfile("ATP synthase inhibitor", ["Bedaquiline blocks mycobacterial ATP synthase and disrupts energy production."], [
        ["Bedaquiline", "Core medicine in several all-oral MDR/RR-TB regimens.", "QT prolongation and liver effects.", "Review CYP3A interactions and other QT drugs. Use ECG and electrolyte monitoring under protocol."],
      ]),
      ...drugProfile("Nitroimidazoles", ["F420-dependent activation generates reactive products. These drugs interfere with mycobacterial cell-wall synthesis. Pretomanid can also disrupt respiration in hypoxic bacilli."], [
        ["Pretomanid", "Component of selected BPaL or BPaLM regimens.", "GI symptoms and liver effects. Combined therapy requires monitoring for multiple toxicities.", "Use the specific approved programme combination and eligibility criteria."],
        ["Delamanid", "Selected all-oral resistant-TB regimens.", "QT prolongation and GI symptoms.", "Monitor ECG, electrolytes and interactions using programme guidance."],
      ]),
      ...drugProfile("Oxazolidinone", ["Linezolid blocks mycobacterial protein synthesis at the 50S subunit."], [
        ["Linezolid", "Core drug in BPaL/BPaLM and several other drug-resistant regimens.", "Marrow suppression, peripheral or optic neuropathy and possible lactic acidosis.", "Monitor CBC and new sensory or visual symptoms. Review serotonergic medicines."],
      ]),
      ...drugProfile("Phenazine companion drug", ["Clofazimine accumulates in mycobacterial tissues. Redox and membrane effects contribute to activity."], [
        ["Clofazimine", "Selected resistant-TB combinations.", "Skin discoloration, GI effects and QT prolongation.", "Review cumulative QT risk and counsel on pigmentation."],
      ]),
      ...drugProfile("Other oral companion medicines", ["Ethionamide inhibits mycolic acid synthesis after activation. Cycloserine interferes with D-alanine pathways. PAS acts through the folate pathway."], [
        [["Ethionamide", "Prothionamide"], "Selected resistant-TB regimens.", "Marked GI intolerance, liver injury and hypothyroidism.", "Monitor tolerance and thyroid or liver function as indicated."],
        [["Cycloserine", "Terizidone"], "Selected regimen companions.", "Depression, psychosis, seizures and neuropathy.", "Assess mental health, seizure risk and renal function."],
        ["Para-aminosalicylic acid (PAS)", "Reserve option in selected regimens.", "GI intolerance, hypersensitivity and hypothyroidism.", "Use specialist guidance and review combined thyroid toxicity."],
      ]),
      ...drugProfile("Injectables, primarily historical or restricted", ["Streptomycin and amikacin bind 30S. Capreomycin is a polypeptide translation inhibitor."], [
        [["Streptomycin", "Amikacin", "Kanamycin", "Capreomycin"], "Streptomycin is a classical first-line label. Modern regimens generally prioritize oral combinations, with injectables restricted by susceptibility and guidance.", "Ototoxicity, nephrotoxicity and electrolyte disturbance.", "Check hearing, renal function, pregnancy and current programme eligibility."],
      ]),
    ] },
    { id: "regimens", title: "Regimen selection and monitoring", blocks: [
      flow("From diagnosis to treatment review",
        ["Confirm TB and test resistance", "Use programme-recommended microbiology and drug-susceptibility testing. Evaluate disease site, prior exposure and contacts."],
        ["Choose the full regimen", "Use an effective combination and site-specific plan. Use weight-band or drug-specific dosing and review interactions."],
        ["Follow response and safety", "Support adherence, review symptoms and check microbiology and toxicity according to programme. Investigate failure before changing treatment."]),
      table(["Clinical context", "Regimen principle"], [
        ["Drug-susceptible TB", ["India NTEP uses daily 2HRZE followed by 4HRE for many new susceptible cases under programme guidance.", "A standard WHO/CDC six-month schedule uses 2HRZE followed by 4HR. Site, patient group and national programme determine the schedule."]],
        ["Shorter susceptible-TB regimen", ["A rifapentine–moxifloxacin-based regimen is an option for eligible pulmonary TB. One CDC adult/adolescent criterion is age at least 12 years and weight at least 40 kg.", "Check all additional eligibility and interaction criteria."]],
        ["MDR or rifampicin-resistant TB", ["MDR-TB means resistance to at least isoniazid and rifampicin. RR-TB is rifampicin-resistant TB with or without resistance to other drugs.", "India NTEP prioritizes BPaLM for eligible patients aged at least 14 years. BPaLM contains bedaquiline, pretomanid, linezolid and moxifloxacin.", "Choose the full all-oral regimen and monitoring with the programme team based on eligibility, susceptibility, prior treatment and site."]],
        ["TB preventive therapy", ["Exclude active TB first. Select preventive therapy according to contact risk, age, susceptibility and programme options."]],
      ]),
      points("Adult daily fixed-dose combination under India NTEP", "The oral intensive-phase tablet contains H 75 mg, R 150 mg, Z 400 mg and E 275 mg. The continuation-phase tablet contains H 75 mg, R 150 mg and E 275 mg.", "The standard schedule uses the corresponding tablet each day for 8 weeks in the intensive phase and 16 weeks in continuation. Children, patients outside the listed groups and those needing modified dosing require the appropriate programme schedule."),
      table(["Adult weight band", "Tablets once daily in either phase"], [
        ["25–34 kg", "2"], ["35–49 kg", "3"], ["50–64 kg", "4"], ["65–75 kg", "5"], ["Over 75 kg", "6"],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["HRZE targets", "H mycolic acids. R RNA polymerase. Z pyrazinoic acid activity. E arabinogalactan synthesis."],
      ["Signature toxicity", "H neuropathy and hepatitis. R interactions and hepatitis. Z arthralgia, urate rise and hepatitis. E optic neuropathy."],
      ["Treatment", "Confirm susceptibility, select complete programme regimen, obtain baseline risk assessments and monitor adherence, response and drug-specific toxicity."],
    ])] },
  ],
  sources: [tripathi, ["WHO consolidated TB treatment and care guidelines", "https://www.who.int/publications/i/item/9789240125124"], ["ICMR treatment workflow for drug-sensitive TB under NTEP", "https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964686_2_ntep_18032022.pdf"], ["India NTEP drug-resistant TB guideline", "https://tbcindia.mohfw.gov.in/wp-content/uploads/2025/03/National-Guidelines-for-Management-of-DR-TB_27-3-2025.pdf"], ["CDC drug-susceptible TB treatment", "https://www.cdc.gov/tb/hcp/treatment/tuberculosis-disease.html"]],
};

export const leprosyDrugs = {
  title: "Antileprosy drugs",
  definition: ["Antileprosy medicines treat Mycobacterium leprae infection using multidrug therapy (MDT). India's current programme uses rifampicin, dapsone and clofazimine for both operational groups, with duration determined by disease classification."],
  highlightTerms: ["dapsone", "rifampicin", "clofazimine", "paucibacillary", "multibacillary", "neuritis", "erythema nodosum leprosum"],
  sections: [
    { id: "mdt-drugs", title: "MDT drug classes", blocks: [
      ...drugProfile("Sulfone", ["Dapsone is a PABA analogue that inhibits dihydropteroate synthase and slows folate synthesis in the bacillus.", "Combination therapy protects against resistance that emerged with historical dapsone monotherapy."], [
        ["Dapsone", "Daily bacteriostatic component of leprosy MDT.", ["Dose-related haemolysis and methaemoglobinaemia. G6PD deficiency can increase haemolysis risk.", "Dapsone hypersensitivity can cause fever, rash and hepatitis. Agranulocytosis is uncommon but serious."], "Review baseline blood counts and G6PD risk. New cyanosis or systemic rash needs prompt evaluation."],
      ]),
      ...drugProfile("Rifamycin", ["Rifampicin inhibits mycobacterial RNA polymerase. It produces rapid bactericidal activity against susceptible M. leprae."], [
        ["Rifampicin", "Monthly supervised component of standard MDT.", "Orange secretions, hepatotoxicity, flu-like reactions and occasional thrombocytopenia.", "Review major interactions and evaluate suspected concurrent TB."],
      ]),
      ...drugProfile("Phenazine dye", ["Clofazimine accumulates in macrophages and has membrane and redox effects. Anti-inflammatory action can be helpful in selected recurrent type 2 reactions."], [
        ["Clofazimine", "Daily plus supervised monthly MDT component.", "Red-brown or dark skin discoloration, dryness and abdominal symptoms. Rare crystal deposition can cause severe GI toxicity with high exposure.", "Counsel about pigmentation and monitor GI intolerance."],
      ]),
      ...drugProfile("Alternative antibacterial classes", ["Fluoroquinolones inhibit DNA gyrase, minocycline blocks 30S translation and clarithromycin blocks 50S translation.", "Ethionamide is a historical or reserve thioamide example."], [
        [["Ofloxacin", "Moxifloxacin"], "Specialist multidrug combinations for resistance or intolerance.", "QT effects, tendinopathy and neuropathy.", "Check susceptibility, treatment history and QT risk."],
        ["Minocycline", "Selected specialist combinations.", "Vestibular symptoms, pigmentation and occasional autoimmune toxicity.", "Review age and pregnancy restrictions."],
        ["Clarithromycin", "Selected specialist combinations.", "GI effects, QT prolongation and CYP3A interactions.", "Review concomitant drugs and regimen plan."],
        ["Ethionamide", "Historical or reserve option with toxicity limiting use.", "GI intolerance, hepatotoxicity and hypothyroidism.", "Use specialist guidance for alternatives to standard MDT."],
      ]),
    ] },
    { id: "regimen", title: "India NLEP treatment and reactions", blocks: [
      table(["Operational group", "Clinical and treatment points"], [
        ["Paucibacillary (PB)", ["1–5 skin lesions, no nerve involvement and negative slit-skin smear under current NLEP classification.", "Three-drug MDT for 6 months."]],
        ["Multibacillary (MB)", ["More than five lesions, nerve involvement or smear positivity supports MB classification. Treat isolated nerve involvement under programme criteria.", "Three-drug MDT for 12 months."]],
        ["Standard adult oral MDT", ["Monthly supervised rifampicin 600 mg and clofazimine 300 mg.", "Daily dapsone 100 mg and clofazimine 50 mg.", "Use programme blister schedules. Children and low-weight patients require the appropriate age or weight schedule."]],
        ["Ages 10–14 using the standard child blister", ["Monthly supervised rifampicin 450 mg and clofazimine 150 mg.", "Dapsone 50 mg orally daily and clofazimine 50 mg orally on alternate days.", "Use the programme weight-based schedule where the child falls into its lower-weight group."]],
      ]),
      ...drugProfile("Anti-inflammatory treatment of reactions", ["Type 1 reversal reactions involve acute inflammation in existing lesions and nerves.", "Type 2 erythema nodosum leprosum can cause tender nodules plus systemic inflammation. A reaction can occur during or after MDT."], [
        ["Prednisolone", "New neuritis or loss of nerve function and selected severe reactions under programme supervision.", "Infection, hyperglycaemia, hypertension and steroid toxicity.", "Document nerve function promptly and use an appropriate tapered regimen. Evaluate ocular involvement urgently."],
        ["Thalidomide", "Selected severe erythema nodosum leprosum with strict specialist risk controls.", "Severe teratogenicity, sedation, neuropathy and thrombosis.", "Contraindicated in pregnancy. Use formal pregnancy prevention and restricted dispensing where authorized."],
      ]),
      points("Disability prevention", "Document sensory, motor and eye findings and reassess them during reactions.", "Continue scheduled MDT during a reaction unless toxicity or another specialist indication requires a regimen change.", "Teach protection of anaesthetic hands and feet, wound care and prompt reporting of weakness or eye symptoms."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Three MDT actions", "Dapsone blocks folate synthesis. Rifampicin inhibits RNA polymerase. Clofazimine acts through redox and membrane effects."],
      ["Treatment", "Classify PB or MB. Use three-drug MDT for 6 or 12 months respectively under NLEP. Check nerve function and manage reactions promptly."],
      ["Adverse effects", "Dapsone haemolysis and methaemoglobinaemia. Rifampicin hepatitis and interactions. Clofazimine pigment change and GI effects."],
    ])] },
  ],
  sources: [tripathi, nlep, ["WHO leprosy treatment guidance", "https://www.who.int/teams/control-of-neglected-tropical-diseases/leprosy/treatment"]],
};
