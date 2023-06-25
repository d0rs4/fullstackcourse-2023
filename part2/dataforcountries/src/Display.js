import { CountryDetail } from "./CountryDetail"

export const Display =({ country,countries,filteredCountries,filteredCountriesLength})=>{



    


    
    return(
        <div>       

            <div>{filteredCountriesLength>10 ? 'too many matches, specify another filter' : filteredCountries}</div>

            <div> 
            {country&&filteredCountriesLength===1?
            <CountryDetail country={country} countries={countries} filteredCountries={filteredCountries}/>
            :null}
            </div> 
 
        </div>
    )
}



