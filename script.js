function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="complete-btn">✔</button>
      <button class="delete-btn">X</button>
    </div>
  `;

  const completeBtn = li.querySelector(".complete-btn");
  const deleteBtn = li.querySelector(".delete-btn");

  completeBtn.addEventListener("click", function () {
    completeTask(li);
  });

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function completeTask(taskItem) {
  taskItem.querySelector(".complete-btn").remove();
  document.getElementById("completedList").appendChild(taskItem);
}
