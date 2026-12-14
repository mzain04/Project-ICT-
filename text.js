let newYearDate = new Date("2027-01-01T00:00:00+05:00").getTime();

function updateCountdown() {

    let now = new Date().getTime();

    let difference = newYearDate - now;

    if (difference <= 0) {
        document.getElementById("textCountdown").innerHTML =
            "Happy New Year 2027!";
        return;
    }

    let days = Math.floor(difference / (1000 * 60 * 60 * 24));

    let hours = Math.floor(difference / (1000 * 60 * 60));

    let minutes = Math.floor(difference / (1000 * 60));

    let seconds = Math.floor(difference / 1000);

    let remainingHours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    let remainingMinutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
    );

    let remainingSeconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    document.getElementById("textCountdown").innerHTML =
        days + " days, " +
        remainingHours + " hours, " +
        remainingMinutes + " minutes, " +
        remainingSeconds + " seconds";

    let pakistanTime = new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Karachi",
        timeZoneName: "short",
        hourCycle: "h23"
    }).format(new Date());

    document.getElementById("currentTime").innerHTML =
        "Current time is " + pakistanTime +
        " (local time in Pakistan)";
}

updateCountdown();

setInterval(updateCountdown, 1000);
