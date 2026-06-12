let haurs = document.querySelector(".hours")
let minutes = document.querySelector(".minutes")
let h = document.querySelector(".h")
let m = document.querySelector(".m")
let s = document.querySelector(".s")

function Clock() {
    let date = new Date()                 //vahtni opshiy chaqirish
    let haur = new Date().getHours()      //soatiga mirojat qilish getHours()
    let minut = new Date().getMinutes()   //soatni minutiga mirojat qilish getMinutes()
    let secund = new Date().getSeconds()  //soatni sekundiga mirojat qilish getSecundes()



    haurs.textContent = haur
    minutes.textContent = minut

    setInterval(() => {
        Clock()
    }, 1000);


}
Clock()

// setTimeout(() => {      // setTimeout() qanchadir vat oraligida ishlaydi faqat bir mata

// }, 1000);

// setInterval(() => {     // setInterval() har doyim ishlab turadi

// }, interval);



let tabsItem = [...document.querySelectorAll(".tabsItem")]
let tabsContentItem = [...document.querySelectorAll(".tabsContentItem")]

tabsItem.forEach((btn, i) => {


    btn.addEventListener("click", (e) => {

        if (i == 0) {
            tabsItem[0].classList.add("active")
            tabsItem[1].classList.remove("active")
            tabsContentItem[0].classList.add("active")
            tabsContentItem[1].classList.remove("active")

        } else {
            tabsItem[1].classList.add("active")
            tabsItem[0].classList.remove("active")
            tabsContentItem[1].classList.add("active")
            tabsContentItem[0].classList.remove("active")

        }


    })
});

let stopwatchMseconds = document.querySelector(".stopwatch__mseconds")
let stopwatchSeconds = document.querySelector(".stopwatch__seconds")
let stopwatchMinutes = document.querySelector(".stopwatch__minutes")
let stopwatchBtn = document.querySelector(".stopwatch__btn")
let stop;


function watchTimer() {
    stop = setInterval(() => {
        stopwatchMseconds.textContent++
        if (stopwatchMseconds.innerHTML >= 59) {
            stopwatchSeconds.textContent++
            stopwatchMseconds.textContent = 0
        }

        if (stopwatchSeconds.innerHTML >= 59) {
            stopwatchMinutes.textContent++
            stopwatchSeconds.textContent = 0
        }
    }, 20);
}

stopwatchBtn.addEventListener("click", () => {
    
    if (stopwatchBtn.textContent == "start") {
        watchTimer()
        stopwatchBtn.textContent = "stop"
    } else if (stopwatchBtn.textContent = "stop") {
        clearInterval(stop)
        stopwatchBtn.textContent = "start"
    } else if (stopwatchBtn.textContent == "start") {
        watchTimer()
    }

})
