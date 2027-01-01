import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Tumour suppressor genes",
  definition: [
    "Tumour suppressor genes limit cell proliferation, help maintain genome integrity, or eliminate damaged cells. Loss of their function can permit a neoplastic clone to expand.",
    "RB1 controls passage from G₁ to S phase. TP53 coordinates the cell’s response to DNA damage and other stresses.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Direct growth and survival control", types: [
      ["RB1", "Controls E2F-dependent entry into S phase."],
      ["TP53", "Promotes arrest, repair, senescence, or apoptosis according to context."],
      ["Other regulators", "APC restrains β-catenin signalling. PTEN opposes PI3K–AKT signalling."],
    ] },
    { group: "Genome maintenance", types: [
      ["DNA repair genes", "BRCA1/2 support homologous recombination. Mismatch-repair proteins correct replication errors."],
    ] },
  ],
  highlightTerms: ["RB1", "E2F", "cyclin D", "CDK4/6", "p16", "two-hit hypothesis", "loss of heterozygosity", "TP53", "MDM2", "p21", "BAX", "PUMA", "senescence", "apoptosis", "Li–Fraumeni syndrome"],
  sections: [
    {
      id: "rb", title: "RB gene :- Control of the G₁/S restriction point",
      blocks: [
        flow("Mechanism :- RB restrains E2F until growth signals favour S phase",
          ["Active RB holds the cell in G₁", "Hypophosphorylated RB binds E2F transcription factors and represses expression of genes required for DNA synthesis."],
          ["Mitogens activate cyclin–CDK complexes", "Cyclin D–CDK4/6 and then cyclin E–CDK2 phosphorylate RB. p16 opposes CDK4/6 activity."],
          ["E2F becomes available", "RB phosphorylation relieves repression of E2F, allowing transcription of S-phase genes and DNA replication."],
          ["Loss of the brake promotes inappropriate entry", "RB1 loss, excess cyclin D or CDK activity, or loss of p16 can functionally disable the pathway. High-risk HPV E7 can inactivate RB protein."]),
        table(["Two-hit example", "Sequence and clinical pattern"], [
          ["Heritable retinoblastoma", ["A germline pathogenic RB1 variant is present in one copy","A retinal cell loses the remaining functional copy, for example by loss of heterozygosity","Earlier, multifocal or bilateral tumours are more likely"]],
          ["Sporadic retinoblastoma", "Both RB1 hits typically occur somatically in one retinal cell. Presentation is more often unilateral and unifocal."],
        ]),
        points("Cell versus family inheritance", "Cellular level :- usually requires loss of both RB1 copies.",
        "Family level :- a single inherited pathogenic variant transmits predisposition."),
      ],
    },
    {
      id: "p53", title: "p53 :- Response to DNA damage and stress",
      blocks: [
        flow("Mechanism :- Stress determines arrest, repair, or cell elimination",
          ["Basal p53 is kept low", "MDM2 promotes p53 degradation under ordinary conditions."],
          ["Damage sensors stabilise p53", "DNA damage activates pathways such as ATM/ATR signalling. Reduced MDM2-mediated turnover allows p53 to accumulate and regulate transcription."],
          ["p21 pauses the cell cycle", "p53 induces CDKN1A (p21). p21 inhibits cyclin–CDK complexes. RB remains active and keeps E2F repressed, allowing time for repair."],
          ["Persistent damage can stop proliferation permanently", "p53 can help establish senescence or induce pro-apoptotic genes such as PUMA and BAX, removing cells with irreparable damage."],
          ["Defective p53 permits survival of damaged clones", "Mutated TP53, MDM2 amplification, or HPV E6-mediated p53 degradation can impair the response. Inherited TP53 pathogenic variants cause Li–Fraumeni syndrome."]),
        points("A useful qualification", "Many suppressor genes follow the two-hit model.",
        "Some mutant p53 proteins inhibit wild-type p53 (dominant-negative effect); effect varies with mutation and cellular context."),
      ],
    },
    {
      id: "other-suppressors", title: "Other major tumour suppressor genes and inherited syndromes",
      blocks: [
        table(["Gene", "Normal function and consequence of loss", "Associated malignancies / syndrome"], [
          ["APC", ["Promotes β-catenin degradation","Loss stabilises β-catenin, which enters nucleus and activates TCF-dependent proliferation"], "Familial adenomatous polyposis; colorectal adenoma-carcinoma sequence."],
          ["PTEN", "Dephosphorylates PIP3 and restrains AKT–mTOR growth and survival signalling.", "PTEN hamartoma tumour syndrome; breast, thyroid and endometrial cancers."],
          ["CDKN2A", "p16 inhibits CDK4/6; p14ARF restrains MDM2 and stabilises p53. Loss impairs both checkpoint pathways.", "Familial melanoma predisposition and pancreatic cancer."],
          ["VHL", "Targets HIF-α for degradation under normal oxygen tension. Loss permits HIF accumulation and VEGF expression.", "Clear-cell renal cell carcinoma and haemangioblastoma in von Hippel–Lindau disease."],
          ["NF1", "Neurofibromin promotes conversion of RAS-GTP to inactive RAS-GDP. Loss sustains RAS signalling.", "Neurofibromas and malignant peripheral nerve sheath tumours."],
          ["NF2", "Merlin regulates contact-dependent growth and Hippo signalling.", "Schwannomas and meningiomas."],
          ["BRCA1 and BRCA2", "Support accurate repair of double-strand DNA breaks by homologous recombination.", "Hereditary breast and ovarian cancer; prostate and pancreatic cancers."],
          ["MLH1, MSH2, MSH6, PMS2", "Mismatch repair corrects replication errors. Loss causes microsatellite instability.", "Lynch syndrome, especially colorectal and endometrial cancers."],
          ["TP53", "Coordinates checkpoint arrest, senescence and apoptosis.", "Li–Fraumeni syndrome, including sarcomas, early breast cancers, brain tumours and adrenocortical carcinoma."],
        ]),
        points("Gatekeepers and caretakers", "Gatekeepers :- directly restrict growth or promote death (RB1, APC).",
        "Caretakers :- maintain genomic integrity (BRCA1/2, mismatch repair).",
        "Caretaker loss accelerates acquisition of cooperating mutations."),
        points("Mechanisms of inactivation", "Genetic :- point mutation, deletion, mitotic recombination with loss of heterozygosity.",
        "Epigenetic :- promoter methylation.",
        "Viral proteins can interfere with suppressor function.",
        "Some genes show haploinsufficiency or dominant-negative effects."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What is active RB?", "Hypophosphorylated RB binds E2F and blocks S-phase transcription."],
        ["How does p53 arrest a damaged cell?", "p53 → p21 → CDK inhibition → active RB → G₁ arrest."],
        ["What if the damage is irreparable?", "p53 can initiate senescence or induce apoptosis through pro-apoptotic mediators."],
        ["Hereditary examples", "RB1 :- retinoblastoma predisposition. TP53 :- Li–Fraumeni syndrome."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Molecular Basis of Cancer", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["GeneReviews :- Retinoblastoma and the RB1 mechanism", "https://www.ncbi.nlm.nih.gov/books/NBK1452/"],
    ["GeneReviews :- Li–Fraumeni Syndrome", "https://www.ncbi.nlm.nih.gov/books/NBK1311/"],
  ],
};
