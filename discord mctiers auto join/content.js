let interval = null;
let clickDelay = 1000; // default 1 second

function updateStatus(text) {
  console.log("STATUS:", text);
  chrome.storage.local.set({ status: text });
}

function start() {
  if (interval) return;

  interval = setInterval(() => {
    // Get all spans and buttons on the page
    let elements = Array.from(document.querySelectorAll('span, button'));

    // Detect statuses
    let joined = elements.some(el => el.innerText.toLowerCase().includes('joined queue'));
    let full = elements.some(el => el.innerText.toLowerCase().includes('queue is full'));
    let targetButtons = Array.from(document.querySelectorAll('button'))
      .filter(btn => btn.innerText.toLowerCase().includes('join queue'));

    if (joined) {
      updateStatus("Joined Queue");
      stop();
      return;
    }

    if (full) {
      if (clickDelay !== 3000) {
        clickDelay = 3000;
        updateStatus("Queue Full - slowing clicks");
        stop();
        start(); // restart with new delay
        return;
      }
    } else {
      clickDelay = 1000;
      if (targetButtons.length > 0) {
        updateStatus("Clicking Join Queue");
      } else {
        updateStatus("Idle");
      }
    }

    if (targetButtons.length > 0) {
      console.log("FOUND BUTTON, CLICKING");
      targetButtons[targetButtons.length - 1].click();
    }

  }, clickDelay);
}

function stop() {
  if (interval) {
    clearInterval(interval);
    interval = null;
    console.log("STOPPED");
    updateStatus("Idle");
  }
}

// Auto-start if toggle is on
chrome.storage.local.get("running", (data) => {
  if (data.running) start();
});

// Listen for toggle changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.running) {
    if (changes.running.newValue) {
      start();
    } else {
      stop();
    }
  }
});