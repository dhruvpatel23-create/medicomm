import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Genetics and chromosomal disorders",
  definition: [
    "Chromosomal disorders result from an abnormal chromosome number or structure. The resulting change in gene dosage helps explain the clinical phenotype.",
    "A karyotype describes chromosome number, sex chromosome complement, and visible structural rearrangements. The Barr body is the condensed form of an inactive X chromosome.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Numerical abnormalities", types: [
      ["Autosomal trisomy", "An extra autosome, as in free trisomy 21."],
      ["Sex chromosome aneuploidy", "Examples include 47,XXY and 45,X."],
    ] },
    { group: "Structural changes and mosaic patterns", types: [
      ["Structural rearrangement", "Extra chromosome 21 material can be carried on a Robertsonian translocation."],
      ["Mosaicism", "Different cell lines in the same individual can carry different chromosome complements."],
    ] },
  ],
  highlightTerms: ["Lyon hypothesis", "XIST", "Barr body", "karyotype", "G-banding", "nondisjunction", "mosaicism", "Robertsonian translocation", "trisomy 21", "Klinefelter syndrome", "Turner syndrome", "SHOX", "dosage compensation"],
  sections: [
    {
      id: "lyonisation", title: "Lyon hypothesis and the Barr body",
      blocks: [
        flow("Mechanism :- X inactivation and dosage compensation",
          ["One X remains substantially active per typical somatic cell", "Early in embryogenesis, cells with two X chromosomes usually inactivate one X. The parental choice is generally random in each cell lineage."],
          ["XIST coats the chosen X in cis", "XIST RNA helps recruit silencing machinery, promoting condensed heterochromatin. The inactive X may be seen as a Barr body at the nuclear periphery."],
          ["The state is inherited by daughter cells", "Clonal maintenance creates a mosaic of parental X activity. Some genes escape X inactivation, including genes in pseudoautosomal regions. Their dosage helps explain sex chromosome aneuploidy phenotypes."]),
        table(["Typical complement", "Expected Barr bodies per suitable somatic nucleus"], [
          ["46,XX", "One."], ["46,XY or 45,X", "Zero."], ["47,XXY", "One."], ["47,XXX", "Two."],
        ]),
        points("Exam rule", "The expected count is the number of X chromosomes minus one. Barr bodies are a teaching clue. Chromosome analysis establishes the complement."),
      ],
    },
    {
      id: "karyotyping", title: "Karyotyping and cytogenetic interpretation",
      blocks: [
        table(["Chromosomal abnormality", "Mechanism and example"], [
          ["Aneuploidy", ["Gain or loss of individual chromosomes through nondisjunction or anaphase lag","Trisomy 21 and monosomy X are examples"]], ["Polyploidy", "Gain of entire chromosome sets, as in triploidy (69 chromosomes)."], ["Deletion / duplication", "Loss or gain of a chromosomal segment, changing gene dosage. Deletion of 5p causes cri-du-chat syndrome."], ["Reciprocal translocation", ["Exchange of segments between two chromosomes","Balanced carriers can be clinically unaffected but have reproductive risk"]], ["Robertsonian translocation", ["Fusion of long arms of acrocentric chromosomes","A balanced rob(14;21) carrier can produce a conceptus with excess 21q material"]], ["Inversion", "A segment breaks, reverses and reinserts; pericentric includes the centromere, paracentric excludes it."], ["Ring chromosome", "Terminal breaks followed by fusion; genetic loss and mitotic instability may result."], ["Isochromosome", "Abnormal centromere division produces two copies of one arm with loss of the other, e.g. i(Xq) in Turner syndrome."],
        ]),
        flow("Method :- Cell sample to chromosome report",
          ["Obtain an appropriate specimen", "Peripheral blood is commonly used for postnatal constitutional analysis. Prenatal diagnostic samples can come from chorionic villus sampling or amniocentesis."],
          ["Obtain metaphase cells", "Dividing cells are assessed when their chromosomes are condensed. Standard G-banding gives a reproducible band pattern."],
          ["Arrange and examine the chromosomes", "Pair homologues by size, centromere position, and band pattern. Count chromosomes and identify visible rearrangements or multiple cell lines."],
          ["Report the result and choose follow-up tests as needed", "For example, 47,XX,+21 indicates an extra chromosome 21. Conventional karyotyping can detect balanced rearrangements and large structural changes. Microarray can detect smaller copy-number changes but generally does not identify balanced rearrangements."]),
        points("Screening versus diagnosis", "Risk assessment :- cell-free DNA, biochemical or ultrasound screening.", "Positive screening :- counsel and confirm with diagnostic testing."),
        points("Laboratory steps", "Culture peripheral blood lymphocytes with phytohaemagglutinin.",
        "Arrest metaphase with colcemid; spread chromosomes using hypotonic solution.",
        "Fix cells, prepare slides and stain with Giemsa (G-banding).",
        "Analyse metaphases for numerical and structural changes.",
        "FISH :- rapid targeted abnormalities. Microarray :- genome-wide copy-number changes."),
      ],
    },
    {
      id: "down", title: "Down syndrome",
      blocks: [
        table(["Cytogenetic cause of Down syndrome", "Typical proportion and consequence"], [
          ["Free trisomy 21", ["About 95%","Mostly maternal meiotic nondisjunction","risk increases with maternal age","Karyotype 47,XX,+21 or 47,XY,+21"]], ["Robertsonian translocation", ["About 3–4%","Extra 21q attached to another acrocentric chromosome, often 14","Parental studies determine whether inherited or de novo"]], ["Mosaic trisomy 21", "About 1–2%. Postzygotic error produces trisomic and euploid cell lines; phenotype varies with distribution."],
        ]),
        flow("Mechanism :- Extra chromosome 21 material changes development",
          ["An extra copy of chromosome 21 material is present", "Most cases are free trisomy 21 from meiotic nondisjunction. Some arise from a Robertsonian translocation, often involving chromosomes 14 and 21, or from postzygotic mosaicism."],
          ["Gene dosage is increased", "Extra 21q material affects multiple developmental pathways. A translocation case may have 46 total chromosomes while still carrying three copies of relevant 21q material."],
          ["Clinical features cluster across organs", "Common findings include neonatal hypotonia, developmental delay, characteristic facial features, and possible single transverse palmar crease. Associated conditions include atrioventricular septal defects, duodenal atresia, hearing or thyroid problems, and increased leukaemia risk."]),
        points("Confirm and follow up", "Karyotyping :- distinguish free trisomy, translocation and mosaicism.",
        "Parental karyotyping clarifies translocation recurrence risk.",
        "Screen associated organ abnormalities and provide developmental support."),
        table(["System", "Characteristic clinical findings"], [
          ["Craniofacial", "Flat facial profile, epicanthal folds, upslanting palpebral fissures, Brushfield spots and small ears."], ["Limbs and tone", "Hypotonia, single transverse palmar crease, fifth-finger clinodactyly and increased first-to-second toe gap."], ["Cardiac / gastrointestinal", "Atrioventricular septal defects, ventricular septal defects, duodenal atresia and Hirschsprung disease."], ["Neurological", "Developmental delay and increased risk of early-onset Alzheimer pathology associated with increased APP gene dosage."], ["Haematological", "Transient abnormal myelopoiesis in some newborns, increased risk of myeloid leukemia associated with Down syndrome and acute lymphoblastic leukemia."],
        ]),
      ],
    },
    {
      id: "sex-chromosomes", title: "Klinefelter versus Turner syndrome",
      blocks: [
        table(["Feature", "Klinefelter syndrome", "Turner syndrome"], [
          ["Typical karyotype", "47,XXY. Mosaic forms occur.", "45,X. Mosaicism and structural abnormalities of X can also occur."],
          ["Gene dosage", ["Additional copies of genes that escape X inactivation can be expressed","Extra SHOX dosage contributes to tall stature"], "Reduced expression of genes that escape inactivation. SHOX haploinsufficiency contributes to short stature."],
          ["Gonads and hormones", "Small firm testes, seminiferous tubular degeneration, primary hypogonadism, elevated gonadotropins, and impaired fertility.", "Accelerated oocyte loss and streak ovaries may cause ovarian insufficiency, delayed puberty, amenorrhoea, and elevated gonadotropins."],
          ["Representative features", "Long limbs, gynaecomastia, and sparse body hair can occur. Presentation varies.", "Neonatal lymphoedema, webbed neck, broad chest, coarctation or bicuspid aortic valve, and renal anomalies can occur."],
          ["Barr bodies", "One in typical 47,XXY.", "None in typical 45,X."],
          ["Histopathology", "Hyalinisation and fibrosis of seminiferous tubules, reduced or absent germ cells and relative Leydig cell hyperplasia.", ["Accelerated follicular loss produces fibrous streak gonads","ovarian function can persist in some mosaic individuals"]],
          ["Other associations", "Increased risk of osteoporosis, metabolic syndrome, breast cancer and extragonadal germ-cell tumours.", "Horseshoe kidney, aortic dilatation, sensorineural hearing loss, autoimmune thyroid disease and osteoporosis."],
        ]),
        points("Management priorities",
          "Klinefelter syndrome :- assess puberty and testosterone, fertility options and endocrine/developmental support.",
        "Turner syndrome :- assess aortic/cardiovascular risk, renal anomalies and hearing.",
        "Turner syndrome :- monitor growth and puberty; consider ovarian hormone replacement and fertility counselling."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["Lyon hypothesis", ["Early XIST-associated inactivation of one X creates clonal mosaicism","Escape genes explain why extra or missing X material affects phenotype"]],
        ["Down syndrome patterns", "Free trisomy 21, Robertsonian translocation, or mosaicism. Karyotyping defines the pattern."],
        ["Klinefelter and Turner", ["47,XXY :- extra X and primary testicular failure","45,X :- X monosomy and ovarian insufficiency","Gonadotropins rise with primary gonadal failure"]],
        ["Management :- Chromosomal syndromes", "Confirm the chromosome pattern, counsel about recurrence where relevant, and tailor surveillance and support to the syndrome."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Genetic and Pediatric Diseases", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["MedlinePlus Genetics :- X chromosome", "https://medlineplus.gov/genetics/chromosome/x/"],
    ["MedlinePlus :- Down Syndrome Tests", "https://medlineplus.gov/lab-tests/down-syndrome-tests/"],
    ["International clinical practice guidelines :- Turner syndrome", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11759048/"],
  ],
};
