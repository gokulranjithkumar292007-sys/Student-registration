const VALID_USER = "Sathyabama";
const VALID_PASS = "12345";

function checkLogin() {
    const u = document.getElementById("username").value.trim();
    const p = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    if (u === VALID_USER && p === VALID_PASS) {
        msg.textContent = "Valid login";
        msg.className = "msg ok";
        setTimeout(function () {
            document.getElementById("loginPage").classList.add("hidden");
            document.getElementById("regPage").classList.remove("hidden");
        }, 800);
    } else {
        msg.textContent = "Invalid username or password";
        msg.className = "msg bad";
    }
}

function logout() {
    document.getElementById("regPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("loginMsg").textContent = "";
    clearAll();
}
function setErr(id, text) {
    document.getElementById(id).textContent = text;
    return text === "";          // true when there is no error
}

function clearAll() {
    document.querySelectorAll(".err").forEach(e => e.textContent = "");
    document.getElementById("regMsg").textContent = "";
}

function registerStudent(event) {
    event.preventDefault();   

    const name    = document.getElementById("sname").value.trim();
    const email   = document.getElementById("email").value.trim();
    const age     = document.getElementById("age").value;
    const phone   = document.getElementById("phone").value.trim();
    const dob     = document.getElementById("dob").value;
    const gender  = document.getElementById("gender").value;
    const dept    = document.getElementById("dept").value;
    const ev      = document.getElementById("event").value;
    const address = document.getElementById("address").value.trim();

    let ok = true;
    ok = setErr("e_name",    name === "" ? "Enter student name" : "") && ok;
    ok = setErr("e_email",   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email") && ok;
    ok = setErr("e_age",     (age !== "" && age > 0 && age < 30) ? "" : "Age must be below 30") && ok;
    ok = setErr("e_phone",   /^\d{10}$/.test(phone) ? "" : "Phone must be exactly 10 digits") && ok;
    ok = setErr("e_dob",     dob === "" ? "Select date of birth" : "") && ok;
    ok = setErr("e_gender",  gender === "" ? "Select gender" : "") && ok;
    ok = setErr("e_dept",    dept === "" ? "Select department" : "") && ok;
    ok = setErr("e_address", address === "" ? "Enter address" : "") && ok;

    const msg = document.getElementById("regMsg");
    if (ok) {
        msg.textContent = "Registered successfully!";
        msg.className = "msg ok";
        document.getElementById("regForm").reset();
    } else {
        msg.textContent = "Please eneter the valid username or password";
        msg.className = "";
    }
    return false;
}