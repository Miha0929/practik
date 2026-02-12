console.log("Контрольное задание");

let logBtn = document.getElementById("logBtn");
let statusText = document.getElementById("statusText");
let panel = document.getElementById("panel");

let isLoggedIn = false;

logBtn.addEventListener("click" , LoginBtnPressed);

function LoginBtnPressed(){
    // выход
    if (isLoggedIn){
        isLoggedIn = false;
        statusText.textContent = ("Статус: Гость");
        statusText.classList.remove("status--online");
        statusText.classList.add("status--offline");
        panel.classList.add("hidden");
        logBtn.textContent = ("Войти");
    }
    // вход
    else{
         isLoggedIn = true;
        statusText.textContent = ("Статус: Пользователь");
        statusText.classList.remove("status--offline");
        statusText.classList.add("status--online");
        panel.classList.remove("hidden");
        logBtn.textContent = ("Выйти");
    };
};