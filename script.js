const sizeButton = document.querySelector("#sizeBtn");
const resetButton = document.querySelector("#resetBtn");
const containerEle = document.querySelector(".container");
sizeButton.addEventListener("click", () => {
  const size = Number(prompt("Please enter your size"));

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.style.width = `calc(100% / ${size})`;
    div.style.height = `calc(100% / ${size})`;
    div.classList.add("square");
    containerEle.appendChild(div);
  }
});
