import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Search } from "lucide-react";
import acuteInflammation from "../data/theoryNotes/acuteInflammation";
import alcoholicLiverDiseaseAndCirrhosis from "../data/theoryNotes/alcoholicLiverDiseaseAndCirrhosis";
import amyloidosis from "../data/theoryNotes/amyloidosis";
import anemia from "../data/theoryNotes/anemia";
import aneurysmAndAorticDissection from "../data/theoryNotes/aneurysmAndAorticDissection";
import apoptosis from "../data/theoryNotes/apoptosis";
import atherosclerosis from "../data/theoryNotes/atherosclerosis";
import bloodGroupsAndTransfusion from "../data/theoryNotes/bloodGroupsAndTransfusion";
import bodyFluidAndOrganFunctionTests from "../data/theoryNotes/bodyFluidAndOrganFunctionTests";
import boneTumors from "../data/theoryNotes/boneTumors";
import breastLesionsAndTumors from "../data/theoryNotes/breastLesionsAndTumors";
import carcinogenesis from "../data/theoryNotes/carcinogenesis";
import cellInjury from "../data/theoryNotes/cellInjury";
import cellularAdaptations from "../data/theoryNotes/cellularAdaptations";
import cellularPigments from "../data/theoryNotes/cellularPigments";
import chronicInflammationAndGranulomas from "../data/theoryNotes/chronicInflammationAndGranulomas";
import congenitalHeartDisease from "../data/theoryNotes/congenitalHeartDisease";
import cytology from "../data/theoryNotes/cytology";
import diabeticNephropathy from "../data/theoryNotes/diabeticNephropathy";
import edema from "../data/theoryNotes/edema";
import embolism from "../data/theoryNotes/embolism";
import gangrene from "../data/theoryNotes/gangrene";
import gastritis from "../data/theoryNotes/gastritis";
import geneticsAndChromosomalDisorders from "../data/theoryNotes/geneticsAndChromosomalDisorders";
import hematologyLaboratoryInvestigations from "../data/theoryNotes/hematologyLaboratoryInvestigations";
import hemophiliaAndCoagulationDisorders from "../data/theoryNotes/hemophiliaAndCoagulationDisorders";
import hepatitisAndJaundice from "../data/theoryNotes/hepatitisAndJaundice";
import hemostasisAndThrombosis from "../data/theoryNotes/hemostasisAndThrombosis";
import hyperemiaAndCongestion from "../data/theoryNotes/hyperemiaAndCongestion";
import hypersensitivity from "../data/theoryNotes/hypersensitivity";
import infectiveEndocarditis from "../data/theoryNotes/infectiveEndocarditis";
import infarction from "../data/theoryNotes/infarction";
import inflammatoryCellsAndMediators from "../data/theoryNotes/inflammatoryCellsAndMediators";
import intestinalDisorders from "../data/theoryNotes/intestinalDisorders";
import ischemicHeartDisease from "../data/theoryNotes/ischemicHeartDisease";
import leukemia from "../data/theoryNotes/leukemia";
import lymphoma from "../data/theoryNotes/lymphoma";
import myocardialInfarction from "../data/theoryNotes/myocardialInfarction";
import necrosis from "../data/theoryNotes/necrosis";
import nephroticSyndromeAndRelatedDisorders from "../data/theoryNotes/nephroticSyndromeAndRelatedDisorders";
import neoplasia from "../data/theoryNotes/neoplasia";
import obstructiveAirwayDiseases from "../data/theoryNotes/obstructiveAirwayDiseases";
import oralCavityAndEsophagealPathology from "../data/theoryNotes/oralCavityAndEsophagealPathology";
import pathologicCalcification from "../data/theoryNotes/pathologicCalcification";
import pepticUlcerDisease from "../data/theoryNotes/pepticUlcerDisease";
import plasmaCellMyeloma from "../data/theoryNotes/plasmaCellMyeloma";
import pneumonia from "../data/theoryNotes/pneumonia";
import pulmonaryTuberculosis from "../data/theoryNotes/pulmonaryTuberculosis";
import pyelonephritis from "../data/theoryNotes/pyelonephritis";
import renalGlomerularDiseases from "../data/theoryNotes/renalGlomerularDiseases";
import renalTumors from "../data/theoryNotes/renalTumors";
import rheumaticHeartDisease from "../data/theoryNotes/rheumaticHeartDisease";
import shock from "../data/theoryNotes/shock";
import skinTumors from "../data/theoryNotes/skinTumors";
import splenomegaly from "../data/theoryNotes/splenomegaly";
import steatosis from "../data/theoryNotes/steatosis";
import systemicLupusErythematosus from "../data/theoryNotes/systemicLupusErythematosus";
import tumourSuppressorGenes from "../data/theoryNotes/tumourSuppressorGenes";
import vasculitis from "../data/theoryNotes/vasculitis";
import wilsonDisease from "../data/theoryNotes/wilsonDisease";
import woundHealing from "../data/theoryNotes/woundHealing";
import penisPathology from "../data/theoryNotes/penisPathology";
import scrotumTestisAndEpididymis from "../data/theoryNotes/scrotumTestisAndEpididymis";
import testicularAndParatesticularTumours from "../data/theoryNotes/testicularAndParatesticularTumours";
import prostatitisAndBenignProstaticHyperplasia from "../data/theoryNotes/prostatitisAndBenignProstaticHyperplasia";
import prostateCarcinoma from "../data/theoryNotes/prostateCarcinoma";
import vulvalPathology from "../data/theoryNotes/vulvalPathology";
import vaginalPathology from "../data/theoryNotes/vaginalPathology";
import cervicalPathology from "../data/theoryNotes/cervicalPathology";
import nonNeoplasticEndometrialAndUterineDisorders from "../data/theoryNotes/nonNeoplasticEndometrialAndUterineDisorders";
import endometrialHyperplasiaAndCarcinoma from "../data/theoryNotes/endometrialHyperplasiaAndCarcinoma";
import myometrialAndEndometrialStromalTumours from "../data/theoryNotes/myometrialAndEndometrialStromalTumours";
import fallopianTubePathologyAndPelvicInflammatoryDisease from "../data/theoryNotes/fallopianTubePathologyAndPelvicInflammatoryDisease";
import ovarianNonNeoplasticAndEpithelialTumours from "../data/theoryNotes/ovarianNonNeoplasticAndEpithelialTumours";
import ovarianGermCellSexCordAndMetastaticTumours from "../data/theoryNotes/ovarianGermCellSexCordAndMetastaticTumours";
import pregnancyAndPlacentalPathology from "../data/theoryNotes/pregnancyAndPlacentalPathology";
import gestationalTrophoblasticDisease from "../data/theoryNotes/gestationalTrophoblasticDisease";
import lowerUrinaryTractPathology from "../data/theoryNotes/lowerUrinaryTractPathology";
import bacterialCellWallGrowth from "../data/theoryNotes/bacterialCellWallGrowth";
import bacterialGeneTransfer from "../data/theoryNotes/bacterialGeneTransfer";
import bacterialToxins from "../data/theoryNotes/bacterialToxins";
import viralPathogenesisIsolation from "../data/theoryNotes/viralPathogenesisIsolation";
import laboratoryDiagnosisInfections from "../data/theoryNotes/laboratoryDiagnosisInfections";
import cultureMedia from "../data/theoryNotes/cultureMedia";
import classificationOfFungi from "../data/theoryNotes/classificationOfFungi";
import innateAcquiredImmunity from "../data/theoryNotes/innateAcquiredImmunity";
import immuneResponseTypes from "../data/theoryNotes/immuneResponseTypes";
import microbiologyAntibodies from "../data/theoryNotes/microbiologyAntibodies";
import antigenAntibodyReactions from "../data/theoryNotes/antigenAntibodyReactions";
import immunologicalTests from "../data/theoryNotes/immunologicalTests";
import complementAndMhc from "../data/theoryNotes/complementAndMhc";
import microbiologyHypersensitivity from "../data/theoryNotes/microbiologyHypersensitivity";
import transplantImmunology from "../data/theoryNotes/transplantImmunology";
import tumorImmunology from "../data/theoryNotes/tumorImmunology";
import microbiologyAntigens from "../data/theoryNotes/microbiologyAntigens";
import immunodeficiencyDisorders from "../data/theoryNotes/immunodeficiencyDisorders";
import autoimmunityAndTolerance from "../data/theoryNotes/autoimmunityAndTolerance";
import hospitalAcquiredInfections from "../data/theoryNotes/hospitalAcquiredInfections";
import standardPrecautionsAndInfectionControl from "../data/theoryNotes/standardPrecautionsAndInfectionControl";
import sterilization from "../data/theoryNotes/sterilization";
import biomedicalWasteManagement from "../data/theoryNotes/biomedicalWasteManagement";
import antimicrobialStewardship from "../data/theoryNotes/antimicrobialStewardship";
import feverOfUnknownOrigin from "../data/theoryNotes/feverOfUnknownOrigin";
import entericFever from "../data/theoryNotes/entericFever";
import weilFelixAndRickettsialInfections from "../data/theoryNotes/weilFelixAndRickettsialInfections";
import hivInfectionAndAids from "../data/theoryNotes/hivInfectionAndAids";
import microbiologyLymphaticFilariasis from "../data/theoryNotes/microbiologyLymphaticFilariasis";
import microbiologyVisceralLeishmaniasis from "../data/theoryNotes/microbiologyVisceralLeishmaniasis";
import microbiologyMalaria from "../data/theoryNotes/microbiologyMalaria";
import systemicCandidiasis from "../data/theoryNotes/systemicCandidiasis";
import microbiologyInfectiveEndocarditis from "../data/theoryNotes/microbiologyInfectiveEndocarditis";
import leptospirosis from "../data/theoryNotes/leptospirosis";
import gasGangrene from "../data/theoryNotes/gasGangrene";
import superficialAndSubcutaneousFungalInfections from "../data/theoryNotes/superficialAndSubcutaneousFungalInfections";
import microbiologyLeprosy from "../data/theoryNotes/microbiologyLeprosy";
import microbiologyAnthrax from "../data/theoryNotes/microbiologyAnthrax";
import staphylococcalInfections from "../data/theoryNotes/staphylococcalInfections";
import viralSkinInfection from "../data/theoryNotes/viralSkinInfection";
import acuteBacterialMeningitis from "../data/theoryNotes/acuteBacterialMeningitis";
import microbiologyRabies from "../data/theoryNotes/microbiologyRabies";
import microbiologyNeurocysticercosis from "../data/theoryNotes/microbiologyNeurocysticercosis";
import microbiologyPoliomyelitis from "../data/theoryNotes/microbiologyPoliomyelitis";
import cryptococcalMeningitis from "../data/theoryNotes/cryptococcalMeningitis";
import microbiologyTetanus from "../data/theoryNotes/microbiologyTetanus";
import microbiologyPulmonaryTuberculosis from "../data/theoryNotes/microbiologyPulmonaryTuberculosis";
import microbiologyAspergillosis from "../data/theoryNotes/microbiologyAspergillosis";
import microbiologyCovid19 from "../data/theoryNotes/microbiologyCovid19";
import microbiologyDiphtheria from "../data/theoryNotes/microbiologyDiphtheria";
import microbiologyPertussis from "../data/theoryNotes/microbiologyPertussis";
import microbiologyPneumococcalPneumonia from "../data/theoryNotes/microbiologyPneumococcalPneumonia";
import microbiologyInfluenza from "../data/theoryNotes/microbiologyInfluenza";
import microbiologySyphilis from "../data/theoryNotes/microbiologySyphilis";
import microbiologyPlague from "../data/theoryNotes/microbiologyPlague";
import urinaryAndGenitalParasiticInfections from "../data/theoryNotes/urinaryAndGenitalParasiticInfections";
import microbiologyCholera from "../data/theoryNotes/microbiologyCholera";
import microbiologyHepatitisB from "../data/theoryNotes/microbiologyHepatitisB";
import microbiologyAscariasis from "../data/theoryNotes/microbiologyAscariasis";
import microbiologyGiardiasis from "../data/theoryNotes/microbiologyGiardiasis";
import microbiologyIntestinalAmoebiasis from "../data/theoryNotes/microbiologyIntestinalAmoebiasis";
import microbiologyFoodPoisoning from "../data/theoryNotes/microbiologyFoodPoisoning";
import microbiologyEColiInfections from "../data/theoryNotes/microbiologyEColiInfections";
import microbiologyHydatidDisease from "../data/theoryNotes/microbiologyHydatidDisease";
import microbiologyHookwormInfection from "../data/theoryNotes/microbiologyHookwormInfection";
import microbiologyAmoebicLiverAbscess from "../data/theoryNotes/microbiologyAmoebicLiverAbscess";
import postTransplantAndOpportunisticInfections from "../data/theoryNotes/postTransplantAndOpportunisticInfections";
import drugAdministrationAndAbsorption from "../data/theoryNotes/drugAdministrationAndAbsorption";
import pharmacokinetics from "../data/theoryNotes/pharmacokinetics";
import drugReceptorsAndMonitoring from "../data/theoryNotes/drugReceptorsAndMonitoring";
import pharmacovigilanceAndClinicalTrials from "../data/theoryNotes/pharmacovigilanceAndClinicalTrials";
import cholinergicDrugs from "../data/theoryNotes/cholinergicDrugs";
import { inhibitors, myasthenia, organophosphorus, antimuscarinics } from "../data/theoryNotes/cholinergicPharmacotherapy";
import { adrenergic, anaphylaxis, blockers } from "../data/theoryNotes/adrenergicPharmacotherapy";
import { glaucoma, antihistamines, migraine } from "../data/theoryNotes/glaucomaAndAutacoids";
import pharmacologyClassificationCharts from "../data/theoryNotes/pharmacologyClassificationCharts";
import { prostaglandins, nsaids, gout } from "../data/theoryNotes/autacoidPharmacotherapy";
import { cough, asthma, thyroid } from "../data/theoryNotes/respiratoryAndThyroidPharmacotherapy";
import { insulin, glucocorticoids, estrogens, contraception } from "../data/theoryNotes/endocrinePharmacotherapy";
import { uterotonics, sedatives } from "../data/theoryNotes/uterotonicsAndSedatives";
import { antiepileptics, statusEpilepticus, parkinson } from "../data/theoryNotes/epilepsyAndParkinsonPharmacotherapy";
import { antipsychotics, antidepressants } from "../data/theoryNotes/psychiatricPharmacotherapy";
import { opioids, alcohols, heartFailure } from "../data/theoryNotes/opioidAlcoholAndHeartFailurePharmacotherapy";
import { antianginal, calciumBlockers, antihypertensive } from "../data/theoryNotes/anginaAndHypertensionPharmacotherapy";
import { diuretics, haematinics } from "../data/theoryNotes/diureticsAndHaematinics";
import { antithrombotics, lipidDrugs } from "../data/theoryNotes/antithromboticAndLipidPharmacotherapy";
import { pepticUlcer, helicobacter, antiemetics } from "../data/theoryNotes/gastrointestinalPharmacotherapy";
import { prokinetics, antidiarrheals, ibdAndConstipation } from "../data/theoryNotes/bowelAndMotilityPharmacotherapy";
import { antimicrobialResistance, sulfonamides } from "../data/theoryNotes/antimicrobialPrinciplesAndSulfonamides";
import { betaLactams, ribosomalAntibiotics } from "../data/theoryNotes/betaLactamAndRibosomalAntibiotics";
import { tuberculosisDrugs, leprosyDrugs } from "../data/theoryNotes/mycobacterialPharmacotherapy";
import { antifungals } from "../data/theoryNotes/antifungalPharmacotherapy";
import { antivirals } from "../data/theoryNotes/antiviralPharmacotherapy";
import { antimalarials } from "../data/theoryNotes/antimalarialPharmacotherapy";
import { antiparasitics } from "../data/theoryNotes/antiparasiticPharmacotherapy";
import { anatomicalTerminology, surfaceAndRadiologicalAnatomy, bonesAndOssification, jointClassification, muscleTissue } from "../data/theoryNotes/generalAnatomy";
import { bloodVesselsAndAnastomoses, generalLymphaticAnatomy, peripheralNervesAndDermatomes } from "../data/theoryNotes/anatomyVesselsAndNerves";
import { pectoralRegion, breastAndLymphaticDrainage } from "../data/theoryNotes/pectoralRegionAndBreast";
import {
  axillaAndAxillaryNodes,
  shoulderGirdleMovements,
  shoulderJointRotatorCuff,
  brachialPlexus,
  armCompartments,
} from "../data/theoryNotes/axillaShoulderAndArm";
import {
  elbowAndCubitalFossa,
  forearmCompartments,
  wristAndRetinacula,
  handMusclesAndGrip,
  handSpacesAndSheaths,
} from "../data/theoryNotes/elbowForearmAndHand";
import { upperLimbNerveLesions } from "../data/theoryNotes/limbNerveLesions";
import { thoracicWall, diaphragm, pleuraAndRecesses, lungsAndSegments } from "../data/theoryNotes/thoracicWallPleuraAndLungs";
import { mediastinum, thoracicOesophagus, thoracicDrainage } from "../data/theoryNotes/mediastinumOesophagusAndDrainage";
import { pericardiumAndSinuses, heartAndValves } from "../data/theoryNotes/pericardiumAndHeart";
import {
  homeostasisAndFluids,
  membranesAndTransport,
  membraneAndActionPotentials,
  synapsesAndNMJ,
  musclePhysiology,
} from "../data/theoryNotes/physiologyFoundations";
import {
  plasmaProteinsAndErythropoiesis,
  leucocytesAndImmunity,
  haemostasisAndFibrinolysis,
  bloodGroupsAndTransfusion as physiologyBloodGroupsAndTransfusion,
  pacemakerAndECG,
} from "../data/theoryNotes/bloodImmunityAndECG";
import {
  cardiacCycleAndSounds, cardiacOutputAndReturn, haemodynamicsAndPressure,
  microcirculationAndRegionalFlow, cardiovascularResponsesAndShock,
} from "../data/theoryNotes/cardiovascularPhysiology";
import {
  ventilationAndPulmonaryFunction, alveolarVentilationAndExchange,
  respiratoryGasTransport, respiratoryControlAndAdaptation,
} from "../data/theoryNotes/respiratoryPhysiologyNotes";
import { renalCirculationAndClearance } from "../data/theoryNotes/renalFiltrationNotes";
import * as renalTubularNotes from "../data/theoryNotes/renalTubularPhysiology";
import * as digestiveNotes from "../data/theoryNotes/digestivePhysiology";
import * as endocrineNotes from "../data/theoryNotes/endocrinePhysiologyNotes";
import * as mineralReproductionNotes from "../data/theoryNotes/mineralAndReproduction";
import * as sensoryMotorNotes from "../data/theoryNotes/sensoryAndMotorPhysiology";
import * as integrativeNeuroNotes from "../data/theoryNotes/integrativeNeurophysiology";
import * as cellHaematologyNotes from "../data/theoryNotes/cellAndHaematologyPhysiology";
import * as musclePerformanceNotes from "../data/theoryNotes/musclePerformancePhysiology";
import * as renalTestsSkinNotes from "../data/theoryNotes/renalTestsDialysisAndSkin";
import * as endocrineIntegrationNotes from "../data/theoryNotes/endocrineIntegrationPhysiology";
import * as fertilityNotes from "../data/theoryNotes/fertilityAndPregnancyTestingPhysiology";
import * as advancedCardiovascularNotes from "../data/theoryNotes/advancedCardiovascularPhysiology";
import * as respiratoryEnvironmentNotes from "../data/theoryNotes/respiratoryAndEnvironmentalPhysiology";
import * as cellularNeuroNotes from "../data/theoryNotes/cellularNeurophysiology";
import * as centralPathwayNotes from "../data/theoryNotes/centralPathwaysPhysiology";
import * as corticalNotes from "../data/theoryNotes/corticalAndNetworkPhysiology";
import { cerebrospinalFluidAndBarriers } from "../data/theoryNotes/brainFluidPhysiology";
import * as specialSenseNotes from "../data/theoryNotes/specialSensesAndAdaptationPhysiology";
import TheoryNoteReader from "./TheoryNoteReader";
import "./TheoryNotes.css";

