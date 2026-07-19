# Free Resume Review → Purchase Sequence — ConvertKit Ready
**Visual Automation Name:** `[AUTO] Resume Review → Purchase`  
**Sequence email template prefix:** `[RESUME-REVIEW]`  
**Emails:** 3 | **Duration:** 7 days

---

## ConvertKit Automation Blueprint

```
┌──────────────────────────────────────┐
│ TRIGGER: Tag added                   │
│ Tag: "lead_magnet:resume_reviewed"   │
├──────────────────────────────────────┤
│ CONDITION CHECK: Does subscriber     │
│ have tag "purchased:any"?            │
│ → YES: Exit (don't send)             │
│ → NO: Continue                       │
├──────────────────────────────────────┤
│ ACTION: Add Tag → "flow:resume_review" │
│ DELAY: None (immediate)               │
│ → EMAIL 1: We Reviewed Your Resume   │
├──────────────────────────────────────┤
│ DELAY: 3 days                         │
│ → EMAIL 2: What Our AI Would Change  │
├──────────────────────────────────────┤
│ DELAY: 4 days                         │
│ → EMAIL 3: Get the Full Resume $29   │
├──────────────────────────────────────┤
│ EXIT CONDITIONS:                      │
│ • Tag added: "purchased:resume"       │
│ • Tag added: "purchased:bundle"       │
│ • Tag added: "purchased:any"          │
│ (any exits this sequence immediately) │
└──────────────────────────────────────┘
```

**Tags created by this automation:**
- `flow:resume_review` — applied on entry; removed on exit

---

## Email 1: We Reviewed Your Resume — Here's Your Feedback

**ConvertKit email settings:**
- Subject: `{{ subscriber.first_name }}, we reviewed your resume — here's what we found`
- Preview text: `Your ATS score, what's missing, and how to fix it for {{ subscriber.fields.state }} compliance.`
- From name: `MedPath AI`
- From email: `hello@medpathai.com`

---

Hi {{ subscriber.first_name }},

We ran your resume through our analysis. Here's your quick report:

**ATS Compatibility Score:** {{ subscriber.fields.ats_score }}/100

Your resume scored {{ subscriber.fields.ats_score }} on our ATS compatibility check. Most {{ subscriber.fields.role }} resumes in {{ subscriber.fields.state }} score between 45–65 — but the ones that get interviews typically score 75+.

**What's working:**
- Your experience section is solid — hiring managers will see relevant background.
- You have the core sections most ATS systems look for.

**What needs attention:**
- **{{ subscriber.fields.state }} compliance:** Your resume is missing {{ subscriber.fields.state_regulatory_body }}-specific credential formatting. {{ subscriber.fields.state }} hospitals look for exact terminology from the state registry, and without it, your application may not pass the initial ATS filter.
- **Missing keywords:** Your resume doesn't include several terms that {{ subscriber.fields.state }} healthcare employers commonly search for, including: {{ subscriber.fields.missing_keywords }}.
- **ATS formatting:** Some of your formatting (tables, columns, or graphics) could confuse applicant tracking systems.

**Here's the good news:** These are all fixable. And they're exactly the things our AI resume builder handles automatically.

