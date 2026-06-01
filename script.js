const history = document.getElementById("history");
const result = document.getElementById("result");

const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        const value = button.textContent;

        if(value === "AC"){
            expression = "";
            history.value = "";
            result.value = "0";
        }

        else if(value === "DEL"){
            expression = slice(0, -1);
            history.value = expression;
        }

        else if(value === "="){

            try{
                result.value = eval(expression);
            }

            catch{
                result.value = "Error";
            }

        }

        else{
            expression += value;
            history.value = expression;
        }

    });

});

 