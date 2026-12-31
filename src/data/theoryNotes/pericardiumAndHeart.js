import { flow, points, table } from "./noteBlocks.js";

const chaurasia = ["B. D. Chaurasia’s Human Anatomy, Volume 1, Upper Limb and Thorax", "https://www.cbspd.com/assets/uploads/toc/9789354664779T.pdf"];
const group = (name, ...types) => ({ group: name, types });
const section = (id, title, ...blocks) => ({ id, title, blocks });
const figure = (file, [width, height], alt, labels, caption) => ({
  image: `/theory-notes/anatomy/${file}.webp`, width, height, alt, labels, caption,
});

export const pericardiumAndSinuses = {
  title: "Pericardium and its sinuses",
  definition: ["The pericardium encloses the heart and roots of the great vessels. Its tough fibrous layer anchors the sac, while parietal and visceral serosa slide across a thin fluid film.", "Serosal reflections around arterial and venous ends of the heart create the transverse passage and the oblique blind recess."],
  classificationStyle: "flowchart",
  classification: [
    group("Layers", ["Fibrous", "Outer collagenous sac."], ["Parietal serous", "Lines inner fibrous sac."], ["Visceral serous", "Epicardium over heart and proximal vessels."]),
    group("Sinuses", ["Transverse", "Horizontal passage between arterial and venous reflections."], ["Oblique", "Blind recess behind left atrium between venous reflections."]),
  ],
  highlightTerms: ["fibrous pericardium", "epicardium", "transverse sinus", "oblique sinus", "phrenic nerve", "pericardiacophrenic", "cardiac tamponade"],
  sections: [
    section("layers", "Fibrous and serous layers, attachments and contents",
      figure("pericardial-layers-cut", [1536, 1024], "Pericardial layers around a heart cross-section with fibrous attachment to the diaphragm.", ["From myocardium outwards :- Epicardium, fluid film, parietal serosa and fibrous layer.", "Fibrous sac blends inferiorly into the central tendon."], "The cavity lies between the two serous layers."),
      table(["Component", "Attachments and role"], [
        ["Fibrous pericardium", ["Fuses with central tendon of diaphragm. Superiorly blends with adventitia of great vessels. Anterior sternopericardial ligaments attach to sternum.", "Fixes the heart within mediastinum and limits abrupt distension."]],
        ["Parietal serosa", ["Lines fibrous sac then reflects at roots into visceral serosa."]],
        ["Visceral serosa", ["Forms epicardium. Subepicardial tissue houses coronary vessels, fat and nerves. It continues onto the great vessels within the reflections."]],
        ["Pericardial space", ["Normally thin fluid film lubricates surfaces. Contains the two communicating sinuses and smaller recesses at reflections."]],
      ]),
      points("Relations", "Anterior :- Sternum, adjacent costal cartilages, thymic tissue or fat and pleural margins. Inferior :- Central tendon.", "Laterally :- Mediastinal pleura and lungs. Phrenic nerves and pericardiacophrenic vessels run between fibrous sac and mediastinal pleura, anterior to lung roots.", "Posterior :- Oesophagus and descending thoracic aorta. Left atrium lies immediately in front of the oblique recess and oesophagus."),
      points("Supply and sensation", "Internal thoracic branches, particularly pericardiacophrenic, with musculophrenic and thoracic aortic branches supply fibrous and parietal layers. Epicardium shares coronary supply.", "Phrenic nerves carry somatic pain from fibrous and parietal pericardium, producing C3–C5 shoulder referral. Visceral epicardial afferents follow autonomic pathways.", "Inflamed parietal and visceral surfaces rubbing during motion can create a pericardial friction rub.")),
    section("sinuses", "Transverse and oblique sinuses",
      figure("pericardial-sinuses-bdc", [723, 614], "Chaurasia’s opened pericardial cavity showing the transverse passage and oblique pocket.", ["Upper arrow traverses behind the ascending aorta and pulmonary trunk.", "Lower arrow enters the blind recess between venous reflections behind the left atrium."], "B. D. Chaurasia, Volume 1, 6th edition, Figure 18.4. Compare the direction of the arrows."),
      table(["Relation", "Transverse sinus", "Oblique sinus"], [
        ["Anterior", ["Ascending aorta and pulmonary trunk."], ["Posterior surface of left atrium."]],
        ["Posterior", ["SVC posteriorly and superior surface of left atrium inferiorly."], ["Parietal serosa over oesophagus and posterior mediastinum."]],
        ["Lateral and end relations", ["Communicates with the cavity at both ends. A finger or tape can pass behind the arterial trunks."], ["Pulmonary venous reflections form the sides, with IVC on the right. Upper end is blind and lower end opens into the general cavity."]],
        ["Use", ["Surgeons can isolate arterial outflow behind the aorta and pulmonary trunk while keeping clear of the SVC and atria."], ["Separates left atrial expansion from posterior neighbours and is a dependent or potential collection site in some positions."]],
      ]),
      flow("How reflections create two different spaces",
        ["Serosa covers arterial outflow as a sleeve", "Ascending aorta and pulmonary trunk project into one reflected arterial region."],
        ["Serosa turns around returning veins", "Cavae and pulmonary veins carry a separate set of reflections around the atrial inflows."],
        ["Compare the spaces left between them", "A continuous tunnel runs between arterial and venous reflections. A separate blind pocket sits behind left atrium between pulmonary venous reflections."])),
    section("applied", "Applied anatomy of effusion, tamponade and drainage",
      flow("From pericardial fluid to tamponade",
        ["Fluid or blood accumulates", "Rate matters. A rapidly developing haemopericardium can raise pressure at a much smaller volume than a slowly developing effusion."],
        ["Filling is restricted during diastole", "The low-pressure right-sided chambers are particularly susceptible. Reduced preload limits stroke volume and cardiac output."],
        ["Recognise obstructive physiology", "Hypotension, raised venous pressure and muffled sounds can occur. Tachycardia and dyspnoea are common. Echocardiography assesses effusion, chamber collapse and filling variation."],
        ["Relieve pressure promptly when unstable", "Urgent image-guided pericardiocentesis or surgical drainage is chosen by cause, anatomy and urgency. Traumatic bleeding or a surgically correctable source may require an operative approach."]),
      points("Anatomical steps in drainage", "Echo identifies the largest accessible pocket and a safe path. Subcostal, apical or parasternal access can be selected according to fluid position and neighbouring structures.", "Identify myocardium, coronary and internal thoracic vessels, diaphragm, lung and liver before access. Aspirate or drain the fluid, confirm improvement in filling and haemodynamics, and watch for reaccumulation.", "A pericardial window creates a controlled drainage route for selected recurrent, loculated or surgically managed effusions. Protect the phrenic nerve on the lateral sac.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Draw the layers", ["Fibrous, parietal serosa, cavity, epicardium, myocardium. Mark diaphragm and phrenic course."]],
        ["Compare sinuses", ["Transverse between great arterial outflow and venous side. Oblique blind superiorly behind left atrium between pulmonary venous reflections."]],
        ["Management", ["Confirm haemodynamic effect by examination and echo. Urgently drain unstable tamponade by the appropriate route and monitor for recurrence."]],
      ])),
  ],
  sources: [chaurasia, ["European Society of Cardiology, pericardiocentesis in cardiac tamponade", "https://www.escardio.org/Journals/E-Journal-of-Cardiology-Practice/Volume-15/pericardiocentesis-in-cardiac-tamponade-indications-and-practical-aspects"]],
};

