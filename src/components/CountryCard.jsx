// Displays the data for ONE country
function CountryCard({ country }) {
  // Pull out the pieces we need from the country object
  const name = country.names.common;
  const flag = country.flag.url_svg;
  const population = country.population; // ⚠️ check this path in localData.json
  const region = country.region; // ⚠️ check this path in localData.json
  // ?. stops the app from crashing when a country has no capital
  const capital = country.capitals[0]?.name;

  return (
    <article className="country-card">
      <img className="country-flag" src={flag} alt={`Flag of ${name}`} />

      <div className="country-info">
        <h2>{name}</h2>
        {/* toLocaleString adds commas: 83240525 → 83,240,525 */}
        <p>
          <strong>Population:</strong> {population?.toLocaleString()}
        </p>
        <p>
          <strong>Capital:</strong> {capital || "N/A"}
        </p>
        <p>
          <strong>Region:</strong> {region}
        </p>

        {/* Heart count is hard-coded to 0 until Part 2 */}
        <button className="heart-button">❤️ 0</button>
      </div>
    </article>
  );
}

export default CountryCard;
