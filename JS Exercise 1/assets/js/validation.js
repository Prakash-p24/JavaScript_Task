function validation(){
      const input = document.getElementById("sentence").value.trim();
      const err = document.getElementById("error");
      var regex = /[^a-zA-Z0-9 ]/;
      const words = input.split(" ").filter(word => word != "")
      if (input == ""){
              err.innerHTML = "Please enter a sentence"
          }
      else if((regex.test(input))){
              err.innerHTML = "Special Character(s) not allowed"
            }      
      else if(words.length == 1 &&  !(regex.test(input))){
              err.innerHTML = "Please enter a sentence which has more than one word"
            }
            
      const first_length = words[0].length
      let equal = true
      for(let i = 1 ; i < words.length ; i++){
          if(words[i].length != first_length){
              equal = false
              break
              }
      }
          
      if(equal && words.length>1 && !(regex.test(input))){
            err.innerHTML="All words are equal in length"
          }

      let smallest = words[0];
      let largest = words[0];
      for(let i = 1 ; i < words.length ; i++){
          if(words[i].length < smallest.length){
            smallest = words[i]
          }
          else if(words[i].length > largest.length){
            largest = words[i]
          }
          }
          
      if(words.length > 1 && !equal && !(regex.test(input))){
          err.innerHTML = "";
          setTimeout(function() {
          alert(`Smallest word is ${smallest} and Largest word is ${largest}`);
        }, 50);
                   
            }
}