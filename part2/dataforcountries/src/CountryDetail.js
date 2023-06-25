
export const CountryDetail =({ specific,countries,filteredCountries})=>{


    return(
        <div>       

            <div>{specific.capital?.map(item=>item)}</div>
            <div>{specific.area}</div>           
            <div>{Object.values(countries.filter(item=>item.name.common===filteredCountries[0])[0].languages).map(item=>item)}</div>        
            
            <img alt="flag" src={specific.flags?.png}/>
 
        </div>
    )
}