const pathologyNotes = new Map(
  [
    cellInjury, cellularAdaptations, steatosis, cellularPigments, necrosis, gangrene,
    apoptosis, pathologicCalcification, acuteInflammation, inflammatoryCellsAndMediators,
    chronicInflammationAndGranulomas, woundHealing, hyperemiaAndCongestion, edema,
    hemostasisAndThrombosis, embolism, infarction, shock, hypersensitivity, systemicLupusErythematosus,
    amyloidosis, neoplasia, tumourSuppressorGenes, carcinogenesis, geneticsAndChromosomalDisorders,
    anemia, hemophiliaAndCoagulationDisorders, leukemia, lymphoma, plasmaCellMyeloma, splenomegaly,
    bloodGroupsAndTransfusion, atherosclerosis, aneurysmAndAorticDissection, vasculitis,
    ischemicHeartDisease, myocardialInfarction, infectiveEndocarditis, rheumaticHeartDisease,
    congenitalHeartDisease, obstructiveAirwayDiseases,
    pneumonia, pulmonaryTuberculosis, oralCavityAndEsophagealPathology, gastritis,
    pepticUlcerDisease, intestinalDisorders, hepatitisAndJaundice, alcoholicLiverDiseaseAndCirrhosis,
    wilsonDisease, renalGlomerularDiseases,
    nephroticSyndromeAndRelatedDisorders, diabeticNephropathy, pyelonephritis, renalTumors,
    breastLesionsAndTumors, skinTumors, boneTumors, cytology,
    hematologyLaboratoryInvestigations, bodyFluidAndOrganFunctionTests,
    penisPathology, scrotumTestisAndEpididymis, testicularAndParatesticularTumours,
    prostatitisAndBenignProstaticHyperplasia, prostateCarcinoma, vulvalPathology,
    vaginalPathology, cervicalPathology, nonNeoplasticEndometrialAndUterineDisorders,
    endometrialHyperplasiaAndCarcinoma, myometrialAndEndometrialStromalTumours, fallopianTubePathologyAndPelvicInflammatoryDisease,
    ovarianNonNeoplasticAndEpithelialTumours, ovarianGermCellSexCordAndMetastaticTumours, pregnancyAndPlacentalPathology,
    gestationalTrophoblasticDisease, lowerUrinaryTractPathology,
  ].map(note => [note.title, note]),
);

