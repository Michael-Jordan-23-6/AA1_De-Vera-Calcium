function clearError(errorId) {
    document.getElementById(errorId).innerHTML = "";
}

function validateForm() {
    const errorSpans = ['nameError', 'birthdateError', 'sexError', 'emailError', 
                       'usernameError', 'passwordError', 'confirmError', 
                       'frameworkError', 'languagesError', 'experienceError'];
    
    errorSpans.forEach(spanId => document.getElementById(spanId).innerHTML = "");
    document.getElementById('successMessage').innerHTML = "";

    let isValid = true;
    const fullName = document.getElementById('fullName').value.trim();
    if (fullName.length === 0) {
        document.getElementById('nameError').innerHTML = "Full name cannot be empty.";
        isValid = false;
    } else if (fullName.length < 2) {
        document.getElementById('nameError').innerHTML = "Full name must be at least 2 characters long.";
        isValid = false;
    }


    const birthdateValue = document.getElementById('birthdate').value;
    if (birthdateValue === "") {
        document.getElementById('birthdateError').innerHTML = "Birthdate cannot be empty.";
        isValid = false;
    } else {
        const birthDateObj = new Date(birthdateValue);
        const today = new Date();
        let age = today.getFullYear() - birthDateObj.getFullYear();
        const monthDiff = today.getMonth() - birthDateObj.getMonth();
        

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }
        
        if (age < 13) {
            document.getElementById('birthdateError').innerHTML = "You must be 13 years old or older.";
            isValid = false;
        }
    }


    const sexOptions = document.getElementsByName('sex');
    let sexSelected = false;
    for (let i = 0; i < sexOptions.length; i++) {
        if (sexOptions[i].checked) {
            sexSelected = true;
            break; 
        }
    }
    if (!sexSelected) {
        document.getElementById('sexError').innerHTML = "Please select your sex.";
        isValid = false;
    }

   
    const email = document.getElementById('email').value.trim();
    if (email.length === 0) {
        document.getElementById('emailError').innerHTML = "Email cannot be empty.";
        isValid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        document.getElementById('emailError').innerHTML = "Email must contain '@' and a dot ('.').";
        isValid = false;
    }

   
    const username = document.getElementById('username').value.trim();
    const lettersAndNumbersOnly = /^[a-zA-Z0-9]+$/;
    
    if (username.length === 0) {
        document.getElementById('usernameError').innerHTML = "Username cannot be empty.";
        isValid = false;
    } else if (username.length < 8 || username.length > 20) {
        document.getElementById('usernameError').innerHTML = "Username must be 8-20 characters long.";
        isValid = false;
    } else if (!lettersAndNumbersOnly.test(username)) {
        document.getElementById('usernameError').innerHTML = "Username may only contain letters and numbers (no spaces/symbols).";
        isValid = false;
    }

    
    const password = document.getElementById('password').value;
    if (password.length < 10) {
        document.getElementById('passwordError').innerHTML = "Password must be at least 10 characters long.";
        isValid = false;
    } else {
        let passwordErrors = [];
        if (!/[A-Z]/.test(password)) passwordErrors.push("uppercase letter");
        if (!/[a-z]/.test(password)) passwordErrors.push("lowercase letter");
        if (!/[0-9]/.test(password)) passwordErrors.push("digit");
        
        if (passwordErrors.length > 0) {
            document.getElementById('passwordError').innerHTML = 
                `Password must contain at least one: ${passwordErrors.join(", ")}`;
            isValid = false;
        }
    }

    
    const confirmPassword = document.getElementById('confirmPassword').value;
    if (password.length >= 10 && password !== confirmPassword) {
        document.getElementById('confirmError').innerHTML = "Passwords do not match exactly.";
        isValid = false;
    } else if (confirmPassword.length === 0) {
        document.getElementById('confirmError').innerHTML = "Please confirm your password.";
        isValid = false;
    }

    

    
    const framework = document.getElementById('framework').value;
    if (framework === "") {
        document.getElementById('frameworkError').innerHTML = "Please select a preferred framework.";
        isValid = false;
    }

    
    const languageCheckboxes = document.getElementsByName('languages');
    let languageSelected = false;
    for (let i = 0; i < languageCheckboxes.length; i++) {
        if (languageCheckboxes[i].checked) {
            languageSelected = true;
            break;
        }
    }
    if (!languageSelected) {
        document.getElementById('languagesError').innerHTML = "Please select at least one language.";
        isValid = false;
    }

    
    const experienceValue = document.getElementById('experience').value;
    if (experienceValue === "") {
        document.getElementById('experienceError').innerHTML = "Please enter your years of experience.";
        isValid = false;
    } else {
        const experienceNum = parseInt(experienceValue);
        if (isNaN(experienceNum) || experienceNum < 0) {
            document.getElementById('experienceError').innerHTML = "Experience must be 0 or greater.";
            isValid = false;
        }
    }

    
    if (isValid) {
        document.getElementById('successMessage').innerHTML = 
            "🎉 Welcome to the Dev Team! Your account has been created successfully!";
    }

    
    return isValid;
}