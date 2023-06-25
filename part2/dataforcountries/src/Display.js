
import { CountryDetail } from "./CountryDetail";

export const Display = ({
  country,
  countries,
  filteredCountries,
  filteredCountriesLength,
  setCountry,
  show,
  setShow
}) => {



const handleShow=(item)=>{


    setCountry(countries.filter(c=>c.name.common===item)[0]);
    setShow(true);
}




  if (filteredCountriesLength > 10) {
    return <div>too many matches, specify another filter</div>;
  } else if (country && filteredCountriesLength === 1) {
    return (
      <CountryDetail
        country={country}
        countries={countries}
      />
    );
  } else {

    return (
        <div>
          {filteredCountries.map((item, index) => (
            <div key={index}>
              {item}
              <button onClick={()=>handleShow(item)}>Show</button>
            </div>
          ))}
          {show && (
            <CountryDetail
              country={country}
              countries={countries}
            />
          )}
        </div>
      );

  }
};
