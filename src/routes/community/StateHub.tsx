/// <reference types="vite/client" />

import { useState, useEffect, useMemo } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { checkCommunityAccess, getChannelCounts, CAREER_CHANNELS } from "~/lib/community-server";

function useQueryParams() {
  if (typeof window === "undefined") return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

const STATE_NAMES: Record<string, string> = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California",
  co: "Colorado", ct: "Connecticut", de: "Delaware", fl: "Florida", ga: "Georgia",
  hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa",
  ks: "Kansas", ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland",
  ma: "Massachusetts", mi: "Michigan", mn: "Minnesota", ms: "Mississippi", mo: "Missouri",
  mt: "Montana", ne: "Nebraska", nv: "Nevada", nh: "New Hampshire", nj: "New Jersey",
  nm: "New Mexico", ny: "New York", nc: "North Carolina", nd: "North Dakota", oh: "Ohio",
  ok: "Oklahoma", or: "Oregon", pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina",
  sd: "South Dakota", tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont",
  va: "Virginia", wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming",
};

export function StateHub() {
  const { user, loading: authLoading } = useAuth();
  const params = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : ""), []);
  const stateCode = params.get("state") || "";
  const sc = stateCode.toLowerCase();
  const stateName = STATE_NAMES[sc] || sc.toUpperCase();
  const upperState = sc.toUpperCase();

  const [hasAccess, setHasAccess] = useState(false);
  const [accessLoading, setAccessLoading] = useState(true);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setAccessLoading(false); return; }
    Promise.all([
      checkCommunityAccess(user.id),
      getChannelCounts({ data: { state: upperState } }),
    ]).then(([access, channelCounts]) => {
      setHasAccess(access.hasAccess);
      setCounts(channelCounts);
    }).catch(() => {}).finally(() => setAccessLoading(false));
  }, [user, authLoading, upperState]);

  const totalMessages = Object.values(counts).reduce((a, b) => a + b, 0);
  const channelWithMessages = CAREER_CHANNELS.filter((ch) => counts[ch.slug] > 0).length;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <a href="/community" className="text-sm text-gray-500 hover:text-indigo-600">← All Community Hubs</a>
          </div>
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">{upperState}</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{stateName} Hub</h1>
                {!accessLoading && (
                  <p className="text-sm text-gray-500 mt-1">{channelWithMessages} of {CAREER_CHANNELS.length} channels active · {totalMessages} total messages</p>
                )}
              </div>
            </div>
          </div>
          <div className="mb-8 rounded-xl bg-indigo-50 border border-indigo-200 p-5">
            <h3 className="text-sm font-semibold text-indigo-800 mb-2">📋 {stateName} Community Guidelines</h3>
            <ul className="text-sm text-indigo-700 space-y-1 list-disc list-inside">
              <li>Be respectful and professional — treat others as you would colleagues</li>
              <li>No patient-identifying information (HIPAA) — never share PHI</li>
              <li>Keep discussions relevant to {stateName} healthcare careers and regulations</li>
              <li>Flag inappropriate content — all hubs are actively moderated</li>
            </ul>
          </div>
          {!authLoading && !accessLoading && !hasAccess && (
            <div className="rounded-xl border-2 border-dashed border-gray-200 bg-white p-10 text-center mb-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{user ? "Upgrade to Community" : "Join the Community"}</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">{user ? "You're on the Core plan. Upgrade to Community ($19/month) to access the discussion hub." : "Create an account and subscribe to the Community plan ($19/month)."}</p>
              <a href={user ? "/pricing" : "/auth/signup?tier=community"} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm">{user ? "View Plans" : "Get Started"} <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg></a>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {CAREER_CHANNELS.map((ch) => {
              const msgCount = counts[ch.slug] || 0;
              return (
                <a key={ch.slug} href={hasAccess ? `/community?state=${sc}&channel=${ch.slug}` : undefined} onClick={(e) => { if (!hasAccess) e.preventDefault(); }} className={`group rounded-xl border p-5 transition-all ${hasAccess ? "border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-indigo-300 cursor-pointer" : "border-gray-200 bg-white opacity-60 cursor-not-allowed"}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{ch.name}</h3>
                      <p className="mt-1 text-sm text-gray-600">{ch.description}</p>
                    </div>
                    {hasAccess && <svg xmlns="http://www.w3.org/2000/svg" className="mt-1 h-5 w-5 flex-shrink-0 text-gray-300 group-hover:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>}
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-xs text-gray-500">
                    {msgCount > 0 ? <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700">{msgCount} message{msgCount !== 1 ? "s" : ""}</span> : <span>No messages yet</span>}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
