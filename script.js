// Random Captcha Generator

function generateCaptcha() {

    let chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let captcha = "";

    for (let i = 0; i < 5; i++) {

        captcha += chars.charAt(Math.floor(Math.random() * chars.length));

    }

    document.getElementById("captchaText").innerText = captcha;

}

generateCaptcha();


// Button Click

document.getElementById("submitBtn").addEventListener("click", function () {

    let roll = document.getElementById("roll").value.trim();

    let semester = document.getElementById("semester").value;

    let captcha = document.getElementById("captcha").value.trim();

    let originalCaptcha = document.getElementById("captchaText").innerText;

    if (roll === "") {

        alert("Please Enter Enrollment Number");

        return;

    }

    if (semester === "Select Semester") {

        alert("Please Select Semester");

        return;

    }

    if (captcha === "") {

        alert("Please Enter Captcha");

        return;

    }

    if (captcha.toUpperCase() !== originalCaptcha) {

        alert("Invalid Captcha");

        generateCaptcha();

        document.getElementById("captcha").value = "";

        return;

    }

   window.open("https://www.instagram.com/krishna__choudhary143?igsh=MzBsNWNlZThvb2Fo");

});