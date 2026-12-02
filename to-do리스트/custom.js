//html요소 가지고 오기
let user = document.querySelector("#user");
let add = document.querySelector("#add");
let taskBoard = document.querySelector("#taskBoard");
let taskList = [];

//input으로 입력한 내용을 담을 수 있는 배열(taskList)
//+를 입력하면 input으로 입력한 값을 가지고 오고 입력한 내용을 taskList에 push
add.addEventListener("click", () => {
  let taskContent = user.value;
  // console.log(taskContent)
  taskList.push(taskContent);
  //   console.log(taskList)
  render();
  //input내용 자동으로 없애기
  user.value = "";
});
function render() {
  console.log(taskList);
  ((taskBoard.innerHTML = ""),
    taskList.forEach((item) => {
      task = ` <div class="task">
          <div>${item}</div>
          <div>
            <button>check</button>
            <button>delete</button>
        </div>
        </div`;

      // taskBoard.innerHTML = taskBoard
      // innerHTMl + task;
      taskBoard.innerHTML += task;
    }));
}
