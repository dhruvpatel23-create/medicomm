import { drugProfile, flow, points, table } from "./noteBlocks.js";

export const antivirals = {
  title: "Antiviral drugs",
  definition: ["Antiviral drugs inhibit defined steps in viral replication. The virus, disease site, host factors and timing determine the choice. Combination antiretroviral therapy (ART) provides sustained suppression of HIV."],
  highlightTerms: ["acyclovir", "thymidine kinase", "tenofovir", "dolutegravir", "reverse transcriptase", "integrase", "TLD", "PrEP", "PEP"],
  sections: [
    { id: "herpes", title: "Herpesvirus drugs and acyclovir", blocks: [
      flow("Selective activation and DNA chain termination",
        ["Viral thymidine kinase adds the first phosphate", "Acyclovir is a guanosine analogue. HSV and VZV thymidine kinase preferentially activate it in infected cells."],
        ["Host kinases form acyclovir triphosphate", "The active metabolite accumulates preferentially in infected cells and competes with deoxyguanosine triphosphate."],
        ["Viral DNA synthesis stops", "Viral DNA polymerase incorporates the analogue. It lacks the 3′ hydroxyl needed to continue elongation."]),
      { image: "/theory-notes/pharmacology/acyclovir-activation.webp", width: 2172, height: 724, alt: "Viral thymidine kinase activates acyclovir first, host kinases form acyclovir triphosphate, and incorporation stops viral DNA elongation.", labels: ["Viral thymidine kinase initiates phosphorylation.", "Host kinases complete formation of the active triphosphate.", "Viral DNA polymerase incorporates the analogue and elongation stops."], caption: "The three stages explain both the selective action and the main drug target." },
      ...drugProfile("HSV and VZV nucleoside analogues", ["Valacyclovir is an oral prodrug of acyclovir with better bioavailability. Famciclovir delivers penciclovir, which inhibits viral DNA polymerase.", "Drugs suppress active replication. Latent HSV persists and recurrence can follow.", "Reduced or altered thymidine kinase can cause acyclovir resistance. Selected thymidine kinase-deficient infections remain treatable with foscarnet under specialist care."], [
        ["Acyclovir", ["Oral therapy for selected mucocutaneous HSV and VZV infections.", "IV therapy for encephalitis, neonatal HSV or severe disseminated infection under a specific protocol."], ["Nausea, headache and local infusion irritation.", "IV crystal nephropathy and neurotoxicity with accumulation."], "Review renal function, hydration, infusion rate and other nephrotoxins."],
        [["Valacyclovir", "Famciclovir"], "Oral treatment for selected HSV episodes or herpes zoster. Valacyclovir can also suppress frequent genital HSV recurrence.", "Headache, nausea and possible CNS effects with accumulation.", "Adjust as appropriate for renal function. Severe CNS infection needs the appropriate IV regimen."],
      ]),
      ...drugProfile("CMV-directed nucleoside analogues", ["CMV UL97 kinase performs initial phosphorylation of ganciclovir. The active nucleotide inhibits viral DNA polymerase. Valganciclovir improves oral delivery."], [
        [["Ganciclovir", "Valganciclovir"], "Selected CMV treatment and transplant prophylaxis, according to site, severity and protocol.", "Neutropenia, anaemia and thrombocytopenia.", "Monitor CBC and renal function. Review reproductive precautions."],
      ]),
      ...drugProfile("Other CMV and resistant herpesvirus agents", ["Foscarnet directly inhibits the polymerase pyrophosphate site. Cidofovir uses host phosphorylation. Letermovir inhibits the CMV terminase complex. Maribavir inhibits CMV UL97 kinase."], [
        ["Foscarnet", "Selected resistant HSV or CMV.", "Nephrotoxicity, electrolyte abnormalities and seizures.", "Monitor renal function and electrolytes and ensure appropriate hydration."],
        ["Cidofovir", "Selected specialist CMV or other resistant infection indications.", "Marked nephrotoxicity, neutropenia and ocular adverse effects.", "Use only with required renal precautions, hydration and probenecid in applicable protocols."],
        ["Letermovir", "CMV prophylaxis in selected transplant recipients.", "GI symptoms and drug interactions.", "Use the transplant-specific regimen and review immunosuppressant interactions."],
        ["Maribavir", "Selected post-transplant refractory CMV.", "Dysgeusia, nausea and interactions.", "Review possible antagonism with ganciclovir and specialist indications."],
        [["Idoxuridine", "Trifluridine", "Fomivirsen (historical)"], "Historical or specialized ocular agents. Trifluridine has topical ophthalmic use for HSV.", "Local irritation and epithelial toxicity.", "Use ophthalmic guidance. Historical agents have been superseded in many settings."],
      ]),
      points("Verified acyclovir treatment examples", "Adult first-episode genital HSV: acyclovir 400 mg orally three times daily for 7–10 days. Reassess and extend if healing is incomplete.", "Adult HSV encephalitis: acyclovir 10 mg/kg IV every 8 hours for 14–21 days with renal adjustment and hospital monitoring. Use separate neonatal and paediatric protocols."),
    ] },
    { id: "other", title: "Influenza, viral hepatitis and COVID-19", blocks: [
      ...drugProfile("Influenza neuraminidase inhibitors", ["Inhibit release of progeny influenza A and B virions. Start early where possible. Hospitalized or severe cases can benefit even when treatment starts later."], [
        ["Oseltamivir", "Oral treatment and selected post-exposure prophylaxis. For uncomplicated influenza in adults with normal renal function, a treatment example is 75 mg orally twice daily for 5 days.", "Nausea, vomiting, headache and uncommon neuropsychiatric reports.", "Assess renal function. Severe or prolonged disease may need individual treatment."],
        [["Zanamivir", "Peramivir"], "Inhaled and IV options respectively for selected situations.", "Zanamivir can cause bronchospasm. Peramivir can cause diarrhoea.", "Avoid inhaled zanamivir in underlying airway disease. Adjust peramivir for relevant renal impairment."],
      ]),
      ...drugProfile("Influenza polymerase endonuclease inhibitor", ["Baloxavir inhibits cap-dependent endonuclease and blocks viral mRNA synthesis."], [
        ["Baloxavir", "Selected uncomplicated influenza and post-exposure prophylaxis according to age and indication.", "Diarrhoea and uncommon hypersensitivity.", "Avoid coadministration with polyvalent cations. Review pregnancy, immune status and local recommendations."],
      ]),
      ...drugProfile("Influenza M2 ion channel blockers", ["Block influenza A uncoating. Widespread resistance limits their clinical relevance."], [
        [["Amantadine", "Rimantadine"], "Historical influenza A examples.", "Amantadine can cause insomnia, confusion and anticholinergic effects.", "Current influenza treatment uses recommended active agents."],
      ]),
      ...drugProfile("HBV nucleos(t)ide polymerase inhibitors", ["Inhibit HBV reverse transcription and suppress HBV DNA. Stopping therapy can trigger a flare."], [
        [["Tenofovir disoproxil fumarate", "Tenofovir alafenamide"], "Preferred or selected chronic HBV treatment depending on clinical context and local guideline.", "TDF can cause renal tubular and bone toxicity. TAF has a different renal, bone and metabolic profile.", "Review renal function and HIV status. Use an HIV-active combination if coinfected."],
        ["Entecavir", "Preferred chronic HBV therapy in many eligible patients.", "Headache, fatigue and uncommon lactic acidosis in advanced disease.", "Review renal function, prior lamivudine resistance and HIV treatment status."],
        [["Lamivudine", "Adefovir"], "Classical HBV examples with limited routine first-line use.", "Resistance with lamivudine monotherapy. Adefovir can cause renal toxicity.", "Use a guideline-preferred high-barrier option when suitable."],
      ]),
      ...drugProfile("Hepatitis C direct-acting antivirals", ["Sofosbuvir inhibits NS5B polymerase. Velpatasvir and pibrentasvir inhibit NS5A. Glecaprevir inhibits NS3/4A protease.", "Use complementary targets together to achieve sustained virologic response."], [
        [["Sofosbuvir–velpatasvir", "Glecaprevir–pibrentasvir"], "Pan-genotypic options for eligible patients after review of cirrhosis status, treatment history and interactions.", "Headache, fatigue and clinically important drug interactions.", "Check HBV status before treatment. Avoid NS3/4A protease inhibitors in decompensated cirrhosis."],
      ]),
      ...drugProfile("Interferon and ribavirin", ["Interferon induces host antiviral pathways. Ribavirin is a nucleoside analogue with several effects on RNA virus replication."], [
        ["Pegylated interferon alfa", "Selected chronic HBV cases under specialist care. A historical mainstay for HCV.", "Flu-like illness, depression, cytopenias and thyroid effects.", "Review psychiatric, autoimmune and liver status."],
        ["Ribavirin", "Adjunct in selected specialist regimens. Interferon–ribavirin is historical for most HCV treatment.", "Haemolytic anaemia and teratogenicity.", "Use strict pregnancy precautions and review renal function."],
      ]),
      ...drugProfile("SARS-CoV-2 protease and polymerase inhibitors", ["Nirmatrelvir inhibits the viral main protease. Ritonavir boosts nirmatrelvir exposure. Remdesivir inhibits viral RNA-dependent RNA polymerase."], [
        ["Nirmatrelvir–ritonavir", "Early outpatient treatment for eligible high-risk patients.", "Dysgeusia, diarrhoea and important CYP3A interactions.", "Review timing, kidney function and every interacting medicine."],
        ["Remdesivir", "IV treatment in selected high-risk outpatient or hospitalized settings.", "Infusion reactions and elevated liver enzymes.", "Follow timing and monitoring for the specific indication."],
      ]),
    ] },
    { id: "hiv", title: "Antiretroviral drug classes", blocks: [
      { image: "/theory-notes/pharmacology/hiv-art-targets.webp", width: 1536, height: 1024, alt: "Examples of HIV drugs acting at entry, reverse transcription, integration and maturation.", labels: ["Entry and fusion: maraviroc and enfuvirtide act at different steps.", "Reverse transcription: NRTIs terminate the DNA chain and NNRTIs inhibit the enzyme allosterically.", "Integration: integrase inhibitors prevent strand transfer.", "Maturation: protease inhibitors prevent viral polyprotein cleavage."], caption: "Read the panels from entry to maturation to connect the major classes with their clinical targets." },
      ...drugProfile("Nucleos(t)ide reverse transcriptase inhibitors (NRTIs)", ["Intracellular activation produces nucleotide analogues that compete for incorporation during HIV reverse transcription and terminate viral DNA elongation.", "Two NRTIs often provide the backbone of combination ART."], [
        [["TDF", "TAF", "Lamivudine", "Emtricitabine"], "Common backbone drugs. Tenofovir with lamivudine or emtricitabine also covers HBV in coinfection.", "TDF can cause kidney and bone effects. Abrupt withdrawal of HBV-active drugs can trigger a hepatitis flare.", "Assess kidney and HBV status. Review formulation-specific eligibility."],
        ["Abacavir", "Selected tenofovir-sparing backbones.", "Potentially severe hypersensitivity and cardiovascular considerations.", "Screen HLA-B*5701 before use. Avoid rechallenge after suspected hypersensitivity."],
        ["Zidovudine", "Selected alternative and perinatal indications.", "Anaemia, neutropenia and mitochondrial toxicity.", "Monitor CBC and use programme-specific regimens."],
        [["Stavudine", "Didanosine"], "Historical examples.", "Neuropathy, lipoatrophy, lactic acidosis and pancreatitis with didanosine.", "Use current alternatives when available."],
      ]),
      ...drugProfile("Non-nucleoside reverse transcriptase inhibitors (NNRTIs)", ["Bind an allosteric site on HIV-1 reverse transcriptase. They act without phosphorylation."], [
        [["Efavirenz", "Nevirapine"], "Classical agents with selected programme roles.", "Efavirenz can cause vivid dreams and other CNS effects. Nevirapine can cause rash and hepatitis.", "Review interactions, resistance barrier and organ function."],
        [["Doravirine", "Rilpivirine"], "Selected modern alternatives. Rilpivirine with cabotegravir is an option for eligible patients under specific switch protocols.", "Headache, mood or sleep symptoms and interactions.", "Oral rilpivirine needs food and has acid suppression interactions. Use HIV specialist eligibility criteria."],
      ]),
      ...drugProfile("Integrase strand transfer inhibitors (INSTIs)", ["Bind the integrase active site and prevent strand transfer of viral DNA into the host genome."], [
        [["Dolutegravir", "Bictegravir", "Raltegravir"], "Important ART agents. Dolutegravir or bictegravir anchor many first-line regimens.", "Insomnia, GI effects and weight gain in some patients. Dolutegravir can raise creatinine by reducing tubular secretion.", "Check cation spacing and interactions, especially rifampicin for dolutegravir-containing therapy."],
        ["Cabotegravir", "Long-acting HIV prevention. With rilpivirine it can also maintain suppression in eligible patients.", "Injection-site reactions and prolonged drug exposure after discontinuation.", "Use HIV testing and injection scheduling specific to prevention or treatment."],
      ]),
      ...drugProfile("Protease inhibitors and boosters", ["Protease inhibitors prevent cleavage of viral polyproteins and maturation of infectious particles. Ritonavir and cobicistat inhibit CYP3A to boost partner concentrations."], [
        [["Darunavir", "Atazanavir", "Lopinavir–ritonavir"], "Selected ART regimens, including some treatment-experienced patients.", "GI and metabolic effects. Atazanavir can cause indirect hyperbilirubinaemia.", "Review full interaction list, organ function and resistance history."],
        [["Ritonavir", "Cobicistat"], "Pharmacokinetic boosting where prescribed with a suitable partner.", "Many CYP-mediated interactions. Cobicistat can increase creatinine through reduced secretion.", "Check each concomitant medication."],
      ]),
      ...drugProfile("HIV entry, attachment and fusion inhibitors", ["Maraviroc blocks host CCR5. Enfuvirtide binds gp41 and blocks fusion. Fostemsavir inhibits attachment and ibalizumab blocks a post-attachment step."], [
        ["Maraviroc", "Selected CCR5-tropic HIV infection.", "Orthostatic symptoms, liver toxicity and drug interactions.", "Confirm CCR5 tropism before use."],
        [["Enfuvirtide", "Fostemsavir", "Ibalizumab"], "Selected treatment-experienced patients under specialist care.", "Injection reactions with enfuvirtide, nausea with fostemsavir and infusion effects with ibalizumab.", "Combine with other active drugs selected by treatment and resistance history."],
      ]),
      ...drugProfile("Capsid inhibitor", ["Lenacapavir binds HIV capsid and interferes with several replication steps."], [
        ["Lenacapavir", "With other active drugs for selected multidrug-resistant HIV. A long-acting prevention formulation is also authorized in some jurisdictions.", "Injection-site reactions and important interactions with strong enzyme inducers.", "Treatment and prevention have different indications and schedules. Confirm HIV status before use for prevention."],
      ]),
    ] },
    { id: "regimens", title: "HIV treatment and prevention regimens", blocks: [
      table(["Setting", "Regimen and decisions"], [
        ["India NACO first-line ART", ["TLD is tenofovir disoproxil fumarate 300 mg, lamivudine 300 mg and dolutegravir 50 mg in one oral tablet once daily in eligible adults.", "Assess HIV RNA, CD4 count, HBV status, kidney function and interactions. Rifampicin co-treatment can require an additional dolutegravir dose according to programme. Use paediatric weight-band guidance and specialist guidance when the fixed-dose regimen is unsuitable."]],
        ["Other current first-line ART examples", ["NIH lists bictegravir–TAF–emtricitabine or dolutegravir with two appropriate NRTIs for many adults.", "Dolutegravir–lamivudine alone is an option only in selected cases. Review HBV, baseline viral load, resistance and availability of test results."]],
        ["HIV post-exposure prophylaxis (PEP)", ["After a substantial-risk exposure, start as soon as possible and within 72 hours. Use a 28-day three-drug regimen under local protocol.", "Examples under CDC nPEP guidance include bictegravir–FTC–TAF or dolutegravir plus tenofovir and FTC or 3TC. Use the age, weight and organ-function-appropriate product.", "Obtain baseline HIV testing and assess HBV, pregnancy and other relevant infections without delaying an indicated first dose. Arrange follow-up testing and consider PrEP for ongoing risk."]],
        ["HIV pre-exposure prophylaxis (PrEP)", ["Confirm HIV-negative status, assess ongoing risk and offer a locally suitable option.", "Options include daily oral TDF–FTC, long-acting cabotegravir and, where authorized, six-monthly lenacapavir after initiation. Use each product's population, testing and follow-up criteria."]],
        ["Vertical transmission and opportunistic infection prevention", ["Maintain maternal suppressive ART and use risk-based infant prophylaxis and early testing under programme guidelines.", "Cotrimoxazole prevents Pneumocystis in eligible patients according to CD4 count and clinical context. It is a separate indication from antiviral PEP."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Acyclovir", "Viral thymidine kinase starts activation. Host kinases form the triphosphate. Viral DNA polymerase incorporates it and elongation stops."],
      ["ART targets", "NRTIs terminate viral DNA. NNRTIs act allosterically. INSTIs block integration. Protease inhibitors block maturation."],
      ["Treatment and prevention", ["Select infection-specific treatment and assess renal function and interactions.", "Start complete combination ART and monitor viral suppression.", "Use PEP urgently after exposure and PrEP for ongoing prevention in HIV-negative people."]],
    ])] },
  ],
  sources: [
    ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, antiviral and antiretroviral drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"],
    ["NACO national HIV care and treatment guidance", "https://www.aidsdatahub.org/sites/default/files/resource/naco-national-guidelines-hiv-care-and-treatment-2021.pdf"],
    ["NIH recommended initial ART", "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/what-start-initial-combination-regimens"],
    ["CDC 2025 nPEP guideline", "https://www.cdc.gov/mmwr/volumes/74/rr/rr7401a1.htm"],
    ["CDC injectable lenacapavir for PrEP", "https://www.cdc.gov/mmwr/volumes/74/wr/mm7435a1.htm"],
    ["CDC genital herpes guideline", "https://www.cdc.gov/std/treatment-guidelines/herpes.htm"],
    ["NIH herpes simplex treatment guidance", "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/herpes-simplex"],
    ["CDC influenza antiviral guidance", "https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html"],
    ["AASLD–IDSA simplified hepatitis C treatment", "https://www.hcvguidelines.org/guidance/simplified-hcv-treatment-for-treatment-naive-adults-without-cirrhosis/"],
    ["CDC COVID-19 outpatient treatment", "https://www.cdc.gov/covid/hcp/clinical-care/outpatient-treatment.html"],
  ],
};
