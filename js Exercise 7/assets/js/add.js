const user_input = document.getElementById("user-input");
const result = document.getElementById("result-msg");
const err = document.getElementById("error-msg");
const sum_btn = document.getElementById("sum-btn");
const product_btn = document.getElementById("product-btn");
const reset_btn = document.getElementById("reset-btn");
const letter = /[A-Za-z]+/;
const special_char = /[^a-zA-Z0-9,.\-+ ]/;
function cleanAndValidate() {
    let value = user_input.value.trim();
    if (value.startsWith(",") || value.endsWith(",")) {
        document.getElementById("result-msg").value = "";
        return  err.textContent = "Special character(s) not allowed.";
        }

    else if (value.length === 0) {
        document.getElementById("result-msg").value = "";
        return  err.textContent = "Please enter a number.";
        }

    else if (special_char.test(value)) {
        document.getElementById("result-msg").value = "";
        return  err.textContent = "Special character(s) not allowed.";
        }

    else if (letter.test(value)) {
        document.getElementById("result-msg").value = "";
        return err.textContent = "letter(s) not allowed.";
        }

    else if (value.length <= 2) {
        document.getElementById("result-msg").value = "";
        return  err.textContent = "Please enter more than one number.";
        }
    let valid_value = value.replace(/,+/g, ",").replace(/\s+/g, "");
    let nums = valid_value.split(",").map(n => n.trim()).filter(n => n !== "").map(Number);
    let space = document.getElementById("result-msg")
    if (nums.some(isNaN)) {
        space.value = "";
        return err.textContent = "Invalid number .";
        }
        err.textContent = "";
        return nums;
    }
sum_btn.addEventListener("click", () => {
    const nums = cleanAndValidate();
    const total = nums.reduce((a, b) => (a * 10 + b * 10 ) / 10, 0);   
    document.getElementById("result-msg").value = `Sum = ${total}`;
});
product_btn.addEventListener("click", () => {
    const nums = cleanAndValidate();
    const total = nums.reduce((a, b) => a * b, 1);
    document.getElementById("result-msg").value = `Product = ${total}`;
});
reset_btn.addEventListener("click", () => {
    user_input.value = "";
    result.textContent = "";
    err.textContent = "";
    document.getElementById("result-msg").value ="";
});