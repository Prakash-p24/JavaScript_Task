const btn = document.getElementById("submit-btn")
btn.addEventListener("click",function() {
    const hasNumber = /\d/;
    const special_char = /[^a-zA-Z0-9 ]/;
    const input = document.getElementById("user-input").value.trim();
    const err = document.getElementById("error");
    const err_one = document.getElementById("result-msg")
    const neg = Number(input)
    const words = input.split(" ")
    let reversed = ""
    for(let i = input.length-1 ; i >= 0 ; i--) {
        reversed += input[i]
        }           
    if (input == "") {
        err.innerHTML = "Please enter a sentence"
        err_one.innerHTML = ""
        }
    else if(neg < 0) {
        err.innerHTML = "Negative Number(s) not allowed"
        }
    else if(special_char.test(input)) {
        err.innerHTML = "Special Character(s) not allowed"
        err_one.innerHTML = ""
        }
    else if(hasNumber.test(input)) {
        err.innerHTML = "Number(s) not allowed"
        err_one.innerHTML = ""
        }
    else if(input.length == 1 && !(special_char.test(input)) && !(hasNumber.test(input))) {
        err.innerHTML = "Please enter more than one character"
        err_one.innerHTML = ""
        }
    else if(words.length > 1) {
        err.innerHTML = "Please enter only one word"
        err_one.innerHTML = ""
        }          
    else {
        err.innerHTML = ""
        err_one.innerHTML = `reverse string: ${reversed}`
        }
    })
const reset = document.getElementById("reset-btn")
reset.addEventListener("click",function() {
    location.reload()
    })
            
            
            

            
            

