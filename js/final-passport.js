
document.addEventListener("DOMContentLoaded", function () {

    // IDENTITAS PESERTA
    const nickname = localStorage.getItem("playerNickname");
    const passportNumber = localStorage.getItem("passportNumber");
    const wish = localStorage.getItem("twsLetter");

    document.getElementById("finalNickname").textContent =
        nickname || "YOUR NICKNAME";

    document.getElementById("finalNumber").textContent =
        passportNumber || "42-000000";

    document.getElementById("finalWish").textContent =
        wish || "A little wish from 42 ♡";


    // STAMPS
    const collectedStamps = JSON.parse(
        localStorage.getItem("collectedStamps") || "[]"
    ).map(String);

    document.querySelectorAll(".final-stamp").forEach(function(stamp, index) {

        if (collectedStamps.includes(String(index + 1))) {
            stamp.classList.add("final-stamp-collected");
        }

    });


    // PHOTO UPLOAD
    const photoUpload = document.getElementById("photoUpload");
    const passportPhoto = document.getElementById("passportPhoto");
    const photoPlaceholder = document.getElementById("photoPlaceholder");
    const photoCaption = document.getElementById("photoCaption");

    const savedPhoto = localStorage.getItem("passportPhoto");

    if (savedPhoto) {
        passportPhoto.src = savedPhoto;
        passportPhoto.style.display = "block";
        photoPlaceholder.style.display = "none";
        photoCaption.style.display = "none";
    }

    photoUpload.addEventListener("change", function() {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please choose an image file.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {

            const image = new Image();

            image.onload = function() {

                // Compress foto supaya lebih ringan disimpan
                const canvas = document.createElement("canvas");
                const maxSize = 700;

                let width = image.width;
                let height = image.height;

                if (width > height && width > maxSize) {
                    height = height * maxSize / width;
                    width = maxSize;
                } else if (height > maxSize) {
                    width = width * maxSize / height;
                    height = maxSize;
                }

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, width, height);

                const compressedPhoto =
                    canvas.toDataURL("image/jpeg", 0.75);

                try {
                    localStorage.setItem("passportPhoto", compressedPhoto);
                } catch (error) {
                    alert("Photo storage is full. Please choose a smaller photo.");
                    return;
                }

                passportPhoto.src = compressedPhoto;
                passportPhoto.style.display = "block";
                photoPlaceholder.style.display = "none";
                photoCaption.style.display = "none";
            };

            image.src = event.target.result;
        };

        reader.readAsDataURL(file);

    });


    // SIGNATURE CANVAS
    const signatureCanvas = document.getElementById("signatureCanvas");
    const ctx = signatureCanvas.getContext("2d");

    let drawing = false;
    let hasSignature = false;

    ctx.strokeStyle = "#345979";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const savedSignature = localStorage.getItem("passportSignature");

    if (savedSignature) {
        const signatureImage = new Image();

        signatureImage.onload = function() {
            ctx.drawImage(signatureImage, 0, 0);
            hasSignature = true;
        };

        signatureImage.src = savedSignature;
    }

    function getPosition(event) {

        const rect = signatureCanvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) *
                (signatureCanvas.width / rect.width),

            y: (event.clientY - rect.top) *
                (signatureCanvas.height / rect.height)
        };
    }

    signatureCanvas.addEventListener("pointerdown", function(event) {

        event.preventDefault();

        drawing = true;
        hasSignature = true;

        signatureCanvas.setPointerCapture(event.pointerId);

        const position = getPosition(event);

        ctx.beginPath();
        ctx.moveTo(position.x, position.y);
    });

    signatureCanvas.addEventListener("pointermove", function(event) {

        if (!drawing) return;

        event.preventDefault();

        const position = getPosition(event);

        ctx.lineTo(position.x, position.y);
        ctx.stroke();

    });

    function finishSignature() {

        if (!drawing) return;

        drawing = false;

        try {
            localStorage.setItem(
                "passportSignature",
                signatureCanvas.toDataURL("image/png")
            );
        } catch (error) {
            alert("Signature could not be saved. Please try again.");
        }
    }

    signatureCanvas.addEventListener("pointerup", finishSignature);
    signatureCanvas.addEventListener("pointercancel", finishSignature);


    // CLEAR SIGNATURE
    document.getElementById("clearSignature")
        .addEventListener("click", function() {

            ctx.clearRect(
                0, 0,
                signatureCanvas.width,
                signatureCanvas.height
            );

            hasSignature = false;
            localStorage.removeItem("passportSignature");

        });


    // DOWNLOAD PASSPORT
    document.getElementById("downloadPassport")
        .addEventListener("click", async function() {

            const button = this;
            const passport = document.getElementById("finalPassport");

            if (typeof html2canvas === "undefined") {
                alert("Please check your internet connection.");
                return;
            }

            button.disabled = true;
            button.textContent = "PREPARING YOUR PASSPORT...";

            try {

                const canvas = await html2canvas(passport, {
                    scale: 3,
                    backgroundColor: "#f2e8cb",
                    useCORS: true
                });

                const link = document.createElement("a");

                link.download =
                    "42s-Little-Diary-" +
                    (nickname || "Passport").replace(/[^a-z0-9]/gi, "-") +
                    ".png";

                link.href = canvas.toDataURL("image/png");
                link.click();

            } catch (error) {

                console.error(error);
                alert("Something went wrong. Please try again.");

            }

            button.disabled = false;
            button.textContent = "DOWNLOAD MY PASSPORT ↓";

        });


    // BACK TO STAMPS
    document.getElementById("backToStamps")
        .addEventListener("click", function() {
            window.location.href = "stamps.html";
        });

});
