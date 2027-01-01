import { flow, points, table } from "./noteBlocks.js";

export default {
  title: "Shock",
  definition: [
    "Shock is acute circulatory failure with inadequate tissue perfusion or inadequate delivery or use of oxygen at the cellular level. The result can be progressive organ dysfunction.",
    "Blood pressure can remain near normal early in compensated shock. Perfusion is assessed from the overall clinical picture.",
  ],
  classificationStyle: "flowchart",
  classification: [
    { group: "Inadequate flow from low volume or pump failure", types: [
      ["Hypovolaemic", "Loss of blood or other fluid reduces venous return and stroke volume."],
      ["Cardiogenic", "The heart cannot maintain forward flow, for example after a large myocardial infarction."],
    ] },
    { group: "Maldistribution or mechanical obstruction", types: [
      ["Distributive", "Loss of vascular tone and maldistributed blood flow. Includes septic, anaphylactic and neurogenic shock."],
      ["Obstructive", "A mechanical barrier impedes cardiac filling or outflow, as in tamponade or high-risk pulmonary embolism."],
    ] },
  ],
  highlightTerms: ["hypoperfusion", "hypovolaemic", "cardiogenic", "distributive", "obstructive", "compensated shock", "lactate", "septic shock", "PAMPs", "DAMPs", "tissue factor", "nitric oxide", "DIC", "vasoplegia", "norepinephrine", "source control", "multiorgan dysfunction"],
  sections: [
    {
      id: "stages", title: "General progression of shock",
      blocks: [
        flow("Mechanism :- Compensation to organ failure",
          ["Compensated shock", "Baroreceptor responses increase sympathetic activity. Tachycardia and vasoconstriction help preserve perfusion of the heart and brain. Renin–angiotensin and vasopressin responses conserve fluid."],
          ["Progressive shock", "If perfusion remains inadequate, cellular energy production falls and lactate may rise. Acidosis, endothelial injury, and microvascular dysfunction worsen the mismatch between oxygen supply and demand."],
          ["Refractory, potentially irreversible injury", "Persistent hypoperfusion causes severe cell injury and multiorgan dysfunction. At an advanced stage, restoring blood pressure alone may no longer reverse the damage."]),
        table(["Organ", "Example of a consequence"], [
          ["Kidney", "Oliguria and acute tubular injury."],
          ["Lung", "Diffuse alveolar damage and acute respiratory distress syndrome, particularly in sepsis or major trauma."],
          ["Brain", "Altered mentation or hypoxic–ischaemic injury."],
          ["Liver and gut", "Centrilobular ischaemic injury and vulnerability of the intestinal mucosal barrier."],
        ]),
      ],
    },
    {
      id: "septic-pathogenesis", title: "Septic shock :- Pathogenesis",
      blocks: [
        flow("Mechanism :- Dysregulated host response to infection",
          ["1. Innate immune receptors recognise infection and injury", "Microbial signals (PAMPs) and host damage signals (DAMPs) activate pattern-recognition receptors on innate immune and endothelial cells."],
          ["2. Inflammation becomes systemic and vascular control fails", "Cytokines such as TNF and IL-1 activate endothelium. Excess nitric oxide and other mediators contribute to vasodilation and low vascular resistance. Loss of barrier integrity lets fluid leak into tissues."],
          ["3. Microvascular flow becomes uneven", "Reduced effective circulating volume, abnormal distribution of flow, and sometimes myocardial depression compromise organ perfusion. Some tissues receive inadequate flow despite apparently acceptable overall blood pressure."],
          ["4. Coagulation amplifies organ injury", "Tissue factor and endothelial activation promote clotting. Reduced anticoagulant activity and suppressed fibrinolysis permit microthrombi. Severe activation can progress to DIC, with thrombosis and bleeding."],
          ["5. Cellular metabolism and immune control become abnormal", "Hypoperfusion, stress metabolism and impaired oxygen use can contribute to elevated lactate. Anti-inflammatory responses, impaired immune-cell function and lymphocyte loss can coexist with inflammation."],
          ["6. Multiple organs become dysfunctional", "Endothelial leak, maldistributed flow, microthrombi and cellular dysfunction combine to damage organs such as the kidney, lungs and brain."]),
        points("Clinical definition and pattern",
          "Sepsis is life-threatening organ dysfunction due to a dysregulated response to infection.",
          "The adult Sepsis-3 criteria for septic shock identify patients requiring vasopressors to maintain mean arterial pressure at least 65 mm Hg with serum lactate above 2 mmol/L despite adequate volume resuscitation.",
          "Skin may be warm early with vasodilation. Later shock may present with cool, mottled skin. The bedside findings vary with stage and treatment."),
      ],
    },
    {
      id: "management", title: "Management :- Restore perfusion and treat the cause",
      blocks: [
        flow("Clinical sequence :- Adult septic shock",
          ["1. Recognise and monitor hypoperfusion", "Assess airway, breathing and circulation. Follow mental status, blood pressure, capillary refill, urine output and lactate alongside the overall clinical picture."],
          ["2. Identify the likely source and begin antimicrobial treatment", "Obtain appropriate cultures promptly, without materially delaying early empiric IV antimicrobials in septic shock. Refine treatment as information becomes available."],
          ["3. Restore circulating volume and reassess", "Give IV crystalloids for sepsis-induced hypoperfusion. The 2026 adult guideline suggests at least 30 mL/kg in the first 3 hours for this setting, with individualised reassessment of response and overload risk."],
          ["4. Treat persistent hypotension", "Norepinephrine is first-line, by titrated IV infusion, with a usual initial MAP target of 65 mm Hg. One US-labelled adult starting range for acute hypotension is 8–12 micrograms/minute of norepinephrine base. Titrate and wean under monitoring, according to response and local protocol."],
          ["5. Obtain source control", "Arrange early drainage or removal of the infectious focus when indicated. Source control and resuscitation proceed together."],
          ["6. Reassess perfusion and support failing organs", "Review response to fluids and pressors and judge further treatment from perfusion and volume status. Tailor antibiotics and provide respiratory or renal support as needed."]),
        points("Cause-specific priorities in other forms",
          "In haemorrhagic shock, control bleeding and restore blood volume. In cardiogenic shock, treat the pump failure and its cause. In obstructive shock, relieve the mechanical obstruction. Anaphylactic shock requires immediate intramuscular epinephrine."),
      ],
    },
    {
      id: "revision", title: "Revision table",
      blocks: [table(["Question", "Remember"], [
        ["What defines shock?", "Acute circulatory failure with inadequate tissue perfusion or cellular oxygen use."],
        ["How does septic shock impair flow?", "Inflammation → vasoplegia and leak → maldistributed flow and possible myocardial depression → organ hypoperfusion."],
        ["Why do clotting and bleeding coexist?", "Microvascular clotting consumes platelets and coagulation factors, which can lead to DIC and bleeding."],
        ["Management :- Septic shock", "Recognise hypoperfusion, start early antimicrobials and IV fluids, use norepinephrine when indicated, obtain source control, and reassess perfusion and organ function."],
      ])],
    },
  ],
  sources: [
    ["Robbins Basic Pathology, 10th ed. :- Shock and pathogenesis of septic shock", "https://evolve.elsevier.com/cs/product/9780323394123?role=faculty"],
    ["Surviving Sepsis Campaign :- International adult guidelines (2026)", "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"],
    ["Sepsis-3 :- International consensus definitions", "https://jamanetwork.com/journals/jama/fullarticle/2492881"],
    ["DailyMed :- Norepinephrine prescribing information", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c7dd2b0-cc10-4db6-bf56-6eb154ebeb10"],
  ],
};
