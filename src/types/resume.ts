export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  linkedin?: string;
}

export interface WorkEntry {
  id: string;
  title: string;
  employer: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  duties: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  graduationYear: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  number: string;
  expirationDate: string;
}

export interface ResumeData {
  targetRole: string;
  targetRoleName: string;
  targetState: string;
  personalInfo: PersonalInfo;
  workHistory: WorkEntry[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  skills: string[];
  professionalSummary: string;
}

export const EMPTY_RESUME: ResumeData = {
  targetRole: "",
  targetRoleName: "",
  targetState: "",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    linkedin: "",
  },
  workHistory: [],
  education: [],
  certifications: [],
  skills: [],
  professionalSummary: "",
};

export type FormStep = 0 | 1 | 2 | 3 | 4 | 5;

export const STEP_LABELS: Record<FormStep, string> = {
  0: "Role & State",
  1: "Personal Info",
  2: "Work History",
  3: "Education",
  4: "Certifications & Skills",
  5: "Preview & Purchase",
};

export const TOTAL_STEPS = 6;

// Healthcare roles for the dropdown
export const HEALTHCARE_ROLES: { slug: string; name: string; category: string }[] = [
  // Clinical
  { slug: "cna", name: "Certified Nursing Assistant (CNA)", category: "Clinical" },
  { slug: "registered-nurse", name: "Registered Nurse (RN)", category: "Clinical" },
  { slug: "licensed-practical-nurse", name: "Licensed Practical Nurse (LPN/LVN)", category: "Clinical" },
  { slug: "clinical-medical-assistant", name: "Clinical Medical Assistant (CMA)", category: "Clinical" },
  { slug: "certified-clinical-medical-assistant", name: "Certified Clinical Medical Assistant (CCMA)", category: "Clinical" },
  { slug: "phlebotomist", name: "Phlebotomy Technician", category: "Clinical" },
  { slug: "surgical-technologist", name: "Surgical Technologist", category: "Clinical" },
  { slug: "radiologic-technologist", name: "Radiologic Technologist", category: "Clinical" },
  { slug: "respiratory-therapist", name: "Respiratory Therapist", category: "Clinical" },
  { slug: "physical-therapist-assistant", name: "Physical Therapist Assistant (PTA)", category: "Clinical" },
  // Administrative
  { slug: "medical-assistant-admin", name: "Medical Administrative Assistant (CMAA)", category: "Administrative" },
  { slug: "medical-billing-specialist", name: "Medical Billing & Coding Specialist", category: "Administrative" },
  { slug: "health-information-technician", name: "Health Information Technician", category: "Administrative" },
  { slug: "medical-receptionist", name: "Medical Receptionist", category: "Administrative" },
  // Support
  { slug: "healthcare-security", name: "Healthcare Security Officer", category: "Support" },
  { slug: "patient-transporter", name: "Patient Transporter", category: "Support" },
  { slug: "environmental-services", name: "Environmental Services Technician", category: "Support" },
  { slug: "dietary-aide", name: "Dietary Aide", category: "Support" },
];

// US states
export const US_STATES: { code: string; name: string }[] = [
  { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" }, { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" }, { code: "CA", name: "California" }, { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" }, { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" }, { code: "HI", name: "Hawaii" }, { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" }, { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" }, { code: "KY", name: "Kentucky" }, { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" }, { code: "MD", name: "Maryland" }, { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" }, { code: "MN", name: "Minnesota" }, { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" }, { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" }, { code: "NH", name: "New Hampshire" }, { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" }, { code: "NY", name: "New York" }, { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" }, { code: "OH", name: "Ohio" }, { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" }, { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" }, { code: "SD", name: "South Dakota" }, { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" }, { code: "UT", name: "Utah" }, { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" }, { code: "WA", name: "Washington" }, { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" },
];

export function generateId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
}

// State-specific compliance notes (seed data — will be replaced by DB queries later)
export function getStateComplianceNote(state: string, role: string): string {
  const notes: Record<string, Record<string, string>> = {
    CA: {
      cna: "California requires CNA certification through CDPH. Include your Nurse Aide Registry number. Background check clearance is mandatory.",
      "registered-nurse": "California BRN RN License required. CA is not an NLC state — include your CA RN license number explicitly. 30 hours CE every 2 years.",
    },
    TX: {
      cna: "Texas HHS CNA certification required. Include your Texas Nurse Aide Registry number.",
      "registered-nurse": "Texas BON RN License. TX is an NLC compact state — note your multistate license if applicable. Jurisprudence exam completion should be noted.",
    },
    FL: {
      cna: "Florida Board of Nursing CNA certification. Include your Florida CNA Registry number. Level 2 background check required.",
      "registered-nurse": "Florida BON RN License. FL is an NLC state. FL-specific CE: 2 hrs laws/rules, 2 hrs human trafficking, 2 hrs domestic violence (initial renewal).",
    },
    NY: {
      cna: "New York State DOH CNA certification. Must renew every 24 months with proof of employment. Include NYS Nurse Aide Registry number.",
      "registered-nurse": "New York State BON RN License. NY is NOT an NLC state. Include infection control coursework (3 hrs every 4 years). Child abuse identification course required for initial licensure.",
    },
  };

  return notes[state]?.[role] ?? "Include all active state licenses and certifications relevant to this role. Verify your state board's current requirements before applying.";
}
