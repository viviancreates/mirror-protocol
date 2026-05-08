let movements = [];

document.addEventListener("mousemove", (event) => {
  movements.push({
    x: event.clientX,
    y: event.clientY,
    timestamp: Date.now(),
    url: window.location.href,
    title: document.title,
  });

  if (movements.length > 200) {
    movements.shift();
  }

  chrome.storage.local.set({
    mirror_movements: movements,
  });
});