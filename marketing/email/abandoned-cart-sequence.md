# Abandoned Cart Email Sequence
**Sequence:** 3 emails over 3 days  
**Trigger:** User adds a product to cart but doesn't complete checkout  
**Goal:** Recover abandoned cart → complete purchase  
**Merge tags available:** `{{first_name}}`, `{{product_name}}`, `{{product_price}}`, `{{role}}`, `{{state}}`

---

## Email 1: You Left Something Behind
**Send:** 1 hour after cart abandonment (Day 0)  
**Subject:** {{first_name}}, your {{product_name}} is waiting

---

Hi {{first_name}},

We noticed you were about to get your **{{product_name}}** for **{{product_price}}** but didn't quite finish.

No pressure — sometimes checkout gets interrupted. Your cart is saved exactly as you left it, and it's ready whenever you are.

**[Complete your purchase →](https://medpathai.ctonew.app/checkout?cart={{cart_id}})**

Your {{product_name}} includes everything you need to advance your {{role}} career in {{state}} — state-compliant, ATS-optimized, and ready to download instantly.

If you ran into any issues during checkout or have questions about the product, just reply to this email. Happy to help.

The MedPath AI Team

---

## Email 2: Still Thinking? Here's What You're Missing
**Send:** Day 2  
**Subject:** What's inside your {{product_name}} (spoiler: it's worth it)

---

Hi {{first_name}},

Still deciding? Totally fair. Here's a reminder of what you get with your **{{product_name}}**:

<!-- PRODUCT-SPECIFIC BLOCK — swap based on {{product_name}} -->

**If Resume Package ($29–$49):**
- AI-generated, {{state}}-compliant resume formatted to {{state}} regulatory body standards
- ATS-optimized layout tested against the top hospital screening platforms (Workday, Taleo, iCIMS, HealthStream)
- Professional summary calibrated to {{role}} hiring in {{state}}
- Keywords pulled from actual {{role}} job postings in {{state}}
- Instant PDF download

**If Interview Prep ($19–$39):**
- 50+ role-specific practice questions, including behavioral, clinical, and {{state}}-specific regulatory
- AI-powered mock interviews with instant feedback on your answers
- Question banks organized by category: patient care, teamwork, ethics, clinical judgment, state regulations
- Prep materials for panel interviews, peer interviews, and phone screens

**If Certification Study Guide ($15–$29):**
- State-aligned exam prep mapped to your specific certification body (ASCP, NHA, AMT, NCCT, etc.)
- Practice questions with detailed answer explanations
- Subject breakdowns: anatomy, safety, technique, regulations, patient communication
- Updated monthly as exam blueprints and state requirements change

**If Career Roadmap ($25):**
- Step-by-step timeline from your current role to your target role
- {{state}}-specific education programs, prerequisites, and costs
- Exam registration links, fees, and study timelines
- CE requirements for license renewal in {{state}}
- Salary projections at each step

**If All-Access Bundle ($79–$99):**
- Everything above — resume, interview prep, study guide, and roadmap
- Save up to $42 versus buying individually
- All four tools, all {{state}}-compliant, all downloadable

**If Letter of Recommendation ($149):**
- Real, personalized endorsement written by an accredited healthcare professional
- Transcript verification (2.5 GPA minimum)
- Role and certification verification
- 5–7 business day turnaround
- Delivered as a signed PDF on professional letterhead

<!-- END PRODUCT-SPECIFIC BLOCK -->

**[Complete your purchase →](https://medpathai.ctonew.app/checkout?cart={{cart_id}})**

One-time payment. No auto-renew. No hidden fees. We also accept HSA/FSA cards where eligible.

Questions? Reply anytime — a real person reads these.

The MedPath AI Team

---

## Email 3: Last Chance
**Send:** Day 3  
**Subject:** Your cart expires soon, {{first_name}}

---

Hi {{first_name}},

Quick heads up: your saved cart with the **{{product_name}}** ({{product_price}}) will expire soon.

No pressure and no urgency tricks — this is just the last email we'll send about this particular purchase. If you're ready to move forward, the link is still live:

**[Finish your purchase →](https://medpathai.ctonew.app/checkout?cart={{cart_id}})**

If now isn't the right time, no worries. Your account is still here, and you can always come back and build when you're ready.

**Before you go — quick reminder of why MedPath AI is different:**
- We're built for **all** healthcare roles, not just nurses
- Every product is **state-specific** — because {{state}} has its own rules
- Our LORs are written by **real accredited professionals**, not AI
- Most products are **one-time purchases**, not subscriptions
- We accept **HSA/FSA** — career advancement is healthcare

Whatever you decide, we appreciate you checking us out. Good luck with your {{role}} career in {{state}}.

The MedPath AI Team

---

## Sequence Notes for Implementation

- **Timing:** Email 1 sends 1 hour after abandonment. Email 2 sends 24 hours later (Day 2). Email 3 sends 48 hours after Email 2 (Day 3).
- **Cart expiry:** Carts should expire after 7 days. The "last chance" framing in Email 3 is soft — no manufactured urgency, just a genuine final reminder.
- **Dynamic product blocks:** The body of Email 2 should dynamically swap based on which product is in the cart. If multiple products are in the cart, show the relevant blocks for each.
- **Discount consideration:** For Email 3, consider testing a small discount (10% off, code: `FINISH10`) to measure price sensitivity. Run as an A/B test before rolling out universally.
- **Stop trigger:** If user completes the purchase at any point, immediately stop the sequence. If user adds a different product, restart the sequence for the new product.
- **Don't over-send:** If a user has multiple abandoned carts in a short timeframe, throttle to no more than 3 cart recovery emails per week across all sequences.
