const display = document.getElementById(`display`);
let timer = null;
let elapsedTime = 0;
let startTime = 0;
let isRunning = false;

function start(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
        isRunning = true;
    }
}

function stop(){
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;

    }
    
}

function reset(){
    clearInterval(timer);
    elapsedTime = 0;
    startTime = 0;
    isRunning = false;

    

    display.textContent = `00:00:00:00`

}

function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime/(1000 * 60 * 60)).toString().padStart(2,`0`);
    let min = Math.floor((elapsedTime/(1000 * 60)) % 60).toString().padStart(2,`0`);
    let sec = Math.floor((elapsedTime/1000) % 60).toString().padStart(2,`0`);
    let milisec = Math.floor(elapsedTime % 1000 / 10).toString().padStart(2,`0`);



    display.textContent = `${hours}:${min}:${sec}.${milisec}`

}