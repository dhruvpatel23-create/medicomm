import { flow, points, table } from "./noteBlocks.js";

const chaurasia = ["B. D. Chaurasia’s Human Anatomy, Volume 1, Upper Limb and Thorax", "https://www.cbspd.com/assets/uploads/toc/9789354664779T.pdf"];
const group = (name, ...types) => ({ group: name, types });
const section = (id, title, ...blocks) => ({ id, title, blocks });
const figure = (file, [width, height], alt, labels, caption) => ({
  image: `/theory-notes/anatomy/${file}.webp`, width, height, alt, labels, caption,
});

export const upperLimbNerveLesions = {
  title: "Upper-limb nerve lesions",
  definition: ["A peripheral nerve lesion interrupts motor, sensory or autonomic fibres distal to the plexus. The affected muscles depend on which branches have already left the nerve.", "Examine one characteristic movement, one autonomous skin area and a proximal branch for each nerve. This distinguishes entrapment at the wrist from injury in the arm or plexus."],
  classificationStyle: "flowchart",
  classification: [
    group("Median", ["High lesion", "Weak pronation, radial digit flexion and opposition."], ["Anterior interosseous", "Motor pinch deficit."], ["Carpal tunnel", "Digital symptoms with relative sparing of thenar skin."]),
    group("Ulnar", ["Elbow", "Loss of hand intrinsics with variable weakness of FCU and medial FDP."], ["Guyon’s canal", "Forearm muscles and dorsal cutaneous branch usually spared."]),
    group("Radial", ["Axilla or shaft", "Wrist and digit drop, with triceps involvement in a high lesion."], ["Posterior interosseous or superficial branch", "Motor finger drop or radial dorsal sensory symptoms respectively."]),
  ],
  highlightTerms: ["median nerve", "ulnar nerve", "radial nerve", "Froment sign", "ulnar paradox", "wrist drop", "carpal tunnel", "posterior interosseous nerve", "anterior interosseous nerve"],
  sections: [
    section("approach", "Examine and localise from the branch pattern",
      figure("hand-thenar", [1230, 1278], "Recurrent median branch entering abductor pollicis brevis in the thenar eminence.", ["Median :- Lift the thumb in a plane perpendicular to the palm to test this muscle.", "Compare interosseous finger abduction for ulnar function and wrist extension for radial function."], "Test each movement against resistance and compare both sides."),
      table(["Nerve", "First motor and sensory checks"], [
        ["Median", ["Thumb palmar abduction or opposition. Test sensation at the palmar tip of the index finger."]],
        ["Ulnar", ["First dorsal interosseous by resisted index abduction. Compare little-finger pulp and dorsoulnar hand."]],
        ["Radial", ["Wrist, finger MCP and thumb extension. Test the first dorsal web space."]],
      ]),
      points("Interpret a mixed pattern", "Two weak muscles sharing a root and served by different nerves suggest a root or plexus level. Check reflexes, neck symptoms and proximal muscles.", "Test passive range and isolated tendons. A stiff joint, pain or tendon rupture can imitate nerve weakness.", "Neurapraxia is a conduction block with axonal continuity. Axonotmesis causes distal Wallerian degeneration with some connective pathways preserved. Neurotmesis disrupts the nerve architecture and requires early specialist evaluation.")),
    section("median", "Median nerve lesions and the pinch test",
      figure("wrist-carpal-count", [1536, 1024], "Median nerve under the transverse carpal ligament accompanied by nine flexor tendons.", ["FPL and eight finger flexor tendons occupy the tunnel.", "The palmar cutaneous branch leaves in the forearm and crosses superficial to the roof."], "Sparing of skin over the thenar eminence helps locate compression within the carpal tunnel."),
      table(["Level", "Deficit and distinguishing test"], [
        ["Elbow or upper forearm", ["Weak pronation and radial wrist flexion. FCU survives and can pull the wrist ulnarward during attempted flexion.", "Weak FDS, radial FDP and FPL. On attempting a fist, index and middle flex poorly, producing the classical benediction posture on effort.", "Thenar weakness and sensory loss of radial palm and radial three and a half digits can occur."]],
        ["Anterior interosseous", ["FPL, index FDP and pronator quadratus weaken. Middle FDP involvement varies.", "Flat pulp-to-pulp pinch replaces the round thumb-index OK sign. Cutaneous sensation is preserved."]],
        ["Carpal tunnel", ["Nocturnal tingling in radial three and a half digits. Thumb opposition and palmar abduction weaken with progression.", "Palmar thenar sensation and forearm flexors usually remain intact. A longstanding lesion can flatten the thenar eminence."]],
        ["Recurrent thenar branch", ["Weak palmar abduction and opposition with intact digital sensation. Suspect after a focal palmar injury or operation."]],
      ]),
      points("Provocation and comparison", "Sustained wrist flexion or direct carpal compression may reproduce median tingling. Use these findings alongside the distribution and motor examination.", "Proximal median compression can cause forearm pain and thenar skin symptoms. Anterior interosseous weakness also occurs with neuritis or injury above the named branch.")),
    section("ulnar", "Ulnar nerve lesions and clawing",
      figure("plexus-hand-claw", [1752, 897], "Side view of claw posture with hyperextension of the metacarpophalangeal joint and flexion of the interphalangeal joints.", ["Loss of intrinsic muscle pull makes the knuckle extend while long flexors curl the interphalangeal joints.", "With an isolated distal ulnar lesion, the ring and little fingers usually show the strongest claw."], "The image shows the joint mechanism. The digits affected depend on the level and extent of injury."),
      flow("Why the distal lesion can make the claw more obvious",
        ["Interossei and medial lumbricals lose their pull", "They usually flex the knuckles and extend the interphalangeal joints through the dorsal expansion."],
        ["Long muscles act without that balance", "Extensor digitorum hyperextends the knuckles. FDS and FDP flex the interphalangeal joints."],
        ["Compare elbow and wrist", "The distal lesion spares medial FDP and can cause a deeper claw. A proximal injury also weakens medial FDP, so less distal flexion can make the claw look milder despite a broader deficit."]),
      table(["Site or sign", "What to test"], [
        ["Behind medial epicondyle", ["Compare FCU and ring and little DIP flexion. Check dorsal and palmar ulnar sensation along with grip and finger spread.", "Cubital tunnel symptoms may worsen with sustained elbow flexion."]],
        ["Guyon’s canal", ["FCU and medial FDP survive. Dorsoulnar skin sensation often survives because the dorsal branch leaves proximally.", "Proximal canal injuries affect both divisions. Deep branch lesions are mainly motor and superficial branch lesions mainly sensory."]],
        ["Froment and Wartenberg signs", ["Thumb IP joint bends through FPL when a weak adductor pollicis tries to hold paper in key pinch.", "The little finger may drift into abduction when its interosseous adductor is weak."]],
      ])),
    section("radial", "Radial nerve lesions and wrist drop",
      figure("radial-nerve-humeral-groove", [1536, 1024], "Radial nerve and profunda brachii crossing the posterior humerus adjacent to a shaft fracture.", ["Most triceps branches have left before a typical shaft-level lesion.", "Test wrist and finger extension and first dorsal web sensation."], "The nerve is particularly vulnerable near the groove and where it pierces the lateral intermuscular septum."),
      table(["Level", "Motor and sensory pattern"], [
        ["Axilla", ["Triceps, brachioradialis and the wrist and finger extensors can all weaken. Check posterior arm, forearm and dorsoradial hand sensation.", "Prolonged pressure in the axilla can produce this high injury."]],
        ["Humeral shaft", ["Elbow extension is usually preserved. Wrist, MCP and thumb extension weaken and the first web can lose sensation.", "Long finger flexors produce weaker grip because the wrist hangs flexed. Supporting extension improves their working length."]],
        ["Posterior interosseous", ["MCP and thumb extension weaken. Wrist extension is usually retained and may deviate radially because ECRL still pulls.", "There is no cutaneous sensory loss. IP extension can persist when intrinsic muscles act through a supported hood."]],
        ["Superficial radial", ["Tingling or numbness over dorsoradial hand. Extensor power is preserved."]],
      ])),
    section("care", "Applied assessment and management",
      table(["Presentation", "Clinical sequence"], [
        ["Median compression at wrist", ["Assess duration, thenar power and digital sensation. Neutral night splinting can help intermittent symptoms. Consider specialist confirmation when features are atypical.", "Persistent severe symptoms or progressive weakness may need release. Divide the transverse carpal ligament and protect median nerve branches and palmar vessels. Check finger motion after release."]],
        ["Ulnar compression at elbow", ["Reduce elbow pressure and prolonged flexion. Map sensory loss and assess intrinsic wasting. Progressive weakness or severe persistent compression warrants hand-surgery assessment.", "During decompression release constricting fascia along the cubital tunnel and between FCU heads as indicated. Protect motor and cutaneous branches. Reassess glide and stability before postoperative follow-up."]],
        ["Wrist drop after humeral fracture", ["Record perfusion, nerve function and fracture status before and after immobilisation. A closed injury with recovering nerve function often receives wrist support and hand therapy.", "Open injury, vascular compromise, suspected transection or new palsy after reduction requires prompt specialist assessment. Follow recovery with serial examinations and electrodiagnosis when appropriate."]],
      ])),
    section("revision", "Revision and exam answer",
      table(["Comparison", "Fast localising sequence"], [
        ["Carpal tunnel", ["Median digits tingle and palmar abduction weakens. Thenar skin and long forearm flexors usually survive."]],
        ["Ulnar claw", ["Ring and little MCP hyperextension with IP flexion. Check FDP, FCU and dorsoulnar sensation to distinguish elbow from wrist."]],
        ["Wrist drop", ["Check triceps, wrist and finger extension, then first dorsal web space. Preserved wrist extension with finger drop suggests posterior interosseous palsy."]],
        ["Management", ["Protect function, document perfusion and nerve level, treat the cause and monitor recovery. Escalate open traumatic injuries or progressive loss of motor power."]],
      ])),
  ],
  sources: [
    chaurasia,
    ["AAOS, carpal tunnel syndrome", "https://orthoinfo.aaos.org/en/diseases--conditions/carpal-tunnel-syndrome/"],
    ["AAOS, ulnar nerve entrapment at the elbow", "https://orthoinfo.aaos.org/en/diseases--conditions/cubital-tunnel-syndrome/"],
    ["Hegeman and colleagues, radial nerve palsies in humeral shaft fracture", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7736027/"],
  ],
};
