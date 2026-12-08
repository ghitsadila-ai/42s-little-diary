
document.addEventListener("DOMContentLoaded", function () {

    // Ambil nickname pemain
    const playerNickname = localStorage.getItem("playerNickname");

    const playerGreeting = document.getElementById("playerGreeting");

    if (playerGreeting) {
        playerGreeting.textContent =
            `Hello, ${playerNickname || "42"}! ♡`;
    }

    // Ambil semua tombol misi
    const missionButtons = document.querySelectorAll(".mission-button");

    missionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const missionNumber = button.getAttribute("data-mission");

            // Simpan misi yang dipilih
            localStorage.setItem("currentMission", missionNumber);

            // Pindah ke halaman pengerjaan misi
            window.location.href = "mission.html";

        });

    });

});
