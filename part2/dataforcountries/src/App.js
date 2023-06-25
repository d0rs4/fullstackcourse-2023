import { useEffect, useState } from "react";
import axios from 'axios';
import { Display } from "./Display";

export const App =()=>{

    const [searchCountry,setSearchCountry]=useState('');
    const [countriesName,setCountriesName]=useState([]);
    const [countries,setCountries]=useState([]);
    const [filteredCountries,setFilteredCountries]=useState([]);
    const [filteredCountriesLength,setFilteredCountriesLength]=useState(0);
    const [country,setCountry]=useState([]);

    const handleChange=(event)=>{  
        setSearchCountry(event.target.value);
    }

    useEffect(()=>{
        axios.get('https://studies.cs.helsinki.fi/restcountries/api/all').then((res)=>{
            setCountries(res.data.map(item=>item));
            setCountriesName(res.data.map(item=>item.name.common));
            
        })
      

         setFilteredCountries(countriesName.filter(item=>item.startsWith(searchCountry)));
        setFilteredCountriesLength(countriesName.filter(item=>item.startsWith(searchCountry)).length);
        
        if(countriesName.filter(item=>item.startsWith(searchCountry)).length===1){
      
            setCountry(countries.filter(item=>item.name.common===filteredCountries));
           
        }
    
    },[searchCountry])



    useEffect(()=>{ 
        if(filteredCountriesLength===1){
                setCountry(countries.filter(item=>item.name.common===filteredCountries[0])[0]);
        }

    },[filteredCountriesLength===1])



    return(
        <div>       
            <div>
                find countries
                <input value={searchCountry} onChange={handleChange}/>
            </div>
            {searchCountry&&<Display filteredCountriesLength={filteredCountriesLength} country={country} countries={countries} filteredCountries={filteredCountries}/>}
        </div>
    )
}







