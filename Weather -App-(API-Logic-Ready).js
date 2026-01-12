
async function getWeather() {
    let city = "Mumbai";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=API_KEY`;

    let res = await fetch(url);
    let data = await res.json();
    console.log(data);
}
getWeather();

