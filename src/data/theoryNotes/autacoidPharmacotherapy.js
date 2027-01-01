import { flow, points, table } from "./noteBlocks.js";

const kdt = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 14–16", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["K. D. Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed., Autacoids", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

const prostaglandins = {
  title: "Prostaglandins",
  definition: ["Prostaglandins are locally acting lipid mediators derived mainly from arachidonic acid through cyclooxygenase (COX). They are produced on demand and rapidly inactivated.", "Prostanoids include prostaglandins, prostacyclin (PGI₂) and thromboxane (TXA₂). Leukotrienes are related eicosanoids formed through 5-lipoxygenase."],
  highlightTerms: ["phospholipase A2","COX-1","COX-2","PGE₂","PGI₂","TXA₂","PGF₂α","dinoprostone","misoprostol","carboprost","alprostadil","epoprostenol"],
  sections: [
    { id: "synthesis", title: "Biosynthesis and drug targets", blocks: [
      flow("From membrane phospholipids to local mediators", ["Cell injury or stimulation", "Phospholipase A₂ releases arachidonic acid from membrane phospholipids."], ["COX pathway", "COX converts arachidonic acid to PGG₂ and then PGH₂. Tissue-specific synthases convert PGH₂ to PGE₂, PGD₂, PGF₂α, PGI₂ or TXA₂."], ["Parallel 5-lipoxygenase pathway", "Forms LTA₄. LTB₄ attracts neutrophils and cysteinyl leukotrienes promote bronchoconstriction, oedema and mucus."], ["Local receptor activation", "The balance of synthases and receptors determines the effect in each tissue."]),
      { image: "/theory-notes/pharmacology/eicosanoid-pathway.webp", width: 1536, height: 1024, alt: "Labelled arachidonic acid pathway showing COX and 5-lipoxygenase products.", labels: ["COX yields prostanoids via PGH₂.", "5-lipoxygenase yields leukotrienes via LTA₄."], caption: "The two pathways explain why COX inhibitors suppress prostanoids and why leukotriene antagonists act at a different target." },
      points("COX enzymes and inhibitors", "COX-1 supports platelet TXA₂ formation and gastric mucosal protection. Both isoforms contribute to kidney function.", "COX-2 is inducible during inflammation and is also constitutively expressed in some tissues.", "NSAIDs inhibit COX. Glucocorticoids reduce inflammatory enzyme and mediator expression, including COX-2, and limit arachidonic-acid release through upstream regulatory effects."),
    ] },
    { id: "actions", title: "Principal prostanoids and physiological actions", blocks: [
      table(["Mediator", "Source or receptors", "Principal actions"], [
        ["PGE₂", "Multiple tissues. EP receptor subtypes have differing signalling.", ["Sensitizes nociceptors and raises hypothalamic temperature set point during fever.", "Supports gastric mucus/bicarbonate and renal blood flow.", "Ripens cervix and modulates uterine contraction and vascular tone."]],
        ["PGF₂α", "FP receptor, commonly Gq-linked.", ["Contracts uterine smooth muscle and can cause bronchoconstriction.", "Ocular analogues increase aqueous outflow."]],
        ["PGI₂", "Vascular endothelium. IP receptor increases cAMP.", ["Vasodilation and inhibition of platelet aggregation.", "Pulmonary arterial prostacyclin therapy can lower pulmonary vascular resistance."]],
        ["TXA₂", "Platelets. TP receptor promotes activation.", ["Platelet aggregation and vasoconstriction.", "Rapidly hydrolyses to relatively inactive TXB₂."]],
        ["PGD₂", "Mast cells and other tissues.", ["Contributes to allergic responses, including bronchoconstriction.", "Receptor-dependent actions also include sleep regulation."]],
      ]),
      points("Platelet and endothelium balance", "Platelet TXA₂ promotes a haemostatic plug. Endothelial PGI₂ restrains platelet activation and dilates vessels.", "Low-dose aspirin irreversibly inhibits platelet COX. Platelets cannot synthesize new enzyme, whereas nucleated endothelial cells can."),
    ] },
    { id: "uses", title: "Therapeutic uses and adverse effects", blocks: [
      flow("Why misoprostol protects the stomach", ["PGE₁ analogue is converted to active misoprostol acid", "It supplies a prostaglandin signal even when an NSAID has reduced endogenous production."], ["EP signalling suppresses acid output", "EP3 activation on parietal cells reduces cAMP and acid secretion."], ["Mucosal protection is restored", "Mucus and bicarbonate secretion increase. In the uterus, separate prostaglandin effects cause cervical ripening and contractions."]),
      points("Dinoprostone and carboprost have different obstetric roles", "Dinoprostone is PGE₂. It softens the cervix through connective-tissue remodelling before selected labour inductions. Contractions may also increase.", "Carboprost is a 15-methyl PGF₂α analogue. FP receptor signalling raises intracellular calcium and contracts the uterine muscle to compress placental-bed vessels in atony.", "Misoprostol is an oral-active PGE₁ analogue with indication-specific oral, buccal, sublingual or vaginal use. Route changes onset and exposure, so obstetric regimens are not interchangeable."),
      points("Alprostadil, ocular analogues and prostacyclin", "Alprostadil relaxes ductal smooth muscle through PGE₁ signalling. The infusion maintains a route for circulation until definitive repair or palliation in selected duct-dependent lesions.", "Latanoprost is an ocular prodrug. Its active form stimulates FP receptors and remodels the ciliary muscle extracellular matrix, increasing uveoscleral drainage.", "Epoprostenol stimulates IP receptors → Gs → increased cAMP → pulmonary vasodilation and reduced platelet aggregation. Its very short half-life accounts for continuous infusion and the danger of interruption. Iloprost and treprostinil permit other routes in specific products."),
      table(["Drug / class", "Treatment use and mechanism", "Clinical limits"], [
        ["Dinoprostone (PGE₂)", "Cervical ripening before selected labour inductions. It remodels cervical connective tissue and can stimulate contractions.", "Use product-specific obstetric protocol and monitor for tachysystole and fetal heart-rate changes."],
        ["Carboprost (PGF₂α analogue)", "Uterotonic for postpartum haemorrhage from uterine atony when selected after first-line measures.", "Can cause bronchospasm, diarrhoea and fever. Avoid in asthma when alternatives are available."],
        ["Misoprostol (PGE₁ analogue)", ["Reduces acid and supports mucosal defence in NSAID ulcer prevention.", "Also used in indication-specific obstetric protocols through cervical and uterine actions."], "Diarrhoea and cramps. Exclude pregnancy when using it for NSAID ulcer prevention. Obstetric route and dose depend on indication."],
        ["Alprostadil (PGE₁)", ["Maintains ductal patency as a bridge in duct-dependent congenital heart disease.", "Local formulations can treat erectile dysfunction."], "Apnoea and hypotension are important in neonatal infusion. Priapism can occur with erectile-dysfunction therapy."],
        ["Latanoprost and related ocular agents", "Increase mainly uveoscleral outflow to lower IOP.", "Hyperemia, iris darkening and eyelash growth."],
        ["Epoprostenol, iloprost, treprostinil", "Prostacyclin pathway drugs for selected pulmonary arterial hypertension.", "Flushing, jaw pain, headache and hypotension. Abrupt interruption of epoprostenol infusion can cause critical rebound."],
      ]),
      table(["Drug", "Adverse effects", "Precautions and monitoring"], [
        ["Dinoprostone", ["Uterine tachysystole or hypertonus.", "Fetal heart-rate changes, nausea, vomiting or fever."], ["Assess labour and scar-related risk according to the product and obstetric protocol.", "Monitor contractions and fetal status. Remove a retrievable insert if indicated."]],
        ["Carboprost", ["Common: diarrhoea, vomiting, flushing and fever.", "Serious: bronchospasm or respiratory compromise."], ["Avoid in asthma when alternatives are available.", "Monitor bleeding, uterine response and cardiorespiratory status."]],
        ["Misoprostol", ["Diarrhoea, cramping, nausea, chills or fever.", "Uterine contractions can cause pregnancy loss or obstetric complications outside an appropriate regimen."], ["Exclude pregnancy before use for NSAID ulcer prevention.", "Obstetric exposure and monitoring depend on indication and uterine scar history."]],
        ["Alprostadil", ["Neonates: apnoea, flushing, fever and hypotension.", "Intracavernosal use: penile pain and prolonged erection or priapism."], ["Use neonatal infusion with ventilatory support immediately available.", "Counsel that a prolonged erection requires urgent assessment."]],
        ["Ocular PG analogues", ["Hyperemia, lid or iris pigmentation, eyelash growth and periocular changes.", "Uncommon: ocular inflammation or macular oedema in susceptible eyes."], ["Review inflammatory and macular-oedema risk and monitor IOP."]],
        ["Prostacyclin drugs", ["Headache, flushing, jaw pain, diarrhoea, hypotension and bleeding tendency.", "IV access infection, thrombosis or rebound deterioration after interruption."], ["Specialist titration and infusion training. Never interrupt continuous epoprostenol abruptly."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Precursors", "Membrane phospholipid → arachidonic acid → COX → PGH₂ → prostanoids."],
      ["PGE₂ / PGF₂α", "Fever, pain sensitization, mucosal defence and cervical ripening / uterine contraction."],
      ["PGI₂ vs TXA₂", "Vasodilation and antiaggregation / vasoconstriction and aggregation."],
      ["Treatment examples", "Dinoprostone: cervical ripening. Carboprost: selected atonic bleeding. Alprostadil: ductal patency. Latanoprost: glaucoma."],
    ])] },
  ],
  sources: [kdt, charts, ["IUPHAR/BPS Guide to Pharmacology, prostanoid receptors", "https://www.guidetopharmacology.org/GRAC/FamilyDisplayForward?familyId=58"]],
};

const nsaids = {
  title: "NSAIDs and paracetamol",
  definition: ["Nonsteroidal anti-inflammatory drugs inhibit COX and reduce prostanoid formation. They relieve pain and fever, and many reduce inflammation.", "Paracetamol is primarily analgesic and antipyretic, with little peripheral anti-inflammatory or antiplatelet action at usual therapeutic doses."],
  highlightTerms: ["COX-1","COX-2","aspirin","paracetamol","NAPQI","glutathione","acetylcysteine","Rumack–Matthew nomogram","hepatotoxicity"],
  sections: [
    { id: "actions", title: "Mechanism of action and therapeutic uses", blocks: [
      flow("How COX inhibition changes symptoms", ["Inflammation produces PGE₂ and PGI₂", "These mediators sensitize pain fibres and contribute to local vascular changes."], ["NSAIDs inhibit COX", "Prostanoid production falls, reducing sensitization and inflammation."], ["Hypothalamic PGE₂ falls", "The febrile set point returns towards normal, permitting heat loss."]),
      table(["Use", "Drug choice and rationale"], [
        ["Inflammatory pain", "Ibuprofen, naproxen, diclofenac or other suitable NSAIDs provide symptomatic benefit in inflammatory musculoskeletal conditions. They do not prevent erosions in rheumatoid arthritis."],
        ["Dysmenorrhoea", "NSAIDs decrease endometrial prostaglandins and uterine hypercontractility."],
        ["Acute gout and renal colic", "NSAIDs treat inflammatory pain when kidney function, bleeding risk and comorbidities allow."],
        ["Mild pain and fever", "Paracetamol is useful when peripheral anti-inflammatory action is unnecessary. Verify total daily intake from all combination products."],
        ["Antiplatelet treatment", "Low-dose aspirin irreversibly inhibits platelet COX-1 and TXA₂. Other NSAIDs do not reproduce reliable long-term antiplatelet action."],
        ["Patent ductus arteriosus", "Ibuprofen or indomethacin can promote ductal closure in selected preterm infants under a specialist neonatal protocol."],
      ]),
      points("Clinical distinctions", "Aspirin acetylates COX irreversibly. Most other NSAIDs inhibit COX reversibly.", "Coxibs spare platelet COX-1 relatively and may reduce some GI events. Renal and cardiovascular risks remain.", "Paracetamol is mainly conjugated by glucuronidation and sulfation. A small CYP-mediated fraction forms NAPQI, normally detoxified by glutathione."),
      flow("Why aspirin has a persistent antiplatelet effect", ["Aspirin irreversibly acetylates platelet COX-1", "Conversion of arachidonic acid to thromboxane precursors falls."], ["Thromboxane A₂ decreases", "Platelet recruitment and aggregation are reduced."], ["Recovery requires new platelets", "Mature platelets lack a nucleus and cannot replace COX-1. A reversible NSAID only inhibits while adequate drug is present."]),
      table(["Prototype", "Distinguishing action and clinical role", "Drug-specific adverse effects and limits"], [
        ["Aspirin", ["Irreversible COX inhibitor.", "Antiplatelet at low dose. Anti-inflammatory doses are much higher and now seldom chosen."], ["GI bleeding, hypersensitivity, tinnitus and salicylism at excess exposure.", "Avoid in viral illness in children. Ibuprofen can interfere with the antiplatelet effect depending on timing."]],
        ["Ibuprofen or naproxen", ["Reversible nonselective inhibitors.", "Use in musculoskeletal pain, dysmenorrhoea and selected acute inflammatory conditions. Naproxen usually lasts longer."], ["Dyspepsia, ulcer, AKI, oedema and higher BP.", "Neither is free of thrombotic or bleeding risk."]],
        ["Indomethacin or ketorolac", ["Potent reversible inhibition. Indomethacin has selected gout and neonatal PDA roles. Ketorolac is a short-term analgesic."], ["Indomethacin can cause headache or dizziness.", "Ketorolac has major GI, renal and bleeding limits. Systemic treatment has a 5-day maximum under the US label."]],
        ["Diclofenac or meloxicam", ["Preferential COX-2 inhibition is relative and dose-dependent.", "Diclofenac is available in topical preparations for localized pain."], ["GI and renal risks persist. Diclofenac has clinically important cardiovascular and hepatic risks."]],
        ["Celecoxib and related coxibs", ["More selective COX-2 inhibition. Useful for selected patients after considering GI and cardiovascular risk.", "Minimal direct antiplatelet effect."], ["Oedema, hypertension, AKI and thrombotic events remain possible. GI benefit is reduced when aspirin is added."]],
        ["Paracetamol", ["Predominantly analgesic and antipyretic. Its exact central mechanism is incompletely established.", "Little anti-inflammatory action in inflamed peripheral tissue."], ["Usually less GI and platelet effect. Excess total dose can cause hepatic necrosis.", "Check combination products, alcohol history, malnutrition and liver disease."]],
      ]),
    ] },
    { id: "safety", title: "Adverse effects, contraindications and interactions", blocks: [
      table(["Risk", "Why it happens and how it affects selection"], [
        ["GI irritation, ulcer and bleeding", "Reduced protective prostaglandins and platelet effects. Risk rises with prior ulcer, older age, anticoagulation and corticosteroids. Use lowest effective dose for the shortest period and add gastroprotection when indicated."],
        ["Kidney injury and oedema", "Loss of afferent vasodilating prostaglandins can reduce GFR in volume depletion or CKD. Sodium retention worsens BP and heart failure. ACE inhibitor/ARB plus diuretic raises AKI risk further."],
        ["Cardiovascular events", "Several agents increase thrombotic risk and BP. Select agent according to cardiovascular and GI risk, and avoid inappropriate use after coronary bypass surgery."],
        ["Hypersensitivity and bronchospasm", "COX-1 inhibition can precipitate reactions in susceptible patients, including aspirin-exacerbated respiratory disease."],
        ["Pregnancy and childhood", "Avoid routine NSAIDs from 20 weeks of pregnancy unless specifically directed, and avoid around 30 weeks onward because of ductal risk. Avoid aspirin for viral febrile illness in children owing to Reye syndrome."],
        ["Aspirin-specific overdose", "Tinnitus, hyperventilation, vomiting and mixed respiratory alkalosis/metabolic acidosis suggest salicylate toxicity. This differs from paracetamol poisoning."],
      ]),
    ] },
    { id: "toxicity", title: "Acute paracetamol poisoning", blocks: [
      flow("From overdose to hepatic necrosis", ["Conjugation pathways saturate", "A larger fraction of paracetamol is metabolized to NAPQI."], ["Glutathione stores fall", "NAPQI binds hepatocellular proteins and causes mitochondrial injury."], ["Centrilobular necrosis develops", "AST/ALT and INR rise. Severe cases develop hypoglycaemia, encephalopathy, acidosis or renal injury."], ["Acetylcysteine restores detoxification", "N-acetylcysteine replenishes glutathione precursors and also benefits patients with established hepatic injury."]),
      table(["Timing after acute ingestion", "Typical presentation"], [
        ["0–24 hours", "May look well or have nausea, vomiting and diaphoresis. Symptoms poorly predict injury."],
        ["24–72 hours", "Right upper quadrant pain and rising aminotransferases and INR."],
        ["72–96 hours", "Peak injury, possibly jaundice, coagulopathy, encephalopathy, AKI or multiorgan failure."],
        ["After about 4 days", "Recovery over days to weeks if injury resolves, or progression requiring specialist transplant assessment."],
      ]),
      points("Investigations and nomogram", "Get ingestion time, formulation, amount and co-ingestants. Check paracetamol level at or after 4 hours for a single acute ingestion with known time.", "Use the locally approved Rumack–Matthew treatment line for a timed acute ingestion. The US/Canada line begins at 150 µg/mL at 4 hours. The UK uses a different threshold.", "Unknown timing, repeated supratherapeutic doses and late presentation need a separate protocol using levels and liver tests. Modified-release products or delayed absorption may require repeat levels.", "Assess AST/ALT, INR, creatinine and glucose. In severe cases also assess pH and lactate."),
      points("Emergency treatment", "Contact poison control and start acetylcysteine when indicated. If presentation is more than 8 hours after a potentially toxic ingestion or results would delay treatment beyond 8 hours, start while awaiting results.", "Example conventional IV regimen: 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours (total 300 mg/kg). Use local weight caps, pediatric fluid volumes, and the approved one-, two- or three-bag protocol.", "Do not stop by the clock alone. Recheck clinical status, paracetamol level, AST/ALT and INR and satisfy protocol stopping criteria. Refer patients with acute liver failure early for specialist care."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["NSAID mechanisms and uses", "COX inhibition reduces pain, fever and inflammation. Aspirin uniquely produces irreversible antiplatelet action at low doses."],
      ["Important contraindications", "Individualize for GI bleeding, CKD, heart failure, hypersensitivity, cardiovascular risk and pregnancy."],
      ["Why paracetamol injures liver", "Excess NAPQI depletes glutathione and injures centrilobular hepatocytes."],
      ["Poisoning treatment", "Assess timing and serum level, use appropriate protocol, give acetylcysteine promptly and reassess before stopping."],
    ])] },
  ],
  sources: [kdt, charts, ["US/Canada consensus, Management of Acetaminophen Poisoning", "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808062"], ["FDA, NSAIDs in pregnancy", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaid-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic"]],
};

const gout = {
  title: "Gout and DMARD therapy",
  definition: ["Gout is inflammatory arthritis caused by deposition of monosodium urate crystals. Flares arise when crystals trigger innate inflammation. Sustained urate lowering helps dissolve deposits and prevent recurrence.", "Disease-modifying antirheumatic drugs (DMARDs) suppress the disease process in rheumatoid arthritis and can prevent structural damage."],
  highlightTerms: ["urate","NLRP3","IL-1β","colchicine","allopurinol","febuxostat","probenecid","methotrexate","DMARD","TNF","JAK"],
  sections: [
    { id: "mechanism", title: "Gout mechanism and recognition", blocks: [
      flow("From hyperuricaemia to an acute flare", ["Urate remains elevated", "Renal underexcretion is common. Crystals deposit in susceptible joints and tissues."], ["Crystals trigger innate immunity", "Macrophage inflammasome activation promotes IL-1β release."], ["Neutrophils accumulate", "Inflammation causes intense pain, redness, heat and swelling."], ["Repeated deposition causes chronic disease", "Tophi, erosions and recurrent attacks can develop."]),
      points("Diagnosis", "Podagra is classic. Knee, ankle and other joints can be affected.", "Synovial fluid shows needle-shaped, strongly negatively birefringent monosodium urate crystals. Send culture if septic arthritis is possible because infection can coexist.", "Serum urate can be normal during an acute flare. Review CKD, diuretic use, alcohol and other contributors."),
    ] },
    { id: "gout-treatment", title: "Acute gout and long-term urate lowering", blocks: [
      table(["Drug or group", "Use and mechanism", "Precautions"], [
        ["NSAID or glucocorticoid", "Control a flare promptly. Choose according to kidney function, bleeding, heart failure and diabetes. Intra-articular steroid is an option for selected joints once infection is excluded.", "Do not delay evaluation for septic arthritis. Continue established urate-lowering treatment during a flare."],
        ["Colchicine", ["Binds tubulin, reduces microtubule-dependent neutrophil trafficking and inflammatory activation.", "A US adult low-dose flare regimen is 1.2 mg orally, then 0.6 mg 1 hour later, total 1.8 mg. Start early when appropriate."], ["Diarrhoea, myopathy and marrow toxicity. Check renal/hepatic function and CYP3A4/P-gp inhibitors, especially clarithromycin. Re-dosing intervals depend on renal function and the label."]],
        ["Allopurinol", ["Xanthine oxidase inhibitor. Usually first-line urate lowering, including in CKD.", "ACR recommends starting at ≤100 mg orally once daily, lower in CKD, then titrating to target."], "Counsel about rash and severe hypersensitivity. Consider HLA-B*58:01 testing in recommended high-risk groups. Major interaction with azathioprine/mercaptopurine."],
        ["Febuxostat", "Alternative xanthine oxidase inhibitor when allopurinol unsuitable.", "Review cardiovascular history and local label. Also interacts with azathioprine and mercaptopurine."],
        ["Probenecid", "Uricosuric. Inhibits tubular urate reabsorption and increases urinary excretion.", "Less useful in CKD and problematic in uric acid stone disease. Alters renal clearance of other drugs."],
        ["Pegloticase", "IV uricase for selected refractory chronic gout. Converts urate to allantoin.", "Check G6PD status, monitor for infusion reactions and follow specialist protocol."],
      ]),
      points("Treat to target", "Start urate lowering for tophi, gout-related structural damage or frequent attacks. Individualize other indications.", "Titrate using serial serum urate to <6 mg/dL in most patients. Use anti-inflammatory prophylaxis for at least 3–6 months when starting urate lowering, extending if flares continue.", "Diet, weight and medication review can help. Urate-lowering drugs address deposits over time and are distinct from agents that suppress acute pain."),
      flow("How colchicine stops a flare", ["Colchicine binds tubulin", "Microtubule assembly and microtubule-dependent cell functions are impaired."], ["Neutrophil recruitment and activation fall", "Cells migrate less efficiently towards urate crystals and release fewer inflammatory products."], ["Joint inflammation subsides", "Colchicine treats or prevents inflammatory episodes. It does not lower serum urate."]),
      flow("How allopurinol lowers urate", ["Allopurinol is converted to oxypurinol", "Both inhibit xanthine oxidase, the enzyme that oxidizes hypoxanthine to xanthine and xanthine to urate."], ["Urate production decreases", "Serum urate falls with sustained treatment and titration."], ["Deposits gradually dissolve", "Early mobilization can provoke flares. Use appropriate anti-inflammatory prophylaxis during initiation."]),
      table(["Urate-lowering drug", "Mechanism", "Adverse effects and actions"], [
        ["Allopurinol", "Inhibits xanthine oxidase through active parent and metabolite.", ["Rash, liver-test abnormalities and rare severe cutaneous hypersensitivity.", "Start low, particularly in CKD. Stop and assess new rash promptly. Review HLA-B*58:01 screening and thiopurine interactions."]],
        ["Febuxostat", "Nonpurine xanthine oxidase inhibitor.", ["Liver-test abnormalities and initiation flares.", "Review cardiovascular history and applicable warning. Do not combine with azathioprine or mercaptopurine."]],
        ["Probenecid", "Inhibits URAT1-mediated reabsorption, increasing urine urate.", ["Renal stones, GI symptoms and rash. Can raise concentrations of certain renally secreted drugs.", "Avoid unsuitable patients with uric acid stones or substantially impaired renal function."]],
        ["Pegloticase", "Pegylated uricase converts urate to more soluble allantoin.", ["Infusion reactions, anaphylaxis and haemolysis or methaemoglobinaemia in G6PD deficiency.", "Screen for G6PD deficiency and monitor urate response and infusion risk."]],
      ]),
    ] },
    { id: "dmards", title: "DMARDs in rheumatoid arthritis", blocks: [
      table(["Class / drug", "Action and role", "Monitoring and adverse effects"], [
        ["Methotrexate", "Anchor conventional DMARD for many patients with active RA. Low-dose anti-inflammatory action involves adenosine pathways. Give once weekly with folate.", "Check blood counts, liver and kidney function. Watch for cytopenia, mucositis, liver injury and pneumonitis. Avoid in pregnancy. Daily dosing for RA can be fatal."],
        ["Hydroxychloroquine", "Modulates lysosomal signalling and antigen processing. Useful in selected milder disease or combination therapy.", "Use weight-based dosing and retinal screening. Review QT risk when relevant."],
        ["Sulfasalazine", "Conventional option alone or combined with other DMARDs.", "GI symptoms, rash and cytopenias. Monitor blood count and liver tests."],
        ["Leflunomide", "Inhibits dihydroorotate dehydrogenase and pyrimidine synthesis in activated lymphocytes.", "Hepatotoxicity and teratogenicity. Long persistence may require cholestyramine washout under specialist guidance."],
        ["Biological DMARDs", "TNF inhibitors, IL-6 blockade, abatacept and rituximab target specific immune pathways.", "Check TB, hepatitis B, vaccine status and infection risk before treatment. Individual targets have additional contraindications."],
        ["JAK inhibitors", "Oral targeted synthetic drugs reduce cytokine signalling downstream of several receptors.", "Assess serious infection, malignancy, thrombosis and major cardiovascular risks."],
      ]),
      points("Treat-to-target sequence", "Start a DMARD early after RA diagnosis, assess objective inflammatory activity and adjust until remission or low disease activity.", "NSAIDs can reduce pain. Short steroid bridging may be appropriate in selected patients while DMARD effect develops, then taper promptly.", "Escalate under rheumatology guidance when the initial regimen fails. Monitor blood tests, infection, pregnancy plans and treatment adherence."),
      flow("Methotrexate at low weekly doses in RA", ["Intracellular methotrexate polyglutamates accumulate", "Effects on folate-dependent enzymes include inhibition of AICAR transformylase."], ["Extracellular adenosine rises", "Adenosine signalling reduces inflammatory cell activation and cytokine release."], ["Synovitis decreases over weeks", "This is disease modification. Folic acid reduces some adverse effects and routine laboratory monitoring remains necessary."]),
      table(["Biological or targeted DMARD", "Drug target and effect", "Class-specific adverse effects"], [
        ["TNF blockers", "Adalimumab and infliximab bind TNF. Etanercept acts as a soluble decoy receptor.", ["Serious infection and TB or hepatitis B reactivation.", "Consider alternatives in advanced heart failure or demyelinating disease."]],
        ["IL-6 receptor blocker", "Tocilizumab reduces IL-6-driven inflammation and acute-phase responses.", ["Infection, neutropenia, increased liver enzymes or lipids. Rare GI perforation, especially with diverticulitis risk.", "Inflammatory markers may be muted during infection."]],
        ["Abatacept", "CTLA-4 fusion protein binds CD80/86 and blocks CD28 costimulation of T cells.", ["Infection and infusion or injection reactions."]],
        ["Rituximab", "Anti-CD20 antibody depletes circulating B cells.", ["Infusion reactions, infections and hepatitis B reactivation. Screen and manage hepatitis B risk before use."]],
        ["JAK inhibitors", "Interrupt intracellular signalling from multiple cytokine receptors.", ["Herpes zoster and serious infections, cytopenias and lipid changes.", "Assess thrombosis, major cardiovascular event and malignancy warnings."]],
      ]),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Recall", "Answer"], [
      ["Acute gout treatment", "NSAID, low-dose colchicine or a glucocorticoid based on contraindications."],
      ["Chronic gout treatment", "Start low-dose allopurinol when indicated, titrate to urate <6 mg/dL and provide flare prophylaxis."],
      ["RA management", "Start a DMARD promptly, commonly weekly methotrexate with folate, monitor and treat to target."],
      ["Symptomatic vs disease modifying", "NSAIDs and short steroids control symptoms. DMARDs change the course of RA."],
    ])] },
  ],
  sources: [kdt, charts, ["ACR 2020 Guideline for the Management of Gout", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/"], ["ACR 2021 Rheumatoid Arthritis Treatment Guideline", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273041/"]],
};

export { prostaglandins, nsaids, gout };
