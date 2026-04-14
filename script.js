const sizeButton = document.querySelector("#sizeBtn");

sizeButton.addEventListener("click", () => {
  let sizeInput = Number(prompt("Please enter your size"));
  console.log(sizeInput);
});
