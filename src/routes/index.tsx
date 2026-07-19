import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { readFile } from "node:fs/promises";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";

const getBusinessName = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const cfg = JSON.parse(await readFile("site.json", "utf8")) as {
      businessName?: string;
    };
    return cfg.businessName?.trim() ?? "MedPath AI";
  } catch {
    return "MedPath AI";
  }
});

export const Route = createFileRoute("/")({
  loader: () => getBusinessName(),
  component: Home,
});

function Home() {
  const businessName = Route.useLoaderData();

  return (
    <>
      <Navbar />
      <Hero businessName={businessName} />
      <Services />
      <HowItWorks />
      <Pricing />
      <CommunityPreview />
      <CTABanner />
      <Footer />
    </>
  );
}

// ── Hero ──────────────────────────────────────────────────────
function Hero({ businessName }: { businessName: string }) {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-100 pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0RjQ2RTUiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-6">
            AI-Powered Career Tools for Healthcare
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your Healthcare Career,{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              State-Ready
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
            {businessName} builds AI-powered career tools tailored to <strong>your</strong> role,{" "}
            <strong>your</strong> state, and <strong>your</strong> career stage — from CNAs
            and phlebotomists to nurses, surgical techs, administrators, and support staff.
            Every resume, study guide, and roadmap comes compliant with your state's specific
            licensing and regulatory requirements.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/products/resume"
              className="w-full sm:w-auto rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500 transition-all hover:shadow-xl hover:shadow-indigo-200"
            >
              Build Your Resume
            </a>
            {user ? (
              <a
                href="/dashboard"
                className="w-full sm:w-auto rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
              >
                Go to Dashboard
              </a>
            ) : (
              <a
                href="/auth/signup"
                className="w-full sm:w-auto rounded-lg border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
              >
                Create Free Account
              </a>
            )}
          </div>
          <p className="mt-4 text-sm text-gray-500">
            All major payment methods accepted — card, ACH, PayPal, Apple Pay, BNPL, and HSA/FSA
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Services ──────────────────────────────────────────────────
const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
    title: "Resume Packages",
    range: "$29 – $49",
    description:
      "Role-specific, state-compliant, ATS-optimized resumes. We tailor every document to your state's licensing board requirements and target role — whether you're a California CNA or a Texas RN.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
    title: "Interview Prep",
    range: "$19 – $39",
    description:
      "Role-specific question banks with AI-powered mock interviews. Practice behavioral, clinical, and state-specific regulatory questions with instant feedback.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: "Certification Study Guides",
    range: "$15 – $29",
    description:
      "State-aligned study guides for CNA, CMA, RN, phlebotomy, and more. Each guide maps to your state's specific exam requirements and regulatory body standards.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
      </svg>
    ),
    title: "Career Roadmaps",
    range: "$25",
    description:
      "Personalized, step-by-step plans showing exactly what education, exams, and certifications you need — mapped to your state's requirements. From where you are to where you want to be.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: "Letters of Recommendation",
    range: "$149",
    description:
      "Real, verified letters written by accredited healthcare professionals — not AI-generated. Requires transcript submission (2.5 GPA minimum) and role verification. 5–7 business day turnaround.",
  },
];

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need to Advance Your Healthcare Career
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From your first certification to your next promotion — we build tools that
            understand healthcare and respect state-specific requirements.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
            >
              <div className="mb-5 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                {svc.icon}
              </div>
              <div className="mb-2 flex items-baseline gap-2">
                <h3 className="text-xl font-semibold text-gray-900">{svc.title}</h3>
                <span className="text-sm font-medium text-indigo-600">{svc.range}</span>
              </div>
              <p className="text-gray-600 leading-relaxed">{svc.description}</p>
            </div>
          ))}
        </div>
        {/* All-Access Bundle */}
        <div className="mt-10 mx-auto max-w-2xl rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 text-center shadow-lg">
          <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white mb-3">
            BEST VALUE
          </span>
          <h3 className="text-2xl font-bold text-gray-900">All-Access Bundle — $79</h3>
          <p className="mt-2 text-gray-600">
            Get all four services (Resume, Interview Prep, Study Guide, Career Roadmap) at one
            discounted price. Save up to $42 compared to individual purchases.
          </p>
          <a
            href="/products/bundle"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm"
          >
            Get the Bundle
          </a>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────
const steps = [
  {
    num: "1",
    title: "Choose Your Role & State",
    body: "Select your healthcare role — from CNA to RN to surgical tech — and the state where you work or want to work. We immediately load your state's specific requirements.",
  },
  {
    num: "2",
    title: "We Build & Personalize",
    body: "Our AI engine generates role-specific, state-compliant resumes, study guides, interview questions, or career roadmaps tailored to your background and goals.",
  },
  {
    num: "3",
    title: "Download & Advance",
    body: "Get your deliverables instantly. Resumes are ATS-optimized and ready to submit. Study guides and roadmaps come with ongoing updates as regulations change.",
  },
];

function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Three simple steps from where you are to where you want to be.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.num} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
                {step.num}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────
const oneTimeProducts = [
  { product: "Resume Package", range: "$29 – $49", detail: "Role-specific, state-compliant, ATS-optimized" },
  { product: "Interview Prep", range: "$19 – $39", detail: "Question banks + AI mock interviews" },
  { product: "Certification Study Guide", range: "$15 – $29", detail: "Per exam, state-aligned where applicable" },
  { product: "Career Roadmap", range: "$25", detail: "Personalized step-by-step state-specific plan" },
  { product: "All-Access Bundle", range: "$79 – $99", detail: "All four services — save up to $42" },
  { product: "Letter of Recommendation", range: "$149", detail: "Written by accredited professionals. 5–7 day turnaround." },
];

