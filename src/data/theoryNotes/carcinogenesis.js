import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Carcinogenesis",
  definition: [
    "Carcinogenesis is the multistep process by which a cell acquires heritable changes that permit malignant growth. Clones with a growth or survival advantage are selected over time.",
    "Microbial carcinogenesis can result from microbial gene products, long-standing inflammation, or loss of immune surveillance. Infection alone is usually insufficient for cancer to develop.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Chemical and physical carcinogens", types: [
      ["Chemical", "Direct or metabolically activated compounds can damage DNA."],
      ["Physical", "Ultraviolet and ionising radiation cause distinct forms of DNA damage."],
    ] },
    { group: "Biological carcinogens", types: [
      ["Direct transforming effects", "Microbial proteins can drive growth signalling or weaken tumour suppressor pathways."],
      ["Indirect effects", "Persistent tissue injury, cycles of repair, and impaired immune control increase cancer risk."],
    ] },
  ],
  highlightTerms: ["initiation", "promotion", "progression", "DNA adducts", "E6", "E7", "p53", "RB", "LMP1", "EBNA2", "Tax", "HBZ", "intestinal metaplasia", "MALT lymphoma", "CagA"],
  sections: [
    {
      id: "multistep", title: "Initiation, promotion, and progression",
      blocks: [
        flow("Mechanism :- From an initiated clone to malignant behaviour",
          ["Initiation fixes a heritable change", "For example, a reactive chemical metabolite forms DNA adducts. Replication of unrepaired DNA can fix a mutation."],
          ["Promotion expands the altered clone", "Repeated proliferative signals favour survival and expansion of initiated cells. In the classic experimental model, promotion can be reversible early and need not itself damage DNA."],
          ["Progression selects increasingly aggressive clones", "Additional genetic or epigenetic alterations can favour growth, resistance to apoptosis, immune escape, angiogenesis, invasion, and metastasis."]),
        table(["Exposure", "Mechanism and example"], [
          ["Chemical", ["Some require metabolic activation","Aflatoxin B₁ exposure is associated with a characteristic TP53 mutation pattern in hepatocellular carcinoma in exposed populations"]],
          ["Ultraviolet light", "UV forms pyrimidine photoproducts. Unrepaired lesions accumulate characteristic substitutions in skin cells."],
          ["Ionising radiation", "DNA strand breaks and chromosomal rearrangements can contribute to later neoplasia."],
        ]),
      ],
    },
    {
      id: "chemical", title: "Chemical carcinogenesis :- Classification and important agents",
      blocks: [
        points("Direct-acting carcinogens", "Directly react with DNA without enzymatic activation.",
        "Examples :- certain alkylating chemotherapy agents; surviving mutated cells can develop therapy-related myeloid neoplasms."),
        points("Indirect-acting carcinogens (procarcinogens)", "Require metabolic activation, often by cytochrome P450.",
        "Examples :- polycyclic aromatic hydrocarbons, aromatic amines, aflatoxin B₁, many nitrosamines.",
        "Ultimate carcinogen :- activated electrophilic metabolite."),
        flow("Mechanism :- Chemical initiation", ["Exposure and absorption", "The chemical reaches target tissue through inhalation, ingestion or other exposure."], ["Metabolic activation", "Phase I enzymes may generate reactive epoxides or other electrophiles. Detoxification pathways can remove some intermediates."], ["DNA adduct formation", "Reactive metabolites covalently modify DNA bases. Repair or apoptosis may prevent persistence of the damage."], ["Mutation fixation", "Replication before effective repair can establish a permanent mutation in a surviving cell."], ["Clonal expansion", "Repeated proliferative stimuli and additional alterations select the initiated cells."]),
        table(["Chemical or exposure", "Source / mechanism", "Important associated tumour"], [
          ["Polycyclic aromatic hydrocarbons (e.g. benzo[a]pyrene)", "Tobacco smoke, soot, incomplete combustion; metabolised to DNA-reactive diol epoxides.", "Lung carcinoma; soot-related skin cancer historically including scrotal carcinoma."],
          ["Aromatic amines (benzidine, 2-naphthylamine)", "Dye and rubber industries; metabolic activation and urinary excretion of reactive metabolites.", "Urothelial carcinoma of urinary bladder."],
          ["Aflatoxin B₁", ["Aspergillus contamination of stored grains and nuts","reactive epoxide produces DNA adducts and characteristic TP53 codon 249 mutation in exposed populations"], "Hepatocellular carcinoma, especially with chronic HBV."],
          ["N-nitroso compounds", ["Certain preserved foods, endogenous nitrosation and tobacco-specific nitrosamines","DNA alkylation after activation"], "Some compounds linked to gastric, oesophageal or lung cancer depending on exposure."],
          ["Benzene", "Industrial solvents and petroleum exposure; reactive metabolites damage marrow cells.", "Acute myeloid leukemia and other myeloid neoplasms."],
          ["Vinyl chloride monomer", "PVC manufacture; reactive metabolites damage hepatic cells.", "Hepatic angiosarcoma, also hepatocellular carcinoma."],
          ["Arsenic", "Contaminated drinking water and occupational exposure; oxidative stress and altered cellular regulation.", "Skin, lung and bladder cancer."],
          ["Asbestos fibres", "Insulation and construction; persistent fibres, inflammation and oxidative injury.", "Pleural or peritoneal mesothelioma and lung carcinoma."],
          ["Chromium(VI), nickel compounds", "Metal processing and occupational inhalation.", "Lung carcinoma; nickel compounds also associated with nasal and paranasal sinus cancers."],
          ["Alkylating antineoplastic agents", "DNA damage in normal haematopoietic cells following cytotoxic therapy.", "Therapy-related myelodysplastic neoplasm and AML."],
        ]),
        points("Initiators and promoters in the classic experimental model", "Initiation :- establishes altered cells.",
        "Repeated promoter exposure expands initiated clones, e.g. phorbol ester (TPA) activates protein kinase C.",
        "Sequence matters :- promoter before initiation does not reproduce the classic model.",
        "Complete carcinogens can initiate and promote.",
        "Early promotion may regress when the stimulus is withdrawn."),
      ],
    },
    {
      id: "radiation", title: "Radiation carcinogenesis",
      blocks: [
        table(["Radiation", "Mechanism", "Associated tumours"], [
          ["UVB (solar ultraviolet)", ["Cyclobutane pyrimidine dimers and 6-4 photoproducts","failure of nucleotide excision repair permits characteristic C→T substitutions"], ["Basal cell carcinoma, squamous cell carcinoma and melanoma","xeroderma pigmentosum greatly increases susceptibility"]],
          ["UVA", "Oxidative injury and DNA photoproducts in skin.", "Contributes to ultraviolet-associated skin cancers."],
          ["Ionising radiation (X-rays, gamma rays, radioactive particles)", "Direct DNA damage and free radicals from water radiolysis; double-strand breaks, deletions and rearrangements.", "Leukemia (other than CLL), thyroid carcinoma after childhood exposure, breast carcinoma and radiation-associated sarcomas."],
          ["Radon", "Inhaled radioactive decay products irradiate bronchial epithelium.", "Lung cancer, particularly with tobacco exposure."],
        ]),
        points("Latent period and susceptibility", "Risk depends on dose, age at exposure and tissue.", "Leukemias may occur sooner than radiation-associated solid tumours."),
      ],
    },
    {
      id: "direct-viruses", title: "Viral carcinogenesis :- Growth signalling and checkpoint bypass",
      blocks: [
        flow("Mechanism :- High-risk HPV and epithelial transformation",
          ["High-risk infection persists in susceptible epithelium", "Persistent infection, especially with high-risk types such as HPV 16 or 18, places epithelial cells at increased risk of transformation."],
          ["E6 weakens the damage response", "E6 promotes p53 degradation, reducing normal arrest or apoptosis after DNA damage."],
          ["E7 relieves the RB brake", "E7 interferes with RB function, allowing E2F-dependent entry into S phase. E6 and E7 together permit proliferation despite accumulating damage."],
          ["Additional changes permit invasion", "High-grade intraepithelial neoplasia can progress to invasive carcinoma. Relevant sites include the cervix, other anogenital sites, and a subset of oropharyngeal cancers."]),
        table(["Agent", "Mechanism and representative associations"], [
          ["Epstein–Barr virus (EBV)", ["Latency proteins can support cell survival and growth in a tumour-dependent pattern","LMP1 can mimic CD40 signalling, while EBNA2 alters transcription in relevant latency programmes","In Burkitt lymphoma, MYC rearrangement drives proliferation and EBV can supply cooperating survival signals","EBV is also associated with some Hodgkin lymphomas and nasopharyngeal carcinoma"]],
          ["HTLV-1", ["Tax dysregulates growth signalling and HBZ contributes to persistence and proliferation","Long-term clonal selection can lead to adult T-cell leukaemia/lymphoma"]],
          ["KSHV (HHV-8)", ["Latent viral proteins support cell survival and angiogenic signalling, particularly with impaired immune control","Associated with Kaposi sarcoma and primary effusion lymphoma"]],
        ]),
      ],
    },
    {
      id: "inflammation", title: "Inflammation-driven and immune-mediated pathways",
      blocks: [
        flow("Mechanism :- Chronic hepatitis to hepatocellular carcinoma",
          ["HBV or HCV infection persists", "Inflammation and hepatocyte injury lead to repeated cycles of cell death and regeneration."],
          ["Fibrosis and altered clones accumulate", "Oxidative damage and sustained proliferation increase genomic injury. Cirrhosis is an important risk setting. HBV can also contribute through viral DNA integration or HBx-related effects, and HBV-associated cancer can occur without cirrhosis."],
          ["A clone acquires malignant behaviour", "Additional host-cell alterations permit hepatocellular carcinoma. HCV-related carcinogenesis largely follows chronic injury and fibrosis."]),
        flow("Mechanism :- H. pylori and gastric neoplasia",
          ["Persistent colonisation drives chronic gastritis", "Inflammation promotes epithelial damage and renewal. In some strains, factors such as CagA alter epithelial signalling."],
          ["Epithelial and lymphoid pathways diverge", "Chronic atrophic gastritis can progress through intestinal metaplasia and dysplasia to gastric adenocarcinoma. Chronic antigen stimulation can expand gastric B-cell populations and favour MALT lymphoma."],
          ["Some early MALT lymphomas retain antigen dependence", "Eliminating the inciting infection can induce remission in selected gastric MALT lymphomas. Autonomous clones can require additional lymphoma therapy."]),
        table(["Other setting", "Association"], [
          ["Chronic parasitic injury", ["Schistosoma haematobium is associated with squamous carcinoma of the bladder","Clonorchis sinensis and Opisthorchis viverrini are associated with cholangiocarcinoma"]],
          ["Impaired immune surveillance", "HIV-associated immune deficiency increases the risk of several cancers, in part by weakening control of oncogenic co-infections such as EBV and KSHV."],
        ]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["How do cancers develop in stages?", "Initiation alters a cell. Promotion expands it. Progression selects clones with increasingly malignant properties."],
        ["High-yield chemical associations", ["Aromatic amines → bladder urothelial carcinoma","Aflatoxin B₁ → hepatocellular carcinoma","Vinyl chloride → hepatic angiosarcoma","Benzene → myeloid leukemia","Asbestos → mesothelioma and lung carcinoma"]],
        ["Direct and indirect carcinogens", ["Direct-acting compounds are already reactive","Procarcinogens require metabolic activation to electrophiles that may bind DNA"]],
        ["Radiation", ["UV → pyrimidine photoproducts and skin cancers","Ionising radiation → strand breaks and chromosomal changes, with leukemia and solid tumour risk"]],
        ["HPV checkpoint effects?", "E6 weakens p53. E7 disables the RB brake and permits E2F activity."],
        ["Main viral associations?", ["EBV :- several lymphoid and epithelial tumours","HTLV-1 :- adult T-cell leukaemia/lymphoma","KSHV :- Kaposi sarcoma","HBV/HCV :- hepatocellular carcinoma"]],
        ["How does H. pylori lead to two different tumours?", ["Chronic epithelial injury and metaplasia favour gastric adenocarcinoma","Continued B-cell stimulation favours gastric MALT lymphoma"]],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Carcinogenic Agents", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["IARC Monographs :- Biological Agents and Carcinogenesis", "https://publications.iarc.fr/119"],
    ["IARC :- Carcinogenic human papillomavirus infection", "https://www.iarc.who.int/reference/carcinogenic-human-papillomavirus-infection"],
    ["IARC :- Carcinogenic hazards by agent and cancer site", "https://monographs.iarc.who.int/agents-classified-by-the-iarc/"],
    ["IARC :- Mechanisms of chemical carcinogenesis", "https://www.ncbi.nlm.nih.gov/books/NBK570335/"],
  ],
};
