let generatedCaptcha = "";

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user && pass) {
        document.getElementById("statusMsg").innerHTML =
            "<span class='success'>Login Successful</span>";

        document.getElementById("captchaSection").style.display = "block";
        generateCaptcha();
    } else {
        document.getElementById("statusMsg").innerHTML =
            "<span style='color:red'>Please enter all fields</span>";
    }
}

function generateCaptcha() {
    let chars = "ABCDEFGHJKLMNPQRSTUVWXYZ123456789";
    generatedCaptcha = "";

    for (let i = 0; i < 5; i++) {
        generatedCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("captchaText").innerText = generatedCaptcha;
}

function verifyCaptcha() {
    let userCaptcha = document.getElementById("captchaInput").value;

    if (userCaptcha === generatedCaptcha) {
        alert(" Captcha Verified Successfully!");

        
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
        document.getElementById("captchaInput").value = "";
        document.getElementById("statusMsg").innerHTML = "";
        document.getElementById("captchaText").innerText = "";

      
        document.getElementById("captchaSection").style.display = "none";
    } else {
        alert(" Incorrect Captcha. Try again.");
        document.getElementById("captchaInput").value = "";
        generateCaptcha();
    }
}
