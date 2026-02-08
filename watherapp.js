// Select both forms and input fields
const weatherForm = document.querySelector(".weatherForm"); // main form
const navbarForm = document.querySelector("nav form"); // navbar form
const cityInputMain = document.querySelector(".cityInput"); // input in main form
const cityInputNavbar = document.querySelector("nav input[type='search']"); // input in navbar
const card = document.querySelector(".card"); // weather display card
const apiKey = "40a6b7de646de33fed63baebf97f5fd0"; // OpenWeatherMap API key

// Hide the card initially when the page loads
document.addEventListener("DOMContentLoaded", function () {
  if (card) {
    card.style.display = "none"; // hide the card
  }
});

document.addEventListener("DOMContentLoaded", async function () {
  if (card) {
    card.style.display = "none"; // hide the card initially
  }

  const lastCity = localStorage.getItem("lastCity"); // get last searched city from localStorage
  if (lastCity) {
    await handleWeatherSearch(lastCity); // auto-search last city
  }
});

// Add submit event listener to the main form
weatherForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent page reload
  const city = cityInputMain.value.trim(); // get city from main input
  if (city) {
    localStorage.setItem("lastCity", city); // save city to localStorage
    await handleWeatherSearch(city); // fetch and display weather
     cityInputMain.value = ""; // clear input after search
  } else {
    displayError("Please enter a city"); // show error if input is empty
  }
});

// Add submit event listener to the navbar form
navbarForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent page reload
  const city = cityInputNavbar.value.trim(); // get city from navbar input
   cityInputMain.value = ""; // clear input after search
  if (city) {
    localStorage.setItem("lastCity", city); // save city to localStorage
    await handleWeatherSearch(city); // fetch and display weather
  } else {
    displayError("Please enter a city"); // show error if input is empty
  }
});

// Shared function to fetch and display weather data
async function handleWeatherSearch(city) {
  try {
    const weatherData = await getWeatherData(city); // fetch weather data
    displayWeatherInfo(weatherData); // show weather info
  } catch (error) {
    displayError("City not found or API error"); // show error message
    console.log(error); // log error for debugging
  }
}

// Fetch weather data from OpenWeatherMap API
async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const response = await fetch(url); // send request
  if (!response.ok) {
    throw new Error("could not fetch weather data"); // throw error if response fails
  }
  return await response.json(); // parse and return JSON
}

// Display weather info inside the card
function displayWeatherInfo(data) {
  console.log(data); // log raw data for debugging

  // Destructure relevant fields from API response
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id ,icon}],
  } = data;

  card.textContent = ""; // clear previous content
  card.style.display = "flex"; // show the card

  // Create elements for each weather detail
  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weatherEmoji = document.createElement("img");

  // Set text content
  cityDisplay.textContent = city;
  tempDisplay.textContent = `${(temp - 273).toFixed(1)}°C`; // convert Kelvin to Celsius
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent = description;
  weatherEmoji.src = ` https://openweathermap.org/img/wn/${icon}@2x.png` // get emoji based on weather ID

  // Add Bootstrap and custom classes
  cityDisplay.classList.add("cityDisplay", "mt-0", "mb-4", "fw-bold", "text-black-75", "fs-35");
  tempDisplay.classList.add("tempDisplay", "fs-4", "my-1", "mb-4", "fw-bold", "text-black-75", "fs-35");
  humidityDisplay.classList.add("humidityDisplay", "fs-4", "my-1", "fw-bold", "mb-4");
  descDisplay.classList.add("descDisplay", "fs-2", "my-1", "fw-bold", "fst-italic");
  weatherEmoji.classList.add("weatherEmoji", "my-1", "m-0");

  // Append elements to the card
  card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descDisplay);
  card.appendChild(weatherEmoji);
}

// // Return emoji based on weather condition ID
// function getWeatherEmoji(weatherId) {
//   switch (true) {
//     case weatherId >= 200 && weatherId < 300:
//       return "☁️"; // thunderstorm
//     case weatherId >= 300 && weatherId < 400:
//       return "☁️"; // drizzle
//     case weatherId >= 500 && weatherId < 600:
//       return "🌫️"; // rain
//     case weatherId >= 600 && weatherId < 700:
//       return "❄️"; // snow
//     case weatherId >= 700 && weatherId < 800:
//       return "❄️"; // atmosphere (mist, smoke, etc.)
//     case weatherId === 800:
//       return "☀️"; // clear sky
//     case weatherId >= 801 && weatherId < 810:
//       return "☁️"; // clouds
//     default:
//       return "?"; // unknown condition
//   }
// }

// Display error message inside the card
function displayError(message) {
  const errorDisplay = document.createElement("p"); // create error element
  errorDisplay.textContent = message; // set error message
  errorDisplay.classList.add("error", "fs-1", "my-1", "fw-bold", "text-black-75"); // add styling

  card.textContent = ""; // clear previous content
  card.style.display = "flex"; // show the card
  card.appendChild(errorDisplay); // show error message
}