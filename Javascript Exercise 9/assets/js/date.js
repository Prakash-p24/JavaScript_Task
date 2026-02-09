const sum_btn = document.getElementById("submit-btn")
const res_btn = document.getElementById("reset-msg")
sum_btn.addEventListener("click",() => {
    const d = new Date();
    document.getElementById("current-year").innerHTML = d.getFullYear()
    document.getElementById("current-month").innerHTML = d.getMonth()+1
    document.getElementById("current-date").innerHTML = d.getDate()
    document.getElementById("current-hour").innerHTML = d.getHours()
    document.getElementById("current-minute").innerHTML = d.getMinutes()
    document.getElementById("current-seconds").innerHTML = d.getSeconds()
    document.getElementById("current-millisec").innerHTML = d.getMilliseconds()
    document.getElementById("local-date-time").innerHTML = d
    document.getElementById("utc").innerHTML = new Date().toUTCString();
    document.getElementById("utc-milliseconds").innerHTML = d.getUTCMilliseconds()
})

res_btn.addEventListener("click",() => {
    location.reload()
})