**[See what a {{ subscriber.fields.state }}-compliant version looks like — free preview →](https://medpathai.ctonew.app/products/resume?preview=true&utm_source=convertkit&utm_medium=email&utm_campaign=resume_review&utm_content=email1)**

The full version costs $29–$49 (one-time, no subscription) and includes:
- Complete ATS optimization for {{ subscriber.fields.state }} healthcare systems
- {{ subscriber.fields.state_regulatory_body }}-compliant credential formatting
- All missing keywords automatically incorporated
- A professional summary tailored to your role and market
- Clean, ATS-safe formatting that passes every major screening platform

Questions about your review? Reply and we'll help.

The MedPath AI Team

---

## Email 2: Here's What Our AI Would Do Differently

**ConvertKit email settings:**
- Subject: `{{ subscriber.first_name }}, see the difference state compliance makes`
- Preview text: `Before-and-after: a generic resume vs. one that actually passes {{ subscriber.fields.state }} hospital ATS screening.`
- Delay after Email 1: 3 days

---

Hi {{ subscriber.first_name }},

On Tuesday we sent your resume review. Today, we want to show you what the difference actually looks like.

**Generic {{ subscriber.fields.role }} resume (what most resume builders produce):**

> *"Certified Nursing Assistant with 3 years of experience in long-term care. Skilled in patient care, vital signs, and ADLs. Current BLS certification."*

That's clean and professional. But it's generic — and it won't perform well in a {{ subscriber.fields.state }} hospital ATS.

**State-compliant {{ subscriber.fields.role }} resume (what MedPath AI builds for {{ subscriber.fields.state }}):**

> *"{{ subscriber.fields.state_regulatory_body }}-certified {{ subscriber.fields.role }} (License #XX-XXXXXX) with 3+ years of direct patient care experience in a 120-bed skilled nursing facility. Specialized in post-acute rehabilitation, dementia care, and electronic health record documentation (PointClickCare). Demonstrated expertise in fall prevention protocols, infection control per CDC guidelines, and patient-centered ADL assistance. Current AHA BLS Provider. Seeking a {{ subscriber.fields.role }} position in the {{ subscriber.fields.state }} metro area."*

**The difference:**
- ✅ State registry credentials formatted exactly as {{ subscriber.fields.state_regulatory_body }} expects
- ✅ Specific facility type, bed count, and EHR system (ATS keywords)
- ✅ Measurable scope of practice language
- ✅ Geographic targeting (shows you're local)
- ✅ Professional certifications with issuing body (AHA vs ARC — hospitals care about this)

This is the level of detail that gets you past the ATS and onto a hiring manager's desk.

**[Upgrade to the full {{ subscriber.fields.state }}-compliant resume — $29 →](https://medpathai.ctonew.app/products/resume?utm_source=convertkit&utm_medium=email&utm_campaign=resume_review&utm_content=email2)**

One-time purchase. No subscription required. Download as PDF, ready to upload anywhere.

The MedPath AI Team

---

## Email 3: Get the Full State-Compliant Resume for $29

**ConvertKit email settings:**
- Subject: `Last call: your {{ subscriber.fields.state }}-ready {{ subscriber.fields.role }} resume for $29`
- Preview text: `Your ATS score was {{ subscriber.fields.ats_score }}. Fix it for $29 — one time, no subscription.`
- Delay after Email 2: 4 days
- **Final email in this sequence.** After this, subscriber returns to nurture flow.

---

Hi {{ subscriber.first_name }},

Quick recap: a week ago you uploaded your resume for a free review. Here's where things stand:

- Your ATS score: **{{ subscriber.fields.ats_score }}/100**
- Key issue: **Missing {{ subscriber.fields.state }} compliance and keywords**
- What it costs to fix: **$29 — one time, no subscription**

This is the last email we'll send about your review. If you want the full state-compliant resume, now's the time.

**What $29 gets you:**
- A complete {{ subscriber.fields.role }} resume formatted and keyword-optimized for {{ subscriber.fields.state_regulatory_body }} requirements
- ATS-safe formatting that passes screening at every major {{ subscriber.fields.state }} hospital system
- AI-enhanced professional language that reads like a human wrote it — because our AI is trained on what {{ subscriber.fields.state }} hiring managers actually respond to
- Instant PDF download — no waiting, no subscription

**[Get your {{ subscriber.fields.state }}-compliant {{ subscriber.fields.role }} resume →](https://medpathai.ctonew.app/products/resume?utm_source=convertkit&utm_medium=email&utm_campaign=resume_review&utm_content=email3)**

Or, if you want the full career toolkit:

**[All-Access Bundle — $79 (save up to $42) →](https://medpathai.ctonew.app/products/bundle?utm_source=convertkit&utm_medium=email&utm_campaign=resume_review&utm_content=email3_bundle)**
- Resume ($29–$49 value)
- Interview prep ($19–$39 value)
- Certification study guide ($15–$29 value)
- Career roadmap ($25 value)

Good luck with your search, {{ subscriber.first_name }}. Whether you build with us or on your own, we're rooting for you.

The MedPath AI Team

---

## Sequence Exit & Post-Sequence Actions

1. **If subscriber purchases resume or bundle:**
   - Remove from this automation immediately
   - Add tags: `purchased:resume` (or `purchased:bundle`) + `purchased:any`
   - Enter post-purchase flow

2. **If subscriber completes all 3 emails without purchasing:**
   - Remove tag: `flow:resume_review`
   - Return to whatever nurture flow they were in before (monthly newsletter, etc.)

3. **Custom field population for personalization:**
   The following fields MUST be populated before this sequence fires (set by the resume review tool via API):
   - `{{ subscriber.fields.ats_score }}` — numeric score from the review
   - `{{ subscriber.fields.missing_keywords }}` — comma-separated list of missing keywords
