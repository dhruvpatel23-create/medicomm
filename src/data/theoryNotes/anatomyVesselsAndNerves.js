import { flow, points, table } from "./noteBlocks.js";

const handbook = ["B. D. Chaurasia’s Handbook of General Anatomy", "https://www.cbspd.com/product/bd-chaurasias-handbook-of-general-anatomy-free-wall-chart"];
const openStax = (label, page) => [label, "https://openstax.org/books/anatomy-and-physiology-2e/pages/" + page];
const group = (name, ...types) => ({ group: name, types });
const section = (id, title, ...blocks) => ({ id, title, blocks });
const figure = (file, [width, height], alt, labels, caption) => ({
  image: `/theory-notes/anatomy/${file}.webp`, width, height, alt, labels, caption,
});

export const bloodVesselsAndAnastomoses = {
  title: "Blood vessels and anastomoses",
  definition: [
    "Arteries carry blood away from the heart and veins return it. Capillaries connect the arterial and venous sides and permit exchange with tissues.",
    "An anastomosis is a communication between vessels. Its capacity to supply or drain a territory depends on the size and patency of the connection.",
  ],
  classificationStyle: "flowchart",
  classification: [
    group("Arterial side", ["Elastic arteries", "Large conducting vessels such as the aorta."], ["Muscular arteries", "Distributing vessels such as the radial artery."], ["Arterioles", "Small resistance vessels that regulate entry into capillary beds."]),
    group("Exchange and return", ["Capillaries", "Thin endothelial exchange vessels."], ["Venules", "Collect blood from capillary beds."], ["Veins", "Return blood to the heart and serve as capacitance vessels."]),
    group("Vascular communications", ["Arterial", "Provide a potential alternative supply."], ["Venous", "Provide alternative drainage."], ["Arteriovenous", "Connect arterial and venous channels directly."]),
  ],
  highlightTerms: ["tunica intima", "tunica media", "tunica adventitia", "anastomosis", "collateral", "end artery", "infarction"],
  sections: [
    section("walls", "Vessel walls and arterial patterns",
      figure("vessel-walls", [1752, 897], "Comparison of a muscular artery, a vein with a valve, and a capillary.", ["The muscular artery has a comparatively thick media.", "The medium vein has a wider, more distensible lumen and may contain valves.", "Capillaries have a thin endothelial wall."], "Identify each vessel by its wall and lumen together."),
      points("Three coats of larger vessels", "Tunica intima contains endothelium and underlying connective tissue. An internal elastic lamina is prominent in many muscular arteries.", "Tunica media contains smooth muscle and elastic tissue in proportions matched to the vessel’s role.", "Tunica adventitia anchors the vessel. In large vessels it contains small vessels supplying the outer wall (vasa vasorum) and autonomic nerves."),
      table(["Vessel", "Anatomy and role"], [
        ["Elastic artery", ["Elastic lamellae allow expansion during systole and recoil during diastole."]],
        ["Muscular artery", ["A smooth-muscle-rich media distributes blood to individual organs and regions."]],
        ["Arteriole", ["A narrow lumen and one or a few smooth muscle layers allow changes in local resistance and perfusion."]],
        ["Capillary", ["Endothelium and its basal lamina form the exchange surface. Pericytes support many capillary beds."]],
        ["Venule", ["Postcapillary venules collect capillary blood and are common sites of leukocyte exit."]],
        ["Vein", ["A relatively thin media and distensible lumen allow substantial blood storage at low pressure."]],
      ]),
      points("Recognizing arterial patterns", "Distributing arteries often branch repeatedly, run beside a vein and nerve, or form arcades before giving straight terminal branches.", "Arterial arcades around joints provide several potential routes when movement alters flow in one branch. Mesenteric arcades feed vasa recta to the bowel.", "Arteries are named by direction of flow. The pulmonary artery carries deoxygenated blood to the lungs.")),
    section("exchange", "Microcirculation and venous patterns",
      figure("microcirculation", [1752, 897], "Arteriole supplying a capillary network with drainage to a venule and a direct arteriovenous shunt.", ["The capillary bed provides exchange with nearby cells.", "The direct shunt bypasses the capillary network."], "Trace the exchange path and then the shorter alternative route."),
      table(["Capillary type", "Wall and examples"], [
        ["Continuous", ["Relatively uninterrupted endothelium. Common in muscle and skin.", "The central nervous system has specialized continuous capillaries with tight junctions."]],
        ["Fenestrated", ["Endothelial pores increase permeability. Examples include endocrine glands and renal glomeruli, which also have a specialized filtration barrier."]],
        ["Discontinuous (sinusoidal)", ["Wider channels and larger gaps support transfer of larger substances or cells. Examples include liver and bone marrow."]],
      ]),
      points("Venous arrangements", "Superficial veins lie in the superficial fascia. Deep veins accompany arteries and may run as paired venae comitantes, especially around smaller limb arteries.", "Perforating veins connect superficial and deep systems. In the limbs, valves and skeletal-muscle contraction help drive flow toward the heart.", "Venous plexuses form networks around selected organs. A portal system connects two capillary beds in series, as with the hepatic portal vein connecting the gut to liver sinusoids.", "The pulmonary veins carry oxygenated blood toward the heart.")),
    section("communications", "Anastomoses, collateral flow and end arteries",
      figure("arterial-collaterals", [1536, 1024], "Comparison of an obstructed vessel with an alternative route and an obstructed end artery.", ["A collateral connection can carry blood around an obstruction.", "The territory supplied by an end artery lacks an effective bypass."], "Follow each route from the upstream artery to the threatened tissue."),
      table(["Communication", "Significance and example"], [
        ["Artery to artery", ["Existing channels can enlarge when obstruction develops gradually. Examples include palmar arches and periarticular arterial networks."]],
        ["Vein to vein", ["Provides an alternate drainage route. Portosystemic connections can enlarge in portal hypertension, including around the lower oesophagus."]],
        ["Artery to vein", ["A direct channel bypasses capillaries. Cutaneous arteriovenous anastomoses help regulate heat loss in sites such as digits."]],
      ]),
      points("Anatomical and functional end arteries", "An anatomical end artery has no significant arterial communication before its supplied capillary bed. The central retinal artery is a classical example for the inner retina.", "A functional end artery has communications that may carry too little flow after sudden occlusion. Coronary branches can behave this way. The adequacy of collateral flow varies.", "An anastomosis connects vessels. A collateral is an alternative route with enough flow to matter clinically."),
      flow("Why end-artery obstruction can cause infarction",
        ["Occlusion interrupts inflow", "The territory loses its main source of oxygenated blood."],
        ["Alternative flow is inadequate", "In an end-arterial territory, effective collateral supply is absent or insufficient."],
        ["Ischaemia persists", "Oxygen and substrate delivery fall below tissue needs. The depth and duration of ischaemia determine whether cells recover."],
        ["Tissue dies if the injury is irreversible", "The resulting zone of ischaemic necrosis is an infarct."])),
    section("revision", "Revision and exam answer",
      table(["Prompt", "Answer plan"], [
        ["Compare artery and vein", ["Start with direction of flow. Compare lumen, media, pressure, distensibility and valves."]],
        ["Explain end-artery obstruction", ["Define anatomical and functional end arteries, give one example of each, and trace occlusion to ischaemia and necrosis."]],
      ])),
  ],
  sources: [handbook, openStax("OpenStax structure and function of blood vessels", "20-1-structure-and-function-of-blood-vessels")],
};

