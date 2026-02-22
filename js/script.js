const colorBox = document.querySelector(".color");
const copyColor = document.querySelector(".copy-color");
const generateColor = document.querySelector(".generate-color");
const resultContainer = document.querySelector(".result-container");
const result = document.querySelector(".copied-result");

colorBox.addEventListener("mouseenter", () => {
    copyColor.style.opacity = 1;
});

colorBox.addEventListener("mouseleave", () => {
    copyColor.style.opacity = 0;
});

const colorCodeLetters = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
];
let colorGenerated = [];

function randomColor(arr) {
    let generated = [];
    for (let i = 0; i < 6; i++) {
        const randomNum = Math.trunc(Math.random() * arr.length);
        generated.push(arr[randomNum]);
    }
    return `#${generated.join("")}`;
}

let color = randomColor(colorCodeLetters);

window.addEventListener("load", () => {
    colorBox.style.backgroundColor = color;
});

generateColor.addEventListener("click", () => {
    color = randomColor(colorCodeLetters);
    colorBox.style.backgroundColor = color;
});

copyColor.addEventListener("click", () => {
    if (color) {
        navigator.clipboard.writeText(color);
        result.textContent = `Copied ${color} to clipboard!`;
        resultContainer.style.opacity = 1;
        result.style.opacity = 1;
        setTimeout(() => {
            resultContainer.style.opacity = 0;
            result.style.opacity = 0;
        }, 1000);
        // alert(`Copied ${color} to clipboard!`);
    } else {
        alert("Generate a color first!");
    }
});
