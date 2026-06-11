function openFetures() {
    var allElems = document.querySelectorAll(".elem");
    var fullElemsPage = document.querySelectorAll(".fullElem");
    var allfullElemsBackbtn = document.querySelectorAll(".fullElem .back");
    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            fullElemsPage[elem.id].style.display = "block";
            localStorage.setItem(
                "activePage",
                elem.id
            );

        })
    })

    allfullElemsBackbtn.forEach(function (back, index) {
        back.addEventListener("click", function () {
            //console.log(back.id);
            fullElemsPage[index].style.display = "none";
            localStorage.removeItem("activePage");

        })
    })
}
openFetures();
let activePage =
    localStorage.getItem("activePage");

if (activePage !== null) {

    document
        .querySelectorAll(".fullElem")
    [activePage]
        .style.display = "block";
}
function showMessage(message, type) {

    const notification =
        document.querySelector("#notification");

    notification.textContent = message;

    notification.className = "";

    notification.classList.add(type);
    notification.classList.add("show");

    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

function toDoList() {
    let form = document.querySelector(".addTask form");
    var taskInput = document.querySelector(".addTask form #task-input");
    var taskDetailsInput = document.querySelector(".addTask form textarea");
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
        let allTask = document.querySelector(".allTask");
        let sum = ''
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
        if (taskInput.value.trim() === "") {
            showMessage("Please Enter your Task!", "error");
            return;
        }
        if (taskDetailsInput.value.trim() === "") {
            showMessage("Please Enter your Task Details!", "error");
            return;
        }
        // console.log(taskInput.value);
        // console.log(taskDetailsInput.value);
        // console.log(taskCheckbox.checked);
        currentTask.push({ task: taskInput.value, details: taskDetailsInput.value, imp: taskCheckbox.checked })
        showMessage("Task Added Successfully!", "success");
        taskDetailsInput.value = ''
        taskCheckbox.checked = false

        renderTask();

        //location.reload();
        // setTimeout(() => {
        //     location.reload();
        // }, 2000);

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
    document.querySelector(".allTask").addEventListener("click", function (e) {

        if (e.target.classList.contains("view-btn")) {

            let details = e.target
                .closest(".task")
                .querySelector(".task-details");

            details.classList.toggle("show");

            e.target.textContent =
                details.classList.contains("show")
                    ? "Hide Details"
                    : "View Details";
        }

        if (e.target.classList.contains("complete-btn")) {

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

function dailyPlanner() {
    var dayPlanner = document.querySelector('.day-planner');
    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}
    var hours = Array.from({ length: 18 }, (elem, idx) => `${5 + idx}:00 - ${6 + idx}:00`);
    console.log(hours);
    var wholeDaySum = ''
    hours.forEach(function (elem, idx) {
        var saveData = dayPlanData[idx] || ''
        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${saveData}>
                </div>`;
    })
    var dayPlanData = {}
    var dayPlanner = document.querySelector('.day-planner');
    dayPlanner.innerHTML = wholeDaySum;
    var dayPlannerInput = document.querySelectorAll('.day-planner input')
    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayPlanData[elem.id] = elem.value
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
        })
    })

}
dailyPlanner();

function motivationQuotes() {
    var motivationQuote = document.querySelector('.motivation-2 h1')
    var motivationAuthor = document.querySelector('.motivation-3 h2')
    async function fetchQuotes() {
        let response = await fetch(
            'https://dummyjson.com/quotes/random'
        );

        let data = await response.json();
        motivationQuote.innerHTML = data.quote
        motivationAuthor.innerHTML = data.author


    }

    fetchQuotes();
}
motivationQuotes();

function pomodoroTimer() {
    let timer = document.querySelector('.pomo-timer h1')
    let startBtn = document.querySelector('.pomo-timer .start-timer')
    let pasueBtn = document.querySelector('.pomo-timer .pause-timer')
    let resetBtn = document.querySelector('.pomo-timer .reset-timer')
    let sessionLabel = document.querySelector(".session-label");

    let music = document.getElementById('focusMusic');
    let musicBtn = document.getElementById('musicBtn');
    let musicSelect = document.getElementById('musicSelect');
    let volumeControl = document.getElementById('volumeControl');
    let volumeIcon = document.querySelector('.volume-control i');

    let workTime = 25 * 60;
    let breakTime = 5 * 60;

    let isBreak = false;
    let totalSecond = workTime;
    let timerInterval = null;
    let musicPlaying = false;
    //let totalSecond = 25*60;
    function updateTimer() {
        let minutes = Math.floor(totalSecond / 60);
        let second = totalSecond % 60;
        timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
    }
    function startTimer() {
        if (timerInterval !== null) return;
        timerInterval = setInterval(function () {

            if (totalSecond < 0) {

                // Stop current interval
                clearInterval(timerInterval);
                timerInterval = null;

                // Switch Session
                if (!isBreak) {
                    isBreak = true;
                    sessionLabel.textContent = "☕ Chill Time";
                    totalSecond = breakTime;
                    sessionLabel.style.backgroundColor = "#3d7ddd";

                } else {
                    isBreak = false;
                    sessionLabel.textContent = "📚 Work Session";
                    totalSecond = workTime;
                    sessionLabel.style.backgroundColor = "#b8860b";

                }

                updateTimer();
                return;
            }
            totalSecond--;
            updateTimer();

        }, 1000);
    }
    function pauseTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    startBtn.addEventListener('click', startTimer);
    let isPaused = false;
    pasueBtn.addEventListener("click", function () {
        if (timerInterval) {
            pauseTimer();
            pasueBtn.textContent = "Resume";
        } else {
            startTimer();
            pasueBtn.textContent = "Pause";
        }
    });
    function resetTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
        isBreak = false;
        totalSecond = workTime;
        sessionLabel.textContent = "📚 Work Session";
        sessionLabel.style.backgroundColor = "#b8860b";

        //totalSecond = 25 * 60; 

        updateTimer();

        pasueBtn.textContent = "Pause";
    }
    resetBtn.addEventListener("click", resetTimer);
    musicBtn.addEventListener('click', () => {

        if (!musicPlaying) {

            music.src = musicSelect.value;
            music.play();
            musicPlaying = true;
            musicBtn.textContent = "🔇 Stop Music";

        } else {
            music.pause();
            musicPlaying = false;
            musicBtn.textContent = "🎵 Music";
        }

    });
    musicSelect.addEventListener('change', () => {

        if (musicPlaying) {
            music.src = musicSelect.value;
            music.play();
        }

    });
    music.volume = 0.5;
    volumeControl.addEventListener('input', () => {

        music.volume = volumeControl.value;
        if (volumeControl.value == 0) {
            volumeIcon.className = "fa-solid fa-volume-xmark";
        } else if (volumeControl.value < 0.5) {
            volumeIcon.className = "fa-solid fa-volume-low";
        } else {
            volumeIcon.className = "fa-solid fa-volume-high";
        }

    });
    sessionLabel.textContent = "📚 Work Session";
    sessionLabel.style.backgroundColor = "#b8860b";

    updateTimer();
}
pomodoroTimer();