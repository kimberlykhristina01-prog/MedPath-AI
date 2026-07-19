# ConvertKit Setup Guide — MedPath AI Marketing Automation

This guide walks through setting up all 3 email automations, tags, custom fields, forms, and integrations in ConvertKit.

---

## Prerequisites

Before starting, make sure you have:

- [ ] A **ConvertKit Creator** account (or higher — Creator plan has visual automations)
- [ ] Admin access to MedPath AI (to set up webhooks / API calls from app → ConvertKit)
- [ ] MedPath AI ConvertKit API key (get from ConvertKit → Settings → Advanced → API)

---

## Step 1: Create Custom Fields

Go to **Settings → Subscriber Fields** and create these custom fields:

| Field Key | Label | Type | Notes |
|-----------|-------|------|-------|
| `role` | Role | Text | e.g., "CNA," "RN," "Phlebotomist" |
| `state` | State | Text | 2-letter code e.g., "CA," "TX" |
| `state_regulatory_body` | State Regulatory Body | Text | e.g., "California Department of Public Health (CDPH)" |
| `source` | Source | Text | Where they signed up: "organic," "facebook_group," "google_ads," "referral" |
| `ats_score` | ATS Score | Number | Numeric score from resume review |
| `missing_keywords` | Missing Keywords | Text | Comma-separated list from resume review |
| `cart_id` | Cart ID | Text | Unique cart identifier for abandoned cart recovery |
| `cart_product_name` | Cart Product Name | Text | e.g., "Resume Package" |
| `cart_product_price` | Cart Product Price | Text | e.g., "$29" |
| `cart_product_type` | Cart Product Type | Text | "resume," "interview," "study_guide," "roadmap," "bundle," "lor" |

---

## Step 2: Create Tags

Go to **Subscribers → Tags** and create these tags:

### User Lifecycle Tags
| Tag | Purpose |
|-----|---------|
| `user:new_signup` | Applied on account creation |
| `user:active` | Logged in within last 30 days |
| `subscriber:active` | Has an active Core or Community subscription |
| `risk:disengaged` | No email opens in 30+ days |

### Lead Magnet Tags
| Tag | Purpose |
|-----|---------|
| `lead_magnet:state_checklist` | Downloaded the state requirements checklist |
| `lead_magnet:resume_reviewed` | Uploaded resume for free review |
| `lead_magnet:career_quiz` | Completed the career quiz |
| `lead_magnet:practice_test` | Took free CNA practice test |

### Purchase Tags
| Tag | Purpose |
|-----|---------|
| `purchased:any` | Made any purchase (global exit condition) |
| `purchased:resume` | Purchased resume package |
| `purchased:interview` | Purchased interview prep |
| `purchased:study_guide` | Purchased certification study guide |
| `purchased:roadmap` | Purchased career roadmap |
| `purchased:bundle` | Purchased all-access bundle |
| `purchased:lor` | Purchased letter of recommendation |
| `purchased:core_sub` | Subscribed to Core tier |
| `purchased:community_sub` | Subscribed to Community tier |

### Automation Flow Control Tags
| Tag | Purpose |
|-----|---------|
| `flow:resume_review` | Currently in resume review sequence |
| `flow:cart_recovery` | Currently in abandoned cart sequence |
| `cart:abandoned` | Has an active abandoned cart (applied by webhook) |
| `engaged:product_page` | Clicked a product link in any email |
| `nurture:monthly` | In monthly newsletter nurture flow |

---

## Step 3: Create Email Templates

Go to **Send → Email Templates** and create 11 email templates (one for each email across the 3 sequences).

**Naming convention:** `[SEQUENCE-TAG] Descriptive Name`

