function updateclock(){
  const current = new Date();
  let hours = current.getHours();
  const meridium = hours>12?`Pm`:`Am`
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2,0);

  const min = current.getMinutes().toString().padStart(2,0);
  const sec = current.getSeconds().toString().padStart(2,0);

  const currentTime = `${hours}:${min}:${sec} ${meridium}`
  document.getElementById(`clock`).textContent=currentTime;
  
}


updateclock();
setInterval(updateclock,1000)