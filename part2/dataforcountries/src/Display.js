import { CountryDetail } from "./CountryDetail";

export const Display = ({
  country,
  countries,
  filteredCountries,
  filteredCountriesLength,
}) => {
  if (filteredCountriesLength > 10) {
    return <div>too many matches, specify another filter</div>;
  } else if (country && filteredCountriesLength === 1) {
    return (
      <CountryDetail
        country={country}
        countries={countries}
        filteredCountries={filteredCountries}
      />
    );
  } else {
    return filteredCountries;
  }
};
