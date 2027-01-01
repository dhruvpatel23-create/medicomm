import { points, flow, table } from './noteBlocks.js';

export default {
  title: 'Drug administration and absorption',
  definition: [
    'Drug administration is the introduction of a medicine into the body by a suitable route to achieve a local or systemic effect.',
    'Absorption is the movement of a drug from its site of administration into the systemic circulation. Both the rate and the extent of absorption determine its onset and exposure.',
    'Bioavailability (F) is the fraction of an administered dose that reaches the systemic circulation in unchanged form. Intravenous administration gives F = 1 (100%).',
  ],
  classificationStyle: 'flowchart',
  classification: [
    { group: 'Local routes', types: [['Topical', 'Skin, eye, ear and mucous membranes.'], ['Local injection', 'Intra-articular or infiltration at the site of action.']] },
    { group: 'Systemic enteral routes', types: [['Oral', 'Swallowed drug is absorbed mainly in the small intestine.'], ['Sublingual / buccal', 'Absorption through oral mucosa.'], ['Rectal', 'Suppositories or solutions; partly bypasses the liver.']] },
    { group: 'Systemic parenteral and other routes', types: [['IV, IM, SC', 'Injection into vein, muscle or subcutaneous tissue.'], ['Inhalational', 'Pulmonary absorption; also useful for local lung action.'], ['Transdermal', 'Slow absorption across intact skin.'], ['Special routes', 'Intrathecal, intraosseous and other targeted delivery.']] },
  ],
  highlightTerms: ['bioavailability','first-pass metabolism','passive diffusion','active transport','facilitated diffusion','P-glycoprotein','unionized','ion trapping','AUC','Cmax','Tmax','bioequivalence','intravenous','sublingual','transdermal'],
  sections: [
    { id: 'routes', title: 'Routes of drug administration', blocks: [
      table(['Route', 'Advantages and uses', 'Limitations'], [
        ['Oral', ['Convenient, economical, suitable for long-term use.','Self-administration; tablets, capsules and liquids.'], ['Slow and variable onset.','First-pass metabolism, gastric degradation and food interactions.','Unsuitable in unconscious patients, severe vomiting or emergencies.']],
        ['Sublingual / buccal', ['Rapid absorption through vascular mucosa.','Initial hepatic first-pass metabolism is avoided.','Example :- Nitroglycerin for angina.'], ['Only small, sufficiently lipophilic doses.','Swallowing reduces the advantage.']],
        ['Rectal', ['Alternative during vomiting or when oral route is unsuitable.','Local action or systemic effect; e.g. rectal diazepam in selected seizure rescue plans.'], ['Variable absorption and irritation.','Upper rectal drainage is portal; lower and middle rectal drainage partly bypasses liver.']],
        ['Intravenous (IV)', ['Immediate access to blood; 100% bioavailability.','Precisely titratable, emergency and infusion use.'], ['Requires sterile technique.','Rapid toxicity, infection, thrombophlebitis and fluid overload are possible.','Oily or insoluble suspension formulations must not be injected IV unless specifically designed for IV use.']],
        ['Intramuscular (IM)', ['Aqueous solution can act relatively rapidly.','Depot preparations can prolong action.'], ['Pain, bleeding and nerve injury.','Absorption becomes unreliable in shock; avoid when severe bleeding risk.']],
        ['Subcutaneous (SC)', ['Slow, sustained delivery; insulin and heparin are examples.','Suitable for some self-injections.'], ['Limited volume; unsuitable for irritant drugs.','Shock or poor perfusion delays absorption.']],
        ['Inhalation', ['Large alveolar area permits rapid systemic uptake, e.g. anaesthetic gases.','Local bronchodilators reduce systemic exposure.'], ['Technique affects deposited dose.','Airway irritation or systemic uptake may occur.']],
        ['Transdermal', ['Long, controlled systemic delivery; nicotine and selected opioid patches.','Avoids initial hepatic first pass.'], ['Slow onset; only potent sufficiently skin-permeable drugs.','Heat, damaged skin and patch manipulation may alter absorption.']],
        ['Topical / ocular / nasal', ['High concentration at the intended local site.','Can reduce systemic adverse effects.'], ['Local irritation, variable absorption.','Systemic effects are still possible, including with eye drops.']],
        ['Intrathecal / intraosseous', ['Intrathecal bypasses blood–brain barrier for selected drugs.','Intraosseous provides emergency vascular access when IV access is difficult.'], ['Invasive; formulation, trained technique and monitoring are essential.']],
      ]),
      points('How to select a route', 'Consider the urgency, site of action, drug properties, required duration, patient consciousness, vomiting, perfusion, adherence and safety.', 'A systemic formulation must be suitable for the specified route; oral or topical preparations cannot simply be injected.', 'Modified-release tablets protect or prolong drug delivery. Crushing may destroy these properties; check the specific formulation.'),
    ] },
    { id: 'transport', title: 'Transport across biological membranes', blocks: [
      table(['Mechanism', 'How it occurs', 'Example'], [
        ['Passive lipid diffusion', ['Drug moves down its concentration gradient.','No carrier or energy required; favoured by lipid solubility and a nonionized state.'], 'Many small lipophilic drugs'],
        ['Aqueous diffusion / filtration', ['Small water-soluble molecules move through aqueous pores or paracellular pathways.','Depends on pore size and pressure/concentration gradients.'], 'Glomerular filtration of unbound drugs'],
        ['Facilitated diffusion', ['Selective carrier moves drug down its gradient.','No direct energy use; saturable and competitive.'], 'Carrier-mediated transport of some hydrophilic molecules'],
        ['Active transport', ['Carrier can move substrate against gradient.','Energy supplied directly by ATP or indirectly by an ion gradient.','Saturable and subject to inhibition.'], 'P-glycoprotein efflux; renal organic ion transport'],
        ['Endocytosis', ['Membrane encloses large molecules in vesicles.','Useful for substances too large for diffusion.'], 'Intrinsic factor–vitamin B12 complex uptake in ileum'],
      ]),
      points('pH, pKa and ionization', 'Most drugs are weak acids or weak bases. pH determines the proportion in lipid-soluble uncharged and charged forms.', 'Weak acid :- HA ⇌ H⁺ + A⁻. Lower pH favours HA. pH = pKa + log([A⁻]/[HA]).', 'Weak base :- BH⁺ ⇌ B + H⁺. Higher pH favours B. pH = pKa + log([B]/[BH⁺]).', 'The unionized fraction crosses lipid membranes more readily. At pH = pKa, the charged and uncharged forms are equal.', 'The small intestine generally absorbs most orally administered drugs because of its large surface area and high blood flow, even if a weak acid is more unionized in the stomach.', 'Ion trapping :- A weak acid accumulates on the more alkaline side; a weak base accumulates on the more acidic side when uncharged forms diffuse and reionize. This helps explain urinary pH effects on reabsorption.'),
    ] },
    { id: 'absorption', title: 'Factors affecting drug absorption', blocks: [
      table(['Factor', 'Effect on absorption'], [
        ['Lipid solubility and size', ['Small lipid-soluble molecules diffuse more easily across lipid membranes.','Very hydrophilic or large molecules may require transporters.']],
        ['pH and ionization', ['Charged drugs cross membranes less readily.','Site of absorption depends on surface area, perfusion and pH together.']],
        ['Dissolution and dosage form', ['Drug must dissolve before most oral absorption.','Smaller particle size can improve dissolution.','Enteric coating delays release until intestine; sustained release slows absorption.']],
        ['Concentration gradient', 'Larger gradient increases passive diffusion rate.'],
        ['Surface area and blood flow', ['Small intestine has large absorptive area.','Good perfusion maintains gradient; shock slows IM and SC absorption.']],
        ['Gastric emptying and motility', ['Delayed gastric emptying usually delays entry into the small intestine.','Rapid intestinal transit or diarrhoea can reduce contact time.']],
        ['Food and interactions', ['Food may delay or enhance absorption depending on drug.','Calcium and iron can chelate tetracyclines or some fluoroquinolones.','Altered gastric pH changes dissolution of pH-dependent drugs.']],
        ['Gut mucosa and transporters', ['Malabsorption, resection or intestinal injury may reduce uptake.','P-glycoprotein pumps some drugs back to intestinal lumen.']],
      ]),
      flow('From an oral tablet to systemic circulation', ['Disintegration and dissolution','Drug becomes available in intestinal fluid.'], ['Intestinal absorption','Drug crosses the epithelium by diffusion or transport.'], ['Presystemic loss','Gut-wall enzymes and efflux transporters can reduce the amount absorbed.'], ['Portal blood reaches liver','Hepatic metabolism can remove another fraction.'], ['Systemic circulation','The remaining unchanged dose produces systemic exposure.']),
    ] },
    { id: 'bioavailability', title: 'Bioavailability and first-pass metabolism', blocks: [
      points('First-pass metabolism', 'Presystemic extraction occurs mainly in gut wall and liver after oral administration.', 'High first-pass extraction may make the oral dose much larger than the parenteral dose or make oral administration unsuitable.', 'Examples :- Nitroglycerin, propranolol, lidocaine and morphine undergo significant first-pass metabolism.', 'Sublingual, IV, IM and transdermal routes avoid the initial hepatic first pass. Rectal administration avoids it partially.'),
      { image: '/theory-notes/pharmacology/first-pass-routes.webp', width: 1536, height: 1024, alt: 'Illustration of intestinal absorption, hepatic portal circulation and systemic routes.', labels: ['Red arrows: intestinal absorption → portal vein → hepatic extraction.', 'Green and blue routes: sublingual and IV delivery enter systemic venous blood directly.'], caption: 'Oral absorption passes through gut wall and liver before reaching systemic blood. Sublingual and intravenous administration enter systemic blood without initial hepatic extraction.' },
      points('Measurement', 'Area under the plasma concentration–time curve (AUC) measures systemic exposure. Cmax is peak concentration; Tmax is time to peak.', 'Absolute F = (AUC oral / AUC IV) × (IV dose / oral dose); multiply by 100 for percentage. Compare under compatible clearance conditions.', 'Example :- If oral 100 mg gives AUC 40 and IV 50 mg gives AUC 50 in identical units, F = (40/50) × (50/100) = 0.40 or 40%.', 'Relative bioavailability compares two non-IV preparations, correcting for dose.', 'Bioequivalence compares rate and extent of exposure of test and reference products. For many conventional products, the 90% confidence intervals for geometric mean AUC and Cmax ratios should lie within 80–125%; specific regulatory exceptions exist.'),
      { image: '/theory-notes/pharmacology/bioavailability-curve.webp', width: 1120, height: 650, alt: 'Plasma concentration versus time with oral and IV concentration curves, oral Cmax and Tmax, and shaded oral AUC.', labels: ['Cmax: peak oral concentration.', 'Tmax: time of peak.', 'Shaded area: oral AUC.'], caption: 'After oral dosing the concentration rises to Cmax at Tmax, then falls. The area under the curve represents systemic exposure; IV bolus begins at its initial concentration.' },
      points('Clinical significance', 'Bioavailability affects the dose needed to attain the target exposure. Route changes may require dose adjustment.', 'The onset of action depends on absorption rate and effect-site distribution; AUC alone does not predict onset.', 'For locally acting drugs, concentrations at the target site and local efficacy may be more relevant than systemic exposure.'),
    ] },
    { id: 'revision', title: 'Revision table', blocks: [table(['Question', 'Recall'], [['Fastest systemic route','IV administration.'], ['Avoid initial liver first pass','Sublingual, IV, IM, SC and transdermal.'], ['Principal oral site','Small intestine because of large surface area.'], ['Passive diffusion','Down gradient; no carrier; favoured by lipid solubility and unionized state.'], ['Bioavailability','Fraction reaching systemic blood unchanged; absolute F uses dose-normalized oral and IV AUC.'], ['Cmax / Tmax / AUC','Peak, time to peak, total exposure.'], ['Ion trapping','Weak acids accumulate on alkaline side; weak bases on acidic side.']])] },
  ],
  sources: [['K. D. Tripathi, Essentials of Medical Pharmacology, 8th ed., chapter text consulted','https://studylib.net/doc/28409404/kd-tripathi-8th-edition-essential-of-medical-pharmacology'],['K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapter 1','https://jaypeedigital-staging.mpstechnologies.com/eReader/chapter/9789356962026/ch1'], ['KDT, chapter 2','https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026'], ['Drug Bioavailability, NCBI Bookshelf','https://www.ncbi.nlm.nih.gov/books/NBK557852/']],
};
