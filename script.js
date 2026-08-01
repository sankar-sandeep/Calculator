const display = document.getElementById("display");
const history = document.getElementById("history");

// Initial display
display.value = "0";

// Add number/operator
function append(value) {
    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear display and history
function clearDisplay(){

    display.value = "0";

    history.innerHTML = "";

    localStorage.removeItem("history");

}

// Delete one character
function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }
}

// Calculate result
function calculate(){

    try{

        const expression = display.value;

        const result = eval(expression);

        display.value = result;

        history.innerHTML += `<p>${expression} = ${result}</p>`;

        localStorage.setItem("history",history.innerHTML);

    }

    catch{

        display.value = "Error";

    }

}

// Keyboard Support
document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        append(key);
    }

    if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }

});
function updateTime(){

    const now = new Date();

    const options = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    document.getElementById("time").textContent =
        now.toLocaleTimeString([], options);

}

setInterval(updateTime, 1000);

updateTime();
function toggleTheme(){

    document.body.classList.toggle("light");

    const btn = document.getElementById("theme-btn");

    if(document.body.classList.contains("light")){
        btn.innerHTML = "☀️";
    }else{
        btn.innerHTML = "🌙";
    }

}
const savedHistory = localStorage.getItem("history");

if(savedHistory){

    history.innerHTML = savedHistory;

}
function copyAnswer(){

    navigator.clipboard.writeText(display.value);

    alert("Copied!");

}
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        const circle = document.createElement("span");

        const diameter = Math.max(button.clientWidth, button.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;

        circle.style.left = `${e.clientX - button.offsetLeft - radius}px`;

        circle.style.top = `${e.clientY - button.offsetTop - radius}px`;

        circle.classList.add("ripple");

        const ripple = button.getElementsByClassName("ripple")[0];

        if(ripple){
            ripple.remove();
        }

        button.appendChild(circle);

    });

});