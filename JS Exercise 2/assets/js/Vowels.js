function validation(){
      const input = document.getElementById("sentence").value.trim();
      const err = document.getElementById("error");
      const err_one = document.getElementById("error_one")
            const hasNumber = /\d/;
            const special_char = /[^a-zA-Z0-9 ]/;
            const vowels = /[aeiouAEIOU]/;
            if (input == ""){
              err.innerHTML = "Please enter a sentence"
              err_one.innerHTML = ""
            }
            else if(special_char.test(input)){
                err.innerHTML = "Special Character(s) not allowed"
                err_one.innerHTML = ""
            }
            else if(hasNumber.test(input)) {
                err.innerHTML = "Number(s) not allowed"
                err_one.innerHTML = ""
            }            
            else if(input.length > 1 && !(special_char.test(input)) && !(hasNumber.test(input))){
                err.innerHTML = "Please enter only one word"
                err_one.innerHTML = ""
            }                      
            else if(vowels.test(input) && !(special_char.test(input)) && !(hasNumber.test(input)) && !(input == "") && (input.length == 1)){
                err.innerHTML = ""
                err_one.innerHTML = "Entered Character is Vowel"
            }
            else if(!(vowels.test(input)) && !(special_char.test(input)) && !(hasNumber.test(input)) && !(input=="") && (input.length == 1)){
                err.innerHTML = ""
                err_one.innerHTML = "Entered Character is Not Vowel"
            }           
}
