let movements = [];
let mirrorActive = false;

chrome.storage.local.get(["mirror_active"], (result) => {
  mirrorActive = result.mirror_active || false;
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.mirror_active) {
    mirrorActive = changes.mirror_active.newValue;
  }
});

function shouldTrackUrl(url) {
  if (!url) return false;
  if (url.startsWith('chrome://')) return false;
  if (url === 'about:blank') return false;
  return true;
}

document.addEventListener("mousemove", (event) => {
  if (!mirrorActive) return;
  if (!shouldTrackUrl(window.location.href)) return;

  movements.push({
    x: event.clientX,
    y: event.clientY,
    timestamp: Date.now(),
    url: window.location.href,
    title: document.title,
  });

  if (movements.length > 1000) {
    movements.shift();
  }

  chrome.storage.local.set({
    mirror_movements: movements,
  });
});