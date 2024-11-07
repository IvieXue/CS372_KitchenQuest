function redirect() {
    window.location.href = "/signUp"; // Redirects to the route handled by Express
}

//might remove this since we have the required fields set on the ejs file
function validate(event) {
    // Get the form input values
    const username = document.getElementById('logInUsername').value;
    const password = document.getElementById('loginPassword').value;

    // Validate the input fields
    if (username === "") {
        alert("Username must not be empty");
        event.preventDefault();
        return false;
    }
    if (password === "") {
        alert("Password must not be empty");
        event.preventDefault();
        return false;
    }

    // Allow form submission to proceed
    return true;
}

