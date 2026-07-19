import OpenAI from "openai";
import type { ResumeData } from "~/types/resume";
import { getStateComplianceNote } from "~/types/resume";

function getClient(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY;
  if (!key || key === "sk-placeholder") return null;
  return new OpenAI({ apiKey: key });
}

export async function generateResumeHTML(data: ResumeData): Promise<string | null> {
  const openai = getClient();
  if (!openai) return null;

  const complianceNote = getStateComplianceNote(data.targetState, data.targetRole);

  const prompt = `You are an expert healthcare resume writer specializing in ATS-optimized, state-compliant resumes. Generate a professional HTML resume based on the following data.

## OUTPUT FORMAT
Return ONLY valid HTML (no markdown, no code fences). Use a clean, professional layout with these sections:
- Header: Full name, target role, city/state, email, phone
- Professional Summary (write a compelling 2-3 sentence summary)
- Work Experience (with bullet points using action verbs, quantified achievements)
- Education
- Certifications & Licenses
- Skills

## STYLING
- Use semantic HTML (no inline CSS classes)
- Use a serif font style for headings
- Use #1a1a1a for text, #4f46e5 for section headings
- Bullet points should use "•" character
- Keep it ATS-friendly (no tables, no columns, no graphics)

## STATE COMPLIANCE
${complianceNote}

## RESUME DATA
**Target Role:** ${data.targetRoleName}
**Target State:** ${data.targetState}

**Personal Info:**
- Name: ${data.personalInfo.fullName || "N/A"}
- Email: ${data.personalInfo.email || "N/A"}
- Phone: ${data.personalInfo.phone || "N/A"}
- Location: ${[data.personalInfo.city, data.personalInfo.state].filter(Boolean).join(", ") || "N/A"}
${data.personalInfo.linkedin ? `- LinkedIn: ${data.personalInfo.linkedin}` : ""}

**Professional Summary (user-provided):**
${data.professionalSummary || "Write a professional summary based on the experience below."}

**Work History:**
${data.workHistory.map((j) => `- ${j.title} at ${j.employer} (${j.startDate} – ${j.current ? "Present" : j.endDate})\n  Location: ${j.location}\n  Duties: ${j.duties || "Provide direct patient care and clinical support"}`).join("\n\n") || "No work history provided."}

**Education:**
${data.education.map((e) => `- ${e.degree}${e.field ? ` in ${e.field}` : ""} from ${e.institution} (${e.graduationYear})`).join("\n") || "No education provided."}

**Certifications:**
${data.certifications.map((c) => `- ${c.name} (${c.issuer}${c.number ? `, #${c.number}` : ""}${c.expirationDate ? `, Expires: ${c.expirationDate}` : ""})`).join("\n") || "No certifications provided."}

**Skills:**
${data.skills.join(", ") || "Clinical skills, patient care, EHR/EMR proficiency"}

## INSTRUCTIONS
1. Enhance and professionalize all descriptions — use strong action verbs, quantify achievements where data suggests it
2. Ensure the resume would pass ATS screening for a ${data.targetRoleName} position
3. Include state-specific compliance language naturally (e.g., license numbers, board references)
4. Keep the output to 1-2 pages worth of content
5. Write the professional summary to be compelling and keyword-rich for healthcare recruiters
6. IMPORTANT: Return raw HTML only — no markdown backticks, no explanations`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a healthcare resume expert. You ONLY return valid HTML. Never use markdown code fences." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    let html = response.choices[0]?.message?.content?.trim() || "";
    // Strip markdown code fences if present
    html = html.replace(/^```html?\s*/i, "").replace(/\s*```$/i, "");
    return html || null;
  } catch (err) {
    console.error("OpenAI generation failed:", err);
    return null;
  }
}
