/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useRef } from "react";
import { Navbar } from "~/components/Navbar";
import { ResumePreview } from "~/components/ResumePreview";
import { aiGenerateResume } from "~/lib/ai-server";
import { saveResumePDF } from "~/lib/resume-server";
import { useAuth } from "~/lib/useAuth";
import { PAYMENT_LINKS } from "~/lib/payment-links";
import { trackPurchaseClick, trackResumeComplete } from "~/lib/tracking";
import type { FormStep, ResumeData, WorkEntry, EducationEntry, CertificationEntry } from "~/types/resume";
import {
  EMPTY_RESUME, STEP_LABELS, TOTAL_STEPS,
  HEALTHCARE_ROLES, US_STATES, generateId, getStateComplianceNote,
} from "~/types/resume";

export const Route = createFileRoute("/products/resume")({
  component: ResumeBuilder,
});

function ResumeBuilder() {
  const [step, setStep] = useState<FormStep>(0);
  const [data, setData] = useState<ResumeData>({ ...EMPTY_RESUME });
  const [complianceNote, setComplianceNote] = useState("");

  const update = (patch: Partial<ResumeData>) => setData((d) => ({ ...d, ...patch }));

  const nextStep = () => {
    if (step === 0 && data.targetRole && data.targetState) {
      setComplianceNote(getStateComplianceNote(data.targetState, data.targetRole));
    }
    if (step < 5) setStep((s) => (s + 1) as FormStep);
  };
  const prevStep = () => { if (step > 0) setStep((s) => (s - 1) as FormStep); };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Build Your Resume</h1>
            <p className="mt-1 text-gray-600">Role-specific, state-compliant, ATS-optimized — tailored to your healthcare career.</p>
          </div>

          {/* Step indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {Array.from({ length: TOTAL_STEPS }, (_, i) => i as FormStep).map((s) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <button
                    onClick={() => s <= step && setStep(s)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      s < step
                        ? "bg-indigo-600 text-white"
                        : s === step
                          ? "bg-indigo-600 text-white ring-4 ring-indigo-100"
                          : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {s < step ? "✓" : s + 1}
                  </button>
                  {s < TOTAL_STEPS - 1 && (
                    <div className={`mx-1 h-0.5 flex-1 ${s < step ? "bg-indigo-600" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-2 text-center text-sm font-medium text-indigo-600">
              Step {step + 1}: {STEP_LABELS[step]}
            </p>
          </div>

          {/* Form content */}
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            {step === 0 && <StepRoleState data={data} update={update} />}
            {step === 1 && <StepPersonalInfo data={data} update={update} />}
            {step === 2 && <StepWorkHistory data={data} update={update} />}
            {step === 3 && <StepEducation data={data} update={update} />}
            {step === 4 && <StepCertificationsSkills data={data} update={update} complianceNote={complianceNote} />}
            {step === 5 && <StepPreview data={data} complianceNote={complianceNote} />}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={step === 0}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              ← Back
            </button>
            {step < 5 ? (
              <button
                onClick={nextStep}
                className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm"
              >
                Continue →
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

// ── Step 0: Role & State ─────────────────────────────────────
function StepRoleState({ data, update }: { data: ResumeData; update: (p: Partial<ResumeData>) => void }) {
  const categories = [...new Set(HEALTHCARE_ROLES.map((r) => r.category))];
  const role = HEALTHCARE_ROLES.find((r) => r.slug === data.targetRole);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">What role are you targeting?</h2>
        <p className="text-sm text-gray-500 mt-1">We'll tailor your resume to this role's requirements.</p>
      </div>

      {categories.map((cat) => (
        <div key={cat}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">{cat}</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {HEALTHCARE_ROLES.filter((r) => r.category === cat).map((r) => (
              <button
                key={r.slug}
                onClick={() => update({ targetRole: r.slug, targetRoleName: r.name })}
                className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  data.targetRole === r.slug
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600"
                    : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="border-t pt-6">
        <h2 className="text-lg font-semibold text-gray-900">Which state are you licensed/working in?</h2>
        <p className="text-sm text-gray-500 mt-1">We include state-specific compliance notes for your resume.</p>
        <select
          value={data.targetState}
          onChange={(e) => update({ targetState: e.target.value, personalInfo: { ...data.personalInfo, state: e.target.value } })}
          className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none sm:w-64"
        >
          <option value="">Select your state...</option>
          {US_STATES.map((s) => (
            <option key={s.code} value={s.code}>{s.name}</option>
          ))}
        </select>
      </div>

      {role && data.targetState && (
        <div className="rounded-lg bg-indigo-50 p-4 text-sm text-indigo-800">
          <strong>{role.name}</strong> in <strong>{US_STATES.find((s) => s.code === data.targetState)?.name}</strong> —{" "}
          {getStateComplianceNote(data.targetState, data.targetRole).slice(0, 120)}...
        </div>
      )}
    </div>
  );
}

// ── Step 1: Personal Info ────────────────────────────────────
function StepPersonalInfo({ data, update }: { data: ResumeData; update: (p: Partial<ResumeData>) => void }) {
  const p = data.personalInfo;
  const set = (f: Partial<ResumeData["personalInfo"]>) => update({ personalInfo: { ...p, ...f } });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
        <p className="text-sm text-gray-500 mt-1">This appears at the top of your resume.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" value={p.fullName} onChange={(v) => set({ fullName: v })} required placeholder="Jane Smith" />
        <Field label="Email" value={p.email} onChange={(v) => set({ email: v })} type="email" required placeholder="jane@example.com" />
        <Field label="Phone" value={p.phone} onChange={(v) => set({ phone: v })} type="tel" placeholder="(555) 123-4567" />
        <Field label="City" value={p.city} onChange={(v) => set({ city: v })} placeholder="Los Angeles" />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <select
            value={p.state}
            onChange={(e) => set({ state: e.target.value })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
          >
            <option value="">Select state...</option>
            {US_STATES.map((s) => (<option key={s.code} value={s.code}>{s.name}</option>))}
          </select>
        </div>
        <Field label="LinkedIn URL (optional)" value={p.linkedin || ""} onChange={(v) => set({ linkedin: v })} placeholder="linkedin.com/in/..." />
      </div>
    </div>
  );
}

// ── Step 2: Work History ─────────────────────────────────────
function StepWorkHistory({ data, update }: { data: ResumeData; update: (p: Partial<ResumeData>) => void }) {
  const add = () => {
    update({
      workHistory: [...data.workHistory, {
        id: generateId(), title: "", employer: "", location: "",
        startDate: "", endDate: "", current: false, duties: "",
      }],
    });
  };

  const updateEntry = (id: string, patch: Partial<WorkEntry>) => {
    update({ workHistory: data.workHistory.map((e) => (e.id === id ? { ...e, ...patch } : e)) });
  };

  const remove = (id: string) => {
    update({ workHistory: data.workHistory.filter((e) => e.id !== id) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Work History</h2>
          <p className="text-sm text-gray-500 mt-1">Add your relevant positions — most recent first.</p>
        </div>
        <button onClick={add} className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors">
          + Add Position
        </button>
      </div>

      {data.workHistory.length === 0 && (
        <div className="rounded-lg border-2 border-dashed border-gray-300 py-12 text-center text-gray-400">
          <p>No work history added yet. Click "Add Position" to get started.</p>
        </div>
      )}

      {data.workHistory.map((entry, idx) => (
        <div key={entry.id} className="rounded-lg border border-gray-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Position {idx + 1}</span>
            <button onClick={() => remove(entry.id)} className="text-xs text-red-500 hover:text-red-700">Remove</button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Job Title" value={entry.title} onChange={(v) => updateEntry(entry.id, { title: v })} placeholder="Registered Nurse" />
            <Field label="Employer" value={entry.employer} onChange={(v) => updateEntry(entry.id, { employer: v })} placeholder="County General Hospital" />
            <Field label="Location" value={entry.location} onChange={(v) => updateEntry(entry.id, { location: v })} placeholder="Los Angeles, CA" />
            <div className="flex gap-2">
              <Field label="Start Date" value={entry.startDate} onChange={(v) => updateEntry(entry.id, { startDate: v })} placeholder="Jan 2020" className="flex-1" />
              {!entry.current && (
                <Field label="End Date" value={entry.endDate} onChange={(v) => updateEntry(entry.id, { endDate: v })} placeholder="Dec 2023" className="flex-1" />
              )}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(e) => updateEntry(entry.id, { current: e.target.checked })}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            I currently work here
          </label>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Key Duties & Achievements</label>
            <textarea
              value={entry.duties}
              onChange={(e) => updateEntry(entry.id, { duties: e.target.value })}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
              placeholder="• Provided direct patient care to 30+ patients per shift&#10;• Maintained accurate EHR documentation&#10;• Trained 5 new CNAs on unit protocols"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Step 3: Education ────────────────────────────────────────
function StepEducation({ data, update }: { data: ResumeData; update: (p: Partial<ResumeData>) => void }) {
  const add = () => {
    update({
      education: [...data.education, {
        id: generateId(), institution: "", degree: "", field: "", graduationYear: "",
      }],
    });
  };
  const updateEntry = (id: string, patch: Partial<EducationEntry>) => {
    update({ education: data.education.map((e) => (e.id === id ? { ...e, ...patch } : e)) });
  };
  const remove = (id: string) => {
    update({ education: data.education.filter((e) => e.id !== id) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Education</h2>
          <p className="text-sm text-gray-500 mt-1">Add your degrees, diplomas, and training programs.</p>
        </div>
        <button onClick={add} className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors">
          + Add Education
        </button>
      </div>

      {data.education.length === 0 && (
        <div className="rounded-lg border-2 border-dashed border-gray-300 py-12 text-center text-gray-400">
          <p>No education added yet. Click "Add Education" to get started.</p>
        </div>
      )}

      {data.education.map((entry, idx) => (
        <div key={entry.id} className="rounded-lg border border-gray-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Education {idx + 1}</span>
            <button onClick={() => remove(entry.id)} className="text-xs text-red-500 hover:text-red-700">Remove</button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Institution" value={entry.institution} onChange={(v) => updateEntry(entry.id, { institution: v })} placeholder="University of California" />
            <Field label="Degree" value={entry.degree} onChange={(v) => updateEntry(entry.id, { degree: v })} placeholder="Associate of Science in Nursing" />
            <Field label="Field of Study" value={entry.field} onChange={(v) => updateEntry(entry.id, { field: v })} placeholder="Nursing" />
            <Field label="Year" value={entry.graduationYear} onChange={(v) => updateEntry(entry.id, { graduationYear: v })} placeholder="2020" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Step 4: Certifications & Skills ──────────────────────────
function StepCertificationsSkills({
  data, update, complianceNote,
}: { data: ResumeData; update: (p: Partial<ResumeData>) => void; complianceNote: string }) {
  const addCert = () => {
    update({
      certifications: [...data.certifications, {
        id: generateId(), name: "", issuer: "", number: "", expirationDate: "",
      }],
    });
  };
  const updateCert = (id: string, patch: Partial<CertificationEntry>) => {
    update({ certifications: data.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  };
  const removeCert = (id: string) => {
    update({ certifications: data.certifications.filter((c) => c.id !== id) });
  };

  const [skillInput, setSkillInput] = useState("");
  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !data.skills.includes(s)) {
      update({ skills: [...data.skills, s] });
    }
    setSkillInput("");
  };

  return (
    <div className="space-y-8">
      {/* Certifications */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Certifications & Licenses</h2>
            <p className="text-sm text-gray-500 mt-1">Include all active healthcare certifications and state licenses.</p>
          </div>
          <button onClick={addCert} className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors">
            + Add Certification
          </button>
        </div>

        {complianceNote && (
          <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
            <strong>State Note:</strong> {complianceNote}
          </div>
        )}

        {data.certifications.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-gray-300 py-8 text-center text-gray-400">
            <p>No certifications added yet.</p>
          </div>
        )}

        {data.certifications.map((cert, idx) => (
          <div key={cert.id} className="rounded-lg border border-gray-200 p-4 space-y-3 mb-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">Certification {idx + 1}</span>
              <button onClick={() => removeCert(cert.id)} className="text-xs text-red-500 hover:text-red-700">Remove</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" value={cert.name} onChange={(v) => updateCert(cert.id, { name: v })} placeholder="CNA Certification" />
              <Field label="Issuing Body" value={cert.issuer} onChange={(v) => updateCert(cert.id, { issuer: v })} placeholder="CDPH" />
              <Field label="License/Cert Number" value={cert.number} onChange={(v) => updateCert(cert.id, { number: v })} placeholder="CNA-123456" />
              <Field label="Expiration Date" value={cert.expirationDate} onChange={(v) => updateCert(cert.id, { expirationDate: v })} placeholder="Dec 2026" />
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="border-t pt-6">
        <h2 className="text-lg font-semibold text-gray-900">Skills & Competencies</h2>
        <p className="text-sm text-gray-500 mt-1">Add relevant clinical, administrative, and soft skills.</p>
        <div className="mt-3 flex gap-2">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
            placeholder="e.g. Patient Care, EHR/EMR, Phlebotomy, BLS Certified..."
          />
          <button onClick={addSkill} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors">
            Add
          </button>
        </div>
        {data.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                {skill}
                <button onClick={() => update({ skills: data.skills.filter((s) => s !== skill) })} className="text-gray-400 hover:text-red-500">&times;</button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Professional Summary */}
      <div className="border-t pt-6">
        <h2 className="text-lg font-semibold text-gray-900">Professional Summary</h2>
        <p className="text-sm text-gray-500 mt-1">A brief 2–3 sentence overview of your experience and goals.</p>
        <textarea
          value={data.professionalSummary}
          onChange={(e) => update({ professionalSummary: e.target.value })}
          rows={3}
          className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
          placeholder={`Dedicated ${data.targetRoleName || "healthcare professional"} with X years of experience in...`}
        />
      </div>
    </div>
  );
}

// ── Step 5: Preview & Purchase ───────────────────────────────
function StepPreview({ data, complianceNote }: { data: ResumeData; complianceNote: string }) {
  const { user } = useAuth();
  const [aiHtml, setAiHtml] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [purchasing, setPurchasing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const aiContentRef = useRef<HTMLDivElement>(null);
  const basicRef = useRef<HTMLDivElement>(null);

  const handleGenerate = useCallback(async () => {
    setAiLoading(true);
    setAiError("");
    try {
      const result = await aiGenerateResume({ data: { resumeData: data } });
      setAiHtml(result.html);
    } catch (err: any) {
      setAiError(err.message || "AI generation failed. Please try again.");
    } finally {
      setAiLoading(false);
    }
  }, [data]);

  const handleDownloadPDF = useCallback(async () => {
    setDownloading(true);
    try {
      const jsPDF = (await import("jspdf")).default;
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

      // Build meaningful filename
      const roleLabel = HEALTHCARE_ROLES.find((r) => r.value === data.targetRole)?.label || data.targetRole || "";
      const roleAbbr = roleLabel.replace(/\s+/g, "-").toLowerCase();
      const stateAbbr = (data.targetState || "").toUpperCase();
      const name = `${data.firstName || ""}${data.lastName ? "_" + data.lastName : ""}`;
      const filename = `Resume_${name}_${roleAbbr}_${stateAbbr}.pdf`.replace(/_+/g, "_").replace(/^_|_$/g, "");

      if (aiHtml && aiContentRef.current) {
        // Convert AI-generated HTML to PDF
        await doc.html(aiContentRef.current.innerHTML, {
          callback: async (pdfDoc) => {
            const pdfBase64 = pdfDoc.output("datauristring").split(",")[1];
            const resumeId = generateId();
            if (user) {
              try {
                await saveResumePDF({ data: { pdfBase64, userId: user.id, resumeId } });
              } catch {}
            }
            pdfDoc.save(filename);
          },
          margin: [10, 10, 10, 10],
          x: 10,
          y: 10,
          width: 190,
          windowWidth: 794,
        });
      } else if (basicRef.current) {
        // Convert basic ResumePreview HTML to PDF
        await doc.html(basicRef.current.innerHTML, {
          callback: async (pdfDoc) => {
            const pdfBase64 = pdfDoc.output("datauristring").split(",")[1];
            const resumeId = generateId();
            if (user) {
              try {
                await saveResumePDF({ data: { pdfBase64, userId: user.id, resumeId } });
              } catch {}
            }
            pdfDoc.save(filename);
          },
          margin: [10, 10, 10, 10],
          x: 10,
          y: 10,
          width: 190,
          windowWidth: 794,
        });
      }
    } catch (err: any) {
      setAiError(err.message || "PDF generation failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  }, [aiHtml, data, user]);

  const handlePurchase = useCallback(() => {
    const productKey = data.targetRole === "registered-nurse" || data.targetRole === "licensed-practical-nurse" ? "resume_49" : "resume_29";
    trackPurchaseClick(productKey);
    window.location.href = PAYMENT_LINKS[productKey];
  }, [data.targetRole]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Preview Your Resume</h2>
        <p className="text-sm text-gray-500 mt-1">
          {aiHtml
            ? "AI-enhanced resume generated. Review it below before purchasing."
            : "Click \"Generate with AI\" to enhance your resume, or review the basic preview below."}
        </p>
      </div>

      {/* AI Generation button */}
      {!aiHtml && (
        <div className="rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">AI-Powered Enhancement</h3>
          <p className="mt-1 text-sm text-gray-600">
            Let our AI enhance your resume with professional language, ATS-optimized formatting, and state-specific compliance.
          </p>
          <button
            onClick={handleGenerate}
            disabled={aiLoading}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition-colors shadow-sm"
          >
            {aiLoading ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                </svg>
                Generate with AI
              </>
            )}
          </button>
          {aiError && (
            <p className="mt-3 text-sm text-red-600">{aiError}</p>
          )}
        </div>
      )}

      {/* AI-generated resume */}
      {aiHtml ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m5 13 4 4L19 7" />
              </svg>
              AI-Enhanced
            </span>
            <button
              onClick={() => { setAiHtml(null); setAiError(""); }}
              className="text-xs text-gray-500 hover:text-red-600 transition-colors"
            >
              Reset to basic preview
            </button>
          </div>
          <div
            ref={aiContentRef}
            className="overflow-hidden rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
            dangerouslySetInnerHTML={{ __html: aiHtml }}
          />
        </div>
      ) : (
        /* Watermarked preview */
        <div ref={basicRef} className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
          <ResumePreview data={data} watermark />
        </div>
      )}

      {/* Purchase CTA */}
      <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-center text-white">
        <h3 className="text-xl font-bold">Ready to Download?</h3>
        <p className="mt-1 text-indigo-100">
          Get your state-compliant, ATS-optimized resume as a PDF — ready to submit.
        </p>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="text-3xl font-extrabold">$29</span>
          <span className="text-indigo-200">–</span>
          <span className="text-3xl font-extrabold">$49</span>
        </div>
        <p className="text-xs text-indigo-200">Price depends on role complexity. Purchase includes one free revision.</p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={handlePurchase}
            disabled={purchasing}
            className="w-full sm:w-auto rounded-lg bg-white px-8 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 disabled:opacity-50 transition-colors shadow-sm"
          >
            {purchasing ? "Processing..." : "Purchase & Download"}
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="w-full sm:w-auto rounded-lg border border-indigo-400 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50 transition-colors"
          >
            {downloading ? "Generating PDF..." : "Download PDF"}
          </button>
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto rounded-lg border border-indigo-400 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Print Preview
          </button>
        </div>
        <p className="mt-3 text-xs text-indigo-200">
          All major payment methods accepted — card, ACH, PayPal, Apple Pay, BNPL, HSA/FSA
        </p>
      </div>

      {/* State compliance note */}
      {complianceNote && (
        <div className="rounded-lg bg-indigo-50 p-4 text-sm text-indigo-800">
          <strong>✓ State-Compliant:</strong> This resume includes guidance for {US_STATES.find((s) => s.code === data.targetState)?.name} {data.targetRoleName} requirements.
        </div>
      )}
    </div>
  );
}

// ── Reusable Field Component ──────────────────────────────────
function Field({
  label, value, onChange, type = "text", placeholder, required, className = "",
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean; className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}
