const tabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const isLogin = tab.dataset.form === "login";

        loginForm.hidden = !isLogin;
        registerForm.hidden = isLogin;

        tabs.forEach(item => item.classList.remove("active"));
        tab.classList.add("active");
    });
});

loginForm.addEventListener("submit", event => {
    event.preventDefault();
    alert("Форма входа подготовлена. Отправка на сервер пока не настроена.");
});

registerForm.addEventListener("submit", event => {
    event.preventDefault();

    const password = document.getElementById("registerPassword").value;
    const repeatPassword = document.getElementById("registerPasswordRepeat").value;

    if (password !== repeatPassword) {
        alert("Пароли не совпадают!");
        return;
    }

    alert("Форма регистрации подготовлена. Отправка на сервер пока не настроена.");
});