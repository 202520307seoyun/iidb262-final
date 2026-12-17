const boxes = document.querySelectorAll(".grid .box");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((item) => item.classList.remove("selected"));
    box.classList.add("selected");
  });
});
