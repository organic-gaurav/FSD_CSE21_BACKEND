# Experiment 1: Events and the Node.js Event Loop

## Objectives
1. Create a custom `EventEmitter` that triggers `"greet"` and `"exit"` events.
2. Simulate DOM-like event handling in Node.js using the `events` module.
3. Visualize the Node.js event loop execution order using `setTimeout`, `setImmediate`, `Promise`, and `process.nextTick`.

## Files
- `01-custom-event-emitter.js` — Custom class extending `EventEmitter` with `"greet"` and `"exit"` events.
- `02-dom-like-event-handling.js` — `DOMElement`, `ButtonElement`, and `DOMEvent` supporting `addEventListener`, `removeEventListener`, `dispatchEvent`, `preventDefault`, and `stopPropagation` bubbling.
- `03-event-loop-visualization.js` — Demonstrates Call Stack, `process.nextTick`, Promise microtasks, Timers phase (`setTimeout`), I/O Poll phase (`fs.readFile`), and Check phase (`setImmediate`).

## How to Run
```bash
npm run part1
npm run part2
npm run part3
# or run all three:
npm start
```
