import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Hemophilia and coagulation disorders",
  definition: [
    "Hemophilia is an inherited deficiency of a coagulation factor that impairs stable fibrin clot formation. Hemophilia A affects factor VIII and hemophilia B affects factor IX.",
    "Disseminated intravascular coagulation (DIC) is systemic pathological activation of coagulation, with microvascular thrombosis, consumption of haemostatic components, and variable bleeding.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Inherited factor deficiency", types: [
      ["Hemophilia A", "Factor VIII deficiency, usually X-linked."],
      ["Hemophilia B", "Factor IX deficiency, usually X-linked."],
    ] },
    { group: "Acquired coagulation disturbance", types: [
      ["DIC", "Systemic coagulation activation secondary to an underlying disorder."],
      ["Acquired factor inhibitor", "An antibody inhibits a factor, classically factor VIII in acquired hemophilia."],
    ] },
  ],
  highlightTerms: ["factor VIII", "factor IX", "X-linked", "tenase", "haemarthrosis", "aPTT", "mixing study", "Bethesda assay", "tissue factor", "DIC", "microthrombi", "schistocytes", "D-dimer", "fibrinogen"],
  sections: [
    { id: "hemophilia", title: "Hemophilia A and B :- Mechanism and clinical features", blocks: [
      table(["Disorder", "Defect and inheritance"], [
        ["Hemophilia A", ["Factor VIII deficiency, F8 on X chromosome","Most common inherited hemophilia","severe cases frequently have intron 22 inversion"]], ["Hemophilia B (Christmas disease)", ["Factor IX deficiency, F9 on X chromosome","Clinically resembles hemophilia A and requires factor assay for distinction"]], ["Factor XI deficiency (sometimes called hemophilia C)", "Autosomal inheritance, typically variable postoperative or mucosal bleeding, with spontaneous haemarthrosis less typical."], ["Acquired hemophilia A", ["Autoantibody against factor VIII, often no prior personal or family history","Presents with soft-tissue or mucosal bleeding and isolated prolonged aPTT"]],
      ]),
      flow("Mechanism :- Intrinsic tenase deficiency",
        ["F8 or F9 pathogenic variants reduce coagulation factor activity", "X-linked inheritance commonly affects males. Females with low factor levels can also have bleeding symptoms."],
        ["Intrinsic tenase has reduced activity", "IXa and VIIIa normally form a complex on activated platelet phospholipids, accelerating factor X activation."],
        ["Thrombin amplification and fibrin formation are impaired", "The early platelet plug may form, but inadequate fibrin reinforcement makes deep or delayed bleeding more likely."]),
      table(["Factor activity", "Severity"], [
        ["Below 1 IU/dL (<1%)", "Severe. Spontaneous joint and muscle bleeds are common."],
        ["1–5 IU/dL", "Moderate. Bleeding may follow minor trauma and can occasionally be spontaneous."],
        ["Above 5 to below 40 IU/dL", "Mild. Bleeding often follows surgery or significant trauma."],
      ]),
      points("Clinical features", "Haemarthrosis :- knees, ankles, elbows; repeated bleeds cause chronic arthropathy.",
        "Deep muscle haematomas and delayed postoperative bleeding.",
        "Intracranial bleeding is an emergency."),
      flow("Mechanism :- Hemophilic arthropathy", ["Recurrent haemarthrosis", "Blood enters joint cavity after spontaneous bleeding or minor trauma."], ["Iron deposition and inflammatory synovitis", "Haemosiderin accumulation promotes synovial proliferation and local inflammatory damage."], ["Cartilage destruction and fibrosis", "Repeated bleeding, synovial inflammation and cartilage injury result in restricted movement and deformity."]),
    ] },
    { id: "hemophilia-labs", title: "Laboratory diagnosis and treatment of hemophilia", blocks: [
      flow("Diagnostic sequence",
        ["Screen", "CBC usually shows normal platelets. PT is usually normal. aPTT may be prolonged, although mild disease can have a normal screening result."],
        ["Investigate a prolonged aPTT", "A mixing study that corrects suggests a factor deficiency. Persistent or time-dependent failure to correct raises concern for an inhibitor or another interference."],
        ["Confirm and subtype", "Measure factor VIII and IX activity. If VIII is low, consider von Willebrand disease where appropriate. Genetic testing may assist confirmation and counselling."],
        ["Assess inhibitors", "Use appropriate inhibitor testing, such as a Bethesda or Nijmegen-modified Bethesda assay, when indicated."]),
      points("Treatment", "Significant acute bleeding :- replace deficient factor VIII or IX.",
        "Choose product, dose and duration by bleed site, severity, recovery and patient factors.",
        "Arrange prophylaxis; emicizumab is a non-factor option in hemophilia A.",
        "Inhibitors require a different treatment approach."),
      points("Factor VIII replacement principle", "Without an inhibitor, 1 IU/kg IV standard-half-life VIII raises activity by about 2 IU/dL.",
        "Example :- 50 kg × desired rise 40 IU/dL ÷ 2 = 1,000 IU.",
        "Bleed site determines target, repeat interval and duration.",
        "Verify factor recovery and trough levels; individualise product and regimen."),
      table(["Laboratory feature", "Hemophilia A/B", "von Willebrand disease", "DIC"], [
        ["Platelet count", "Normal", "Usually normal", "Often reduced"], ["PT", "Normal", "Normal", "Often prolonged"], ["aPTT", "Often prolonged", "Normal or prolonged when VIII is low", "Variable or prolonged"], ["Clinical pattern", "Deep bleeding, haemarthrosis", "Mucocutaneous bleeding, menorrhagia", "Bleeding and/or microvascular thrombosis"], ["Confirmatory tests", "VIII/IX assays and inhibitors", "VWF antigen/activity and VIII assay", "Fibrin markers, fibrinogen trend and clinical trigger"],
      ]),
    ] },
    { id: "dic", title: "Disseminated intravascular coagulation", blocks: [
      table(["Trigger", "Examples"], [
        ["Infection", "Severe sepsis."], ["Obstetric", "Placental abruption or amniotic fluid embolism."],
        ["Malignancy", "Acute promyelocytic leukemia and some solid tumours."], ["Tissue injury", "Major trauma, shock and burns."],
      ]),
      flow("Mechanism :- Thrombosis and bleeding occur together",
        ["A systemic stimulus activates tissue factor and endothelium", "Sepsis, damaged tissue or malignant cells can generate procoagulant signals."],
        ["Thrombin generation becomes widespread", "Fibrin accumulates in small vessels, with reduced anticoagulant restraint and variable fibrinolysis."],
        ["Microthrombi obstruct perfusion", "Renal, pulmonary and other organ injury can follow. Red cells passing through damaged microvessels can fragment into schistocytes."],
        ["Platelets and factors are consumed", "Consumption and fibrinolysis impair haemostasis. Bleeding can occur at wounds, mucosa or puncture sites while thrombosis persists."]),
      points("Natural anticoagulants and fibrinolysis", "Endothelial injury and cytokines ↓ thrombomodulin–protein C activity; antithrombin may be depleted.",
        "Sepsis :- increased PAI-1 inhibits fibrinolysis → persistent microthrombi.",
        "Acute promyelocytic leukemia :- excessive fibrinolysis contributes to bleeding."),
      table(["Clinical pattern", "Features"], [
        ["Acute, rapidly evolving DIC", ["Sepsis, trauma or obstetric catastrophe may cause widespread bleeding, petechiae, ecchymoses, oozing from venepuncture sites and multiorgan dysfunction","Platelets and fibrinogen fall and PT usually prolongs"]], ["Slowly evolving DIC", ["Occurs with some malignancies and vascular abnormalities","thrombosis may predominate with modest thrombocytopenia and less marked clotting-test changes"]], ["Morphology and complications", ["Fibrin microthrombi in renal glomeruli, pulmonary capillaries, brain, adrenals and other beds may cause ischaemia, cortical necrosis, shock and multiorgan failure","Purpura fulminans reflects severe cutaneous microvascular thrombosis"]],
      ]),
      table(["Laboratory finding", "Interpretation"], [
        ["Platelets", "Often falling or low."], ["PT and aPTT", "PT often prolongs. aPTT is variable."],
        ["D-dimer", "Increases with breakdown of cross-linked fibrin."], ["Fibrinogen", "May fall in severe consumption but can be normal or elevated early during inflammation."],
        ["Blood film", "Schistocytes may be present."],
      ]),
      points("Diagnosis and treatment", "Compatible underlying disorder plus serial coagulation tests.",
        "ISTH overt DIC score :- platelets, PT prolongation, fibrin-related markers and fibrinogen.",
        "Urgently treat the trigger.",
        "Blood components according to bleeding, procedures and measured deficits.",
        "Anticoagulation depends on clinical phenotype."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Question", "Remember"], [
      ["Hemophilia A versus B", "VIII versus IX deficiency. Both impair intrinsic tenase and fibrin reinforcement."],
      ["Hemophilia laboratory pattern", "Usually normal PT and platelets, possible prolonged aPTT, and reduced factor VIII or IX activity."],
      ["DIC mechanism", "Systemic thrombin generation → microthrombi → consumption and variable fibrinolysis."],
      ["Treatment :- Hemophilia", "Control significant bleeding by appropriate factor-directed therapy, screen for inhibitors, and arrange individualised prophylaxis."],
      ["Treatment :- DIC", "Treat the trigger, monitor coagulation and organ function, and use haemostatic support according to bleeding and deficits."],
    ])] },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Bleeding Disorders", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["WFH Guidelines, 3rd edition", "https://onlinelibrary.wiley.com/doi/full/10.1111/hae.14046"],
    ["ISTH :- Updated definition and scoring of DIC (2025)", "https://www.jthjournal.org/article/S1538-7836%2825%2900220-X/fulltext"],
    ["Merck Manual :- DIC clinical and laboratory findings", "https://www.merckmanuals.com/professional/hematology/coagulation-disorders/disseminated-intravascular-coagulation-dic"],
  ],
};
