const registerForm =
document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event){

    event.preventDefault();

    let login =
    document.getElementById("newLogin").value;

    let password =
    document.getElementById("newPassword").value;

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        login: login,
        password: password
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Пользователь зарегистрирован");

    window.location.href = "index.html";
})