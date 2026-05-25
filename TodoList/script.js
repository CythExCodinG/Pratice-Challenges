const addTask = () => {
  const input = document.getElementById("taskIn");
  const text = input.value;
  const newTask = JSON.parse(localStorage.getItem("tasks")) || [];

  newTask.push(text)
  localStorage.setItem("tasks", JSON.stringify(newTask));
  console.log(localStorage.getItem("tasks"))
  const display = document.getElementById("showOutput");
  display.innerHTML += `<div class="w-[70%] mt-2 px-2 py-1 rounded-sm flex bg-slate-900 justify-start text-xl">
        <span class="text-emerald-500">${text}</span>
      </div>`
}

