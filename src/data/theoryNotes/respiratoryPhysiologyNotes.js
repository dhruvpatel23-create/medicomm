import { flow, points, table } from "./noteBlocks.js";

const guyton = ["Guyton and Hall Textbook of Medical Physiology, 14th edition", "https://evolve.elsevier.com/cs/product/9780323640053?role=student"];
const openStax = (label, slug) => [label, `https://openstax.org/books/anatomy-and-physiology-2e/pages/${slug}`];
const group = (name, ...types) => ({ group: name, types });
const section = (id, title, ...blocks) => ({ id, title, blocks });
const figure = (file, [width, height], alt, labels, caption, ext = "webp") => ({
  image: `/theory-notes/physiology/${file}.${ext}`, width, height, alt, labels, caption, fullSize: true,
});

export const ventilationAndPulmonaryFunction = {
  title: "Ventilation mechanics and pulmonary function",
  definition: ["Ventilation moves air by pressure differences between airway opening and alveoli. Respiratory muscles change thoracic volume. Elastic recoil, surface tension and airway resistance determine the effort required.", "Lung volumes describe gas compartments. Spirometry records mobilised volume and expiratory flow. Confirming restriction requires a measurement of total lung capacity."],
  classificationStyle: "flowchart",
  classification: [
    group("Mechanics", ["Pressure gradients", "Inspiratory muscles lower alveolar pressure."], ["Compliance and surfactant", "Distensibility and surface tension set elastic work."], ["Resistance", "Airway calibre and flow pattern set resistive work."]),
    group("Function tests", ["Static volumes", "Tidal volume, reserves and residual volume."], ["Spirometry", "FEV₁, FVC, ratio and flow–volume pattern."]),
  ],
  highlightTerms: ["transpulmonary pressure", "compliance", "surfactant", "functional residual capacity", "FEV₁", "FVC", "work of breathing"],
  sections: [
    section("mechanics", "Pressure changes in one quiet breath",
      flow("Follow pressures from end expiration to the next breath",
        ["At functional residual capacity", "Alveolar pressure equals atmospheric pressure and flow is zero. Pleural pressure is subatmospheric. Inward lung recoil balances outward chest-wall recoil."],
        ["Inspiration", "Diaphragm contracts and external intercostals assist. Pleural pressure becomes more negative and transpulmonary pressure (alveolar minus pleural) increases. Alveoli expand and pressure falls slightly below atmosphere."],
        ["End inspiration", "Alveolar pressure returns to atmospheric as flow stops. The lung is expanded and pleural pressure is still more negative than at end expiration."],
        ["Quiet expiration", "Muscles relax and recoil raises alveolar pressure above atmospheric. Air exits. During forced expiration abdominal muscles and internal intercostals assist and pleural pressure may become positive."]),
      points("Worked pressure example", "Using atmosphere as zero, near end expiration alveolar pressure may be 0 and pleural about −5 cmH₂O, so transpulmonary pressure is about +5 cmH₂O. A temporary alveolar pressure around −1 cmH₂O drives inspiratory flow.", "In a pneumothorax the pressure difference holding the lung expanded is lost locally or more widely. Rapid clinical assessment is required when breathing or circulation deteriorates.")),
    section("compliance", "Compliance, surfactant and work of breathing",
      figure("phys-surfactant", [1752, 897], "Alveolar lining showing type I and type II cells, surfactant film and a capillary.", ["Type II pneumocytes secrete surfactant onto the alveolar liquid surface.", "Type I cells form much of the thin gas exchange surface."], "Follow the film along the air–liquid interface."),
      table(["Concept", "Mechanism"], [
        ["Compliance", ["ΔV/ΔP. Lung compliance uses change in transpulmonary pressure. Elastance is its reciprocal. Lung and chest wall both contribute to overall respiratory compliance."]],
        ["Surface tension and Laplace relation", ["In a simplified spherical alveolus, distending pressure ≈ 2T/r. For equal surface tension a smaller radius needs higher pressure.", "Surfactant lowers surface tension. Compression packs molecules more densely at lower volume, helping stabilise small air spaces. Real alveoli also support each other through shared walls."]],
        ["Surfactant composition", ["Phospholipids include DPPC. Associated proteins support film spreading or innate defence. Type II cells store surfactant in lamellar bodies.", "Lower surface tension increases compliance, lowers inspiratory work and limits collapse and liquid entry into air spaces. Prematurity can cause deficiency."]],
        ["Hysteresis", ["At a given pressure the inflation and deflation volumes can differ. Surfactant behaviour and recruitment of air spaces contribute."]],
        ["Elastic work", ["Energy stretches lung and chest wall and overcomes surface tension. It rises when lungs are stiff, as in fibrosis or surfactant deficiency."]],
        ["Resistive work", ["Energy overcomes airway and tissue resistance. It rises with bronchospasm, mucus or high flow. Individual small airways are narrow but their parallel arrangement reduces aggregate resistance in health."]],
      ]),
      points("Dynamic compression", "During forced expiration, pressure falls from alveolus to mouth along the airway. At the equal-pressure point airway and pleural pressures match. Closer to the mouth, pleural pressure can compress intrathoracic airways.", "Emphysema reduces recoil and radial traction. Small airways close earlier and flow can become effort-independent despite greater muscular effort.")),
    section("volumes", "Lung volumes, capacities and measurements",
      figure("phys-spirogram-volumes", [1000, 660], "Volume-time spirogram with quiet tidal breaths, a maximal inspiration and expiration, and marked IRV, VT, ERV, RV and VC.", ["Quiet end expiration is functional residual capacity. Maximal inspiration reaches total lung capacity. Maximal expiration leaves residual volume.", "Vital capacity spans inspiratory reserve, tidal volume and expiratory reserve. The RV band is shown for orientation."], "A spirometer records changes in volume. Measuring absolute FRC, RV or TLC requires an additional technique.", "svg"),
      table(["Volume or capacity", "Definition and illustrative adult values"], [
        ["Tidal volume (VT)", ["Volume of one quiet breath, often near 500 mL in a reference adult."]],
        ["Inspiratory and expiratory reserves", ["IRV adds volume above quiet inspiration. ERV is the volume exhaled below quiet expiration. Values depend on height, age, sex and posture."]],
        ["Residual volume (RV)", ["Gas left after maximal expiration. Simple spirometry cannot measure it directly."]],
        ["Vital capacity and inspiratory capacity", ["VC = IRV + VT + ERV. IC = VT + IRV. FVC is the volume exhaled during a forced vital-capacity manoeuvre."]],
        ["FRC and TLC", ["FRC = ERV + RV. TLC = VC + RV. Gas dilution or plethysmography can measure relevant volumes. Gas dilution can underestimate trapped gas."]],
      ])),
    section("spirometry", "Obstruction and restriction",
      figure("phys-flow-volume", [1000, 620], "Schematic expiratory flow–volume curves showing normal, obstructive and restrictive patterns.", ["Obstruction commonly produces a scooped expiratory limb. A restrictive pattern has a smaller volume span with a relatively preserved contour."], "Interpret measured FEV₁/FVC with its lower limit of normal. Confirm restriction with low TLC.", "svg"),
      table(["Pattern", "How to interpret"], [
        ["Obstructive", ["FEV₁ is reduced disproportionately to FVC and FEV₁/FVC falls below the lower limit of normal. Expiratory curve often becomes concave.", "Asthma and COPD can obstruct. Evaluate bronchodilator response, history and persistence. Some COPD criteria use a fixed post-bronchodilator threshold of 0.70."]],
        ["Possible restrictive", ["FVC is low and ratio normal or high. Confirm with low TLC. Fibrosis, chest wall disease, obesity or muscle weakness can reduce lung volume."]],
        ["Mixed or air trapping", ["Low ratio with low FVC can reflect mixed disease or obstruction with gas trapping. Lung volume measurement distinguishes low TLC from raised RV."]],
        ["Quality check", ["Review effort, rapid start, leaks, cough and early termination. Compare with appropriate reference equations and confirm repeatability."]],
      ])),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Explain surfactant", ["Type II cell → lower surface tension → increased compliance, greater stability and less work. Connect to neonatal deficiency."]],
        ["Interpret spirometry", ["Check quality, ratio and FVC. Confirm suspected restriction with TLC. Look at expiratory contour and clinical context."]],
        ["Management", ["Assess oxygenation and work of breathing in distress. Use quality-checked testing to identify the mechanism and treat the underlying cause."]],
      ])),
  ],
  sources: [guyton, openStax("OpenStax, process of breathing", "22-3-the-process-of-breathing"), ["ERS/ATS technical standard on routine lung function interpretation", "https://doi.org/10.1183/13993003.01499-2021"]],
};

