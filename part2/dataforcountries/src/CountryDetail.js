
export const CountryDetail =({ country,countries})=>{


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
 
        </div>
    )
}







