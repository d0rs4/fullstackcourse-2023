import { CountryDetail } from "./CountryDetail"

export const Display =({ specific,countries,filteredCountries,filteredCountriesLength})=>{





    
    return(
        <div>       

            <div>{filteredCountriesLength>10 ? 'too many matches, specify another filter' : filteredCountries}</div>

            <div> 
            {specific&&filteredCountriesLength===1?
            <CountryDetail specific={specific} countries={countries} filteredCountries={filteredCountries}/>
            :null}
            </div> 
 
        </div>
    )
}



