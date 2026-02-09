const btn=document.getElementById("submit-btn")
btn.addEventListener("click",function() {
    const letter = /[A-Za-z]+/;
    const special_char = /[^a-zA-Z0-9,.\-+ ]/;
    const input = document.getElementById("user-input").value.trim();
    const err = document.getElementById("error");
    const err_one = document.getElementById("result-msg")
    const num = input.replace(/\s+/g,"")
    const numbers = num.split(",")
    numArray = numbers.filter(item => item !== "").map(Number);
    let int = numArray.filter(n => !isNaN(n))
    let large = Math.max(...int);        
    if (input === "") {
        err.innerHTML = "Please enter a number"
        err_one.innerHTML = ""
        }

    else if(letter.test(input)) {
        err.innerHTML = "letter(s) not allowed"
        err_one.innerHTML = ""
        }

    else if(input.startsWith(",") || input.endsWith(",")){
        err.innerHTML = "Special Character(s) not allowed"
        err_one.innerHTML = ""
        }

    else if(special_char.test(input)) {
        err.innerHTML = "Special Character(s) not allowed"
        err_one.innerHTML = ""
        }

    else if(input.length == 1){
        err.innerHTML = "Please enter two numbers"
        err_one.innerHTML = ""
        }

    else if (numArray.length > 2) {
        err.innerHTML = "Enter only two numbers"
        err_one.innerHTML = ""
        }

    else if (numArray.some(isNaN)){
        err.innerHTML = "invalid number"
        err_one.innerHTML = ""
        }

    else if((/,/.test(input)) && !(/\d/.test(input))) {
        err.innerHTML = "Special Character(s) not allowed"
        err_one.innerHTML = ""
        }

    else if((/(\.\d*){2,}/).test(num)) {
        err.innerHTML = "Invalid number(s)"
        err_one.innerHTML = ""
        }

    else if(/(\+\+|--|\+-|-\+|\*\*)/.test(input)) {
        err.innerHTML = "Invalid number(s)"
        err_one.innerHTML = ""
        }

    else if((numArray[0] == numArray[1]) && (numArray.length == 2)) {
        err.innerHTML = "both numbers are same"
        err_one.innerHTML = ""
        }

    else if((numArray[0] > numArray[1]) || (numArray[0] < numArray[1])) {
        err.innerHTML = ""
        err_one.innerHTML = `${large} is larger`
        }  
    })
          
const reset = document.getElementById("reset-btn")
reset.addEventListener("click",function() {
    location.reload()
})