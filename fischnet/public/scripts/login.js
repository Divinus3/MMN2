//fetch login
async function attemptLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let alertText = document.getElementById("alertTextLogin");

    let data = {
        username: username,
        password: password
    }

    if(username.length < 1 || password.length < 1){
        alertText.style.display = "block";
        alertText.innerText = "Fields can't be empty";
        return;
    }

    let response;

    try{
        response = await fetch(location.protocol + '//' + location.host + '/login/', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
    }
    catch(e) {
        console.log(e + "login failed!")
    }

    if(response.status == 404 || response.status == 403) {
        let message = await response.json();
        alert(message.message);
        return;
    }

    if(response.status == 200) {
        user = await response.json();
        isLoggedIn = true;
        
        userSignedIn();
        
        closeLoginPopup();
    }
}


