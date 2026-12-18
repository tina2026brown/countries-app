import CountryCardContainer from "../components/CountryCardContainer";

function Home({ countries }) {
  return (
    <section className="home">
      <CountryCardContainer countries={countries} />
    </section>
  );
}

export default Home;
