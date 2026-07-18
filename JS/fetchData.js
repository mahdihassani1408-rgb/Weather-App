

export default async function getWeather(city) {

    const apiKey = '29313645a049e5b2571c32d9a5f21ddf';

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        if(!response.ok){
            throw new Error(`City not found (status: ${response.status})`);
        }

        const data = await response.json();

        console.log(data);

        return data;

}