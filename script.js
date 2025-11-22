const API_KEY = '9505fd1df737e20152fbd78cdb289b6a';
const API_URL = `https://api.openweathermap.org/data/2.5/weather?units=metric&appid=${API_KEY}`;

const form = document.querySelector("form");
const input = document.getElementById("name");
const city = document.querySelector(".name figcaption");
const flag = document.querySelector(".name img");
const tempImg = document.querySelector(".temperature img");
const tempValue = document.querySelector(".temperature span");
const description = document.querySelector(".description");
const main = document.querySelector("main");

form.addEventListener("submit", e => {
  e.preventDefault();
  if (input.value.trim()) fetchWeather(input.value.trim());
});

function fetchWeather(cityName) {
  fetch(`${API_URL}&q=${cityName}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === 200) {
        city.textContent = data.name;
        flag.src = `https://flagsapi.com/${data.sys.country}/shiny/32.png`;
        tempImg.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        tempValue.textContent = data.main.temp;
        description.textContent = data.weather[0].description;
      } else {
        main.classList.add("error");
        setTimeout(() => main.classList.remove("error"), 1000);
      }
      input.value = "";
    });
}

fetchWeather("Srinagar");
 