| # | Template Name | Sequence | Subject Line (paste from convertkit files) |
|---|--------------|----------|-------------------------------------------|
| 1 | `[WELCOME] Email 1 — What You Can Do` | Welcome | `Welcome to MedPath AI, {{ subscriber.first_name }} — your {{ subscriber.fields.state }} career starts here` |
| 2 | `[WELCOME] Email 2 — State Requirements` | Welcome | `Did you know {{ subscriber.fields.state }} has unique {{ subscriber.fields.role }} requirements?` |
| 3 | `[WELCOME] Email 3 — Social Proof` | Welcome | `{{ subscriber.first_name }}, here's why healthcare professionals choose MedPath AI` |
| 4 | `[WELCOME] Email 4 — Free Resource` | Welcome | `{{ subscriber.first_name }}, here's a free {{ subscriber.fields.role }} resource for {{ subscriber.fields.state }}` |
| 5 | `[WELCOME] Email 5 — Purchase CTAs` | Welcome | `Your {{ subscriber.fields.role }} career in {{ subscriber.fields.state }} — let's make a plan` |
| 6 | `[RESUME-REVIEW] Email 1 — Your Score` | Resume Review | `{{ subscriber.first_name }}, we reviewed your resume — here's what we found` |
| 7 | `[RESUME-REVIEW] Email 2 — Before/After` | Resume Review | `{{ subscriber.first_name }}, see the difference state compliance makes` |
| 8 | `[RESUME-REVIEW] Email 3 — Final CTA` | Resume Review | `Last call: your {{ subscriber.fields.state }}-ready {{ subscriber.fields.role }} resume for $29` |
| 9 | `[CART] Email 1 — Reminder` | Cart Recovery | `{{ subscriber.first_name }}, your {{ subscriber.fields.cart_product_name }} is waiting` |
| 10 | `[CART] Email 2 — What's Inside` | Cart Recovery | `What's inside your {{ subscriber.fields.cart_product_name }} (spoiler: it's worth it)` |
| 11 | `[CART] Email 3 — Last Call` | Cart Recovery | `Your cart expires soon, {{ subscriber.first_name }}` |

**For each email template:**
1. Copy the full body from the corresponding `-convertkit.md` file
2. Set the **Subject** and **Preview text** as specified
3. Set **From name:** `MedPath AI` and **From email:** `hello@medpathai.com` (verify your domain is authenticated in ConvertKit first)
4. For Email 10 `[CART] Email 2`, the conditional product blocks use ConvertKit's Liquid syntax — test all 6 variants

---

## Step 4: Build Visual Automations

### Automation 1: Welcome — New User Onboarding

1. Go to **Automations → Visual Automations → New Automation**
2. Name it: `[AUTO] Welcome — New User Onboarding`
3. **Trigger:** Select "Joins a form" → choose your signup form
4. **First action:** "Add tag" → `user:new_signup`
5. **Email step 1:** "Email" → select `[WELCOME] Email 1 — What You Can Do` → Send immediately
6. **Delay:** "Wait" → 2 days
7. **Email step 2:** "Email" → select `[WELCOME] Email 2 — State Requirements`
8. **Delay:** "Wait" → 2 days
9. **Email step 3:** "Email" → select `[WELCOME] Email 3 — Social Proof`
10. **Delay:** "Wait" → 3 days
11. **Email step 4:** "Email" → select `[WELCOME] Email 4 — Free Resource`
12. **Delay:** "Wait" → 3 days
13. **Email step 5:** "Email" → select `[WELCOME] Email 5 — Purchase CTAs`
14. **Final action:** "Add tag" → `nurture:monthly`
15. **Exit conditions (set on each email step):**
    - If subscriber has tag `purchased:any` → exit this automation
    - If subscriber has tag `subscriber:active` → exit this automation

### Automation 2: Resume Review → Purchase

