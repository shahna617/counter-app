let count = 0;
const display = document.getElementById("count");

function updateCount() {
    display.textContent = count;

    if (count > 0) {
        display.style.color = "green";
    } else if (count < 0) {
        display.style.color = "red";
    } else {
        display.style.color = "black";
    }
}

function increase() {
    count++;
    updateCount();
}

function decrease() {
    count--;
    updateCount();
}

function reset() {
    count = 0;
    updateCount();
}
