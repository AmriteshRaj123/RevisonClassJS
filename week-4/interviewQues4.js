// Interview Questions
// What is Node.js?
// Blocking vs non-blocking?
// Event loop in Node?
// Why is Node single-threaded?


// 1. What is Node.js?
// Node.js is a JavaScript runtime environment that allows JavaScript to run outside the browser.
// It is built on:


// Chrome V8 Engine
// Event-driven architecture
// Non-blocking I/O model

// Node.js is mainly used for:

// Backend development
// APIs
// Real-time applications
// Chat apps
// Streaming apps



// Example
console.log("Hello from Node.js");
// Short Interview Answer
// Node.js is a runtime environment that allows JavaScript to run on the server side using the V8 engine.





// 2. Blocking vs Non-Blocking
// BlockingNon-BlockingCode waits for task completionCode continues executionSlower for large tasksFaster and efficientSynchronousAsynchronous

// Blocking Example
const fs = require("fs");

const data = fs.readFileSync("demo.txt", "utf-8");

console.log(data);

console.log("Finished");

// Non-Blocking Example
const fs = require("fs");

fs.readFile("demo.txt", "utf-8", (err, data) => {
    console.log(data);
});

console.log("Finished");

// output
// Finishedfile content...
// Node does not wait for file reading.

// Short Interview Answer
// Blocking operations stop program execution until the task completes, while non-blocking operations allow other code to run simultaneously.




// 3. Event Loop in Node.js
// The event loop handles asynchronous operations in Node.js.
// Node.js:
// Executes synchronous code first
// Sends async tasks to background
// Moves completed tasks to callback queue
// Event loop pushes them to call stack



Example
console.log("Start");

setTimeout(() => {
    console.log("Timer Done");
}, 1000);

console.log("End");

// output 
// Start
// End
// Timer Done


// Event Loop Flow
// Call Stack → Node APIs → Callback Queue → Event Loop

// Short Interview Answer
// The event loop allows Node.js to handle asynchronous operations without blocking the main thread.







// 4. Why is Node.js Single-Threaded?
// Node.js uses a single main thread to handle requests.
// Instead of creating multiple threads for each request:

// It uses the event loop
// Uses asynchronous operations
// Handles many clients efficiently

// This makes Node.js:

// Fast
// Lightweight
// Scalable



// Why Single-Threaded is Good
// Less memory usage
// Faster context switching
// Better for I/O operations

// Important Point

// Although JavaScript runs on a single thread, Node.js internally uses:

// Worker threads
// Thread pool (libuv)

// for heavy tasks like:

// File system
// Networking
// Database operations

//Short Interview Answer
// Node.js is single-threaded to efficiently handle multiple requests using asynchronous programming and the event loop instead of creating separate threads for each request.