export const alveolarVentilationAndExchange = {
  title: "Alveolar ventilation and gas exchange",
  definition: ["Alveolar ventilation is the volume of fresh gas reaching exchanging air spaces each minute. Gas exchange depends on alveolar ventilation, diffusion across the alveolar–capillary barrier and matched pulmonary perfusion.", "The ventilation-to-perfusion ratio describes local matching. A perfused region with zero ventilation is a shunt. A ventilated region without perfusion is alveolar dead space."],
  classificationStyle: "flowchart",
  classification: [
    group("Ventilation", ["Anatomical dead space", "Gas in conducting airways."], ["Alveolar dead space", "Ventilated units with ineffective perfusion."], ["Alveolar ventilation", "Fresh gas effectively delivered per minute."]),
    group("Matching", ["Low V/Q", "Perfusion exceeds ventilation relative to normal."], ["High V/Q", "Ventilation exceeds perfusion."], ["Shunt", "Perfusion continues through unventilated lung or bypasses alveoli."]),
  ],
  highlightTerms: ["dead space", "alveolar ventilation", "diffusing capacity", "V/Q mismatch", "shunt", "hypoxic pulmonary vasoconstriction"],
  sections: [
    section("ventilation", "Dead space, ventilation and alveolar gases",
      table(["Quantity", "Calculation and meaning"], [
        ["Minute ventilation", ["VE = VT × frequency. 500 mL × 12/min = 6 L/min."]],
        ["Alveolar ventilation", ["VA = (VT − VD) × frequency. Using effective VD 150 mL with the same breath gives 4.2 L/min. At 250 mL × 24 breaths/min, VE remains 6 L/min but VA falls to 2.4 L/min."]],
        ["Anatomical and physiological dead space", ["Anatomical dead space is conducting airway volume, estimated by Fowler nitrogen washout. Physiological includes alveolar dead space and roughly equals anatomical in healthy lungs at rest."]],
        ["Bohr principle", ["VD/VT = (alveolar PCO₂ − mixed expired PCO₂) ÷ alveolar PCO₂. The Enghoff substitution uses arterial PCO₂ and reflects broader gas-exchange inefficiency, including V/Q inequality. End-tidal CO₂ differs from mixed expired CO₂."]],
        ["Alveolar gas equation", ["On room air PAO₂ ≈ FIO₂(PB − PH₂O) − PaCO₂/R. At sea level use 0.21 × (760 − 47) − 40/0.8 ≈ 100 mmHg."]],
      ]),
      points("Predict PaCO₂", "At fixed CO₂ production, PaCO₂ rises when alveolar ventilation falls. The alveolar–arterial oxygen difference helps distinguish hypoventilation or low inspired oxygen from impaired pulmonary transfer.")),
    section("diffusion", "Alveolar–capillary diffusion",
      figure("phys-gas-barrier", [1752, 897], "Oxygen moving from alveolar air into blood and carbon dioxide leaving blood across the thin gas exchange barrier.", ["Type I epithelium, thin interstitium or fused basement membranes and capillary endothelium make a short diffusion path."], "The arrows represent net movement under typical pulmonary conditions."),
      points("Fick diffusion law", "Transfer is proportional to exchange area, pressure gradient and diffusivity, and inversely proportional to thickness. Fibrosis or oedema increases distance. Emphysema reduces area.", "CO₂ diffuses readily because of high solubility. At rest oxygen often equilibrates early along a normal capillary. Short transit during exercise, low inspired PO₂ or a thick barrier can expose diffusion limitation.", "Clinical DLCO estimates uptake of a small amount of carbon monoxide under controlled testing. It depends on membrane properties, pulmonary capillary blood volume and haemoglobin. Anaemia can lower the value."),
      points("Perfusion-limited versus diffusion-limited", "A gas that quickly equilibrates, such as nitrous oxide in the teaching model, needs more blood flow for continued uptake. Carbon monoxide binds Hb avidly and is used to probe diffusing capacity.")),
    section("circulation", "Pulmonary circulation and regional matching",
      table(["Feature", "Mechanism"], [
        ["Low-pressure, low-resistance circuit", ["Normally carries the full output of the right ventricle. Recruitment and distension lower resistance as flow rises, particularly in exercise."]],
        ["Gravity and zones", ["In upright lungs both ventilation and perfusion increase towards the base, but perfusion increases more. V/Q is higher at the apex and lower at the base.", "Zone 2 flow depends on arterial minus alveolar pressure when arterial > alveolar > venous. In zone 3 arterial > venous > alveolar. Zone 1 can occur when alveolar pressure exceeds both vascular pressures."]],
        ["Hypoxic pulmonary vasoconstriction", ["Low local alveolar PO₂ constricts pulmonary resistance vessels, redirecting blood to better ventilated regions. Widespread hypoxia can instead raise pulmonary arterial pressure."]],
        ["Bronchial circulation", ["A systemic nutrient supply serves airways. A portion drains into pulmonary veins, contributing to a small physiological venous admixture."]],
      ])),
    section("mismatch", "Low V/Q, shunt and dead space",
      figure("phys-vq-matching", [1000, 650], "Four alveolar units comparing low V/Q, true shunt, normal matching and dead space.", ["A true shunt has flow with no ventilation. Dead space has ventilation with no flow."], "Use the presence or absence of air and blood flow to classify each unit.", "svg"),
      table(["Pattern", "Example and oxygen response"], [
        ["Low V/Q", ["Partly obstructed airway or patchy disease. Both ventilation and perfusion remain. Added oxygen usually improves arterial oxygenation."]],
        ["True shunt", ["A collapsed or fluid-filled perfused unit has V/Q = 0. An anatomical right-to-left shunt bypasses alveoli. The shunted blood never contacts inspired gas, so high inspired oxygen gives a limited response when shunt fraction is substantial."]],
        ["High V/Q or dead space", ["Reduced perfusion wastes ventilation. A completely unperfused ventilated unit approaches infinite V/Q. Pulmonary embolism can increase alveolar dead space and cause redistribution-related mismatch elsewhere."]],
      ]),
      points("Apply the result", "V/Q mismatch, shunt and diffusion limitation can widen the A–a difference. Isolated hypoventilation generally lowers PaO₂ with elevated PaCO₂ and a relatively normal difference.", "Assess oxygenation, ventilation and the cause. Persistent hypoxaemia despite oxygen should prompt evaluation for substantial shunt and other severe gas-exchange disorders.")),
    section("gas-cases", "Worked examples linking gases to the mechanism",
      table(["Worked situation", "Reason through the result"], [
        ["Pure hypoventilation", ["On room air at sea level, PaCO₂ 60 mmHg gives PAO₂ about 75 mmHg using R = 0.8. If measured PaO₂ is 69 mmHg, the A–a difference is about 6 mmHg. A near-normal gradient supports reduced overall ventilation."]],
        ["Patchy airway disease", ["On the same room air, PaCO₂ 40 gives PAO₂ about 100 mmHg. With PaO₂ 62 mmHg the gradient is about 38 mmHg. Some air still reaches poorly ventilated units, so increasing their inspired oxygen can improve uptake."]],
        ["A substantial true shunt", ["Blood emerging from the nonventilated region remains close to mixed venous composition. Raising inspired oxygen improves the ventilated units, but already saturated Hb there can bind little additional O₂. Use oxygen content, not the arithmetic mean of PO₂, when explaining the mixed blood."]],
        ["Low perfusion to ventilated lung", ["Poorly perfused units add relatively CO₂-poor expired gas. Physiological dead space rises. A larger arterial-to-end-tidal CO₂ gap can occur when downstream perfusion falls, although the gap has other determinants."]],
      ]),
      points("Calculate a teaching shunt fraction", "Qs/Qt = (Cc′O₂ − CaO₂) ÷ (Cc′O₂ − CvO₂). Cc′O₂ is ideal end-capillary content, CaO₂ is arterial and CvO₂ is mixed venous. For contents 20, 18 and 15 mL/dL respectively, the fraction is 2 ÷ 5 = 40%. Measurement conditions affect interpretation.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Calculate ventilation", ["Subtract dead space from tidal volume before multiplying by frequency. Explain why rapid shallow breathing can reduce effective ventilation."]],
        ["Distinguish V/Q and shunt", ["Low V/Q retains some air entry and generally responds to added oxygen. True shunt has no ventilation despite blood flow and responds poorly when large."]],
        ["Management", ["Assess saturation, ventilation and clinical severity. Provide indicated support and treat the source of obstruction, collapse, or perfusion failure."]],
      ])),
  ],
  sources: [guyton, openStax("OpenStax, gas exchange", "22-4-gas-exchange")],
};

