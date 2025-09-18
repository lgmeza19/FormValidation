// Variables
const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const submitError = document.getElementById("submit-error");

// Functions
function validateName(){
    const name = document.getElementById("contact-name").value;
    if(name.length === 0){
        nameError.textContent = "Full name is required";
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameError.innerHTML = "Please write your full name";
        return false;
    }
    nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validatePhone(){
    const phone = document.getElementById("contact-phone").value;

    if(phone.length === 0){
        phoneError.textContent = "Phone number is required";
        return false;
    }
    if(phone.length !==10){
        phoneError.textContent = "Phone number must be 10 digits";
        return false;
    }
    if(!phone.match(/^[6-9]{3}[0-9]{7}$/)){
        phoneError.textContent = "Please write a valid phone number";
        return false;
    }
    phoneError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateEmail(){
    const email = document.getElementById("contact-email").value;

    if(email.length === 0){
        emailError.textContent = "Email is required";
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.textContent = "Please write a valid email";
        return false;
    }
    emailError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateMessage(){
    const message = document.getElementById("contact-message").value;
    const required = 15;
    const left = required - message.length;

    if(left > 0){
        messageError.textContent = left + " more characters required";
        return false;
    }

    messageError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    return true;
}

function validateForm(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
        submitError.style.display = "block";
        submitError.textContent = "Please fix the errors to submit";
        setTimeout(()=>{
            submitError.style.display = "none";
        },3000)
        return false;
    }
}