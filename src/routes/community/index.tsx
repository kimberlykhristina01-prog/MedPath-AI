/// <reference types="vite/client" />

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { Navbar } from "~/components/Navbar";
import { useAuth } from "~/lib/useAuth";
import { getAllStateCounts, CAREER_CHANNELS } from "~/lib/community-server";
import { StateHub } from "./StateHub";
import { CareerChat } from "./CareerChat";

export const Route = createFileRoute("/community/")({
  component: CommunityLanding,
});

// US Regions
const REGIONS: { name: string; states: string[] }[] = [
  { name: "Northeast", states: ["CT", "ME", "MA", "NH", "RI", "VT", "NJ", "NY", "PA"] },
  { name: "Southeast", states: ["AL", "AR", "DE", "FL", "GA", "KY", "LA", "MD", "MS", "NC", "SC", "TN", "VA", "WV"] },
  { name: "Midwest", states: ["IL", "IN", "IA", "KS", "MI", "MN", "MO", "NE", "ND", "OH", "SD", "WI"] },
  { name: "Southwest", states: ["AZ", "NM", "OK", "TX"] },
  { name: "West", states: ["CO", "ID", "MT", "NV", "UT", "WY"] },
  { name: "Pacific", states: ["AK", "CA", "HI", "OR", "WA"] },
];

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
  MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
  OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

function CommunityLanding() {
  const { user } = useAuth();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Read query params to determine whether to show state hub or career chat
  const params = useMemo(() => {
    if (typeof window === "undefined") return new URLSearchParams();
    return new URLSearchParams(window.location.search);
  }, []);
  const queryState = params.get("state");
  const queryChannel = params.get("channel");

  useEffect(() => {
    getAllStateCounts().then(setCounts).catch(() => {}).finally(() => setLoading(false));
  }, []);

  // Render StateHub if state param is present (but no channel)
  if (queryState && !queryChannel) {
    return <StateHub />;
  }

  // Render CareerChat if both state and channel params are present
  if (queryState && queryChannel) {
    return <CareerChat />;
  }

  const totalMessages = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-4">
              Community Hubs
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Connect With Healthcare Peers in Your State
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              State-based discussion hubs with career-path-specific channels. Moderated, professional,
              and built for healthcare workers at every level.
            </p>
            {!loading && (
              <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-500">
                <span><strong className="text-indigo-600">50</strong> state hubs</span>
                <span><strong className="text-indigo-600">{CAREER_CHANNELS.length}</strong> career channels</span>
                <span><strong className="text-indigo-600">{totalMessages}</strong> messages</span>
              </div>
            )}
          </div>

          {/* Community Guidelines Banner */}
          <div className="mx-auto max-w-4xl mb-10 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 p-6">
            <h3 className="text-sm font-semibold text-indigo-800 mb-2">📋 Community Guidelines</h3>
            <ul className="text-sm text-indigo-700 space-y-1">
              <li>• Be respectful and professional — treat others as you would colleagues.</li>
              <li>• No patient-identifying information (HIPAA). Never share PHI.</li>
              <li>• Keep discussions relevant to healthcare careers and your state's regulations.</li>
              <li>• Flag inappropriate content. All hubs are actively moderated.</li>
            </ul>
          </div>

          {/* Access note for non-subscribers */}
          {!user && (
            <div className="mx-auto max-w-2xl mb-8 rounded-xl bg-amber-50 border border-amber-200 p-4 text-center">
              <p className="text-sm text-amber-800">
                🔒 <strong>Community access requires a Community subscription.</strong>{" "}
                <a href="/pricing" className="font-semibold text-indigo-600 hover:underline">View plans</a> — starting at $19/month.
              </p>
            </div>
          )}

          {/* State Hubs by Region */}
          {REGIONS.map((region) => (
            <div key={region.name} className="mb-10">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="h-1 w-6 rounded-full bg-indigo-400" />
                {region.name}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {region.states.map((code) => (
                  <a
                    key={code}
                    href={`/community?state=${code.toLowerCase()}`}
                    className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700 group-hover:bg-indigo-200 transition-colors">
                      {code}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
                        {STATE_NAMES[code]}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {counts[code] ? `${counts[code]} messages` : "No messages yet"}
                      </p>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-auto h-4 w-4 flex-shrink-0 text-gray-300 group-hover:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
