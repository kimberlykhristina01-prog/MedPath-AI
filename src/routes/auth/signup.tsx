import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { HEALTHCARE_ROLES, US_STATES } from "~/types/resume";

export const Route = createFileRoute("/auth/signup")({
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const { user, signup } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", fullName: "", role: "", state: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate({ to: "/dashboard" });
  }, [user, navigate]);

  const update = (f: Partial<typeof form>) => setForm((p) => ({ ...p, ...f }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await signup(form.email, form.password, form.fullName, form.role || undefined, form.state || undefined);
    if (result.error) {
      setError(result.error);
      setLoading(false);
    }
    // On success, redirect happens via useEffect
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24">
        <div className="mx-auto max-w-md px-4 py-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900">Create Your Account</h1>
            <p className="mt-2 text-sm text-gray-600">
              Join MedPath AI and advance your healthcare career.
            </p>

            {error && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" required value={form.fullName}
                  onChange={(e) => update({ fullName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                  placeholder="Jane Smith" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" required value={form.email}
                  onChange={(e) => update({ email: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                  placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" required minLength={8} value={form.password}
                  onChange={(e) => update({ password: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                  placeholder="Min. 8 characters" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Current Role (optional)</label>
                <select value={form.role} onChange={(e) => update({ role: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none">
                  <option value="">Select your role...</option>
                  {HEALTHCARE_ROLES.map((r) => (<option key={r.slug} value={r.slug}>{r.name}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">State (optional)</label>
                <select value={form.state} onChange={(e) => update({ state: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none">
                  <option value="">Select state...</option>
                  {US_STATES.map((s) => (<option key={s.code} value={s.code}>{s.name}</option>))}
                </select>
              </div>
              <button type="submit" disabled={loading}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition-colors shadow-sm">
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/auth/login" className="font-semibold text-indigo-600 hover:text-indigo-500">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