export const generalLymphaticAnatomy = {
  title: "General lymphatic anatomy",
  definition: [
    "The lymphatic system returns interstitial fluid and macromolecules to the venous circulation, transports absorbed lipids from the gut and supports immune surveillance.",
    "Lymph is interstitial fluid once it enters an initial lymphatic capillary. Lymph rich in absorbed intestinal lipids is called chyle.",
  ],
  classificationStyle: "flowchart",
  classification: [
    group("Transport pathway", ["Initial capillaries", "Blind-ended channels pick up interstitial fluid."], ["Collecting vessels", "Valved channels move lymph through regional nodes."], ["Trunks and ducts", "Larger channels return lymph at or near the jugulosubclavian junctions."]),
    group("Lymphoid tissues", ["Primary lymphoid organs", "Bone marrow and thymus."], ["Secondary lymphoid tissues", "Lymph nodes, spleen and mucosa-associated lymphoid tissue."]),
  ],
  highlightTerms: ["lymphatic capillary", "lacteal", "afferent", "efferent", "hilum", "thoracic duct", "cisterna chyli", "venous angle"],
  sections: [
    section("entry", "Initial lymphatics and forward flow",
      figure("lymph-tissue-return", [2149, 732], "Interstitial fluid entering a blind-ended lymphatic, then flowing through a collector toward a lymph node.", ["Overlapping endothelial flaps admit tissue fluid into initial lymphatics.", "Collecting vessels contain valves.", "Regional lymph nodes receive lymph before it reaches the central ducts."], "Follow the fluid from the tissue space to the node."),
      points("Entry and transport", "Initial lymphatic capillaries begin as blind-ended endothelial tubes. Overlapping endothelial edges act as entry flaps when interstitial pressure rises above luminal pressure.", "Anchoring filaments tether the initial vessels to surrounding tissue, helping them stay open as the tissue expands.", "Lacteals in intestinal villi receive chylomicrons. Lipid-rich lymph from the gut is carried toward the intestinal trunk.", "Collecting vessels have smooth muscle and intraluminal valves. Rhythmic contraction, adjacent skeletal muscle and pressure changes during respiration aid onward flow.")),
    section("nodes", "Lymph node anatomy and routes through the node",
      figure("lymph-node-structure", [1536, 1024], "Bean-shaped lymph node showing afferent vessels, cortex, medulla, hilum and an efferent vessel.", ["Afferent vessels enter the convex surface.", "The outer cortex surrounds the inner medulla.", "Efferent lymphatics exit at the hilum."], "Use the indent to locate the exit and distinguish it from the convex entry surface."),
      points("Node organization", "A connective tissue capsule encloses the node and sends trabeculae inward.", "The superficial cortex contains B-cell follicles. The paracortex is predominantly a T-cell region and contains high endothelial venules, through which many lymphocytes enter from blood.", "The medulla contains cords and sinuses. Macrophages and other immune cells sample incoming material.", "Blood vessels use the hilum. The spleen monitors circulating blood, whereas lymph nodes filter lymph."),
      flow("Route through a regional node",
        ["Afferent vessels enter", "Several collectors pierce the capsule on the convex surface."],
        ["Lymph enters the sinuses", "It passes into the subcapsular sinus, then through cortical or trabecular channels to medullary sinuses."],
        ["Efferent vessels leave", "Lymph leaves at the hilum and proceeds to further nodes or larger collecting trunks."])),
    section("ducts", "Lymphatic trunks, ducts and drainage territories",
      figure("lymphatic-duct-territories", [1115, 1181], "OpenStax overview of lymphatic vessels, nodes and the right lymphatic duct entering the venous circulation.", ["The illustrated right duct enters the venous system near the patient's right clavicle.", "The normal right duct territory includes the right upper quadrant. The thoracic duct drains both lower limbs, the abdomen and the left upper quadrant."], "OpenStax College, Anatomy & Physiology, CC BY 3.0. Converted to WebP."),
      table(["Trunk", "Typical territory"], [
        ["Jugular", ["Head and neck on the same side."]],
        ["Subclavian", ["Upper limb on the same side."]],
        ["Bronchomediastinal", ["Much of the corresponding side of the thorax."]],
        ["Lumbar", ["Lower limb, pelvic and posterior abdominal drainage on the corresponding side."]],
        ["Intestinal", ["Much of the digestive tract and associated abdominal viscera."]],
      ]),
      points("Thoracic duct", "Usually begins in the upper abdomen from the cisterna chyli, when present. This receives the lumbar and intestinal trunks.", "It enters the thorax through the aortic hiatus, ascends in the posterior mediastinum initially to the right of the midline, crosses left in the mid-thorax and arches in the root of the neck.", "It generally enters the left venous angle or a nearby vein. The venous angle is the junction of the internal jugular and subclavian veins.", "It drains the body below the diaphragm plus the left head and neck, left upper limb and much of the left thorax."),
      points("Right lymphatic duct", "The right jugular, subclavian and bronchomediastinal trunks may unite into a short duct or enter nearby veins separately.", "This territory includes the right head and neck, right upper limb and much of the right thorax. Return is at or near the right venous angle.")),
    section("revision", "Applied anatomy and revision",
      points("Clinical correlations", "Impaired lymph drainage can produce lymphoedema as protein-rich fluid accumulates in tissues.", "A sentinel node is a first draining node identified from a defined site. More than one sentinel node can occur because drainage pathways vary.", "A leak from the thoracic duct in the chest can produce chylothorax."),
      flow("Trace lymph from a foot tissue bed to venous blood",
        ["Interstitial fluid enters initial lymphatics", "Entry occurs through overlapping endothelial flaps."],
        ["Collectors carry lymph through regional nodes", "Many superficial routes pass to inguinal nodes. Some routes pass through popliteal nodes first."],
        ["Larger channels feed the lumbar trunk", "Lymph travels via pelvic and lumbar nodal chains to the thoracic duct, often through the cisterna chyli."],
        ["Venous return", "The thoracic duct returns lymph near the left internal jugular–subclavian junction."])),
  ],
  sources: [
    handbook,
    openStax("OpenStax anatomy of the lymphatic and immune systems", "21-1-anatomy-of-the-lymphatic-and-immune-systems"),
    ["NCBI Bookshelf thoracic duct anatomy", "https://www.ncbi.nlm.nih.gov/books/NBK513227/"],
    ["OpenStax College lymphatic anatomy illustration", "https://commons.wikimedia.org/wiki/File:2201_Anatomy_of_the_Lymphatic_System.jpg"],
    ["Illustration licence, CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/"],
  ],
};

