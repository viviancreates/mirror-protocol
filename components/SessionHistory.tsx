"use client";

import { useEffect, useState } from "react";

const EXTENSION_ID = "pfhgibkohkkaibdcmjpjdhdipghkmhnk";

type MirrorSession = {
  id: string;
  startedAt: number;
  endedAt: number;
  rawEvents: unknown[];
  metadata: {
    totalEvents: number;
    uniqueSitesVisited: number;
    sessionDuration: number;
    observedTitles: string[];
  };
};

type MirrorSessionsResponse = {
  sessions?: MirrorSession[];
};

export default function SessionHistory() {
  const [sessions, setSessions] = useState<MirrorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSessions = () => {
    setLoading(true);
    setError("");

    if (typeof chrome === "undefined" || !chrome.runtime?.sendMessage) {
      setError("Mirror extension is not available.");
      setLoading(false);
      return;
    }

    chrome.runtime.sendMessage(
      EXTENSION_ID,
      { action: "getMirrorSessions" },
      (response: MirrorSessionsResponse) => {
        const runtimeError = chrome.runtime?.lastError;

        if (runtimeError) {
          setError(runtimeError.message || "Unable to reach Mirror extension.");
          setLoading(false);
          return;
        }

        setSessions(response?.sessions || []);
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  if (loading) {
    return (
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5 w-96 text-white">
        <h2 className="text-lg font-medium mb-4">Session History</h2>
        <p className="text-neutral-400">Loading sessions...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5 w-96 text-white max-h-96 overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium">Session History</h2>

        <button
          onClick={loadSessions}
          className="text-xs border border-white/10 rounded-lg px-2 py-1 hover:bg-white hover:text-black transition"
        >
          Refresh
        </button>
      </div>

      {error && <p className="text-red-300 text-sm mb-3">{error}</p>}

      {sessions.length === 0 ? (
        <p className="text-neutral-400">No completed sessions yet.</p>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="bg-black/20 rounded-lg p-3">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium">
                  {formatTimestamp(session.startedAt)}
                </span>
                <span className="text-xs text-neutral-400">
                  {formatDuration(session.metadata.sessionDuration)}
                </span>
              </div>

              <div className="text-xs text-neutral-300 space-y-1">
                <p>Events: {session.metadata.totalEvents}</p>
                <p>Sites: {session.metadata.uniqueSitesVisited}</p>

                {session.metadata.observedTitles.length > 0 && (
                  <div>
                    <p className="mb-1">Visited:</p>
                    <div className="flex flex-wrap gap-1">
                      {session.metadata.observedTitles
                        .slice(0, 3)
                        .map((title, index) => (
                          <span
                            key={index}
                            className="bg-white/10 px-2 py-1 rounded text-xs"
                          >
                            {title.length > 20
                              ? `${title.substring(0, 20)}...`
                              : title}
                          </span>
                        ))}

                      {session.metadata.observedTitles.length > 3 && (
                        <span className="text-neutral-400 text-xs">
                          +{session.metadata.observedTitles.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}