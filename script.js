// const { data } = require("react-router-dom");

const search = document.getElementById("searchBtn");
const cityName = document.getElementById("cityInput")
const weatherTemp = document.getElementById("weather")

const API_KEY = '02c4268cf59acdea896a6883cc6d0e8d';
// Button click
search.addEventListener("click", function() {
   handelSearch();
});
// Enter key press
cityName.addEventListener("keydown", function(event){
   if(event.key === "Enter")
    handelSearch();
})


function handelSearch() {
    let city = cityName.value.trim();
    
    if (city === "") {
        console.log("Enter a city name");
    } else {
        weather.innerText = "Loading..."
       fetchWeather(city)
    }
}



function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

fetch(url)
  .then(res => res.json())
  .then(data => {
    // Error check
    if(data.cod == 404) {
       weather.innerText = "Enter a valid city name"
    } else{
        // Description 
         let  description = data.weather[0].description
    let icon = "";
    // Icon logics
     if(description.includes("cloud")) {
        icon = "☁️"
    }
    else if (description.includes("rain")) {
        icon = "🌧️";
    } else {
        icon = "☀️";
    }
        // UI Update 
        weather.innerHTML = `
        <h2>${data.name}</h2>
        <p>${icon} Temp: ${data.main.temp} </p>
        <p>${description}</p>
        `;
    } 

    // let = description = data.weather[0].description
    // let icon = "";

   
    
  });
}
//   What confused me 
// Haan ya cod kay hai line no. 38 code??? 
// And also ke 404 ek string mai akhir js kasa samj rha hai ke ya koi normal string nhi hai



// What i understand: 
// Ke akhir  kuy kelvin sai celicus mai convert karta hai and sabsa best way konsa hota hai  

// What i struggle with:
// pahala struglle tho yahi tha ke samj nhi aya akhir ui mai text kasa show karta hai mai tho console use karta raah gaya 
