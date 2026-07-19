/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { Navbar } from "~/components/Navbar";
import { PAYMENT_LINKS } from "~/lib/payment-links";
import {
  HEALTHCARE_ROLES, US_STATES, getStateComplianceNote,
} from "~/types/resume";

export const Route = createFileRoute("/products/study-guides")({
  component: StudyGuides,
});

// Certification data mapped to roles
const CERT_MAP: Record<string, { name: string; issuer: string; description: string; priceKey: string; price: number }[]> = {
  cna: [
    { name: "CNA Certification Exam Guide", issuer: "State Nursing Board", description: "Covers all state-mandated CNA competency exam topics including clinical skills, patient care, and safety protocols.", priceKey: "study_guide_29", price: 29 },
    { name: "CNA Skills Checklist Guide", issuer: "State Nursing Board", description: "Focused study guide for the manual skills portion of the CNA exam — step-by-step for all 21+ skills.", priceKey: "study_guide_15", price: 15 },
  ],
  "registered-nurse": [
    { name: "NCLEX-RN Comprehensive Guide", issuer: "NCSBN", description: "Full NCLEX-RN prep covering all four major categories: safe care environment, health promotion, psychosocial, and physiological integrity.", priceKey: "study_guide_29", price: 29 },
    { name: "NCLEX-RN Pharmacology Review", issuer: "NCSBN", description: "Targeted pharmacology study guide — drug classes, calculations, interactions, and administration rights.", priceKey: "study_guide_15", price: 15 },
    { name: "State RN Jurisprudence Guide", issuer: "State BON", description: "State-specific nursing law and rules study guide for the jurisprudence exam (required in TX, other states vary).", priceKey: "study_guide_15", price: 15 },
  ],
  "licensed-practical-nurse": [
    { name: "NCLEX-PN Study Guide", issuer: "NCSBN", description: "Complete NCLEX-PN exam preparation covering coordinated care, safety, health promotion, and basic care.", priceKey: "study_guide_29", price: 29 },
  ],
  phlebotomist: [
    { name: "Phlebotomy Certification Guide", issuer: "ASCP/NHA", description: "Covers venipuncture techniques, specimen handling, safety protocols, and patient interaction for national phlebotomy certification exams.", priceKey: "study_guide_29", price: 29 },
  ],
  "surgical-technologist": [
    { name: "CST Exam Study Guide", issuer: "NBSTSA", description: "Full CST exam preparation — perioperative care, surgical procedures, aseptic technique, and instrumentation.", priceKey: "study_guide_29", price: 29 },
  ],
  "radiologic-technologist": [
    { name: "ARRT Radiography Exam Guide", issuer: "ARRT", description: "Complete radiography certification prep covering image production, procedures, radiation safety, and patient care.", priceKey: "study_guide_29", price: 29 },
  ],
  "respiratory-therapist": [
    { name: "TMC & CSE Exam Prep Bundle", issuer: "NBRC", description: "Combined therapist multiple-choice and clinical simulation exam preparation.", priceKey: "study_guide_29", price: 29 },
  ],
  "clinical-medical-assistant": [
    { name: "CMA (AAMA) Certification Guide", issuer: "AAMA", description: "Covers clinical, administrative, and general competencies for the CMA certification exam.", priceKey: "study_guide_29", price: 29 },
  ],
  "certified-clinical-medical-assistant": [
    { name: "CCMA Exam Study Guide", issuer: "NHA", description: "Complete CCMA exam prep — clinical patient care, pharmacology, medical law, and communication.", priceKey: "study_guide_29", price: 29 },
  ],
  "physical-therapist-assistant": [
    { name: "NPTE-PTA Study Guide", issuer: "FSBPT", description: "Complete PTA licensure exam preparation covering all body systems and therapeutic interventions.", priceKey: "study_guide_29", price: 29 },
  ],
  "medical-billing-specialist": [
    { name: "Medical Billing & Coding Certification Guide", issuer: "AAPC/AHIMA", description: "Covers CPT, ICD-10-CM, HCPCS coding, insurance claims, compliance, and reimbursement.", priceKey: "study_guide_29", price: 29 },
  ],
  "health-information-technician": [
    { name: "RHIT Exam Study Guide", issuer: "AHIMA", description: "Complete RHIT certification prep covering data management, health statistics, compliance, and technology.", priceKey: "study_guide_29", price: 29 },
  ],
  "medical-assistant-admin": [
    { name: "CMAA Exam Guide", issuer: "NHA", description: "Administrative medical assisting certification — scheduling, billing, records, and office management.", priceKey: "study_guide_29", price: 29 },
  ],
};

