//fetch signup
async function attemptSignup() {
    let username = document.getElementById("newUsername").value;
    let password = document.getElementById("newPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let alertText = document.getElementById("alertTextSignup");

    let data = {
        username: username,
        password: password
    }

    if(username.length < 1 || password.length < 1 || confirmPassword.length < 1){
        alertText.style.display = "block";
        alertText.innerText = "Fields can't be empty";
        return
    }

    if (password !== confirmPassword){
        alertText.style.display = "block";
        alertText.innerText = "Passwords don't match"
        return;
    }

    let response;

    try{
        response = await fetch(location.protocol + '//' + location.host + '/signup/', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
        isLoggedIn = true;
    }
    catch(e) {
        alert("Signup failed. Please try again.");
    }

    alert("user " + username + " created");
    closeSignupPopup();
}