const notesBySubject = {
  anatomy: new Map([
    anatomicalTerminology,
    surfaceAndRadiologicalAnatomy,
    bonesAndOssification,
    jointClassification,
    muscleTissue,
    bloodVesselsAndAnastomoses,
    generalLymphaticAnatomy,
    peripheralNervesAndDermatomes,
    pectoralRegion,
    breastAndLymphaticDrainage,
    axillaAndAxillaryNodes,
    shoulderGirdleMovements,
    shoulderJointRotatorCuff,
    brachialPlexus,
    armCompartments,
    elbowAndCubitalFossa,
    forearmCompartments,
    wristAndRetinacula,
    handMusclesAndGrip,
    handSpacesAndSheaths,
    upperLimbNerveLesions,
    thoracicWall,
    diaphragm,
    pleuraAndRecesses,
    lungsAndSegments,
    mediastinum,
    thoracicOesophagus,
    thoracicDrainage,
    pericardiumAndSinuses,
    heartAndValves,
  ].map(note => [note.title, note])),
  physiology: new Map([
    homeostasisAndFluids,
    membranesAndTransport,
    membraneAndActionPotentials,
    synapsesAndNMJ,
    musclePhysiology,
    plasmaProteinsAndErythropoiesis,
    leucocytesAndImmunity,
    haemostasisAndFibrinolysis,
    physiologyBloodGroupsAndTransfusion,
    pacemakerAndECG,
    cardiacCycleAndSounds,
    cardiacOutputAndReturn,
    haemodynamicsAndPressure,
    microcirculationAndRegionalFlow,
    cardiovascularResponsesAndShock,
    ventilationAndPulmonaryFunction,
    alveolarVentilationAndExchange,
    respiratoryGasTransport,
    respiratoryControlAndAdaptation,
    renalCirculationAndClearance,
    renalTubularNotes.renalTubularTransport,
    renalTubularNotes.urineConcentrationAndMicturition,
    renalTubularNotes.acidBaseAndElectrolytes,
    digestiveNotes.gutMotilityAndControl,
    digestiveNotes.gastrointestinalSecretions,
    digestiveNotes.digestionAndAbsorptionNotes,
    endocrineNotes.hormoneSignallingAndPituitary,
    endocrineNotes.thyroidPhysiologyNotes,
    endocrineNotes.adrenalPhysiologyNotes,
    endocrineNotes.pancreaticEndocrinePhysiology,
    mineralReproductionNotes.calciumAndPhosphate,
    mineralReproductionNotes.maleReproductivePhysiology,
    mineralReproductionNotes.femaleReproductivePhysiology,
    mineralReproductionNotes.pregnancyPhysiology,
    sensoryMotorNotes.sensoryPhysiologyAndPain,
    sensoryMotorNotes.spinalReflexesAndMotorPathways,
    sensoryMotorNotes.postureAndMovement,
    integrativeNeuroNotes.autonomicPhysiology,
    integrativeNeuroNotes.hypothalamusAndHigherFunctions,
    integrativeNeuroNotes.visionPhysiology,
    cellHaematologyNotes.cellStructureAndJunctions,
    cellHaematologyNotes.erythrocyteSedimentationRate,
    cellHaematologyNotes.haemolysisAndFragility,
    cellHaematologyNotes.mononuclearPhagocytesAndSpleen,
    musclePerformanceNotes.electromyography,
    musclePerformanceNotes.muscleEnergeticsAndFatigue,
    renalTestsSkinNotes.renalTestsAndFailure,
    renalTestsSkinNotes.dialysisAndArtificialKidney,
    renalTestsSkinNotes.diuresisAndDiuretics,
    renalTestsSkinNotes.skinStructureAndFunction,
    endocrineIntegrationNotes.nonClassicalEndocrineOrgans,
    endocrineIntegrationNotes.localHormonesAndParacrine,
    fertilityNotes.infertilityPhysiology,
    fertilityNotes.pregnancyTestPhysiology,
    fertilityNotes.contraceptionPhysiology,
    advancedCardiovascularNotes.arrhythmiasAndElectrolytes,
    advancedCardiovascularNotes.heartLungPreparation,
    advancedCardiovascularNotes.arterialAndJugularPulse,
    advancedCardiovascularNotes.regionalVascularBeds,
    advancedCardiovascularNotes.heartFailurePhysiology,
    respiratoryEnvironmentNotes.respiratoryPeriodicity,
    respiratoryEnvironmentNotes.spacePhysiology,
    respiratoryEnvironmentNotes.heatAndColdResponses,
    respiratoryEnvironmentNotes.artificialRespirationPhysiology,
    cellularNeuroNotes.neuronAndGlia,
    cellularNeuroNotes.nerveFibreRepair,
    cellularNeuroNotes.neurotransmittersAndModulators,
    centralPathwayNotes.brainstemAndReticularFormation,
    centralPathwayNotes.thalamicSensoryRelays,
    centralPathwayNotes.internalCapsulePhysiology,
    corticalNotes.corticalLocalisation,
    corticalNotes.experimentalNeurophysiology,
    corticalNotes.excitabilityAndEpilepsy,
    cerebrospinalFluidAndBarriers,
    specialSenseNotes.hearingAndVestibularPhysiology,
    specialSenseNotes.chemicalSensesAndAdaptation,
  ].map(note => [note.title, note])),
  pathology: pathologyNotes,
  pharmacology: new Map([
    drugAdministrationAndAbsorption,
    pharmacokinetics,
    drugReceptorsAndMonitoring,
    pharmacovigilanceAndClinicalTrials,
    cholinergicDrugs,
    inhibitors, myasthenia, organophosphorus, antimuscarinics,
    adrenergic, anaphylaxis, blockers, glaucoma, antihistamines, migraine,
    prostaglandins, nsaids, gout, cough, asthma, thyroid,
    insulin, glucocorticoids, estrogens, contraception,
    uterotonics, sedatives, antiepileptics, statusEpilepticus, parkinson,
    antipsychotics, antidepressants, opioids, alcohols, heartFailure,
    antianginal, calciumBlockers, antihypertensive, diuretics, haematinics,
    antithrombotics, lipidDrugs, pepticUlcer, helicobacter, antiemetics,
    prokinetics, antidiarrheals, ibdAndConstipation, antimicrobialResistance, sulfonamides,
    betaLactams, ribosomalAntibiotics, tuberculosisDrugs, leprosyDrugs, antifungals,
    antivirals, antimalarials, antiparasitics,
  ].map(note => [note.title, note])),
  microbiology: new Map([
    bacterialCellWallGrowth,
    bacterialGeneTransfer,
    bacterialToxins,
    viralPathogenesisIsolation,
    laboratoryDiagnosisInfections,
    cultureMedia,
    classificationOfFungi,
    innateAcquiredImmunity,
    immuneResponseTypes,
    microbiologyAntibodies,
    antigenAntibodyReactions,
    immunologicalTests,
    complementAndMhc,
    microbiologyHypersensitivity,
    transplantImmunology,
    tumorImmunology,
    microbiologyAntigens,
    immunodeficiencyDisorders,
    autoimmunityAndTolerance,
    hospitalAcquiredInfections,
    standardPrecautionsAndInfectionControl,
    sterilization,
    biomedicalWasteManagement,
    antimicrobialStewardship,
    feverOfUnknownOrigin,
    entericFever,
    weilFelixAndRickettsialInfections,
    hivInfectionAndAids,
    microbiologyLymphaticFilariasis,
    microbiologyVisceralLeishmaniasis,
    microbiologyMalaria,
    systemicCandidiasis,
    microbiologyInfectiveEndocarditis,
    leptospirosis,
    gasGangrene,
    superficialAndSubcutaneousFungalInfections,
    microbiologyLeprosy,
    microbiologyAnthrax,
    staphylococcalInfections,
    viralSkinInfection,
    acuteBacterialMeningitis,
    microbiologyRabies,
    microbiologyNeurocysticercosis,
    microbiologyPoliomyelitis,
    cryptococcalMeningitis,
    microbiologyTetanus,
    microbiologyPulmonaryTuberculosis,
    microbiologyAspergillosis,
    microbiologyCovid19,
    microbiologyDiphtheria,
    microbiologyPertussis,
    microbiologyPneumococcalPneumonia,
    microbiologyInfluenza,
    microbiologySyphilis,
    microbiologyPlague,
    urinaryAndGenitalParasiticInfections,
    microbiologyCholera,
    microbiologyHepatitisB,
    microbiologyAscariasis,
    microbiologyGiardiasis,
    microbiologyIntestinalAmoebiasis,
    microbiologyFoodPoisoning,
    microbiologyEColiInfections,
    microbiologyHydatidDisease,
    microbiologyHookwormInfection,
    microbiologyAmoebicLiverAbscess,
    postTransplantAndOpportunisticInfections,
  ].map(note => [note.title, note])),
};

