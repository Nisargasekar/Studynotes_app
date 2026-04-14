let time = 0;
let timer = null;

function startTimer() {
    let min = document.getElementById("minutes").value;

    if (time === 0) {
        time = min * 60;
    }

    if (timer !== null) return;

    timer = setInterval(() => {
        if (time <= 0) {
            clearInterval(timer);
            timer = null;
            alert("Time's up!");
            return;
        }

        time--;

        let mins = Math.floor(time / 60);
        let secs = time % 60;

        document.getElementById("display").innerText =
            `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;

    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    clearInterval(timer);
    timer = null;
    time = 0;
    document.getElementById("display").innerText = "00:00";
}