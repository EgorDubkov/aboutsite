const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event){

    event.preventDefault();

    let login = document.getElementById("login").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u =>
        u.login === login &&
        u.password === password
    );

    if(user){
        window.location.href = "about.html";
    }
    else{
        alert("Неверный логин или пароль");
    }
});