export const peripheralNervesAndDermatomes = {
  title: "Peripheral nerves and dermatomes",
  definition: [
    "A peripheral nerve is a bundle of axons outside the brain and spinal cord. It may carry sensory, motor and autonomic fibres.",
    "A dermatome is an area of skin supplied mainly by one spinal nerve root. A cutaneous nerve territory is the skin area served by a named peripheral nerve.",
  ],
  classificationStyle: "flowchart",
  classification: [
    group("Fibres", ["Sensory (afferent)", "Convey information toward the central nervous system."], ["Motor (efferent)", "Carry impulses to effectors."], ["Autonomic", "Regulate smooth muscle, glands and vessels."]),
    group("Skin maps", ["Dermatome", "Segmental spinal root supply."], ["Cutaneous territory", "Supply of a named nerve, often containing fibres from several roots."]),
    group("Seddon nerve injuries", ["Neurapraxia", "Conduction block with continuity of the axon."], ["Axonotmesis", "Axonal interruption with variable preservation of connective tissue."], ["Neurotmesis", "Complete disruption of the nerve framework."]),
  ],
  highlightTerms: ["endoneurium", "perineurium", "epineurium", "dorsal root ganglion", "dermatome", "neurapraxia", "axonotmesis", "neurotmesis"],
  sections: [
    section("structure", "Nerve fibres, fascicles and coverings",
      figure("peripheral-nerve-sheaths", [1536, 1024], "Cross-section of a peripheral nerve showing fascicles and the three connective tissue coverings.", ["Epineurium encloses the nerve and binds multiple fascicles together.", "Perineurium encloses one fascicle.", "Endoneurium surrounds individual nerve fibres inside a fascicle."], "Read the coverings from the whole nerve inward to a single fibre."),
      points("Nerve and fascicle", "An axon and its associated Schwann cell covering form a peripheral nerve fibre. A fascicle is a bundle of fibres.", "A Schwann cell forms one myelin segment on a single myelinated axon. Nodes of Ranvier are gaps between segments that allow saltatory conduction.", "Unmyelinated peripheral axons can also lie within Schwann cell grooves. They lack compact myelin layers.", "The perineurium contributes to the blood–nerve barrier. Small vessels in the epineurium and within the nerve supply the fascicles.")),
    section("roots", "Roots, rami and plexuses",
      figure("root-and-nerve", [1774, 887], "Dorsal and ventral roots join to form a mixed spinal nerve, which divides into dorsal and ventral rami.", ["The dorsal root ganglion is on the sensory dorsal root.", "The ventral root joins the dorsal root beyond the ganglion.", "Both rami carry mixed fibres after the roots have joined."], "Follow the dorsal and ventral roots into the short mixed spinal nerve."),
      flow("From the spinal cord to a skin territory",
        ["Separate roots", "The dorsal root carries afferent fibres. Cell bodies of primary spinal sensory neurons lie in its ganglion. The ventral root carries efferent fibres."],
        ["Mixed spinal nerve", "The roots join to form a short mixed spinal nerve in or near the intervertebral foramen."],
        ["Mixed rami", "The dorsal ramus supplies much of the intrinsic back musculature and overlying skin. Ventral rami supply the anterolateral trunk and limbs."],
        ["Peripheral distribution", "Ventral rami form plexuses in limb regions, where fibres from different roots redistribute into named nerves. Most thoracic ventral rami remain segmental as intercostal nerves."])),
    section("skin", "Dermatomes versus cutaneous nerve territories",
      figure("dermatome-hand-landmarks", [1536, 1024], "Hand showing the thumb for C6, middle finger for C7 and little finger for C8.", ["C6 is commonly tested at the thumb.", "C7 is commonly tested at the middle finger.", "C8 is commonly tested at the little finger."], "The points are representative sensory landmarks. Neighbouring dermatomes overlap."),
      points("Why the maps differ", "A spinal root contributes to more than one peripheral nerve. A named nerve commonly brings fibres from multiple roots into its cutaneous area.", "Neighbouring dermatomes overlap and published maps differ slightly. Use representative points and combine sensation with motor and reflex findings.", "A myotome refers to muscles or movements supplied predominantly by a root. A root deficit can involve muscles reached by several named nerves."),
      table(["Common dermatome landmark", "Root commonly used in exams"], [
        ["Thumb / middle finger / little finger", ["C6 / C7 / C8 respectively."]],
        ["Upper medial arm / nipple line / umbilicus", ["T2 / T4 / T10 typically."]],
        ["Medial ankle / dorsum of great toe / lateral foot", ["L4 / L5 / S1 typically."]],
      ]),
      table(["Exam distinction", "Root pattern", "Named peripheral nerve pattern"], [
        ["Skin map", ["A segmental pattern, often overlapping adjacent roots."], ["Specific branches of the injured nerve."]],
        ["Upper-limb example", ["C6 sensory change may extend from the lateral forearm toward the thumb."], ["A superficial radial lesion can affect the first dorsal web space. A median nerve lesion can affect the palmar index finger."]],
        ["Motor clues", ["Look for weakness across different named nerves sharing a predominant root."], ["Look for a collection of weak muscles served by the same nerve distal to the lesion."]],
      ])),
    section("injury", "Peripheral nerve injury patterns",
      figure("nerve-injury-continuity", [1752, 897], "Three schematic nerve injury grades showing the state of axonal and nerve sheath continuity.", ["Neurapraxia retains axonal continuity.", "Axonotmesis interrupts axons, with variable damage to supporting tissues.", "Neurotmesis disrupts the nerve framework."], "The preserved outer layer in the middle panel shows one possible form of axonotmesis."),
      table(["Injury", "Structural change and expected course"], [
        ["Neurapraxia", ["Local conduction block, often from compression or focal myelin injury. The axon remains intact and distal Wallerian degeneration is absent.", "Recovery can occur after the conduction block resolves."]],
        ["Axonotmesis", ["Axons are disrupted and the distal segments undergo Wallerian degeneration.", "Regrowth and functional recovery depend on preservation of guiding connective tissue, distance to target and injury severity."]],
        ["Neurotmesis", ["The nerve and its supporting framework are completely disrupted, with distal degeneration.", "Spontaneous useful reinnervation is poor when the gap or scarring prevents axons reaching their targets."]],
      ]),
      points("After axonal interruption", "Distal axon and myelin degenerate. Schwann cells and macrophages clear debris.", "Preserved Schwann cell pathways can guide regrowth from the proximal stump. Incorrect routing or prolonged target denervation limits recovery.")),
    section("revision", "Revision and exam answer",
      table(["Prompt", "Answer plan"], [
        ["Distinguish a dermatome and cutaneous nerve territory", ["Define both. Draw dorsal and ventral roots, a mixed nerve, a ventral ramus and a plexus. Explain why a named nerve can contain several root levels."]],
        ["Classify nerve injury", ["State whether the axon and connective tissue framework are intact and whether distal Wallerian degeneration occurs."]],
      ])),
  ],
  sources: [handbook, openStax("OpenStax peripheral nervous system", "13-4-the-peripheral-nervous-system"), ["NCBI Bookshelf peripheral nerve injury", "https://www.ncbi.nlm.nih.gov/books/NBK549848/"]],
};
