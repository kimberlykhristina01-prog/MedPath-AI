import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 pt-24">
          <div className="mx-auto max-w-lg px-4 py-12 text-center">
            <h1 className="text-2xl font-bold text-gray-900">Sign In Required</h1>
            <p className="mt-2 text-gray-600">Please sign in to access your dashboard.</p>
            <a href="/auth/login" className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors">
              Sign In
            </a>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome{user.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}!</h1>
              <p className="mt-1 text-sm text-gray-600">{user.email}</p>
            </div>
            <button
              onClick={logout}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Sign Out
            </button>
          </div>

          {/* Quick actions */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DashboardCard
              title="Resume Builder"
              description="Create a state-compliant, ATS-optimized resume"
              href="/products/resume"
            />
            <DashboardCard
              title="My Resumes"
              description="View and download your saved resumes"
              href="/dashboard/resumes"
            />
            <DashboardCard
              title="Interview Prep"
              description="Practice with role-specific questions"
              href="/products/interview-prep"
            />
            <DashboardCard
              title="Study Guides"
              description="State-aligned certification prep"
              href="/products/study-guides"
            />
            <DashboardCard
              title="Career Roadmap"
              description="Your personalized step-by-step plan"
              href="/products/roadmap"
            />
            <DashboardCard
              title="Community Hubs"
              description="Connect with peers in your state"
              href="/community"
            />
            <DashboardCard
              title="LOR Requests"
              description="Track your letters of recommendation"
              href="/dashboard-lor"
            />
          </div>

          {/* Profile info */}
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
              <div><span className="text-gray-500">Name:</span> <span className="font-medium">{user.full_name || "—"}</span></div>
              <div><span className="text-gray-500">Email:</span> <span className="font-medium">{user.email}</span></div>
              <div><span className="text-gray-500">Role:</span> <span className="font-medium">{user.role || "—"}</span></div>
              <div><span className="text-gray-500">State:</span> <span className="font-medium">{user.state || "—"}</span></div>
              <div><span className="text-gray-500">Member since:</span> <span className="font-medium">{new Date(user.created_at).toLocaleDateString()}</span></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function DashboardCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <a
      href={href}
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
    >
      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{description}</p>
    </a>
  );
}
