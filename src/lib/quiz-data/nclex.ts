import type { Subject } from "./types";
import { basicCarePracticeTest3 } from "./nclex-basic-care-3";

/**
 * NCLEX-RN subjects and topic test banks.
 * Replace `questions: []` with imported question arrays as each bank is added.
 */
export const nclexSubjects: Subject[] = [
  {
    id: "nclex-fundamentals",
    track: "nclex",
    name: "Fundamentals of Nursing",
    short: "FON",
    description:
      "Core nursing foundations including basic care and comfort, medication administration, safety/infection control, and clinical skills.",
    banks: [
      basicCarePracticeTest3,
      {
        id: "medication-administration",
        title: "Medication Administration",
        description:
          "Safe medication rights, routes, dosage calculations, and administration principles.",
        questions: [],
      },
      {
        id: "safety-infection-control",
        title: "Safety / Infection Control",
        description:
          "Standard and transmission-based precautions, error prevention, and client safety.",
        questions: [],
      },
      {
        id: "skills-procedures",
        title: "Skills / Procedures",
        description: "Essential nursing procedures, specimen collection, catheters, and tube care.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-leadership-management",
    track: "nclex",
    name: "Leadership and Management",
    short: "L&M",
    description:
      "Assignment and delegation, ethical/legal principles, management concepts, and clinical prioritization.",
    banks: [
      {
        id: "assignment-and-delegation",
        title: "Assignment and Delegation",
        description: "Scope of practice and safe delegation to LPNs and UAPs.",
        questions: [],
      },
      {
        id: "ethical-legal",
        title: "Ethical / Legal",
        description: "Informed consent, confidentiality, advance directives, and nursing ethics.",
        questions: [],
      },
      {
        id: "management-concepts",
        title: "Management Concepts",
        description:
          "Quality improvement, interdisciplinary coordination, and leadership principles.",
        questions: [],
      },
      {
        id: "prioritization",
        title: "Prioritization",
        description: "Clinical decision-making, triage, ABCs, and Maslow hierarchy prioritization.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-maternal-newborn",
    track: "nclex",
    name: "Maternal and Newborn Health",
    short: "MNH",
    description:
      "Comprehensive obstetric and neonatal nursing care across antepartum, intrapartum, newborn, and postpartum periods.",
    banks: [
      {
        id: "antepartum",
        title: "Antepartum",
        description:
          "Prenatal care, physiological changes of pregnancy, and antepartum complications.",
        questions: [],
      },
      {
        id: "labor-delivery",
        title: "Labor / Delivery",
        description:
          "Stages of labor, fetal monitoring, pain management, and intrapartum complications.",
        questions: [],
      },
      {
        id: "newborn",
        title: "Newborn",
        description: "Immediate newborn assessment, thermoregulation, feeding, and neonatal care.",
        questions: [],
      },
      {
        id: "post-partum",
        title: "Post Partum",
        description:
          "Postpartum physiological adaptation, hemorrhage prevention, and maternal teaching.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-child-health",
    track: "nclex",
    name: "Child Health",
    short: "PEDS",
    description:
      "Pediatric nursing care across body systems, infectious diseases, nutrition, and growth and development.",
    banks: [
      {
        id: "child-cardio-resp",
        title:
          "Cardiovascular / Hematological / Oncological / Immune / Integumentary / Respiratory",
        description:
          "Pediatric cardiopulmonary, hematologic, oncologic, immune, and skin conditions.",
        questions: [],
      },
      {
        id: "child-neuro-renal",
        title: "Neurologic / Musculoskeletal / Endocrine / Visual / Auditory / Urinary / Renal",
        description:
          "Pediatric neurologic, musculoskeletal, endocrine, sensory, and renal/urinary disorders.",
        questions: [],
      },
      {
        id: "child-gi-infectious",
        title: "GI / Nutrition / Infectious Disease",
        description:
          "Pediatric gastrointestinal disorders, nutritional needs, and communicable diseases.",
        questions: [],
      },
      {
        id: "growth-and-development",
        title: "Growth and Development",
        description: "Developmental milestones, immunizations, and age-appropriate pediatric care.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-adult-health",
    track: "nclex",
    name: "Adult Health",
    short: "ADULT",
    description:
      "Medical-surgical nursing management of acute and chronic adult conditions across all body systems.",
    banks: [
      {
        id: "adult-cardiovascular",
        title: "Cardiovascular",
        description: "Heart failure, dysrhythmias, CAD, hypertension, and vascular disorders.",
        questions: [],
      },
      {
        id: "adult-neurologic",
        title: "Neurologic",
        description:
          "Stroke, seizures, increased ICP, spinal cord injury, and neurodegenerative disorders.",
        questions: [],
      },
      {
        id: "adult-gi-nutrition",
        title: "Gastrointestinal / Nutrition",
        description:
          "GI bleeding, liver/pancreatic disorders, bowel disease, and enteral/parenteral nutrition.",
        questions: [],
      },
      {
        id: "adult-urinary-renal",
        title: "Urinary / Renal / Infectious Disease",
        description: "AKI, CKD, dialysis, urinary tract disorders, and systemic infections.",
        questions: [],
      },
      {
        id: "adult-endocrine",
        title: "Endocrine",
        description: "Diabetes mellitus, thyroid, parathyroid, adrenal, and pituitary disorders.",
        questions: [],
      },
      {
        id: "adult-heme-onc",
        title: "Hematological / Oncological / Integumentary / Immune",
        description:
          "Anemias, clotting disorders, cancer care, burns/wounds, and immune conditions.",
        questions: [],
      },
      {
        id: "adult-musculoskeletal",
        title: "Musculoskeletal / Integumentary",
        description: "Fractures, joint arthroplasty, traction, osteoporosis, and skin integrity.",
        questions: [],
      },
      {
        id: "adult-repro-sensory",
        title: "Reproductive / Visual / Auditory",
        description: "Adult reproductive health, glaucoma, cataracts, and sensory impairments.",
        questions: [],
      },
      {
        id: "adult-respiratory",
        title: "Respiratory",
        description: "COPD, asthma, pneumonia, ARDS, chest tubes, and respiratory failure.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-critical-care",
    track: "nclex",
    name: "Critical Care",
    short: "CC",
    description:
      "High-acuity critical care concepts including shock, mechanical ventilation, hemodynamic monitoring, and emergencies.",
    banks: [
      {
        id: "critical-care-concepts",
        title: "Critical Care Concepts",
        description:
          "Shock states, sepsis, ABGs, hemodynamic monitoring, and emergency interventions.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-pharmacology",
    track: "nclex",
    name: "Pharmacology",
    short: "PHARMA",
    description:
      "Drug classifications, mechanisms, adverse effects, contraindications, and nursing monitoring across body systems.",
    banks: [
      {
        id: "pharma-analgesics-infectious",
        title: "Analgesics / Infectious Disease",
        description: "Opioids, NSAIDs, acetaminophen, antibiotics, antivirals, and antifungals.",
        questions: [],
      },
      {
        id: "pharma-cardio-integumentary",
        title: "Cardiovascular / Integumentary",
        description:
          "Antihypertensives, antiarrhythmics, anticoagulants, diuretics, and topical agents.",
        questions: [],
      },
      {
        id: "pharma-endocrine-resp",
        title: "Endocrine / Hematological / Oncological / Immune / Respiratory",
        description:
          "Insulins, thyroid meds, chemotherapy, immunosuppressants, and bronchodilators.",
        questions: [],
      },
      {
        id: "pharma-ms-gi-neuro",
        title: "Musculoskeletal / Gastrointestinal / Nutrition / Urinary / Renal / Neurologic",
        description:
          "Anticonvulsants, GI protectants, laxatives, muscle relaxants, and renal drugs.",
        questions: [],
      },
      {
        id: "pharma-psych-maternity",
        title: "Psych / Repro / Maternity / Newborn / Visual / Auditory",
        description:
          "Psychotropics, uterotonics, tocolytics, ophthalmic/otic drugs, and reproductive agents.",
        questions: [],
      },
    ],
  },
  {
    id: "nclex-mental-health",
    track: "nclex",
    name: "Mental Health",
    short: "MH",
    description:
      "Psychiatric nursing, therapeutic communication, crisis intervention, mood/thought disorders, and substance use.",
    banks: [
      {
        id: "mental-health-concepts",
        title: "Mental Health Concepts",
        description:
          "Therapeutic communication, defense mechanisms, psychiatric disorders, and safety.",
        questions: [],
      },
    ],
  },
];
