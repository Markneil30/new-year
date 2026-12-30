
const surpriseBtn = document.getElementById("surpriseBtn");
const replayBtn = document.getElementById("replayBtn");

surpriseBtn.addEventListener("click", function() {

    const dateValue = document.getElementById("monthsary").value;

    if (!dateValue) {
        alert("Please select your monthsary date first! ❤️");
        return;
    }

    const selectedDate = new Date(dateValue + "T12:00:00");
    const today = new Date();

    if (selectedDate > today) {
        alert("Please select a valid monthsary date!");
        return;
    }

    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("surprise").classList.remove("hidden");

    document.getElementById("dateText").textContent =
        "Our special date: " +
        selectedDate.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

    const months =
        (today.getFullYear() - selectedDate.getFullYear()) * 12 +
        today.getMonth() - selectedDate.getMonth();

    document.getElementById("counterText").textContent =
        "Our journey: " + months + " months together ❤️";

    startFireworks();

});

replayBtn.addEventListener("click", function() {
    location.reload();
});
