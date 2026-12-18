import CountryCard from "./CountryCard";

// Takes the full list of countries and renders one CountryCard for each
function CountryCardContainer({ countries }) {
  return (
    <div className="card-container">
      {countries.map((country) => (
        // key helps React keep track of each card in the list
        <CountryCard key={country.names.common} country={country} />
      ))}
    </div>
  );
}

export default CountryCardContainer;
