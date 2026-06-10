let textarea = document.getElementById("txt");
let count = document.getElementById("count");

function updateCount() {
    count.textContent = textarea.value.length;
}

textarea.addEventListener("input", updateCount);