const sum_btn = document.getElementById("submit-btn");
const res_btn = document.getElementById("reset-btn");
const err_msg = document.getElementById("error-msg");
const rslt = document.getElementById("result");

function clean_validate() {
    err_msg.innerHTML = "";
    rslt.innerHTML = "";
    const input__One = document.getElementById("user-input-one").value.trim();
    const input__Two = document.getElementById("user-input-two").value.trim();
    const input__Three = document.getElementById("user-input-three").value.trim();
    const nums = /[0-9]/ 
    const letters = /[a-zA_Z]/
    if(common_validation(input__One)) return;
    if(validate_inputone(input__One)) return;
    if(common_validation(input__Two)) return;
    if(validate_input_two(input__Two)) return;
    if(common_validation(input__Three)) return;
    if(validate_input_three(input__Three)) return;
    
    let words = input__One
            .replace(/,+/g, ",")
            .replace(/\s+/g, "")
            .split(",")
            .filter(n=>n.trim()!=="")

    const position = Number(input__Two);

    if (position > words.length) {
        return err_msg.innerHTML = `Enter position between 1 and ${words.length}`;
            
    }
    else if((letters.test(input__One) && nums.test(input__Three)) || (letters.test(input__Three) && nums.test(input__One))){
            err_msg.innerHTML = "Invalid format"; 
            return true; 
            }

    words[position - 1] = input__Three;
    rslt.innerHTML = "Updated Array: " + words.join(",");
    
    return true
         
    }

 function common_validation(input_one,input_two,input_three) {
        const input__One = document.getElementById("user-input-one").value.trim();
        const input__Two = document.getElementById("user-input-two").value.trim();
        const input__Three = document.getElementById("user-input-three").value.trim();
        const specialChar = /[^a-zA-Z0-9,.\-+ ]/;       
        const num = /[0-9]/

        for (let val of [input__One, input__Two, input__Three]) {
            if (specialChar.test(val)) {
               err_msg.innerHTML = "Special character(s) not allowed"; 
               return true 
                                 
            }

            else if (/(\+\+|--|\+-|-\+|\*\*)/.test(val)) {
                  err_msg.innerHTML = "Invalid format"; 
                 return true    
                             
            }
            else if (val.startsWith(",") || val.endsWith(",")) {
                  err_msg.innerHTML = "Special character(s) not allowed";
                 return true            
            }

            else if(letter.test(val) && num.test(val)){
                err_msg.innerHTML = "Enter only letters or numbers";  
               return true 
                                          
            }
            else if (val.endsWith("-")) {
                 err_msg.innerHTML = "Special character(s) not allowed"; 
                return true               
            }

            


            else if((/(\.\d*){2,}/).test(val)) {
              err_msg.innerHTML = "Special character(s) not allowed" 
                return true 
                       
            }
        }

       return false
    }
const letter = /[a-zA-Z]/
function validate_inputone(input_one) {  
        const input__One = document.getElementById("user-input-one").value.trim(); 
        
        if (input__One === "") {
             err_msg.innerHTML = "Please enter a sentence";  
              return true       
            }

        if(input__One.length == 1){
            err_msg.innerHTML = "Enter more that one character"; 
             return true;
            }

        for (let v of input__One.split(",")) {
            if (v.endsWith("-")) {
             err_msg.innerHTML = "Special character(s) not allowed"; 
             return true;              
            }
            else if (v.endsWith("+")) {
                err_msg.innerHTML = "Special character(s) not allowed"; 
                return true               
            }

            else if(v.startsWith("-") && letter.test(v)){
                 err_msg.innerHTML = "Special character(s) not allowed"; 
                 return true;              
            }

            else if (v.endsWith(".")) {
                 err_msg.innerHTML = "Special character(s) not allowed"; 
                 return true;              
            }

            else if(v.startsWith(".")) {
                 err_msg.innerHTML = "Special character(s) not allowed"; 
                 return true;
            }

        }
        return false;
    }
 function validate_input_two(input_two) {
        const input__Two = document.getElementById("user-input-two").value.trim();
        if (input__Two === "") {
             err_msg.innerHTML = "Please enter a position";  
              return true   
            }

        else if (input__Two <= 0) {
            err_msg.innerHTML = "Position must be greater than zero"; 
            return true;          
            }


        else if (isNaN(input__Two)) {
             err_msg.innerHTML = "Invalid number"; 
             return true;            
        }

        
        return false;
    }


 function validate_input_three(input_three) {
    const input__Three = document.getElementById("user-input-three").value.trim(); 
    const input__One = document.getElementById("user-input-one").value.trim();      
    
         
        if (input__Three === "") {
             err_msg.innerHTML = "Please enter a replacement word";  
              return true   
            }

        if(input__Three.startsWith(".")) {
             err_msg.innerHTML = "Special character(s) not allowed";
             return true; 
            }

        else if (input__Three.includes(",")) {
            err_msg.innerHTML = "Replacement word must be a single word";
            return true            
            }

        

        return false; 
    }
sum_btn.addEventListener("click", clean_validate);
res_btn.addEventListener("click", () => location.reload());