export const respiratoryGasTransport = {
  title: "Oxygen and carbon dioxide transport",
  definition: ["Oxygen is carried mainly on haemoglobin, with a small dissolved fraction that determines PO₂. Carbon dioxide travels mainly as bicarbonate and also in carbamino compounds and dissolved form.", "The Bohr effect changes oxygen affinity with CO₂ and pH. The Haldane effect changes the capacity of blood to carry CO₂ and buffer H⁺ as haemoglobin oxygenation changes."],
  classificationStyle: "flowchart",
  classification: [
    group("Oxygen", ["Dissolved", "Determines partial pressure."], ["Haemoglobin-bound", "Determines most of oxygen content."]),
    group("Carbon dioxide", ["Bicarbonate", "Produced rapidly in red cells."], ["Carbamino", "CO₂ binds globin amino groups."], ["Dissolved", "Determines PCO₂."]),
  ],
  highlightTerms: ["P50", "oxyhaemoglobin", "Bohr effect", "Haldane effect", "chloride shift", "carbonic anhydrase", "oxygen delivery"],
  sections: [
    section("oxygen", "Oxygen content and the dissociation curve",
      figure("phys-oxygen-curve", [1000, 620], "Oxygen–haemoglobin dissociation curve with normal, left-shifted and right-shifted curves and P50.", ["The plateau favours loading despite moderate falls in alveolar PO₂. The steep part facilitates tissue unloading.", "A right shift increases P50, while a left shift decreases it."], "The curves show saturation at a given PO₂. Haemoglobin concentration determines the binding capacity.", "svg"),
      points("Cooperativity and P50", "Binding of one O₂ changes Hb conformation and increases affinity at remaining sites, yielding a sigmoid curve. P50 is the PO₂ giving 50% saturation, normally around 26–27 mmHg under standard conditions.", "At PaO₂ near 100 mmHg saturation is usually near 97–98%. At mixed venous PO₂ near 40 mmHg it is often about 75% in a resting reference adult. Active tissues can extract more."),
      table(["Quantity", "How to interpret"], [
        ["Arterial O₂ content", ["CaO₂ = 1.34 × Hb (g/dL) × SaO₂ (fraction) + 0.003 × PaO₂ (mmHg), in mL O₂/dL. Hb 15, SaO₂ 0.98 and PaO₂ 100 give about 20 mL/dL."]],
        ["O₂ delivery", ["DO₂ = CO × CaO₂, with a factor of 10 to convert dL to L when CO is in L/min. At 5 L/min and 20 mL/dL, delivery is about 1,000 mL/min."]],
        ["O₂ consumption", ["VO₂ = CO × (CaO₂ − CvO₂) with consistent units. At 5 L/min and 5 mL/dL extraction, uptake is about 250 mL/min."]],
      ]),
      table(["Shift", "Causes and effect"], [
        ["Right", ["More CO₂, H⁺, temperature or 2,3-BPG. P50 increases and tissue unloading improves. Active muscle provides several of these signals."]],
        ["Left", ["Lower CO₂ or temperature, higher pH, HbF and reduced 2,3-BPG. Affinity increases. CO binding also increases affinity at remaining O₂ sites while reducing capacity."]],
        ["HbF", ["Gamma chains bind 2,3-BPG less than adult beta chains. Higher affinity facilitates oxygen transfer across the placenta."]],
      ])),
    section("carbon", "CO₂ transport and chloride shift",
      flow("Follow carbon dioxide from tissue to lung",
        ["CO₂ enters plasma and red cells", "A small fraction remains dissolved and sets PCO₂. Some CO₂ binds terminal amino groups on globin as carbamino compounds."],
        ["Carbonic anhydrase accelerates hydration", "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Deoxygenated haemoglobin buffers much of the H⁺."],
        ["Bicarbonate leaves the red cell", "Band 3 exchanges intracellular HCO₃⁻ for plasma Cl⁻. Much of the CO₂ travels in blood as bicarbonate outside the red cell."],
        ["Lung reverses the reactions", "Cl⁻ exits and bicarbonate enters red cells. Oxygenation reduces Hb affinity for H⁺ and CO₂. Carbonic anhydrase facilitates conversion back to CO₂ for exhalation."]),
      points("Relative contributions", "A common teaching approximation for total CO₂ carriage is about 70% bicarbonate, 20–23% carbamino and 7–10% dissolved. Fractions depend on how the exchanged or total pool is defined.", "The CO₂ content curve is more nearly linear over the physiological range than the sigmoid oxygen curve. At the same PCO₂, deoxygenated blood carries more CO₂.")),
    section("effects", "Bohr and Haldane effects side by side",
      table(["Effect", "Signal, mechanism and result"], [
        ["Bohr", ["Effective signal is higher tissue CO₂ and H⁺. Affinity of Hb for O₂ falls and oxygen unloads more readily. Lower CO₂ and H⁺ in lung assist loading."]],
        ["Haldane", ["Effective signal is change in Hb oxygenation. Deoxy-Hb buffers more H⁺ and forms more carbamino compounds. O₂ loading in lungs facilitates CO₂ removal."]],
      ]),
      points("Apply to abnormal oxygen carriage", "Anaemia lowers content at a given PaO₂ and saturation. Circulatory failure lowers delivery through low flow. In CO poisoning PaO₂ can be normal and conventional pulse oximetry can appear falsely reassuring.", "Suspected carbon monoxide exposure requires immediate removal from exposure, urgent assessment and high-concentration oxygen according to emergency protocol. Co-oximetry distinguishes carboxyhaemoglobin and supports specialist decisions.")),
    section("oxygen-cases", "Apply the curve to lung, muscle and abnormal haemoglobin",
      table(["Situation", "Mechanistic explanation"], [
        ["Loading at the lung", ["The plateau means a modest drop in alveolar PO₂ initially has little effect on saturation. Once PaO₂ reaches the steep region near 60 mmHg, further falls produce a larger saturation change."]],
        ["Unloading in exercising muscle", ["Higher local temperature, CO₂ and H⁺ move the curve right. At an unchanged capillary PO₂ more oxygen dissociates. Lower tissue PO₂ also increases the diffusion gradient."]],
        ["Anaemia", ["At Hb 8 g/dL, SaO₂ 98% and PaO₂ 100 mmHg, CaO₂ is only about 10.8 mL/dL. The pulse oximeter primarily reflects the fraction saturated and can remain normal as content falls."]],
        ["Methaemoglobin and CO", ["Ferric haem iron cannot bind O₂ normally. CO occupies available binding sites and increases the affinity of the remaining sites. Both reduce effective oxygen delivery and can require co-oximetry for recognition."]],
      ]),
      points("Why a right shift alone is not equivalent to more delivery", "At the same arterial PO₂ a right shift can lower saturation. Its advantage is easier unloading in tissues. Net delivery and uptake still depend on ventilation, Hb concentration, blood flow, and tissue extraction.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Draw the curve", ["Label PO₂, saturation, P50, plateau and steep part. Show both directions of shift and relevant causes."]],
        ["Compare effects", ["Bohr explains CO₂/pH effects on O₂ unloading. Haldane explains oxygenation effects on CO₂ carriage and H⁺ buffering."]],
        ["Management", ["Assess saturation, Hb, perfusion and exposure history together. Obtain co-oximetry promptly when abnormal haemoglobin is suspected."]],
      ])),
  ],
  sources: [guyton, openStax("OpenStax, transport of gases", "22-5-transport-of-gases"), ["CDC, clinical guidance for carbon monoxide poisoning", "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html"]],
};

