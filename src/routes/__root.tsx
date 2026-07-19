import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { AuthProvider } from "~/lib/useAuth";
import { captureUTM } from "~/lib/tracking";

import appCss from "~/styles/app.css?url";

const GA4_ID = "G-MMEVYCL6G7";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MedPath AI — AI-Powered Healthcare Career Services" },
      { name: "description", content: "AI-powered career services for every healthcare professional. State-compliant resumes, interview prep, certification study guides, career roadmaps, and verified letters of recommendation. Built for CNAs, nurses, techs, admins, and support staff." },
      { name: "theme-color", content: "#4f46e5" },
      { name: "google-site-verification", content: "tF_57KaynjrIZPN53XItf-dBNDcL2sX8EitfQM92wyQ" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" },
    ],
    scripts: GA4_ID !== "G-XXXXXXXXXX" ? [
      { src: `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`, async: true },
      { children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');` },
    ] as any : [],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  useEffect(() => { captureUTM(); }, []);
  return (
    <RootDocument>
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="font-sans">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
