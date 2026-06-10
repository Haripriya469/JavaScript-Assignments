function validateForm() {
    let fn = document.getElementById("fname").value;
    let ln = document.getElementById("lname").value;
    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;
    let father = document.getElementById("father").value;
    let mother = document.getElementById("mother").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let nationality = document.getElementById("nationality").value;
    let course = document.getElementById("course").value;
    let specialization = document.getElementById("specialization").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let altphone = document.getElementById("altphone").value;
    let address = document.getElementById("address").value;
    var validEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    let aadhar = document.getElementById("aadhar").value;
let pan = document.getElementById("pan").value;
let passport = document.getElementById("passport").value;
let expMonth = document.getElementById("expMonth").value;
let expYear = document.getElementById("expYear").value;
let pf = document.getElementById("pf").value;
let experience = document.getElementById("experience").value;
let education = document.getElementById("education").value;
let testResult = document.getElementById("testResult").value;
let interviewer = document.getElementById("interviewer").value;
let comments = document.getElementById("comments").value;
let remarks = document.getElementById("remarks").value;
    if (fn == "") {
        alert("Please filled out the First Name");
        return false;
    }
    else if (fn.length > 50) {
        alert("First Name cannot exceed 50 characters");
        return false;
    }
    else if (ln == "") {
        alert("Please filled out the Last Name");
        return false;
    }
    else if (ln.length > 50) {
        alert("Last Name cannot exceed 50 characters");
        return false;
    }
    else if (day == "" || month == "" || year == "") {
        alert("Please complete the Date of Birth");
        return false;
    }
    else if (father.length > 50) {
        alert("Father Name cannot exceed 50 characters");
        return false;
    }
    else if (mother.length > 50) {
        alert("Mother Name cannot exceed 50 characters");
        return false;
    }
    else if (!gender) {
        alert("Please select Gender");
        return false;
    }
    else if (nationality == "") {
        alert("Please select Nationality");
        return false;
    }
    else if (course == "") {
        alert("Please select Course");
        return false;
    }
    else if (specialization == "") {
        alert("Please select Specialization");
        return false;
    }
    else if (email == "" || !validEmail.test(email)) {
    alert("Invalid Email Address");
    return false;
}

else if (mobile == "") {
    alert("Mobile Number is mandatory");
    return false;
}

else if (mobile.length > 20) {
    alert("Mobile Number cannot exceed 20 characters");
    return false;
}

else if (altphone.length > 20) {
    alert("Alternate Phone Number cannot exceed 20 characters");
    return false;
}
if (aadhar == "") {
    alert("Aadhar Number is mandatory");
    return false;
}
if (testResult.length > 30) {
    alert("Technical Test Result cannot exceed 30 characters");
    return false;
}

if (interviewer.length > 30) {
    alert("Interviewer name cannot exceed 30 characters");
    return false;
}
    else {
        alert("Form Submitted Successfully");
        return true;
    }
}