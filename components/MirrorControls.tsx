"use client";

import { useEffect, useState } from "react";

type MirrorSession = {
  id: string;
  startedAt: number;
  endedAt: number;
  rawEvents: any[];
  metadata: {
    totalEvents: number;
    uniqueSitesVisited: number;
    sessionDuration: number;
    observedTitles: string[];
  };
};

export default function MirrorControls() {
  const [sessionActive, setSessionActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const extensionId = "pfhgibkohkkaibdcmjpjdhdipghkmhnk";

  useEffect(() => {
    // Check initial status
    if (typeof chrome !== "undefined" && chrome.runtime) {
      chrome.runtime.sendMessage(
        extensionId,
        { action: "getMirrorStatus" },
        (response) => {
          if (response) {
            setSessionActive(response.active);
          }
          setLoading(false);
        }
      );
    } else {
      setLoading(false);
    }
  }, [extensionId]);

  const handleStartSession = () => {
    if (typeof chrome !== "undefined" && chrome.runtime) {
      chrome.runtime.sendMessage(
        extensionId,
        { action: "startMirrorSession" },
        (response) => {
          if (response?.success) {
            setSessionActive(true);
          }
        }
      );
    }
  };

  const handleEndSession = () => {
    if (typeof chrome !== "undefined" && chrome.runtime) {
      chrome.runtime.sendMessage(
        extensionId,
        { action: "endMirrorSession" },
        (response) => {
          if (response?.success) {
            setSessionActive(false);
          }
        }
      );
    }
  };

  if (loading) {
    return (
      <button className="border border-neutral-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-500">
        Loading...
      </button>
    );
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={handleStartSession}
        disabled={sessionActive}
        className={`border px-6 py-3 rounded-full transition-all duration-500 ${
          sessionActive
            ? "border-neutral-600 opacity-50 cursor-not-allowed"
            : "border-neutral-700 hover:bg-white hover:text-black"
        }`}
      >
        Start Reflection Session
      </button>
      <button
        onClick={handleEndSession}
        disabled={!sessionActive}
        className={`border px-6 py-3 rounded-full transition-all duration-500 ${
          !sessionActive
            ? "border-neutral-600 opacity-50 cursor-not-allowed"
            : "border-neutral-700 hover:bg-white hover:text-black"
        }`}
      >
        End Reflection Session
      </button>
    </div>
  );
}
