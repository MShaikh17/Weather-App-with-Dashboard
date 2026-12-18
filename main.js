// Select HTML elements
const container = document.querySelector(".container");
const search = document.querySelector(".search-box button");
const searchInput = document.querySelector(".search-box input");

const weatherBox = document.querySelector(".weather-box");
const weatherDetails = document.querySelector(".weather-details");
const error404 = document.querySelector(".not-found");

// Visual Crossing API key
const APIkey = "API Key which is removed for secuirt reasons";

// Search button event listener
search.addEventListener("click", fetchWeather);

// Search by pressing Enter
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    fetchWeather();
  }
});

// Fetch weather information
async function fetchWeather() {
  const city = searchInput.value.trim();

  // Prevent empty searches
  if (!city) {
    return;
  }

  // Visual Crossing Weather API endpoint
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&include=current&key=${APIkey}&contentType=json`;

  try {
    // Display loading
    search.disabled = true;
    search.textContent = "Loading...";

    // Fetch weather data
    const response = await fetch(url);

    // Check for errors
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    // Convert response to JSON
    const data = await response.json();

    console.log("Weather data:", data);

    // Get the current weather conditions
    const weather = data.currentConditions;

    if (!weather) {
      throw new Error("Weather information unavailable");
    }

    // Update weather information
    updateWeatherUI(weather);

    // Hide error message
    error404.style.display = "none";

    // Display weather information
    weatherBox.style.display = "block";
    weatherDetails.style.display = "flex";

    // Enlarge container
    container.style.height = "auto";

    // Start animation
    weatherBox.classList.remove("fadeIn");
    weatherDetails.classList.remove("fadeIn");

    // Restart animation
    void weatherBox.offsetWidth;

    weatherBox.classList.add("fadeIn");
    weatherDetails.classList.add("fadeIn");
  } catch (error) {
    console.error("Error fetching weather:", error);

    // Display error message
    error404.querySelector("p").textContent =
      error.message.includes("400") || error.message.includes("404")
        ? "Location not found"
        : "Unable to retrieve weather information";

    error404.style.display = "block";

    // Hide weather information
    weatherBox.style.display = "none";
    weatherDetails.style.display = "none";

    // Resize container
    container.style.height = "250px";
  } finally {
    // Restore search button
    search.disabled = false;
    search.textContent = "Search";
  }
}

// Update information on the webpage
function updateWeatherUI(weather) {
  // Temperature
  const temperature = weather.temp;

  weatherBox.querySelector(".temperature").textContent = `${temperature}°C`;

  // Description
  weatherBox.querySelector(".description").textContent = weather.conditions;

  // Humidity
  weatherDetails.querySelector(".humidity span").textContent =
    `${weather.humidity}%`;

  // Wind speed
  weatherDetails.querySelector(".wind span").textContent =
    `${weather.windspeed} km/h`;

  // Rain
  weatherDetails.querySelector(".rain span").textContent =
    `${weather.precip ?? "N/A"} mm`;

  // Update weather icon
  updateWeatherIcon(weather);
}

// Use the correct weather icon
function updateWeatherIcon(weather) {
  const weatherImage = weatherBox.querySelector("img");

  const condition = weather.conditions.toLowerCase();

  let icon;

  // Thunder
  if (condition.includes("thunder") || condition.includes("storm")) {
    icon = "icons/302.svg";
  }

  // Rain
  else if (condition.includes("rain") || condition.includes("drizzle")) {
    icon = "icons/310.svg";
  }

   //snow
  else if (condition.includes("snow") || condition.includes("ice")) {
    icon = "icons/402.svg";
  }

  // Cloudy
  else if (condition.includes("cloud") || condition.includes("overcast")) {
    icon = "icons/101.svg";
  }

  // Clear weather
  else if (condition.includes("clear") || condition.includes("sunny")) {
    icon = "icons/150.svg";
  }


  else {
    icon = "clear";
  }

  // Map conditions to local icon files
  const weatherIcons = {
    thunderstorm: "icons/302.svg",
    rain: "icons/310.svg",
    snow: "icons/402.svg",
    cloudy: "icons/101.svg",
    clear: "icons/150.svg",
  };

  weatherImage.src = weatherIcons[icon];

  weatherImage.alt = weather.conditions;
}
