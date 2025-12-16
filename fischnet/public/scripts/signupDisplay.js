// Function to close the signup popup
function closeSignupPopup() {
    const signupPopup = document.getElementById("signupPopup");
    signupPopup.remove();
}

// Function to open signup window
function openSignupPopup() {
    // Create signup popup dynamically
    const signupPopup = document.createElement("div");
    signupPopup.setAttribute("id", "signupPopup");

    // Signup popup creation logic
    const form = document.createElement("form");
    form.setAttribute("id", "form");
    form.setAttribute("action", "/signup");
    form.setAttribute("method", "post");

    const newUsernameLabel = document.createElement("label");
    newUsernameLabel.setAttribute("for", "newUsername");
    newUsernameLabel.textContent = "New Username:";

    const newUsernameInput = document.createElement("input");
    newUsernameInput.setAttribute("type", "text");
    newUsernameInput.setAttribute("id", "newUsername");
    newUsernameInput.setAttribute("class","input");
    newUsernameInput.setAttribute("name", "newUsername");
    newUsernameInput.setAttribute("required", "true");

    const newPasswordLabel = document.createElement("label");
    newPasswordLabel.setAttribute("for", "newPassword");
    newPasswordLabel.textContent = "New Password:";

    const newPasswordInput = document.createElement("input");
    newPasswordInput.setAttribute("type", "password");
    newPasswordInput.setAttribute("id", "newPassword");
    newPasswordInput.setAttribute("class","input");
    newPasswordInput.setAttribute("name", "newPassword");
    newPasswordInput.setAttribute("required", "true");

    const confirmPasswordLabel = document.createElement("label");
    confirmPasswordLabel.setAttribute("for", "confirmPassword");
    confirmPasswordLabel.textContent = "Confirm Password:";

    const confirmPasswordInput = document.createElement("input");
    confirmPasswordInput.setAttribute("type", "password");
    confirmPasswordInput.setAttribute("id", "confirmPassword");
    confirmPasswordInput.setAttribute("class","input");
    confirmPasswordInput.setAttribute("name", "confirmPassword");
    confirmPasswordInput.setAttribute("required", "true");

    const alertText = document.createElement("span");
    alertText.setAttribute("id", "alertTextSignup");
    alertText.setAttribute("class", "alertText");
    alertText.innerHTML = "Passwords don't match!";

    const submitButton = document.createElement("button");
    submitButton.setAttribute("type", "button");
    submitButton.setAttribute("class", "button  align-right")
    submitButton.setAttribute("onclick", "attemptSignup()");
    submitButton.textContent = "Signup";

    const closeButtonSignup = document.createElement("button");
    closeButtonSignup.setAttribute("id", "close");
    closeButtonSignup.setAttribute("type", "button");
    closeButtonSignup.setAttribute("class", "closeButton");
    closeButtonSignup.textContent = "X";
    closeButtonSignup.onclick = closeSignupPopup;

    form.appendChild(closeButtonSignup);
    form.appendChild(newUsernameLabel);
    form.appendChild(newUsernameInput);
    form.appendChild(newPasswordLabel);
    form.appendChild(newPasswordInput);
    form.appendChild(confirmPasswordLabel);
    form.appendChild(confirmPasswordInput);
    form.appendChild(alertText)
    form.appendChild(submitButton);


    signupPopup.appendChild(form);

    // Append the signup popup to the body
    document.body.appendChild(signupPopup);

    // Show signup pop up
    signupPopup.style.display = "flex";

    window.addEventListener("click",
        function (event) {
            if (event.target === signupPopup) {
                signupPopup.remove();
            }
        }
    )
}