export const respiratoryControlAndAdaptation = {
  title: "Control of breathing and respiratory adaptation",
  definition: ["Brainstem networks generate respiratory rhythm and change ventilation in response to neural input, CO₂, pH and low arterial oxygen. Ventilation adapts during exercise, hypobaric altitude and diving.", "Hypoxia means inadequate tissue oxygen availability or use. Hypoxaemia means low arterial oxygen tension."],
  classificationStyle: "flowchart",
  classification: [
    group("Control", ["Brainstem", "Medullary rhythm networks and pontine modulation."], ["Chemoreceptors", "Central CO₂/pH sensing and rapid peripheral responses to hypoxaemia, pH and CO₂."]),
    group("Adaptation", ["Exercise", "Feedforward and muscle feedback adjust ventilation."], ["Altitude", "Low inspired PO₂ drives ventilation and slower renal and haematological responses."], ["Diving", "Breath-hold reflexes and pressure effects."]),
  ],
  highlightTerms: ["central chemoreceptors", "carotid body", "hypoxaemia", "hypoxic ventilatory response", "acclimatisation", "decompression sickness"],
  sections: [
    section("brainstem", "Brainstem rhythm and sensory input",
      table(["Structure or input", "Role"], [
        ["Medullary networks", ["Pre-Bötzinger complex participates in rhythm generation. Ventral respiratory groups include inspiratory and expiratory neurons recruited according to demand. Dorsal medullary circuits near NTS integrate afferent input."]],
        ["Pons", ["Pontine circuits shape timing and transitions between inspiration and expiration. Voluntary cortical control temporarily alters breathing."]],
        ["Motor output", ["Phrenic nerves C3–C5 activate diaphragm. Intercostal motor pathways support the chest wall. Accessory and abdominal muscles are recruited with demand."]],
        ["Other afferents", ["Vagal stretch feedback helps limit excessive inflation, especially with large volumes and in infants. Irritant and pulmonary C-fibre afferents alter breathing. Muscle and joint feedback contributes during exercise."]],
      ])),
    section("chemoreceptors", "Central and peripheral chemoreceptors",
      figure("phys-chemoreceptors", [1536, 1024], "Carotid and aortic bodies with medullary sites for central chemoreception.", ["Carotid body lies at the common carotid bifurcation and signals via IX. Aortic bodies near the arch signal via X."], "Distinguish chemoreceptor bodies from nearby stretch-sensitive baroreceptors."),
      table(["Receptor", "Stimulus and response"], [
        ["Central", ["Distributed brainstem networks respond to brain extracellular pH. CO₂ crosses the blood–brain barrier and acidifies the local fluid. Increased PaCO₂ usually raises ventilation strongly.", "Arterial H⁺ has limited rapid direct access compared with CO₂. In chronic hypercapnia, CSF buffering can partly blunt the response."]],
        ["Peripheral", ["Carotid bodies strongly increase firing when PaO₂ falls, especially below about 60 mmHg. They also respond to acidemia and raised PaCO₂. Aortic bodies contribute afferent input.", "In metabolic acidosis, peripheral sensing promotes hyperventilation and lowers PaCO₂. Low Hb can reduce O₂ content even if PaO₂ and the classic hypoxic stimulus are preserved."]],
      ]),
      points("Negative feedback", "A rise in PaCO₂ or fall in pH increases ventilatory drive. Greater alveolar ventilation removes CO₂ and moves arterial and brain fluid pH toward baseline.")),
    section("exercise", "Ventilation in exercise",
      flow("Match ventilation to rising metabolism",
        ["Central command and movement act early", "Cortical drive and muscle feedback increase ventilation before marked blood-gas changes."],
        ["Moderate steady exercise", "Tidal volume and rate rise with CO₂ production. Healthy lungs usually preserve PaCO₂ and PaO₂ near resting values at moderate workloads."],
        ["Heavy exercise", "Bicarbonate buffering of exercise-associated acid load adds CO₂ and ventilatory drive increases further. PaCO₂ can fall above the respiratory compensation threshold."]),
      points("Applied interpretation", "Exertional desaturation suggests gas-exchange limitation, impaired reserve or high demand in context. Mechanical limitation and abnormal circulatory responses are other causes of exertional breathlessness.")),
    section("altitude", "Altitude acclimatisation",
      flow("Follow changes across hours to weeks",
        ["Barometric pressure falls", "The oxygen fraction stays near 21%, but inspired and alveolar PO₂ fall. Peripheral chemoreceptors drive hyperventilation."],
        ["PaCO₂ falls and pH rises", "Respiratory alkalosis initially restrains ventilation. Renal bicarbonate excretion over days reduces that brake and permits more ventilation."],
        ["Oxygen carriage and delivery adapt", "Renal EPO rises, followed over longer periods by greater red-cell mass. Plasma volume can contract early. Increased 2,3-BPG favours unloading while alkalosis initially favours increased affinity."],
        ["Excessive altitude stress can cause illness", "Uneven or strong hypoxic pulmonary vasoconstriction contributes to high-altitude pulmonary oedema. Ataxia or altered consciousness suggests high-altitude cerebral oedema."]),
      points("Management at altitude", "Limit further ascent when symptomatic. Severe dyspnoea at rest, ataxia or altered consciousness requires urgent descent when feasible, supplemental oxygen and emergency assessment. Prevention centres on gradual ascent and allowing time for acclimatisation.")),
    section("adaptation-cases", "Separate normal adaptation from ventilatory failure",
      table(["Setting", "Expected response and applied distinction"], [
        ["First hours at altitude", ["Alveolar oxygen falls because barometric pressure falls. High ventilation lowers CO₂. Low PaCO₂ therefore accompanies low PaO₂, unlike isolated hypoventilation."]],
        ["After several days", ["Renal bicarbonate loss reduces alkalosis and permits sustained hyperventilation. The same measured PaCO₂ can have a smaller alkalinising effect once bicarbonate has fallen."]],
        ["Chronic CO₂ retention", ["Increased buffering reduces the acute central pH change. Peripheral and central signals still contribute. Oxygen delivery should be assessed and titrated in patients at risk of hypercapnic respiratory failure while ventilation and gases are monitored."]],
        ["Breath-hold ascent", ["As ambient pressure falls, alveolar PO₂ can fall rapidly even if a diver had adequate oxygen at depth. A fall below the threshold sustaining consciousness can cause blackout near the surface."]],
      ]),
      points("Recognise the oxygen and CO₂ drives", "At ordinary PaO₂, modest CO₂ changes are a powerful ventilatory stimulus. Marked hypoxaemia strongly stimulates the carotid bodies. Hypoxaemia and hypercapnia can reinforce each other.")),
    section("hypoxia", "Types of hypoxia and diving physiology",
      table(["Type", "Mechanism and distinguishing feature"], [
        ["Hypoxaemic", ["Low PaO₂ from altitude, hypoventilation or impaired lung gas exchange."]],
        ["Anaemic", ["Low effective Hb or abnormal Hb binding reduces oxygen content despite potentially normal PaO₂."]],
        ["Circulatory", ["Insufficient blood flow lowers delivery. Extraction and the arteriovenous content difference can increase."]],
        ["Histotoxic", ["Cells cannot use delivered oxygen efficiently. Cyanide inhibits mitochondrial oxidative metabolism. Venous oxygen may remain unusually high."]],
      ]),
      points("Diving response", "Apnoea and facial immersion can cause vagally mediated bradycardia and sympathetic peripheral vasoconstriction. Hyperventilation before breath-holding delays the CO₂-driven urge to breathe while oxygen can fall to blackout levels.", "With descent, ambient pressure rises and gas volumes compress. With ascent, expanding gas can cause barotrauma. Dissolved inert gas can form bubbles during too rapid a pressure fall and cause decompression sickness.", "Neurological or respiratory symptoms after a dive require emergency assessment, high-concentration oxygen and hyperbaric consultation. Barotrauma and decompression sickness can coexist.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Explain acclimatisation", ["Lower inspired PO₂ → carotid body activation → hyperventilation and alkalosis → renal bicarbonate loss → sustained ventilation. Add EPO and pulmonary vasoconstriction."]],
        ["Classify hypoxia", ["Use PaO₂, effective Hb, blood flow and cellular use to locate the limitation."]],
        ["Management", ["Escalate serious altitude or post-dive symptoms, provide indicated oxygen and arrange cause-specific emergency care."]],
      ])),
  ],
  sources: [guyton, openStax("OpenStax, process of breathing", "22-3-the-process-of-breathing"), ["CDC Yellow Book, high-altitude illness", "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"]],
};
