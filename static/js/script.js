let map;

async function predict(){

let location = document.getElementById("locationInput").value;
let traffic = document.getElementById("traffic").value;
let visibility = document.getElementById("visibility").value;

if(!location || !visibility){
alert("Enter all fields");
return;
}

let apiKey = "c7a8db9f2117747a40aaf593f2e7ec51";

let geo = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`);
let geoData = await geo.json();

let lat = geoData[0].lat;
let lon = geoData[0].lon;

let weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`);
let weatherData = await weatherRes.json();

let weather = weatherData.weather[0].main;

document.getElementById("weatherInfo").innerText = weather;

let weatherValue = 0;
if(weather.includes("Rain")) weatherValue = 1;
else if(weather.includes("Fog")) weatherValue = 2;

let res = await fetch("/predict",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({weather:weatherValue,traffic,visibility})
});

let data = await res.json();
let risk = data.risk;

document.getElementById("riskText").innerText = "Risk: "+risk+"%";

let color="green";
let level="LOW";
let suggestion="Safe";

if(risk>60){
color="red";
level="HIGH";
suggestion="Avoid travel";
speechSynthesis.speak(new SpeechSynthesisUtterance("High risk"));
}
else if(risk>30){
color="orange";
level="MEDIUM";
suggestion="Drive carefully";
}

document.getElementById("fill").style.width=risk+"%";
document.getElementById("fill").style.background=color;

document.getElementById("level").innerText=level;
document.getElementById("suggestion").innerText=suggestion;

// MAP
if(map) map.remove();

map = L.map('map').setView([lat, lon], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([lat, lon]).addTo(map).bindPopup(level).openPopup();

// GRAPH
new Chart(document.getElementById("chart"),{
type:'line',
data:{
labels:['Morning','Afternoon','Night'],
datasets:[{label:'Risk',data:[risk-10,risk,risk+5]}]
}
});

}