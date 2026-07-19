# Free Resume Review → Purchase Email Sequence
**Sequence:** 3 emails over 7 days  
**Trigger:** User uploads a resume for free review / uses the free resume review lead magnet  
**Goal:** Convert free review user → resume purchase ($29–$49)  
**Merge tags available:** `{{first_name}}`, `{{role}}`, `{{state}}`, `{{state_regulatory_body}}`, `{{ats_score}}`, `{{missing_keywords}}`

---

## Email 1: We Reviewed Your Resume — Here's Your Feedback
**Send:** Immediately after review is complete (Day 0)  
**Subject:** {{first_name}}, we reviewed your resume — here's what we found

---

Hi {{first_name}},

We ran your resume through our analysis. Here's your quick report:

**ATS Compatibility Score:** {{ats_score}}/100

Your resume scored {{ats_score}} on our ATS compatibility check. Most {{role}} resumes in {{state}} score between 45–65 — but the ones that get interviews typically score 75+.

**What's working:**
- Your experience section is solid — hiring managers will see relevant background.
- You have the core sections most ATS systems look for.

**What needs attention:**
- **{{state}} compliance:** Your resume is missing {{state_regulatory_body}}-specific credential formatting. {{state}} hospitals look for exact terminology from the state registry, and without it, your application may not pass the initial ATS filter.
- **Missing keywords:** Your resume doesn't include several terms that {{state}} healthcare employers commonly search for, including: {{missing_keywords}}.
- **ATS formatting:** Some of your formatting (tables, columns, or graphics) could confuse applicant tracking systems.

**Here's the good news:** These are all fixable. And they're exactly the things our AI resume builder handles automatically.

**[See what a {{state}}-compliant version looks like — free preview →](https://medpathai.ctonew.app/products/resume?preview=true)**

The full version costs $29–$49 (one-time, no subscription) and includes:
- Complete ATS optimization for {{state}} healthcare systems
- {{state_regulatory_body}}-compliant credential formatting
- All missing keywords automatically incorporated
- A professional summary tailored to your role and market
- Clean, ATS-safe formatting that passes every major screening system

Questions about your review? Reply and we'll help.

The MedPath AI Team

---

## Email 2: Here's What Our AI Would Do Differently
**Send:** Day 3  
**Subject:** {{first_name}}, see the difference state compliance makes

---

Hi {{first_name}},

On Tuesday we sent your resume review. Today, we want to show you what the difference actually looks like.

**Generic CNA resume (what most resume builders produce):**

> *"Certified Nursing Assistant with 3 years of experience in long-term care. Skilled in patient care, vital signs, and ADLs. Current BLS certification."*

That's clean and professional. But it's generic — and it won't perform well in a {{state}} hospital ATS.

**State-compliant CNA resume (what MedPath AI builds for {{state}}):**

> *"{{state_regulatory_body}}-certified CNA (License #XX-XXXXXX) with 3+ years of direct patient care experience in a 120-bed skilled nursing facility. Specialized in post-acute rehabilitation, dementia care, and electronic health record documentation (PointClickCare). Demonstrated expertise in fall prevention protocols, infection control per CDC guidelines, and patient-centered ADL assistance. Current AHA BLS Provider. Seeking a CNA position in the {{state}} metro area."*

**The difference:**
- ✅ State registry credentials formatted exactly as {{state_regulatory_body}} expects
- ✅ Specific facility type, bed count, and EHR system (ATS keywords)
- ✅ Measurable scope of practice language
- ✅ Geographic targeting (shows you're local)
- ✅ Professional certifications with issuing body (AHA vs ARC — hospitals care about this)

This is the level of detail that gets you past the ATS and onto a hiring manager's desk.

**[Upgrade to the full {{state}}-compliant resume — $29 →](https://medpathai.ctonew.app/products/resume)**

One-time purchase. No subscription required. Download as PDF, ready to upload anywhere.

The MedPath AI Team

---

## Email 3: Get the Full State-Compliant Resume for $29
**Send:** Day 7  
**Subject:** Last call: your {{state}}-ready {{role}} resume for $29

---

Hi {{first_name}},

Quick recap: a week ago you uploaded your resume for a free review. Here's where things stand:

- Your ATS score: **{{ats_score}}/100**
- Key issue: **Missing {{state}} compliance and keywords**
- What it costs to fix: **$29 — one time, no subscription**

This is the last email we'll send about your review. If you want the full state-compliant resume, now's the time.

**What $29 gets you:**
- A complete {{role}} resume formatted and keyword-optimized for {{state_regulatory_body}} requirements
- ATS-safe formatting that passes screening at every major {{state}} hospital system
- AI-enhanced professional language that reads like a human wrote it — because our AI is trained on what {{state}} hiring managers actually respond to
- Instant PDF download — no waiting, no subscription

**[Get your {{state}}-compliant {{role}} resume →](https://medpathai.ctonew.app/products/resume)**

Or, if you want the full career toolkit:

**[All-Access Bundle — $79 (save up to $42) →](https://medpathai.ctonew.app/products/bundle)**
- Resume ($29–$49 value)
- Interview prep ($19–$39 value)
- Certification study guide ($15–$29 value)
- Career roadmap ($25 value)

Good luck with your search, {{first_name}}. Whether you build with us or on your own, we're rooting for you.

The MedPath AI Team

---

## Sequence Notes for Implementation

- **Trigger timing:** Email 1 sends immediately after the review completes. Emails 2 and 3 send at the same time of day.
- **ATS score:** Dynamically insert the actual score from the review. If below 50, lean into urgency more. If 60–74, frame as "so close — just needs state compliance." If 75+, frame as "good foundation — here's how to make it great."
- **{{missing_keywords}}:** Pull the top 3–5 keywords the resume is missing. Common examples: state credential name, specific EHR systems (Epic, Cerner, PointClickCare, Meditech), specific certifications (BLS, ACLS, PALS), unit types (med-surg, telemetry, ICU, SNF).
- **Stop trigger:** If user purchases any resume product (individual or bundle) during the sequence, immediately stop this flow and transition to a "Thank you / next steps" email.
- **Fallback:** If user doesn't convert by Email 3, move them to a lower-frequency nurture sequence (monthly tips, new feature announcements).
