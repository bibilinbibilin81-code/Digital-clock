 
function clock(){

    let now = new Date();

    let hrs = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    
    let ampm = hrs >= 12 ? "PM" : "AM";

    hrs = hrs % 12;
    hrs = hrs ? hrs : 12;

    hrs = hrs < 10 ? "0" + hrs : hrs;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;

    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("min").innerHTML = min;
    document.getElementById("sec").innerHTML = sec;
    document.getElementById("ampm").innerHTML = ampm;

    let day = now.getDay();
    let days = document.querySelectorAll(".days span");

    days.forEach(d => d.classList.remove("active"));
    days[day].classList.add("active");
}

setInterval(clock, 1000);
clock();