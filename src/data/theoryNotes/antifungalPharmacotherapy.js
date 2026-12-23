import { drugProfile, flow, points, table } from "./noteBlocks.js";

export const antifungals = {
  title: "Antifungal drugs",
  definition: ["Antifungals target fungal membrane sterols, wall glucans, nucleic acid synthesis or mitosis. Choose therapy by species, site, severity, resistance and host factors."],
  highlightTerms: ["ergosterol", "amphotericin B", "flucytosine", "β-1,3-glucan", "azoles", "echinocandins", "terbinafine"],
  sections: [
    { id: "envelope", title: "Fungal membrane and cell-wall targets", blocks: [
      { image: "/theory-notes/pharmacology/antifungal-membrane-wall.webp", width: 1752, height: 897, alt: "Fungal wall rich in beta glucan and underlying membrane containing ergosterol, with echinocandin and amphotericin targets.", labels: ["Outside the membrane, β-1,3-glucan contributes to wall strength.", "Membrane ergosterol is the polyene target.", "Echinocandins inhibit the synthase that produces wall glucan."], caption: "The two classes act at different layers of the fungal envelope." },
      ...drugProfile("Polyenes", ["Amphotericin B binds ergosterol and disrupts membrane integrity, including pore formation and leakage of ions.", "Lipid formulations change drug delivery and generally reduce nephrotoxicity compared with deoxycholate. Formulations have distinct dosing."], [
        ["Amphotericin B deoxycholate", "Selected severe invasive mycoses according to organism and protocol.", ["Infusion fever and rigors.", "Nephrotoxicity, hypokalaemia, hypomagnesaemia and anaemia."], "Monitor renal function, electrolytes and CBC. Review other nephrotoxins."],
        ["Liposomal amphotericin B", "Important for selected severe invasive mycoses including mucormycosis and cryptococcal induction.", "Infusion effects and renal or electrolyte toxicity remain possible.", "Confirm the exact formulation and indication-specific dose."],
        [["Nystatin", "Hamycin (historical topical example)"], "Local fungal infection. Oral nystatin suspension can treat selected mild oral candidiasis.", "Local irritation and GI upset.", "Systemic infection requires an agent with suitable systemic exposure."],
      ]),
      ...drugProfile("Echinocandins", ["Inhibit β-1,3-D-glucan synthase and weaken the fungal cell wall.", "Usually fungicidal against susceptible Candida. Activity against Aspergillus mainly affects growing hyphal tips."], [
        [["Caspofungin", "Micafungin", "Anidulafungin"], "Common initial IV treatment for candidemia. Caspofungin also has selected salvage roles for aspergillosis.", "Liver enzyme elevation, phlebitis and uncommon histamine-related infusion reactions.", "Review species, susceptibility and infection site. Activity or penetration is inadequate for some organisms and sites, including Cryptococcus and many urinary or CNS infections."],
      ]),
    ] },
    { id: "azoles", title: "Azoles and allylamines", blocks: [
      flow("Azoles reduce ergosterol synthesis",
        ["Inhibit fungal CYP51", "Block lanosterol 14α-demethylase."],
        ["Disrupt membrane sterol composition", "Ergosterol falls and abnormal methylated sterols accumulate."],
        ["Limit fungal growth", "Membrane function changes. The spectrum and clinical behaviour depend on the azole and organism."]),
      ...drugProfile("Imidazoles", ["Topical imidazoles act locally at the same fungal sterol target. Systemic ketoconazole also inhibits mammalian steroid synthesis and multiple drug pathways."], [
        [["Clotrimazole", "Miconazole", "Econazole", "Topical ketoconazole"], "Selected dermatophyte, mucocutaneous or Malassezia infections according to formulation.", "Local burning and irritation. Some miconazole formulations interact with warfarin.", "Choose formulation and treatment course by site."],
        ["Oral ketoconazole", "Historical systemic antifungal with very restricted use.", "Serious hepatotoxicity, adrenal suppression, QT concerns and CYP interactions.", "Modern antifungal selection generally uses safer alternatives."],
      ]),
      ...drugProfile("Triazoles", ["Inhibit fungal CYP51. The drug chosen depends on fungal spectrum, absorption, organ penetration and interactions."], [
        ["Fluconazole", "Susceptible Candida and cryptococcal consolidation or maintenance. It achieves useful CNS and urinary concentrations.", "GI upset, liver enzyme elevation, QT prolongation and interactions.", "Adjust for renal function. Candida krusei and mould infections require a suitable alternative."],
        ["Itraconazole", "Selected endemic mycoses and some nail or dermatophyte infections.", "GI effects, hepatotoxicity, oedema and worsening heart failure.", "Check interactions, formulation and absorption. Consider therapeutic drug monitoring as indicated."],
        ["Voriconazole", "Major first-line option for invasive aspergillosis.", "Transient visual changes, hepatotoxicity, photosensitivity and QT prolongation.", "Review extensive interactions. Use therapeutic drug monitoring when indicated."],
        ["Posaconazole", "Prophylaxis in selected high-risk hosts and selected mould treatment.", "GI effects, liver enzyme elevation and interactions.", "Suspension and delayed-release products have different exposure. Assess formulation and level where indicated."],
        ["Isavuconazole", "Selected invasive aspergillosis or mucormycosis.", "GI effects and hepatotoxicity. It can shorten the QT interval.", "Avoid in familial short QT syndrome and review CYP3A interactions."],
      ]),
      ...drugProfile("Allylamines", ["Terbinafine inhibits fungal squalene epoxidase, causing ergosterol depletion and squalene accumulation.", "It concentrates in keratinized tissues and is especially useful against susceptible dermatophytes."], [
        ["Terbinafine", "Topical localized tinea or oral treatment for selected extensive or nail disease.", "GI symptoms, taste disturbance and rare serious liver injury.", "Review liver disease and interacting drugs before systemic therapy."],
        ["Naftifine", "Selected topical dermatophyte treatment.", "Local burning or irritation.", "Match application to skin indication."],
      ]),
    ] },
    { id: "other", title: "Nucleic acid, mitosis and local agents", blocks: [
      ...drugProfile("Pyrimidine antimetabolite", ["Fungal cytosine permease mediates entry of flucytosine. Fungal cytosine deaminase converts it to 5-fluorouracil.", "Metabolites disrupt RNA synthesis and inhibit thymidylate synthase, reducing DNA synthesis.", "Resistance emerges readily during monotherapy. Combination with amphotericin B is important in cryptococcal induction."], [
        ["Flucytosine", "Oral partner for cryptococcal induction and selected specialist Candida regimens.", "Bone marrow suppression, hepatotoxicity and GI upset.", "Adjust in renal impairment. Monitor CBC, renal and liver function and drug concentrations where available."],
      ]),
      ...drugProfile("Mitosis inhibitor", ["Griseofulvin interferes with fungal microtubules and mitosis. It deposits in newly formed keratin, protecting growing hair or skin."], [
        ["Griseofulvin", "Selected dermatophyte infections, especially tinea capitis when species and local guidance favour it.", "Headache, GI upset, photosensitivity and interactions from enzyme induction.", "Review pregnancy, liver disease and interactions. Treat long enough for affected keratin to grow out."],
      ]),
      ...drugProfile("Other topical antifungals", ["Ciclopirox chelates metal ions and interferes with fungal enzymes. Tolnaftate affects sterol synthesis."], [
        [["Ciclopirox", "Tolnaftate", "Butenafine"], "Localized skin or selected nail indications according to product.", "Local irritation and contact dermatitis.", "Assess for oral therapy where infection involves hair follicles, deep structures or extensive nail disease."],
      ]),
      table(["Comparison", "Amphotericin B", "Flucytosine"], [
        ["Target", ["Binds membrane ergosterol and disrupts membrane integrity."], ["Converted within fungi to metabolites that disrupt DNA and RNA synthesis."]],
        ["Route and role", ["IV for invasive disease. Formulation determines dose and toxicity."], ["Oral and well absorbed. Useful combination partner with CNS penetration."]],
        ["Key toxicity", ["Renal injury, low K⁺ and Mg²⁺, infusion reactions."], ["Cytopenias, liver injury and GI effects. Accumulates in renal impairment."]],
      ]),
    ] },
    { id: "clinical", title: "Treatment decisions by infection", blocks: [
      table(["Clinical setting", "Treatment approach"], [
        ["Candidemia", ["Start an echinocandin for many adults, obtain susceptibility testing and assess source control.", "Step down to fluconazole where susceptible and clinically appropriate after clearance.", "Uncomplicated adult candidemia usually requires at least 14 days after documented bloodstream clearance and resolution of attributable symptoms."]],
        ["HIV-associated cryptococcal meningitis", ["One NIH preferred adult induction option where daily monitoring is available is liposomal amphotericin B 3–4 mg/kg IV daily plus flucytosine 25 mg/kg orally four times daily for 14 days, with renal adjustment for flucytosine.", "WHO uses a distinct single-dose liposomal regimen in applicable resource-limited settings. Follow the full protocol.", "Assess and manage raised intracranial pressure and give fluconazole consolidation and maintenance according to guidance."]],
        ["Invasive aspergillosis", ["Voriconazole is a major first-line option. Use an alternative such as isavuconazole when suitable according to organism, interactions and patient factors."]],
        ["Suspected invasive mucormycosis", ["Urgent specialist care, liposomal amphotericin B, reversal of predisposing factors where possible and early surgical evaluation."]],
        ["Dermatophyte infection", ["Localized superficial skin disease often responds to topical therapy. Hair or extensive nail disease may need systemic treatment."]],
      ]),
      flow("Debridement for invasive mucormycosis",
        ["Define the site and extent", "In potentially resectable disease, urgent imaging and surgical review identify devitalized tissue. Sinonasal disease may approach the orbit, skull base and major vessels."],
        ["Remove devitalized infected tissue", "Obtain diagnostic tissue and debride to viable margins where feasible, protecting critical structures according to disease extent."],
        ["Reassess after surgery", "Continue systemic antifungal treatment, correct predisposing factors and reassess clinically and on imaging for residual disease or repeat debridement."]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Targets", "Polyenes bind ergosterol. Azoles block CYP51. Allylamines block squalene epoxidase. Echinocandins block glucan synthesis."],
      ["Amphotericin B vs flucytosine", "Membrane injury and renal toxicity versus nucleic acid inhibition and marrow toxicity. Their combination is important for cryptococcal induction."],
      ["Treatment", "Confirm the organism and anatomic site, choose suitable therapy, monitor drug-specific toxicity and address source control or surgery when indicated."],
    ])] },
  ],
  sources: [
    ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, antifungals", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"],
    ["IDSA candidiasis guideline", "https://www.idsociety.org/practice-guideline/candidiasis/"],
    ["IDSA aspergillosis guideline", "https://www.idsociety.org/practice-guideline/aspergillosis/"],
    ["NIH cryptococcosis guideline", "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/cryptococcosis"],
    ["ECMM global mucormycosis guideline", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8559573/"],
  ],
};
