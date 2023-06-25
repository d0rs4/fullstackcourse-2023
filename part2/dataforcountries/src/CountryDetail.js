
export const CountryDetail =({ country,countries,filteredCountries})=>{

console.log(countries);
    return(
        <div>       
            <div>{country.name&&country.name.common}</div>
            {country.capital&&<div>capital {country.capital.map(item=>item)}</div>}
            <div>area {country.area}</div>           
            <div>
                languages: 
                <ul>{Object.values(countries.filter(item=>item.name.common===filteredCountries[0])[0].languages).map(item=><li>{item}</li>)}</ul>
            </div>        
            
            {country.flags&&<img alt="flag" src={country.flags.png}/>}
 
        </div>
    )
}







