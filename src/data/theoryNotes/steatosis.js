import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Steatosis and fatty liver",
  definition: [
    "Steatosis, or fatty change, is abnormal accumulation of triglycerides inside parenchymal cells. In the liver, the fat collects inside hepatocytes.",
    "The liver is the main site because it processes fatty acids. Fatty change can also occur in the heart, skeletal muscle, and kidney.",
    "In liver histology, a common threshold for clinically recognised steatosis is fat in at least 5% of hepatocytes.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Macrovesicular", types: [["Typical large-droplet pattern", "A large fat droplet pushes the hepatocyte nucleus towards the edge."], ["Common settings", "Metabolic dysfunction and alcohol-associated liver disease."]] },
    { group: "Microvesicular", types: [["True fine-droplet pattern", "Many tiny droplets make the cytoplasm foamy, with a central nucleus."], ["Common settings", "Mitochondrial injury, including acute fatty liver of pregnancy and some drug injuries."]] },
  ],
  highlightTerms: [
    "steatosis", "triglycerides", "hepatocytes", "macrovesicular", "microvesicular", "insulin resistance", "de novo lipogenesis",
    "β-oxidation", "VLDL", "apoproteins", "NADH/NAD⁺ ratio", "acetaldehyde", "zone 3", "Oil Red O", "Sudan black",
    "MASLD", "MetALD", "MASH", "steatohepatitis", "hepatocyte ballooning", "lobular inflammation", "Mallory–Denk bodies",
    "perisinusoidal fibrosis", "fibrosis", "cirrhosis", "FIB-4", "elastography", "acute fatty liver of pregnancy",
  ],
  sections: [
    {
      id: "causes", title: "Causes and clinical groups",
      blocks: [
        table(["Cause", "Example or clue", "Usual effect"], [
          ["Metabolic dysfunction", "Central obesity, insulin resistance, type 2 diabetes, or dyslipidemia.", "Increases fatty acid delivery and fat synthesis. Macrovesicular steatosis is usual."],
          ["Alcohol", "Sustained excess alcohol intake.", "Shifts hepatic metabolism towards fat accumulation. Steatosis often begins in zone 3."],
          ["Drugs and toxins", "Examples include valproate, amiodarone, and high-dose intravenous tetracycline.", "The pattern depends on the drug. Mitochondrial toxicity can cause microvesicular steatosis."],
          ["Nutrition", "Severe protein malnutrition, rapid weight loss, or long-term parenteral nutrition.", "Fat delivery or synthesis may rise, or triglyceride export can fall."],
          ["Impaired oxidation or oxygen supply", "Acute fatty liver of pregnancy, inherited fatty-acid oxidation disorders, or severe hypoxia.", "Mitochondria cannot oxidise fatty acids normally. Diffuse microvesicular fat can signal severe acute injury."],
        ]),
        points("Current terminology for steatotic liver disease (SLD)",
          "MASLD :- Steatotic liver disease with at least one cardiometabolic risk factor, in the appropriate alcohol and aetiologic context. Older books use NAFLD.",
          "MetALD :- Metabolic dysfunction with alcohol intake in the defined intermediate range. Alcohol-associated liver disease (ALD) describes disease chiefly associated with alcohol exposure.",
          "Other groups include identified causes such as drugs or inherited disease, and cryptogenic SLD when the cause is unknown.",
          "MASH :- Steatohepatitis in MASLD. The older name is NASH. The key histologic changes are steatosis, hepatocyte ballooning, and lobular inflammation."),
      ],
    },
    {
      id: "mechanisms", title: "Mechanisms of triglyceride accumulation",
      blocks: [
        points("Normal handling of fat",
          "The liver takes up fatty acids from blood and also makes fatty acids from other fuels.",
          "Hepatocytes can oxidise fatty acids for energy or turn them into triglycerides. To leave the liver, triglycerides are packaged with apoproteins such as apoB in VLDL."),
        flow("Mechanism :- How fatty change develops",
          ["Fatty acids reach the hepatocyte or are made there", "Greater delivery from adipose tissue or increased de novo lipogenesis raises the incoming fat load."],
          ["Disposal or export cannot keep up", "Mitochondrial β-oxidation may fall. Impaired apoprotein synthesis or VLDL assembly can reduce export."],
          ["Triglycerides collect as cytoplasmic droplets", "When the imbalance persists, droplets enlarge or become more numerous. The resulting pattern is called steatosis."]),
        flow("Mechanism :- Alcohol-associated fatty liver",
          ["Ethanol is metabolised in hepatocytes", "Alcohol dehydrogenase converts ethanol to acetaldehyde. Aldehyde dehydrogenase then converts it to acetate."],
          ["The NADH/NAD⁺ ratio rises", "This redox change reduces fatty-acid oxidation and favours triglyceride accumulation."],
          ["Fat builds up, especially near central veins", "Alcohol also alters pathways for fat synthesis and export. Acetaldehyde and oxidative stress can promote further injury."]),
        flow("Mechanism :- Metabolic dysfunction-associated steatosis",
          ["Insulin resistance increases fatty-acid delivery from adipose tissue", "Insulin no longer suppresses fat breakdown effectively."],
          ["The liver also makes more fat", "Excess substrate and metabolic signalling increase de novo lipogenesis."],
          ["Hepatocytes accumulate triglycerides", "In some patients, toxic lipid intermediates and oxidative or metabolic injury promote steatohepatitis and fibrosis."]),
      ],
    },
    {
      id: "morphology", title: "Gross appearance and microscopy",
      blocks: [
        points("Gross appearance",
          "Mild fatty change may be difficult to see. In marked fatty change, the liver is enlarged, soft, yellow, and greasy, often with rounded edges."),
        illustration("fatty-liver-gross", "Paired cut surfaces comparing a brown normal liver with a pale enlarged steatotic liver.", [
          "Left :- Normal liver with a reddish-brown cut surface.",
          "Right :- Fatty liver with a pale yellow cut surface and a rounded edge.",
        ], 1774, 887),
        table(["Feature", "Macrovesicular steatosis", "Microvesicular steatosis"], [
          ["Fat droplets", "One large droplet or several distinct droplets. In the classic large-droplet pattern, one vacuole fills much of the cytoplasm.", "Numerous very fine droplets create a foamy cytoplasm."],
          ["Nucleus", "Often flattened and pushed to the periphery by a large droplet.", "Usually remains central."],
          ["Examples", "MASLD, alcohol-associated liver disease, and some drug injuries.", "Acute fatty liver of pregnancy, some mitochondrial or drug injuries, and Reye syndrome."],
        ]),
        illustration("fatty-liver-microscopy", "Two liver microscopy fields showing large clear vacuoles with displaced nuclei and fine foamy droplets with central nuclei.", [
          "1. Macrovesicular steatosis :- A large vacuole displaces the nucleus.",
          "2. Microvesicular steatosis :- Tiny droplets surround a central nucleus.",
        ], 1774, 887, [[34, 44], [68, 26]]),
        points("Stains, grade, and associated damage",
          "Routine paraffin processing dissolves fat, leaving clear vacuoles on H&E. Oil Red O or Sudan black demonstrates lipid in frozen sections.",
          "A commonly used histologic grade is S0 :- <5%, S1 :- 5–33%, S2 :- 34–66%, S3 :- >66% of hepatocytes affected. Steatosis grade describes fat burden. Fibrosis is staged separately.",
          "In steatohepatitis, look for hepatocyte ballooning and lobular inflammation. Mallory–Denk bodies can occur but are not specific for alcohol.",
          "Early fibrosis often surrounds hepatocytes and sinusoids in zone 3. With progression, bridging fibrosis and cirrhosis may develop."),
      ],
    },
    {
      id: "clinical", title: "Clinical findings, diagnosis, and management",
      blocks: [
        points("Clinical findings",
          "Simple fatty liver is often asymptomatic and found on imaging or blood tests. Some patients have fatigue, mild right upper abdominal discomfort, or hepatomegaly.",
          "ALT and AST can be mildly elevated. Normal liver enzymes do not exclude steatohepatitis or advanced fibrosis.",
          "Simple steatosis may regress when the cause is corrected. Progressive disease can lead to fibrosis, cirrhosis, and hepatocellular carcinoma."),
        flow("Diagnostic sequence :- From suspected steatosis to fibrosis assessment",
          ["Identify steatosis and assess the context", "Review alcohol exposure, medicines, metabolic risk factors, and alternatives suggested by the history or tests. Ultrasound may show a bright liver but can miss mild fat."],
          ["Estimate the risk of advanced fibrosis", "In appropriate adults with suspected MASLD, FIB-4 uses age, AST, ALT, and platelets as an initial risk tool."],
          ["Use a second test when risk is elevated or uncertain", "Elastography measures liver stiffness. Refer when advanced fibrosis is suspected or tests disagree."],
          ["Reserve biopsy for selected cases", "Histology can settle an uncertain diagnosis and directly show ballooning, inflammation, and fibrosis."]),
        points("Management :- Treat the cause and assess fibrosis",
          "Metabolic disease :- Use nutrition and physical activity, and manage diabetes, lipids, and cardiovascular risk. For adults with overweight and MASLD, a sustained weight reduction of at least 5% can reduce liver fat. Greater loss may be needed to improve inflammation or fibrosis.",
          "Alcohol-associated disease :- Address alcohol use and support abstinence. Review potentially causative medicines with the treating clinician.",
          "Advanced fibrosis or cirrhosis needs specialist care. Suspected acute fatty liver of pregnancy requires urgent obstetric and specialist assessment."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What accumulates?", "Triglycerides inside parenchymal cells, most often hepatocytes."],
        ["Why does fat build up?", "More fatty acid delivery or synthesis, less oxidation, or less VLDL export."],
        ["Macrovesicular versus microvesicular", "A large droplet often displaces the nucleus. Many very fine droplets usually leave the nucleus central."],
        ["What makes it steatohepatitis?", "Steatosis with hepatocyte ballooning and lobular inflammation. Fibrosis can develop."],
        ["Management", "Identify the cause, treat metabolic or alcohol-related risk, and assess the likelihood of advanced fibrosis."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapters 2 and 18", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["AASLD :- A beginner's guide to liver histopathology", "https://www.aasld.org/liver-fellow-network/core-series/clinical-pearls/beginners-guide-liver-histopathology"],
    ["Histopathology of fatty liver :- Droplets, stains, and grading", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2980677/"],
    ["EASL–EASD–EASO :- MASLD definitions, risk assessment, and management", "https://www.journal-of-hepatology.eu/article/S0168-8278%2824%2900329-5/fulltext"],
  ],
};
