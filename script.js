const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try{
        let expression = display.value;

        if(expression.trim() === ""){
            return;
        }

        let result = eval(expression);

        if(!isFinite(result)){
            throw Error("Math Error");
        }

        display.value = result;
    }
    catch(error){
        display.value = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if(
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ){
        appendValue(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        deleteLast();
    }

    else if(key === "Escape"){
        clearDisplay();
    }
});