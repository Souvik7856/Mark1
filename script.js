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

function toDoList() {
    let form = document.querySelector(".addTask form");
    let taskInput = document.querySelector(".addTask form #task-input");
    let taskDetailsInput = document.querySelector(".addTask form textarea");
    let taskCheckbox = document.querySelector(".addTask form #check");
    var currentTask = []
    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }
    else {
        console.log('Task List Empty');
    }

    function renderTask() {
        taskInput.value = ''
        var allTask = document.querySelector(".allTask");
        var sum = ''
        currentTask.forEach(function (elem, idx) {
            // sum += `<div class="task">
            //             <h5>${elem.task}<span class=${elem.imp}>Imp</span></h5>
            //         <button id=${idx}>Mark has Completed</button>
            //         </div> `
            sum += `
<div class="task">
<h5>
            ${elem.task}
            <span class=${elem.imp}>Imp</span>
        </h5>

        <p class="task-details">
            ${elem.details}
        </p>
    

    <div class="task-btns">
        <button class="view-btn">View Details</button>
        <button class="complete-btn" id=${idx}>Mark has Completed</button>
    </div>
</div>
`;
        })
        allTask.innerHTML = sum
        localStorage.setItem('currentTask', JSON.stringify(currentTask));

    }
    renderTask();

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        // console.log(taskInput.value);
        // console.log(taskDetailsInput.value);
        // console.log(taskCheckbox.checked);
        currentTask.push({ task: taskInput.value, details: taskDetailsInput.value, imp: taskCheckbox.checked })
        taskDetailsInput.value = ''
        taskCheckbox.checked = false

        renderTask();
        location.reload();
    })
    // document.querySelector(".allTask").addEventListener("click", function (e) {

    //     if (e.target.classList.contains("view-btn")) {

    //         let details = e.target
    //             .closest(".task")
    //             .querySelector(".task-details");

    //         details.classList.toggle("show");

    //         e.target.textContent =
    //             details.classList.contains("show")
    //                 ? "Hide Details"
    //                 : "View Details";
    //     }

    // });
    // var markCompletebtn = document.querySelector('.task button')
    // markCompletebtn.forEach(function (btn) {
    //     btn.addEventListener('click', function () {
    //         currentTask.splice(btn.id, 1);
    //         renderTask();
    //         location.reload();
    //     })
    // })
    document.querySelector(".allTask").addEventListener("click", function(e){

    if(e.target.classList.contains("view-btn")){

        let details = e.target
            .closest(".task")
            .querySelector(".task-details");

        details.classList.toggle("show");

        e.target.textContent =
            details.classList.contains("show")
            ? "Hide Details"
            : "View Details";
    }

    if(e.target.classList.contains("complete-btn")){

        currentTask.splice(e.target.id, 1);

        localStorage.setItem(
            "currentTask",
            JSON.stringify(currentTask)
        );

        renderTask();
    }

});

}
toDoList();