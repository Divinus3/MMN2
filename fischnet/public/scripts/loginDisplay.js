// toggle password visibility
function togglePasswordVisibility() {
    const passwordInput = document.getElementById("password");
    const togglePasswordButton = document.querySelector("[onclick='togglePasswordVisibility()']");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePasswordButton.textContent = "Hide Password";
    } else {
        passwordInput.type = "password";
        togglePasswordButton.textContent = "Show Password";
    }
}

//change all other side-affected UI elements, like the "hello" text, etc.
function userSignedIn() {
    let commentButtons = document.querySelectorAll('.sendCommentButton')
    for(let i = 0; i<commentButtons.length; i++){
        commentButtons[i].style.display = "inline-block"
    }
    let commentFields = document.querySelectorAll('.modalNewComment')
    for(let i = 0; i<commentFields.length; i++){
        commentFields[i].style.display = "inline-block"
    }
    let loginButtons = document.getElementById("loginButtons");
    loginButtons.style.display = "none";
    let userHello = document.getElementById("userHello");
    userHello.style.display = "block";
    userHello.innerHTML = "<span class='userHelloText'>Hello, " + user.username + "!</span>"
}

//close the login popup
function closeLoginPopup() {
    const loginPopup = document.getElementById("loginPopup");
    loginPopup.remove();
}

//open login window
function openLoginPopup() {
    // Create login popup dynamically
    const loginPopup = document.createElement("div");
    loginPopup.setAttribute("id", "loginPopup");

    // login popup creation logic 
    const form = document.createElement("form");
    form.setAttribute("id", "form");
    form.setAttribute("action", "/login");
    form.setAttribute("method", "post");

    const usernameLabel = document.createElement("label");
    usernameLabel.setAttribute("id","usernameLabel");
    usernameLabel.setAttribute("for", "username");
    usernameLabel.textContent = "Username:";

    const usernameInput = document.createElement("input");
    usernameInput.setAttribute("type", "text");
    usernameInput.setAttribute("id", "username");
    usernameInput.setAttribute("class", "input");
    usernameInput.setAttribute("name", "username");
    usernameInput.setAttribute("required", "true");

    const passwordLabel = document.createElement("label");
    passwordLabel.setAttribute("for", "password");
    passwordLabel.textContent = "Password:";

    const passwordInput = document.createElement("input");
    passwordInput.setAttribute("type", "password");
    passwordInput.setAttribute("id", "password");
    passwordInput.setAttribute("class","input")
    passwordInput.setAttribute("name", "password");
    passwordInput.setAttribute("required", "true");

    const alertText = document.createElement("span");
    alertText.setAttribute("id", "alertTextLogin");
    alertText.setAttribute("class", "alertText");
    alertText.innerHTML = "Fields can't be empty!";

    const togglePasswordButton = document.createElement("button");
    togglePasswordButton.setAttribute("id", "togglePasswordButton");
    togglePasswordButton.setAttribute("class", "button align-right");
    togglePasswordButton.setAttribute("type", "button");
    togglePasswordButton.setAttribute("onclick", "togglePasswordVisibility()");
    togglePasswordButton.textContent = "Show Password";

    const submitButton = document.createElement("button");
    submitButton.setAttribute("id","submitButton");
    submitButton.setAttribute("class", "button align-right");
    submitButton.setAttribute("type", "button");
    submitButton.setAttribute("onclick", "attemptLogin()");
    submitButton.textContent = "Login";

    const closeButtonLogin = document.createElement("button");
    closeButtonLogin.setAttribute("id", "close");
    closeButtonLogin.setAttribute("type", "button");
    closeButtonLogin.setAttribute("class", "closeButton");
    closeButtonLogin.textContent = "X";
    closeButtonLogin.onclick = closeLoginPopup;

    form.appendChild(closeButtonLogin);
    form.appendChild(usernameLabel);
    form.appendChild(usernameInput);
    form.appendChild(passwordLabel);
    form.appendChild(passwordInput);
    form.appendChild(alertText);
    form.appendChild(togglePasswordButton);
    form.appendChild(submitButton);

    loginPopup.appendChild(form);

    // Append the login popup to the body
    document.body.appendChild(loginPopup);

    // show login pop up
    loginPopup.style.display = "flex";

    window.addEventListener("click",
        function (event) {
            if (event.target === loginPopup) {
                loginPopup.remove();
            }
        }
    )
}