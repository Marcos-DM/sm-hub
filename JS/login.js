
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const message = document.getElementById("message");
const loginButton = document.querySelector(".login-btn");


showPassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "🙈";
    } else {
        password.type = "password";
        showPassword.textContent = "👁";
    }
});

form.addEventListener("submit", function (event) {

    event.preventDefault();
    message.textContent = "";
    email.classList.remove("error");
    password.classList.remove("error");

    if (email.value.trim() === "") {

        message.textContent = "Digite seu e-mail.";
        email.classList.add("error");
        return;

    }
    if (
        !email.value.includes("@") ||
        !email.value.includes(".")
    ) {

        message.textContent = "Digite um e-mail válido.";
        email.classList.add("error");
        return;

    }

    if (password.value.trim() === "") {

        message.textContent = "Digite sua senha.";
        password.classList.add("error");
        return;

    }

    if (password.value.length < 6) {

        message.textContent = "A senha deve ter pelo menos 6 caracteres.";
        password.classList.add("error");
        return;

    }
    loginButton.textContent = "Entrando...";
    loginButton.disabled = true;

    setTimeout(function () {

        message.style.color = "#22C55E";
        message.textContent = "Login realizado com sucesso!";

        loginButton.textContent = "Entrar";
        loginButton.disabled = false;

    }, 2000);

});


email.addEventListener("input", function () {

    email.classList.remove("error");
    message.textContent = "";

});

password.addEventListener("input", function () {

    password.classList.remove("error");
    message.textContent = "";

});