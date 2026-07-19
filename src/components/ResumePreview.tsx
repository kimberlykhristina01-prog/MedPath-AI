import type { ResumeData } from "~/types/resume";

interface ResumePreviewProps {
  data: ResumeData;
  watermark?: boolean;
}

export function ResumePreview({ data, watermark }: ResumePreviewProps) {
  const { personalInfo, workHistory, education, certifications, skills, professionalSummary, targetRoleName, targetState } = data;

  const stateName = targetState || personalInfo.state;
  const hasContent = personalInfo.fullName || workHistory.length > 0 || education.length > 0;

  return (
    <div className={`relative mx-auto max-w-[800px] bg-white font-serif text-sm leading-relaxed text-gray-900 ${watermark ? "select-none" : ""}`}>
      {/* Watermark overlay */}
      {watermark && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/40 backdrop-blur-[2px]">
          <div className="rotate-[-20deg] text-6xl font-bold text-indigo-300/60 select-none">
            MEDPATH AI PREVIEW
          </div>
        </div>
      )}

      {/* Resume Content */}
      <div className={watermark ? "blur-[3px]" : ""}>
        {/* Header */}
        <div className="border-b-2 border-indigo-600 pb-4 mb-5">
          <h1 className="text-2xl font-bold text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
          <p className="text-base font-semibold text-indigo-700 mt-1">
            {targetRoleName || "Healthcare Professional"}
            {stateName ? ` — ${stateName}` : ""}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.city && <span>{personalInfo.city}{personalInfo.state ? `, ${personalInfo.state}` : ""}</span>}
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          </div>
        </div>

        {/* Professional Summary */}
        {professionalSummary && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-200 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs text-gray-700">{professionalSummary}</p>
          </div>
        )}

        {/* Work History */}
        {workHistory.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-200 pb-1 mb-2">
              Professional Experience
            </h2>
            {workHistory.map((job) => (
              <div key={job.id} className="mb-3">
                <div className="flex items-baseline justify-between flex-wrap gap-x-2">
                  <h3 className="text-sm font-semibold text-gray-900">{job.title}</h3>
                  <span className="text-xs text-gray-500">
                    {job.startDate} — {job.current ? "Present" : job.endDate}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-700">{job.employer}{job.location ? `, ${job.location}` : ""}</p>
                {job.duties && (
                  <p className="mt-1 text-xs text-gray-600 whitespace-pre-line">{job.duties}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-200 pb-1 mb-2">
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-2 flex items-baseline justify-between flex-wrap gap-x-2">
                <div>
                  <span className="text-sm font-semibold text-gray-900">{edu.degree}</span>
                  {edu.field && <span className="text-sm text-gray-700"> in {edu.field}</span>}
                </div>
                <span className="text-xs text-gray-500">{edu.graduationYear}</span>
                {edu.institution && (
                  <p className="text-xs text-gray-600 w-full">{edu.institution}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-200 pb-1 mb-2">
              Certifications & Licenses
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} className="mb-2 flex items-baseline justify-between flex-wrap gap-x-2">
                <span className="text-sm font-semibold text-gray-900">{cert.name}</span>
                <span className="text-xs text-gray-500">{cert.issuer}</span>
                {cert.number && <p className="text-xs text-gray-600 w-full">License/Cert #: {cert.number}{cert.expirationDate ? ` — Expires: ${cert.expirationDate}` : ""}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-200 pb-1 mb-2">
              Skills & Competencies
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, i) => (
                <span key={i} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!hasContent && (
          <div className="py-12 text-center text-gray-400">
            <p className="text-lg">Your resume will appear here</p>
            <p className="text-sm mt-1">Complete the form steps to build your resume</p>
          </div>
        )}
      </div>
    </div>
  );
}