1. Go to **Automations → Visual Automations → New Automation**
2. Name it: `[AUTO] Resume Review → Purchase`
3. **Trigger:** Select "Tag added" → `lead_magnet:resume_reviewed`
4. **Condition step:** "Condition" → "Subscriber does NOT have tag" → `purchased:any`
5. **First action:** "Add tag" → `flow:resume_review`
6. **Email step 1:** "Email" → select `[RESUME-REVIEW] Email 1 — Your Score` → Send immediately
7. **Delay:** "Wait" → 3 days
8. **Email step 2:** "Email" → select `[RESUME-REVIEW] Email 2 — Before/After`
9. **Delay:** "Wait" → 4 days
10. **Email step 3:** "Email" → select `[RESUME-REVIEW] Email 3 — Final CTA`
11. **Final action:** "Remove tag" → `flow:resume_review`
12. **Exit condition (set on each step):** If subscriber has tag `purchased:any` → exit and remove `flow:resume_review`

### Automation 3: Abandoned Cart Recovery

1. Go to **Automations → Visual Automations → New Automation**
2. Name it: `[AUTO] Abandoned Cart Recovery`
3. **Trigger:** Select "Tag added" → `cart:abandoned`
4. **Condition step 1:** "Condition" → "Subscriber does NOT have tag" → `purchased:any`
5. **Condition step 2:** "Condition" → "Subscriber does NOT have tag" → `flow:cart_recovery`
   - *(This prevents the sequence from re-firing if they've been through it in the last 7 days)*
6. **First action:** "Add tag" → `flow:cart_recovery`
7. **Delay:** "Wait" → 1 hour
8. **Email step 1:** "Email" → select `[CART] Email 1 — Reminder`
9. **Delay:** "Wait" → 24 hours
10. **Email step 2:** "Email" → select `[CART] Email 2 — What's Inside`
11. **Delay:** "Wait" → 24 hours
12. **Email step 3:** "Email" → select `[CART] Email 3 — Last Call`
13. **Delay:** "Wait" → 4 days
14. **Final actions:**
    - "Remove tag" → `cart:abandoned`
    - "Remove tag" → `flow:cart_recovery`
15. **Exit condition (set on each step):** If subscriber has tag `purchased:any` → remove both `cart:abandoned` and `flow:cart_recovery` → exit

---

## Step 5: Create Signup Forms

### Form 1: Main Signup / Create Account
- **Form type:** Inline or modal (embed on site)
- **Fields collected:** Email, First Name
- **Hidden fields set by your app:** `role`, `state`, `state_regulatory_body`, `source`
- **After submit:** Subscriber enters `[AUTO] Welcome — New User Onboarding`

### Form 2: Free Resume Review (Lead Magnet)
- **Form type:** Inline (on resume review page)
- **Fields collected:** Email, First Name
- **File upload for resume:** Handle this on your site, not in ConvertKit
- **After submit:** Your app tags subscriber with `lead_magnet:resume_reviewed` via API, triggering the resume review sequence
- **Also populate:** `ats_score`, `missing_keywords`, `state_regulatory_body` via API

### Form 3: State Requirements Checklist Download
- **Form type:** Inline (on resources page)
- **Fields collected:** Email, First Name
- **Hidden fields:** `role`, `state`
- **After submit:** Tag `lead_magnet:state_checklist`, then redirect to PDF download URL

---

## Step 6: App Integration (Webhooks & API)

Your MedPath AI app needs to communicate with ConvertKit to:
- Add/update subscribers
- Apply tags
- Set custom field values
- Trigger automations

### Key Integration Points

**On account creation:**
```
POST https://api.convertkit.com/v3/subscribers
→ email, first_name, fields: { role, state, state_regulatory_body, source }
→ Tag: user:new_signup
```

**On resume review completion:**
```
PUT https://api.convertkit.com/v3/subscribers/{subscriber_id}
→ fields: { ats_score, missing_keywords }
→ Tag: lead_magnet:resume_reviewed
```

**On cart abandonment:**
```
→ Tag: cart:abandoned
→ fields: { cart_id, cart_product_name, cart_product_price, cart_product_type }
```

**On purchase completion (Stripe webhook → ConvertKit):**
```
→ Tag: purchased:any
→ Tag: purchased:{product_type}  (resume, interview, study_guide, roadmap, bundle, lor, core_sub, community_sub)
→ Remove tags: flow:resume_review, flow:cart_recovery, cart:abandoned
```

**On lead magnet download:**
```
→ Tag: lead_magnet:{magnet_name}
→ fields: { role, state } if not already set
```

---

## Step 7: Test Everything

Before going live, run these tests:

### Test 1: Welcome Sequence
- [ ] Sign up with a test email via the signup form
- [ ] Verify tag `user:new_signup` is applied
- [ ] Verify Email 1 arrives immediately with correct personalization
- [ ] Verify Email 2 arrives after 2 days
- [ ] Click a product link in Email 2 — verify tag `engaged:product_page` is applied
- [ ] Complete the full 5-email sequence

### Test 2: Resume Review Sequence
- [ ] Upload a test resume via the free review tool
- [ ] Verify `ats_score` and `missing_keywords` fields are populated
- [ ] Verify Email 1 arrives with the actual score and keywords shown
- [ ] Click "purchase" CTA in Email 2 — verify checkout opens

### Test 3: Cart Recovery Sequence
- [ ] Start checkout but don't complete
- [ ] Verify `cart:abandoned` tag is applied
- [ ] Verify Email 1 arrives after 1 hour with correct product name and price
- [ ] Verify Email 2 shows the correct conditional product block
- [ ] Complete the purchase — verify sequence exits immediately
- [ ] Verify `purchased:any` tag is applied and `cart:abandoned` is removed

### Test 4: Purchase Exit Conditions
- [ ] Mid-welcome sequence, make a purchase — verify you exit welcome sequence
- [ ] Mid-resume review sequence, purchase bundle — verify you exit
- [ ] Mid-cart recovery, complete checkout — verify all cart tags are removed

### Test 5: Email Rendering
- [ ] Send test of each email to Gmail, Outlook, Apple Mail
- [ ] Verify merge tags render correctly (not blank or showing raw Liquid)
- [ ] Verify all links work and have correct UTM parameters
- [ ] Verify unsubscribe link works in all emails

---

## Step 8: Go Live Checklist

- [ ] All custom fields created
- [ ] All tags created
- [ ] All 11 email templates created and tested
- [ ] All 3 visual automations built with correct delays
- [ ] All exit conditions configured
- [ ] 3 signup forms created and embedded on site
- [ ] App → ConvertKit API integration tested
- [ ] Stripe webhook → ConvertKit tag application tested
- [ ] Domain authenticated for email sending (ConvertKit → Settings → Email → Domains)
- [ ] Default sender profile set to `MedPath AI <hello@medpathai.com>`
- [ ] UTM parameters on all links verified
- [ ] Weekly metrics review calendar reminder set

---

## UTM Parameter Reference

All email links use this UTM structure:

| Campaign | utm_campaign | utm_content |
|----------|-------------|-------------|
| Welcome | `welcome` | `email1` through `email5` |
| Resume Review | `resume_review` | `email1` through `email3` |
| Cart Recovery | `cart_recovery` | `email1` through `email3` |

**Fixed parameters on all links:**
- `utm_source=convertkit`
- `utm_medium=email`

---

## Support & Maintenance

**Weekly (marketing lead):**
- Review automation metrics: open rates, click rates, unsubscribe rates
- Check for any stuck subscribers in automations
- Review UTM-tagged traffic in Google Analytics

**Monthly (marketing lead):**
- A/B test subject lines on top-performing emails
- Review exit conditions — are they triggering correctly?
- Update any product links or pricing if changed on site
- Review tag hygiene — remove unused tags

**Questions?** Reference the original sequence files in `/home/team/shared/marketing/email/` for the complete copy and the GTM plan in `/home/team/shared/marketing/plan.md` for strategic context.