// Default certifications shown when no role is selected
const defaultCerts = Object.values(CERT_MAP).flat().filter(
  (c, i, arr) => arr.findIndex((x) => x.name === c.name) === i
).slice(0, 6);

function StudyGuides() {
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [error, setError] = useState("");

  const role = HEALTHCARE_ROLES.find((r) => r.slug === selectedRole);
  const certifications = selectedRole ? (CERT_MAP[selectedRole] || []) : defaultCerts;
  const complianceNote = selectedRole && selectedState
    ? getStateComplianceNote(selectedState, selectedRole)
    : "";

  const handlePurchase = useCallback((productKey: string) => {
    window.location.href = PAYMENT_LINKS[productKey];
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-700/10 mb-4">
              Certification Study Guides
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Study Guides for Every Healthcare Certification
            </h1>
            <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
              State-aligned study guides mapped to your exam's specific requirements. Covers CNA, RN,
              phlebotomy, surgical tech, and more — always up to date with your state's regulatory body.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-10 flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="flex-1 w-full sm:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Filter by Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none sm:w-72"
              >
                <option value="">All Healthcare Roles</option>
                {HEALTHCARE_ROLES.map((r) => (
                  <option key={r.slug} value={r.slug}>{r.name}</option>
                ))}
              </select>
            </div>
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Your State (for compliance)</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none sm:w-48"
              >
                <option value="">All States</option>
                {US_STATES.map((s) => (
                  <option key={s.code} value={s.code}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* State compliance note */}
          {complianceNote && (
            <div className="mb-8 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-sm text-amber-800">
                <strong>{role?.name} in {US_STATES.find((s) => s.code === selectedState)?.name}:</strong>{" "}
                {complianceNote}
              </p>
              <p className="mt-1 text-xs text-amber-600">
                Study guides are aligned with these state-specific requirements where applicable.
              </p>
            </div>
          )}

          {/* Study guide cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                      </svg>
                    </div>
                    <span className="text-xl font-extrabold text-emerald-600 whitespace-nowrap">${cert.price}</span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">{cert.name}</h3>
                  <p className="mt-1 text-xs font-medium text-gray-500">Issuing Body: {cert.issuer}</p>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{cert.description}</p>
                </div>
                <div className="border-t border-gray-100 px-6 py-4">
                  <button
                    onClick={() => handlePurchase(cert.priceKey)}
                    disabled={loadingKey === cert.priceKey}
                    className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50 transition-colors shadow-sm"
                  >
                    {loadingKey === cert.priceKey ? (
                      <span className="inline-flex items-center gap-2">
                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Checkout...
                      </span>
                    ) : (
                      <>Buy — ${cert.price}</>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {certifications.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-gray-300 py-16 text-center">
              <p className="text-gray-400">No certification guides available for this role yet. Check back soon!</p>
            </div>
          )}

          {error && (
            <p className="mt-6 text-sm text-red-600 text-center">{error}</p>
          )}

          {/* Bottom note */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              Need a study guide for a certification not listed?{" "}
              <a href="mailto:hello@medpathai.com" className="text-emerald-600 font-medium hover:underline">Contact us</a>{" "}
              — we add new guides regularly.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
