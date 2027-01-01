import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology and Pharmacological Classification of Drugs with Doses and Preparations, antibacterial drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];
const cDiff = ["IDSA/SHEA guideline on C. difficile infection", "https://www.idsociety.org/practice-guideline/clostridioides-difficile-2021-focused-update/"];

export const antimicrobialResistance = {
  title: "Antimicrobial resistance and superinfection",
  definition: ["Antimicrobial resistance is a microorganism's ability to persist despite exposure to a drug that would usually inhibit it. Superinfection is a new infection during or after treatment, often following disruption of protective flora."],
  highlightTerms: ["intrinsic resistance", "acquired resistance", "superinfection", "C. difficile", "colonization", "stewardship"],
  sections: [
    { id: "resistance", title: "Resistance and why treatment can fail", blocks: [
      points("Intrinsic and acquired resistance", "Intrinsic resistance is a predictable property of a species. Mycoplasma lacks a peptidoglycan cell wall, so β-lactams have no target.", "Acquired resistance arises through mutation or acquisition of resistance determinants. Selection increases the proportion of resistant organisms during exposure."),
      table(["Mechanism", "What changes", "Clinical example"], [
        ["Drug inactivation", ["An enzyme destroys or modifies the drug."], ["β-lactamases can hydrolyse susceptible β-lactams. The enzyme and the drug both matter."]],
        ["Target change or protection", ["Drug affinity falls or a protective factor prevents effective binding."], ["PBP2a has low affinity for most β-lactams. This is central to methicillin resistance in S. aureus."]],
        ["Reduced uptake and efflux", ["Drug entry falls or transport out increases."], ["Reduced porin permeability and efflux can contribute to Gram-negative resistance."]],
        ["Pathway bypass", ["An alternative or less sensitive enzyme sustains a critical pathway."], ["A less susceptible folate-pathway enzyme can reduce response to a folate antagonist."]],
      ]),
      points("Failure despite reported susceptibility", "Check adherence, dose and site penetration, source control, organism identification and the diagnosis.", "A positive culture may indicate colonization. Interpret it with the clinical syndrome and specimen.", "An abscess, infected device or undrained collection may require source control as well as appropriate antimicrobial therapy."),
    ] },
    { id: "superinfection", title: "How superinfection develops", blocks: [
      flow("Loss of colonization resistance",
        ["Normal flora are suppressed", "Broad or prolonged exposure removes organisms that ordinarily compete for nutrients and attachment sites."],
        ["An opportunist expands", "C. difficile or Candida can proliferate in the altered ecological niche."],
        ["A distinct clinical syndrome appears", "New diarrhoea, oral plaques, vulvovaginal symptoms or another new syndrome prompts separate assessment."]),
      table(["Finding", "Interpretation and action"], [
        ["New watery diarrhoea after antibiotics", ["Assess medication and exposure history and illness severity.", "Test an appropriate diarrhoeal specimen if C. difficile is suspected. Use local infection-control measures."]],
        ["White removable oral plaques", ["Consider oropharyngeal candidiasis. Examine for predisposing factors such as inhaled steroids, dentures or immunosuppression."]],
        ["Original symptoms persist", ["Check the original pathogen, adherence, exposure and source control. Assess for persistence or relapse as well as a possible new infection."]],
      ]),
      ...drugProfile("Targeted treatment of symptomatic C. difficile infection", ["Fidaxomicin inhibits bacterial RNA polymerase. Oral vancomycin inhibits cell-wall synthesis within the intestinal lumen."], [
        ["Fidaxomicin", "Preferred for many initial adult non-fulminant episodes when available under IDSA/SHEA guidance.", "Nausea, vomiting and uncommon hypersensitivity.", "Review severity, recurrence risk and access."],
        ["Oral vancomycin", "Alternative for many initial non-fulminant episodes. It is also part of the urgent fulminant disease regimen.", "GI symptoms. Systemic absorption may occur in severe colitis or renal dysfunction.", "Fulminant disease requires urgent protocol-based care, assessment for ileus and early surgical involvement."],
      ]),
      ...drugProfile("Topical polyene for localized candidiasis", ["Nystatin binds membrane ergosterol and disrupts membrane function. Oral suspension acts locally."], [
        ["Nystatin", "Selected mild oropharyngeal candidiasis.", "Local irritation or GI upset.", "Dysphagia or odynophagia may indicate oesophageal disease and requires assessment for systemic therapy."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Resistance", "Think drug destruction, target change, reduced accumulation and metabolic bypass."],
      ["Superinfection", "A new symptomatic infection after antimicrobial disruption of normal flora. Distinguish it from colonization, drug-related diarrhoea and relapse."],
      ["Management and prevention", ["Collect appropriate specimens when feasible. Begin appropriate treatment promptly in serious illness.", "Review results and narrow or stop therapy as indicated. Use the effective duration and address source control.", "Assess new symptoms independently and treat the identified superinfection."]],
    ])] },
  ],
  sources: [tripathi, cDiff, ["IDSA antimicrobial resistance clinical guidance", "https://www.idsociety.org/practice-guideline/amr-guidance/"]],
};

export const sulfonamides = {
  title: "Sulfonamides and cotrimoxazole",
  definition: ["Antibacterial sulfonamides are PABA analogues that inhibit folate synthesis. Cotrimoxazole combines trimethoprim with sulfamethoxazole at a 1:5 ratio by weight."],
  highlightTerms: ["PABA", "dihydropteroate synthase", "dihydrofolate reductase", "trimethoprim", "sulfamethoxazole", "Pneumocystis"],
  sections: [
    { id: "mechanism", title: "Sequential folate blockade", blocks: [
      flow("Two steps in the same pathway",
        ["Block PABA use", "A sulfonamide competes with PABA at bacterial dihydropteroate synthase. Dihydrofolate production subsequently falls."],
        ["Block folate reduction", "Trimethoprim selectively inhibits microbial dihydrofolate reductase, limiting conversion to tetrahydrofolate."],
        ["Limit nucleotide production", "The combined block lowers reduced folate available for thymidylate and purine synthesis. Synergy can produce bactericidal activity against some susceptible organisms."]),
      { image: "/theory-notes/pharmacology/folate-blockade.webp", width: 2149, height: 732, alt: "Sulfamethoxazole interrupts the pathway from PABA to dihydrofolate and trimethoprim blocks conversion to tetrahydrofolate.", labels: ["DHPS is dihydropteroate synthase. The first arrow summarizes several pathway steps.", "DHFR is dihydrofolate reductase."], caption: "Cotrimoxazole blocks two successive stages of microbial folate synthesis." },
      points("Selectivity and resistance", "Human cells obtain folate from the diet and lack the bacterial DHPS pathway.", "Trimethoprim binds microbial DHFR more strongly than human DHFR.", "A less sensitive enzyme, altered drug exposure or folate pathway bypass can reduce activity."),
    ] },
    { id: "classes", title: "Systemic, topical and combination drugs", blocks: [
      ...drugProfile("Short-acting systemic sulfonamide", ["Sulfadiazine inhibits DHPS. Combining it with pyrimethamine blocks successive steps in susceptible protozoa."], [
        ["Sulfadiazine", "A component of selected toxoplasmosis regimens with pyrimethamine and folinic acid.", "Rash, severe cutaneous reactions, crystalluria and marrow toxicity.", "Review sulfonamide allergy, renal function, hydration and CBC."],
      ]),
      ...drugProfile("Intermediate-acting systemic sulfonamide", ["Sulfamethoxazole has pharmacokinetics suited to combination with trimethoprim."], [
        ["Sulfamethoxazole", "Usually encountered as cotrimoxazole.", "Hypersensitivity, severe rash, haemolysis in susceptible patients and cytopenias.", "Review renal function, allergy history and interacting drugs."],
      ]),
      ...drugProfile("Long-acting systemic sulfonamides", ["Prolonged elimination permits wider dose intervals for specific combinations and can prolong adverse reactions."], [
        [["Sulfadoxine", "Sulfamethopyrazine"], "Sulfadoxine–pyrimethamine has specific malaria programme roles where recommended. Sulfamethopyrazine is a textbook example.", "Serious rash, cytopenias and hypersensitivity.", "Use the locally recommended malaria strategy. General bacterial infections rarely require a long-acting sulfonamide."],
      ]),
      ...drugProfile("Local and special-purpose sulfonamides", ["Topical drugs act at the application site. Colonic bacteria release 5-ASA from sulfasalazine."], [
        ["Sulfacetamide", "Selected topical ophthalmic or dermatologic indications according to product.", "Local irritation and hypersensitivity.", "Use a preparation intended for the application site."],
        [["Silver sulfadiazine", "Mafenide"], "Selected burn-wound care under specialist protocols.", "Local pain or delayed healing. Mafenide can cause metabolic acidosis through carbonic anhydrase inhibition.", "Check burn depth, dressing strategy, systemic absorption and alternatives."],
        ["Sulfasalazine", "Ulcerative colitis and selected inflammatory arthritis.", "GI upset, rash, folate depletion, cytopenias and reversible oligospermia.", "Monitor CBC and organ function. Review sulfonamide reactions."],
      ]),
      ...drugProfile("Trimethoprim and cotrimoxazole", ["Trimethoprim inhibits DHFR. Cotrimoxazole adds sulfamethoxazole for sequential blockade.", "An adult double-strength tablet contains trimethoprim 160 mg plus sulfamethoxazole 800 mg. Calculate weight-based regimens using the trimethoprim component."], [
        ["Trimethoprim", "Selected susceptible lower urinary infections where approved.", "Hyperkalaemia, creatinine rise through reduced tubular secretion and marrow suppression.", "Review kidney function, potassium and concomitant drugs."],
        ["Cotrimoxazole", ["Treatment and prophylaxis of Pneumocystis jirovecii pneumonia in eligible patients.", "Selected susceptible urinary infections, nocardiosis and some community MRSA skin infections."], ["Rash including SJS/TEN, marrow suppression and haemolysis in susceptible G6PD deficiency.", "Hyperkalaemia, kidney effects and interactions with warfarin and methotrexate."], "Review pregnancy and infant restrictions, kidney function, CBC and potassium. Check concomitant ACE inhibitors, ARBs or potassium-sparing drugs."],
      ]),
      points("Adult HIV-associated Pneumocystis treatment example", "NIH first-line treatment uses trimethoprim 15–20 mg/kg/day with sulfamethoxazole 75–100 mg/kg/day in divided doses for 21 days.", "Moderate to severe disease generally starts IV in divided doses every 6 or 8 hours. Mild to moderate disease can use an appropriate oral regimen. Adjust for renal function.", "Assess the need for adjunctive corticosteroids in hypoxaemic disease and reassess toxicity during treatment."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Mechanism", "Sulfonamide blocks DHPS. Trimethoprim blocks DHFR. Reduced folates and nucleotide synthesis fall."],
      ["Treatment", "Match drug to syndrome and susceptibility. For cotrimoxazole, calculate dosing by the trimethoprim component and monitor renal function and potassium."],
      ["Important toxicity", "Severe cutaneous reactions and cytopenias. Trimethoprim can cause hyperkalaemia and raise creatinine by inhibiting secretion."],
    ])] },
  ],
  sources: [tripathi, ["NIH opportunistic infection guideline for Pneumocystis pneumonia", "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/pneumocystis"]],
};
