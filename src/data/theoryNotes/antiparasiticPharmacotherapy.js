import { drugProfile, flow, points, table } from "./noteBlocks.js";

export const antiparasitics = {
  title: "Antiprotozoal and anthelmintic drugs",
  definition: ["Antiprotozoal medicines treat single-celled parasites such as Entamoeba, Giardia and Leishmania. Anthelmintics act on parasitic worms. Choice depends on species, life stage, anatomical site and host factors."],
  highlightTerms: ["tissue amoebicide", "luminal amoebicide", "paromomycin", "albendazole", "β-tubulin", "ivermectin", "praziquantel"],
  sections: [
    { id: "amoeba", title: "Antiamoebic drugs", blocks: [
      flow("Treat the compartment in which the parasite persists",
        ["Luminal infection", "Confirmed asymptomatic E. histolytica carriage requires an effective luminal agent. Species confirmation matters because E. dispar generally does not require treatment."],
        ["Tissue invasion", "Colitis or liver abscess requires a systemically active tissue amoebicide to kill invasive trophozoites."],
        ["Clear the colonic reservoir", "Follow the tissue agent with a luminal course to remove residual intestinal organisms and reduce recurrence and shedding."]),
      ...drugProfile("Tissue amoebicides — nitroimidazoles", ["Reductive activation within susceptible protozoa forms reactive products that damage DNA.", "Metronidazole and tinidazole reach the bowel wall and liver. Reliable eradication of intraluminal carriage requires a follow-on luminal drug."], [
        ["Metronidazole", "Invasive intestinal amoebiasis and amoebic liver abscess, followed by a luminal agent.", "Metallic taste, nausea and neuropathy with prolonged exposure.", "Review warfarin interaction, liver status and product-specific alcohol instructions."],
        ["Tinidazole", "Alternative tissue treatment for invasive amoebiasis where available.", "GI upset, metallic taste and uncommon neurological effects.", "Use indication-specific duration and review reproductive restrictions."],
        [["Secnidazole", "Ornidazole", "Satranidazole"], "Tripathi class examples with route and indications depending on local authorization.", "GI symptoms and class-related neurological effects.", "Use contemporary syndrome-specific guidance."],
      ]),
      ...drugProfile("Historical tissue amoebicides", ["Emetine and dehydroemetine inhibit protozoal protein synthesis. Chloroquine accumulates in liver tissue and appears in historical hepatic regimens."], [
        [["Emetine", "Dehydroemetine"], "Historical agents for severe invasive disease.", "Cardiotoxicity, muscle weakness and GI adverse effects.", "Current regimens generally use safer nitroimidazole agents followed by luminal therapy."],
        ["Chloroquine", "Historical extraintestinal or hepatic amoebicide example.", "Pruritus, QT prolongation and retinal risk with prolonged exposure.", "It has no role as routine luminal treatment."],
      ]),
      ...drugProfile("Luminal amoebicides — poorly absorbed aminoglycoside", ["Oral paromomycin remains mainly within the gut lumen and disrupts protozoal protein synthesis."], [
        ["Paromomycin", "Confirmed asymptomatic E. histolytica or the luminal phase after tissue treatment.", "Cramps, diarrhoea and nausea.", "Route matters. Intramuscular paromomycin used in some kala-azar protocols is a distinct indication."],
      ]),
      ...drugProfile("Other luminal amoebicides", ["Diloxanide is hydrolysed to an active luminal compound. Iodoquinol is an 8-hydroxyquinoline. These agents act principally on organisms in the intestinal lumen."], [
        ["Diloxanide furoate", "Luminal alternative where available.", "Flatulence, nausea and pruritus.", "Check local availability and age or pregnancy restrictions."],
        ["Iodoquinol", "Luminal alternative where available.", "GI irritation and optic or peripheral neuropathy with excessive exposure.", "Use the prescribed duration. Review thyroid testing interference and local guidance."],
      ]),
      table(["Clinical form", "Management"], [
        ["Confirmed asymptomatic E. histolytica", ["Use a luminal agent. An adult oral paromomycin example is 25–35 mg/kg/day in three divided doses for 7 days."]],
        ["Invasive colitis or amoebic abscess", ["Use tissue treatment followed by a luminal drug. An adult metronidazole example is 750 mg orally three times daily for 7–10 days, followed by oral paromomycin.", "Severe colitis, suspected perforation or a high-risk liver abscess requires urgent specialist assessment."]],
        ["Amoebic liver abscess drainage", ["Most uncomplicated cases respond to drug treatment. Consider image-guided drainage when rupture risk, left-lobe location, poor response or diagnostic uncertainty makes it appropriate.", "Image the collection and access route, protect liver vessels and nearby organs, and monitor for bleeding, leakage and reaccumulation after drainage. Continue antiamoebic treatment."]],
      ]),
    ] },
    { id: "other-protozoa", title: "Other important antiprotozoal drugs", blocks: [
      ...drugProfile("Drugs for giardiasis and trichomoniasis", ["Nitroimidazoles damage parasite DNA after reductive activation. Nitazoxanide interferes with anaerobic energy metabolism."], [
        [["Tinidazole", "Metronidazole", "Nitazoxanide"], "Giardiasis treatment according to age, availability and local guidance.", "GI upset and headache. Nitroimidazoles can cause dysgeusia.", "With persistent symptoms, check reinfection, adherence and microbiological confirmation before escalating."],
        ["Metronidazole for trichomoniasis", "CDC adult regimen: 500 mg orally twice daily for 7 days in women. A 2 g oral single dose is recommended for men.", "GI effects and metallic taste.", "Treat partners and advise abstinence until treatment is complete and symptoms resolve. Follow retesting guidance."],
      ]),
      ...drugProfile("Drugs for leishmaniasis", ["Amphotericin B binds parasite membrane sterols. Miltefosine alters membrane function and signalling. Paromomycin interferes with translation. Pentavalent antimonials disrupt parasite metabolism."], [
        ["Liposomal amphotericin B", "Major option for visceral leishmaniasis, including Indian programme regimens.", "Infusion reactions and kidney, potassium or magnesium changes.", "Use the formulation, dose and schedule appropriate to region, species and immune status."],
        ["Miltefosine", "Selected oral regimens based on species and geography.", "GI upset, renal or hepatic effects and teratogenicity.", "Avoid in pregnancy. Follow contraception and laboratory monitoring requirements."],
        ["Intramuscular paromomycin", "Selected kala-azar regimens in endemic programmes.", "Injection pain, renal effects and ototoxicity.", "Review regional regimen, kidney function and hearing risk."],
        ["Sodium stibogluconate", "Selected susceptible infections in regions where antimonials remain effective.", "Pancreatitis, cardiotoxicity, liver injury and QT effects.", "Review regional resistance and monitor ECG and organ function."],
      ]),
      ...drugProfile("Antifolate therapy for toxoplasmosis", ["Pyrimethamine inhibits protozoal DHFR and sulfadiazine inhibits DHPS. Folinic acid reduces marrow toxicity from pyrimethamine."], [
        [["Pyrimethamine", "Sulfadiazine", "Folinic acid"], "Components of a combination regimen for selected toxoplasmosis, including encephalitis. Alternatives depend on setting and patient factors.", "Marrow suppression, rash, crystalluria and interaction-related toxicity.", "Monitor CBC and renal function. Include folinic acid with pyrimethamine when used in this regimen."],
      ]),
    ] },
    { id: "helminths", title: "Anthelmintic classes and albendazole", blocks: [
      flow("Albendazole mechanism",
        ["Bind parasite β-tubulin", "Albendazole selectively impairs polymerization in susceptible helminths."],
        ["Reduce functional microtubules", "Transport and uptake of glucose are impaired."],
        ["Deplete energy", "Glycogen falls and the parasite becomes immobilized or dies. Hepatic conversion to albendazole sulfoxide supplies the major active systemic metabolite."]),
      { image: "/theory-notes/pharmacology/albendazole-microtubules.webp", width: 1752, height: 897, alt: "Normal helminth microtubule assembly compared with fewer functional microtubules after albendazole binds beta-tubulin.", labels: ["The left panel shows assembled parasite microtubules.", "The right panel shows the effect of impaired β-tubulin polymerization."], caption: "Loss of functional microtubules impairs transport and nutrient uptake." },
      ...drugProfile("Benzimidazoles", ["Albendazole and mebendazole bind β-tubulin. Albendazole sulfoxide reaches tissue sites, and food containing fat improves systemic exposure when this is needed.", "Treatment duration and food instructions differ for luminal worms and systemic larval infections."], [
        ["Albendazole", ["Ascaris, hookworm, pinworm and Trichuris according to species schedule.", "Selected neurocysticercosis, cystic echinococcosis and alternative Strongyloides regimens."], ["Short courses can cause abdominal pain or headache.", "Longer courses can cause hepatotoxicity, marrow suppression and reversible alopecia. Treatment of viable CNS cysts can provoke inflammation."], "Review pregnancy, age and infection site. Monitor CBC and liver function during prolonged treatment and plan corticosteroids for indicated CNS therapy."],
        ["Mebendazole", "Selected intestinal nematodes, including pinworm, whipworm, hookworm and roundworm.", "GI symptoms. Longer high-dose courses can cause hepatic and marrow effects.", "Use species-specific duration. Review pregnancy, neonatal or young-child use and interacting drugs."],
      ]),
      ...drugProfile("Nematode neuromuscular drugs", ["Pyrantel and levamisole depolarize the worm neuromuscular junction. Piperazine causes flaccid paralysis through inhibitory signalling."], [
        ["Pyrantel pamoate", "Selected pinworm, roundworm and hookworm indications.", "GI upset, headache or dizziness.", "Calculate the intended base amount. Review age and formulation."],
        [["Levamisole", "Piperazine"], "Historical or limited-use intestinal anthelmintics.", "Levamisole can cause agranulocytosis. Piperazine can cause neurotoxicity.", "Prefer contemporary species-directed alternatives."],
      ]),
      ...drugProfile("Macrocyclic lactone", ["Ivermectin activates parasite glutamate-gated chloride channels, increasing chloride influx and causing paralysis."], [
        ["Ivermectin", "First-line Strongyloides treatment. Also used for onchocerciasis and in selected public-health programmes.", "GI symptoms, dizziness and inflammatory reactions from parasite killing.", "Assess Loa loa exposure where relevant because high microfilaraemia can cause severe neurological reactions. Check weight, pregnancy and programme criteria."],
      ]),
      ...drugProfile("Antifilarial piperazine derivative", ["Diethylcarbamazine lowers circulating microfilariae, in part by enhancing clearance by the host."], [
        ["Diethylcarbamazine (DEC)", "Selected lymphatic filariasis regimens and programme use according to species and co-endemic infections.", "Headache, fever and inflammatory reactions related to parasite burden.", "Check for onchocerciasis and high Loa loa microfilaraemia before use in exposed patients."],
      ]),
      ...drugProfile("Praziquantel", ["Increases parasite calcium entry, causing spastic contraction and tegument damage."], [
        ["Praziquantel", "Schistosomiasis, most intestinal tapeworms and selected fluke infections. Used with albendazole for some neurocysticercosis regimens.", "Dizziness, abdominal pain and inflammation from dying larvae.", "Review drug interactions and CNS or ocular involvement. Fasciola usually needs triclabendazole."],
      ]),
      ...drugProfile("Nonabsorbed tapeworm drug", ["Niclosamide uncouples energy generation in intestinal cestodes."], [
        ["Niclosamide", "Alternative for selected intestinal tapeworm infection where available.", "Nausea and abdominal discomfort.", "Use for luminal infection. Tissue cysticercosis needs its own assessment and treatment plan."],
      ]),
      ...drugProfile("Fluke-directed benzimidazole", ["Triclabendazole and its metabolites impair tegument and metabolic function in susceptible Fasciola."], [
        ["Triclabendazole", "Treatment of fascioliasis.", "Abdominal pain, biliary colic and liver enzyme elevation.", "Assess biliary obstruction or complications and use a species-specific regimen."],
      ]),
    ] },
    { id: "regimens", title: "Albendazole regimens and clinical selection", blocks: [
      table(["Setting", "Example and limits"], [
        ["Roundworm and hookworm", ["CDC example: albendazole 400 mg orally once on an empty stomach. Use age-specific programme guidance for young children and evaluate pregnancy."]],
        ["Whipworm", ["CDC example: albendazole 400 mg orally once daily for 3 days on an empty stomach."]],
        ["Pinworm", ["Albendazole 400 mg orally once, repeated after 2 weeks in eligible patients. Use household hygiene and coordinated treatment when appropriate."]],
        ["Viable parenchymal neurocysticercosis", ["For 1–2 viable lesions, an IDSA/ASTMH example is albendazole 15 mg/kg/day orally in two doses with food for 10–14 days, maximum 1200 mg/day.", "For more than two viable parenchymal lesions, an appropriate regimen adds praziquantel. Start corticosteroids before antiparasitic drugs and address seizures.", "Assess raised intracranial pressure and ocular disease before treating. Calcified lesions and ventricular or subarachnoid disease require different management."]],
        ["Cystic echinococcosis", ["Use cyst stage, site, size and complications to select observation, albendazole, image-guided intervention or surgery. Active treatment needs specialist planning and CBC/liver monitoring where albendazole is used.", "Avoid inappropriate puncture of a cyst. Where PAIR is chosen, specialists use image guidance, assess biliary communication, limit spillage, and monitor for allergy and recurrence."]],
        ["Strongyloides", ["Use ivermectin as first-line where suitable. Evaluate immunosuppression and possible hyperinfection. Hyperinfection requires urgent individualized care."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Tissue vs luminal", "Invasive amoebiasis requires a tissue agent followed by a luminal agent. Confirmed asymptomatic E. histolytica requires luminal therapy."],
      ["Albendazole", "Binds β-tubulin, reduces microtubules, impairs glucose uptake. Sulfoxide is the major active systemic metabolite."],
      ["Treatment", ["Match therapy to the species and stage. Review food instructions, age and pregnancy.", "Monitor CBC and liver function for prolonged albendazole. Assess CNS inflammation, intracranial pressure and ocular disease before relevant larval treatment."]],
    ])] },
  ],
  sources: [
    ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, antiamoebic and anthelmintic drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"],
    ["Clinical review of diagnosis and management of amoebiasis", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6055529/"],
    ["CDC soil-transmitted helminths clinical care", "https://www.cdc.gov/sth/hcp/clinical-care/"],
    ["CDC pinworm clinical overview", "https://www.cdc.gov/pinworm/hcp/clinical-overview/index.html"],
    ["IDSA/ASTMH neurocysticercosis guideline", "https://www.idsociety.org/practice-guideline/neurocysticercosis/"],
    ["WHO cystic echinococcosis treatment guideline", "https://iris.who.int/bitstream/handle/10665/381674/9789240110472-eng.pdf"],
    ["CDC trichomoniasis guidance", "https://www.cdc.gov/std/treatment-guidelines/trichomoniasis.htm"],
    ["CDC Giardia clinical care", "https://www.cdc.gov/giardia/hcp/clinical-care/"],
    ["CDC Strongyloides clinical care", "https://www.cdc.gov/strongyloides/hcp/clinical-care/index.html"],
    ["NIH toxoplasma encephalitis treatment guidance", "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/toxoplasmosis"],
  ],
};
