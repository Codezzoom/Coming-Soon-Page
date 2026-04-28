const days = document.querySelector(".days");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");


function startTimer() {
  const id = setInterval(() => {
    const targetDate = new Date("05/08/2026");
    const currentDate = Date.now();
    const distance = targetDate - currentDate;

    if (distance < 0) {
      days.innerText = "00";
      hours.innerText = "00";
      minutes.innerText = "00";
      seconds.innerText = "00";
      clearInterval(id);
      return;
    }
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);
    days.innerText = d < 10 && d > 0 ? 0 + d : d;
    hours.innerText = h < 10 && h > 0 ? `0${h}` : h;
    minutes.innerText = m < 10 && m > 0 ? `0${m}` : m;
    seconds.innerText = s < 10 && s > 0 ? `0${s}` : s;
  }, 1000);
}

startTimer();