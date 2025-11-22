const display = document.getElementById(`display`);
function appendToDisplay(input){
    display.value += input;
}


function cleardisplay(){
    display.value = "";
}

function calculate(){
    try{
        let expression = display.value;
        expression = expression.replace(/✕/g, "*").replace(/÷/g, "/");
        expression = expression.replace(/(\d+)%/g, "($1*0.01)");
        display.value = eval(expression);
    }
    catch(error){
        display.value = `Error`
    }
}