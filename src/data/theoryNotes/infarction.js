export default {
  title: "Infarction",
  definition: [
    "An infarct is an area of tissue death caused by loss of arterial blood supply or blockage of venous drainage.",
    "Ischemia means too little blood flow. It becomes infarction when cells die.",
  ],
  classification: [
    { group: "By colour", types: [["Red (hemorrhagic)", "Blood collects in the infarct, as in the lung."], ["White (anemic)", "Little blood enters the infarct, as in the kidney."]] },
    { group: "By infection", types: [["Bland", "Sterile infarct."], ["Septic", "Infected infarct, as with an infected embolus."]] },
  ],
  sections: [
    {
      id: "causes", title: "Causes and mechanism",
      blocks: [
        { points: ["Most infarcts follow an arterial clot or embolus.", "A blocked vein can also cause infarction when there is too little alternative drainage."] },
        { headers: ["Cause", "How it interrupts blood flow", "Example"], rows: [
          ["Arterial thrombosis", "A clot forms locally, often over a disrupted atherosclerotic plaque.", "Coronary artery thrombosis causing myocardial infarction."],
          ["Arterial embolism", "Material travelling in the bloodstream lodges in an artery downstream.", "A left-sided cardiac embolus lodging in a renal or cerebral artery."],
          ["Venous outflow block", "Back pressure raises capillary pressure and eventually reduces arterial inflow.", "Ovarian or testicular torsion. Mesenteric venous thrombosis."],
          ["Other arterial causes", "Spasm, expansion of a plaque by hemorrhage, external compression, or traumatic disruption of a vessel.", "A mass compressing an artery or a twisted bowel loop compressing its vessels."],
          ["Systemic hypoperfusion", "Severe hypotension reduces perfusion, especially at the junction of two arterial territories.", "Cerebral watershed infarcts after profound shock."],
        ] },
        { label: "How ischemia becomes infarction", flow: [
          ["Blood flow falls", "Arterial inflow stops or venous outflow is blocked."],
          ["Cells lose oxygen and fuel", "Oxidative phosphorylation falls and ATP is depleted."],
          ["Cell injury worsens", "Ion pumps fail, cells swell, and anaerobic glycolysis increases acidity."],
          ["The damage becomes irreversible", "Persistent ischemia injures mitochondria and cell membranes. Cells die in the affected territory."],
          ["The tissue is cleared and repaired", "Inflammation removes dead cells. The final result depends on the organ and whether infection is present."],
        ] },
      ],
    },
    {
      id: "types", title: "Red, white, and septic infarcts",
      blocks: [
        { image: "/theory-notes/pathology/infarction.webp", alt: "Digital gross pathology illustration showing a pale wedge in the kidney and a dark hemorrhagic wedge reaching the surface of the lung.", width: 1774, height: 887,
          labels: ["Left · White renal infarct. The pale wedge has a broad base at the cortex.", "Right · Red pulmonary infarct. The hemorrhagic wedge has a broad base at the pleura."],
          caption: "Generated teaching illustration of gross specimens." },
        { headers: ["Feature", "Red (hemorrhagic)", "White (pale or anemic)"], rows: [
          ["Why it looks this way", "Blood enters or remains trapped in the necrotic area.", "Dense tissue and poor collateral flow limit bleeding into the necrotic area."],
          ["Typical settings", "Venous occlusion, loose tissue, dual blood supply, pre-existing congestion, or restoration of flow to tissue that has already died.", "Arterial occlusion in a dense, solid organ with end-arterial or limited collateral supply."],
          ["Examples", "Lung after pulmonary embolism, twisted ovary or testis, and small bowel infarction.", "Kidney, spleen, and most myocardial infarcts before reperfusion."],
          ["Gross change over time", "Initially dark red and may turn reddish brown as macrophages accumulate hemosiderin.", "A pale area becomes sharply outlined and may have a red rim of inflammation."],
        ] },
        { title: "Why a pulmonary infarct can be red", points: ["A pulmonary embolus blocks a branch of the pulmonary artery.", "The bronchial circulation can still supply some blood. When the tissue dies, blood can leak into the alveoli.", "If the remaining blood supply is sufficient, the lung tissue survives."] },
        { title: "How an infarct becomes septic", points: ["An infected embolus can carry organisms into the tissue, for example from an infective endocarditis vegetation.", "A sterile infarct can also become infected later. The infected tissue may form an abscess."] },
      ],
    },
    {
      id: "morphology", title: "Gross appearance, microscopy, and healing",
      blocks: [
        { title: "Gross appearance", points: ["Often wedge-shaped. The apex points towards the blocked vessel and the base faces the organ surface.", "The edges become clearer as inflammation develops.", "An affected serosal surface may have a thin coat of fibrin."] },
        { title: "Microscopy", points: ["Most organs show coagulative necrosis. Cells become pink and lose their nuclei, but their outlines remain visible for a time.", "Very early lesions may show little change under the microscope.", "In the brain, liquefactive necrosis softens the tissue and can leave a cavity."] },
        { image: "/theory-notes/pathology/infarction-microscopy.webp", alt: "Illustrated microscopy comparison showing pink outlines of dead kidney tubules and a cavity with macrophages in infarcted brain tissue.", width: 1774, height: 887,
          labels: ["Left · Coagulative necrosis. Kidney tubule outlines remain visible after nuclei disappear.", "Right · Liquefactive necrosis. Brain tissue breaks down, with foamy macrophages around the cavity."],
          caption: "Generated microscopy illustration." },
        { label: "How a sterile infarct heals in most solid organs", flow: [
          ["Necrotic tissue", "The affected area loses viable cells."],
          ["Inflammation starts at the surviving edge", "Neutrophils arrive first. Macrophages then remove dead tissue and blood."],
          ["Granulation tissue grows in from the edge", "New capillaries and fibroblasts enter from viable tissue."],
          ["A scar forms", "Collagen replaces most of the dead tissue. In the brain, a cavity can remain with reactive gliosis at its edge."],
        ] },
      ],
    },
    {
      id: "determinants", title: "What determines whether an infarct develops?",
      blocks: [
        { headers: ["Factor", "Why it matters", "Example"], rows: [
          ["Vascular supply", "Collateral vessels or a second blood supply can keep tissue alive. End-arterial territories have little backup.", "The liver has portal venous and hepatic arterial inflow. A renal arterial branch supplies a more vulnerable territory."],
          ["Speed of occlusion", "Slow narrowing gives collateral channels time to enlarge. A sudden embolus leaves little time to adapt.", "A slowly narrowing artery may be tolerated better than sudden closure of the same vessel."],
          ["Tissue sensitivity", "Cells vary in how long they can survive severe loss of oxygen.", "Neurons can sustain irreversible injury within minutes of profound ischemia. Fibroblasts tolerate deprivation longer."],
          ["Oxygen content of blood", "Poor oxygenation or severe anemia reduces the oxygen delivered by whatever flow remains.", "A drop in perfusion is more damaging in a patient with marked hypoxemia."],
        ] },
      ],
    },
    {
      id: "outcomes", title: "Organ effects and clinical management",
      blocks: [
        { points: ["Symptoms depend on where the infarct occurs and how much tissue is lost.", "Dead tissue cannot recover. Early treatment can save tissue that is still alive."] },
        { headers: ["Site", "What the damage causes", "Management principle"], rows: [
          ["Heart", "Loss of contracting muscle can cause arrhythmias, heart failure or shock. Major infarcts can lead to rupture.", "For acute STEMI, urgent reperfusion, usually by primary percutaneous coronary intervention (PCI) when available in time."],
          ["Brain", "Loss of function matches the affected vascular territory. Swelling or hemorrhagic transformation can complicate the infarct.", "Urgent brain imaging to distinguish ischemia from hemorrhage. Eligible patients can receive intravenous thrombolysis or thrombectomy, depending on the findings."],
          ["Bowel", "Full-thickness necrosis can cause perforation, peritonitis and sepsis.", "Urgent assessment for revascularisation. Resect nonviable bowel when present and reassess uncertain segments as needed."],
          ["Lung", "A peripheral lesion may cause pleuritic pain or hemoptysis. A large embolus can compromise circulation.", "Anticoagulation is the main treatment for acute pulmonary embolism when safe. High-risk patients may need additional reperfusion treatment."],
          ["Kidney or spleen", "A small infarct may cause flank or left upper abdominal pain. The dead area usually heals by scarring.", "Find the cause, such as a cardiac embolic source, to guide prevention of further events."],
        ] },
        { title: "Example · Renal infarct", points: ["A patient with atrial fibrillation develops sudden flank pain.", "Contrast imaging shows a wedge of reduced enhancement in the kidney. The wedge marks the territory of a blocked arterial branch."] },
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [{ headers: ["What to recall", "Core finding"], rows: [
        ["Definition", "Ischemic tissue necrosis due to obstruction of arterial inflow or venous outflow."],
        ["Red versus white", "Red when blood can collect in the dead tissue. White after arterial occlusion in a dense organ with limited collateral supply."],
        ["Shape and histology", "Often a wedge with the apex toward the vessel. Usually coagulative necrosis, with liquefaction in the brain."],
        ["Outcome", "Scar in most solid organs, a cavity with gliosis in the brain, and possible abscess in a septic infarct."],
        ["Management", "Identify the organ and cause urgently, assess remaining viable tissue, restore perfusion where indicated, and treat complications."],
      ] }],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 4 · Infarction", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["AHA / ACC · 2025 acute coronary syndromes guideline", "https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009"],
    ["AHA / ASA · 2026 acute ischemic stroke guideline", "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513"],
    ["AHA / ACC · 2026 acute pulmonary embolism guideline", "https://www.jacc.org/doi/10.1016/j.jacc.2025.11.005"],
    ["World Society of Emergency Surgery · Acute mesenteric ischemia", "https://wjes.biomedcentral.com/articles/10.1186/s13017-022-00443-x"],
  ],
};
