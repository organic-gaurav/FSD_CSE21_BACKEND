/**
 * Experiment 1.1: Custom EventEmitter that triggers "greet" and "exit" events.
 */
const EventEmitter = require("events");

class CustomEmitter extends EventEmitter {
  greet(name = "Student") {
    this.emit("greet", name);
  }

  exit(reason = "Session completed") {
    this.emit("exit", reason);
  }
}

const emitter = new CustomEmitter();

// Register listeners for "greet" and "exit"
emitter.on("greet", (name) => {
  console.log(`[greet] Hello, ${name}! Welcome to the Node.js EventEmitter demo.`);
});

emitter.once("exit", (reason) => {
  console.log(`[exit] Application exiting. Reason: ${reason}`);
});

console.log("--- Experiment 1.1: Custom EventEmitter ---");
emitter.greet("Alice");
emitter.emit("greet", "Bob");
emitter.exit("User requested shutdown");
// Emitting "exit" a second time has no effect because it was registered with .once()
emitter.exit("Duplicate exit signal (ignored)");
