'use strict';

const { EventEmitter } = require('node:events');

// Custom events
const customEvents = new EventEmitter();
customEvents.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});
customEvents.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

customEvents.emit('greet', 'Student');
customEvents.emit('exit', 0);

// Simulate a DOM-like button with two click listeners.
const button = new EventEmitter();
button.on('click', () => console.log('Listener 1: button clicked'));
button.on('click', () => console.log('Listener 2: update interface'));
button.emit('click');

// Observe synchronous execution and queued callbacks.
console.log('1. Synchronous start');
process.nextTick(() => console.log('3. process.nextTick callback'));
setTimeout(() => console.log('4. setTimeout callback'), 0);
setImmediate(() => console.log('4. setImmediate callback'));
console.log('2. Synchronous end');
