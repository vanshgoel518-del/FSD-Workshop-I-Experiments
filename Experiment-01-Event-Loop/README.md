# Experiment 01 — Event Loop

## Aim
Understand Node.js EventEmitter, custom events, simulated button listeners and callback execution order.

## Requirements
Node.js 18 or later. No external packages are needed.

## Run
1. Open this folder in VS Code.
2. Open the terminal and run `node event-demo.js` or `npm start`.

## Expected result
~~~text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
2. Synchronous end
3. process.nextTick callback
4. setTimeout callback
4. setImmediate callback
~~~

The last two callbacks may appear in either order. Custom events and click listeners execute synchronously. The custom exit event prints a message and does not terminate the process.

## Result
The program demonstrates custom event listeners and the ordering of synchronous code, nextTick, timers and immediate callbacks.

Capture your actual terminal output as Experiment-01.png in the repository's output folder.
