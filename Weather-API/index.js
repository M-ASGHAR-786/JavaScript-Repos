const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = `ee5ef067002e095b2798f978659616c2`


weatherForm.addEventListener("submit", async event => {
  event.preventDefault();

  const city = cityInput.value;

  if(city){
    try{
      const weatherData = await getWeatherData(city);
      displayWeatherData(weatherData); 
      

    }
    catch(error){
      console.error(error);
      errorDisplay(error);
    }

  }
  else{
    errorDisplay("Please Enter City Name")
  }



})

async function getWeatherData(city){
  const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const response = await fetch(apiurl);
  console.log(response)
  if(!response.ok){
    throw new Error(`Could not fetch data for ${city}`)
  }
  else{
    return await response.json();
  }
}


function displayWeatherData(data){
  const {name : city,
         main : {temp, humidity},
         weather : [{description, id }]} =data;
    console.log(data)
  const cityName = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const skyState = document.createElement("p");
  const emojiDisplay = document.createElement("p");


  cityName.textContent = city;
  tempDisplay.textContent = `${temp.toFixed(1)}°C`;
  humidityDisplay.textContent = `Humidity:${humidity}%`;
  skyState.textContent = `${description[0].toUpperCase() + description.slice(1)}`;
  emojiDisplay.textContent = getEmoji(id);



  cityName.classList.add("cityDisplay");
  tempDisplay.classList.add("tempDisplay");
  humidityDisplay.classList.add("humidityDisplay");
  skyState.classList.add("skyState");
  emojiDisplay.classList.add("weatherEmoji")




card.style.animation = "none";   // reset
card.offsetHeight;              // reflow
card.style.animation = "scale 0.7s cubic-bezier(0.25, 1.25, 0.5, 1)";



  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(cityName);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(skyState);
  card.appendChild(emojiDisplay);





}

function getEmoji(weatherId){

  switch(true){
    case(weatherId >= 200 && weatherId <300):
      return "⛈️";
    case(weatherId >= 300 && weatherId <400):
      return "🌧️";
    case(weatherId >= 500 && weatherId <600):
      return "🌧️";
    case(weatherId >= 600 && weatherId <700):
      return "❄️";
    case(weatherId >= 700 && weatherId <800):
      return "🌫️";
    case(weatherId === 800):
      return "☀️";
    case(weatherId >= 800 && weatherId <805):
      return "🌥️";
    default:
      return "❔"
  }

}




function errorDisplay(message){
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");



  card.style.animation = "none";   // reset
  card.offsetHeight;              // reflow
  card.style.animation = "scale 0.9s cubic-bezier(0.25, 1.25, 0.5, 1)";

  card.textContent = "";
  card.style.display="flex";
  card.appendChild(errorDisplay)




}