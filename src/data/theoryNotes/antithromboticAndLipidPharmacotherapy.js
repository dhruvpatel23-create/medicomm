import { drugProfile, flow, points, table } from "./noteBlocks.js";

const tripathi = ["K. D. Tripathi, Essentials of Medical Pharmacology, 9th ed., chapters 44–45", "https://jaypeedigital-staging.mpstechnologies.com/book/9789356962026"];
const charts = ["Tripathi, Pharmacological Classification of Drugs with Doses and Preparations, 5th ed.", "https://books.google.com/books/about/Pharmacological_Classification_of_Drugs.html?id=PHHawAEACAAJ"];

export const antithrombotics = {
  title: "Anticoagulants and antiplatelet drugs",
  definition: ["Anticoagulants inhibit formation or action of coagulation factors and reduce fibrin generation. Antiplatelet drugs inhibit platelet activation or aggregation. Clinical indications depend on the thrombotic setting and bleeding risk."],
  highlightTerms: ["antithrombin", "factor Xa", "LMWH", "warfarin", "INR", "HIT", "P2Y₁₂", "GP IIb/IIIa"],
  sections: [
    { id: "targets", title: "Where the drugs act in haemostasis", blocks: [
      flow("Platelet activation and fibrin formation", ["Vascular injury activates platelets","ADP and thromboxane recruit further platelets. Activated GP IIb/IIIa binds fibrinogen, linking platelets."],["Coagulation makes thrombin","Factor Xa helps generate thrombin. Thrombin converts fibrinogen to fibrin and amplifies clotting."],["Choose the relevant target","Antiplatelets are central in many arterial and coronary indications. Anticoagulants are central in VTE and prevention of cardioembolic stroke in eligible AF."]),
    ] },
    { id: "anticoagulants", title: "Anticoagulant classes", blocks: [
      ...drugProfile("Unfractionated heparin (UFH)", ["The heparin pentasaccharide binds antithrombin and accelerates inhibition of activated clotting factors.", "Long chains bridge antithrombin to thrombin, so UFH inhibits both IIa and Xa.", "IV onset is rapid and duration is short. Monitor therapeutic infusion by local aPTT or anti-Xa protocol."], [
        ["UFH", ["Acute VTE and selected coronary or procedural uses. A titratable option when severe renal impairment or rapid interruption matters."], ["Bleeding, immune HIT and osteoporosis with prolonged exposure."], ["Check platelets and bleeding risk. Protamine reverses UFH. Avoid further heparin if HIT is suspected."]],
      ]),
      ...drugProfile("Low-molecular-weight heparin (LMWH)", ["Shorter chains retain the antithrombin-binding sequence and inhibit Xa more strongly than IIa.", "More predictable subcutaneous absorption supports weight-based regimens. Renal clearance is clinically important."], [
        [["Enoxaparin", "Dalteparin"], ["VTE prevention and treatment and selected ACS protocols.", "LMWH is preferred for many pregnancy-associated VTE indications."], ["Bleeding and injection-site bruising. HIT is less frequent than with UFH but remains possible."], ["Review kidney function, weight and neuraxial timing. Routine anti-Xa monitoring is usually unnecessary. Protamine only partially reverses anti-Xa activity."]],
      ]),
      ...drugProfile("Indirect factor Xa inhibition", ["Fondaparinux is a synthetic pentasaccharide that binds antithrombin and selectively potentiates Xa inhibition.", "Its chain is too short to bridge thrombin to antithrombin."], [
        ["Fondaparinux", "Selected VTE prophylaxis and treatment, and selected specialist uses.", "Bleeding and accumulation with renal impairment.", "Avoid severe renal impairment per label. Protamine does not reverse its action."],
      ]),
      ...drugProfile("Parenteral direct thrombin inhibitors", ["Argatroban and bivalirudin directly inhibit thrombin without requiring antithrombin.", "They provide alternatives when heparin is inappropriate in selected settings."], [
        ["Argatroban", "Selected acute HIT requiring parenteral anticoagulation.", "Bleeding and elevation of measured INR.", "Use protocol-based aPTT monitoring and reduce exposure in hepatic impairment."],
        ["Bivalirudin", "Selected PCI and procedural use, including some patients with HIT.", "Bleeding and accumulation with impaired renal clearance.", "Use procedure-specific monitoring and adjustments."],
      ]),
      ...drugProfile("Vitamin K antagonists", ["Warfarin inhibits vitamin K epoxide reductase.", "Hepatic γ-carboxylation of II, VII, IX and X falls. Proteins C and S also fall, so anticoagulation is delayed and early hypercoagulability can occur."], [
        [["Warfarin", "Acenocoumarol"], "Selected VTE or AF. Warfarin remains standard for mechanical valves and selected valvular AF.", "Bleeding, rare skin necrosis, interactions and fetal harm.", "Follow indication-specific INR targets. Avoid in most pregnancy contexts and seek specialist planning for mechanical valves. Major bleeding usually needs IV vitamin K plus four-factor PCC under protocol."],
      ]),
      ...drugProfile("Direct oral factor Xa inhibitors", ["These drugs directly inhibit Xa and reduce the burst of thrombin formation.", "Each has its own initiation schedule, renal limits and interaction profile."], [
        [["Apixaban", "Rivaroxaban", "Edoxaban"], "Eligible nonvalvular AF and VTE. Initiation differs by drug and indication.", "Bleeding, including GI bleeding. Risk increases with interacting drugs or renal dysfunction.", "Review kidney and liver function, weight, interactions and adherence. Avoid for mechanical valves. Use locally available factor Xa reversal or PCC protocols for major bleeding."],
      ]),
      ...drugProfile("Direct oral thrombin inhibition", ["Dabigatran is an oral prodrug. Its active form binds thrombin directly and prevents fibrin formation."], [
        ["Dabigatran", "Eligible AF and VTE. Initial parenteral treatment is required for some VTE regimens.", "Bleeding and dyspepsia. Renal accumulation is important.", "Review eGFR and P-glycoprotein interactions. Idarucizumab reverses dabigatran in designated emergencies."],
      ]),
      table(["Feature","Heparin","Warfarin"], [
        ["Target","Existing clotting enzymes through antithrombin.","Synthesis of functional vitamin K-dependent factors."],
        ["Route and onset","Parenteral. IV UFH is immediate.","Oral. Delayed until existing factors decline."],
        ["Monitoring","Therapeutic UFH uses local aPTT or anti-Xa protocol. LMWH usually needs no routine assay.","INR with an indication-specific target."],
        ["Pregnancy","LMWH is preferred for many pregnancy-related VTE indications.","Crosses placenta. Mechanical valves require individualized specialist plans."],
        ["Reversal","Protamine fully reverses UFH and partially reverses LMWH.","Vitamin K restores synthesis. With major bleeding, add four-factor PCC according to protocol."],
      ]),
      points("Suspected immune HIT", "A platelet fall with compatible timing, thrombosis or other clues warrants 4Ts assessment.", "If probability is sufficient, stop all heparin, including flushes, and arrange testing plus appropriate non-heparin anticoagulation. Avoid starting warfarin before platelet recovery in acute HIT."),
      points("Factor Xa inhibitor reversal", "Andexanet alfa is a modified factor Xa decoy that binds apixaban and rivaroxaban. The U.S. licence was revoked in December 2025. For major bleeding, follow local emergency protocols for reversal, including four-factor PCC where appropriate."),
    ] },
    { id: "antiplatelets", title: "Antiplatelet classes", blocks: [
      ...drugProfile("Platelet COX-1 inhibition", ["Aspirin irreversibly acetylates platelet COX-1, reducing thromboxane A₂.", "Platelet inhibition persists until new platelets replace the affected pool."], [
        ["Aspirin", "Secondary prevention in selected atherosclerotic disease and part of ACS/PCI treatment.", "GI bleeding, dyspepsia, hypersensitivity and possible bronchospasm.", "Review bleeding and aspirin-exacerbated respiratory disease. Primary prevention is individualized."],
      ]),
      ...drugProfile("P2Y₁₂ receptor inhibitors", ["Blocking platelet ADP signalling prevents sustained activation of GP IIb/IIIa.", "Clopidogrel and prasugrel are irreversible prodrugs. Ticagrelor and cangrelor act reversibly."], [
        ["Clopidogrel", "Selected ACS/PCI combinations and alternatives to aspirin in eligible arterial disease.", "Bleeding and uncommon thrombotic thrombocytopenic purpura.", "Review CYP2C19 activation and interacting omeprazole or esomeprazole."],
        ["Prasugrel", "Selected ACS patients undergoing PCI.", "Major bleeding risk.", "Contraindicated with prior stroke/TIA. Review age and low body weight."],
        [["Ticagrelor", "Cangrelor"], "Ticagrelor is oral for selected coronary indications. Cangrelor is a short-acting IV option in selected PCI.", "Bleeding. Ticagrelor can cause dyspnoea or bradyarrhythmia.", "Follow transition and drug-interaction protocols."],
      ]),
      ...drugProfile("GP IIb/IIIa antagonists", ["These drugs block fibrinogen binding to activated GP IIb/IIIa, interrupting the final platelet aggregation step."], [
        [["Eptifibatide", "Tirofiban"], "Selected IV bailout or high thrombus-burden PCI settings.", "Major bleeding and acute thrombocytopenia.", "Review platelet count, recent bleeding or stroke and renal dosing."],
      ]),
      ...drugProfile("Phosphodiesterase-related antiplatelets", ["Dipyridamole raises platelet cyclic nucleotides and affects adenosine uptake. Cilostazol inhibits PDE3, raising cAMP and promoting vasodilation."], [
        ["Dipyridamole", "Selected secondary stroke prevention with aspirin.", "Headache, dizziness and hypotension.", "Confirm suitability of the formulation and combination."],
        ["Cilostazol", "Selected intermittent claudication.", "Headache, palpitations and diarrhoea.", "Contraindicated in heart failure under the US label."],
      ]),
      points("Choose duration and combination deliberately", "After ACS or PCI, choose dual antiplatelet therapy and its duration according to ischaemic risk, stent timing and bleeding risk. Combining anticoagulants and antiplatelets increases bleeding and requires a specific indication."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["LMWH","Antithrombin-mediated Xa inhibition predominates. Predictable SC dosing, renal clearance and partial protamine reversal."],
      ["Heparin vs warfarin","Rapid parenteral enzyme inhibition vs delayed oral reduction of factor synthesis."],
      ["Antiplatelets","Aspirin blocks thromboxane. P2Y₁₂ inhibitors block ADP signalling. GP IIb/IIIa blockers inhibit fibrinogen bridging."],
      ["Bleeding management","Identify drug, last dose, renal function and bleeding severity. Consider the corresponding reversal strategy under protocol."],
    ])] },
  ],
  sources: [tripathi, charts, ["ASH guidelines for VTE treatment", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/"], ["ASH guidelines for heparin-induced thrombocytopenia", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/"], ["FDA, Andexxa licence revocation", "https://www.govinfo.gov/content/pkg/FR-2026-12-04/pdf/2026-24603.pdf"]],
};

