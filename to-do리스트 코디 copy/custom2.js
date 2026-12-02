//html요소 가지고 오기
let user = document.querySelector("#user");
let add = document.querySelector("#add");
let taskBoard = document.querySelector("#taskBoard");
let taskList = [];

//input으로 입력한 내용을 담을 수 있는 배열(taskList)
//+를 입력하면 input으로 입력한 값을 가지고 오고 입력한 내용을 taskList에 push
add.addEventListener("click", () => {
  //delete의 순번을 만들어줄것임
  let task = {
    id: Date.now(), //번호가 됨
    taskContent: user.value, //입력한 내용
  };

  // let taskContent = user.value; 객체안에 들어갈거라 필요없음
  // console.log(taskContent)
  taskList.push(task); //배열에 task에 있는 번호, 내용을 넣음
  console.log(taskList);
  render();
  //input내용 자동으로 없애기
  user.value = "";
});
function render() {
  // console.log(taskList);
  ((taskBoard.innerHTML = ""),
    taskList.forEach((item) => {
      task = ` <div class="task">
          <div>${item.taskContent}&ensp;<span class="badge bg-primary">New </span></div>
        
          <div>
            <button type="button" class="btn btn-outline-primary">check</button>
            <button type="button" class="btn btn-outline-danger" onclick="deleteTask(${item.id})">delete</button>
        </div>
        </div>`;

      // taskBoard.innerHTML = taskBoard
      // innerHTMl + task;
      taskBoard.innerHTML += task;
    }));
  // 애니메이션 실행
  let tasks = document.querySelectorAll(".task:last-child");

  setTimeout(() => {
    tasks.forEach((item) => {
      item.classList.add("show");
    });
  }, 50);
}

function deleteTask(id) {
  // console.log("delete");
  // console.log(id);

  console.log("삭제전", taskList);
  taskList = taskList.filter((task) => {
    return task.id != id; //배열에 있는 아이디와 deleteTask가 받은 id가 같지 않으면 새롭게 배열을 만들어서 화면에 보이게 하면 됨
  });
  console.log("삭제후", taskList);
  render();
}
