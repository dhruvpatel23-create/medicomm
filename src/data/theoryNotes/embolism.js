import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Embolism",
  definition: [
    "An embolus is a detached solid, liquid, or gaseous mass carried by blood to a site away from its origin. Embolism is the resulting lodgement and obstruction.",
    "Most emboli are fragments of thrombi. Pulmonary thromboembolism usually begins in the deep veins and lodges in the pulmonary arterial tree.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Thromboembolism", types: [
      ["Pulmonary", "Venous clot travels through the right heart into a pulmonary artery."],
      ["Systemic arterial", "Often from the left heart or aorta, with emboli to organs such as the brain, limbs, kidneys, and spleen."],
      ["Paradoxical", "Venous clot enters systemic arteries through a route that permits right-to-left passage."],
    ] },
    { group: "Non-thrombotic embolism", types: [
      ["Fat or marrow, gas, and amniotic fluid", "Obstruction, endothelial injury, or systemic reactions vary with the embolic material."],
    ] },
  ],
  highlightTerms: ["embolus", "deep vein thrombosis", "pulmonary embolism", "saddle embolus", "pulmonary vascular resistance", "right ventricle", "haemorrhagic infarct", "dead space", "paradoxical embolism", "fat embolism syndrome", "decompression sickness", "CT pulmonary angiography", "anticoagulation", "reperfusion"],
  sections: [
    {
      id: "pe-pathogenesis", title: "Pulmonary embolism :- Source, route, and effects",
      blocks: [
        flow("Mechanism :- Deep venous thrombus to pulmonary arterial obstruction",
          ["A thrombus forms in a deep vein", "Many clinically important pulmonary emboli arise from proximal deep leg veins. Stasis, endothelial injury, and hypercoagulability contribute."],
          ["Part of the clot breaks away", "The embolus passes through the vena cava, right atrium, and right ventricle into the pulmonary arteries."],
          ["The embolus lodges according to its size", "A central embolus may straddle the main pulmonary arterial bifurcation as a saddle embolus. Smaller fragments may reach segmental or peripheral branches."],
          ["Ventilation and perfusion become mismatched", "Ventilated but underperfused lung increases physiological dead space. Redistribution of flow and other changes in ventilation–perfusion matching can cause hypoxaemia."],
          ["Large or multiple emboli can overload the right ventricle", "Obstruction and vasoconstriction raise pulmonary vascular resistance. The right ventricle dilates and its output falls, reducing left-sided filling and causing hypotension or obstructive shock."]),
        table(["Outcome", "What determines it"], [
          ["Small embolus", "May be clinically silent. The effect depends on clot burden and cardiopulmonary reserve."],
          ["Peripheral infarct", "A subpleural, wedge-shaped haemorrhagic infarct can occur, especially with impaired cardiopulmonary reserve. The bronchial arterial supply often limits infarction."],
          ["High-risk acute embolism", "Marked right ventricular failure can produce syncope, sustained hypotension, or cardiac arrest. Haemodynamic effects determine urgency."],
          ["Persistent obstruction", "Unresolved organised thrombi can raise pulmonary arterial pressure and cause chronic thromboembolic pulmonary hypertension."],
        ]),
      ],
    },
    {
      id: "other-emboli", title: "Systemic and non-thrombotic emboli",
      blocks: [
        table(["Type", "Mechanism and typical consequence"], [
          ["Systemic arterial thromboembolism", "A clot from the left heart or aorta lodges downstream. Atrial fibrillation and mural thrombus after myocardial infarction are classic sources. Ischaemia or infarction follows when collateral flow is inadequate."],
          ["Paradoxical embolism", "A venous embolus reaches the arterial side through a right-to-left pathway, for example across a patent foramen ovale under suitable pressure conditions."],
          ["Fat embolism syndrome", "Fat droplets after a long-bone or pelvic fracture can obstruct small vessels. Endothelial injury and inflammation contribute to respiratory distress, neurological change, and petechiae, usually after a delay."],
          ["Gas embolism and decompression sickness", "Gas bubbles obstruct circulation. In rapid decompression, dissolved nitrogen forms bubbles in tissues and blood, causing acute joint, respiratory, or neurological symptoms."],
          ["Amniotic fluid embolism", "An abrupt peripartum syndrome in which a maternal inflammatory and haemodynamic response can cause hypoxaemia, circulatory collapse, and disseminated intravascular coagulation."],
        ]),
      ],
    },
    {
      id: "pe-management", title: "Pulmonary embolism :- Recognition and management",
      blocks: [
        flow("Clinical sequence :- Assess, confirm, and treat",
          ["1. Check stability first", "Sudden dyspnoea, pleuritic pain, syncope, unexplained tachycardia or hypoxaemia can raise suspicion. Shock or cardiac arrest needs immediate emergency support and assessment in parallel."],
          ["2. Estimate clinical probability in stable patients", "Use a validated probability pathway. In appropriately selected low- or intermediate-probability adults, a negative D-dimer at the pathway’s threshold can rule out PE."],
          ["3. Confirm when imaging is indicated", "CT pulmonary angiography is the usual first imaging test. A ventilation–perfusion scan is an alternative when CT angiography is unsuitable."],
          ["4. Assess severity and start anticoagulation when appropriate", "Consider haemodynamics, right ventricular dysfunction, cardiac biomarkers, bleeding risk, and clinical severity. For a suitable stable adult, one oral regimen is apixaban 10 mg twice daily for 7 days, then 5 mg twice daily."],
          ["5. Consider urgent reperfusion if deterioration or shock warrants it", "An experienced team weighs systemic thrombolysis or procedural clot removal against bleeding risk and contraindications. Anticoagulation alone is usual for stable patients."],
          ["6. Reassess treatment duration and recovery", "Initial anticoagulation commonly lasts 3–6 months. Recurrence and bleeding risk guide longer therapy. Persistent dyspnoea after recovery warrants evaluation for chronic thromboembolic disease."]),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["Common source and route", "Deep leg vein → vena cava → right heart → pulmonary artery."],
        ["Why can PE cause shock?", "Pulmonary resistance rises abruptly → right ventricular failure → reduced left ventricular filling and systemic output."],
        ["Why is a pulmonary infarct red?", "Pulmonary arterial obstruction causes ischaemia. The residual bronchial supply and blood leakage can make the infarct haemorrhagic."],
        ["Management :- Acute PE", "Assess stability and probability, confirm by appropriate imaging, anticoagulate if feasible, consider urgent reperfusion in high-risk cases, and reassess duration and symptoms."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Embolism", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["AHA/ACC multisociety guideline (2026) :- Acute pulmonary embolism in adults", "https://www.jacc.org/doi/10.1016/j.jacc.2025.11.005"],
    ["DailyMed :- Apixaban prescribing information", "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e9481622-7cc6-418a-acb6-c5450daae9b0"],
  ],
};
