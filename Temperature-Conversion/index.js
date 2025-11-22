const textbox = document.getElementById('textbox');
const tocelsius = document.getElementById('tocelsius');
const tofahrenheit = document.getElementById('tofahrenheit');
const result = document.getElementById('result');
let temp;
function convert(){
    if(tocelsius.checked){
        temp = Number(textbox.value);
        temp = (textbox.value - 32) * 5/9;
        result.innerText = `${temp.toFixed(2)} °C`;
    }
    else if(tofahrenheit.checked){
        temp = Number(textbox.value);
        temp = (textbox.value * 9/5) + 32;
        result.innerText = `${temp.toFixed(2)} °F`;
    }
    else{
        alert("Please select a conversion option.");
    }
}