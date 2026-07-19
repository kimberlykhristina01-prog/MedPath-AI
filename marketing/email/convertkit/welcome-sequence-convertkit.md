# Welcome / Onboarding Sequence — ConvertKit Ready
**Visual Automation Name:** `[AUTO] Welcome — New User Onboarding`  
**Sequence email template prefix:** `[WELCOME]`  
**Emails:** 5 | **Duration:** 10 days

---

## ConvertKit Automation Blueprint

```
┌─────────────────────────────────────┐
│ TRIGGER: Subscribes to form         │
│ Form: "Sign Up" or "Create Account" │
├─────────────────────────────────────┤
│ ACTION: Add Tag → "user:new_signup" │
│ DELAY: None (immediate)              │
│ → EMAIL 1: Welcome — Here's What    │
│           You Can Do                 │
├─────────────────────────────────────┤
│ DELAY: 2 days                        │
│ → EMAIL 2: Your State Requirements  │
├─────────────────────────────────────┤
│ DELAY: 2 days                        │
│ → EMAIL 3: Social Proof / Trust     │
├─────────────────────────────────────┤
│ DELAY: 3 days                        │
│ → EMAIL 4: Free Lead Magnet         │
├─────────────────────────────────────┤
│ DELAY: 3 days                        │
│ → EMAIL 5: Purchase CTAs (by role)  │
├─────────────────────────────────────┤
│ EXIT CONDITIONS:                     │
│ • Tag added: "purchased:any"         │
│ • Tag added: "subscriber:active"     │
│ (either exits this sequence)         │
└─────────────────────────────────────┘
```

**Tags created by this automation:**
- `user:new_signup` — applied on entry
- If subscriber clicks any product link, apply: `engaged:product_page`
- If subscriber exits via purchase, they enter post-purchase flow instead

---

## Email 1: Welcome — Here's What You Can Do

**ConvertKit email settings:**
- Subject: `Welcome to MedPath AI, {{ subscriber.first_name }} — your {{ subscriber.fields.state }} career starts here`
- Preview text: `Build a state-compliant resume, prep for interviews, study for exams, and more.`
- From name: `MedPath AI`
- From email: `hello@medpathai.com`

---

Hi {{ subscriber.first_name }},

Welcome to MedPath AI. You just took the first step toward advancing your healthcare career — and we're going to make sure every step after this one is easier.

**Here's what you can do right now:**

→ **Build a state-compliant resume** that actually gets past hospital ATS screening. When you select "{{ subscriber.fields.role }}" and "{{ subscriber.fields.state }}," we automatically format your credentials to match {{ subscriber.fields.state_regulatory_body }} requirements. No other tool does this.

→ **Prep for interviews** with role-specific questions calibrated to what {{ subscriber.fields.state }} hiring managers actually ask. Behavioral, clinical, and state-specific regulatory questions — all with AI feedback.

→ **Study for your certification exam** with guides aligned to your state's certifying body. Not a generic PDF — a guide that knows what {{ subscriber.fields.state }} tests for.

→ **Map out your career path** from where you are to where you want to be, step by step, with your state's exact education, exam, and licensure requirements.

→ **Connect with peers** in our state-based community hubs. {{ subscriber.fields.state }} has its own hub with {{ subscriber.fields.role }}-specific channels where you can network, ask questions, and share advice.

