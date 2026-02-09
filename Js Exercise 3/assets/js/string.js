function validation() {
    const input = document.getElementById("user-input").value.trim();
    const err = document.getElementById("error");
    const err_one = document.getElementById("result-msg");
    const err_two = document.getElementById("error_two");
    const hasNumber = /\d/;
    const special_char = /[^a-zA-Z0-9 ]/;
    const firstChar = input.charAt(0);
    const lastChar = input.charAt(input.length-1);
    const neg = Number(input);
    const words=input.split(" ");
      if (input == "") {
        err.innerHTML = "Please enter a sentence"
        err_one.innerHTML = ""
        err_two.innerHTML = ""
        }
      else if(neg < 0) {
        err.innerHTML = "Negative Number(s) not allowed"
        }
      else if(special_char.test(input)) {
        err.innerHTML = "Special Character(s) not allowed"
        err_one.innerHTML = ""
        err_two.innerHTML = ""
        }
      else if(hasNumber.test(input)) {
        err.innerHTML = "Number(s) not allowed"
        err_one.innerHTML = ""
        err_two.innerHTML = ""
        }
      else if(input.length == 1 && !(special_char.test(input)) && !(hasNumber.test(input))) {
        err.innerHTML = "Please enter more than one character"
        err_one.innerHTML = ""
        err_two.innerHTML = ""
        }
      else if(words.length > 1) {
        err_one.innerHTML = ""
        err_two.innerHTML = ""
        err.innerHTML = "Please enter only one word"
      }
      else if(firstChar.toLowerCase() == lastChar.toLowerCase()) {
        err.innerHTML = ""
        err_two.innerHTML = ""
        err_one.innerHTML = "First and last character is same"
        }
      else {
        err.innerHTML = ""
        err_one.innerHTML = ""
        err_two.innerHTML = "First and last character is not same"
        }
}
function refresh() {
    location.reload()
}