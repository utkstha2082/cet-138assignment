/* ==========================================
   CET138 PORTFOLIO JAVASCRIPT (OPTIMIZED)
========================================== */

/* ==========================================
   PROGRESS BAR
========================================== */

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
    if (!progressBar) return;

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = scrollPercent + "%";
});


/* ==========================================
   FADE-UP ANIMATION (INTERSECTION OBSERVER)
========================================== */

const fadeElements = document.querySelectorAll(".fade-up");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeElements.forEach(el => observer.observe(el));

} else {
    // fallback
    fadeElements.forEach(el => el.classList.add("show"));
}


/* ==========================================
   ACTIVE NAV LINK
========================================== */

const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active-link");
    }
});


/* ==========================================
   JAVASCRIPT DEMO FUNCTIONS
========================================== */

function showGreeting() {
    const output = document.getElementById("greetingOutput");
    if (!output) return;

    output.textContent = "Hello! This message was generated using JavaScript.";
}

function calculate(operator) {
    const num1 = Number(document.getElementById("calcNum1").value);
    const num2 = Number(document.getElementById("calcNum2").value);
    const output = document.getElementById("calculatorOutput");

    if (!output) return;

    if (isNaN(num1) || isNaN(num2)) {
        output.textContent = "Please enter valid numbers.";
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                output.textContent = "Cannot divide by zero.";
                return;
            }
            result = num1 / num2;
            break;
    }

    output.textContent = `${num1} ${operator} ${num2} = ${result}`;
}

/* ==========================================
   COUNTER (GLOBAL SAFE)
========================================== */

let counterValue = 0;

function updateCounterDisplay() {
    const el = document.getElementById("counterValue");
    if (el) el.textContent = counterValue;
}

function increaseCounter() {
    counterValue++;
    updateCounterDisplay();
}

function decreaseCounter() {
    counterValue--;
    updateCounterDisplay();
}

function resetCounter() {
    counterValue = 0;
    updateCounterDisplay();
}


/* ==========================================
   CHARACTER COUNTER (SAFE)
========================================== */

function countCharacters() {
    const input = document.getElementById("charInput");
    const output = document.getElementById("charOutput");

    if (!input || !output) return;

    output.textContent = `Characters: ${input.value.length}`;
}


/* ==========================================
   CONTACT FORM VALIDATION (SAFE)
========================================== */

function validateForm() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");

    if (!name || !email) return true;

    if (!name.value.trim()) {
        alert("Please enter your name.");
        return false;
    }

    if (!email.value.trim()) {
        alert("Please enter your email.");
        return false;
    }

    alert("Form submitted successfully.");
    return true;
}


/* ==========================================
   COPY CODE BUTTON
========================================== */

function copyCode(btn) {
    const code = btn.previousElementSibling;
    if (!code) return;

    navigator.clipboard.writeText(code.innerText);

    const oldText = btn.innerText;
    btn.innerText = "Copied!";

    setTimeout(() => {
        btn.innerText = oldText;
    }, 1500);
}


/* ==========================================
   OPTIONAL: AUTO INIT SAFETY CHECK
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    updateCounterDisplay();
});