export const lipidDrugs = {
  title: "Hypolipidemic drugs",
  definition: ["Lipid-lowering drugs reduce atherogenic lipoproteins, especially LDL cholesterol, or lower triglycerides for selected indications. Treatment depends on baseline cardiovascular risk and the lipid abnormality."],
  highlightTerms: ["HMG-CoA reductase", "LDL receptor", "statins", "NPC1L1", "PCSK9", "PPARα", "myopathy"],
  sections: [
    { id: "statins", title: "HMG-CoA reductase inhibitors in detail", blocks: [
      ...drugProfile("Statins", ["Statins competitively inhibit HMG-CoA reductase, reducing conversion of HMG-CoA to mevalonate in the liver.", "Lower hepatic cholesterol activates regulation that increases LDL receptors on hepatocytes.", "The liver clears more circulating LDL and remnant particles. Lower LDL exposure reduces ASCVD events."], [
        [["Atorvastatin", "Rosuvastatin"], ["High-intensity examples in adults: atorvastatin 40–80 mg orally daily or rosuvastatin 20–40 mg orally daily when appropriate."], "Muscle symptoms, aminotransferase elevation and rare rhabdomyolysis. A small rise in diabetes risk is possible.", "Review age, kidney function, interactions and pregnancy before selecting dose. Rosuvastatin has formulation-specific renal and population dosing limits."],
        [["Simvastatin", "Lovastatin"], "Selected moderate- or lower-intensity therapy depending on dose.", "Muscle toxicity risk rises with high exposure or strong CYP3A inhibition.", "Check interacting macrolides, azoles and other drugs. Avoid inappropriate high-dose simvastatin."],
        [["Pravastatin", "Pitavastatin"], "Selected options when particular interaction profiles or tolerability matter.", "Muscle symptoms and possible liver-enzyme changes.", "Review agent-specific transport interactions and renal limits."],
      ]),
      points("What to do with muscle symptoms", "Review onset, exertion, interacting drugs and alternative explanations such as hypothyroidism. Check CK if symptoms are severe or suggest muscle injury.", "Pause and assess promptly for marked weakness, dark urine or suspected rhabdomyolysis. After recovery, consider a supervised rechallenge, different statin or nonstatin treatment where appropriate.", "Measure baseline lipids and relevant liver tests. Reassess LDL response and adherence after initiation or dose change."),
    ] },
    { id: "ldl", title: "Other LDL-lowering classes", blocks: [
      ...drugProfile("Intestinal cholesterol absorption inhibitors", ["Ezetimibe blocks NPC1L1 in the intestinal brush border, reducing absorption of dietary and biliary cholesterol.", "Lower hepatic cholesterol promotes LDL receptor-mediated clearance."], [
        ["Ezetimibe", "Add to tolerated statin therapy or use in selected statin-intolerant patients.", "GI symptoms and occasional liver-enzyme rise with a statin.", "Check liver status with combination therapy and separate from bile acid sequestrants as directed."],
      ]),
      ...drugProfile("PCSK9-targeted drugs", ["PCSK9 directs LDL receptors towards lysosomal degradation.", "Alirocumab and evolocumab bind circulating PCSK9. Inclisiran reduces hepatic PCSK9 synthesis via siRNA.", "More LDL receptors recycle to the cell surface, increasing LDL clearance."], [
        [["Alirocumab", "Evolocumab"], "Selected high-risk ASCVD or familial hypercholesterolaemia with additional LDL lowering needed.", "Injection-site reactions and rare hypersensitivity.", "Use indication-specific eligibility and monitor LDL response."],
        ["Inclisiran", "Selected patients needing further LDL lowering where approved.", "Injection-site reactions.", "Follow administration schedule. Distinguish LDL lowering from available direct outcome evidence for the specific agent."],
      ]),
      ...drugProfile("ATP citrate lyase inhibitors", ["Bempedoic acid inhibits ATP citrate lyase upstream of HMG-CoA reductase.", "Its prodrug activation occurs mainly in liver, reducing cholesterol synthesis there."], [
        ["Bempedoic acid", "Selected patients needing additional LDL lowering, including some with statin intolerance.", "Hyperuricaemia, gout, liver-enzyme changes and tendon injury.", "Review gout and tendon history plus interactions with simvastatin or pravastatin."],
      ]),
      ...drugProfile("Bile acid sequestrants", ["These resins bind bile acids in the gut and interrupt their recycling.", "The liver uses more cholesterol to make bile acids, increasing LDL receptor activity."], [
        [["Cholestyramine", "Colesevelam"], "Selected LDL lowering when suitable.", "Constipation, bloating, raised triglycerides and reduced absorption of some drugs or vitamins.", "Avoid in severe hypertriglyceridaemia. Separate interacting medicines according to product instructions."],
      ]),
    ] },
    { id: "triglycerides", title: "Triglyceride-lowering classes", blocks: [
      ...drugProfile("Fibrates", ["PPARα activation increases lipoprotein lipase activity and fatty-acid oxidation.", "Triglyceride-rich particles clear faster and VLDL production can fall."], [
        [["Fenofibrate", "Gemfibrozil"], "Selected severe hypertriglyceridaemia. Fenofibrate is generally preferred if a fibrate must accompany a statin.", "Gallstones, creatinine or liver-enzyme changes and myopathy, particularly with gemfibrozil plus statin.", "Review renal and hepatic function, gallbladder disease and drug interactions."],
      ]),
      ...drugProfile("Prescription omega-3 agents", ["Prescription omega-3 formulations reduce hepatic triglyceride and VLDL output.", "Icosapent ethyl has specific outcome evidence in eligible statin-treated patients. Formulations differ."], [
        [["Icosapent ethyl", "Prescription EPA/DHA products"], "Indication-specific severe triglyceride lowering or selected ASCVD risk reduction with icosapent ethyl.", "GI symptoms. Icosapent ethyl can increase atrial fibrillation and bleeding risk.", "Review rhythm and bleeding history. Use the evidence-based formulation for the goal."],
      ]),
      ...drugProfile("Nicotinic acid", ["Niacin reduces hepatic VLDL production and changes lipid handling.", "Routine addition to a statin for ASCVD benefit is generally avoided."], [
        ["Niacin", "Limited specialist use.", "Flushing, pruritus, hepatotoxicity, hyperglycaemia and hyperuricaemia.", "Review metabolic or hepatic risks and avoid unsupervised high-dose supplementation."],
      ]),
      points("Treatment sequence", "Address secondary causes and diet. Use a risk-appropriate statin for ASCVD prevention where indicated and add nonstatins according to residual risk and LDL response.", "For very high triglycerides, assess pancreatitis risk, alcohol, diabetes and medicines. Choose triglyceride-lowering therapy and dietary measures appropriate to severity."),
    ] },
    { id: "revision", title: "Revision table", blocks: [table(["Exam point","Recall"],[
      ["Statin mechanism","Less hepatic cholesterol synthesis → more LDL receptors → increased LDL clearance."],
      ["LDL add-ons","Ezetimibe blocks NPC1L1. Bempedoic acid blocks ATP citrate lyase. PCSK9-targeted agents preserve LDL receptors."],
      ["Triglyceride treatment","Fibrates activate PPARα. Prescription omega-3 use depends on indication and formulation."],
      ["Management","Assess ASCVD risk, use tolerated therapy, check response and investigate severe muscle symptoms or very high triglycerides."],
    ])] },
  ],
  sources: [tripathi, charts, ["ACC/AHA 2026 dyslipidaemia guideline resources", "https://www.acc.org/guidelines/hubs/blood-cholesterol"]],
};
