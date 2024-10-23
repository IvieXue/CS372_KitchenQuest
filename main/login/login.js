function redirect(){
    window.location.href="../signUp/signUp.html";
}

function validate(event) {
    // Prevent form submission
    event.preventDefault();

    // Get the form input values
    const username = document.getElementById('logInUsername').value;
    const password = document.getElementById('loginPassword').value;

    // Validate the input fields
    if (username === "") {
        alert("Username must not be empty");
        return false;
    }
    if (password === "") {
        alert("Password must not be empty");
        return false;
    }

    // Redirect to the homepage if validation is successful
    window.location.href = "../homepage/homepage.html";

    return false;
}