**[Explore all products →](https://medpathai.ctonew.app/products?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email1)**

No rush — we'll be here when you're ready. But if you want to see the difference state-compliant tools make, try the resume builder first. Most new users start there.

Welcome aboard,

The MedPath AI Team

---

## Email 2: Your State Has Specific Requirements

**ConvertKit email settings:**
- Subject: `Did you know {{ subscriber.fields.state }} has unique {{ subscriber.fields.role }} requirements?`
- Preview text: `Most career tools ignore state regulations. We don't. Here's why it matters.`
- Delay after Email 1: 2 days

---

Hi {{ subscriber.first_name }},

Here's something most career tools won't tell you: **your {{ subscriber.fields.role }} credentials mean different things in different states.**

{{ subscriber.fields.state }} has its own licensing board ({{ subscriber.fields.state_regulatory_body }}), its own terminology, its own scope-of-practice rules, and its own preferred credential format. A resume that works in California might get rejected by an ATS in Texas — and vice versa.

That's why we built MedPath AI differently.

When you use our tools, you're not getting a generic template with "{{ subscriber.fields.state }}" swapped into the header. You're getting:

- **Credential formatting** that matches exactly what {{ subscriber.fields.state_regulatory_body }} uses in its registry
- **Keywords and terminology** that {{ subscriber.fields.state }} hospital HR systems look for
- **Continuing education references** aligned with {{ subscriber.fields.state }}'s specific CE hour requirements
- **Scope-of-practice language** that reflects what {{ subscriber.fields.role }}s are legally authorized to do in {{ subscriber.fields.state }}

It's the difference between a resume that looks fine and one that gets you interviewed.

**[Build your {{ subscriber.fields.state }}-compliant {{ subscriber.fields.role }} resume →](https://medpathai.ctonew.app/products/resume?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email2)**

Not in {{ subscriber.fields.state }} anymore or planning to relocate? No problem — you can switch states anytime and your content adapts automatically.

More soon,

The MedPath AI Team

---

## Email 3: Real Healthcare Workers Trust Us

**ConvertKit email settings:**
- Subject: `{{ subscriber.first_name }}, here's why healthcare professionals choose MedPath AI`
- Preview text: `Built for CNAs, RNs, phlebotomists, techs, and every role that keeps healthcare running.`
- Delay after Email 2: 2 days

---

Hi {{ subscriber.first_name }},

We could tell you about our AI-powered tools and state compliance features all day. But here's what matters more: **real healthcare workers use MedPath AI to land real jobs.**

**What sets us apart from the generic resume builders and study apps:**

→ **We built this for ALL healthcare roles.** CNAs, RNs, phlebotomists, surgical techs, medical assistants, radiologic techs, billing and coding specialists, health information techs, healthcare security, patient transporters — every role that keeps healthcare running.

→ **Our letters of recommendation are real.** Not AI-generated. A licensed, accredited healthcare professional reviews your transcript, verifies your credentials, and writes a genuine endorsement. For nursing programs, hospital residencies, and competitive positions — this matters.

→ **Our community is state-based and professionally moderated.** 50 state hubs, 12 career channels each. Connect with people who work in your role, in your state, who understand your specific challenges.

→ **We accept HSA/FSA payments.** Because career advancement is a legitimate healthcare expense.

And here's the thing: **you don't need a subscription to use our core products.** Resumes ($29–$49), interview prep ($19–$39), study guides ($15–$29), and career roadmaps ($25) are all one-time purchases. If you want ongoing value — job alerts, resume regenerations, study material updates, community access — our subscriptions start at just $9/month.

**[See pricing and products →](https://medpathai.ctonew.app/pricing?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email3)**

Questions? Reply to this email — a real person reads every one.

The MedPath AI Team

---

## Email 4: Free Resource for Your Career

**ConvertKit email settings:**
- Subject: `{{ subscriber.first_name }}, here's a free {{ subscriber.fields.role }} resource for {{ subscriber.fields.state }}`
- Preview text: `Download your state-specific requirements checklist — everything you need to get licensed and job-ready.`
- Delay after Email 3: 3 days
- **Link tracking note:** The checklist download link should tag the subscriber with `lead_magnet:state_checklist` on click

---

Hi {{ subscriber.first_name }},

One week in — how's the job search going?

We put together something that might help. It's a **{{ subscriber.fields.state }} Requirements Checklist for {{ subscriber.fields.role }}s** — a free, downloadable PDF that lists every step you need to take to get licensed, certified, and job-ready in {{ subscriber.fields.state }}.

It covers:

- Which {{ subscriber.fields.state_regulatory_body }} forms you need
- Required training hours and clinical hours
- Exam registration links and fees
- Background check and fingerprinting requirements
- CE requirements for renewal
- Average timeline from start to working

No fluff, no filler — just the checklist we wish every {{ subscriber.fields.role }} had when they started.

**[Download your free {{ subscriber.fields.state }} {{ subscriber.fields.role }} checklist →](https://medpathai.ctonew.app/resources/state-checklist?role={{ subscriber.fields.role }}&state={{ subscriber.fields.state }}&utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email4)**

Already have your certification and just need the job? Skip straight to our **[{{ subscriber.fields.role }} resume builder](https://medpathai.ctonew.app/products/resume?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email4b)** — it's pre-loaded with {{ subscriber.fields.state }} compliance built in.

Here to help,

The MedPath AI Team

---

## Email 5: Ready to Advance? Here's Your Next Step

**ConvertKit email settings:**
- Subject: `Your {{ subscriber.fields.role }} career in {{ subscriber.fields.state }} — let's make a plan`
- Preview text: `Choose your path: resume, interview prep, study guides, career roadmap, or the all-access bundle.`
- Delay after Email 4: 3 days
- **This is the final email in the sequence.** After this, subscriber moves to a monthly nurture newsletter.

---

Hi {{ subscriber.first_name }},

You've had 10 days to explore MedPath AI. Now let's talk about where you actually want to go.

**If you're actively job searching:**
→ Build your state-compliant resume today. **[$29–$49, one-time →](https://medpathai.ctonew.app/products/resume?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_resume)**

**If you're preparing for a certification exam:**
→ Get a study guide aligned to your state's exam. **[$15–$29, one-time →](https://medpathai.ctonew.app/products/study-guides?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_study)**

**If you have interviews coming up:**
→ Practice with state-specific question banks and AI feedback. **[$19–$39, one-time →](https://medpathai.ctonew.app/products/interview-prep?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_interview)**

**If you're planning a career change or advancement:**
→ Map your exact path from where you are to where you want to be. **[$25, one-time →](https://medpathai.ctonew.app/products/roadmap?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_roadmap)**

**Best value — get all four.**
→ The All-Access Bundle includes resume, interview prep, study guide, and career roadmap. **[$79–$99 — saves up to $42 →](https://medpathai.ctonew.app/products/bundle?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_bundle)**

**If you want ongoing support:**
→ Core subscription ($9/month) gives you unlimited resume regenerations, job alerts, and monthly study material updates.
→ Community subscription ($19/month) adds access to {{ subscriber.fields.state }}'s discussion hub with 12 career-path channels and peer networking.

**[Compare plans →](https://medpathai.ctonew.app/pricing?utm_source=convertkit&utm_medium=email&utm_campaign=welcome&utm_content=email5_pricing)**

Whatever path you choose, we're here. Every tool we build understands your role and respects your state's requirements — because your career deserves that.

Talk soon,

The MedPath AI Team

---

## Sequence Exit & Post-Sequence Actions

1. **If subscriber purchases** (tag `purchased:any` applied via Stripe webhook → ConvertKit integration):
   - Remove from this automation immediately
   - Enter post-purchase sequence instead

2. **If subscriber completes all 5 emails without purchasing:**
   - Add tag: `nurture:monthly`
   - Enter monthly newsletter flow (1 email/month with blog roundup, product updates, career tips)

3. **If subscriber doesn't open 3 consecutive emails:**
   - Add tag: `risk:disengaged`
   - Move to re-engagement flow (different sequence)
