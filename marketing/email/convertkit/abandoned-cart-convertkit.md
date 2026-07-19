# Abandoned Cart Sequence — ConvertKit Ready
**Visual Automation Name:** `[AUTO] Abandoned Cart Recovery`  
**Sequence email template prefix:** `[CART]`  
**Emails:** 3 | **Duration:** 3 days

---

## ConvertKit Automation Blueprint

```
┌──────────────────────────────────────┐
│ TRIGGER: Tag added                   │
│ Tag: "cart:abandoned"                │
├──────────────────────────────────────┤
│ CONDITION CHECK: Does subscriber     │
│ have tag "purchased:any"?            │
│ → YES: Exit (already bought)         │
│ → NO: Continue                       │
├──────────────────────────────────────┤
│ CONDITION CHECK: Has this subscriber │
│ received this sequence in last 7d?   │
│ → YES: Exit (don't spam)             │
│ → NO: Continue                       │
├──────────────────────────────────────┤
│ ACTION: Add Tag → "flow:cart_recovery" │
│ DELAY: 1 hour                         │
│ → EMAIL 1: You Left Something Behind │
├──────────────────────────────────────┤
│ DELAY: 24 hours (1 day)               │
│ → EMAIL 2: Here's What You're Missing│
├──────────────────────────────────────┤
│ DELAY: 24 hours (1 day)               │
│ → EMAIL 3: Last Call                 │
├──────────────────────────────────────┤
│ DELAY: 4 days (cart expires day 7)    │
│ ACTION: Remove tag "cart:abandoned"   │
│ ACTION: Remove tag "flow:cart_recovery"│
├──────────────────────────────────────┤
│ EXIT CONDITIONS:                      │
│ • Tag added: "purchased:any"          │
│ (exits immediately on purchase)       │
└──────────────────────────────────────┘
```

**Tags created by this automation:**
- `flow:cart_recovery` — applied on entry; removed on completion or purchase
- The `cart:abandoned` tag should be added by your app's webhook integration when a user starts checkout but doesn't complete

---

## Email 1: You Left Something Behind

**ConvertKit email settings:**
- Subject: `{{ subscriber.first_name }}, your {{ subscriber.fields.cart_product_name }} is waiting`
- Preview text: `Your cart is saved — pick up right where you left off.`
- From name: `MedPath AI`
- From email: `hello@medpathai.com`
- Delay after trigger: 1 hour

---

Hi {{ subscriber.first_name }},

We noticed you were about to get your **{{ subscriber.fields.cart_product_name }}** for **{{ subscriber.fields.cart_product_price }}** but didn't quite finish.

No pressure — sometimes checkout gets interrupted. Your cart is saved exactly as you left it, and it's ready whenever you are.

