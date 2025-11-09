const number = document.querySelector("#number");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");

let count = 0;

plusBtn.addEventListener("click", function () {
  count++;
  number.textContent = count;
});

minusBtn.addEventListener("click", function () {
  count--;
  number.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  number.textContent = count;
});

const colorDisplay = document.getElementById("colorDisplay");
const buttons = document.querySelectorAll(".color-btn");
const historyContainer = document.getElementById("historyColors");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedColor = button.style.backgroundColor;

    colorDisplay.style.backgroundColor = selectedColor;

    const colorBox = document.createElement("div");
    colorBox.classList.add("color-box");
    colorBox.style.backgroundColor = selectedColor;

    historyContainer.appendChild(colorBox);
  });
});


   const input = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", function() {
      const taskText = input.value.trim();

      if (taskText !== "") {
        const li = document.createElement("li");
        li.textContent = taskText;
        taskList.appendChild(li);
        input.value = ""; 
      }
    });

    input.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        addBtn.click();
      }
    });