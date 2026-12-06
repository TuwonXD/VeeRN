import type { Subject } from "./types";
import { basicCarePracticeTest3 } from "./nclex-basic-care-3";

/**
 * NCLEX-RN subject categories and test banks.
 * Add TestBank entries inside each subject's `banks` array (or import bank modules here).
 */
export const nclexSubjects: Subject[] = [
  {
    id: "nclex-management-of-care",
    track: "nclex",
    name: "Management of Care",
    short: "MOC",
    description:
      "Delegation, prioritization, ethical/legal practice, advocacy, and interdisciplinary coordination.",
    banks: [],
  },
  {
    id: "nclex-safety-infection",
    track: "nclex",
    name: "Safety & Infection Control",
    short: "SIC",
    description:
      "Standard and transmission-based precautions, error prevention, and safe use of equipment.",
    banks: [],
  },
  {
    id: "nclex-health-promotion",
    track: "nclex",
    name: "Health Promotion & Maintenance",
    short: "HPM",
    description:
      "Growth and development across the lifespan, antepartum/intrapartum care, and preventive screening.",
    banks: [],
  },
  {
    id: "nclex-psychosocial",
    track: "nclex",
    name: "Psychosocial Integrity",
    short: "PSI",
    description:
      "Therapeutic communication, crisis intervention, mental health concepts, and coping mechanisms.",
    banks: [],
  },
  {
    id: "nclex-basic-care",
    track: "nclex",
    name: "Basic Care & Comfort",
    short: "BCC",
    description:
      "Mobility, nutrition, elimination, rest, comfort measures, and non-pharmacological pain relief.",
    banks: [basicCarePracticeTest3],
  },
  {
    id: "nclex-pharma",
    track: "nclex",
    name: "Pharmacological & Parenteral Therapies",
    short: "PPT",
    description:
      "Medication administration, dosage calculations, IV therapy, blood products, and adverse effects.",
    banks: [],
  },
  {
    id: "nclex-risk-potential",
    track: "nclex",
    name: "Reduction of Risk Potential",
    short: "RRP",
    description:
      "Diagnostic tests, lab value interpretation, perioperative care, and monitoring for complications.",
    banks: [],
  },
  {
    id: "nclex-physiological",
    track: "nclex",
    name: "Physiological Adaptation",
    short: "PHA",
    description:
      "Acute and chronic illnesses, fluid and electrolyte imbalances, medical emergencies, and pathophysiology.",
    banks: [],
  },
];
