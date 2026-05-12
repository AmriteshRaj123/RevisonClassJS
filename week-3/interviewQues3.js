// 1. What is Callback?

// A callback is a function passed as an argument to another function and executed later.

// Example
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Bye!");
}

greet("Amritesh", sayBye);


// Output
// Hello Amritesh
// Bye!
// A callback is a function that is passed into another function and called later after a task is completed.




// 2. What is Callback Hell?

// When multiple callbacks are nested inside each other, making code difficult to read and manage, it is called callback hell.

// Example
login(function() {
    getUser(function() {
        getPosts(function() {
            displayPosts(function() {
                console.log("Done");
            });
        });
    });
});

// This creates a “pyramid” structure and becomes hard to debug.

// Solution
// Promises
// Async/Await
// Short Interview Answer

// Callback hell is a situation where many nested callbacks make code complex and unreadable.




//3. Sync vs Async JavaScript
// | Synchronous (Sync)    | Asynchronous (Async)     |
// | --------------------- | ------------------------ |
// | Executes line by line | Does not wait            |
// | Blocks next code      | Runs tasks in background |
// | Simple execution      | Better performance       |

//Synchronous Example
console.log("Start");
console.log("Middle");
console.log("End");
// Output
// Start
// Middle
// End

// Asynchronous Example
console.log("Start");

setTimeout(() => {
    console.log("Hello");
}, 2000);

console.log("End");
// output
// Start
// End
// Hello



//4. Event Loop Basics

// JavaScript is single-threaded, but it can handle asynchronous tasks using the event loop.

// The event loop checks:

// 1. Call Stack
// 2. Web APIs
// 3. Callback Queue

// and moves completed async tasks to execution.

// Flow of Event Loop
// Call Stack → Web APIs → Callback Queue → Event Loop
// Example
console.log("Start");

setTimeout(() => {
    console.log("Timer Done");
}, 1000);

console.log("End");
// 1. Execution
// 2. Start prints
// 3. setTimeout goes to Web API
// 4. End prints
// 5. After 1 second, callback goes to queue
// 6. Event loop sends it to call stack
// 7. Timer Done prints

// output 
// Start
// End
// Timer Done


// Short Interview Answers
// Q. What is callback?

// A callback is a function passed to another function to run later.

// Q. What is callback hell?

// Nested callbacks creating unreadable and difficult code.

// Q. Difference between sync and async JS?

// Sync runs step-by-step; async runs tasks without blocking execution.

// Q. What is the event loop?

// The event loop manages asynchronous operations in JavaScript by handling the call stack and callback queue.






// MUST PRACTICE CODING
// Convert callback → promise
// Convert promise → async/await
// API fetch + display data
// Error handling
// Promise chaining


// 1. Convert Callback → Promise

// Callback Version
function getData(callback) {
    setTimeout(() => {
        callback("Data received");
    }, 2000);
}

getData((data) => {
    console.log(data);
});



//Promise Version
function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

getData()
    .then((data) => {
        console.log(data);
    });


    // 2. Convert Promise → Async/Await
    //    Promise Version

    function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Amritesh");
        }, 1000);
    });
}

fetchUser()
    .then((user) => {
        console.log(user);
    });

    // Async/Await Version
    function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Amritesh");
        }, 1000);
    });
}

async function getUser() {
    const user = await fetchUser();
    console.log(user);
}

getUser();

// 3. API Fetch + Display Data

// Example Using Fetch API
async function getPosts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    const data = await response.json();

    data.slice(0, 5).forEach((post) => {
        console.log(post.title);
    });
}

getPosts();

// Display Data in HTML
//<ul id="list"></ul>

/* <script>
async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const users = await response.json();

    const list = document.getElementById("list");

    users.forEach((user) => {
        const li = document.createElement("li");
        li.innerText = user.name;
        list.appendChild(li);
    });
}

getUsers();
</script> */

// 4. Error Handling
// Using try...catch

async function getData() {
    try {
        const response = await fetch("https://wrongurl.com/data");

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

getData();

// Promise Error Handling

fetch("https://wrongurl.com/data")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error));

//     5. Promise Chaining

// Promise chaining means using multiple .then() methods one after another.

// Example

function step1() {
    return Promise.resolve("Step 1 completed");
}

function step2(data) {
    console.log(data);
    return Promise.resolve("Step 2 completed");
}

function step3(data) {
    console.log(data);
    return Promise.resolve("Step 3 completed");
}

step1()
    .then(step2)
    .then(step3)
    .then((data) => {
        console.log(data);
    });

    // output 
// Step 1 completed
// Step 2 completed
// Step 3 completed

// Short Interview Answers
// Q. Why use Promises instead of callbacks?

// Promises make asynchronous code cleaner and avoid callback hell.

// Q. Why use async/await?

// Async/await makes asynchronous code look synchronous and easier to read.

// Q. What is promise chaining?

// Using multiple .then() methods sequentially to handle async operations.

// Q. How do you handle errors in async code?

// Using .catch() with promises or try...catch with async/await.

// Q. What is Fetch API?

// Fetch API is used to make HTTP requests and get data from servers/APIs.