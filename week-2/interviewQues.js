// **Interview Questions**

// 1* innerText vs innerHTML
// innerText shows only text, while innerHTML shows HTML tags and content.
// | innerText         | innerHTML                |
// | ----------------- | ------------------------ |
// | Returns only text | Returns HTML content     |
// | Ignores HTML tags | Includes HTML tags       |
// | Safer             | Can insert HTML elements |



// 2* Event bubbling vs capturing
// Bubbling goes from child to parent, while capturing goes from parent to child.
// Event bubbling ------ Child → Parent → Grandparent
<div id="parent">
  <button id="child">Click</button>
</div>

// capturing----------Grandparent → Parent → Child
parent.addEventListener("click", function(){
   console.log("Parent");
}, true);


// 3* addEventListener vs onclick
//addEventListener can attach multiple events and supports capturing/bubbling, while onclick supports only one event handler.
// Example - onclick 
button.onclick = function(){
   console.log("Button clicked");
}

// Example - addEventListener
button.addEventListener("click", function(){
   console.log("Button clicked");
});


// 4* What is DOM?
// DOM is a programming interface for HTML documents that allows JavaScript to access and modify webpage elements.
// DOM stands for Document Object Model.
// It is a structure created by the browser that represents the HTML page as objects.

// JavaScript uses the DOM to:

// Change content
// Change styles
// Add/remove elements
// Handle events

<body>
   <p id="demo">Hello</p>

<script>
document.getElementById("demo").innerText = "Hi Amritesh";
</script> 
</body>


console.log("interview question")

