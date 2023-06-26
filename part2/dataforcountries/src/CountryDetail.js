import { useEffect, useState } from "react"
import axios from 'axios';
export const CountryDetail =({ country,countries})=>{

    const apiKey=process.env.REACT_APP_API_KEY;

    const [weather,setWeather]=useState([]);

useEffect(()=>{
    if(country.latlng){
        axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${country.capitalInfo.latlng[0]}&lon=${country.capitalInfo.latlng[1]}&appid=${apiKey}`).then((res)=>{
           
            setWeather(res.data);
        })
    }
},[country.latlng])


console.log(country);


    return(
        <div>       
            <div>{country.name&&country.name.common}</div>
            {country.capital&&<div>capital {country.capital.map(item=>item)}</div>}
            <div>area {country.area}</div>           
            {country.name&&<div>
                languages: 
                <ul>{Object.values(countries.filter(item=>item.name.common===country.name.common)[0].languages).map((item,index)=><li key={index}>{item}</li>)}</ul>
            </div>}      
            
            {country.flags&&<img alt="flag" src={country.flags.png}/>}


            <div>
                weather in {country.capital&& country.capital.map(item=>item)}
               <div> temperature {weather.main?.temp} Celcius </div>
               <div> {weather.weather&&<img alt="weather-icon" src={`http://openweathermap.org/img/wn/${weather.weather?.map(item=>item.icon)}.png`} />}</div>
               <div> wind {weather.wind?.speed} m/s </div>
             
            </div>
 
        </div>
    )
}







