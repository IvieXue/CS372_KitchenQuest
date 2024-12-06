function vaildate(input){
    if(input.signUpName.value === ""){
        alert("Username must not be empty");
        message("Username must not be empty");
        return false;
    }
    else if(input.signUpPassword.value === ""){
        alert("Username must not be empty");
        return false;
    }
    else if(input.signUpEmail.value.match(/.+@.+\.edu$/)){
        alert("Email must fit email format");
        return false;
    }
    return true;
}

setTimeout(() => {
    const flashMessages = document.querySelectorAll('.flash-message');
    flashMessages.forEach(message => {
        message.style.display = 'none';
    });
}, 5000); // Adjust time as needed (5000ms = 5 seconds)