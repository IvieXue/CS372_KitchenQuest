function redirect(){
    window.location.href="../signUp/signUp.html";
}

function vaildate(input){
    if(input.logInUsername.value === ""){
        alert("Username must not be empty");
        return false;
    }
    else if(input.logInPassword.value === ""){
        alert("Username must not be empty");
        return false;
    }

    return true;
}