**[Complete your purchase →](https://medpathai.ctonew.app/checkout?cart={{ subscriber.fields.cart_id }}&utm_source=convertkit&utm_medium=email&utm_campaign=cart_recovery&utm_content=email1)**

Your {{ subscriber.fields.cart_product_name }} includes everything you need to advance your {{ subscriber.fields.role }} career in {{ subscriber.fields.state }} — state-compliant, ATS-optimized, and ready to download instantly.

If you ran into any issues during checkout or have questions about the product, just reply to this email. Happy to help.

The MedPath AI Team

---

## Email 2: Here's What You're Missing

**ConvertKit email settings:**
- Subject: `What's inside your {{ subscriber.fields.cart_product_name }} (spoiler: it's worth it)`
- Preview text: `A detailed breakdown of everything included — and why it matters for your {{ subscriber.fields.state }} career.`
- Delay after Email 1: 24 hours

---

Hi {{ subscriber.first_name }},

Still deciding? Totally fair. Here's a reminder of what you get with your **{{ subscriber.fields.cart_product_name }}**:

{% if subscriber.fields.cart_product_type == "resume" %}

**Your Resume Package ($29–$49):**
- AI-generated, {{ subscriber.fields.state }}-compliant resume formatted to {{ subscriber.fields.state_regulatory_body }} standards
- ATS-optimized layout tested against the top hospital screening platforms (Workday, Taleo, iCIMS, HealthStream)
- Professional summary calibrated to {{ subscriber.fields.role }} hiring in {{ subscriber.fields.state }}
- Keywords pulled from actual {{ subscriber.fields.role }} job postings in {{ subscriber.fields.state }}
- Instant PDF download

{% elsif subscriber.fields.cart_product_type == "interview" %}

**Your Interview Prep ($19–$39):**
- 50+ role-specific practice questions, including behavioral, clinical, and {{ subscriber.fields.state }}-specific regulatory
- AI-powered mock interviews with instant feedback on your answers
- Question banks organized by category: patient care, teamwork, ethics, clinical judgment, state regulations
- Prep materials for panel interviews, peer interviews, and phone screens

{% elsif subscriber.fields.cart_product_type == "study_guide" %}

**Your Certification Study Guide ($15–$29):**
- State-aligned exam prep mapped to your specific certification body
- Practice questions with detailed answer explanations
- Subject breakdowns: anatomy, safety, technique, regulations, patient communication
- Updated monthly as exam blueprints and state requirements change

{% elsif subscriber.fields.cart_product_type == "roadmap" %}

**Your Career Roadmap ($25):**
- Step-by-step timeline from your current role to your target role
- {{ subscriber.fields.state }}-specific education programs, prerequisites, and costs
- Exam registration links, fees, and study timelines
- CE requirements for license renewal in {{ subscriber.fields.state }}
- Salary projections at each step

{% elsif subscriber.fields.cart_product_type == "bundle" %}

**Your All-Access Bundle ($79–$99):**
- State-compliant resume ($29–$49 value)
- Interview prep with AI mock interviews ($19–$39 value)
- Certification study guide ($15–$29 value)
- Career roadmap ($25 value)
- Save up to $42 versus buying individually — all {{ subscriber.fields.state }}-compliant, all downloadable

{% elsif subscriber.fields.cart_product_type == "lor" %}

**Your Letter of Recommendation ($149):**
- Real, personalized endorsement written by an accredited healthcare professional
- Transcript verification (2.5 GPA minimum required)
- Role and certification verification
- 5–7 business day turnaround
- Delivered as a signed PDF on professional letterhead

{% endif %}

**[Complete your purchase →](https://medpathai.ctonew.app/checkout?cart={{ subscriber.fields.cart_id }}&utm_source=convertkit&utm_medium=email&utm_campaign=cart_recovery&utm_content=email2)**

One-time payment. No auto-renew. No hidden fees. We also accept HSA/FSA cards where eligible.

Questions? Reply anytime — a real person reads these.

The MedPath AI Team

---

## Email 3: Last Call

**ConvertKit email settings:**
- Subject: `Your cart expires soon, {{ subscriber.first_name }}`
- Preview text: `No tricks, no fake urgency. Just a final reminder before your cart clears.`
- Delay after Email 2: 24 hours
- **Final email in this sequence.** After 4 more days, cart tag is removed.

---

Hi {{ subscriber.first_name }},

Quick heads up: your saved cart with the **{{ subscriber.fields.cart_product_name }}** ({{ subscriber.fields.cart_product_price }}) will expire soon.

No pressure and no urgency tricks — this is just the last email we'll send about this particular purchase. If you're ready to move forward, the link is still live:

**[Finish your purchase →](https://medpathai.ctonew.app/checkout?cart={{ subscriber.fields.cart_id }}&utm_source=convertkit&utm_medium=email&utm_campaign=cart_recovery&utm_content=email3)**

If now isn't the right time, no worries. Your account is still here, and you can always come back and build when you're ready.

**Before you go — quick reminder of why MedPath AI is different:**
- We're built for **all** healthcare roles, not just nurses
- Every product is **state-specific** — because {{ subscriber.fields.state }} has its own rules
- Our LORs are written by **real accredited professionals**, not AI
- Most products are **one-time purchases**, not subscriptions
- We accept **HSA/FSA** — career advancement is healthcare

Whatever you decide, we appreciate you checking us out. Good luck with your {{ subscriber.fields.role }} career in {{ subscriber.fields.state }}.

The MedPath AI Team

---

## Sequence Exit & Post-Sequence Actions

1. **If subscriber purchases at any point:**
   - Remove from this automation immediately
   - Add tag: `purchased:any` + product-specific tag
   - Remove tags: `cart:abandoned`, `flow:cart_recovery`
   - Enter post-purchase sequence

2. **If subscriber completes all 3 emails without purchasing:**
   - After 4 additional days (day 7 from cart creation), remove `cart:abandoned` tag
   - Subscriber stays in existing nurture flow

3. **Anti-spam throttle:**
   - The automation checks if subscriber has been through this flow in the last 7 days
   - If yes, it exits — no duplicate cart recovery sequences within a week
   - ConvertKit: use an "Event" condition to check for recent `flow:cart_recovery` tag application

4. **Custom fields required for personalization (set by your app via ConvertKit API):**
   - `{{ subscriber.fields.cart_id }}` — unique cart identifier
   - `{{ subscriber.fields.cart_product_name }}` — e.g., "Resume Package," "All-Access Bundle"
   - `{{ subscriber.fields.cart_product_price }}` — e.g., "$29," "$79"
   - `{{ subscriber.fields.cart_product_type }}` — e.g., "resume," "bundle," "lor" (used for Email 2 conditional blocks)

5. **Conditional content note for Email 2:**
   - ConvertKit supports Liquid-style conditionals with `{% if %}` tags
   - The Email 2 body uses conditional blocks based on `{{ subscriber.fields.cart_product_type }}`
   - Test all 6 product type variants (resume, interview, study_guide, roadmap, bundle, lor) before activating
