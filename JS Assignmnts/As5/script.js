function countWord() {
    let text = document.getElementById("text").value;
    let word = document.getElementById("word").value;
    let words = text.split(" ");
    let count = 0;
    for(let i = 0; i < words.length; i++) {
        if(words[i] == word) {
            count++;
        }
    }
    document.getElementById("result").innerHTML = count;
}