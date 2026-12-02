let user = document.querySelector("#user"),
  add = document.querySelector("#add"),
  taskBoard = document.querySelector("#taskBoard"),
  tabs = document.querySelectorAll(".tabs li");

let taskList = []; //입력한 내용 배열에 추가
let mode = "all";
let filterList = []; //진행중, 끝남이면 배열에 넣음
let list = [];
// console.log(Date.now());
function addTask() {
  if (user.value.trim() === "") return; // 빈 값 방지

  let task = {
    id: Date.now(),
    taskContent: user.value,
    isComplete: false,
  };

  taskList.push(task);
  filter();
  user.value = "";
}

add.addEventListener("click", addTask);

user.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

/*화면에 출력하는 함수*/
function render() {
  //   console.log("render");

  //화면 초기화
  taskBoard.innerHTML = "";

  if (mode == "all") {
    list = taskList;
  } else {
    list = filterList;
  }

  list.forEach((task) => {
    let card = `
     <div class="task">
            <div class="${task.isComplete == true ? "task-done" : ""}">${task.taskContent}&ensp;<span class="badge bg-primary">New </span></div>
            <div>
              <button type="button" class="btn btn-outline-primary" onclick="complete(${task.id})">check</button>
              <button type="button" class="btn btn-outline-danger" onclick = "deleteTask(${task.id})">delete</button>
            </div>
          </div> 
    `;
    taskBoard.innerHTML += card;
  });
    // 애니메이션 실행
  let tasks = document.querySelectorAll(".task:last-child");

  setTimeout(() => {
    tasks.forEach((item) => {
      item.classList.add("show");
    });
  }, 50);
}


/* 삭제함수 */
function deleteTask(id) {
  //   console.log("delete");
  //   console.log(id);
  taskList = taskList.filter((task) => {
    return task.id != id;
  });

  //   console.log(taskList);
  //   render();
  filter();
}

/*체크함수 */
function complete(id) {
  //   console.log(id);
  taskList.forEach((task) => {
    if (task.id == id) {
      task.isComplete = true;
    }
  });

  //   console.log(taskList);
  //   render();
  filter();
}

/*탭 클릭 */
// console.log(tabs);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // console.log(tab);

    tabs.forEach((item) => {
      item.classList.remove("on");
    });
    tab.classList.add("on");

    filter(tab);
  });
});

function filter(tab) {
  //   console.log(tab.id);

  //   console.log(tab);

  if (tab) {
    mode = tab.id;
  }

  filterList = [];

  if (mode == "all") {
    // console.log("모두");
    render();
  } else if (mode == "going") {
    // console.log("진행중");
    taskList.forEach((task) => {
      if (task.isComplete == false) {
        filterList.push(task);
      }
    });
    render();
  } else {
    // console.log("끝남");

    taskList.forEach((task) => {
      if (task.isComplete == true) {
        filterList.push(task);
      }
    });
    render();
  }
}
/* bg 클릭 이벤트 */
let bg = document.querySelector(".bg");
let bgImg = document.querySelector(".bg img");

bgImg.addEventListener("click", () => {
  bg.classList.add("hide");
});



