
const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");

envelope.addEventListener("click", function() {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        hint.textContent = "A message straight from my heart ❤️";

        createFirework();
        createFirework();
        createFirework();

    } else {
        hint.textContent = "Tap the envelope to open your letter 💌";
    }

});