const firstYearSubjects = new Set(["anatomy", "physiology", "biochemistry"]);

function normalizeSearch(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export default function TheoryNotes({ subjectId, subjectTitle, topics, userId, onBack, onNavigate }) {
  const [query, setQuery] = useState("");
  const [fullNotesOnly, setFullNotesOnly] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const listHeading = useRef(null);
  const returningToList = useRef(false);
  const publishedNotes = notesBySubject[subjectId];
  const yearLabel = firstYearSubjects.has(subjectId) ? "First year" : "Second year";
  const searchTerms = normalizeSearch(query).split(" ").filter(Boolean);
  const visibleTopics = topics.filter(({ title, points }) => {
    if (fullNotesOnly && !publishedNotes?.has(title)) return false;
    const searchableText = normalizeSearch([title, ...points].join(" "));
    return searchTerms.every(term => searchableText.includes(term));
  });

  useEffect(() => {
    if (activeNote || !returningToList.current) return;
    listHeading.current?.focus({ preventScroll: true });
    returningToList.current = false;
  }, [activeNote]);

  if (activeNote) {
    const charts = subjectId === "pharmacology" ? pharmacologyClassificationCharts[activeNote.title] : undefined;
    return <TheoryNoteReader note={activeNote} subjectId={subjectId} subjectTitle={subjectTitle} yearLabel={yearLabel} classificationCharts={charts} userId={userId} onBack={() => {
      returningToList.current = true;
      setActiveNote(null);
      onNavigate();
    }} />;
  }

  return (
    <section className="app-view theory-notes-view" aria-labelledby="theory-notes-title">
      <button className="button button-secondary theory-notes-back" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> All theory subjects
      </button>

      <header className="theory-notes-header">
        <p className="eyebrow">{yearLabel} / {subjectTitle}</p>
        <h2 id="theory-notes-title" tabIndex={-1} ref={listHeading}>Theory Notes</h2>
        <p className="view-subtitle">{publishedNotes ? "Read the full notes or browse the topic outlines." : "Browse the topic outlines."}</p>
      </header>

      <div className="theory-notes-toolbar">
        <label className="theory-notes-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search topics and questions"
            aria-label="Search topics and questions"
          />
        </label>
        {publishedNotes && <button className="theory-notes-filter" type="button" aria-pressed={fullNotesOnly} onClick={() => setFullNotesOnly(value => !value)}>
          Full notes ({publishedNotes.size})
        </button>}
        <span className="theory-notes-count" role="status">{visibleTopics.length} {visibleTopics.length === 1 ? "topic" : "topics"}</span>
      </div>

      {visibleTopics.length ? (
        <ul className="theory-notes-list">
          {visibleTopics.map(({ title, points }) => {
            const note = publishedNotes?.get(title);
            return <li key={title}>
              {note ? (
                <button className="theory-notes-open" type="button" onClick={() => {
                  setActiveNote(note);
                  onNavigate();
                }}>
                  <span>{title}</span>
                  <span className="theory-notes-open-label">Read note <ArrowRight size={16} aria-hidden="true" /></span>
                </button>
              ) : (
                <details>
                  <summary>
                    <span>
                      {title}
                      {subjectId === "biochemistry" && (
                        <span className="theory-notes-coming-soon">Coming soon</span>
                      )}
                    </span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <ul className="theory-notes-points">
                    {points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                </details>
              )}
            </li>;
          })}
        </ul>
      ) : (
        <div className="card panel theory-notes-empty">
          <p>No topics match your search.</p>
          <button className="button button-secondary" type="button" onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
    </section>
  );
}
