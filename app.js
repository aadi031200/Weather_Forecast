//const url='https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={a8f7501b5c94a5586529004a67309aed}';

const apikey='a8f7501b5c94a5586529004a67309aed';

//Elements
const city=document.getElementById('city');
const searchbtn =document.getElementById('btn');
const city_name=document.getElementById('city-name');
const date= document.getElementById('date');
const icon=document.getElementById('icon');
const temp=document.getElementById('temp');
const desc=document.getElementById('desc');
const w_speed=document.getElementById('wind-speed');
const wea_info= document.getElementById('weather-info');

// Fade-in helper
function fadeIn(el) {
    el.style.opacity = 0;
    el.style.display = 'block';
    let opacity = 0;
    const interval = setInterval(() => {
        if (opacity >= 1) clearInterval(interval);
        opacity += 0.05;
        el.style.opacity = opacity;
    }, 30);
}

//Fetch weather by city name
async function weatherbycity(city) {
    try{
        const geourl=`http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apikey}`;
        const geores=await fetch(geourl);
        const geodata=await geores.json();
        //console.log(geodata[0]);
        //console.log(geores);

       if(!geodata[0]) throw new Error('City not found');
       const lat=geodata[0].lat;
       const lon=geodata[0].lon;
    //    console.log(lat);
    //    console.log(lon);
    // console.log(geodata[0].name);
        fetchweatherByLatLon(lat,lon,geodata[0].name);

    }catch(err){
        alert(err.message);
    }
}

//fetch weather by lat/lon
async function fetchweatherByLatLon(lat,lon,cityName='') {
    try{
        const exclude='minutely';
        const url=`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=${exclude}&appid=${apikey}&units=metric`;
        const res=await fetch(url);
        const data=await res.json();
       // console.log(data.current);
        if(!res.ok) throw new Error(data.message || "Error fetching weather data");
        showweather(data,cityName);

    }catch(err){
        alert(err.message);
    }
}
//show weather data
function showweather(data,cityName){
    city_name.textContent=cityName || '';
    date.textContent=moment().format('MMMM Do yyyy,h:mm:ss a');
    temp.innerHTML=`${Math.round(data.current.temp)}°C`;
    desc.textContent=data.current.weather[0].description;
    w_speed.innerHTML=`Wind Speed: ${data.current.wind_speed} m/s`;
    icon.setAttribute('src',`https://openweathermap.org/img/wn/${data.current.weather[0].icon}@2x.png`);
    icon.setAttribute('alt',data.current.weather[0].description);
    fadeIn(wea_info);
}

//Event Listner
searchbtn.addEventListener('click',()=>{
    const cityy=city.value.trim();
   // console.log(cityy);
    if(!cityy) return alert("Enter a city name");
    weatherbycity(cityy);
});

city.addEventListener("keyup",(e)=>{
    if(e.key==='Enter') searchbtn.click();
});

//Page load Default city
document.addEventListener('DOMContentLoaded',()=>{
    weatherbycity('Bhopal');
});