// Mirror Extension Popup Script

document.addEventListener('DOMContentLoaded', function() {
  const startBtn = document.getElementById('startBtn');
  const endBtn = document.getElementById('endBtn');
  const statusDiv = document.getElementById('status');
  const timerDiv = document.getElementById('timer');
  const eventCountDiv = document.getElementById('eventCount');

  let sessionTimer = null;
  let startTime = null;

  // Load current session state
  function loadSessionState() {
    chrome.storage.local.get(['mirror_active', 'mirror_started_at', 'mirror_events'], function(result) {
      const isActive = result.mirror_active || false;
      startTime = result.mirror_started_at;

      updateUI(isActive, result.mirror_events || []);

      if (isActive && startTime) {
        startTimer();
      }
    });
  }

  // Update UI based on session state
  function updateUI(isActive, events) {
    if (isActive) {
      startBtn.disabled = true;
      startBtn.textContent = 'Session Active';
      endBtn.disabled = false;
      endBtn.textContent = 'End Reflection Session';
      statusDiv.textContent = 'Session Active';
      statusDiv.style.color = '#4CAF50'; // Green
      eventCountDiv.textContent = `Events: ${events.length}`;
    } else {
      startBtn.disabled = false;
      startBtn.textContent = 'Start Reflection Session';
      endBtn.disabled = true;
      endBtn.textContent = 'Session Inactive';
      statusDiv.textContent = 'Session Inactive';
      statusDiv.style.color = '#999';
      eventCountDiv.textContent = '';
      stopTimer();
    }
  }

  // Start session timer
  function startTimer() {
    if (sessionTimer) clearInterval(sessionTimer);

    sessionTimer = setInterval(() => {
      if (startTime) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        timerDiv.textContent = `Duration: ${minutes}:${seconds.toString().padStart(2, '0')}`;
      }
    }, 1000);
  }

  // Stop session timer
  function stopTimer() {
    if (sessionTimer) {
      clearInterval(sessionTimer);
      sessionTimer = null;
    }
    timerDiv.textContent = '';
  }

  // Start session
  startBtn.addEventListener('click', function() {
    chrome.storage.local.set({
      mirror_active: true,
      mirror_events: [],
      mirror_started_at: Date.now()
    }, function() {
      loadSessionState();
    });
  });

  // End session
  endBtn.addEventListener('click', function() {
    chrome.storage.local.get(['mirror_events', 'mirror_started_at'], function(result) {
  const rawEvents = result.mirror_events || [];
      const uniqueTitles = [...new Set(rawEvents.map(event => event.title).filter(Boolean))];

      const newSession = {
        id: crypto.randomUUID(),
        startedAt: result.mirror_started_at,
        endedAt: Date.now(),
        rawEvents,
        metadata: {
          totalEvents: rawEvents.length,
          uniqueSitesVisited: uniqueTitles.length,
          sessionDuration: Date.now() - result.mirror_started_at,
          observedTitles: uniqueTitles.slice(0, 10)
        }
      };

      // Get existing sessions and add new one
      chrome.storage.local.get(['mirror_sessions'], function(sessionResult) {
        const sessions = sessionResult.mirror_sessions || [];
        sessions.push(newSession);

        chrome.storage.local.set({
          mirror_active: false,
          mirror_events: [],
          mirror_sessions: sessions
        }, function() {
          loadSessionState();
        });
      });
    });
  });

  // Initial load
  loadSessionState();
});