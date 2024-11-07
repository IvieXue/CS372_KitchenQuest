function vaildate(input){
    if(input.signUpUsername.value === ""){
        alert("Username must not be empty");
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