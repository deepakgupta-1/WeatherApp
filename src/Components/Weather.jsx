import search_icon from '../assets/search.png'
import sun from '../assets/clear.png'
import humidity from '../assets/humidity.png'
import wind from '../assets/wind.png'
import { useEffect, useRef, useState } from 'react'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'



const Weather = ()=>{
    const apiKey=import.meta.env.VITE_APP_ID;
    // console.log("API Key:", apiKey);
    const inputRef = useRef();

    const [weatherData, setWeatherData] = useState(false);
    const allIcons = {
        "01d": sun,
        "01n": sun,
        "02d": cloud,
        "02n": cloud,
        "03d": cloud,
        "03n": cloud,
        "04d": drizzle,
        "04n": drizzle,
        "09d": rain_icon,
        "09n": rain_icon,
        "10d": rain_icon,
        "10n": rain_icon,
        "13d": snow_icon,
        "13n": snow_icon,
}

    const search = async (city)=>{
        if(city===""){
            alert("Please enter a city name");
            return;
        }
        if (!apiKey) {
        console.error("API key is missing. Check your .env setup.");
        }
        else{
        try{
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
            const response = await fetch(url);
            const data = await response.json();
            if(!response.ok){
                alert(data.message);
                return;
            }
            
            console.log(data);
            const icon = allIcons[data.weather[0].icon] || sun;
            setWeatherData({
                temp: Math.floor(data.main.temp),
                location: data.name,
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                icon: icon
            });
            
        }catch(error){
            setWeatherData(false);
            console.error("Error fetching weather data:", error);
        }
        }
    }

    useEffect(()=>{
        search("Meerut");
    },[])


    return (
    <div className="bg-pink-50 h-screen flex justify-center items-center">
        <div className="bg-linear-[45deg,#2f4680_0%,#500ae4_100%]  p-4 rounded-2xl flex flex-col items-center">
     <div className="flex items-center gap-2" >
        <input ref={inputRef} type="text" placeholder="Search" className="h-12 border-none outline-none rounded-4xl m-2 pl-6 text-gray-500 bg-cyan-50 text-lg"/>
        <img src={search_icon} alt="SearchIcon" onClick={()=>search(inputRef.current.value)} className='p-2 m-2 bg-cyan-50 p-3 w-12 cursor-pointer rounded-full'/>
     </div>

     {weatherData?<>
     <img src={weatherData.icon} className='w-36 mt-7' />
     <p className='text-white text-7xl leading-none'>{weatherData.temp}°C</p>
     <p className='text-white text-4xl'>{weatherData.location}</p>
     <div className='mt-10 w-full flex justify-between text-white p-3'>
        <div className='flex gap-3 text-xl items-start'>
            <img src={humidity} className='mt-3 w-7' />
            <div>
                <p>{weatherData.humidity}%</p>
                <span className='block text-base'>Humidity</span>
            </div>
        </div>
        <div className='flex gap-3 text-xl items-start '>
            <img src={wind} className='mt-3 w-7'/>
            <div>
                <p>{weatherData.windSpeed} Km/h</p>
                <span className='block text-base'>Wind speed</span>
            </div>
        </div>
        
     </div>
      </>:<></>}
      </div>

     </div>
    )
}

export default Weather;