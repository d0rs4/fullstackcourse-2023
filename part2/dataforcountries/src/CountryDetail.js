
export const CountryDetail =({ country,countries,filteredCountries})=>{


    return(
        <div>       

            <div>capital {country.capital?.map(item=>item)}</div>
            <div>area {country.area}</div>           
            <div>
                languages: 
                <ul><li>{Object.values(countries.filter(item=>item.name.common===filteredCountries[0])[0].languages).map(item=>item)}</li></ul>
            </div>        
            
            <img alt="flag" src={country.flags?.png}/>
 
        </div>
    )
}







