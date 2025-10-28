const background = document.querySelector("body");
const btn = document.getElementById("btn");
const color = document.getElementById("color");



btn.addEventListener("click", () => {
    const randomColor = Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    const finalColor = "#" + randomColor;
    background.style.backgroundColor = finalColor;
    color.textContent = finalColor;
});