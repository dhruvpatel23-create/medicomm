import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Neoplasia",
  definition: [
    "A neoplasm is an abnormal clonal proliferation whose growth is excessive and uncoordinated with that of normal tissue. The neoplastic cells form the parenchyma. Host vessels, connective tissue and inflammatory cells form the stroma.",
    "Malignancy is recognised by destructive invasion and the capacity for metastasis. The behaviour and prognosis also depend on tumour type, grade, and stage.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Benign", types: [
      ["Epithelial", "Adenoma or papilloma, depending on type and architecture."],
      ["Mesenchymal", "Examples include lipoma and leiomyoma."],
    ] },
    { group: "Malignant", types: [
      ["Carcinoma", "Malignant epithelial tumour, such as squamous cell carcinoma or adenocarcinoma."],
      ["Sarcoma", "Malignant mesenchymal tumour, such as osteosarcoma."],
      ["Other lineages", "Examples include lymphoma, leukaemia, melanoma, and germ-cell tumours."],
    ] },
  ],
  highlightTerms: ["differentiation", "anaplasia", "pleomorphism", "carcinoma in situ", "invasion", "metastasis", "E-cadherin", "intravasation", "extravasation", "desmoplasia", "paraneoplastic", "PTHrP", "Trousseau syndrome"],
  sections: [
    {
      id: "comparison", title: "Benign versus malignant tumours",
      blocks: [
        illustration("neoplasia-benign-invasive", "Histological comparison of a circumscribed benign glandular nodule and invasive irregular malignant epithelial nests within desmoplastic stroma.", [
          "1. Benign pattern :- An orderly, well-demarcated glandular nodule.",
          "2. Invasion :- Irregular epithelial nests infiltrate surrounding stroma.",
        ], 1536, 1024, [[21, 42], [76, 40]]),
        table(["Feature", "Benign", "Malignant"], [
          ["Differentiation", "Usually closely resembles the tissue of origin.", "Varies from well differentiated to anaplastic."],
          ["Cytology", "Usually uniform with few ordinary mitoses.", "May show pleomorphism, hyperchromasia, prominent nucleoli, abnormal mitoses, and loss of polarity."],
          ["Growth and local behaviour", "Often slow and expansile, sometimes encapsulated. Can still cause harm by compression or hormone secretion.", "Variable speed. Destructive invasion can occur even in a well-differentiated tumour."],
          ["Distant spread", "Does not metastasise.", "Can metastasise. Some malignant tumours characteristically spread only rarely."],
        ]),
        points("Related distinctions",
          "Dysplasia :- disordered epithelial maturation with atypia.",
        "Carcinoma in situ :- severe atypia confined above the basement membrane.",
        "Invasive carcinoma :- tumour crosses basement membrane into stroma.",
        "Grade :- microscopic aggressiveness (differentiation, mitoses, necrosis).",
        "Stage :- extent of local spread, regional nodes and distant metastasis.",
        "Exceptions to naming :- melanoma and lymphoma are malignant."),
      ],
    },
    {
      id: "nomenclature", title: "Nomenclature, differentiation and anaplasia",
      blocks: [
        table(["Tissue of origin", "Benign", "Malignant"], [
          ["Fibrous connective tissue", "Fibroma", "Fibrosarcoma"], ["Fat", "Lipoma", "Liposarcoma"], ["Cartilage", "Chondroma", "Chondrosarcoma"], ["Bone", "Osteoma", "Osteosarcoma"], ["Smooth muscle", "Leiomyoma", "Leiomyosarcoma"], ["Skeletal muscle", "Rhabdomyoma", "Rhabdomyosarcoma"], ["Squamous epithelium", "Squamous papilloma", "Squamous cell carcinoma"], ["Glandular epithelium", "Adenoma or cystadenoma", "Adenocarcinoma or cystadenocarcinoma"], ["Melanocytes", "Melanocytic naevus", "Melanoma"],
        ]),
        points("Mixed and developmental lesions", "Pleomorphic adenoma :- epithelial and myoepithelial components in variable stroma.",
        "Teratoma :- tissues from multiple germ-cell layers.",
        "Hamartoma :- disorganised mature tissue normal to the site.",
        "Choristoma :- normal tissue at an ectopic site."),
        table(["Microscopic feature of anaplasia", "Explanation"], [
          ["Pleomorphism", "Variation in cell and nuclear size and shape, sometimes with tumour giant cells."], ["Abnormal nuclei", "Hyperchromasia, coarse chromatin, prominent nucleoli and increased nuclear-to-cytoplasmic ratio."], ["Abnormal mitoses", "Tripolar or multipolar mitoses indicate disturbed mitotic machinery."], ["Loss of polarity", "Cells lose orderly orientation and architecture."], ["Necrosis", "Rapid proliferation can outstrip blood supply and cause central ischaemic necrosis."],
        ]),
      ],
    },
    {
      id: "spread", title: "Pathways of spread",
      blocks: [
        table(["Route", "Pattern and example"], [
          ["Direct invasion", "Contiguous spread through adjacent tissue. This is local extension."],
          ["Lymphatic", ["Common early route for many carcinomas","Tumour can reach a regional node, such as axillary nodes in breast carcinoma"]],
          ["Haematogenous", ["Venous invasion commonly seeds lungs or liver, depending on drainage","Many sarcomas favour this route and carcinomas can also use it"]],
          ["Transcoelomic", "Tumour cells seed a body cavity, such as peritoneal implants from ovarian carcinoma."],
        ]),
        flow("Mechanism :- The metastatic cascade",
          ["1. Loosen cell-to-cell adhesion", "Changes in adhesion, such as reduced E-cadherin function in some tumours, allow cells to separate or move as groups."],
          ["2. Degrade basement membrane and interstitial matrix", "Matrix metalloproteinases, including MMP-2 and MMP-9, and other proteases help degrade type IV collagen and other matrix components. Released growth factors can support invasion."],
          ["3. Attach to exposed matrix and migrate", "Integrins bind altered matrix components, while tumour-derived and stromal chemotactic signals promote directed movement."],
          ["4. Enter and survive in vessels", "Intravasation gives access to lymph or blood. Platelet association and resistance to stress can help circulating tumour cells survive."],
          ["5. Arrest and leave the circulation", "Blood flow, adhesion, and tissue-specific signals influence where cells lodge and extravasate."],
          ["6. Establish a colony", "Cells must survive in the distant microenvironment, evade host responses, and establish a supportive stroma and blood supply. Many remain dormant or fail to form a metastasis."]),
        points("Special routes and organ tropism", "Skip metastasis :- bypasses the first draining node.",
        "Renal cell carcinoma :- renal vein and inferior vena cava.",
        "Colorectal carcinoma :- portal drainage to liver.",
        "Systemic venous drainage :- lung deposits.",
        "Prostate carcinoma :- vascular spread to bone.",
        "Ovarian carcinoma :- peritoneal and omental seeding."),
      ],
    },
    {
      id: "paraneoplastic", title: "Paraneoplastic syndromes",
      blocks: [
        points("Mechanism", "Tumour-derived hormones, cytokines, or immune responses can cause effects away from the tumour. Examples may precede discovery of the primary tumour."),
        table(["Syndrome", "Mechanism and tumour association"], [
          ["Hypercalcaemia", ["PTHrP increases calcium mobilisation in some squamous carcinomas","Distinguish this from hypercalcaemia due to bone metastases"]],
          ["Cushing syndrome or SIADH", "Ectopic ACTH or inappropriate antidiuretic hormone production can occur with small-cell lung carcinoma."],
          ["Lambert–Eaton syndrome", ["An immune response to presynaptic calcium channels impairs acetylcholine release","There is proximal weakness and sometimes autonomic symptoms, classically with small-cell lung carcinoma"]],
          ["Migratory thrombophlebitis", "A procoagulant tumour milieu, often with a mucin-producing adenocarcinoma, causes recurrent thrombosis (Trousseau syndrome)."],
          ["Acanthosis nigricans", "Abrupt, extensive velvety hyperpigmentation can be a paraneoplastic manifestation, classically associated with gastric carcinoma."],
          ["Polycythaemia", "Ectopic erythropoietin production may occur in renal cell carcinoma or hepatocellular carcinoma."],
          ["Hypertrophic osteoarthropathy", "Digital clubbing and periostosis associated with some lung cancers."],
          ["Nonbacterial thrombotic endocarditis", "Sterile platelet-fibrin vegetations may complicate advanced malignancy, especially mucinous adenocarcinoma."],
          ["Dermatomyositis", "Immune-mediated proximal weakness and characteristic skin changes may accompany several malignancies."],
        ]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What establishes invasive malignancy?", "Destructive penetration of surrounding tissue. Metastasis establishes malignant behaviour when present."],
        ["How does metastasis occur?", "Loss or remodelling of adhesion → invasion → intravasation → survival and arrest → extravasation → colonisation."],
        ["How do grade and stage differ?", "Grade reflects microscopic aggressiveness. Stage reflects anatomic extent."],
        ["How can a tumour cause distant symptoms?", "Ectopic hormone or cytokine production, immune cross-reactivity, or a procoagulant state."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Neoplasia", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["National Cancer Institute :- What Is Cancer?", "https://www.cancer.gov/about-cancer/understanding/what-is-cancer"],
  ],
};
