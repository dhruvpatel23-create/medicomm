import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology and Pharmacological Classification of Drugs with Doses and Preparations, antibacterial drugs", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

export const betaLactams = {
  title: "Beta-lactam antibiotics",
  definition: ["Penicillins, cephalosporins, carbapenems and monobactams share a β-lactam ring and inhibit bacterial cell-wall cross-linking. Individual agents differ in spectrum, tissue penetration and susceptibility to β-lactamases."],
  highlightTerms: ["penicillin-binding proteins", "transpeptidation", "cefazolin", "ceftriaxone", "ceftazidime", "cefepime", "aztreonam"],
  sections: [
    { id: "target", title: "Cell-wall mechanism", blocks: [
      flow("From PBP binding to bacterial killing",
        ["Drug reaches the bacterial wall", "In Gram-negative organisms it must reach the periplasm, often through porins."],
        ["β-lactam acylates a PBP", "Binding inhibits transpeptidation, the final cross-linking of peptidoglycan peptide chains."],
        ["Wall integrity falls", "In actively growing susceptible organisms, weakened wall synthesis and autolytic processes contribute to killing."]),
      { image: "/theory-notes/pharmacology/beta-lactam-pbp.webp", width: 1920, height: 819, alt: "Peptidoglycan cross-link formation compared with reduced cross-linking after beta-lactam blockade of a penicillin-binding protein.", labels: ["PBPs normally link adjacent peptidoglycan peptide chains.", "A β-lactam inhibits the transpeptidase and reduces new cross-links."], caption: "Compare the peptide bridges under normal conditions and after PBP inhibition." },
      points("Exposure and resistance", "Efficacy generally relates to time that free drug concentration remains above the MIC.", "β-lactamases, altered PBPs, reduced entry and efflux can reduce susceptibility.", "Select a drug by the pathogen, infection site and susceptibility. Review true allergy history, kidney function and prior antimicrobial exposure."),
    ] },
    { id: "penicillins", title: "Penicillin groups and uses", blocks: [
      ...drugProfile("Natural penicillin G and depot salts", ["Penicillin G is acid-labile and given parenterally. Benzathine and procaine salts release it from an IM depot at different rates."], [
        ["Aqueous crystalline penicillin G", "Selected serious susceptible streptococcal infections and neurosyphilis under protocol.", "Hypersensitivity, diarrhoea and neurotoxicity with excessive exposure.", "Use the appropriate preparation for CNS infection. Review kidney function and electrolyte load."],
        ["Benzathine penicillin G", "Early syphilis and secondary rheumatic fever prophylaxis in appropriate patients. The depot produces sustained low concentrations.", "Injection pain, allergy and possible Jarisch–Herxheimer reaction during syphilis treatment.", "Deep IM only. Adult primary or secondary syphilis uses 2.4 million units IM once under CDC guidance."],
        ["Procaine penicillin G", "Shorter-acting IM depot used in selected protocol-defined indications.", "Injection reactions, allergy and rare acute neuropsychiatric symptoms.", "Verify the exact salt and indication. Depot formulations are not interchangeable."],
      ]),
      ...drugProfile("Acid-resistant oral penicillin", ["Penicillin V survives gastric acid sufficiently for oral dosing. Its spectrum is broadly similar to penicillin G against susceptible organisms."], [
        ["Penicillin V", "Selected susceptible infections such as streptococcal pharyngitis.", "Rash, allergy and GI upset.", "Review diagnosis and local treatment guidance."],
      ]),
      ...drugProfile("Penicillinase-resistant penicillins", ["Side chains impede many staphylococcal penicillinases. The agents retain activity against methicillin-susceptible S. aureus."], [
        [["Cloxacillin", "Dicloxacillin", "Oxacillin", "Nafcillin"], "MSSA infections, with drug and route chosen by severity.", "Allergy, liver effects, interstitial nephritis and cytopenia during prolonged treatment.", "MRSA requires agents with reliable activity against its altered PBP."],
        ["Methicillin", "Historical prototype and source of the term MRSA.", "Interstitial nephritis.", "Clinical selection now uses suitable current agents."],
      ]),
      ...drugProfile("Aminopenicillins", ["Extend activity to selected Gram-negative organisms and retain activity against susceptible enterococci or Listeria. Many β-lactamases hydrolyse unprotected aminopenicillins."], [
        ["Amoxicillin", "Selected susceptible upper respiratory, dental or H. pylori regimens.", "Diarrhoea, allergic rash and a frequent maculopapular rash with infectious mononucleosis.", "Match to indication and local susceptibility."],
        ["Ampicillin", "Selected susceptible enterococcal infections and Listeria infections including meningitis.", "Rash, diarrhoea and allergy.", "Use IV when required for serious or CNS infection. Review renal dosing."],
      ]),
      ...drugProfile("Antipseudomonal penicillins", ["Extended-spectrum side chains improve activity against selected Gram-negative organisms. Piperacillin is often paired with tazobactam."], [
        ["Piperacillin–tazobactam", "Selected severe polymicrobial or susceptible Pseudomonas infections.", "Allergy, diarrhoea, sodium load, cytopenia and renal safety considerations.", "Review local resistance and source. Activity against ESBL or carbapenemase producers depends on the clinical context and is often unreliable."],
        [["Carbenicillin", "Mezlocillin"], "Historical spectrum examples.", "Sodium load, bleeding tendency with some agents and hypersensitivity.", "Use appropriate contemporary susceptibility-guided therapy."],
      ]),
      ...drugProfile("β-lactamase inhibitor combinations", ["Clavulanate, sulbactam and tazobactam protect partners against selected enzymes. Newer inhibitors cover different enzyme classes.", "Choice depends on enzyme and partner. Avibactam does not inhibit metallo-β-lactamases."], [
        [["Amoxicillin–clavulanate", "Ampicillin–sulbactam"], "Selected infections with susceptible β-lactamase-producing flora. Sulbactam itself has activity against some Acinetobacter.", "GI upset, allergy and possible liver injury, especially with amoxicillin–clavulanate.", "Check infection site and susceptibility."],
        [["Ceftazidime–avibactam", "Meropenem–vaborbactam"], "Specialist treatment of certain resistant Gram-negative infections according to organism and enzyme profile.", "GI symptoms, allergy and dose-related CNS toxicity.", "Use culture-directed stewardship and renal adjustment."],
      ]),
    ] },
    { id: "cephalosporins", title: "Cephalosporins by generation", blocks: [
      ...drugProfile("First generation", ["Strong activity against many streptococci and MSSA, with selected Gram-negative coverage."], [
        ["Cefazolin", "Perioperative prophylaxis and many MSSA infections according to site and protocol.", "Allergy, GI effects and cytopenia with prolonged use.", "Review procedure timing, renal function and allergy phenotype."],
        [["Cephalexin", "Cefadroxil"], "Selected oral treatment for susceptible skin or urinary infections.", "Diarrhoea and rash.", "Review site, severity and susceptibility."],
      ]),
      ...drugProfile("Second generation and cephamycins", ["Some second-generation drugs expand respiratory Gram-negative coverage. Cephamycins add useful anaerobic activity in selected circumstances."], [
        [["Cefuroxime", "Cefaclor"], "Selected susceptible respiratory infections, depending on route and local guidance.", "GI upset and allergy. Cefaclor can cause serum sickness-like reactions.", "Oral and parenteral formulations are distinct."],
        ["Cefoxitin", "Selected mixed aerobic–anaerobic indications or surgical prophylaxis under local protocols.", "GI upset and hypersensitivity.", "Check local anaerobic and Gram-negative susceptibility."],
      ]),
      ...drugProfile("Third generation", ["Expanded Gram-negative activity. Ceftriaxone and cefotaxime are used for susceptible meningitis pathogens. Ceftazidime has antipseudomonal activity."], [
        [["Ceftriaxone", "Cefotaxime"], "Selected meningitis, bloodstream and other serious susceptible infections. Ceftriaxone is a standard gonorrhoea drug.", "Allergy, C. difficile risk and ceftriaxone-associated biliary sludge.", "Observe neonatal ceftriaxone restrictions, including certain calcium exposures."],
        ["Ceftazidime", "Selected susceptible Pseudomonas and other Gram-negative infections.", "GI symptoms, rash and possible neurotoxicity with accumulation.", "Review renal dose and the need for separate Gram-positive coverage."],
        [["Cefixime", "Cefpodoxime"], "Selected oral indications according to syndrome and susceptibility.", "Diarrhoea and hypersensitivity.", "Confirm the oral option is appropriate for infection severity and site."],
      ]),
      ...drugProfile("Fourth generation", ["Cefepime crosses Gram-negative porins efficiently and resists some AmpC enzymes better than many third-generation agents."], [
        ["Cefepime", "Selected severe Gram-negative infection including susceptible Pseudomonas and febrile neutropenia regimens.", "Encephalopathy, myoclonus or seizures, particularly with accumulation.", "Adjust for renal function and reassess new neurological symptoms."],
      ]),
      ...drugProfile("Anti-MRSA cephalosporins", ["Ceftaroline binds PBP2a, extending activity to MRSA. Some teaching schemes call these fifth-generation drugs."], [
        ["Ceftaroline", "Selected MRSA skin infections and other indications according to label or specialist advice.", "Rash, GI upset and possible neutropenia during long courses.", "Use susceptibility and infection site to guide treatment. Pseudomonas requires a reliably active alternative."],
      ]),
    ] },
    { id: "other", title: "Carbapenems and monobactams", blocks: [
      ...drugProfile("Carbapenems", ["Broad PBP inhibition with stability against many ESBL and AmpC enzymes. Imipenem is paired with cilastatin to inhibit renal dehydropeptidase."], [
        [["Imipenem–cilastatin", "Meropenem", "Doripenem"], "Selected severe susceptible Gram-negative or mixed infections.", "Allergy, GI effects and seizures, especially in susceptible patients. Carbapenems markedly reduce valproate exposure.", "Review renal function and CNS risk. Check pathogen-specific activity."],
        ["Ertapenem", "Selected ESBL or mixed infections when Pseudomonas, Acinetobacter and enterococcal coverage is unnecessary.", "GI symptoms, allergy and CNS effects.", "Assess infection severity and alternatives in critically ill patients."],
      ]),
      ...drugProfile("Monobactam", ["Aztreonam preferentially inhibits PBP3 in aerobic Gram-negative bacteria."], [
        ["Aztreonam", "Selected susceptible aerobic Gram-negative infections, including some Pseudomonas infections.", "Rash, GI symptoms and liver enzyme changes.", "Account for the shared side chain with ceftazidime in patients with relevant allergy."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Penicillin uses", "Penicillin G for susceptible organisms and specific syphilis regimens. Cloxacillin group for MSSA. Ampicillin for selected enterococci and Listeria."],
      ["Cephalosporin anchors", "Cefazolin is first generation, cefuroxime second, ceftriaxone and ceftazidime third, cefepime fourth. Ceftaroline binds PBP2a."],
      ["Treatment", "Use local guidance and cultures, assess allergy and renal function, choose site-appropriate drug and review for narrowing and source control."],
    ])] },
  ],
  sources: [tripathi, ["CDC primary and secondary syphilis treatment", "https://www.cdc.gov/std/treatment-guidelines/p-and-s-syphilis.htm"], ["CDC penicillin allergy guidance", "https://www.cdc.gov/std/treatment-guidelines/penicillin-allergy.htm"], ["IDSA antimicrobial resistance guidance", "https://www.idsociety.org/practice-guideline/amr-guidance/"]],
};

export const ribosomalAntibiotics = {
  title: "Protein synthesis inhibitor antibiotics",
  definition: ["These antibiotics bind bacterial ribosomal subunits and disrupt translation. Aminoglycosides and tetracyclines chiefly target 30S. Macrolides, lincosamides, chloramphenicol and oxazolidinones chiefly target 50S."],
  highlightTerms: ["30S", "50S", "aminoglycosides", "tetracyclines", "macrolides", "ototoxicity", "post-antibiotic effect"],
  sections: [
    { id: "targets", title: "Ribosomal targets", blocks: [
      { image: "/theory-notes/pharmacology/ribosome-antibiotic-targets.webp", width: 1752, height: 897, alt: "Bacterial ribosome showing aminoglycoside and tetracycline targets on the 30S subunit and macrolide and chloramphenicol targets on 50S.", labels: ["30S agents interfere with decoding or aminoacyl-tRNA docking.", "50S agents inhibit distinct translation steps including peptide elongation."], caption: "Locate each class by its principal ribosomal subunit, then recall the step it blocks." },
    ] },
    { id: "30s", title: "30S inhibitors", blocks: [
      ...drugProfile("Aminoglycosides", [
        "Oxygen-dependent uptake helps explain poor action against anaerobes and reduced activity in some acidic, poorly oxygenated sites.",
        "Binding at 30S disrupts initiation and causes mRNA misreading. Abnormal proteins and membrane injury contribute to bactericidal activity.",
        "Killing is concentration-dependent and persists after exposure falls. Monitor exposure and renal function. Selected infections use synergy with a cell-wall active drug.",
      ], [
        [["Gentamicin", "Tobramycin"], "Selected severe susceptible aerobic Gram-negative infections and specialist synergy regimens. Inhaled tobramycin has specific chronic Pseudomonas indications.", "Renal injury, cochlear or vestibular toxicity and rare neuromuscular blockade.", "Use renal- and indication-specific dosing and therapeutic drug monitoring."],
        ["Amikacin", "Selected resistant susceptible Gram-negative or mycobacterial infections.", "Nephrotoxicity and potentially irreversible ototoxicity.", "Check susceptibility and monitor exposure, renal function and hearing where indicated."],
        ["Streptomycin", "Selected susceptible infections such as plague or tularaemia where appropriate. Historical first-line TB classification example.", "Vestibular toxicity, renal injury and fetal ototoxicity.", "Review pregnancy, kidney function and contemporary regimen choices."],
        [["Neomycin", "Framycetin", "Paromomycin"], "Selected topical or luminal uses. Oral paromomycin is used for intestinal amoebic carriage in appropriate regimens.", "Local sensitization, GI effects and toxicity if significant systemic absorption occurs.", "Check formulation and treatment site. Avoid inappropriate systemic neomycin use."],
      ]),
      ...drugProfile("Tetracyclines and related agents", ["Bind the 30S subunit and prevent aminoacyl-tRNA entry at the A site. Chelation with calcium, iron or antacids can reduce oral absorption.", "Most conventional drugs in this group are bacteriostatic. Doxycycline clearance is less dependent on renal excretion than older tetracycline."], [
        ["Doxycycline", "Selected rickettsial, chlamydial and other susceptible infections, acne and specific malaria prevention indications.", "Oesophagitis, photosensitivity and GI upset.", "Take with sufficient water and avoid lying down immediately. Short-course doxycycline is recommended for suspected rickettsial illness even in young children."],
        [["Tetracycline", "Minocycline"], "Tetracycline can be part of H. pylori therapy. Minocycline is used in selected acne or susceptible infections.", "Chelation, dental and bone effects with exposure during development. Minocycline can cause vestibular symptoms, pigmentation and autoimmune reactions.", "Review pregnancy, age, renal function and interacting cations."],
        ["Tigecycline", "Selected complicated infections with susceptible organisms when suitable alternatives are limited.", "Nausea, hepatic effects, pancreatitis and a mortality warning.", "Low serum and urine levels limit use for bloodstream and urinary infections."],
      ]),
    ] },
    { id: "50s", title: "50S inhibitors", blocks: [
      ...drugProfile("Macrolides", ["Bind 23S rRNA, interfere with peptide elongation and inhibit translocation.", "Target methylation and efflux can reduce activity. Erythromycin and clarithromycin have more CYP3A interactions than azithromycin."], [
        ["Erythromycin", "Selected susceptible infections. Motilin agonism also explains a short-term prokinetic role.", "GI cramps, QT prolongation and cholestatic liver injury with certain formulations.", "Review CYP3A interactions and QT risk."],
        ["Clarithromycin", "Selected susceptible respiratory disease, mycobacterial regimens and susceptibility-guided H. pylori therapy.", "Dysgeusia, GI symptoms, QT prolongation and interactions.", "Review statins and other CYP3A substrates. Adjust for relevant renal impairment."],
        ["Azithromycin", "Pertussis, selected atypical respiratory infections and other susceptible indications.", "GI symptoms, QT prolongation and uncommon liver injury.", "Use indication-specific guidance. Coverage varies with local resistance."],
      ]),
      ...drugProfile("Lincosamides", ["Clindamycin binds 50S and inhibits elongation. It also helps suppress toxin production in selected severe streptococcal infections when combined with definitive therapy."], [
        [["Clindamycin", "Lincomycin"], "Selected susceptible Gram-positive and anaerobic infections. Clindamycin is the principal modern example.", "Diarrhoea and high C. difficile risk.", "Check inducible clindamycin resistance when relevant."],
      ]),
      ...drugProfile("Chloramphenicol", ["Inhibits peptidyl transferase on 50S. It can also inhibit mitochondrial protein synthesis."], [
        ["Chloramphenicol", "Limited systemic use when safer effective alternatives are unsuitable. Local ophthalmic use depends on indication.", "Dose-related marrow suppression, rare aplastic anaemia and neonatal grey baby syndrome.", "Review age, hepatic function and CBC in systemic therapy."],
      ]),
      ...drugProfile("Oxazolidinones", ["Bind 23S rRNA and prevent formation of the functional 70S initiation complex."], [
        [["Linezolid", "Tedizolid"], "Selected resistant Gram-positive infections. Linezolid has important VRE and MRSA uses and a role in drug-resistant TB regimens.", "Myelosuppression, peripheral or optic neuropathy with prolonged exposure and serotonergic interactions, especially linezolid.", "Review interacting medicines and monitor blood counts during appropriate courses."],
      ]),
      ...drugProfile("Streptogramins", ["The streptogramin pair binds two 50S sites cooperatively, blocking elongation and promoting release of incomplete peptides."], [
        ["Quinupristin–dalfopristin", "Rare specialist treatment for selected resistant Gram-positive infections.", "Infusion reactions, arthralgia and myalgia.", "Review CYP3A interactions and susceptibility."],
      ]),
      ...drugProfile("Aminocyclitol", ["Spectinomycin binds 30S and inhibits ribosomal translocation."], [
        ["Spectinomycin", "Historical gonorrhoea treatment example with limited availability.", "Injection-site pain and GI symptoms.", "Use current locally recommended gonorrhoea regimens."],
      ]),
      ...drugProfile("Isoleucyl-tRNA synthetase inhibitor", ["Mupirocin prevents charging of isoleucine tRNA, reducing translation before the tRNA reaches the ribosome."], [
        ["Mupirocin", "Selected topical skin infection or nasal decolonization protocols.", "Local irritation.", "Use targeted short courses to limit selection of resistance."],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point", "Recall"], [
      ["Aminoglycosides", "30S misreading, concentration-dependent killing, post-antibiotic effect, nephrotoxicity and ototoxicity."],
      ["Tetracyclines", "30S A-site block. Review oral cations, photosensitivity and oesophagitis."],
      ["Macrolides", "50S elongation block. Review QT risk and class-specific CYP interactions."],
      ["Treatment", "Choose by organism and site. Monitor aminoglycoside exposure and renal function, and check interactions for macrolides and linezolid."],
    ])] },
  ],
  sources: [tripathi, ["CDC clinical care for Rocky Mountain spotted fever", "https://www.cdc.gov/rocky-mountain-spotted-fever/hcp/clinical-care/index.html"], ["IDSA antimicrobial resistance guidance", "https://www.idsociety.org/practice-guideline/amr-guidance/"]],
};
