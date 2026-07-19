import { useAuth } from "~/lib/useAuth";

export function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            M
          </span>
          <span className="text-xl font-bold text-gray-900">MedPath AI</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          <a href="/products" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
            Products
          </a>
          <a href="/pricing" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
            Pricing
          </a>
          <a href="/community" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
            Community
          </a>
          {user ? (
            <div className="flex items-center gap-3">
              <a href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                Dashboard
              </a>
              <span className="text-sm text-gray-400">|</span>
              <span className="text-sm font-medium text-gray-900 truncate max-w-[120px]">
                {user.full_name?.split(" ")[0] || user.email}
              </span>
            </div>
          ) : (
            <>
              <a href="/auth/login" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                Sign In
              </a>
              <a href="/auth/signup" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm">
                Get Started
              </a>
            </>
          )}
        </div>
        <button className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden" aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
