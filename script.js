function openFetures() {
    var allElems = document.querySelectorAll(".elem");
    var fullElemsPage = document.querySelectorAll(".fullElem");
    var allfullElemsBackbtn = document.querySelectorAll(".fullElem .back");
    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            fullElemsPage[elem.id].style.display = "block";

        })
    })

    allfullElemsBackbtn.forEach(function (back, index) {
        back.addEventListener("click", function () {
            //console.log(back.id);
            fullElemsPage[index].style.display = "none";

        })
    })
}
openFetures();

let form = document.querySelector(".addTask form");
let taskInput = document.querySelector(".addTask form #task-input");
let taskDetailsInput = document.querySelector(".addTask form textarea");
let taskCheckbox = document.querySelector(".addTask form #check");
let currentTask = []
if(localStorage.getItem('currentTask')){
    currentTask = JSON.parse(localStorage.getItem('currentTask'))
}
else{
    console.log('Task List Empty');    
}

function renderTask() {
    var allTask = document.querySelector(".allTask");
    var sum = ''
    currentTask.forEach(function (elem) {
        sum += `<div class="task">
                        <h5>${elem.task}<span class=${elem.imp}>Imp</span></h5>
                    <button>Mark has Completed</button>
                    </div> `
    })
    allTask.innerHTML = sum
}
renderTask();

form.addEventListener("submit", function (e) {
    e.preventDefault();
    // console.log(taskInput.value);
    // console.log(taskDetailsInput.value);
    // console.log(taskCheckbox.checked);
    currentTask.push({ task: taskInput.value, details: taskDetailsInput.value, imp: taskCheckbox.checked })
    localStorage.setItem('currentTask',JSON.stringify(currentTask));
    taskInput.value =''
    taskDetailsInput.value = ''
    taskCheckbox.checked = false

    renderTask();
})

