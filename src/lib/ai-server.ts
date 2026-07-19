import { createServerFn } from "@tanstack/react-start";
import { generateResumeHTML } from "~/lib/ai";
import type { ResumeData } from "~/types/resume";

export const aiGenerateResume = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { resumeData: ResumeData })
  .handler(async ({ data }) => {
    const html = await generateResumeHTML(data.resumeData);
    if (!html) {
      throw new Error("AI generation failed. The API key may not be configured, or the service is temporarily unavailable.");
    }
    return { html };
  });
