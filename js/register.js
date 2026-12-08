// ===================================
// REGISTRATION SYSTEM
// ===================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nickname = document.getElementById("nickname").value.trim();
        const username = document.getElementById("username").value.trim();

        if (!nickname || !username) {
            alert("Please fill in all fields!");
            return;
        }

        // Simpan data sementara di browser
        localStorage.setItem("playerNickname", nickname);
        localStorage.setItem("playerUsername", username);

        // Lanjut ke halaman passport
        window.location.href = "passport.html";
    });
}
