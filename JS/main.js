import getWeather from "./fetchData.js";

    const searchInput = document.querySelector(".search-input");
    const searchBtn = document.querySelector(".search-btn");
    const cityName = document.querySelector(".city-name");
    const imgData = document.querySelector(".img-data");
    const temp = document.querySelector(".temperature");
    const humidity = document.querySelector(".humidity");
    const windSpeed = document.querySelector(".wind-speed");

    const dataBox = document.getElementById("data-box");

    searchBtn.addEventListener('click', async () =>{

        const city = searchInput.value.trim();
        if(!city) return;

        try{

            const data = await getWeather(city);

            cityName.textContent = data.name;
            imgData.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            imgData.alt = data.weather[0].description;
            temp.textContent = `${Math.round(data.main.temp)}℃`;
            humidity.textContent = `Humidity: ${data.main.humidity}%`;
            windSpeed.textContent = `Wind: ${data.wind.speed} m/s`;

            dataBox.style.display = 'block';

        }
        catch(error){
            console.error(error);
            alert('city not found. please try again.');
        }
    });

