### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

getElementById:
- Use when selecting one element by its unique ID.
- Very fast and simple to use.

getElementsByClassName:
- Selects many elements with same class name.
- Returns something like a list but not a real array.

querySelector:
- Selects first matching element.
- Uses CSS selector style.

querySelectorAll:
- Selects all matching elements.
- Very useful when working with multiple cards or buttons.

Basically:
- One element → getElementById  
- Many elements → querySelectorAll  


### 2. How do you create and insert a new element into the DOM?

First we create element using createElement().
Then we add text or HTML inside.
Finally we add it to page using appendChild().

Example:const div = document.createElement("div");
div.textContent = "Hello World";
document.body.appendChild(div);


In my project, I used this idea to create job cards dynamically.


### 3. What is Event Bubbling? And how does it work?

Event bubbling is when an event starts from the element you clicked and then goes up to parent elements.
Like if you click a button inside a card, sometimes the card or container can also detect the click.
It moves from child → parent → body.


### 4. What is Event Delegation in JavaScript? Why is it useful?

Event delegation means putting one event listener on a parent instead of many listeners on children.

It is useful because:
- Better performance
- Good for dynamic elements (like my job cards)

Since my cards are created using JavaScript, delegation can help sometimes.


### 5. What is the difference between preventDefault() and stopPropagation()?

preventDefault():
- Stops default browser actions.
Example: stopping form submit or link opening.

stopPropagation():
- Stops event from going to parent elements.

Example:event.preventDefault();
event.stopPropagation();

