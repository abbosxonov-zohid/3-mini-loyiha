function showInfo() {
    document.getElementById("result").innerHTML = "Matn o'zgardi!"
}

function randomNumber() {
    let num = Math.floor(Math.random() * 100);
    document.getElementById("number").innerHTML = num;
}

function changeColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}