
document.addEventListener("DOMContentLoaded", function () {

    // Ambil data stamp yang sudah dikumpulkan
    const collectedStamps = JSON.parse(
        localStorage.getItem("collectedStamps") || "[]"
    );

    const totalStamps = 4;
    const collectedCount = collectedStamps.length;

    // Update progress
    const progressText = document.getElementById("stampProgressText");
    const progressBar = document.getElementById("stampProgressBar");

    if (progressText) {
        progressText.textContent =
            `${collectedCount} / ${totalStamps} STAMPS COLLECTED`;
    }

    if (progressBar) {
        progressBar.style.width =
            `${(collectedCount / totalStamps) * 100}%`;
    }

    // Update tampilan masing-masing stamp
    for (let i = 1; i <= totalStamps; i++) {

        const stampCard = document.getElementById(`stamp${i}`);

        if (!stampCard) continue;

        const status = stampCard.querySelector(".stamp-status");

        if (collectedStamps.includes(String(i)) ||
            collectedStamps.includes(i)) {

            stampCard.classList.add("collected");

            if (status) {
                status.textContent = "COLLECTED ♡";
            }

        } else {

            stampCard.classList.remove("collected");

            if (status) {
                status.textContent = "NOT COLLECTED";
            }
        }
    }

    // Tombol menuju final passport
    const finalPassportButton =
        document.getElementById("viewFinalPassport");

    if (finalPassportButton && collectedCount >= totalStamps) {

        finalPassportButton.hidden = false;

        finalPassportButton.addEventListener("click", function () {
            window.location.href = "final-passport.html";
        });
    }

    // Tombol navigasi
    const backToPassport = document.getElementById("backToPassport");
    const backToMissions = document.getElementById("backToMissions");

    if (backToPassport) {
        backToPassport.addEventListener("click", function () {
            window.location.href = "passport.html";
        });
    }

    if (backToMissions) {
        backToMissions.addEventListener("click", function () {
            window.location.href = "missions.html";
        });
    }

});
