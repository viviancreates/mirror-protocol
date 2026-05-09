function buildSession(rawEvents, startedAt, existingSessions) {
  const safeStartedAt = startedAt || Date.now();

  const uniqueTitles = [
    ...new Set(rawEvents.map((event) => event.title).filter(Boolean)),
  ];

  return {
    id: crypto.randomUUID(),
    startedAt: safeStartedAt,
    endedAt: Date.now(),
    rawEvents,
    metadata: {
      totalEvents: rawEvents.length,
      uniqueSitesVisited: uniqueTitles.length,
      sessionDuration: Date.now() - safeStartedAt,
      observedTitles: uniqueTitles.slice(0, 10),
    },
  };
}

function endMirrorSession(sendResponse) {
  chrome.storage.local.get(
    ["mirror_movements", "mirror_started_at", "mirror_sessions"],
    (result) => {
      const rawEvents = result.mirror_movements || [];
      const existingSessions = result.mirror_sessions || [];
      const newSession = buildSession(
        rawEvents,
        result.mirror_started_at,
        existingSessions
      );

      chrome.storage.local.set(
        {
          mirror_active: false,
          mirror_movements: [],
          mirror_sessions: [newSession, ...existingSessions],
        },
        () => {
          sendResponse({ success: true, session: newSession });
        }
      );
    }
  );
}

chrome.runtime.onMessageExternal.addListener((request, sender, sendResponse) => {
  if (request.action === "getMirrorSessions") {
    chrome.storage.local.get(["mirror_sessions"], (result) => {
      sendResponse({
        sessions: result.mirror_sessions || [],
      });
    });

    return true;
  }

  if (request.action === "getMirrorStatus") {
    chrome.storage.local.get(["mirror_active"], (result) => {
      sendResponse({
        active: result.mirror_active || false,
      });
    });

    return true;
  }

  if (request.action === "startMirrorSession") {
    chrome.storage.local.set(
      {
        mirror_active: true,
        mirror_movements: [],
        mirror_started_at: Date.now(),
      },
      () => {
        sendResponse({ success: true });
      }
    );

    return true;
  }

  if (request.action === "endMirrorSession") {
    endMirrorSession(sendResponse);
    return true;
  }

  sendResponse({ success: false, error: "Unknown action" });
  return false;
});