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
    let notes = document.getElementById("notes").value;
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
    else if (notes.length > 250) {
        alert("Notes should be less than 250 characters");
        return false;
    }
    else {
        alert("Form Submitted Successfully");
        return true;
    }
}