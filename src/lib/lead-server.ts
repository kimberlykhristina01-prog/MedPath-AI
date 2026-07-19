/// <reference types="vite/client" />

import { createServerFn } from "@tanstack/react-start";

// ── ConvertKit tag mapping ──────────────────────────────────────
const SOURCE_TAGS: Record<string, string[]> = {
  "state-checklist": ["lead-magnet-checklist"],
  "resume-review": ["lead-magnet-resume-review"],
  "career-quiz": ["lead-magnet-quiz"],
};

export const saveLead = createServerFn({ method: "POST" })
  .validator((data: { email: string; source: string; role?: string; state?: string; name?: string }) => data)
  .handler(async ({ data }) => {
    const { execSync } = await import("node:child_process");
    const id = crypto.randomUUID();
    const now = new Date().toISOString();

    // Always persist to team-db as backup
    execSync(
      `team-db "INSERT OR IGNORE INTO leads (id, email, source, role, state, created_at) VALUES ('${id}', '${data.email.replace(/'/g, "''")}', '${data.source}', '${data.role || ""}', '${data.state || ""}', '${now}')"`,
      { encoding: "utf-8", timeout: 10000, maxBuffer: 10 * 1024 * 1024 }
    );

    // ── Optional ConvertKit integration ──────────────────────────
    const apiKey = process.env.CONVERTKIT_API_KEY;
    const formId = process.env.CONVERTKIT_FORM_ID;

    if (apiKey && formId && apiKey !== "ck_placeholder" && formId !== "0000000") {
      try {
        const tags = SOURCE_TAGS[data.source] || ["lead-magnet-other"];

        // Extract a simple first name from email if none provided
        const firstName = data.name || data.email.split("@")[0] || "";

        const body: Record<string, unknown> = {
          api_key: apiKey,
          email: data.email,
          first_name: firstName,
          fields: {
            role: data.role || "",
            state: data.state || "",
            source: data.source,
          },
        };

        const response = await fetch(
          `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        );

        if (!response.ok) {
          console.error("[ConvertKit] Subscribe failed:", response.status, await response.text());
          return { success: true, convertkit: "error" };
        }

        const result = (await response.json()) as { subscription?: { id: string } };
        const subscriberId = result.subscription?.id;

        // Tag the subscriber if we got a subscriber ID
        if (subscriberId && tags.length > 0) {
          for (const tagName of tags) {
            // Look up or create the tag, then tag the subscriber
            const tagId = await resolveTag(apiKey, tagName);
            if (tagId) {
              await fetch(
                `https://api.convertkit.com/v3/tags/${tagId}/subscribe`,
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ api_key: apiKey, email: data.email }),
                }
              );
            }
          }
        }

        return { success: true, convertkit: "ok" };
      } catch (err) {
        console.error("[ConvertKit] Error:", err);
        return { success: true, convertkit: "error" };
      }
    }

    // No ConvertKit configured — team-db is enough
    return { success: true };
  });

// ── ConvertKit helpers ──────────────────────────────────────────
async function getTags(apiKey: string): Promise<Map<string, string>> {
  // Cache tags in module scope so we only fetch once
  if (_tagCache.size > 0) return _tagCache;

  try {
    const resp = await fetch(
      `https://api.convertkit.com/v3/tags?api_key=${apiKey}`
    );
    if (!resp.ok) return _tagCache;
    const json = (await resp.json()) as { tags?: { id: string; name: string }[] };
    for (const tag of json.tags || []) {
      _tagCache.set(tag.name, tag.id);
    }
  } catch {
    // Tag lookup failed — will try to create on demand
  }
  return _tagCache;
}

async function resolveTag(apiKey: string, tagName: string): Promise<string | null> {
  const tags = await getTags(apiKey);
  if (tags.has(tagName)) return tags.get(tagName)!;

  // Create the tag if it doesn't exist
  try {
    const resp = await fetch("https://api.convertkit.com/v3/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: apiKey, name: tagName }),
    });
    if (resp.ok) {
      const json = (await resp.json()) as { tag?: { id: string } };
      if (json.tag?.id) {
        _tagCache.set(tagName, json.tag.id);
        return json.tag.id;
      }
    }
  } catch {
    // Tag creation failed
  }
  return null;
}

let _tagCache = new Map<string, string>();
