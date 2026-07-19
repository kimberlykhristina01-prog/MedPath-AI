/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/Navbar";

export const Route = createFileRoute("/products/")({
  component: ProductsCatalog,
});

const productList = [
  {
    slug: "resume",
    title: "Resume Packages",
    range: "$29 – $49",
    description:
      "Role-specific, state-compliant, ATS-optimized resumes tailored to your healthcare career. Every document includes state-specific licensing board requirements.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
    color: "from-indigo-500 to-indigo-600",
  },
  {
    slug: "interview-prep",
    title: "Interview Prep",
    range: "$19 – $39",
    description:
      "Role-specific question banks with AI-powered mock interviews. Practice behavioral, clinical, and state-specific regulatory questions with instant feedback.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
    color: "from-violet-500 to-violet-600",
  },
  {
    slug: "study-guides",
    title: "Certification Study Guides",
    range: "$15 – $29",
    description:
      "State-aligned study guides for CNA, CMA, RN, phlebotomy, and more. Each guide maps to your state's specific exam requirements and regulatory body standards.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    color: "from-emerald-500 to-emerald-600",
  },
  {
    slug: "roadmap",
    title: "Career Roadmaps",
    range: "$25",
    description:
      "Personalized, step-by-step plans showing exactly what education, exams, and certifications you need — mapped to your state's requirements.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
      </svg>
    ),
    color: "from-amber-500 to-amber-600",
  },
  {
    slug: "lor",
    title: "Letters of Recommendation",
    range: "$149",
    description:
      "Real, verified letters written by accredited healthcare professionals — not AI-generated. Requires transcript submission (2.5 GPA minimum). 5–7 day turnaround.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    color: "from-rose-500 to-rose-600",
  },
];

function ProductsCatalog() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Healthcare Career Products
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Every product is tailored to your role and your state's specific licensing and regulatory
              requirements. Built for CNAs, nurses, techs, administrators, and support staff.
            </p>
          </div>

          {/* Product Grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {productList.map((product) => (
              <a
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all"
              >
                {/* Color bar at top */}
                <div className={`h-1.5 bg-gradient-to-r ${product.color}`} />
                <div className="p-7">
                  <div className="mb-5 inline-flex rounded-xl bg-gray-50 p-3 text-gray-700 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    {product.icon}
                  </div>
                  <div className="mb-2 flex items-baseline gap-2">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {product.title}
                    </h3>
                    <span className="text-sm font-semibold text-indigo-600">{product.range}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 group-hover:gap-2.5 transition-all">
                    Learn more
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Bundle highlight */}
          <div className="mt-12 mx-auto max-w-2xl rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 text-center shadow-lg">
            <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white mb-3">
              BEST VALUE
            </span>
            <h3 className="text-2xl font-bold text-gray-900">All-Access Bundle — $79</h3>
            <p className="mt-2 text-gray-600 max-w-lg mx-auto">
              Get Resume, Interview Prep, Study Guide, and Career Roadmap at one discounted price.
              Save up to $42 compared to individual purchases.
            </p>
            <a
              href="/products/bundle"
              className="mt-6 inline-block rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm"
            >
              Get the Bundle
            </a>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-sm text-gray-500">
              All major payment methods accepted — card, ACH, PayPal, Apple Pay, Google Pay, Cash App, BNPL, HSA/FSA
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