const subscriptionTiers = [
  {
    name: "Core",
    price: "$9",
    period: "/month",
    yearly: "$79/year",
    features: [
      "Unlimited resume regenerations",
      "Job alerts for your role & state",
      "Application tracking dashboard",
      "Monthly study material updates",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup?tier=core",
    featured: false,
  },
  {
    name: "Community",
    price: "$19",
    period: "/month",
    yearly: "$149/year",
    features: [
      "Everything in Core",
      "State-based discussion hubs",
      "Career-path chat channels",
      "Peer networking & mentorship threads",
      "Professionally moderated community",
    ],
    cta: "Start Free Trial",
    href: "/auth/signup?tier=community",
    featured: true,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Pay for what you need — no hidden fees. All major payment methods accepted.
          </p>
        </div>

        {/* One-time products */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">One-Time Products</h3>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 font-semibold text-gray-900">Product</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Price</th>
                  <th className="hidden px-6 py-4 font-semibold text-gray-900 sm:table-cell">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {oneTimeProducts.map((p) => (
                  <tr key={p.product} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{p.product}</td>
                    <td className="px-6 py-4 font-semibold text-indigo-600">{p.range}</td>
                    <td className="hidden px-6 py-4 text-gray-600 sm:table-cell">{p.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Subscriptions */}
        <div className="mt-20">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Subscription Plans</h3>
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border-2 p-8 ${
                  tier.featured
                    ? "border-indigo-600 bg-white shadow-xl shadow-indigo-100"
                    : "border-gray-200 bg-white shadow-sm"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h4 className="text-2xl font-bold text-gray-900">{tier.name}</h4>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
                  <span className="text-gray-500">{tier.period}</span>
                </div>
                <p className="mt-1 text-sm text-gray-500">{tier.yearly}</p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={tier.href}
                  className={`mt-8 block rounded-lg px-6 py-3 text-center text-sm font-semibold transition-colors ${
                    tier.featured
                      ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm"
                      : "border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Accepted: Visa, Mastercard, Amex, ACH, PayPal, Apple Pay, Google Pay, Cash App, Afterpay/Klarna, HSA/FSA
        </p>
      </div>
    </section>
  );
}

// ── Community ─────────────────────────────────────────────────
const sampleStates = [
  { code: "CA", name: "California", roles: "Nursing, Phlebotomy, CNA, Admin" },
  { code: "TX", name: "Texas", roles: "Nursing, Surgical Tech, CNA, Billing" },
  { code: "FL", name: "Florida", roles: "Nursing, Rad Tech, CNA" },
  { code: "NY", name: "New York", roles: "Nursing, Health IT, CNA" },
];

function CommunityPreview() {
  return (
    <section id="community" className="py-20 sm:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Connect With Peers in Your State
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            State-based discussion hubs where healthcare professionals in the same career path
            connect, share advice, and support each other — safely moderated, always professional.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sampleStates.map((st) => (
            <div
              key={st.code}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700">
                  {st.code}
                </div>
                <h4 className="font-semibold text-gray-900">{st.name}</h4>
              </div>
              <p className="mt-3 text-sm text-gray-600">{st.roles}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Available with{" "}
            <span className="font-semibold text-indigo-600">Community</span>{" "}
            subscription — $19/month or $149/year
          </p>
          <a
            href="/community"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
          >
            Browse all 50 state hubs
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────
function CTABanner() {
  const { user } = useAuth();

  return (
    <section className="bg-indigo-600 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Advance Your Healthcare Career?
          </h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join thousands of healthcare professionals who trust MedPath AI for state-compliant,
            role-specific career tools. Start free — no credit card required.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {user ? (
              <a
                href="/dashboard"
                className="w-full sm:w-auto rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Go to Dashboard
              </a>
            ) : (
              <a
                href="/auth/signup"
                className="w-full sm:w-auto rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Create Free Account
              </a>
            )}
            <a
              href="/products"
              className="w-full sm:w-auto rounded-lg border border-indigo-400 px-8 py-3.5 text-base font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              View All Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                M
              </span>
              <span className="text-lg font-bold text-gray-900">MedPath AI</span>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              AI-powered career services for every healthcare professional — from CNAs to RNs to
              administrators and support staff. State-compliant, always.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Services</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="/products/resume" className="hover:text-indigo-600 transition-colors">Resume Packages</a></li>
              <li><a href="/products/interview-prep" className="hover:text-indigo-600 transition-colors">Interview Prep</a></li>
              <li><a href="/products/study-guides" className="hover:text-indigo-600 transition-colors">Study Guides</a></li>
              <li><a href="/products/roadmap" className="hover:text-indigo-600 transition-colors">Career Roadmaps</a></li>
              <li><a href="/products/lor" className="hover:text-indigo-600 transition-colors">Letters of Recommendation</a></li>
              <li><a href="/blog" className="hover:text-indigo-600 transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Free Tools</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="/tools/state-checklist" className="hover:text-indigo-600 transition-colors">State Checklist</a></li>
              <li><a href="/tools/resume-review" className="hover:text-indigo-600 transition-colors">Resume Review</a></li>
              <li><a href="/tools/career-quiz" className="hover:text-indigo-600 transition-colors">Career Quiz</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="/pricing" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
              <li><a href="/community" className="hover:text-indigo-600 transition-colors">Community</a></li>
              <li><a href="/dashboard" className="hover:text-indigo-600 transition-colors">Dashboard</a></li>
              <li><a href="/products" className="hover:text-indigo-600 transition-colors">All Products</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-100 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} MedPath AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
