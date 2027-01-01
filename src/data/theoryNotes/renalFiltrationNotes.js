import { flow, points, table } from "./noteBlocks.js";

const guyton = ["Guyton and Hall Textbook of Medical Physiology, 14th edition", "https://evolve.elsevier.com/cs/product/9780323640053?role=student"];
const openStax = (label, slug) => [label, `https://openstax.org/books/anatomy-and-physiology-2e/pages/${slug}`];
const group = (name, ...types) => ({ group: name, types });
const section = (id, title, ...blocks) => ({ id, title, blocks });
const figure = (file, [width, height], alt, labels, caption, ext = "webp") => ({
  image: `/theory-notes/physiology/${file}.${ext}`, width, height, alt, labels, caption, fullSize: true,
});

export const renalCirculationAndClearance = {
  title: "Renal circulation, filtration and clearance",
  definition: ["Renal blood flow delivers plasma to glomeruli, where pressure filters water and small solutes through a selective barrier. Glomerular filtration rate is the volume filtered by both kidneys per minute.", "Clearance is the virtual volume of plasma cleared of a substance per minute. With a freely filtered marker that is neither secreted nor reabsorbed, its clearance equals GFR."],
  classificationStyle: "flowchart",
  classification: [
    group("Renal circulation", ["Preglomerular", "Afferent resistance controls glomerular inflow."], ["Postglomerular", "Efferent resistance affects glomerular pressure and supplies peritubular capillaries or vasa recta."]),
    group("GFR", ["Filtration forces", "Hydrostatic and oncotic gradients multiplied by Kf."], ["Autoregulation", "Afferent myogenic response and macula densa feedback."]),
    group("Clearance", ["Inulin", "Reference filtration marker."], ["Creatinine", "Endogenous surrogate with tubular secretion and production-related variation."], ["PAH", "Approximates effective renal plasma flow at low concentrations."]),
  ],
  highlightTerms: ["glomerular filtration rate", "filtration fraction", "macula densa", "tubuloglomerular feedback", "inulin clearance", "creatinine clearance", "renal plasma flow"],
  sections: [
    section("flow", "Renal vascular path and filtration fraction",
      figure("phys-renal-jga", [1536, 1024], "Afferent and efferent arterioles at the vascular pole with macula densa and renin-secreting granular cells.", ["The macula densa belongs to the terminal thick ascending limb near the vascular pole. Granular cells lie chiefly in the afferent wall."], "Use the distal tubule contact to locate the feedback sensor."),
      points("Trace the vessels", "Renal artery → segmental → interlobar → arcuate → cortical radiate arteries → afferent arteriole → glomerulus → efferent arteriole.", "Efferent arterioles form peritubular capillaries around cortical tubules. Juxtamedullary efferent vessels feed vasa recta, which help preserve medullary gradients by countercurrent exchange.", "The kidneys receive about 20–25% of resting cardiac output. Representative values are renal blood flow about 1.1 L/min, plasma flow about 600 mL/min and GFR about 120 mL/min in a reference adult. Age and body size alter these values."),
      points("Filtration fraction", "RPF = RBF × (1 − fractional haematocrit). Filtration fraction = GFR ÷ RPF. If GFR is 120 and RPF is 600 mL/min, FF is 0.20.", "Higher filtration fraction concentrates protein downstream and can favour peritubular reabsorption, alongside capillary hydrostatic pressure and transport in the tubule.")),
    section("barrier", "Filtration barrier and net pressure",
      table(["Component", "Function or effect"], [
        ["Fenestrated endothelium", ["Allows water and small solutes through while retaining cells. Endothelial glycocalyx contributes to selectivity."]],
        ["Glomerular basement membrane", ["Shared specialised matrix provides structural filtration resistance and helps limit macromolecule passage."]],
        ["Podocyte foot processes", ["Slit diaphragms between processes form another size-selective barrier. Injury can increase protein filtration."]],
        ["Filtration coefficient Kf", ["Hydraulic conductivity × available surface area. Glomerular scarring or loss of filtration area can reduce it."]],
      ]),
      points("Starling equation", "GFR = Kf × [(PGC − PBS) − (πGC − πBS)]. Glomerular hydrostatic pressure favours filtration. Bowman-space pressure and glomerular protein oncotic pressure oppose it.", "Bowman-space oncotic pressure is normally near zero. A schematic starting example is 55 − 15 − 30 ≈ 10 mmHg. Plasma proteins concentrate along the capillary, raising πGC.", "Urinary obstruction raises Bowman-space pressure and can lower GFR. Marked hypoalbuminaemia lowers oncotic opposition, although whole-kidney GFR also depends on perfusion and other regulatory changes.")),
    section("regulation", "Afferent and efferent control of GFR",
      table(["Vascular change", "Effect when other factors are comparable"], [
        ["Afferent constriction", ["Reduces renal blood flow and glomerular pressure. GFR falls. Afferent dilation usually has the opposite effect."]],
        ["Moderate efferent constriction", ["Raises glomerular pressure and reduces RPF. GFR may be maintained or rise and filtration fraction increases."]],
        ["Marked efferent constriction", ["A large drop in plasma flow and rising capillary oncotic pressure can lower GFR despite higher upstream pressure."]],
        ["Efferent dilation", ["Reduces glomerular pressure and can lower GFR, especially when filtration depends on angiotensin II during low renal perfusion."]],
      ]),
      flow("Autoregulate when renal perfusion rises",
        ["Afferent arteriole stretches", "Myogenic smooth muscle contraction raises resistance and limits the increase in flow and glomerular pressure."],
        ["Distal NaCl delivery increases", "Macula densa detects NaCl through NKCC2. ATP and adenosine signalling cause afferent constriction and suppress renin."],
        ["Opposite response with low delivery", "Vasodilatory mediators and renin release help support GFR. Angiotensin II at moderate levels preferentially raises efferent resistance."],
        ["Compensation has limits", "Severe haemorrhage or hypotension activates sympathetic vasoconstriction and can override local autoregulation. The autoregulatory pressure range is approximate and shifts with disease."]),
      points("Drug and perfusion effects", "During reduced renal perfusion, prostaglandins help preserve afferent dilation. NSAIDs can interfere. ACE inhibitors or ARBs reduce angiotensin-mediated efferent constriction, which can lower GFR in susceptible low-perfusion states or bilateral renal artery stenosis.", "Assess blood pressure, volume, potassium and creatinine trends. An increase can reflect haemodynamic change, but obstruction or intrinsic injury also needs consideration.")),
    section("clearance", "Clearance and worked examples",
      figure("phys-clearance-paths", [1000, 650], "Comparison of filtered inulin and filtered and secreted creatinine in a simplified nephron.", ["Both markers enter filtrate. Creatinine also enters the tubule by secretion, so its measured clearance can exceed true GFR."], "The drawing represents qualitative transport paths.", "svg"),
      table(["Marker", "What its clearance measures"], [
        ["Inulin", ["Freely filtered and neither reabsorbed nor secreted. C = U × V ÷ P, so clearance measures GFR. Requires exogenous administration and timed or validated sampling."]],
        ["Creatinine", ["Produced largely from muscle creatine. Freely filtered and also secreted in the tubule. Measured clearance commonly overestimates GFR. Timed urine collection errors and altered muscle mass influence interpretation."]],
        ["eGFR", ["Uses serum creatinine or cystatin C with a validated estimating equation. Usually indexed to 1.73 m². Creatinine-based equations assume near steady state and can mislead during changing kidney function."]],
        ["PAH", ["Filtered and strongly secreted. At low concentration, renal extraction is high but incomplete. Clearance estimates effective RPF. Correct for extraction when estimating true RPF."]],
        ["Other examples", ["Glucose clearance approaches zero below threshold when reabsorption is complete. Urea clearance is below GFR because some filtered urea is reabsorbed."]],
      ]),
      points("Worked clearance", "Urine inulin 120 mg/dL, plasma inulin 1 mg/dL and urine flow 1 mL/min give clearance 120 mL/min. Use matching concentration units.", "If effective RPF is 600 mL/min and haematocrit 0.45, estimated effective blood flow is 600 ÷ 0.55 ≈ 1,090 mL/min. The example filtration fraction is 0.20.", "For a freely filtered substance, filtered load = GFR × plasma concentration. Excretion = U × V. Excretion above filtered load implies net secretion and below implies net reabsorption.")),
    section("renal-cases", "Worked filtration and clearance cases",
      table(["Case", "Find the physiological change"], [
        ["Acute urinary obstruction", ["If Bowman-space pressure rises from 15 to 22 mmHg while other forces are unchanged, the illustrative net filtration pressure falls from 10 to 3 mmHg. The upstream pressure opposes filtration."]],
        ["Low perfusion with preserved filtration fraction response", ["If RPF drops from 600 to 400 mL/min while GFR falls from 120 to 100 mL/min, filtration fraction rises from 20% to 25%. A higher fraction can coexist with a lower absolute GFR."]],
        ["Timed creatinine clearance", ["At urine creatinine 100 mg/dL, plasma 1.25 mg/dL and urine flow 1.2 mL/min, calculated clearance is 96 mL/min. It can exceed true GFR because creatinine is secreted. Check timing and collection completeness."]],
        ["Drug alters creatinine handling", ["An inhibitor of tubular creatinine secretion can raise serum creatinine without an equivalent loss of filtration. Interpret timing, urine findings, clinical status and other markers."]],
        ["Real-time function after acute injury", ["Serum creatinine takes time to reach a new steady state. Early eGFR can therefore overestimate function when true GFR falls abruptly. Follow serial creatinine and urine output and evaluate the cause."]],
      ]),
      points("PAH at higher concentration", "As the tubular secretory pathway approaches saturation, the kidney removes a smaller fraction of delivered PAH. PAH clearance then falls as an estimate of renal plasma flow even when true flow does not change.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Explain GFR", ["Trace afferent-to-efferent flow, identify three barrier layers and distinguish opposing forces and Kf."]],
        ["Explain autoregulation", ["Myogenic afferent response plus macula densa NaCl signalling. Add sympathetic override and efferent effects."]],
        ["Compare clearance", ["Use UV/P, explain inulin’s transport properties and creatinine’s secretion. Add PAH for effective RPF."]],
        ["Management", ["Interpret GFR alongside trends, urine findings, perfusion and medicines. Evaluate falling function for volume-related, intrinsic and obstructive causes."]],
      ])),
  ],
  sources: [guyton, openStax("OpenStax, urine formation", "25-5-physiology-of-urine-formation"), openStax("OpenStax, renal blood flow", "25-7-regulation-of-renal-blood-flow"), ["KDIGO, CKD evaluation and management", "https://kdigo.org/guidelines/ckd-evaluation-and-management/"]],
};
