import { flow, illustration, points, table } from "./noteBlocks.js";

export default {
  title: "Gangrene",
  definition: [
    "Gangrene is grossly visible tissue death, usually involving a limb, digit, or segment of an internal organ.",
    "Dry gangrene is mainly ischemic. Wet gangrene is necrotic tissue with infection. Gas gangrene is a rapidly progressive form of infectious muscle necrosis.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Predominantly ischemic", types: [["Dry gangrene", "Slow arterial insufficiency produces dry, shrunken tissue with a clear border."]] },
    { group: "Infected tissue", types: [["Wet gangrene", "Infected necrotic tissue becomes swollen and breaks down."], ["Gas gangrene", "Clostridial myonecrosis with rapid progression and systemic toxicity."]] },
  ],
  highlightTerms: [
    "dry gangrene", "wet gangrene", "gas gangrene", "myonecrosis", "ischemia", "coagulative necrosis", "liquefactive necrosis",
    "mummification", "demarcation", "line of demarcation", "bullae", "crepitus", "sepsis", "peripheral artery disease",
    "Clostridium perfringens", "Clostridium septicum", "ankle–brachial index", "toe pressure", "Doppler", "revascularisation",
    "debridement", "amputation", "source control", "penicillin G", "clindamycin", "viable tissue",
  ],
  sections: [
    {
      id: "dry", title: "Dry gangrene",
      blocks: [
        points("Causes and sites",
          "Usually follows severe chronic arterial insufficiency, most often in the toes or distal foot. Peripheral artery disease and diabetes are common settings.",
          "Other causes of distal ischemic necrosis include embolic disease, thromboangiitis obliterans, and severe cold injury."),
        flow("Mechanism :- Ischemia to mummification",
          ["Arterial flow falls below tissue needs", "Distal tissue becomes ischemic and develops coagulative necrosis."],
          ["Dead tissue loses water", "It shrinks, dries, and turns dark. This dry appearance is called mummification."],
          ["The border becomes clear", "An inflammatory reaction at the edge can create a line of demarcation between dead and living tissue."]),
        points("Appearance and course",
          "The affected area is usually dry, shrunken, cold, and dark. Discharge and early systemic toxicity are uncommon in uncomplicated dry gangrene.",
          "Ischemic pain may precede numbness. Diabetes-related neuropathy can mask pain. New swelling, discharge, or spreading redness suggests infection."),
      ],
    },
    {
      id: "wet", title: "Wet gangrene and comparison with dry gangrene",
      blocks: [
        points("Causes and sites",
          "Occurs in infected ischemic tissue. Typical sites include the diabetic foot and bowel that has lost blood supply, for example after strangulation.",
          "Venous obstruction can contribute. Congestion, edema, and impaired arterial inflow make tissue breakdown more likely."),
        flow("Mechanism :- Necrosis with superimposed infection",
          ["Tissue loses adequate perfusion", "Cells die and the local barrier to infection fails."],
          ["Infection and inflammation spread", "Bacterial and leukocyte enzymes add liquefactive breakdown to the underlying necrosis."],
          ["The tissue becomes wet and swollen", "The border is often indistinct. Infection can spread into surrounding tissue or cause sepsis."]),
        illustration("gangrene-dry-wet-comparison", "Paired illustrations of a shrunken dark ischemic toe and a swollen, poorly demarcated infected forefoot.", [
          "1. Dry gangrene :- The distal toe is shrunken and sharply demarcated.",
          "2. Wet gangrene :- Swelling and discoloration extend into the surrounding tissue.",
        ], 1774, 887, [[37, 68], [85, 46]]),
        table(["Feature", "Dry gangrene", "Wet gangrene"], [
          ["Main process", "Ischemia, often from gradual arterial obstruction.", "Necrotic tissue with superimposed infection. Arterial or venous compromise can contribute."],
          ["Common sites", "Distal toes or foot.", "Infected diabetic foot or ischemic bowel."],
          ["Gross appearance", "Dry, black, shrunken or mummified.", "Swollen, moist, discoloured. May have bullae or foul discharge."],
          ["Border and speed", "Often sharp, with slower progression.", "Often poorly defined, with potential for rapid spread."],
          ["Microscopy", "Predominantly coagulative necrosis.", "Necrosis with liquefactive digestion, bacterial involvement, and inflammation."],
          ["Systemic effect", "May have little toxicity if uninfected.", "Fever, sepsis, and shock can occur."],
        ]),
      ],
    },
    {
      id: "gas", title: "Gas gangrene",
      blocks: [
        points("Clinical recognition",
          "Gas gangrene is clostridial myonecrosis. Clostridium perfringens is common after trauma involving devitalised tissue. Spontaneous Clostridium septicum infection can be associated with colonic malignancy or neutropenia.",
          "Think of it when severe, rapidly worsening pain is followed by tense swelling, skin discoloration, bullae, or systemic toxicity.",
          "Crepitus may be absent early. Gas in tissue can occur in other infections. It is not by itself proof of clostridial disease."),
        flow("Mechanism :- Rapid infectious muscle necrosis",
          ["Infection involves vulnerable tissue", "Necrotic or poorly perfused tissue is particularly susceptible."],
          ["Muscle and local vessels are injured", "Bacterial toxins drive rapid muscle necrosis. Gas may collect along tissue planes."],
          ["The patient can deteriorate rapidly", "Systemic toxicity, shock, and organ failure can follow. Surgical assessment is urgent."]),
      ],
    },
    {
      id: "diagnosis", title: "Diagnosis and urgency",
      blocks: [
        points("Assess the patient and limb",
          "Check vital signs, extent of tissue loss, temperature, capillary refill, pulses or Doppler signals, and motor and sensory function. Look for drainage, spreading redness, bullae, or crepitus.",
          "New loss of sensation or movement with abrupt limb ischemia raises concern for a threatened limb. Rapid spread, severe pain, hypotension, or toxicity raises concern for deep infection or sepsis."),
        points("Investigations support clinical decisions",
          "In stable suspected chronic limb ischemia, use arterial Doppler and ankle–brachial index. Toe pressure or toe–brachial index can help when diabetes or calcified arteries make ankle pressures unreliable.",
          "If infection is suspected, assess blood counts, renal function, and markers of severity. Obtain appropriate blood or deep tissue specimens without delaying treatment. Plain films or CT may show gas when imaging can be obtained promptly.",
          "Suspected necrotising infection needs immediate surgical evaluation. Imaging or laboratory scores must not delay exploration when suspicion is high."),
      ],
    },
    {
      id: "management", title: "Treatment and surgery",
      blocks: [
        table(["Type", "Immediate priority", "Definitive treatment"], [
          ["Dry and uninfected", "Protect the area and arrange prompt vascular assessment. New signs of infection or sudden ischemia change the urgency.", "Restore blood flow to salvageable tissue when feasible. Remove irreversibly dead tissue at an appropriate level if needed. Antibiotics are not used for an uninfected lesion alone."],
          ["Wet gangrene", "Urgent surgical review. Resuscitate if septic and start IV antibiotics appropriate to severity and likely organisms.", "Drain infection and remove dead tissue. Surgical and vascular teams coordinate drainage and revascularisation in an ischemic diabetic foot. Nonviable bowel requires resection."],
          ["Suspected gas gangrene", "Immediate exploration, IV broad-spectrum antibiotics, and resuscitation in parallel.", "Urgent extensive debridement. Narrow to penicillin G plus clindamycin when clostridial myonecrosis is confirmed and the regimen is appropriate."],
        ]),
        flow("Surgery :- Urgent exploration and debridement",
          ["Select patients who need immediate source control", "Wet gangrene with deep infection or suspected clostridial myonecrosis requires urgent exploration. Begin resuscitation, IV antibiotics, and surgical preparation in parallel."],
          ["Explore the involved tissue planes", "Assess subcutaneous tissue, fascial planes, and muscle according to the suspected extent. Identify nearby major vessels, nerves, and viable structures needed for limb function."],
          ["Remove all nonviable tissue", "Drain infected collections and excise dead fascia and muscle. Healthy muscle generally bleeds and contracts when stimulated. Assess bleeding in the context of the limb's blood supply."],
          ["Check the endpoint and limb viability", "No visible nonviable tissue should remain. If infection cannot be controlled with limb preservation or the limb is irreversibly nonviable, amputation may be needed."],
          ["Plan reassessment and closure", "When infection or viability remains uncertain, leave the wound accessible and plan repeat inspection or debridement. Delay closure or reconstruction until the wound is controlled and tissue is viable."],
          ["Continue aftercare", "Monitor perfusion, wound margins, sepsis and organ function. Tailor antibiotics to findings, manage diabetes and pressure on the wound, and plan rehabilitation where needed."]),
        points("Adult definitive antibiotic example :- Confirmed clostridial myonecrosis",
          "Penicillin G 4 million units IV every 4 hours (24 million units/day) plus clindamycin 900 mg IV every 8 hours is one adult regimen used with surgery. Penicillin dosing requires review in renal impairment.",
          "There is no fixed short course for every patient. The treating team uses source control, clinical improvement, fever resolution, and any other infection sites to determine duration. This is an adult example, not a pediatric dosing schedule."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["Dry", "Ischemia causes coagulative necrosis, drying, and mummification. Usually a sharp border."],
        ["Wet", "Infection adds liquefactive breakdown. Swelling, spreading discoloration, and sepsis are important clues."],
        ["Gas", "Rapid infectious myonecrosis. Severe pain and systemic toxicity may precede obvious crepitus."],
        ["Management :- Dry", "Assess perfusion, revascularise viable tissue if feasible, and remove dead tissue when indicated."],
        ["Management :- Wet or gas", "Resuscitate, start IV antibiotics, and obtain urgent surgical source control. Coordinate revascularisation when ischemia threatens tissue."],
      ])],
    },
  ],
  sources: [
    ["Robbins & Cotran Pathologic Basis of Disease, 10th ed., chapter 2", "https://www.ncbi.nlm.nih.gov/nlmcatalog/101775337"],
    ["ACC/AHA :- Lower-extremity peripheral artery disease guideline", "https://www.jacc.org/doi/10.1016/j.jacc.2024.02.013"],
    ["IWGDF/IDSA :- Diabetes-related foot infections", "https://www.idsociety.org/practice-guideline/diabetic-foot-infections/"],
    ["IDSA :- Necrotising infection and clostridial myonecrosis", "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"],
    ["Current Medical Diagnosis & Treatment :- Clostridial diseases and IV dosing", "https://accessmedicine.mhmedical.com/content.aspx?bookId=3495&sectionId=288499732"],
  ],
};
