const nickname = localStorage.getItem("playerNickname");

const passportNickname = document.getElementById("passportNickname");
const passportNumber = document.getElementById("passportNumber");
const goToMissions = document.getElementById("goToMissions");

// Tampilkan nickname
if (passportNickname) {
    passportNickname.textContent = nickname || "YOUR NICKNAME";
}

// Buat nomor passport sementara
let number = localStorage.getItem("passportNumber");

if (!number) {
    number = "42-" + Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("passportNumber", number);
}

if (passportNumber) {
    passportNumber.textContent = number;
}

// Tombol menuju perjalanan
if (goToMissions) {
    goToMissions.addEventListener("click", function () {
        window.location.href = "missions.html";
    });
}
