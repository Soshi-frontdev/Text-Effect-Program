const text = "WELCOME TO MY CHANNEL";
const span1 = document.querySelector("#hid .text");
const span2 = document.querySelector("#hid .cursor");

let idx = 0;
span1.textContent = "";
span2.textContent = "_";

// Blink cursor
setInterval(() => {
    span2.textContent = span2.textContent === "_" ? "" : "_";
}, 400);

// Typewriter effect (run once)
const typeInterval = setInterval(() => {
    if (idx <= text.length) {
        span1.textContent = text.slice(0, idx);
        idx++;
    } else {
        clearInterval(typeInterval);
    }
}, 240);