let button = document.getElementById("toggle");
let resetButton = document.getElementById("reset");
let statusSpan = document.getElementById("status");

let discordBtn = document.getElementById("discordBtn");
let githubBtn = document.getElementById("githubBtn");

// Set your links here
const discordLink = "https://discord.com/users/1115601009285279744";
const githubLink = "https://github.com/asnreal";

// Initialize button and status
chrome.storage.local.get(["running", "status"], (data) => {
  button.textContent = data.running ? "Stop" : "Start";
  statusSpan.textContent = data.status || "Idle";
});

// Toggle start/stop
button.onclick = () => {
  chrome.storage.local.get("running", (data) => {
    let newState = !data.running;
    chrome.storage.local.set({ running: newState });
    button.textContent = newState ? "Stop" : "Start";
  });
};

// Reset status
resetButton.onclick = () => {
  chrome.storage.local.set({ status: "Idle" });
  statusSpan.textContent = "Idle";
};

// Open links in new tab
discordBtn.onclick = () => window.open(discordLink, "_blank");
githubBtn.onclick = () => window.open(githubLink, "_blank");