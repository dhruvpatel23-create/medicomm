import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Cellular adaptations",
  definition: [
    "Cellular adaptations are usually reversible changes in cell size, number, type, or activity in response to a new demand or stress.",
    "The cell adjusts to survive. If the stress exceeds what the cell can handle, injury follows.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Growth responses", types: [["Hypertrophy", "Increase in cell size."], ["Hyperplasia", "Increase in cell number."]] },
    { group: "Reduced size or changed cell type", types: [["Atrophy", "Decrease in cell size and sometimes number."], ["Metaplasia", "Replacement of one mature cell type by another."]] },
  ],
  highlightTerms: [
    "hypertrophy", "hyperplasia", "atrophy", "metaplasia", "physiologic", "pathologic", "growth factors",
    "protein synthesis", "mechanical stretch", "pressure overload", "compensatory hyperplasia", "unopposed estrogen",
    "benign prostatic hyperplasia", "ubiquitin–proteasome pathway", "autophagy", "lipofuscin", "denervation",
    "stem cells", "squamous metaplasia", "goblet cells", "Barrett esophagus", "dysplasia",
  ],
  sections: [
    {
      id: "overview", title: "General overview",
      blocks: [
        points("When cells adapt",
          "Physiologic adaptation meets a normal demand, such as uterine growth in pregnancy.",
          "Pathologic adaptation helps cells withstand disease or chronic irritation. The change may reduce normal tissue function.",
          "Hypertrophy and hyperplasia can occur together. The pregnant uterus grows because smooth muscle cells become larger and increase in number."),
        illustration("adaptations-growth-comparison", "Two panels showing larger cardiomyocytes and two panels showing more epithelial cells.", [
          "Top row :- Hypertrophy. The muscle cells become larger.",
          "Bottom row :- Hyperplasia. More epithelial cells occupy the lining.",
        ], 1536, 1024),
      ],
    },
    {
      id: "hypertrophy", title: "Hypertrophy",
      blocks: [
        points("Definition and causes",
          "Hypertrophy is an increase in the size of individual cells. Affected tissue or organs usually become larger.",
          "It is particularly important in cells with limited capacity to divide, such as cardiac myocytes and mature skeletal muscle fibres."),
        table(["Type", "Trigger", "Example"], [
          ["Physiologic :- Increased workload", "Repetitive mechanical loading.", "Skeletal muscle fibres enlarge with resistance exercise."],
          ["Physiologic :- Hormonal stimulation", "Estrogen and other signals during pregnancy.", "Uterine smooth muscle enlarges, along with hyperplasia."],
          ["Pathologic :- Increased workload", "Persistent pressure or volume load.", "Left ventricular hypertrophy in hypertension or aortic stenosis."],
        ]),
        flow("Mechanism :- Cardiac hypertrophy",
          ["Workload or wall stress rises", "Mechanical stretch and mediators such as angiotensin II activate growth signals."],
          ["Gene expression and protein synthesis increase", "The myocyte makes more contractile proteins and organelles. Some fetal genes are re-expressed."],
          ["The cardiomyocyte enlarges", "Pressure overload often adds sarcomeres in parallel and thickens the wall. Volume overload often lengthens fibres and enlarges the chamber."],
          ["Persistent overload can lead to failure", "The larger heart initially compensates. If loading persists, the tissue may develop fibrosis and lose function."]),
        points("A useful example", "Hypertension raises the pressure the left ventricle works against. Its myocytes enlarge, so the wall becomes thicker."),
      ],
    },
    {
      id: "hyperplasia", title: "Hyperplasia",
      blocks: [
        points("Definition and causes",
          "Hyperplasia is an increase in the number of cells in a tissue. The cells or their precursors must be able to divide.",
          "Physiologic hyperplasia results from hormones or a need to replace lost tissue. Pathologic hyperplasia often follows excessive hormonal or growth-factor stimulation."),
        table(["Type", "Example", "What increases cell number"], [
          ["Physiologic :- Hormonal", "Glandular breast growth in pregnancy.", "Hormones stimulate epithelial proliferation."],
          ["Physiologic :- Compensatory", "Liver regrowth after partial resection.", "Surviving hepatocytes proliferate to restore liver mass."],
          ["Pathologic :- Hormonal", "Endometrial hyperplasia from unopposed estrogen.", "Persistent estrogenic stimulation increases glandular proliferation."],
          ["Pathologic :- Growth signals", "Benign prostatic hyperplasia.", "Androgen-dependent signalling promotes proliferation of glands and stroma."],
          ["Pathologic :- Viral stimulus", "A cutaneous wart.", "A viral infection drives local epithelial proliferation."],
        ]),
        flow("Mechanism :- Compensatory hyperplasia",
          ["Tissue mass is lost", "A need to replace functioning cells triggers local cytokines and growth factors."],
          ["Responsive cells enter the cell cycle", "Mature cells divide when they can. Progenitors can contribute when needed."],
          ["Cell number increases", "Growth normally slows once enough tissue mass has been restored."]),
        points("Hyperplasia and neoplasia",
          "Hyperplastic growth is generally controlled by its stimulus and may regress when the stimulus stops.",
          "Some types increase cancer risk. Endometrial hyperplasia with atypia is an important example. Benign prostatic hyperplasia is not a precursor of prostate cancer."),
      ],
    },
    {
      id: "atrophy", title: "Atrophy",
      blocks: [
        points("Definition and causes",
          "Atrophy is a reduction in cell size and often tissue mass after normal development. Cell number may also fall if some cells die.",
          "Physiologic example :- Uterine involution after delivery includes a reduction in myocyte size.",
          "Pathologic causes :- Disuse, denervation, reduced blood supply, malnutrition, loss of endocrine stimulation, prolonged pressure, and ageing."),
        flow("Mechanism :- How an atrophic cell gets smaller",
          ["Workload, nutrients, or support falls", "The cell needs fewer proteins and organelles."],
          ["Protein synthesis falls and breakdown increases", "The ubiquitin–proteasome pathway removes cellular proteins. Autophagy removes organelles through lysosomes."],
          ["Cell size and function decrease", "Long-standing atrophy can leave lipofuscin pigment in residual bodies. Some cells may be lost by apoptosis."]),
        points("A useful example", "After prolonged limb immobilisation, unused skeletal muscle shrinks. After nerve injury, loss of nerve supply can cause denervation atrophy."),
      ],
    },
    {
      id: "metaplasia", title: "Metaplasia",
      blocks: [
        points("Definition and causes",
          "Metaplasia is a potentially reversible change in which one mature cell type is replaced by another.",
          "Persistent irritation may favour a cell type better able to withstand the stress, sometimes at the cost of the original tissue function."),
        flow("Mechanism :- A new cell type develops",
          ["A chronic stimulus changes the local environment", "Inflammatory signals and growth factors alter the instructions received by stem or progenitor cells."],
          ["Differentiation is redirected", "New cells mature into a different epithelial or mesenchymal cell type."],
          ["The replacement lining meets the new stress", "The new lining may tolerate the insult better. Long exposure can increase the risk of dysplasia in some tissues."]),
        table(["Example", "Change", "Consequence"], [
          ["Smoker's bronchus", "Ciliated columnar epithelium is replaced by stratified squamous epithelium.", "Squamous cells tolerate irritation but provide less mucociliary clearance."],
          ["Barrett esophagus", "Distal esophageal squamous lining is replaced by intestinal-type columnar lining with goblet cells in the classic pattern.", "Chronic acid and bile reflux promote the change. Some patients progress to dysplasia or adenocarcinoma."],
          ["Connective tissue metaplasia", "Bone may form in injured soft tissue.", "Heterotopic ossification can follow injury."],
        ]),
        illustration("adaptations-barrett-metaplasia", "Normal multilayered esophageal squamous epithelium beside columnar intestinal metaplasia containing pale goblet cells.", [
          "Left :- Normal stratified squamous lining.",
          "Right :- Barrett-type columnar lining. Pale mucin-filled goblet cells identify intestinal differentiation.",
        ], 1774, 887),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Adaptation", "Main change", "Classic example"], [
        ["Hypertrophy", "Cells become larger through increased synthesis of proteins and organelles.", "Left ventricular hypertrophy in hypertension."],
        ["Hyperplasia", "More cells are produced through proliferation of cells or their precursors.", "Liver regrowth after partial resection."],
        ["Atrophy", "Cells shrink as synthesis falls and protein or organelle breakdown increases.", "Disuse atrophy after immobilisation."],
        ["Metaplasia", "A different mature cell type develops through altered differentiation.", "Squamous metaplasia in a smoker's bronchus."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 2", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["Robbins Basic Pathology, 10th ed. :- Cellular adaptations", "https://studylib.net/doc/27847299/robbins-basic-pathology-10th-edition"],
    ["Pathology: The Big Picture :- Cellular pathology", "https://accessmedicine.mhmedical.com/content.aspx?bookid=3646&sectionid=306589968"],
  ],
};
