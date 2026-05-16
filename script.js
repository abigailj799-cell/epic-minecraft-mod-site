/* Anim */
const element = document.querySelector('.grassBlock');

element.classList.add('dirtJump');

element.addEventListener('animationend', () => {
  element.classList.remove('dirtJump');
}, { once: true });


/* Cookie Modal */
const cookieBox = document.querySelector(".wrapper");
const buttons = document.querySelectorAll(".button");

window.addEventListener("load", () => {
        if (document.cookie.includes("timeper")) return;
            cookieBox.classList.add("show");

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                cookieBox.classList.remove("show");
            
                if(button.id === "accept") {
                    document.cookie = "cookieBy=timeper; max-age="+ 60 * 60 * 24 * 30;
                }
            });
        });
    });


/* CAPTCHA */
const checkPgs = ["index.html", "pg1.html", "pg2.html", "pg3.html", "pg4.html", "pg5.html"]
if (checkPgs.some(page => window.location.pathname.includes(page)) && !localStorage.getItem("passed")) {
setTimeout(function() {
    window.location.href = "captcha.html";
}, 1000); }


function captchaPassed() {
    window.location.href = "index.html";
}

let rightans;

function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    rightans = num1 + num2; 
    document.getElementById('question').innerHTML = `<p>${num1} + ${num2} = ?</p>`;
    document.getElementById('submit').innerHTML = '<button type="submit" onclick="checkAnswer()">Submit</button>'
}
function checkAnswer() {
    const userans = parseInt(document.getElementById('ans').value, 10);
    console.log("User:", userans, "Correct:", rightans);
    if (Number(userans) === Number(rightans)) {
        alert("Verification successful!");
        localStorage.setItem("passed", "true");
        captchaPassed();
        document.getElementById('text').innerHTML = "<p class=\"green\">Verification Successful!</p>"
    } else {
        alert("Incorrect. Try again.");
        document.getElementById('text').innerHTML = "<p class=\"red\">Try Again.</p>"
        generateCaptcha();
    }
    return false;
}