export const heartAndValves = {
  title: "Heart chambers and valves",
  definition: ["The heart contains two atria receiving systemic or pulmonary venous return and two ventricles pumping to the pulmonary trunk or aorta. The atrioventricular and semilunar valves maintain one-way flow.", "Anatomical valve positions cluster behind the sternum. Auscultation sites are where flow and vibrations from each valve are usually heard most clearly."],
  classificationStyle: "flowchart",
  classification: [
    group("Right heart", ["Right atrium", "Caval and coronary venous return."], ["Right ventricle", "Tricuspid inlet, pulmonary outlet."]),
    group("Left heart", ["Left atrium", "Pulmonary venous return."], ["Left ventricle", "Mitral inlet, aortic outlet."]),
    group("Valves", ["Atrioventricular", "Tricuspid and mitral with chordae."], ["Semilunar", "Pulmonary and aortic with three pocket cusps each."]),
  ],
  highlightTerms: ["crista terminalis", "pectinate muscles", "fossa ovalis", "triangle of Koch", "moderator band", "fibrous skeleton", "chordae tendineae", "aortic sinus"],
  sections: [
    section("surface", "Position, borders and great-vessel connections",
      table(["Landmark", "Main contributor"], [
        ["Apex", ["Left ventricle. Normally near left fifth intercostal space on or just medial to midclavicular line in an adult."]],
        ["Base", ["Posterior surface mainly left atrium with four pulmonary veins. Right atrial portion receives caval veins. Oesophagus lies behind."]],
        ["Sternocostal surface", ["Mainly right ventricle with right atrium on the right and a left ventricular strip."]],
        ["Diaphragmatic surface", ["Mainly left ventricle with part of right ventricle. Posterior interventricular groove separates them."]],
        ["Borders", ["Right atrium forms right border. Right ventricle forms much of inferior border. Left ventricle and left auricle form left border. Atria and great vessels contribute superiorly."]],
      ]),
      points("Draw the surface outline", "Locate upper right border near right third cartilage and lower right near sixth. Connect to the apex at left fifth interspace. The left border rises to near left second cartilage.", "Trace SVC and IVC into right atrium, pulmonary trunk out of right ventricle, four pulmonary veins into left atrium and ascending aorta out of left ventricle.")),
    section("right-atrium", "Right atrium and septal landmarks",
      figure("right-atrium-bdc", [1311, 656], "Chaurasia right atrial cutaway with crista terminalis, fossa ovalis, pectinate muscles and coronary sinus opening.", ["Trace the crista terminalis from caval region towards IVC. Pectinate muscles occupy the rough anterior part.", "Locate fossa ovalis on septum and the coronary sinus ostium near the tricuspid opening."], "B. D. Chaurasia, Volume 1, 6th edition, Figure 18.11."),
      table(["Region", "What to identify"], [
        ["Smooth posterior wall", ["Sinus venarum develops from right horn of sinus venosus. SVC enters superiorly and IVC inferiorly."]],
        ["Rough anterior wall and auricle", ["Pectinate muscles radiate from crista terminalis. Sulcus terminalis is the external landmark of the ridge."]],
        ["Septum", ["Fossa ovalis is the thin remnant of fetal foramen; septum primum forms its floor and septum secundum contributes to limbus."]],
        ["Openings and small valves", ["Coronary sinus ostium lies between IVC and tricuspid orifice, with variable Thebesian valve. Eustachian valve marks IVC inlet. Anterior cardiac and smallest cardiac veins may open directly."]],
        ["Conduction landmarks", ["SA node close to SVC–right atrial junction near superior crista. AV node near apex of Koch triangle, bounded by tendon of Todaro, septal tricuspid attachment and coronary sinus ostium."]],
      ]),
      points("Applied septal anatomy", "Failure of postnatal fusion can leave a patent foramen ovale with a flap. A true atrial septal defect involves missing septal tissue.", "The fossa ovalis is a landmark for transseptal access to the left atrium. Accurate imaging and localisation avoid aortic or free-wall puncture.")),
    section("ventricles", "Ventricles and left atrium",
      figure("heart-ventricles-bdc", [1482, 796], "Chaurasia transverse ventricular view with cavity shapes, atrioventricular orifices and papillary muscles.", ["Right ventricular cavity is crescentic around the thicker left ventricle.", "The section identifies the tricuspid and mitral orifices and the relationship of outflow valves to the septum."], "B. D. Chaurasia, Volume 1, 6th edition, Figure 18.15."),
      table(["Chamber", "Internal anatomy and functional clue"], [
        ["Right ventricle", ["Rough inflow with trabeculae carneae. Anterior, posterior and septal papillary groups tether tricuspid cusps.", "Septomarginal trabecula or moderator band crosses from septum towards anterior papillary muscle and carries part of right bundle branch.", "Smooth infundibulum or conus leads to pulmonary valve. Supraventricular crest separates inflow and outflow."]],
        ["Left atrium", ["Smooth chamber receiving four pulmonary veins. Pectinate muscles largely restricted to left auricle.", "Posterior wall lies beside oesophagus. Left atrial appendage can harbour thrombus in atrial fibrillation."]],
        ["Left ventricle", ["Thick wall and circular cavity. Fine trabeculae and two major papillary muscles, anterolateral and posteromedial, support both mitral leaflets.", "Smooth aortic vestibule lies beneath the aortic valve. The anterior mitral leaflet lies next to the aortic root through fibrous continuity."]],
        ["Interventricular septum", ["Large muscular portion and small superior membranous portion close to aortic and tricuspid valves and the conducting bundle.", "The high membranous region is a typical site of ventricular septal defect. Associated valve and conduction relations matter during closure."]],
      ])),
    section("valves", "Valve cusps, fibrous skeleton and mechanics",
      figure("heart-valves-flow", [1536, 1024], "Superior schematic view of pulmonary, aortic, tricuspid and mitral valve positions.", ["Pulmonary valve is most anterior. Aortic valve lies centrally, adjacent to mitral.", "Tricuspid and mitral orifices lie at the ventricular inlets and use tethered leaflets."], "Use the anterior mark to orient the arrangement. See the cuspal names below."),
      table(["Valve", "Features"], [
        ["Tricuspid", ["Anterior, posterior and septal leaflets. Chordae anchor free edges to right ventricular papillary muscles."]],
        ["Mitral", ["Anterior and posterior leaflets. Both receive chordae from both left ventricular papillary muscles. Anterior leaflet is in fibrous continuity with the aortic valve."]],
        ["Pulmonary", ["Three semilunar cusps, anterior, right and left by the usual anatomical convention. Pocket shape fills with blood as flow reverses at end systole."]],
        ["Aortic", ["Right, left and noncoronary sinuses. Right and left coronary arteries arise in corresponding sinuses. Central nodules and adjacent lunules improve closure."]],
      ]),
      flow("From pressure change to valve closure",
        ["Ventricles fill in diastole", "Atrial pressure opens AV valves and semilunar valves stay shut against arterial pressure."],
        ["Ventricular pressure rises", "AV leaflets meet and create the first heart sound. Papillary contraction tensions chordae and prevents systolic prolapse into the atria."],
        ["Ejection and recoil", "When ventricular pressure exceeds great-vessel pressure, semilunar cusps open. At end systole reversal fills their pockets and closure contributes to the second sound."]),
      points("Fibrous skeleton", "Dense connective tissue reinforces valve rings and the fibrous trigones, anchors myocardium and limits dilation of the orifices. It electrically separates atria and ventricles.", "The atrioventricular bundle passes through the central fibrous region to carry normal impulses across the insulation. This places conduction tissue near procedures on the aortic and tricuspid annuli.")),
    section("auscultation", "Valve projections and auscultation",
      figure("heart-listening-map", [1536, 1024], "Anterior chest showing the four usual valve auscultation areas.", ["Aortic and pulmonary are at the second spaces to the patient’s right and left respectively.", "Tricuspid is at the lower left sternal edge. Mitral is at the apical area in the fifth left space near the midclavicular line."], "Count from the second rib cartilage beside the sternal angle. The dots show listening areas on the chest."),
      table(["Valve", "Approximate anatomical projection", "Where to listen"], [
        ["Aortic", ["Behind left half of sternum around third interspace."], ["Second right intercostal space beside sternum. Stenotic ejection sound can radiate toward carotids."]],
        ["Pulmonary", ["Behind medial end of left third costal cartilage."], ["Second left intercostal space beside sternum."]],
        ["Tricuspid", ["Behind lower sternum, around fourth to fifth interspaces."], ["Lower left sternal edge. Right-sided murmurs often intensify during inspiration."]],
        ["Mitral", ["Behind left fourth costal cartilage region near sternum."], ["Apex at left fifth interspace near midclavicular line. Regurgitant murmur may radiate towards axilla."]],
      ]),
      points("Apply the valve mechanics", "Stenosis obstructs forward flow when the valve should be open. Regurgitation returns blood when it should be closed. Decide whether the valve opens in systole or diastole to predict murmur timing.", "Mitral stenosis raises left atrial and pulmonary venous pressure. Left atrial enlargement can affect the oesophagus and occasionally nearby left recurrent nerve course.", "Acute papillary muscle or chordal rupture can cause severe regurgitation and pulmonary oedema. Confirm mechanism and severity by echocardiography and escalate unstable cases.")),
    section("revision", "Revision and exam answer",
      table(["Question", "Answer sequence"], [
        ["Draw right atrium", ["Caval openings, coronary sinus, crista terminalis, pectinate muscles, fossa ovalis, tricuspid orifice and conduction landmarks."]],
        ["Compare ventricles", ["RV crescent, coarse trabeculae, moderator band and infundibulum. LV thicker, rounder, two papillary muscles and aortic vestibule."]],
        ["Compare chest landmarks", ["Locate each valve behind sternum, then give the site in which it is heard best."]],
        ["Management", ["Relate timing and radiation to anatomy, confirm structural disease by echocardiography and assess haemodynamic stability. Escalate acute valve dysfunction or decompensation."]],
      ])),
  ],
  sources: [
    chaurasia,
    ["OpenStax, heart anatomy", "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy"],
    ["Merck Manual Professional, cardiac auscultation", "https://www.merckmanuals.com/professional/cardiovascular-disorders/approach-to-the-cardiac-patient/cardiac-auscultation"],
  ],
};
