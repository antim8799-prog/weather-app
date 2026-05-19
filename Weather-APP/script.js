// alert("Hello Weather");
const button = document.getElementById("search-button"); //reference create at the btn
const input = document.getElementById("city-input");

const cityName = document.getElementById('city-name');
const cityTime = document.getElementById('city-time');
const cityTemp = document.getElementById('city-temp')

async function getData(cityName) {// data ek network se aaa rha hai to data instantly to aayega nahi so we use here
                    //  asynchronous function means promises
const promise = await fetch (
    `https://api.weatherapi.com/v1/current.json?key=92560c6c22a5436195a55548261805&q=${cityName}&aqi=yes`

);
return await promise.json();
}

button.addEventListener("click" , async () => {
const value = input.value;
const result = await getData(value);
cityName.innerText = `${result.location.name}, ${result.location.region} - ${result.location.country}`
cityTime.innerText = result.location.localtime;
cityTemp.innerText = `${result.current.temp_c}°C`;
});

