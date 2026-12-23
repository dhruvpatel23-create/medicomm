import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Hemostasis and thrombosis",
  definition: [
    "Hemostasis is the regulated formation of a local plug at a site of vascular injury, while blood elsewhere remains fluid.",
    "Thrombosis is pathological formation of a solid mass from blood constituents within a vessel or the heart during life.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Normal response to vessel injury", types: [
      ["Primary hemostasis", "Platelets adhere, activate, and aggregate to form the initial plug."],
      ["Secondary hemostasis", "Coagulation generates thrombin and stabilising fibrin."],
      ["Clot limitation and removal", "Endothelial anticoagulants and fibrinolysis confine and later remove the plug."],
    ] },
    { group: "Pathological thrombosis", types: [
      ["Arterial or cardiac", "Often develops at a damaged surface or in turbulent flow. Platelets are prominent."],
      ["Venous", "Often develops in stasis. Many red cells are trapped in a fibrin network."],
    ] },
  ],
  highlightTerms: ["von Willebrand factor", "GPIb", "GPIIb/IIIa", "fibrinogen", "thromboxane A₂", "ADP", "tissue factor", "thrombin", "fibrin", "factor XIII", "antithrombin", "protein C", "protein S", "thrombomodulin", "plasmin", "Virchow’s triad", "endothelial dysfunction", "stasis", "turbulence", "hypercoagulability", "Factor V Leiden", "antiphospholipid syndrome", "lines of Zahn", "recanalisation"],
  sections: [
    {
      id: "primary", title: "Primary hemostasis",
      blocks: [
        flow("Mechanism :- Vessel injury to platelet plug",
          ["The vessel constricts briefly", "Local reflexes and endothelial endothelin limit blood loss while the plug forms."],
          ["Platelets adhere to the exposed subendothelium", "Von Willebrand factor links exposed collagen to platelet GPIb. Direct collagen receptors such as GPVI also help activate platelets."],
          ["Adherent platelets activate", "They change shape, release ADP, and produce thromboxane A₂. ADP and thromboxane recruit and activate additional platelets."],
          ["Platelets aggregate", "Activated GPIIb/IIIa binds fibrinogen, which bridges adjacent platelets and forms the initial plug."]),
      ],
    },
    {
      id: "secondary", title: "Secondary hemostasis and clot limitation",
      blocks: [
        flow("Mechanism :- Tissue factor to cross-linked fibrin",
          ["Injury exposes tissue factor", "Tissue factor binds factor VIIa. This complex activates factors X and IX and initiates coagulation."],
          ["Activated platelet surfaces amplify coagulation", "Factor IXa with VIIIa generates more Xa. Factor Xa with Va converts prothrombin to thrombin. Calcium and platelet phospholipid surfaces support these enzyme complexes."],
          ["Thrombin builds and reinforces the clot", "Thrombin converts fibrinogen into fibrin and activates factor XIII. Factor XIIIa cross-links fibrin. Thrombin also activates platelets and several clotting factors, amplifying the response."]),
        table(["Control", "Mechanism"], [
          ["Healthy endothelium", "Nitric oxide, prostacyclin, and ADP breakdown discourage platelet activation on intact vessel surfaces."],
          ["Endothelial anticoagulants", "Thrombomodulin-bound thrombin activates protein C. Activated protein C with protein S inactivates Va and VIIIa. Antithrombin inhibits thrombin and Xa. Tissue factor pathway inhibitor limits tissue-factor–initiated coagulation."],
          ["Fibrinolysis", "Endothelial tissue plasminogen activator helps convert plasminogen to plasmin on fibrin. Plasmin breaks down the clot. D-dimer is released when cross-linked fibrin is degraded."],
        ]),
      ],
    },
    {
      id: "triad", title: "Virchow’s triad",
      blocks: [
        flow("1. Endothelial injury or dysfunction",
          ["The vessel surface becomes prothrombotic", "Plaque rupture or physical injury exposes subendothelial collagen and von Willebrand factor. Activated endothelium can also lose its normal antithrombotic properties while the lining remains intact."],
          ["Platelets attach and coagulation is initiated", "Platelet GPIb binds von Willebrand factor at the exposed surface. Platelets activate and aggregate. Exposure of tissue factor in the vessel wall or plaque promotes thrombin production and fibrin formation."],
          ["Natural brakes weaken", "Endothelial activation can reduce thrombomodulin and protein C activity and can suppress fibrinolysis, allowing the clot to persist or extend. This mechanism is especially important in arterial and cardiac thrombosis."]),
        flow("2. Abnormal blood flow :- Stasis and turbulence",
          ["Stasis slows or pools blood", "Reduced calf muscle pumping during immobility, for example, encourages pooling in deep veins, particularly near venous valve pockets. Stasis also favours mural thrombosis in a poorly contracting cardiac chamber."],
          ["Turbulence disrupts orderly flow and stresses endothelium", "Plaques and vascular bifurcations disturb laminar flow. Aneurysms can create both turbulent flow and pockets of local stasis."],
          ["Both changes favour clot growth", "Platelets can contact the vessel lining more readily. Activated clotting factors are diluted and washed away less efficiently, and fresh anticoagulant activity is replenished more slowly. Endothelial activation can reinforce the process."]),
        flow("3. Hypercoagulability :- Increased clotting tendency",
          ["Procoagulant activity increases or anticoagulant control falls", "Inherited or acquired changes let thrombin generation and fibrin formation persist more readily once coagulation begins."],
          ["Inherited defects shift the balance towards clotting", "Factor V Leiden makes factor Va resistant to inactivation by activated protein C. The prothrombin G20210A variant raises prothrombin levels. Deficiency of antithrombin, protein C, or protein S removes anticoagulant restraint."],
          ["Acquired states can produce the same result by different routes", "Some tumours express procoagulant factors. Pregnancy and oestrogen exposure alter coagulation balance. Antiphospholipid syndrome promotes thrombosis through antibody-associated endothelial, platelet, and coagulation effects."]),
        table(["Main contributor", "Typical setting", "How the factors overlap"], [
          ["Endothelial injury", "Coronary plaque rupture.", "The plaque also disturbs flow. Platelet activation and thrombin production reinforce each other."],
          ["Stasis", "Deep venous thrombosis after prolonged immobility.", "An operation can add tissue injury and transient hypercoagulability to loss of the muscle pump."],
          ["Hypercoagulability", "Venous thrombosis in a patient with active malignancy.", "Immobility, vessel compression, or a venous catheter can add flow disturbance or endothelial injury."],
        ]),
      ],
    },
    {
      id: "morphology", title: "Arterial and venous thrombi",
      blocks: [
        table(["Feature", "Arterial thrombus", "Venous thrombus"], [
          ["Usual setting", "Plaque disruption or abnormal flow at a damaged surface.", "Stasis and hypercoagulability, often in deep leg veins."],
          ["Composition", "Relatively platelet- and fibrin-rich, often paler.", "Contains abundant entrapped red cells and fibrin, often darker."],
          ["Relation to lumen", "May be occlusive. Large arterial or cardiac thrombi can form along a wall and leave some lumen open.", "Often occlusive and can form a long cast of the vein."],
          ["Principal risk", "Downstream ischaemia or infarction, for example in the coronary circulation.", "Pulmonary embolism if part of a deep venous thrombus detaches."],
        ]),
        points("Lines of Zahn and postmortem clot",
          "Lines of Zahn are alternating pale platelet-fibrin layers and darker red cell-rich layers. They indicate formation in flowing blood and are usually more conspicuous in arterial and cardiac thrombi.",
          "A thrombus adheres at its point of origin. A postmortem clot is typically gelatinous and non-adherent. It can separate into dark-red and yellow layers without true lines of Zahn."),
      ],
    },
    {
      id: "fate", title: "Fate and consequences of a thrombus",
      blocks: [
        table(["Outcome", "What happens"], [
          ["Propagation", "More platelets and fibrin accumulate, increasing the risk of obstruction or embolisation."],
          ["Embolisation", "A fragment detaches and travels downstream."],
          ["Dissolution", "Fibrinolysis can largely remove a recent thrombus. Older organised thrombi are more resistant."],
          ["Organisation and recanalisation", "Endothelial cells, fibroblasts, and smooth muscle cells grow into the thrombus. Small vascular channels may restore part of the lumen."],
        ]),
        points("Disseminated intravascular coagulation",
          "Systemic activation of coagulation can deposit fibrin microthrombi and impair organ perfusion. Consumption of platelets and coagulation factors can cause bleeding at the same time."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["How do platelets stick and aggregate?", "vWF–GPIb mediates adhesion. Fibrinogen–GPIIb/IIIa bridges activated platelets."],
        ["What stabilises the plug?", "Tissue factor initiates thrombin generation. Thrombin forms fibrin and XIIIa cross-links it."],
        ["What limits the clot?", "Intact endothelium, antithrombin, protein C/protein S, tissue factor pathway inhibitor, and fibrinolysis."],
        ["How does Virchow’s triad cause thrombosis?", "Endothelial injury exposes adhesive matrix and initiates coagulation. Stasis and turbulence reduce washout and favour endothelial activation. Hypercoagulability raises clotting activity or weakens its natural brakes."],
        ["How do thrombi differ?", "Arterial :- relatively platelet-rich and associated with ischaemia. Venous :- red cell-rich and can embolise to the lungs."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Hemostasis and Thrombosis", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["NCBI Bookshelf :- Platelet Adhesion to Vascular Walls", "https://www.ncbi.nlm.nih.gov/books/NBK53456/"],
  ],
};
