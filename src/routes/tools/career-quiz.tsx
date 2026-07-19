/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "~/components/Navbar";
import { saveLead } from "~/lib/lead-server";

export const Route = createFileRoute("/tools/career-quiz")({
  component: CareerQuiz,
});

const QUESTIONS = [
  { q: "What type of work environment do you prefer?", opts: ["Fast-paced hospital", "Calm clinic or office", "Home care / community", "Laboratory setting"] },
  { q: "How do you handle stressful situations?", opts: ["I thrive under pressure", "I stay calm and methodical", "I prefer structured, predictable work", "I adapt quickly"] },
  { q: "What's your preferred level of patient interaction?", opts: ["Direct patient care all day", "Mix of patient and admin work", "Mostly behind-the-scenes", "Teaching or training others"] },
  { q: "What education level do you currently have?", opts: ["High school / GED", "Some college or certificate", "Associate's degree", "Bachelor's degree or higher"] },
  { q: "How do you feel about physical demands?", opts: ["I can handle lifting and long hours on my feet", "Moderate activity is fine", "I prefer light physical work", "Desk-based work is best"] },
  { q: "What motivates you most?", opts: ["Making a direct impact on patients", "Solving complex problems", "Organizing and improving systems", "Advancing my career and salary"] },
  { q: "How do you feel about technology?", opts: ["Love it — I'm tech-savvy", "Comfortable with basic tools", "Prefer hands-on over screens", "Willing to learn"] },
  { q: "What schedule do you prefer?", opts: ["Flexible — nights/weekends OK", "Standard business hours", "3-4 long shifts per week", "Part-time or per diem"] },
  { q: "What type of tasks energize you?", opts: ["Hands-on clinical procedures", "Teaching and guiding others", "Analyzing data and details", "Coordinating and managing"] },
  { q: "Where do you see yourself in 5 years?", opts: ["In a specialized clinical role", "In a leadership or management role", "Teaching or training others", "Running my own practice or business"] },
];

const ROLE_MAP: Record<string, string[]> = {
  "0": ["cna", "patient-care-technician", "phlebotomist"],
  "1": ["medical-assistant", "licensed-practical-nurse", "surgical-tech"],
  "2": ["registered-nurse", "radiology-tech", "respiratory-therapist"],
  "3": ["healthcare-administrator", "nurse-practitioner", "physician-assistant"],
};

function CareerQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(10).fill(-1));
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAnswer = (i: number) => {
    const next = [...answers];
    next[step] = i;
    setAnswers(next);
    if (step < QUESTIONS.length - 1) setStep(step + 1);
  };

  const result = answers.reduce((acc, a) => acc + a, 0);
  const bucket = result <= 10 ? "0" : result <= 20 ? "1" : result <= 30 ? "2" : "3";
  const roles = ROLE_MAP[bucket];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await saveLead({ data: { email, source: "career-quiz" } });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">Healthcare Career Quiz</h1>
          <p className="mt-2 text-gray-600">Discover which healthcare career fits your personality and goals.</p>

          {!submitted && step < QUESTIONS.length ? (
            <div className="mt-8">
              <div className="mb-4 flex gap-1">
                {QUESTIONS.map((_, i) => <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-indigo-600" : "bg-gray-200"}`} />)}
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Question {step + 1} of {QUESTIONS.length}</p>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">{QUESTIONS[step].q}</h2>
                <div className="space-y-2">
                  {QUESTIONS[step].opts.map((opt, i) => (
                    <button key={i} onClick={() => handleAnswer(i)}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-left text-sm hover:border-indigo-400 hover:bg-indigo-50 transition-colors">{opt}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : !submitted ? (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm text-center">
                <p className="text-lg font-semibold text-gray-900">Quiz complete! 🎉</p>
                <p className="text-gray-600 mt-1">Enter your email to see your career matches</p>
              </div>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm" />
              <button type="submit" disabled={loading} className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{loading ? "Loading..." : "See My Results"}</button>
            </form>
          ) : (
            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Career Matches</h2>
                <div className="space-y-3">
                  {roles.map((r, i) => (
                    <div key={r} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">#{i + 1}</span>
                      <span className="text-gray-900 font-medium capitalize">{r.replace(/-/g, " ")}</span>
                      <a href={`/products/resume?role=${r}`} className="ml-auto text-sm text-indigo-600 hover:underline">Build Resume →</a>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-lg bg-indigo-50 p-4 text-center">
                <p className="text-sm text-indigo-800">Results also sent to {email}</p>
                <div className="mt-3 flex gap-2 justify-center">
                  <a href="/products/roadmap" className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500">Career Roadmap</a>
                  <a href="/products/interview-prep" className="rounded-lg border border-indigo-300 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50">Interview Prep</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
