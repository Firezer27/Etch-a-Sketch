const sizeButton = document.querySelector("#sizeBtn");
const resetButton = document.querySelector("#resetBtn");
const containerEle = document.querySelector(".container");
sizeButton.addEventListener("click", () => {
  const size = Number(prompt("Please enter your size"));
  if (size > 100) {
    return;
  }
  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.style.width = `calc(100% / ${size})`;
    div.style.height = `calc(100% / ${size})`;
    div.classList.add("square");
    // div.addEventListener("mouseover", () => {
    //   div.classList.add("trail");
    // });
    containerEle.appendChild(div);
  }
});

containerEle.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("square")) {
    e.target.style.backgroundColor = "blue";
  }
});
