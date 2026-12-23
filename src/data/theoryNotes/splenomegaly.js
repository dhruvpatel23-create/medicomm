import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Splenomegaly",
  definition: [
    "Splenomegaly is enlargement of the spleen beyond its expected size. It can result from congestion, immune activation, increased blood-cell clearance, extramedullary blood formation or infiltration.",
    "Hypersplenism describes increased splenic sequestration or destruction of blood cells, causing one or more cytopenias.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Increased workload", types: [
      ["Congestive", "Impaired venous drainage."],
      ["Reactive or haemolytic", "Immune stimulation or increased removal of abnormal blood cells."],
    ] },
    { group: "Tissue expansion and infiltration", types: [
      ["Haematological", "Leukaemia, lymphoma or extramedullary haematopoiesis."],
      ["Storage and infiltrative", "Accumulation of stored material, amyloid or other infiltrates."],
    ] },
  ],
  highlightTerms: ["portal hypertension", "red pulp", "Gamna–Gandy bodies", "hypersplenism", "extramedullary haematopoiesis", "myelofibrosis", "CML", "Gaucher disease"],
  sections: [
    { id: "causes", title: "Causes and underlying mechanisms", blocks: [
      table(["Cause", "Mechanism and examples"], [
        ["Congestion", "Portal hypertension from cirrhosis, splenic vein obstruction, or systemic venous congestion impairs outflow, expanding red pulp."],
        ["Infections", "Malaria, visceral leishmaniasis, infectious mononucleosis and other systemic infections stimulate macrophages or lymphoid tissue."],
        ["Haemolytic disorders", ["Hereditary spherocytosis and thalassemia increase splenic clearance of abnormal red cells","Repeated infarction can eventually shrink the spleen in HbSS"]],
        ["Myeloproliferative neoplasms", "Primary myelofibrosis and CML can cause marked enlargement through neoplastic expansion and blood formation outside marrow."],
        ["Lymphoid malignancy", "Leukaemia and lymphoma can infiltrate splenic tissue."],
        ["Storage or infiltration", "Gaucher disease, amyloidosis and some other infiltrative disorders increase organ mass."],
        ["Autoimmune or inflammatory", "Rheumatoid arthritis with Felty syndrome, SLE and other chronic inflammatory states may expand or activate splenic immune tissue."],
      ]),
    ] },
    { id: "mechanisms", title: "Congestion, extramedullary haematopoiesis and hypersplenism", blocks: [
      table(["Pattern of splenic enlargement", "Gross and microscopic morphology"], [
        ["Acute reactive / infectious spleen", ["Soft, congested, dark-red spleen with expanded red pulp, macrophages and reactive lymphoid tissue","marked friability can occur in some infections"]], ["Chronic congestive spleen", ["Firm enlarged dark-red organ","Dilated sinusoids, fibrosis of cords and red pulp, focal haemorrhage and haemosiderin","Gamna–Gandy bodies are fibrotic nodules containing iron and sometimes calcium"]], ["Haemolytic spleen", "Expanded red pulp with increased macrophages and phagocytosis of abnormal erythrocytes; possible iron deposition."], ["Extramedullary haematopoiesis", "Myeloid and erythroid precursors and megakaryocytes expand splenic red pulp, especially in myelofibrosis."], ["Lymphoid neoplasia", "Diffuse or nodular infiltration by neoplastic lymphoid cells, with white-pulp and/or red-pulp predominance depending on type."], ["Storage / amyloid", ["Gaucher macrophages show fibrillary wrinkled-paper cytoplasm","Amyloid produces extracellular deposits in follicular or diffuse red-pulp patterns"]],
      ]),
      flow("Mechanism :- Congestive splenomegaly",
        ["Splenic venous pressure rises", "Portal or systemic venous obstruction increases pressure in the splenic red pulp."],
        ["Blood accumulates in sinuses and cords", "Long-standing congestion can cause fibrosis, small haemorrhages and siderofibrotic Gamna–Gandy bodies."],
        ["Blood-cell sequestration increases", "An enlarged functioning spleen may retain or remove more blood cells, producing thrombocytopenia, anemia or leucopenia."]),
      flow("Mechanism :- Extramedullary haematopoiesis",
        ["Normal marrow function becomes inadequate", "For example, fibrosis or severe chronic ineffective erythropoiesis limits effective blood formation."],
        ["Haematopoietic progenitors populate splenic niches", "The spleen becomes a site of erythroid and myeloid production."],
        ["Expansion increases organ size", "Marked enlargement can produce early satiety, left upper quadrant discomfort and hypersplenism."]),
      points("Massive splenomegaly", "Haematological :- CML, primary myelofibrosis, hairy cell leukemia, certain lymphomas.", "Infectious :- visceral leishmaniasis, chronic malaria.", "Other :- severe storage or haemoglobin disorders."),
      points("Hypersplenism diagnostic concept", "Splenomegaly with peripheral cytopenia(s).",
        "Preserved or compensatorily increased marrow production.",
        "Improvement after correction of splenic sequestration.",
        "Cytopenias often modest unless marrow failure, haemolysis or infection coexist.",
        "Thrombocytopenia often appears early due to platelet sequestration."),
      table(["Clinical clue", "Likely mechanism to investigate"], [
        ["Fever, travel or endemic exposure", "Malaria, visceral leishmaniasis and other infections."], ["Jaundice, reticulocytosis", "Haemolytic anemia; examine peripheral smear and haemolysis markers."], ["Ascites, portal collaterals", "Portal hypertension and congestive splenomegaly; assess liver and portal venous system."], ["Massive spleen with leukocytosis or leukoerythroblastosis", "Myeloproliferative neoplasm, including CML or myelofibrosis."], ["Lymphadenopathy, fever, night sweats, weight loss", "Lymphoid malignancy or chronic infection."],
      ]),
    ] },
    { id: "assessment", title: "Clinical assessment and management", blocks: [
      flow("Clinical sequence",
        ["Assess symptoms and examination", "Look for fever, weight loss, left upper quadrant discomfort, jaundice, lymphadenopathy or portal-hypertension signs. Confirm enlargement when necessary with ultrasound."],
        ["Investigate the likely mechanism", "CBC and smear, liver profile and targeted infection testing are common first steps. Haematological testing or imaging is directed by findings."],
        ["Treat the underlying cause", "Manage infection, portal hypertension, haemolysis or neoplasia as appropriate. Selected cases of symptomatic enlargement or hypersplenism require specialist consideration of spleen-directed therapy."]),
      points("Complications and prevention", "Marked enlargement :- early satiety and discomfort.",
        "Infarction :- acute pain.",
        "Rupture :- severe left upper quadrant pain, referred shoulder pain or shock.",
        "Avoid activities risking abdominal trauma in marked splenomegaly.",
        "After splenectomy :- vaccines, urgent fever assessment and individualised infection prophylaxis against encapsulated organisms."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Remember"], [
      ["Causes", "Congestive, infectious/reactive, haemolytic, myeloid or lymphoid neoplastic, storage and autoimmune."],
      ["Massive spleen", "Think of myelofibrosis, CML, hairy cell leukemia, selected infections and infiltrative disorders."],
      ["Hypersplenism", "Sequestration or excessive clearance produces cytopenias."],
      ["Management", "Confirm enlargement, identify the mechanism and treat the underlying disease."],
    ])] },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Spleen and hematolymphoid disorders", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Merck Manual Professional :- Splenomegaly", "https://www.merckmanuals.com/professional/hematology/spleen-disorders/splenomegaly"],
  ],
};
