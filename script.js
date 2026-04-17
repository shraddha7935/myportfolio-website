
const typingText = "Web Developer | Python | JavaScript";
let index = 0;

function startTyping() {
    const element = document.getElementById("typing");

    if (index < typingText.length) {
        element.innerHTML += typingText[index];
        index++;
        setTimeout(startTyping, 100);
    }
}

startTyping();



const allSections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
    allSections.forEach(function (section) {
        const position = section.getBoundingClientRect().top;

        if (position < window.innerHeight / 1.3) {
            section.classList.add("show");
        }
    });
});



function toggleDarkMode() {
    document.body.classList.toggle("dark");
}



function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Fill all fields!");
        return false;
    }

    alert("Message Sent!");
    return true;
}



const topButton = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}