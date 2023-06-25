
export const CountryDetail =({ country,countries,filteredCountries})=>{


    return(
        <div>       

            <div>{country.capital?.map(item=>item)}</div>
            <div>{country.area}</div>           
            <div>{Object.values(countries.filter(item=>item.name.common===filteredCountries[0])[0].languages).map(item=>item)}</div>        
            
            <img alt="flag" src={country.flags?.png}/>
 
        </div>
    )
}







