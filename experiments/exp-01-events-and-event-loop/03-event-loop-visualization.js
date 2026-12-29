/**
 * Experiment 1.3: Visualize the Node.js Event Loop using setTimeout, setImmediate,
 * Promise microtasks, and process.nextTick.
 */
const fs = require("fs");

let step = 1;
const logPhase = (phase, message) => {
  console.log(`[Step ${String(step++).padStart(2, "0")}] [${phase}] ${message}`);
};

console.log("=== Experiment 1.3: Node.js Event Loop Visualization ===");
logPhase("Sync", "1. Script execution starts (Call Stack)");

process.nextTick(() => {
  logPhase("nextTick", "process.nextTick #1 (runs before other microtasks)");
});

Promise.resolve().then(() => {
  logPhase("Microtask", "Promise.then #1 (Promise microtask queue)");
  process.nextTick(() => {
    logPhase("nextTick", "Nested process.nextTick inside Promise.then");
  });
});

setTimeout(() => {
  logPhase("Timers Phase", "setTimeout(0) #1");
}, 0);

setImmediate(() => {
  logPhase("Check Phase", "setImmediate #1");
});

// Inside an I/O callback (Poll phase), setImmediate ALWAYS runs before setTimeout(0)
fs.readFile(__filename, () => {
  logPhase("I/O Poll Phase", "fs.readFile callback started");

  setTimeout(() => {
    logPhase("Timers Phase", "setTimeout(0) inside I/O (runs AFTER setImmediate)");
  }, 0);

  setImmediate(() => {
    logPhase("Check Phase", "setImmediate inside I/O (always runs BEFORE setTimeout(0))");
  });

  Promise.resolve().then(() => {
    logPhase("Microtask", "Promise.then inside I/O callback");
  });

  process.nextTick(() => {
    logPhase("nextTick", "process.nextTick inside I/O callback");
  });

  logPhase("I/O Poll Phase", "fs.readFile callback finished");
});

logPhase("Sync", "2. Synchronous top-level code finished");
