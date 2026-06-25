let btn = document.querySelector('.btn');
let cityInput = document.querySelector('#city');
let getweather = (city) => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=97c06e66f5af0f3a5824cd6a9db7018c&units=metric`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById('reign').textContent = data.name;
            document.getElementById('temp').textContent = Math.round(data.main.temp) + '°C';
            document.getElementById('state').textContent = data.sys.country;
            document.getElementById('condition').textContent = data.weather[0].description;
            document.getElementById('humidity').textContent = data.main.humidity + '%';
            document.getElementById('wind').textContent = data.wind.speed + 'Km/h';
            document.getElementById('feelslike').textContent = Math.round(data.main.feels_like) + '°C';
        })
}
getweather('lucknow');
btn.addEventListener('click', () => {
    let city = cityInput.value;
    getweather(city);

})