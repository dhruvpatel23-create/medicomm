const generalPrinciplesChapters = new Map([
  "Drug Discovery: From Medicinal Plants to Computer-Aided Drug Design",
  "Pharmacokinetics: Absorption, Distribution, Metabolism, and Elimination",
  "Pharmacodynamics: Molecular Mechanisms of Drug Action",
  "Membrane Transporters and Drug Response",
  "Drug Metabolism",
  "The Gastrointestinal Microbiome and Drug Response",
  "Pharmacogenetics and Pharmacogenomics",
  "Postmarketing Drug Safety",
  "Principles of Clinical Toxicology",
].map((title, index) => [title, index + 1]));

const legacySections = new Map([
  "Neuropharmacology",
  "Modulation of Pulmonary, Renal, and Cardiovascular",
  "Inflammation, Immunomodulation, and Hematopoiesis",
  "Endocrine Pharmacology",
  "Gastrointestinal Pharmacology",
  "Chemotherapy of Infectious Diseases",
  "Pharmacotherapy of Neoplastic Disease",
  "Special Systems Pharmacology",
].map((title, index) => [title, index + 2]));

export function getPharmacologyPracticeSection(chapterTitle) {
  return legacySections.get(chapterTitle);
}

export function arrangePharmacologyPractice(subject) {
  if (subject.id !== "pharmacology") return subject;

  const questions = (subject.questions ?? []).map(question => {
    if (question.chapterTitle === "General Principles") {
      const chapterOrder = generalPrinciplesChapters.get(question.topic);
      if (chapterOrder !== undefined) {
        return {
          ...question,
          chapterTitle: question.topic,
          chapterOrder,
          topic: "Core Questions",
          topicOrder: 1,
        };
      }
    }

    const chapterOrder = generalPrinciplesChapters.get(question.chapterTitle);
    if (chapterOrder !== undefined) return { ...question, chapterOrder };

    const section = getPharmacologyPracticeSection(question.chapterTitle);
    if (section === undefined) return question;
    // The older groups cover whole textbook sections and use section numbers
    // that overlap with the chapter numbers in General Principles.
    return {
      ...question,
      chapterOrder: generalPrinciplesChapters.size + section - 1,
    };
  });

  return { ...subject, questions };
}
