/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/Navbar";

export const Route = createFileRoute("/products/lor/")({
  component: LORProductPage,
});

function LORProductPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-rose-100 px-4 py-1.5 text-sm font-medium text-rose-700 ring-1 ring-inset ring-rose-700/10 mb-4">
              Letters of Recommendation
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Real Letters From Real Professionals
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Written by accredited healthcare professionals — not AI-generated. Each letter is
              personalized, verified, and endorsed by a licensed professional in your field.
            </p>
          </div>

          {/* Key Details Grid */}
          <div className="grid gap-6 sm:grid-cols-3 mb-12">
            {[
              { icon: "💵", title: "$149", desc: "Per letter — one-time payment. No subscriptions needed." },
              { icon: "🎓", title: "2.5 GPA", desc: "C+ minimum required. Submit your transcript for verification." },
              { icon: "📅", title: "5–7 Days", desc: "Business day turnaround from submission to delivery." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="text-2xl font-extrabold text-gray-900 mb-1">{item.title}</div>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-8 mb-10">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">How It Works</h2>
            <div className="space-y-6">
              {[
                { step: "1", title: "Submit Your Request", desc: "Choose your role and certification, upload your transcript, and enter your GPA. Our system automatically checks if you meet the 2.5 minimum." },
                { step: "2", title: "Payment & Review", desc: "Pay $149 via Stripe (all major payment methods accepted). Your request enters the queue and is assigned to a licensed professional in your field." },
                { step: "3", title: "Professional Writes Your Letter", desc: "An accredited healthcare professional reviews your transcript and credentials, then writes a personalized, verified endorsement letter." },
                { step: "4", title: "Receive Your Letter", desc: "Within 5–7 business days, you receive your signed letter of recommendation as a PDF. Track your status anytime from your dashboard." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">{item.step}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 mb-10">
            <h3 className="text-sm font-semibold text-amber-800 mb-3">📋 Requirements</h3>
            <ul className="text-sm text-amber-700 space-y-2 list-disc list-inside">
              <li>Transcript from an accredited institution (PDF, PNG, or JPG)</li>
              <li>Minimum cumulative GPA of 2.5 (C+)</li>
              <li>Active certification or enrollment in a healthcare program</li>
              <li>Valid email address for receiving your completed letter</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="/products/lor/submit"
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-10 py-4 text-base font-semibold text-white hover:bg-rose-500 transition-colors shadow-lg shadow-rose-200"
            >
              Start Your Request
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </a>
            <p className="mt-3 text-sm text-gray-500">All major payment methods accepted — card, ACH, PayPal, BNPL, HSA/FSA</p>
          </div>
        </div>
      </div>
    </>
  );
}
