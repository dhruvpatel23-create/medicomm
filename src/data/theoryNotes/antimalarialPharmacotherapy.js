import { drugProfile, flow, points, table } from "./noteBlocks.js";

export const antimalarials = {
  title: "Antimalarial drugs",
  definition: ["Antimalarials act against one or more Plasmodium stages. Blood-stage treatment controls acute disease. Radical cure of P. vivax or P. ovale also clears dormant liver forms where safe."],
  highlightTerms: ["ACT", "artesunate", "chloroquine", "primaquine", "tafenoquine", "hypnozoite", "G6PD", "radical cure"],
  sections: [
    { id: "stages", title: "Classification by parasite stage", blocks: [
      { image: "/theory-notes/pharmacology/malaria-drug-sites.webp", width: 1752, height: 897, alt: "Three antimalarial targets: dormant liver forms, asexual blood stages and falciparum gametocytes.", labels: ["Dormant P. vivax and P. ovale liver forms require eligible radical cure.", "Asexual blood-stage treatment controls the acute illness.", "Single-dose primaquine in selected falciparum protocols reduces transmission."], caption: "Each panel represents a different treatment objective. Use the regimen table for species, safety and eligibility." },
      table(["Target", "Effect and examples"], [
        ["Asexual erythrocytic forms", ["Blood schizonticides treat clinical attacks. ACT is standard for uncomplicated falciparum malaria in most endemic settings. Chloroquine remains useful where susceptibility is established."]],
        ["Developing liver forms", ["Causal prophylaxis suppresses developing liver stages. Atovaquone–proguanil acts on developing liver and blood stages."]],
        ["Dormant liver forms", ["Primaquine and eligible tafenoquine regimens prevent relapse from P. vivax or P. ovale hypnozoites as applicable to drug authorization and guideline."]],
        ["Gametocytes", ["Primaquine acts against mature P. falciparum gametocytes and can reduce transmission. The transmission-blocking dose is a separate indication from radical cure."]],
      ]),
    ] },
    { id: "blood", title: "Major blood-stage classes", blocks: [
      ...drugProfile("Artemisinin derivatives and related endoperoxides", ["The endoperoxide bridge is activated by iron or haem in the parasite. Reactive intermediates damage multiple parasite proteins.", "Artemisinins clear parasites rapidly and have short half-lives. An effective partner drug with longer exposure clears residual parasites."], [
        ["Artesunate", "IV or IM first-line treatment of severe malaria under WHO guidance. Also used in selected oral ACTs.", "Nausea and transient blood-count changes. Delayed haemolysis can follow parenteral artesunate.", "Follow with a full oral ACT after stabilization and monitor for delayed haemolysis."],
        [["Artemether", "Dihydroartemisinin", "Arteether", "Arterolane"], "Artemether–lumefantrine and dihydroartemisinin–piperaquine are oral combinations. Arteether and arterolane have regional or limited roles.", "GI symptoms and partner-specific effects, including QT prolongation for some combinations.", "Use locally recommended combinations for uncomplicated disease. Avoid oral artemisinin monotherapy."],
      ]),
      ...drugProfile("4-aminoquinolines", ["Concentrate in the acidic digestive vacuole. Interference with haem detoxification increases toxic free haem during haemoglobin digestion."], [
        ["Chloroquine", "Uncomplicated malaria from susceptible species or strains, including susceptible P. vivax.", "Pruritus, GI upset and QT effects. Retinal toxicity is associated with sustained exposure.", "Confirm regional susceptibility and distinguish base from salt amounts."],
        ["Amodiaquine", "Partner in artesunate–amodiaquine where effective. Also used in specific preventive programmes in combination.", "GI symptoms, hepatotoxicity and neutropenia.", "Use the programme combination and review prior serious reactions."],
        ["Piperaquine", "Longer-acting partner in dihydroartemisinin–piperaquine.", "QT prolongation and GI upset.", "Check other QT-prolonging drugs and product-specific administration instructions."],
      ]),
      ...drugProfile("Cinchona alkaloids", ["Quinine interferes with haem handling and kills asexual blood stages. Its therapeutic margin is narrow."], [
        ["Quinine", "Alternative treatment when appropriate first-line agents are unsuitable or unavailable. Use with a partner where the regimen requires it.", "Cinchonism, hypoglycaemia, QT effects and rare haemolysis.", "Parenteral therapy requires close monitoring. Check glucose and ECG."],
        ["Quinidine", "Historical severe-malaria treatment example.", "Marked QT prolongation and arrhythmia.", "Contemporary severe-malaria protocols prioritize parenteral artesunate."],
      ]),
      ...drugProfile("Quinoline methanols and amino-alcohols", ["Mefloquine and lumefantrine act mainly against blood stages and interfere with parasite haem handling."], [
        ["Mefloquine", "Prevention in eligible travellers or partner drug in selected ACTs.", "Vivid dreams, mood or neuropsychiatric reactions and vestibular symptoms.", "Review psychiatric, seizure and conduction history and destination resistance."],
        ["Lumefantrine", "Partner in artemether–lumefantrine. Food containing fat improves absorption.", "Headache, GI effects and QT concerns.", "Review QT interactions and ability to take oral medication."],
        ["Halofantrine", "Historical amino-alcohol example.", "Clinically significant QT prolongation and arrhythmias.", "Use safer current alternatives."],
      ]),
      ...drugProfile("Folate antagonists", ["Sulfadoxine inhibits parasite DHPS. Pyrimethamine inhibits parasite DHFR. Proguanil's metabolite cycloguanil also inhibits DHFR.", "In atovaquone–proguanil, the parent proguanil potentiates mitochondrial membrane effects."], [
        ["Sulfadoxine–pyrimethamine", "Partner with artesunate in selected regions. Also used for specific preventive indications under WHO programme guidance.", "Severe cutaneous reactions, marrow toxicity and hypersensitivity.", "Use only where the regimen remains effective. Review sulfonamide reactions and cotrimoxazole use."],
        ["Proguanil", "Used mainly with atovaquone for prevention or uncomplicated malaria treatment.", "GI upset and mouth ulcers.", "Check kidney function and the combination's age and pregnancy eligibility."],
      ]),
      ...drugProfile("Mitochondrial electron transport inhibitor", ["Atovaquone inhibits the parasite mitochondrial cytochrome bc₁ complex. Proguanil enhances mitochondrial dysfunction."], [
        ["Atovaquone–proguanil", "Selected traveller prophylaxis and treatment of uncomplicated malaria.", "Abdominal pain, nausea, headache and uncommon hepatotoxicity.", "Take with food or a milky drink. Check renal restrictions and avoid relying on the same drug for treatment after prophylaxis failure."],
      ]),
      ...drugProfile("Naphthyridine partner drug", ["Pyronaridine interferes with haem detoxification and serves as a longer-acting partner for artesunate."], [
        ["Pyronaridine–artesunate", "Uncomplicated malaria where recommended and available.", "GI symptoms and transient liver enzyme elevation.", "Review liver disease and local eligibility."],
      ]),
      ...drugProfile("Slow-acting antibiotic adjuncts", ["Doxycycline and clindamycin inhibit parasite apicoplast protein synthesis. Their delayed effect makes them useful as companion agents."], [
        ["Doxycycline", "Travel prophylaxis and a companion in selected quinine regimens.", "Photosensitivity, oesophagitis and GI symptoms.", "Review age and pregnancy restrictions for malaria use and separate oral cations."],
        ["Clindamycin", "Companion with quinine when appropriate, including some circumstances where doxycycline is unsuitable.", "Diarrhoea and C. difficile infection.", "Use a complete combination regimen."],
      ]),
    ] },
    { id: "radical", title: "Liver-stage radical cure and transmission reduction", blocks: [
      ...drugProfile("8-aminoquinolines", ["Oxidative metabolites act against dormant liver forms and mature falciparum gametocytes. Drug-induced oxidative stress can haemolyse G6PD-deficient erythrocytes.", "Tafenoquine has a prolonged half-life. Adverse exposure cannot be ended promptly once a dose has been given."], [
        ["Primaquine", "Radical cure of P. vivax or P. ovale after appropriate blood-stage treatment and G6PD assessment. Also used as a single low dose in selected falciparum protocols.", "Haemolysis, methaemoglobinaemia and GI symptoms.", "Check G6PD for radical cure, pregnancy and breastfeeding eligibility. Use base units and the indication-specific dose."],
        ["Tafenoquine", "Single-dose radical cure of P. vivax in eligible patients with a compatible blood-stage regimen and appropriate quantitative G6PD result.", "Haemolysis, GI effects and potential psychiatric effects.", "Confirm local age limits, normal quantitative G6PD activity and pregnancy or breastfeeding restrictions."],
      ]),
      points("Relapse, recrudescence and reinfection", "Relapse arises from dormant liver stages of P. vivax or P. ovale. Recrudescence is renewed parasitaemia from blood-stage parasites that persisted after treatment.", "Reinfection follows a new mosquito exposure. Review adherence, drug absorption, choice of regimen and local resistance if parasitaemia returns."),
    ] },
    { id: "regimens", title: "Treatment regimens and prophylaxis", blocks: [
      flow("Clinical sequence",
        ["Confirm and classify", "Identify the species and evaluate severity, parasitaemia, pregnancy and acquisition region. Start urgent therapy if severe malaria is strongly suspected."],
        ["Clear the asexual blood stages", "Use a regional ACT for uncomplicated falciparum malaria and parenteral artesunate for severe disease. Treat mixed or uncertain species for falciparum until clarified."],
        ["Complete species-specific care", "Add radical cure for eligible vivax or ovale infections after G6PD assessment. Check adherence, clinical response and required follow-up."]),
      table(["Setting", "Treatment or prevention"], [
        ["Uncomplicated P. falciparum", ["Use a full three-day ACT according to local policy, susceptibility, weight and pregnancy status.", "India NCVBDC training describes artemether–lumefantrine (ACT-AL) in North-Eastern states and artesunate–sulfadoxine–pyrimethamine (ACT-SP) elsewhere. Verify current state guidance.", "Adult artemether–lumefantrine example at ≥35 kg: four 20 mg/120 mg tablets orally per dose at 0 and 8 hours, then twice daily for the next two days. Give with food. Smaller patients need their weight-band schedule."]],
        ["P. vivax or P. ovale", ["Treat blood stages first with chloroquine where sensitive or an effective alternative where resistance is likely.", "India NCVBDC describes chloroquine for 3 days plus primaquine for 14 days for eligible vivax cases. Choose the correct radical cure schedule after G6PD assessment.", "A CDC adult example is primaquine 30 mg base orally daily for 14 days with normal quantitative G6PD. CDC modifies the total dose for patients ≥70 kg. Local doses and criteria differ."]],
        ["Severe malaria, any species", ["Admit urgently and give parenteral artesunate. The WHO schedule starts at 0, 12 and 24 hours, then once daily if parenteral therapy is still needed.", "WHO dose is 2.4 mg/kg per dose in adults and children ≥20 kg and 3 mg/kg per dose below 20 kg. CDC in the U.S. uses 2.4 mg/kg for all weights. Follow the applicable protocol.", "After at least 24 hours of parenteral treatment and when oral therapy is tolerated, complete a full oral ACT under WHO guidance. Manage hypoglycaemia, anaemia, kidney injury and other complications. Follow for delayed haemolysis."]],
        ["Falciparum transmission reduction", ["WHO recommends a single dose of primaquine 0.25 mg base/kg with ACT in eligible cases in low-transmission settings. This is a public-health adjunct with separate eligibility from radical cure.", "Follow national instructions and contraindications, including pregnancy, young infancy and applicable breastfeeding limits."]],
        ["Prevention for travellers", ["Select atovaquone–proguanil, doxycycline, mefloquine or another eligible option by destination resistance, age, pregnancy, organ function and interactions.", "Atovaquone–proguanil typically starts 1–2 days before travel and continues for 7 days after leaving. Doxycycline typically starts 1–2 days before and continues for 4 weeks after. Use regimen-specific doses and mosquito-bite prevention."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["ACT logic", "A fast-acting artemisinin reduces parasite biomass. A longer-acting partner clears residual parasites."],
      ["Radical cure", "Treat vivax or ovale blood stages and then address hypnozoites with a suitable 8-aminoquinoline after G6PD assessment."],
      ["Treatment", "Assess severity first. Uncomplicated falciparum uses a local ACT. Severe malaria needs immediate parenteral artesunate, supportive care and completion of oral treatment."],
    ])] },
  ],
  sources: [
    ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, antimalarials", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"],
    ["WHO malaria guidelines", "https://www.who.int/publications/i/item/guidelines-for-malaria"],
    ["India NCVBDC 2025 malaria training module", "https://ncvbdc.mohfw.gov.in/Doc/Malaria-Training-Module-ASHA-2025.pdf#page=21"],
    ["CDC treatment of severe malaria", "https://www.cdc.gov/malaria/hcp/clinical-guidance/iv-artesunate-us.html"],
    ["CDC malaria clinical quick reference", "https://www.cdc.gov/malaria/php/surveillance/diagnosis-treatment-quick-reference.html"],
    ["CDC Yellow Book malaria treatment and prevention", "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html"],
  ],
};
